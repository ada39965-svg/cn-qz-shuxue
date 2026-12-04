import test from "node:test";
import assert from "node:assert/strict";
import {
  parseRational, ratEq, rat, expandPoly, polyEqual, isSimplifiedPoly, matchesFactors,
  parseRadical, radicalEqual, parseSci, sciEqual, parsePiCoef, gradeObjective,
  masteryFromAttempts, difficultyWeight, reviewSchedule, buildPaper, planTotal, PLANS,
  scaleRubric, traceCauses, remedialKpIds, difficultyQuotas, bandOf,
} from "../js/logic.js";

function polyMap(obj) {
  const m = new Map();
  for (const [k, v] of Object.entries(obj)) m.set(k, rat(v[0], v[1]));
  return m;
}

test("有理数等价", () => {
  assert.ok(ratEq(parseRational("1/2"), rat(1, 2)));
  assert.ok(ratEq(parseRational("0.5"), rat(1, 2)));
  assert.ok(ratEq(parseRational("-3"), rat(-3, 1)));
  assert.ok(ratEq(parseRational("0"), rat(0, 1)));
  assert.ok(ratEq(parseRational("\\frac{3}{4}"), rat(3, 4)));
  assert.equal(ratEq(parseRational("0.33"), rat(1, 3)), false);
});

test("多项式与因式分解", () => {
  assert.ok(polyEqual(expandPoly("-y^2"), polyMap({ "0,2": [-1, 1] })));
  assert.ok(polyEqual(expandPoly("(x-2)(x-3)"), expandPoly("x^2-5x+6")));
  assert.ok(isSimplifiedPoly("3+2x", expandPoly("2x+3")));
  assert.equal(isSimplifiedPoly("x+x", expandPoly("2x")), false);
  const target = expandPoly("x^2-5x+6");
  assert.equal(matchesFactors("(x-2)(x-3)", target), true);
  assert.equal(matchesFactors("x^2-5x+6", target), false);
  assert.equal(matchesFactors("(x+1)^2", expandPoly("x^2+2x+1")), true);
});

test("根式、科学记数法和圆周率", () => {
  assert.ok(radicalEqual(parseRadical("\\sqrt{12}"), parseRadical("2\\sqrt{3}")));
  assert.ok(sciEqual({ mantissa: 3.45, exp: 6, neg: false }, parseSci("3.45\\times 10^{6}")));
  assert.equal(parseSci("32\\times 10^{5}"), null);
  assert.ok(ratEq(parsePiCoef("12\\pi"), rat(12, 1)));
});

test("选择、多选和填空", () => {
  const blank = { type: "blank", gradeSpec: { mode: "numeric", n: 1, d: 2 }, commonErrors: [{ answer: "2", gradeSpec: { mode: "numeric", n: 2, d: 1 }, errorType: "et_calc" }] };
  assert.equal(gradeObjective(blank, "0.5").correct, true);
  assert.equal(gradeObjective(blank, "2").errorType, "et_calc");
  const multi = { type: "multi", answer: "AC", options: [{ key: "A" }, { key: "B", errorType: "et_formula" }, { key: "C" }, { key: "D", errorType: "et_concept" }] };
  assert.equal(gradeObjective(multi, ["C", "A"]).scoreRatio, 1);
  assert.equal(gradeObjective(multi, "A").scoreRatio, 0.5);
  assert.equal(gradeObjective(multi, "AB").scoreRatio, 0);
});

test("掌握度与错题间隔", () => {
  const now = Date.UTC(2026, 10, 23);
  const easy = masteryFromAttempts([{ at: now, difficulty: 1, score: 1, max: 1 }], now);
  const hard = masteryFromAttempts([{ at: now, difficulty: 5, score: 1, max: 1 }], now);
  assert.ok(hard.theta > easy.theta);
  assert.ok(difficultyWeight(5) > difficultyWeight(1));
  const t0 = Date.UTC(2026, 0, 1);
  let entry = reviewSchedule(null, { correct: false, score: 0, max: 4 }, t0);
  assert.equal(entry.nextReviewAt, t0 + 86400000);
  entry = reviewSchedule(entry, { correct: true, score: 4, max: 4 }, t0 + 86400000);
  entry = reviewSchedule(entry, { correct: true, score: 4, max: 4 }, entry.nextReviewAt);
  entry = reviewSchedule(entry, { correct: true, score: 4, max: 4 }, entry.nextReviewAt);
  assert.equal(entry.mastered, true);
});

test("组卷分值", () => {
  assert.equal(planTotal(PLANS.quiz), 40);
  assert.equal(planTotal(PLANS.section), 60);
  assert.equal(planTotal(PLANS.unit), 100);
  assert.equal(planTotal(PLANS.final), 150);
  const q25 = difficultyQuotas(25);
  assert.equal(q25.easy + q25.mid + q25.hard, 25);
  const questions = [];
  for (const [type, n] of [["single", 12], ["blank", 8], ["solve", 10]]) {
    for (let i = 0; i < n; i += 1) {
      questions.push({ id: `${type}-${i}`, type, difficulty: (i % 5) + 1, kpIds: ["k1"], rubric: type === "solve" ? [{ point: "步骤", score: 5 }, { point: "结果", score: 3 }] : null });
    }
  }
  const paper = buildPaper({ questions, kpIds: ["k1"], preferredPlan: "final", seed: 7 });
  assert.equal(paper.items.length, 25);
  assert.equal(paper.total, 150);
  const bands = { easy: 0, mid: 0, hard: 0 };
  for (const item of paper.items) bands[bandOf(item.difficulty)] += 1;
  assert.equal(bands.easy + bands.mid + bands.hard, 25);
  assert.equal(scaleRubric([{ point: "a", score: 5 }, { point: "b", score: 3 }], 14).reduce((s, r) => s + r.score, 0), 14);
});

test("根因追溯", () => {
  const kpById = { a: { prereq: ["b"] }, b: { prereq: ["c"] }, c: { prereq: [] } };
  const masteryById = { a: { n: 2, theta: 0.4 }, b: { n: 2, theta: 0.5 }, c: { n: 2, theta: 0.9 } };
  assert.deepEqual(traceCauses("a", kpById, masteryById).roots, ["b"]);
  assert.deepEqual(remedialKpIds(kpById, masteryById), ["b", "a"]);
});
