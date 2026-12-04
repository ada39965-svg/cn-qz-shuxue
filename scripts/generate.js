import { writeFileSync, mkdirSync } from "node:fs";
import { compileCurriculum, EDITION_NOTES } from "./curriculum.js";
import { buildEarly } from "./banks/early.js";
import { buildG7s } from "./banks/g7s.js";
import { buildG7sGeo } from "./banks/g7s-geo.js";
import { buildG7x } from "./banks/g7x.js";
import { buildG7xGeo } from "./banks/g7x-geo.js";
import { buildG8 } from "./banks/g8.js";
import { buildG8x } from "./banks/g8x.js";
import { buildG9s } from "./banks/g9s.js";
import { buildG9x } from "./banks/g9x.js";
import { MASTERY_DOC, ERROR_TYPES } from "../js/logic.js";

const curriculum = compileCurriculum();
const questions = [];
const covered = new Set();
function add(id, list) {
  if (covered.has(id)) throw new Error(`重复生成 ${id}`);
  if (!curriculum.kpById[id]) throw new Error(`未知知识点 ${id}`);
  covered.add(id);
  questions.push(...list);
}

const only = process.argv.slice(2);
const want = (name) => only.length === 0 || only.includes(name);
if (want("early")) buildEarly(curriculum.kpById, add);
if (want("g7s")) {
  buildG7s(curriculum.kpById, add);
  buildG7sGeo(curriculum.kpById, add);
}
if (want("g7x")) {
  buildG7x(curriculum.kpById, add);
  buildG7xGeo(curriculum.kpById, add);
}
if (want("g8")) buildG8(curriculum.kpById, add);
if (want("g8x")) buildG8x(curriculum.kpById, add);
if (want("g9s")) buildG9s(curriculum.kpById, add);
if (want("g9x")) buildG9x(curriculum.kpById, add);

mkdirSync("data/questions", { recursive: true });
writeFileSync("data/curriculum.json", JSON.stringify({ ...curriculum, kpById: undefined, editionNotes: EDITION_NOTES }, null, 2));
writeFileSync("data/meta.json", JSON.stringify({
  errorTypes: ERROR_TYPES,
  mastery: MASTERY_DOC,
  editionNotes: EDITION_NOTES,
  generatedAt: new Date().toISOString(),
}, null, 2));

const byBook = {};
for (const q of questions) {
  byBook[q.bookId] = byBook[q.bookId] || [];
  byBook[q.bookId].push(q);
}
const files = [];
for (const [bookId, list] of Object.entries(byBook)) {
  const file = `questions/${bookId}.json`;
  writeFileSync(`data/${file}`, JSON.stringify(list));
  files.push(file);
}
writeFileSync("data/manifest.json", JSON.stringify({ questionFiles: files, kpCount: curriculum.kps.length, questionCount: questions.length }, null, 2));
console.log(`题目 ${questions.length}，覆盖知识点 ${covered.size}/${curriculum.kps.length}`);
for (const [book, list] of Object.entries(byBook)) console.log(`  ${book}: ${list.length}`);
