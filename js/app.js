import { loadDB, saveDB, activeStudent, emptyDB } from "./storage.js";
import {
  buildPaper, choosePlan, firstHalf, gradeObjective, masteryMap, remedialKpIds,
  reviewSchedule, isDue, traceCauses, weakKpIds, levelOf, errorAdvice, teacherCsv, uid, PLANS,
} from "./logic.js";

const app = document.querySelector("#app");
const state = { db: loadDB(), data: null, qById: new Map(), timer: null, chart: null };

const $ = (html) => html;
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function asset(path) {
  return new URL(path, document.baseURI).href;
}
async function loadData() {
  const manifest = await (await fetch(asset("data/manifest.json"))).json();
  const curriculum = await (await fetch(asset("data/curriculum.json"))).json();
  const meta = await (await fetch(asset("data/meta.json"))).json();
  const lists = await Promise.all(manifest.questionFiles.map(async (file) => (await fetch(asset(`data/${file}`))).json()));
  const questions = lists.flat();
  state.data = { ...curriculum, meta, questions };
  state.qById = new Map(questions.map((q) => [q.id, q]));
}
function persist() { saveDB(state.db); }
function student() { return activeStudent(state.db); }
function examsOf(sid = student()?.id) { return state.db.exams[sid] || []; }
function attemptsOf(sid = student()?.id) { return state.db.attempts[sid] || []; }
function kpName(id) { return state.data.kps.find((k) => k.id === id)?.name || id; }
function chaptersOf(bookId) { return state.data.chapters.filter((c) => c.bookId === bookId).sort((a, b) => a.order - b.order); }
function kpsIn(chapterIds) {
  const set = new Set(chapterIds);
  return state.data.kps.filter((k) => set.has(k.chapterId));
}
function questionsFor(kpIds) {
  const set = new Set(kpIds);
  return state.data.questions.filter((q) => q.kpIds.some((id) => set.has(id)));
}
function renderMath(root = app) {
  if (window.renderMathInElement) {
    window.renderMathInElement(root, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      throwOnError: false,
    });
  }
}
function destroyChart() {
  if (state.chart) { state.chart.destroy(); state.chart = null; }
}
function go(hash) { location.hash = hash; }
function route() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = Object.fromEntries(new URLSearchParams(query));
  return { parts, params };
}

function shell(body) {
  const stu = student();
  const items = [["/", "首页"], ["/compose", "测评"], ["/wrong", "错题"], ["/stars", "收藏"], ["/growth", "成长"], ["/graph", "图谱"], ["/teacher", "家长"], ["/students", "档案"]];
  const { parts } = route();
  const current = `/${parts[0] || ""}`;
  app.innerHTML = `
    <aside class="side">
      <div class="brand">泉数测评<small>泉州 · 华东师大版初中数学</small></div>
      <nav class="nav">
        ${items.map(([href, label]) => `<a href="#${href}" class="${current === href || (href === "/" && current === "/") ? "active" : ""}">${label}</a>`).join("")}
      </nav>
    </aside>
    <main class="main">
      <p class="muted">${stu ? `当前学生：${esc(stu.name)} · ${esc(stu.grade)}年级` : "还没有选择学生档案"}</p>
      ${body}
      <p class="footer">题目与知识点由 AI 生成，仅供学习参考，建议教师审核；与华东师大出版社无关联。</p>
    </main>`;
  renderMath();
}

function homeView() {
  const stu = student();
  const due = stu ? Object.values(state.db.wrong[stu.id] || {}).filter((e) => !e.mastered && isDue(e)) : [];
  const recent = stu ? examsOf().slice(-3).reverse() : [];
  shell($(`
    <h1>初中数学掌握度测评</h1>
    <p class="muted">面向泉州七至九年级，对齐华东师大版（2022 课标）。数据只保存在这台设备的浏览器里。</p>
    <div class="grid two">
      <section class="card">
        <h2>${stu ? esc(stu.name) : "先建立学生档案"}</h2>
        ${stu ? `<p>已学到：${esc(progressLabel(stu))}</p><p>待复习错题 ${due.length} 道</p><p><a class="btn" href="#/compose">开始测评</a></p>` : `<p><a class="btn" href="#/students">创建档案</a></p>`}
      </section>
      <section class="card">
        <h2>最近测评</h2>
        ${recent.length ? recent.map((e) => `<p><a href="#/report/${e.id}">${esc(e.title)}</a> ${e.totalScore ?? "—"} / ${e.total}</p>`).join("") : "<p class='muted'>还没有完成的试卷。</p>"}
      </section>
    </div>
    <section class="card" style="margin-top:14px">
      <h2>教材说明</h2>
      ${(state.data.meta.editionNotes || []).map((n) => `<p><strong>${esc(n.title)}</strong> ${esc(n.edition)}。${esc(n.note)}</p>`).join("")}
    </section>
  `));
}

function progressLabel(stu) {
  const ch = state.data.chapters.find((c) => c.id === stu.progressChapterId);
  return ch ? `${ch.gradeLabel} ${ch.title}` : "未设置";
}

function studentsView() {
  const books = state.data.chapters.filter((c) => c.order > 0);
  shell($(`
    <h1>学生档案</h1>
    <div class="grid two">
      <form class="card" id="student-form">
        <h2>新建或修改</h2>
        <label class="field">姓名<input name="name" required data-testid="student-name"></label>
        <label class="field">年级
          <select name="grade"><option value="7">七年级</option><option value="8">八年级</option><option value="9">九年级</option></select>
        </label>
        <label class="field">已学到
          <select name="progress">${books.map((c) => `<option value="${c.id}">${esc(c.gradeLabel)} 第${c.number}章 ${esc(c.title)}</option>`).join("")}</select>
        </label>
        <p><button class="btn" type="submit">保存档案</button></p>
      </form>
      <section class="card">
        <h2>本机档案</h2>
        ${state.db.students.map((s) => `<p><strong>${esc(s.name)}</strong> ${esc(s.grade)}年级
          <button class="btn secondary" data-action="switch" data-id="${s.id}">切换</button>
          <button class="btn secondary" data-action="delete-student" data-id="${s.id}">删除</button></p>`).join("") || "<p class='muted'>还没有档案。</p>"}
        <p class="row">
          <button class="btn secondary" data-action="export">导出 JSON</button>
          <label class="btn secondary">导入 JSON<input id="import-file" type="file" accept="application/json" hidden></label>
        </p>
      </section>
    </div>
  `));
  app.querySelector("#student-form").onsubmit = (event) => {
    event.preventDefault();
    const fd = new FormData(event.target);
    const stu = { id: uid("stu"), name: String(fd.get("name")).trim(), grade: Number(fd.get("grade")), progressChapterId: fd.get("progress"), createdAt: Date.now() };
    if (!stu.name) return;
    state.db.students.push(stu);
    state.db.activeId = stu.id;
    persist();
    render();
  };
}

function composeView() {
  const stu = student();
  if (!stu) return shell(`<p>请先<a href="#/students">建立档案</a>。</p>`);
  const volumes = state.data.books.filter((b) => b.id !== "p");
  shell($(`
    <h1>组卷测评</h1>
    <form class="card" id="compose-form">
      <div class="grid three">
        ${[["section", "章节测"], ["unit", "单元测"], ["midterm", "模拟期中"], ["final", "模拟期末"], ["year", "学年综合"], ["progress", "按进度"], ["remedial", "针对性巩固"]].map(([id, label]) => `<label><input type="radio" name="mode" value="${id}" ${id === "section" ? "checked" : ""}> ${label}</label>`).join("")}
      </div>
      <div class="grid two" style="margin-top:12px">
        <label class="field">册别<select name="book">${volumes.map((b) => `<option value="${b.id}">${esc(b.gradeLabel)}</option>`).join("")}</select></label>
        <label class="field">章节<select name="chapter"></select></label>
        <label class="field">小节<select name="section"></select></label>
      </div>
      <p id="compose-preview" class="muted"></p>
      <button class="btn" type="submit" data-testid="start-exam">生成试卷</button>
    </form>
  `));
  const form = app.querySelector("#compose-form");
  const fillChapters = () => {
    const book = form.book.value;
    const chapters = chaptersOf(book);
    form.chapter.innerHTML = chapters.map((c) => `<option value="${c.id}">第${c.number}章 ${esc(c.title)}</option>`).join("");
    fillSections();
  };
  const fillSections = () => {
    const sections = state.data.sections.filter((s) => s.chapterId === form.chapter.value);
    form.section.innerHTML = sections.map((s) => `<option value="${s.id}">${esc(s.number)} ${esc(s.title)}</option>`).join("");
    preview();
  };
  const preview = () => {
    const mode = form.mode.value;
    const scope = scopeOf(form, stu);
    const pool = questionsFor(scope.kpIds.map((k) => k.id));
    const preferred = preferredPlan(mode, scope.kpIds.length);
    const plan = choosePlan(preferred, pool).plan;
    form.querySelector("#compose-preview").textContent = scope.empty
      ? scope.empty
      : `${scope.title} · 可用题 ${pool.length} · ${plan ? `${plan.label} ${plan.timeMin} 分钟` : "题目不足"}`;
  };
  form.book.onchange = fillChapters;
  form.chapter.onchange = fillSections;
  form.onchange = preview;
  fillChapters();
  form.onsubmit = (event) => {
    event.preventDefault();
    const mode = form.mode.value;
    const scope = scopeOf(form, stu);
    if (scope.empty) return alert(scope.empty);
    const preferred = preferredPlan(mode, scope.kpIds.length);
    const seen = attemptsOf().map((a) => a.qid);
    const paper = buildPaper({
      questions: state.data.questions,
      kpIds: scope.kpIds.map((k) => k.id),
      preferredPlan: preferred,
      seed: Date.now() % 100000,
      excludeIds: mode === "remedial" ? seen : [],
      timeMin: mode === "midterm" ? 100 : undefined,
      title: scope.title,
    });
    if (!paper.items.length) return alert(paper.warnings.join("\n") || "无法组卷");
    const exam = {
      ...paper, id: uid("exam"), studentId: stu.id, mode, createdAt: Date.now(), startedAt: null,
      status: "ready", chapterIds: scope.chapterIds, totalScore: null, gradedAt: null, recorded: false,
    };
    state.db.exams[stu.id] = examsOf().concat(exam);
    persist();
    go(`/exam/${exam.id}`);
  };
}

function preferredPlan(mode, kpCount) {
  if (mode === "section" || mode === "remedial") return kpCount < 3 ? "quiz" : "section";
  if (mode === "unit") return "unit";
  if (mode === "progress") return kpCount >= 18 ? "final" : kpCount >= 8 ? "unit" : "section";
  return "final";
}

function scopeOf(form, stu) {
  const mode = form.mode.value;
  const book = state.data.books.find((b) => b.id === form.book.value);
  if (mode === "remedial") {
    const map = masteryMap(attemptsOf(), state.data.kps.map((k) => k.id));
    const kpById = Object.fromEntries(state.data.kps.map((k) => [k.id, k]));
    const ids = remedialKpIds(kpById, map);
    if (!ids.length) return { empty: "目前没有已测且薄弱的知识点。先完成一次测评。" };
    return { title: "针对性巩固", kpIds: state.data.kps.filter((k) => ids.includes(k.id)), chapterIds: [] };
  }
  if (mode === "progress") {
    const current = state.data.chapters.find((c) => c.id === stu.progressChapterId);
    const chapters = state.data.chapters.filter((c) => c.order > 0 && current && c.order <= current.order);
    const kpIds = kpsIn(chapters.map((c) => c.id));
    if (!kpIds.length) return { empty: "请先在档案里选择已学到的章节。" };
    return { title: `按进度 · 至${current.title}`, kpIds, chapterIds: chapters.map((c) => c.id) };
  }
  if (mode === "year") {
    const chapters = state.data.chapters.filter((c) => c.grade === Number(stu.grade) && c.order > 0);
    return { title: `${stu.grade}年级学年综合`, kpIds: kpsIn(chapters.map((c) => c.id)), chapterIds: chapters.map((c) => c.id) };
  }
  let chapters = chaptersOf(book.id);
  if (mode === "midterm") chapters = firstHalf(chapters);
  if (mode === "section") {
    const section = state.data.sections.find((s) => s.id === form.section.value);
    const kpIds = state.data.kps.filter((k) => k.sectionId === section.id);
    if (!questionsFor(kpIds.map((k) => k.id)).length) return { empty: "这一节的题目还在补充。当前可以完整使用小学基础、七年级、八年级和九年级。" };
    return { title: `${book.gradeLabel} ${section.number} ${section.title}`, kpIds, chapterIds: [form.chapter.value] };
  }
  if (mode === "unit") chapters = chapters.filter((c) => c.id === form.chapter.value);
  const kpIds = kpsIn(chapters.map((c) => c.id));
  const label = { midterm: "模拟期中", final: "模拟期末", unit: "单元测" }[mode] || mode;
  if (!kpIds.length) return { empty: "这一册还没有可选章节。" };
  const hasQuestions = questionsFor(kpIds.map((k) => k.id)).length > 0;
  if (!hasQuestions) return { empty: "这一册的题目还在补充。当前可以完整使用小学基础、七年级、八年级和九年级。" };
  return { title: `${book.gradeLabel} ${label}`, kpIds, chapterIds: chapters.map((c) => c.id) };
}

function findExam(id) {
  for (const list of Object.values(state.db.exams)) {
    const exam = list.find((item) => item.id === id);
    if (exam) return exam;
  }
  return null;
}

function examView(id) {
  const exam = findExam(id);
  if (!exam) return shell("<p>找不到这份试卷。</p>");
  if (exam.status === "done") return go(`/report/${id}`);
  if (exam.status === "selfscore" || exam.status === "tag") return gradeView(exam);
  if (!exam.startedAt) {
    return shell($(`
      <section class="card">
        <h1>${esc(exam.title)}</h1>
        <p>共 ${exam.items.length} 题，满分 ${exam.total} 分，时限 ${exam.timeMin} 分钟。</p>
        ${(exam.warnings || []).map((w) => `<p class="muted">${esc(w)}</p>`).join("")}
        <p class="muted">参照福建省中考的题型比例和约 7:2:1 的难度结构组卷。题目为原创，不是真题。</p>
        <button class="btn" data-action="begin" data-id="${exam.id}" data-testid="begin-exam">开始答题</button>
      </section>
    `));
  }
  const index = Number(sessionStorage.getItem(`cursor-${exam.id}`) || 0);
  const item = exam.items[Math.min(index, exam.items.length - 1)];
  const q = state.qById.get(item.qid);
  const remain = Math.max(0, exam.timeMin * 60 - Math.floor((Date.now() - exam.startedAt) / 1000));
  if (remain === 0) return submitExam(exam);
  shell($(`
    <div class="row no-print">
      <strong>${esc(exam.title)}</strong>
      <span class="timer ${remain <= 300 ? "low" : ""}" data-timer>${formatTime(remain)}</span>
      <button class="btn secondary" data-action="flag" data-id="${exam.id}">${item.flagged ? "取消标记" : "标记"}</button>
      <button class="btn seal" data-action="submit" data-id="${exam.id}" data-testid="submit-exam">交卷</button>
    </div>
    <section class="card" style="margin-top:12px" data-qid="${q.id}">
      <p class="muted">第 ${index + 1} / ${exam.items.length} 题 · ${labelType(q.type)} · ${item.score} 分 · 难度 ${q.difficulty}</p>
      <div class="q-stem">${esc(q.stem)}</div>
      ${answerBox(q, item)}
    </section>
    <div class="row" style="margin-top:12px">
      <button class="btn secondary" data-action="prev" data-id="${exam.id}">上一题</button>
      <button class="btn secondary" data-action="next" data-id="${exam.id}">下一题</button>
    </div>
    <p class="muted" data-progress aria-live="polite"></p>
    <div class="qnav">
      ${exam.items.map((it, i) => `<button class="${i === index ? "on" : ""} ${it.flagged ? "flag" : ""}" data-action="goto" data-id="${exam.id}" data-index="${i}">${i + 1}</button>`).join("")}
    </div>
  `));
  const buttons = app.querySelectorAll(".qnav button");
  const progress = app.querySelector("[data-progress]");
  function updateProgress() {
    let count = 0;
    exam.items.forEach((entry, i) => {
      const answered = hasAnswer(entry);
      if (answered) count++;
      buttons[i].classList.toggle("answered", answered);
      buttons[i].setAttribute("aria-label", `第 ${i + 1} 题，${answered ? "已答" : "未答"}${entry.flagged ? "，已标记" : ""}`);
    });
    progress.textContent = `已答 ${count} / ${exam.items.length} · 未答 ${exam.items.length - count}`;
  }
  updateProgress();
  bindAnswer(exam, item, q, updateProgress);
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    const left = Math.max(0, exam.timeMin * 60 - Math.floor((Date.now() - exam.startedAt) / 1000));
    const el = document.querySelector("[data-timer]");
    if (el) {
      el.textContent = formatTime(left);
      el.classList.toggle("low", left <= 300);
    }
    if (left <= 0) { clearInterval(state.timer); submitExam(exam); }
  }, 1000);
}

function labelType(type) {
  return { single: "单选", multi: "多选", blank: "填空", solve: "解答" }[type] || type;
}
function formatTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}
function answerBox(q, item) {
  if (q.type === "single" || q.type === "multi") {
    const input = q.type === "single" ? "radio" : "checkbox";
    const selected = new Set(q.type === "single" ? [item.response] : item.response || []);
    return `<div class="options">${q.options.map((o) => `<label><input type="${input}" name="choice" value="${o.key}" ${selected.has(o.key) ? "checked" : ""}> <span>${o.key}. ${esc(o.text)}</span></label>`).join("")}</div>`;
  }
  if (q.type === "blank") return `<label class="field">答案<input data-blank value="${esc(item.response || "")}" data-testid="blank-input"></label>`;
  return `<label class="field">作答<textarea data-solve>${esc(item.response || "")}</textarea></label>`;
}
function hasAnswer({ response }) {
  return Array.isArray(response) ? response.length > 0 : String(response ?? "").trim() !== "";
}

function bindAnswer(exam, item, q, onChange) {
  const save = () => { persist(); onChange?.(); };
  if (q.type === "single") {
    app.querySelectorAll("input[name=choice]").forEach((el) => el.onchange = () => { item.response = el.value; save(); });
  } else if (q.type === "multi") {
    app.querySelectorAll("input[name=choice]").forEach((el) => el.onchange = () => {
      item.response = [...app.querySelectorAll("input[name=choice]:checked")].map((node) => node.value);
      save();
    });
  } else if (q.type === "blank") {
    app.querySelector("[data-blank]").oninput = (event) => { item.response = event.target.value; save(); };
  } else {
    app.querySelector("[data-solve]").oninput = (event) => { item.response = event.target.value; save(); };
  }
}

function submitExam(exam) {
  clearInterval(state.timer);
  for (const item of exam.items) {
    const q = state.qById.get(item.qid);
    if (q.type === "solve") continue;
    const graded = gradeObjective(q, item.response);
    item.auto = graded;
    item.errorType = graded.errorType;
  }
  exam.submittedAt = Date.now();
  exam.status = exam.items.some((it) => it.type === "solve") ? "selfscore" : "tag";
  persist();
  render();
}

function gradeView(exam) {
  if (exam.status === "selfscore") {
    const solves = exam.items.filter((it) => it.type === "solve");
    shell($(`
      <h1>解答题自评</h1>
      <p class="muted">对照标准答案和评分要点，勾选自己做到的步骤。客观题已经自动评分。</p>
      ${solves.map((item, idx) => {
        const q = state.qById.get(item.qid);
        return `<section class="card" style="margin-bottom:12px"><h2>解答 ${idx + 1}</h2><div class="q-stem">${esc(q.stem)}</div><p>你的作答：${esc(item.response || "（未作答）")}</p><p><strong>标准答案</strong></p><div>${esc(q.answer)}</div><p>${esc(q.explanation)}</p>${item.rubric.map((r, i) => `<label><input type="checkbox" data-rubric="${item.qid}" data-index="${i}" ${r.checked ? "checked" : ""}> ${esc(r.point)}（${r.score}分）</label>`).join("<br>")}</section>`;
      }).join("")}
      <button class="btn" data-action="finish-self" data-id="${exam.id}">完成自评</button>
    `));
    return;
  }
  const wrongs = exam.items.filter((item) => scoreOf(item) < item.score);
  shell($(`
    <h1>错因标注</h1>
    ${wrongs.length ? wrongs.map((item) => {
      const q = state.qById.get(item.qid);
      return `<section class="card" style="margin-bottom:12px"><div class="q-stem">${esc(q.stem)}</div><label class="field">错因<select data-error="${item.qid}">${state.data.meta.errorTypes.map((et) => `<option value="${et.id}" ${item.errorType === et.id ? "selected" : ""}>${esc(et.name)}</option>`).join("")}<option value="">暂不标注</option></select></label><p class="muted">${esc(errorAdvice(item.errorType))}</p></section>`;
    }).join("") : "<p>没有失分题。</p>"}
    <button class="btn" data-action="finish-tag" data-id="${exam.id}" data-testid="finish-tag">完成并查看报告</button>
  `));
}

function scoreOf(item) {
  if (item.type === "solve") return Number(item.selfScore) || 0;
  return Math.round((item.auto?.scoreRatio || 0) * item.score);
}

function finalize(exam) {
  if (exam.recorded) return;
  const stu = state.db.students.find((s) => s.id === exam.studentId);
  const now = Date.now();
  exam.totalScore = exam.items.reduce((s, item) => s + scoreOf(item), 0);
  exam.gradedAt = now;
  exam.status = "done";
  exam.recorded = true;
  const attempts = attemptsOf(stu.id).slice();
  for (const item of exam.items) {
    const q = state.qById.get(item.qid);
    const score = scoreOf(item);
    attempts.push({ qid: item.qid, kpIds: item.kpIds, difficulty: item.difficulty, score, max: item.score, at: now, examId: exam.id, errorType: item.errorType });
    const full = score >= item.score;
    if (!full) {
      const bag = state.db.wrong[stu.id] || {};
      bag[item.qid] = reviewSchedule(bag[item.qid] || { qid: item.qid, kpIds: item.kpIds, addedAt: now, errorTypes: [] }, { correct: false, score, max: item.score }, now);
      if (item.errorType) bag[item.qid].errorTypes = [...new Set([...(bag[item.qid].errorTypes || []), item.errorType])];
      state.db.wrong[stu.id] = bag;
      if (q.difficulty >= 4) {
        const stars = state.db.stars[stu.id] || {};
        if (!stars[item.qid]) stars[item.qid] = { qid: item.qid, at: now, auto: true, manual: false, hidden: false };
        state.db.stars[stu.id] = stars;
      }
    }
  }
  state.db.attempts[stu.id] = attempts;
  persist();
}

function reportView(id) {
  const exam = findExam(id);
  if (!exam || exam.status !== "done") return shell("<p>报告还没有生成。</p>");
  const stu = state.db.students.find((s) => s.id === exam.studentId);
  const attempts = attemptsOf(stu.id);
  const kpIds = [...new Set(exam.items.flatMap((item) => item.kpIds))];
  const map = masteryMap(attempts, kpIds);
  const kpById = Object.fromEntries(state.data.kps.map((k) => [k.id, k]));
  const weak = kpIds.filter((kid) => map[kid].n && map[kid].theta < 0.6);
  const traces = weak.map((kid) => ({ id: kid, ...traceCauses(kid, kpById, masteryMap(attempts, state.data.kps.map((k) => k.id))) }));
  const errorCounts = {};
  for (const item of exam.items) if (item.errorType && scoreOf(item) < item.score) errorCounts[item.errorType] = (errorCounts[item.errorType] || 0) + 1;
  shell($(`
    <div class="row no-print"><button class="btn secondary" onclick="print()">打印 / 存 PDF</button><a class="btn" href="#/compose">再测一次</a></div>
    <section class="card" id="report">
      <h1>${esc(exam.title)}</h1>
      <p class="score-big">${exam.totalScore} <span style="font-size:20px">/ ${exam.total}</span></p>
      <p>得分率 ${Math.round((exam.totalScore / exam.total) * 100)}%</p>
      <canvas id="radar" height="220"></canvas>
      <h2>知识点掌握</h2>
      <div class="table-scroll"><table><tr><th>知识点</th><th>掌握度</th><th>等级</th></tr>
        ${kpIds.map((kid) => `<tr><td>${esc(kpName(kid))}</td><td>${map[kid].n ? Math.round(map[kid].theta * 100) + "%" : "未测"}</td><td>${map[kid].level}</td></tr>`).join("")}
      </table></div>
      <h2>根因追溯</h2>
      ${traces.length ? traces.map((t) => `<p><strong>${esc(kpName(t.id))}</strong> 可能受 ${t.roots.filter((r) => r !== t.id).map((r) => esc(kpName(r))).join("、") || "当前知识点本身"} 影响。${t.untested.length ? `尚未检测：${t.untested.map((r) => esc(kpName(r))).join("、")}` : ""}</p>`).join("") : "<p>这次没有明显薄弱点。</p>"}
      <h2>错因</h2>
      ${Object.entries(errorCounts).map(([eid, n]) => `<p>${esc(errorAdvice(eid))}（${n} 题）</p>`).join("") || "<p>没有标注错因。</p>"}
    </section>
  `));
  const labels = kpIds.map((kid) => kpName(kid));
  const values = kpIds.map((kid) => Math.round((map[kid].theta || 0) * 100));
  destroyChart();
  const canvas = document.getElementById("radar");
  if (canvas && window.Chart) {
    state.chart = new window.Chart(canvas, { type: labels.length > 8 ? "bar" : "radar", data: { labels, datasets: [{ label: "掌握度", data: values, backgroundColor: "rgba(14,107,103,.25)", borderColor: "#0e6b67" }] }, options: { scales: labels.length > 8 ? { y: { min: 0, max: 100 } } : { r: { min: 0, max: 100 } } } });
  }
}

function wrongView() {
  const stu = student();
  if (!stu) return shell("<p>请先建立档案。</p>");
  const { params } = route();
  const entries = Object.values(state.db.wrong[stu.id] || {});
  const filtered = entries.filter((e) => {
    const q = state.qById.get(e.qid);
    if (!q) return false;
    if (params.chapter && q.chapterId !== params.chapter) return false;
    if (params.error && !(e.errorTypes || []).includes(params.error)) return false;
    if (params.status === "due" && !isDue(e)) return false;
    if (params.status === "mastered" && !e.mastered) return false;
    return true;
  });
  shell($(`
    <h1>错题本</h1>
    <form class="row" id="wrong-filter">
      <select name="chapter"><option value="">全部章节</option>${state.data.chapters.filter((c) => c.order > 0).map((c) => `<option value="${c.id}" ${params.chapter === c.id ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select>
      <select name="error"><option value="">全部错因</option>${state.data.meta.errorTypes.map((et) => `<option value="${et.id}" ${params.error === et.id ? "selected" : ""}>${esc(et.name)}</option>`).join("")}</select>
      <select name="status"><option value="">全部</option><option value="due" ${params.status === "due" ? "selected" : ""}>待复习</option><option value="mastered" ${params.status === "mastered" ? "selected" : ""}>已掌握</option></select>
    </form>
    ${filtered.map((e) => {
      const q = state.qById.get(e.qid);
      const when = e.nextReviewAt ? new Date(e.nextReviewAt).toLocaleDateString() : "";
      return `<section class="card" style="margin-top:12px"><div class="q-stem">${esc(q.stem)}</div><p class="muted">${e.mastered ? "已掌握" : `连续做对 ${e.correctStreak || 0} 次`} · 下次 ${esc(when)}</p><button class="btn" data-action="redo" data-qid="${e.qid}">重做</button> <button class="btn secondary" data-action="star" data-qid="${e.qid}">收藏</button></section>`;
    }).join("") || "<p>没有符合条件的错题。</p>"}
  `));
  app.querySelector("#wrong-filter").onchange = (event) => {
    const fd = new FormData(event.target.form);
    const qs = new URLSearchParams();
    for (const [k, v] of fd) if (v) qs.set(k, v);
    go(`/wrong?${qs}`);
  };
}

function starsView() {
  const stu = student();
  if (!stu) return shell("<p>请先建立档案。</p>");
  const stars = Object.values(state.db.stars[stu.id] || {}).filter((s) => !s.hidden);
  shell($(`<h1>难题收藏</h1>${stars.map((s) => {
    const q = state.qById.get(s.qid);
    if (!q) return "";
    return `<section class="card" style="margin-top:12px"><div class="q-stem">${esc(q.stem)}</div><p class="muted">${s.auto ? "难度≥4 且曾答错，自动收藏" : "手动收藏"} · 难度 ${q.difficulty}</p><button class="btn secondary" data-action="unstar" data-qid="${s.qid}">取消收藏</button></section>`;
  }).join("") || "<p>还没有收藏。</p>"}`));
}

function growthView() {
  const stu = student();
  if (!stu) return shell("<p>请先建立档案。</p>");
  const done = examsOf().filter((e) => e.status === "done");
  const chapters = [...new Set(done.flatMap((e) => e.chapterIds || []))].map((id) => state.data.chapters.find((c) => c.id === id)).filter(Boolean);
  const selected = route().params.chapter || chapters[0]?.id;
  const kpIds = selected ? kpsIn([selected]).map((k) => k.id) : [];
  const points = done.map((exam) => {
    const past = attemptsOf().filter((a) => a.at <= exam.gradedAt);
    const map = masteryMap(past, kpIds);
    const vals = kpIds.map((id) => map[id]).filter((m) => m.n);
    return { title: exam.title, at: exam.gradedAt, theta: vals.length ? vals.reduce((s, m) => s + m.theta, 0) / vals.length : null, score: exam.totalScore, total: exam.total };
  }).filter((p) => p.theta != null);
  shell($(`
    <h1>成长曲线</h1>
    <label class="field">章节<select id="growth-chapter">${chapters.map((c) => `<option value="${c.id}" ${c.id === selected ? "selected" : ""}>${esc(c.title)}</option>`).join("")}</select></label>
    <canvas id="growth" height="220"></canvas>
    <table><tr><th>测评</th><th>得分</th><th>本章掌握度</th></tr>${points.map((p) => `<tr><td>${esc(p.title)}</td><td>${p.score}/${p.total}</td><td>${Math.round(p.theta * 100)}%</td></tr>`).join("")}</table>
  `));
  const sel = app.querySelector("#growth-chapter");
  if (sel) sel.onchange = () => go(`/growth?chapter=${sel.value}`);
  destroyChart();
  const canvas = document.getElementById("growth");
  if (canvas && window.Chart && points.length) {
    state.chart = new window.Chart(canvas, { type: "line", data: { labels: points.map((p) => p.title), datasets: [{ label: "掌握度 %", data: points.map((p) => Math.round(p.theta * 100)), borderColor: "#0e6b67" }] }, options: { scales: { y: { min: 0, max: 100 } } } });
  }
}

function teacherView() {
  const rows = state.db.students.map((stu) => {
    const attempts = attemptsOf(stu.id);
    const map = masteryMap(attempts, state.data.kps.map((k) => k.id));
    const weak = weakKpIds(map);
    const exams = examsOf(stu.id).filter((e) => e.status === "done");
    const latest = exams[exams.length - 1];
    return { stu, weak, exams: exams.length, latest };
  });
  shell($(`
    <h1>教师 / 家长</h1>
    <p class="muted">这里汇总的是本机浏览器里的档案，不是线上班级。</p>
    <table><tr><th>学生</th><th>年级</th><th>测评</th><th>最近得分</th><th>薄弱点</th></tr>
      ${rows.map(({ stu, weak, exams, latest }) => `<tr><td>${esc(stu.name)}</td><td>${stu.grade}</td><td>${exams}</td><td>${latest ? `${latest.totalScore}/${latest.total}` : ""}</td><td>${weak.slice(0, 5).map((id) => esc(kpName(id))).join("、")}</td></tr>`).join("")}
    </table>
    <p><button class="btn" data-action="csv">导出 CSV</button></p>
  `));
}

function graphView() {
  const { params } = route();
  const chapterId = params.chapter || state.data.chapters.find((c) => c.order > 0)?.id;
  const chapter = state.data.chapters.find((c) => c.id === chapterId);
  const kps = state.data.kps.filter((k) => k.chapterId === chapterId);
  const focus = state.data.kps.find((k) => k.id === params.kp) || kps[0];
  const prereq = (focus?.prereq || []).map((id) => state.data.kps.find((k) => k.id === id)).filter(Boolean);
  const next = state.data.kps.filter((k) => k.prereq.includes(focus?.id));
  shell($(`
    <h1>知识图谱</h1>
    <label class="field">章节<select id="graph-chapter">${state.data.chapters.map((c) => `<option value="${c.id}" ${c.id === chapterId ? "selected" : ""}>${c.order ? esc(c.gradeLabel) + " " : ""}${esc(c.title)}</option>`).join("")}</select></label>
    <div class="grid two" style="margin-top:12px">
      <section class="card">${kps.map((k) => `<p><a href="#/graph?chapter=${chapterId}&kp=${k.id}">${esc(k.name)}</a></p>`).join("")}</section>
      ${focus ? `<section class="card"><h2>${esc(focus.name)}</h2><p>${esc(focus.description)}</p><p>前置：${prereq.map((k) => esc(k.name)).join("、") || "无"}</p><p>后续：${next.map((k) => esc(k.name)).join("、") || "无"}</p><p class="muted">${esc(focus.sectionNumber)} ${esc(focus.sectionTitle)}</p></section>` : ""}
    </div>
  `));
  app.querySelector("#graph-chapter").onchange = (event) => go(`/graph?chapter=${event.target.value}`);
}

function render() {
  const { parts } = route();
  const [name, id] = parts;
  if (!state.data) return;
  if (!name) return homeView();
  if (name === "students") return studentsView();
  if (name === "compose") return composeView();
  if (name === "exam") return examView(id);
  if (name === "report") return reportView(id);
  if (name === "wrong") return wrongView();
  if (name === "stars") return starsView();
  if (name === "growth") return growthView();
  if (name === "teacher") return teacherView();
  if (name === "graph") return graphView();
  shell("<p>没有这一页。</p>");
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const exam = button.dataset.id ? findExam(button.dataset.id) : null;
  if (action === "switch") { state.db.activeId = button.dataset.id; persist(); render(); }
  if (action === "delete-student") {
    const sid = button.dataset.id;
    state.db.students = state.db.students.filter((s) => s.id !== sid);
    if (state.db.activeId === sid) state.db.activeId = state.db.students[0]?.id || null;
    persist(); render();
  }
  if (action === "export") {
    const blob = new Blob([JSON.stringify(state.db, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cnqz-backup.json";
    a.click();
  }
  if (action === "begin" && exam) { exam.startedAt = Date.now(); exam.status = "doing"; persist(); render(); }
  if (action === "flag" && exam) {
    const index = Number(sessionStorage.getItem(`cursor-${exam.id}`) || 0);
    exam.items[index].flagged = !exam.items[index].flagged;
    persist(); render();
  }
  if (action === "prev" || action === "next" || action === "goto") {
    const index = action === "goto" ? Number(button.dataset.index) : Number(sessionStorage.getItem(`cursor-${exam.id}`) || 0) + (action === "next" ? 1 : -1);
    sessionStorage.setItem(`cursor-${exam.id}`, String(Math.max(0, Math.min(exam.items.length - 1, index))));
    render();
  }
  if (action === "submit" && exam) {
    const missing = exam.items.flatMap((item, i) => hasAnswer(item) ? [] : [i + 1]);
    if (missing.length && !confirm(`还有 ${missing.length} 题未答（第 ${missing.join("、")} 题）。确定交卷吗？取消将返回第一道未答题。`)) {
      sessionStorage.setItem(`cursor-${exam.id}`, String(missing[0] - 1));
      return render();
    }
    submitExam(exam);
  }
  if (action === "finish-self" && exam) {
    for (const item of exam.items.filter((it) => it.type === "solve")) {
      const boxes = [...app.querySelectorAll(`[data-rubric="${item.qid}"]`)];
      item.selfScore = boxes.reduce((sum, box, i) => sum + (box.checked ? item.rubric[i].score : 0), 0);
      item.rubric.forEach((r, i) => { r.checked = boxes[i]?.checked || false; });
    }
    exam.status = "tag";
    persist(); render();
  }
  if (action === "finish-tag" && exam) {
    app.querySelectorAll("[data-error]").forEach((sel) => {
      const item = exam.items.find((it) => it.qid === sel.dataset.error);
      if (item) item.errorType = sel.value || null;
    });
    finalize(exam);
    go(`/report/${exam.id}`);
  }
  if (action === "redo") go(`/practice?qid=${button.dataset.qid}`);
  if (action === "star" || action === "unstar") {
    const stu = student();
    const stars = state.db.stars[stu.id] || {};
    if (action === "unstar") { if (stars[button.dataset.qid]) stars[button.dataset.qid].hidden = true; }
    else stars[button.dataset.qid] = { qid: button.dataset.qid, at: Date.now(), auto: false, manual: true, hidden: false };
    state.db.stars[stu.id] = stars;
    persist(); render();
  }
  if (action === "csv") {
    const students = state.db.students.map((stu) => {
      const attempts = attemptsOf(stu.id);
      const map = masteryMap(attempts, state.data.kps.map((k) => k.id));
      const weak = weakKpIds(map);
      const exams = examsOf(stu.id).filter((e) => e.status === "done");
      const latest = exams.at(-1);
      return {
        name: stu.name, gradeLabel: `${stu.grade}年级`, progressLabel: progressLabel(stu), examCount: exams.length,
        latestScore: latest?.totalScore ?? "", latestMax: latest?.total ?? "", weakCount: weak.length,
        weakRows: weak.map((id) => [stu.name, state.data.kps.find((k) => k.id === id)?.chapterTitle || "", kpName(id), `${Math.round(map[id].theta * 100)}%`, map[id].n, map[id].level]),
      };
    });
    const blob = new Blob([teacherCsv({ students })], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cnqz-class.csv";
    a.click();
  }
});

app.addEventListener("change", (event) => {
  if (event.target.id !== "import-file") return;
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const db = JSON.parse(reader.result);
      if (!db.students) throw new Error("格式不对");
      state.db = { ...emptyDB(), ...db };
      persist();
      render();
    } catch (error) { alert(error.message); }
  };
  reader.readAsText(file);
});

function practiceView() {
  const qid = route().params.qid;
  const q = state.qById.get(qid);
  const stu = student();
  if (!q || !stu) return shell("<p>找不到题目。</p>");
  shell($(`<section class="card"><div class="q-stem">${esc(q.stem)}</div>${answerBox(q, { response: q.type === "multi" ? [] : "" })}<p><button class="btn" data-action="practice-grade" data-qid="${q.id}">提交</button></p><div id="practice-result"></div></section>`));
  const item = { response: q.type === "multi" ? [] : "" };
  bindAnswer({ items: [item] }, item, q);
  app.querySelector("[data-action=practice-grade]").onclick = () => {
    const graded = q.type === "solve" ? null : gradeObjective(q, item.response);
    const correct = graded ? graded.correct : false;
    const bag = state.db.wrong[stu.id] || {};
    if (bag[q.id]) bag[q.id] = reviewSchedule(bag[q.id], { correct, score: correct ? 1 : 0, max: 1 }, Date.now());
    state.db.wrong[stu.id] = bag;
    const attempts = attemptsOf();
    attempts.push({ qid: q.id, kpIds: q.kpIds, difficulty: q.difficulty, score: correct ? 1 : 0, max: 1, at: Date.now(), examId: "practice" });
    state.db.attempts[stu.id] = attempts;
    persist();
    app.querySelector("#practice-result").innerHTML = `<p>${correct ? "做对了" : "还不对"}。${bag[q.id]?.mastered ? "这道题已标记为掌握。" : ""}</p><div>${esc(q.explanation || "")}</div>`;
    renderMath(app.querySelector("#practice-result"));
  };
}

const originalRender = render;
function renderWithPractice() {
  if (route().parts[0] === "practice") return practiceView();
  return originalRender();
}

window.addEventListener("hashchange", () => { clearInterval(state.timer); renderWithPractice(); });

loadData().then(() => renderWithPractice()).catch((error) => {
  app.innerHTML = `<main class="main"><h1>题库没有加载成功</h1><p>${esc(error.message)}</p><p>请通过静态服务器打开本站，不要直接双击本地文件。</p></main>`;
});
