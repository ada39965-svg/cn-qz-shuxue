import { readFileSync } from "node:fs";
import { matchGrade, gradeObjective, ERROR_TYPE_IDS } from "../js/logic.js";

const curriculum = JSON.parse(readFileSync("data/curriculum.json", "utf8"));
const manifest = JSON.parse(readFileSync("data/manifest.json", "utf8"));
const questions = manifest.questionFiles.flatMap((file) => JSON.parse(readFileSync(`data/${file}`, "utf8")));
const kpById = Object.fromEntries(curriculum.kps.map((kp) => [kp.id, kp]));
const errors = [];
const ids = new Set();
const byKp = new Map();

for (const q of questions) {
  if (ids.has(q.id)) errors.push(`重复 id ${q.id}`);
  ids.add(q.id);
  if (!q.stem || !q.type || !q.kpIds?.length) errors.push(`${q.id} 缺字段`);
  if (q.difficulty < 1 || q.difficulty > 5) errors.push(`${q.id} 难度`);
  for (const kpId of q.kpIds) {
    if (!kpById[kpId]) errors.push(`${q.id} 未知知识点 ${kpId}`);
    if (!byKp.has(kpId)) byKp.set(kpId, []);
    byKp.get(kpId).push(q);
  }
  if (q.type === "single" || q.type === "multi") {
    const correct = (q.options || []).filter((o) => !o.errorType);
    if (q.type === "single" && correct.length !== 1) errors.push(`${q.id} 单选正确项不是 1`);
    if (q.type === "multi" && correct.length < 2) errors.push(`${q.id} 多选正确项不足`);
    if ((q.options || []).some((o) => o.errorType && !ERROR_TYPE_IDS.has(o.errorType))) errors.push(`${q.id} 错因`);
    const keys = (q.options || []).filter((o) => !o.errorType).map((o) => o.key).sort().join("");
    if (q.answer !== keys) errors.push(`${q.id} 答案字母 ${q.answer} != ${keys}`);
  }
  if (q.type === "blank") {
    if (!matchGrade(q.gradeSpec, q.checkAnswer)) errors.push(`${q.id} 填空标准答案无法判分 ${q.checkAnswer}`);
    if (!gradeObjective(q, q.checkAnswer).correct) errors.push(`${q.id} 判分函数不认可标准答案`);
  }
  if (q.type === "solve") {
    const sum = (q.rubric || []).reduce((s, r) => s + r.score, 0);
    if (sum !== q.score) errors.push(`${q.id} 评分要点 ${sum} != ${q.score}`);
    if (!q.answer || !q.explanation) errors.push(`${q.id} 解答题缺答案`);
  }
}

for (const kp of curriculum.kps) {
  for (const pid of kp.prereq) if (!kpById[pid]) errors.push(`${kp.id} 前置缺失 ${pid}`);
}
const requiredBooks = new Set(["p", "7s", "7x", "8s", "8x", "9s", "9x"]);
for (const kp of curriculum.kps.filter((item) => requiredBooks.has(item.bookId))) {
  const list = byKp.get(kp.id) || [];
  if (list.length < 8) errors.push(`${kp.id} 只有 ${list.length} 题`);
  const diffs = new Set(list.map((q) => q.difficulty));
  for (const d of [1, 2, 3, 4, 5]) if (list.length && !diffs.has(d)) errors.push(`${kp.id} 缺难度 ${d}`);
}

if (errors.length) {
  console.error(errors.slice(0, 30).join("\n"));
  console.error(`共 ${errors.length} 个问题`);
  process.exit(1);
}
const byBook = {};
for (const kp of curriculum.kps) byBook[kp.bookId] = (byBook[kp.bookId] || 0) + 1;
console.log("校验通过");
console.log("知识点", curriculum.kps.length, "题目", questions.length);
console.log("各册知识点", byBook);
console.log("已出题知识点", byKp.size);
