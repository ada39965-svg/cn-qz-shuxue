import puppeteer from "puppeteer-core";
import { spawn } from "node:child_process";

const chrome = process.env.CHROME || "/usr/local/bin/google-chrome";
const port = 8765;
const base = `http://127.0.0.1:${port}/`;

function waitServer() {
  return new Promise((resolve, reject) => {
    const child = spawn("python3", ["-m", "http.server", String(port)], { stdio: "ignore" });
    const start = Date.now();
    const timer = setInterval(async () => {
      try {
        const res = await fetch(base);
        if (res.ok) {
          clearInterval(timer);
          resolve(child);
        }
      } catch {
        if (Date.now() - start > 8000) {
          clearInterval(timer);
          child.kill();
          reject(new Error("server did not start"));
        }
      }
    }, 200);
  });
}

const server = await waitServer();
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage();
const failures = [];
page.on("pageerror", (err) => failures.push(String(err)));
page.on("response", (res) => { if (res.status() >= 400 && !res.url().includes("favicon")) failures.push(`${res.status()} ${res.url()}`); });

try {
  await page.goto(base, { waitUntil: "networkidle0" });
  await page.waitForSelector("h1");
  await page.click("a[href='#/students']");
  await page.waitForSelector("[data-testid=student-name]");
  await page.type("[data-testid=student-name]", "小鲤");
  await page.$eval("#student-form", (form) => form.requestSubmit());
  await page.waitForFunction(() => document.body.innerText.includes("小鲤"));

  await page.click("a[href='#/graph']");
  await page.waitForSelector("#graph-chapter");
  const graphText = await page.$eval("h1", (el) => el.textContent);
  if (!graphText.includes("知识图谱")) throw new Error("图谱未打开");

  await page.click("a[href='#/compose']");
  await page.waitForSelector("[data-testid=start-exam]");
  await page.click("[data-testid=start-exam]");
  await page.waitForSelector("[data-testid=begin-exam]");
  const cover = await page.$eval("h1", (el) => el.textContent);
  if (!cover.includes("有理数")) throw new Error(`封面不对：${cover}`);
  await page.click("[data-testid=begin-exam]");
  await page.waitForSelector("[data-qid]");

  await page.click("[data-action=next]");
  // 模拟时间流逝，确保不切题时也会触发最后五分钟提醒。
  await page.$eval("[data-timer]", timer => {
    const [minutes, seconds] = timer.textContent.split(":").map(Number);
    const now = Date.now;
    Date.now = () => now() + (minutes * 60 + seconds - 299) * 1000;
    window.restoreClock = () => { Date.now = now; };
  });
  await page.waitForSelector("[data-timer].low", { timeout: 5000 });
  await page.evaluate(() => window.restoreClock());
  let warning;
  page.once("dialog", async dialog => {
    warning = dialog.message();
    await dialog.dismiss();
  });
  await page.click("[data-testid=submit-exam]");
  await page.waitForSelector(".qnav button:first-child.on");
  if (!warning?.includes("未答")) throw new Error("漏题未提醒");

  for (let step = 0; step < 20; step += 1) {
    const kind = await page.evaluate(() => {
      if (document.querySelector("[data-testid=submit-exam]") == null) return "left";
      if (document.querySelector("input[type=radio]")) return "single";
      if (document.querySelector("input[type=checkbox]")) return "multi";
      if (document.querySelector("[data-blank]")) return "blank";
      if (document.querySelector("[data-solve]")) return "solve";
      return "unknown";
    });
    if (kind === "left") break;
    if (kind === "single") await page.click("input[type=radio]");
    if (kind === "multi") await page.click("input[type=checkbox]");
    if (kind === "blank") await page.type("[data-blank]", "1");
    if (kind === "solve") await page.type("[data-solve]", "先列式，再计算。");
    const answered = await page.$$eval(".qnav .answered", nodes => nodes.length);
    if (answered !== step + 1) throw new Error(`答题进度错误：${answered}`);
    const atEnd = await page.evaluate(() => {
      const buttons = [...document.querySelectorAll(".qnav button")];
      const on = buttons.findIndex((b) => b.classList.contains("on"));
      return on === buttons.length - 1;
    });
    if (atEnd) break;
    await page.click("[data-action=next]");
    await page.waitForSelector("[data-qid]");
  }
  await page.click("[data-testid=submit-exam]");
  await page.waitForFunction(() => document.body.innerText.includes("错因") || document.body.innerText.includes("自评"));
  if (await page.$("[data-action=finish-self]")) {
    await page.click("[data-action=finish-self]");
    await page.waitForSelector("[data-testid=finish-tag]");
  }
  if (await page.$("[data-testid=finish-tag]")) await page.click("[data-testid=finish-tag]");
  await page.waitForSelector(".score-big");
  const score = await page.$eval(".score-big", (el) => el.textContent);
  if (!score.includes("/")) throw new Error(`分数没有显示：${score}`);

  await page.setViewport({ width: 390, height: 844 });
  await page.reload({ waitUntil: "networkidle0" });
  await page.waitForSelector(".score-big");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 8) throw new Error(`手机宽度溢出 ${overflow}`);

  for (const href of ["#/wrong", "#/teacher", "#/stars", "#/growth"]) {
    await page.evaluate((target) => document.querySelector(`a[href='${target}']`).click(), href);
    await page.waitForSelector("h1");
  }
  const teacher = await page.evaluate(() => location.hash);
  await page.evaluate(() => document.querySelector("a[href='#/teacher']").click());
  await page.waitForFunction(() => document.body.innerText.includes("小鲤"));
  if (!teacher) throw new Error("导航失败");

  const serious = failures.filter((item) => !/favicon|katex|cdn/i.test(item));
  if (serious.length) throw new Error(serious.join("\n"));
  console.log("e2e ok", score.trim());
} finally {
  await browser.close();
  server.kill();
}
