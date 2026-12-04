import {
  ERROR_TYPE_IDS,
  expandPoly,
  hashString,
  isSimplifiedPoly,
  matchGrade,
  matchesFactors,
  parseRadical,
  parseSci,
  rat,
  ratTex,
  shuffle,
} from "../js/logic.js";

const LETTERS = ["A", "B", "C", "D"];

export function texInt(n) {
  return n < 0 ? `-${Math.abs(n)}` : String(n);
}
export function texMid(n) {
  return n < 0 ? `(${n})` : String(n);
}

function stamp(kp, q) {
  return {
    ...q,
    grade: kp.grade,
    semester: kp.semester,
    bookId: kp.bookId,
    chapterId: kp.chapterId,
    sectionId: kp.sectionId,
    source: "original",
  };
}

function checkEt(et, stem) {
  if (!ERROR_TYPE_IDS.has(et)) throw new Error(`${stem} 未知错因 ${et}`);
}

export function numericBlank(kp, difficulty, stem, n, d, explanation, wrongs = []) {
  const value = rat(n, d);
  const spec = { mode: "numeric", n: value.n, d: value.d };
  const check = value.d === 1 ? String(value.n) : `${value.n}/${value.d}`;
  const seen = new Set([`${value.n}/${value.d}`]);
  const commonErrors = [];
  for (const w of wrongs) {
    const r = rat(w.n, w.d);
    const key = `${r.n}/${r.d}`;
    if (seen.has(key)) continue;
    seen.add(key);
    checkEt(w.et, stem);
    commonErrors.push({
      answer: r.d === 1 ? String(r.n) : `${r.n}/${r.d}`,
      gradeSpec: { mode: "numeric", n: r.n, d: r.d },
      errorType: w.et,
      note: w.note,
    });
  }
  let pad = 1;
  while (commonErrors.length < 3) {
    const r = rat(value.n + pad * value.d, value.d);
    pad += 1;
    const key = `${r.n}/${r.d}`;
    if (seen.has(key)) continue;
    seen.add(key);
    commonErrors.push({
      answer: r.d === 1 ? String(r.n) : `${r.n}/${r.d}`,
      gradeSpec: { mode: "numeric", n: r.n, d: r.d },
      errorType: "et_calc",
      note: "结果与正确值不同",
    });
  }
  if (!matchGrade(spec, check)) throw new Error(`填空无法判分 ${stem}`);
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: `$${ratTex(value)}$`,
    checkAnswer: check,
    gradeSpec: spec,
    commonErrors: commonErrors.slice(0, 4),
    explanation,
    score: 4,
  });
}

export function numericSingle(kp, difficulty, stem, n, d, explanation, wrongs = []) {
  const value = rat(n, d);
  const correct = `$${ratTex(value)}$`;
  const seen = new Set([correct]);
  const opts = [];
  for (const w of wrongs) {
    const r = rat(w.n, w.d);
    const text = `$${ratTex(r)}$`;
    if (seen.has(text)) continue;
    seen.add(text);
    checkEt(w.et, stem);
    opts.push({ text, errorType: w.et, note: w.note });
  }
  let pad = 1;
  while (opts.length < 3) {
    const r = rat(value.n + pad * value.d, value.d);
    pad += 1;
    const text = `$${ratTex(r)}$`;
    if (seen.has(text)) continue;
    seen.add(text);
    opts.push({ text, errorType: "et_calc", note: "结果不正确" });
  }
  return single(kp, { difficulty, stem, correct, wrongs: opts.slice(0, 3), explanation });
}

export function single(kp, a, b, c, d, e, f = 4) {
  const spec = typeof a === "object" ? { score: 4, ...a } : { difficulty: a, stem: b, correct: c, wrongs: d, explanation: e, score: f };
  const { difficulty, stem, correct, wrongs, explanation, score } = spec;
  if (!wrongs || wrongs.length < 3) throw new Error(`选项不足 ${stem}`);
  const packed = [{ text: correct, errorType: null, note: "这一项符合题意" }, ...wrongs.slice(0, 3)];
  if (new Set(packed.map((item) => item.text)).size !== 4) throw new Error(`选项重复 ${stem}`);
  const ordered = shuffle(packed, hashString(`${kp.id}|${stem}|${correct}`));
  const options = ordered.map((item, index) => ({
    key: LETTERS[index],
    text: item.text,
    errorType: item.errorType,
    note: item.note || "",
  }));
  const answer = options.find((o) => o.errorType == null).key;
  const notes = options.map((o) => (o.errorType ? `${o.key}：${o.note}` : `${o.key} 正确。`)).join("");
  return stamp(kp, { type: "single", difficulty, stem, options, answer, explanation: `${explanation}${notes}`, score });
}

export function multi(kp, difficulty, stem, entries, explanation, score = 4) {
  if (entries.length !== 4 || entries.filter((e) => e.ok).length < 2) throw new Error(`多选结构不对 ${stem}`);
  const packed = entries.map((e) => {
    if (!e.ok) checkEt(e.et, stem);
    return { text: e.text, errorType: e.ok ? null : e.et, note: e.note || (e.ok ? "正确" : "不正确") };
  });
  if (new Set(packed.map((e) => e.text)).size !== 4) throw new Error(`多选重复 ${stem}`);
  const ordered = shuffle(packed, hashString(`${kp.id}|multi|${stem}`));
  const options = ordered.map((item, index) => ({ key: LETTERS[index], text: item.text, errorType: item.errorType, note: item.note }));
  const answer = options.filter((o) => !o.errorType).map((o) => o.key).sort().join("");
  const notes = options.map((o) => (o.errorType ? `${o.key}：${o.note}` : `${o.key} 正确。`)).join("");
  return stamp(kp, { type: "multi", difficulty, stem, options, answer, explanation: `${explanation}${notes}`, score });
}

export function solve(kp, difficulty, stem, answer, explanation, steps, score = 8) {
  if (!steps || steps.length !== 3) throw new Error(`解答题要点不足 ${stem}`);
  return stamp(kp, {
    type: "solve",
    difficulty,
    stem,
    answer,
    explanation,
    rubric: [
      { point: steps[0], score: 3 },
      { point: steps[1], score: 3 },
      { point: steps[2], score: 2 },
    ],
    score,
  });
}

export function exactBlank(kp, difficulty, stem, accept, explanation, wrongs = []) {
  const spec = { mode: "exact", accept };
  if (!matchGrade(spec, accept[0])) throw new Error(`精确填空失败 ${stem}`);
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: accept[0],
    checkAnswer: accept[0],
    gradeSpec: spec,
    commonErrors: wrongs.map((w) => ({ answer: w.answer, errorType: w.et, note: w.note })),
    explanation,
    score: 4,
  });
}

export function polyBlank(kp, difficulty, stem, expr, explanation) {
  const poly = expandPoly(expr);
  if (!poly || !isSimplifiedPoly(expr, poly)) throw new Error(`多项式不最简 ${expr}`);
  const terms = {};
  for (const [key, value] of poly) terms[key] = [value.n, value.d];
  const spec = { mode: "poly", terms };
  if (!matchGrade(spec, expr)) throw new Error(`多项式判分失败 ${expr}`);
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: `$${expr}$`,
    checkAnswer: expr,
    gradeSpec: spec,
    commonErrors: [],
    explanation,
    score: 4,
  });
}

export function factorBlank(kp, difficulty, stem, factored, expanded, explanation) {
  const poly = expandPoly(expanded);
  if (!matchesFactors(factored, poly)) throw new Error(`因式分解不匹配 ${factored}`);
  const terms = {};
  for (const [key, value] of poly) terms[key] = [value.n, value.d];
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: `$${factored}$`,
    checkAnswer: factored,
    gradeSpec: { mode: "factors", terms },
    commonErrors: [{ answer: expanded, errorType: "et_method", note: "这是展开式，还没有分解" }],
    explanation,
    score: 4,
  });
}

export function sciBlank(kp, difficulty, stem, mantissa, exp, explanation) {
  const spec = { mode: "sci", mantissa, exp, neg: false };
  const check = `${mantissa}\\times 10^{${exp}}`;
  if (!parseSci(check)) throw new Error(`科学记数法无效 ${check}`);
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: `$${check}$`,
    checkAnswer: check,
    gradeSpec: spec,
    commonErrors: [{ answer: `${mantissa}\\times 10^{${exp + 1}}`, errorType: "et_careless", note: "指数多了 1" }],
    explanation,
    score: 4,
  });
}

export function piBlank(kp, difficulty, stem, n, d, explanation) {
  const value = rat(n, d);
  const spec = { mode: "pi", n: value.n, d: value.d };
  const check = value.d === 1 ? `${value.n}\\pi` : `${value.n}/${value.d}\\pi`;
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: value.n === 1 && value.d === 1 ? "$\\pi$" : `$${ratTex(value)}\\pi$`,
    checkAnswer: check,
    gradeSpec: spec,
    commonErrors: [],
    explanation,
    score: 4,
  });
}

export function radicalBlank(kp, difficulty, stem, checkText, explanation) {
  const parsed = parseRadical(checkText);
  if (!parsed) throw new Error(`根式无效 ${checkText}`);
  const spec = { mode: "radical", coefN: parsed.coef.n, coefD: parsed.coef.d, rad: parsed.rad };
  const coef = parsed.rad === 1 ? ratTex(parsed.coef) : `${parsed.coef.n === 1 && parsed.coef.d === 1 ? "" : parsed.coef.n === -1 && parsed.coef.d === 1 ? "-" : ratTex(parsed.coef)}\\sqrt{${parsed.rad}}`;
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: `$${coef}$`,
    checkAnswer: checkText,
    gradeSpec: spec,
    commonErrors: [],
    explanation,
    score: 4,
  });
}

export function exprBlank(kp, difficulty, stem, body, explanation) {
  const poly = expandPoly(body);
  if (!poly || !isSimplifiedPoly(body, poly)) throw new Error(`解析式不最简 ${body}`);
  const terms = {};
  for (const [key, value] of poly) terms[key] = [value.n, value.d];
  const spec = { mode: "expr", terms };
  if (!matchGrade(spec, `y=${body}`)) throw new Error(`解析式判分失败 ${body}`);
  return stamp(kp, {
    type: "blank",
    difficulty,
    stem,
    answer: `$y=${body}$`,
    checkAnswer: `y=${body}`,
    gradeSpec: spec,
    commonErrors: [],
    explanation,
    score: 4,
  });
}

const PLAN = [
  ["blank", 1, 0],
  ["single", 1, 1],
  ["blank", 2, 2],
  ["single", 2, 3],
  ["single", 3, 4],
  ["blank", 4, 5],
];

export function arith(kp, cfg) {
  const qs = [];
  for (const [kind, diff, index] of PLAN) {
    const [a, b] = cfg.pairs[index];
    const v = cfg.compute(a, b);
    const stem = kind === "blank" ? `计算：$${cfg.symbol(a, b)}=$` : `计算 $${cfg.symbol(a, b)}$ 的结果是`;
    const explain = cfg.explain(a, b, v);
    const wrongs = cfg.wrongs(a, b, v);
    qs.push(kind === "blank" ? numericBlank(kp, diff, stem, v.n, v.d, explain, wrongs) : numericSingle(kp, diff, stem, v.n, v.d, explain, wrongs));
  }
  qs.push(multi(kp, 3, cfg.multiStem, cfg.multi, cfg.multiExplain));
  qs.push(cfg.solve4(kp));
  qs.push(cfg.solve5(kp));
  return finish(kp, qs);
}

export function finish(kp, list) {
  if (list.length < 8) throw new Error(`${kp.id} 只有 ${list.length} 题`);
  const types = { single: 0, multi: 0, blank: 0, solve: 0 };
  const diffs = new Set();
  for (const q of list) {
    types[q.type] += 1;
    diffs.add(q.difficulty);
  }
  for (const d of [1, 2, 3, 4, 5]) if (!diffs.has(d)) throw new Error(`${kp.id} 缺少难度 ${d}`);
  if (types.single < 3 || types.multi < 1 || types.blank < 2 || types.solve < 2) {
    throw new Error(`${kp.id} 题型不足 ${JSON.stringify(types)}`);
  }
  return list.map((q, index) => ({ ...q, id: `${kp.id}-${String(index + 1).padStart(2, "0")}`, kpIds: [kp.id] }));
}

export function W(n, d, et, note) {
  return { n, d, et, note };
}
