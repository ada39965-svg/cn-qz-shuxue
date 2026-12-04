/** 判分、掌握度、组卷、错题间隔。不访问 DOM。 */

export const ERROR_TYPES = [
  { id: "et_concept", name: "概念不清", hint: "定义、分类或几何意义没有掌握" },
  { id: "et_calc", name: "计算失误", hint: "思路对，但运算过程出错" },
  { id: "et_reading", name: "审题错误", hint: "漏看条件、看错所求或单位" },
  { id: "et_method", name: "方法不会/思路缺失", hint: "不知道用哪条性质或哪种方法" },
  { id: "et_formula", name: "公式记错", hint: "公式、法则记混或用错" },
  { id: "et_careless", name: "粗心", hint: "抄错数、漏写符号、看错选项" },
  { id: "et_sign", name: "符号错误", hint: "正负号处理错误" },
  { id: "et_condition", name: "条件遗漏", hint: "忽略分母不为 0、根号内非负、增根等限制" },
];

export const ERROR_TYPE_IDS = new Set(ERROR_TYPES.map((e) => e.id));

export const THRESHOLDS = { weak: 0.6, developing: 0.75, good: 0.9, prereqWalk: 0.72 };

export const MASTERY_DOC = "掌握度按知识点分别估计，采用带时间衰减的 Beta–Elo 模型。先验为 Beta(2,2)，未作答时 θ=50%。得分比 r=得分/满分。难度权重 w_d=0.7+0.3×(难度−1)/4。距今 t 天的作答再乘 max(0.35, e^(−t/40))。α 增加 w·r，β 增加 w·(1−r)，θ=α/(α+β)。Elo 初值 1000，题目分 q=900+120×(难度−1)，期望 E=1/(1+10^((q−Elo)/400))，K=12+4×难度。薄弱判断以 θ 为准：未测；θ<60% 薄弱；<75% 发展中；<90% 良好；≥90% 优秀。巩固组卷纳入已测且 θ<60% 的点，并追溯已测且 θ<72% 的前置。尚未测过的直接前置只作提示，不再往更深处走。";

export function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function rat(n, d = 1) {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error(`非法有理数 ${n}/${d}`);
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

export function ratEq(a, b) {
  return a.n * b.d === b.n * a.d;
}

export function ratTex(a) {
  if (a.d === 1) return String(a.n);
  const sign = a.n < 0 ? "-" : "";
  return `${sign}\\frac{${Math.abs(a.n)}}{${a.d}}`;
}

export function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, seed) {
  const arr = list.slice();
  const rand = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function bandOf(difficulty) {
  if (difficulty <= 2) return "easy";
  if (difficulty === 3) return "mid";
  return "hard";
}

export function difficultyQuotas(n) {
  const raw = [0.7 * n, 0.2 * n, 0.1 * n];
  const base = raw.map((x) => Math.floor(x));
  let left = n - base.reduce((s, x) => s + x, 0);
  const order = raw
    .map((x, i) => ({ i, f: x - Math.floor(x) }))
    .sort((a, b) => b.f - a.f || a.i - b.i);
  for (let k = 0; k < left; k += 1) base[order[k].i] += 1;
  return { easy: base[0], mid: base[1], hard: base[2] };
}

export const PLANS = {
  quiz: { id: "quiz", timeMin: 30, label: "小卷", slots: [{ type: "single", count: 3, score: 4 }, { type: "multi", count: 1, score: 4 }, { type: "blank", count: 2, score: 4 }, { type: "solve", count: 2, score: 8 }] },
  section: { id: "section", timeMin: 45, label: "章节测", slots: [{ type: "single", count: 6, score: 4 }, { type: "multi", count: 1, score: 4 }, { type: "blank", count: 3, score: 4 }, { type: "solve", count: 2, score: 10 }] },
  unit: { id: "unit", timeMin: 70, label: "单元测", slots: [{ type: "single", count: 8, score: 4 }, { type: "multi", count: 2, score: 4 }, { type: "blank", count: 5, score: 4 }, { type: "solve", count: 4, score: 10 }] },
  final: { id: "final", timeMin: 120, label: "期末结构", slots: [{ type: "single", count: 10, score: 4 }, { type: "blank", count: 6, score: 4 }, { type: "solve", count: 5, score: 8 }, { type: "solve", count: 2, score: 10 }, { type: "solve", count: 1, score: 12 }, { type: "solve", count: 1, score: 14 }] },
};

export function planTotal(plan) {
  return plan.slots.reduce((s, slot) => s + slot.count * slot.score, 0);
}

function expandSlots(plan) {
  const slots = [];
  for (const slot of plan.slots) for (let i = 0; i < slot.count; i += 1) slots.push({ type: slot.type, score: slot.score });
  return slots;
}

const PLAN_ORDER = ["final", "unit", "section", "quiz"];

export function planFits(plan, pool) {
  const need = {};
  for (const slot of plan.slots) need[slot.type] = (need[slot.type] || 0) + slot.count;
  return Object.entries(need).every(([type, n]) => pool.filter((q) => q.type === type).length >= n);
}

export function choosePlan(preferred, pool) {
  const start = PLAN_ORDER.indexOf(preferred);
  const seq = start === -1 ? PLAN_ORDER : PLAN_ORDER.slice(start);
  for (const id of seq) if (planFits(PLANS[id], pool)) return { plan: PLANS[id], downgraded: id !== preferred };
  return { plan: null, downgraded: true };
}

export function scaleRubric(rubric, target) {
  const base = rubric.reduce((s, r) => s + r.score, 0);
  if (!base) return rubric.map((r) => ({ point: r.point, score: 0 }));
  const exact = rubric.map((r) => (r.score / base) * target);
  const floors = exact.map((x) => Math.floor(x));
  let left = target - floors.reduce((s, x) => s + x, 0);
  const order = exact.map((x, i) => ({ i, f: x - floors[i] })).sort((a, b) => b.f - a.f || a.i - b.i);
  for (let k = 0; k < left; k += 1) floors[order[k].i] += 1;
  return rubric.map((r, i) => ({ point: r.point, score: floors[i] }));
}

export function buildPaper({ questions, kpIds, preferredPlan = "section", seed = 1, excludeIds = [], timeMin, title = "测评" }) {
  const allow = new Set(kpIds);
  const exclude = new Set(excludeIds);
  const basePool = questions.filter((q) => q.kpIds.some((id) => allow.has(id)));
  let pool = basePool.filter((q) => !exclude.has(q.id));
  const warnings = [];
  if (!choosePlan(preferredPlan, pool).plan && exclude.size) {
    pool = basePool;
    warnings.push("未做题目不够，本次包含了部分已做过的题。");
  }
  const chosen = choosePlan(preferredPlan, pool);
  if (!chosen.plan) {
    return { title, timeMin: timeMin || 20, total: 0, items: [], warnings: warnings.concat(["题库不足以组成试卷。"]), planId: null, seed };
  }
  if (chosen.downgraded) warnings.push(`题目类型不够组成「${PLANS[preferredPlan].label}」，已改为「${chosen.plan.label}」（满分 ${planTotal(chosen.plan)} 分）。`);
  const slots = expandSlots(chosen.plan);
  const quotas = difficultyQuotas(slots.length);
  const bands = [...Array(quotas.easy).fill("easy"), ...Array(quotas.mid).fill("mid"), ...Array(quotas.hard).fill("hard")];
  const rand = mulberry32(seed);
  const shuffled = pool.map((q) => ({ q, k: rand() })).sort((a, b) => a.k - b.k).map((x) => x.q);
  const used = new Set();
  const kpUse = new Map();
  let fallbackNoted = false;
  const items = [];
  slots.forEach((slot, index) => {
    const band = bands[index];
    const fresh = (b) => shuffled.filter((q) => q.type === slot.type && !used.has(q.id) && (!b || bandOf(q.difficulty) === b));
    let cands = fresh(band);
    if (!cands.length) {
      for (const nb of band === "easy" ? ["mid", "hard"] : band === "mid" ? ["easy", "hard"] : ["mid", "easy"]) {
        cands = fresh(nb);
        if (cands.length) break;
      }
      if (cands.length && !fallbackNoted) {
        warnings.push("部分题目用邻近难度代替。");
        fallbackNoted = true;
      }
    }
    if (!cands.length) cands = fresh(null);
    if (!cands.length) return;
    cands.sort((a, b) => (kpUse.get(a.kpIds[0]) || 0) - (kpUse.get(b.kpIds[0]) || 0));
    const picked = cands[0];
    used.add(picked.id);
    kpUse.set(picked.kpIds[0], (kpUse.get(picked.kpIds[0]) || 0) + 1);
    items.push({
      qid: picked.id,
      type: picked.type,
      score: slot.score,
      difficulty: picked.difficulty,
      kpIds: picked.kpIds.slice(),
      rubric: picked.type === "solve" ? scaleRubric(picked.rubric, slot.score) : null,
      response: picked.type === "multi" ? [] : "",
      flagged: false,
      auto: null,
      selfScore: null,
      errorType: null,
    });
  });
  return { title, timeMin: timeMin || chosen.plan.timeMin, total: items.reduce((s, it) => s + it.score, 0), items, warnings: [...new Set(warnings)], planId: chosen.plan.id, seed, quotas };
}

export function normLoose(s) {
  return String(s ?? "").trim().replace(/\s+/g, "").replace(/[−–—－]/g, "-").replace(/＋/g, "+").replace(/＝/g, "=").replace(/[（]/g, "(").replace(/[）]/g, ")").replace(/[，、]/g, ",").replace(/。/g, ".").replace(/％/g, "%").toLowerCase();
}

export function normMath(s) {
  let t = normLoose(s);
  t = t.replace(/\\left|\\right|\\,|\\!/g, "");
  t = t.replace(/\\dfrac/g, "\\frac");
  t = t.replace(/\\cdot|\\times|×/g, "*");
  t = t.replace(/÷/g, "/");
  t = t.replace(/π/g, "\\pi");
  t = t.replace(/√/g, "\\sqrt");
  t = t.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
  t = t.replace(/\\sqrt\{([^{}]+)\}/g, "sqrt($1)");
  t = t.replace(/\\sqrt([a-z0-9]+)/g, "sqrt($1)");
  t = t.replace(/\{|\}/g, "");
  return t;
}

function insertImplicit(t) {
  return t.replace(/(\d)([a-z(])/g, "$1*$2").replace(/(\))(\(|\d|[a-z])/g, "$1*$2").replace(/([a-z])(\(|[a-z])/g, "$1*$2");
}

function polyKey(ex, ey) {
  return `${ex},${ey}`;
}
function polyFromRat(r) {
  const m = new Map();
  if (r.n !== 0) m.set(polyKey(0, 0), r);
  return m;
}
function polyAdd(a, b) {
  const m = new Map(a);
  for (const [k, v] of b) {
    const cur = m.get(k) || rat(0, 1);
    const sum = rat(cur.n * v.d + v.n * cur.d, cur.d * v.d);
    if (sum.n === 0) m.delete(k);
    else m.set(k, sum);
  }
  return m;
}
function polyScale(a, r) {
  const m = new Map();
  for (const [k, v] of a) {
    const p = rat(v.n * r.n, v.d * r.d);
    if (p.n !== 0) m.set(k, p);
  }
  return m;
}
function polyMul(a, b) {
  const m = new Map();
  for (const [ka, va] of a) {
    const [ax, ay] = ka.split(",").map(Number);
    for (const [kb, vb] of b) {
      const [bx, by] = kb.split(",").map(Number);
      const key = polyKey(ax + bx, ay + by);
      const prod = rat(va.n * vb.n, va.d * vb.d);
      const cur = m.get(key) || rat(0, 1);
      const sum = rat(cur.n * prod.d + prod.n * cur.d, cur.d * prod.d);
      if (sum.n === 0) m.delete(key);
      else m.set(key, sum);
    }
  }
  return m;
}
function polyPow(a, n) {
  let r = polyFromRat(rat(1, 1));
  for (let i = 0; i < n; i += 1) r = polyMul(r, a);
  return r;
}
function polyNeg(a) {
  return polyScale(a, rat(-1, 1));
}
export function polyEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) {
    const u = b.get(k);
    if (!u || !ratEq(u, v)) return false;
  }
  return true;
}

function tokenizeMath(input) {
  const raw = insertImplicit(normMath(input));
  if (!raw || /\\/.test(raw)) return null;
  const tokens = [];
  let i = 0;
  while (i < raw.length) {
    const c = raw[i];
    if (c === "." || (c >= "0" && c <= "9")) {
      let j = i;
      let saw = false;
      while (j < raw.length && raw[j] >= "0" && raw[j] <= "9") {
        saw = true;
        j += 1;
      }
      let frac = "";
      if (raw[j] === ".") {
        j += 1;
        const fs = j;
        while (j < raw.length && raw[j] >= "0" && raw[j] <= "9") j += 1;
        frac = raw.slice(fs, j);
        saw = saw || frac.length > 0;
      }
      if (!saw) return null;
      const digits = raw.slice(i, j).replace(".", "");
      const den = frac ? 10 ** frac.length : 1;
      const simplified = rat(Number(digits || "0"), den);
      tokens.push({ t: "num", v: simplified.n, d: simplified.d });
      i = j;
      continue;
    }
    if (c >= "a" && c <= "z") {
      let j = i + 1;
      while (j < raw.length && raw[j] >= "a" && raw[j] <= "z") j += 1;
      const word = raw.slice(i, j);
      if (word === "sqrt") tokens.push({ t: "sqrt" });
      else if (word.length === 1 && (word === "x" || word === "y")) tokens.push({ t: "var", v: word });
      else return null;
      i = j;
      continue;
    }
    if ("+-*/^()".includes(c)) {
      tokens.push({ t: c });
      i += 1;
      continue;
    }
    return null;
  }
  return tokens;
}

function parsePolyExpr(input) {
  const tokens = tokenizeMath(input);
  if (!tokens) return null;
  let pos = 0;
  const peek = () => tokens[pos];
  const eat = (kind) => {
    if (!peek() || peek().t !== kind) return null;
    return tokens[pos++];
  };
  function parseExpr() {
    let left = parseTerm();
    if (!left) return null;
    while (peek() && (peek().t === "+" || peek().t === "-")) {
      const op = tokens[pos++].t;
      const right = parseTerm();
      if (!right) return null;
      left = op === "+" ? polyAdd(left, right) : polyAdd(left, polyNeg(right));
    }
    return left;
  }
  function parseTerm() {
    let left = parseUnary();
    if (!left) return null;
    while (peek() && (peek().t === "*" || peek().t === "/")) {
      const op = tokens[pos++].t;
      const right = parseUnary();
      if (!right) return null;
      if (op === "*") left = polyMul(left, right);
      else {
        if (right.size !== 1 || !right.has("0,0")) return null;
        const coef = right.get("0,0");
        if (coef.n === 0) return null;
        left = polyScale(left, rat(coef.d, coef.n));
      }
    }
    return left;
  }
  function parseUnary() {
    if (peek() && peek().t === "+") {
      pos += 1;
      return parseUnary();
    }
    if (peek() && peek().t === "-") {
      pos += 1;
      const v = parseUnary();
      return v ? polyNeg(v) : null;
    }
    return parsePow();
  }
  function parsePow() {
    let base = parsePrimary();
    if (!base) return null;
    if (peek() && peek().t === "^") {
      pos += 1;
      const expTok = eat("num");
      if (!expTok || expTok.d !== 1 || expTok.v < 0 || expTok.v > 6) return null;
      base = polyPow(base, expTok.v);
    }
    return base;
  }
  function parsePrimary() {
    if (peek() && peek().t === "num") {
      const tok = tokens[pos++];
      return polyFromRat(rat(tok.v, tok.d || 1));
    }
    if (peek() && peek().t === "var") {
      const name = tokens[pos++].v;
      const m = new Map();
      m.set(name === "x" ? "1,0" : "0,1", rat(1, 1));
      return m;
    }
    if (eat("(")) {
      const inner = parseExpr();
      if (!inner || !eat(")")) return null;
      return inner;
    }
    return null;
  }
  const poly = parseExpr();
  if (!poly || pos !== tokens.length) return null;
  return poly;
}

export function expandPoly(input) {
  try {
    return parsePolyExpr(input);
  } catch {
    return null;
  }
}

export function parseRational(s) {
  const cleaned = String(s ?? "").trim().replace(/°|度$/u, "");
  if (!cleaned) return null;
  const math = normMath(cleaned);
  if (!math || /[a-z]/.test(math)) return null;
  const poly = expandPoly(cleaned);
  if (!poly) return null;
  if (poly.size === 0) return rat(0, 1);
  if (poly.size === 1 && poly.has("0,0")) return poly.get("0,0");
  return null;
}

export function isSimplifiedPoly(input, target) {
  const body = normMath(input).replace(/^y=/, "");
  if (!body || /[()*/]/.test(body)) return false;
  let t = body.replace(/-/g, "+-");
  if (t.startsWith("+")) t = t.slice(1);
  const parts = t.split("+").filter(Boolean);
  if (!parts.length) return false;
  const sigs = new Set();
  for (const p of parts) {
    const poly = expandPoly(p);
    if (!poly) return false;
    if (poly.size === 0) {
      if (parts.length > 1 || sigs.has("0,0")) return false;
      sigs.add("0,0");
      continue;
    }
    if (poly.size !== 1) return false;
    const key = [...poly.keys()][0];
    if (sigs.has(key)) return false;
    sigs.add(key);
  }
  const whole = expandPoly(body);
  return !!whole && polyEqual(whole, target);
}

function topFactors(input) {
  const tokens = tokenizeMath(input);
  if (!tokens) return null;
  let depth = 0;
  let start = 0;
  const pieces = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const tok = tokens[i];
    if (tok.t === "(") depth += 1;
    else if (tok.t === ")") depth -= 1;
    else if (tok.t === "*" && depth === 0) {
      pieces.push(tokens.slice(start, i));
      start = i + 1;
    }
  }
  pieces.push(tokens.slice(start));
  if (pieces.length < 2 || pieces.some((p) => !p.length)) return null;
  return pieces;
}

export function matchesFactors(input, target) {
  const expanded = expandPoly(input);
  if (!expanded || !polyEqual(expanded, target)) return false;
  const rewritten = normMath(input).replace(/(\([^()]+\))\^(\d+)/g, (_, group, n) => Array(Number(n)).fill(group).join("*"));
  const factors = topFactors(rewritten);
  if (!factors) return false;
  for (const factor of factors) {
    const text = factor.map((tok) => (tok.t === "num" ? (tok.d && tok.d !== 1 ? `(${tok.v}/${tok.d})` : String(tok.v)) : tok.t === "var" ? tok.v : tok.t)).join("");
    const poly = expandPoly(text);
    if (!poly) return false;
    let deg = 0;
    for (const key of poly.keys()) {
      const [ex, ey] = key.split(",").map(Number);
      deg = Math.max(deg, ex + ey);
    }
    if (deg > 1) return false;
  }
  return true;
}

export function parseRadical(s) {
  let t = normMath(s).replace(/\*/g, "").replace(/^\+/, "");
  let sign = 1;
  if (t.startsWith("-")) {
    sign = -1;
    t = t.slice(1);
  }
  let coef = rat(1, 1);
  let rad = 1;
  const m = t.match(/^(?:(\d+))?sqrt\((\d+)\)$/);
  if (m) {
    if (m[1]) coef = rat(Number(m[1]), 1);
    rad = Number(m[2]);
  } else if (/^\d+$/.test(t)) {
    coef = rat(Number(t), 1);
    rad = 1;
  } else return null;
  for (let k = 2; k * k <= rad; k += 1) {
    while (rad % (k * k) === 0) {
      rad /= k * k;
      coef = rat(coef.n * k, coef.d);
    }
  }
  return { coef: rat(coef.n * sign, coef.d), rad: rad === 0 ? 1 : rad };
}

export function radicalEqual(a, b) {
  return a.rad === b.rad && ratEq(a.coef, b.coef);
}

export function parseSci(s) {
  const t = normMath(s).replace(/\*/g, "");
  const m = t.match(/^([+-]?\d+(?:\.\d+)?)(?:\\times|\*|x)?10\^([+-]?\d+)$/) || t.match(/^([+-]?\d+(?:\.\d+)?)e([+-]?\d+)$/);
  if (!m) return null;
  const mantissa = Number(m[1]);
  const exp = Number(m[2]);
  const abs = Math.abs(mantissa);
  if (!Number.isFinite(mantissa) || mantissa === 0 || abs < 1 || abs >= 10) return null;
  return { mantissa, exp, neg: mantissa < 0 };
}

export function sciEqual(spec, parsed) {
  return parsed.neg === !!spec.neg && parsed.exp === spec.exp && Math.abs(Math.abs(parsed.mantissa) - spec.mantissa) < 1e-9;
}

export function parsePiCoef(s) {
  let t = normMath(s).replace(/\*/g, "").replace(/\\pi/g, "pi");
  if (!t.includes("pi")) return null;
  t = t.replace(/pi/g, "");
  if (t === "" || t === "+") return rat(1, 1);
  if (t === "-") return rat(-1, 1);
  return parseRational(t);
}

function polyFromSpec(terms) {
  const m = new Map();
  for (const [key, coef] of Object.entries(terms || {})) {
    const r = rat(coef[0], coef[1]);
    if (r.n !== 0) m.set(key, r);
  }
  return m;
}

export function matchGrade(spec, response) {
  const raw = String(response ?? "").trim();
  if (!raw || !spec) return false;
  if (spec.mode === "numeric") {
    const r = parseRational(raw.replace(/°|度$/u, ""));
    return !!r && r.n * spec.d === spec.n * r.d;
  }
  if (spec.mode === "radical") {
    const r = parseRadical(raw);
    return !!r && radicalEqual(r, { coef: rat(spec.coefN, spec.coefD), rad: spec.rad });
  }
  if (spec.mode === "sci") {
    const r = parseSci(raw);
    return !!r && sciEqual(spec, r);
  }
  if (spec.mode === "pi") {
    const r = parsePiCoef(raw);
    return !!r && ratEq(r, rat(spec.n, spec.d));
  }
  if (spec.mode === "poly" || spec.mode === "expr") {
    return isSimplifiedPoly(normMath(raw).replace(/^y=/, ""), polyFromSpec(spec.terms));
  }
  if (spec.mode === "factors") return matchesFactors(raw, polyFromSpec(spec.terms));
  if (spec.mode === "exact") {
    const n = normLoose(raw).replace(/[.,。]/g, "");
    return (spec.accept || []).some((a) => normLoose(a).replace(/[.,。]/g, "") === n);
  }
  return false;
}

export function canonChoice(v) {
  const s = Array.isArray(v) ? v.join("") : String(v || "");
  return [...s.toUpperCase().replace(/[^A-D]/g, "")].sort().join("");
}

export function gradeObjective(q, response) {
  if (q.type === "single") {
    const got = canonChoice(response);
    const ok = got.length === 1 && got === q.answer;
    const opt = (q.options || []).find((o) => o.key === got);
    return { scoreRatio: ok ? 1 : 0, correct: ok, partial: false, errorType: ok ? null : opt?.errorType || null };
  }
  if (q.type === "multi") {
    const got = canonChoice(response);
    const ans = canonChoice(q.answer);
    if (!got) return { scoreRatio: 0, correct: false, partial: false, errorType: "et_reading" };
    if (got === ans) return { scoreRatio: 1, correct: true, partial: false, errorType: null };
    const bad = [...got].find((ch) => !ans.includes(ch));
    if (bad) {
      const opt = (q.options || []).find((o) => o.key === bad);
      return { scoreRatio: 0, correct: false, partial: false, errorType: opt?.errorType || "et_concept" };
    }
    return { scoreRatio: 0.5, correct: false, partial: true, errorType: "et_careless" };
  }
  if (q.type === "blank") {
    const ok = matchGrade(q.gradeSpec, response);
    let errorType = null;
    if (!ok) {
      const hit = (q.commonErrors || []).find((e) => (e.gradeSpec ? matchGrade(e.gradeSpec, response) : normLoose(e.answer) === normLoose(response)));
      errorType = hit?.errorType || null;
    }
    return { scoreRatio: ok ? 1 : 0, correct: ok, partial: false, errorType };
  }
  return null;
}

export function difficultyWeight(difficulty) {
  return 0.7 + (0.3 * (difficulty - 1)) / 4;
}
export function recencyWeight(ageDays) {
  return Math.max(0.35, Math.exp(-ageDays / 40));
}

export function masteryFromAttempts(attempts, now = Date.now()) {
  let alpha = 2;
  let beta = 2;
  let elo = 1000;
  const ordered = attempts.slice().sort((a, b) => a.at - b.at);
  for (const att of ordered) {
    const ageDays = Math.max(0, (now - att.at) / 86400000);
    const w = difficultyWeight(att.difficulty) * recencyWeight(ageDays);
    const r = att.max ? att.score / att.max : 0;
    alpha += w * r;
    beta += w * (1 - r);
    const q = 900 + 120 * (att.difficulty - 1);
    const expected = 1 / (1 + 10 ** ((q - elo) / 400));
    elo += (12 + 4 * att.difficulty) * (r - expected);
  }
  const theta = alpha / (alpha + beta);
  return { theta, elo: Math.round(elo), alpha, beta, n: attempts.length, level: levelOf(theta, attempts.length) };
}

export function levelOf(theta, n) {
  if (!n) return "未测";
  if (theta < THRESHOLDS.weak) return "薄弱";
  if (theta < THRESHOLDS.developing) return "发展中";
  if (theta < THRESHOLDS.good) return "良好";
  return "优秀";
}

export function masteryMap(attempts, kpIds, now = Date.now()) {
  const grouped = new Map();
  for (const att of attempts) for (const id of att.kpIds || []) {
    if (!grouped.has(id)) grouped.set(id, []);
    grouped.get(id).push(att);
  }
  const out = {};
  for (const id of kpIds) out[id] = masteryFromAttempts(grouped.get(id) || [], now);
  return out;
}

export function traceCauses(kpId, kpById, masteryById) {
  const chains = [];
  const seen = new Set();
  function walk(id, path) {
    if (path.length > 8 || !kpById[id]) return;
    const weakPres = (kpById[id].prereq || []).filter((pid) => {
      const m = masteryById[pid];
      return m && m.n > 0 && m.theta < THRESHOLDS.prereqWalk && !path.includes(pid);
    });
    if (!weakPres.length) {
      const key = path.join(">");
      if (!seen.has(key)) {
        seen.add(key);
        chains.push(path.slice());
      }
      return;
    }
    for (const pid of weakPres) walk(pid, path.concat(pid));
  }
  walk(kpId, [kpId]);
  const roots = new Set();
  for (const chain of chains) {
    const end = chain[chain.length - 1];
    if (end !== kpId) roots.add(end);
    else if ((masteryById[kpId]?.n || 0) > 0 && masteryById[kpId].theta < THRESHOLDS.weak) roots.add(kpId);
  }
  const untested = (kpById[kpId]?.prereq || []).filter((pid) => !masteryById[pid] || masteryById[pid].n === 0);
  return { chains, roots: [...roots], untested };
}

export function weakKpIds(masteryById) {
  return Object.entries(masteryById).filter(([, m]) => m.n > 0 && m.theta < THRESHOLDS.weak).sort((a, b) => a[1].theta - b[1].theta).map(([id]) => id);
}

export function remedialKpIds(kpById, masteryById, limit = 8) {
  const chosen = [];
  const seen = new Set();
  const push = (id) => {
    if (!id || seen.has(id) || !kpById[id] || chosen.length >= limit) return;
    seen.add(id);
    chosen.push(id);
  };
  for (const id of weakKpIds(masteryById)) {
    const trace = traceCauses(id, kpById, masteryById);
    const chain = trace.chains.slice().sort((a, b) => b.length - a.length)[0] || [id];
    for (let i = chain.length - 1; i >= 0; i -= 1) push(chain[i]);
  }
  return chosen.slice(0, limit);
}

export function reviewSchedule(entry, result, now = Date.now()) {
  const prev = entry || { wrongCount: 0, correctStreak: 0, mastered: false, history: [] };
  const next = { ...prev, history: (prev.history || []).slice(-20), lastAt: now };
  next.history.push({ at: now, correct: result.correct, score: result.score, max: result.max });
  if (!result.correct) {
    next.wrongCount = (prev.wrongCount || 0) + 1;
    next.correctStreak = 0;
    next.mastered = false;
    next.nextReviewAt = now + 86400000;
    next.stage = 0;
    return next;
  }
  const streak = (prev.correctStreak || 0) + 1;
  next.correctStreak = streak;
  if (streak >= 3) {
    next.mastered = true;
    next.nextReviewAt = now + 15 * 86400000;
    next.stage = 3;
  } else if (streak === 1) {
    next.mastered = false;
    next.nextReviewAt = now + 3 * 86400000;
    next.stage = 1;
  } else {
    next.mastered = false;
    next.nextReviewAt = now + 7 * 86400000;
    next.stage = 2;
  }
  return next;
}

export function isDue(entry, now = Date.now()) {
  if (!entry?.nextReviewAt) return false;
  return entry.nextReviewAt <= now;
}

export function csvEscape(value) {
  const s = String(value ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function teacherCsv({ students }) {
  const lines = [["学生", "年级", "已学到", "测评次数", "最近得分", "最近满分", "薄弱知识点数"].join(",")];
  const weakRows = [["学生", "章节", "薄弱知识点", "掌握度", "作答次数", "等级"].join(",")];
  for (const stu of students) {
    lines.push([stu.name, stu.gradeLabel, stu.progressLabel, stu.examCount, stu.latestScore ?? "", stu.latestMax ?? "", stu.weakCount].map(csvEscape).join(","));
    for (const row of stu.weakRows || []) weakRows.push(row.map(csvEscape).join(","));
  }
  return `\uFEFF${lines.join("\n")}\n\n${weakRows.join("\n")}`;
}

export function errorAdvice(errorId) {
  const map = {
    et_concept: "概念不清：先用自己的话重述定义，再各写一个正例和一个反例。",
    et_calc: "计算失误：把步骤写全，每一步估算数量级，最后代回原式验算。",
    et_reading: "审题错误：圈出条件和所求，确认单位以及是否在求绝对值、相反数或解集。",
    et_method: "方法不会：先判断题目属于哪一类，再写出准备使用的定理名称。",
    et_formula: "公式记错：在错题旁把正确公式抄一遍，并注明每个字母的含义。",
    et_careless: "粗心：做完后只检查符号、抄写和选项。",
    et_sign: "符号错误：先单独确定符号，再计算绝对值。",
    et_condition: "条件遗漏：写出分母不为 0、根号内非负，并检查增根。",
  };
  return map[errorId] || "先看解析里的第一步，标出自己断开的那一步。";
}

export function firstHalf(chapters) {
  return chapters.slice(0, Math.ceil(chapters.length / 2));
}

export function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}
