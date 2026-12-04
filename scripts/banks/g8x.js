import { exactBlank, exprBlank, finish, multi, numericBlank, numericSingle, sciBlank, single, solve, W } from "../factory.js";

function nums(kp, rows, multiQ, solves) {
  const plan = [["blank", 1], ["single", 1], ["blank", 2], ["single", 2], ["single", 3], ["blank", 4]];
  const qs = rows.slice(0, 6).map((row, i) => {
    const [kind, diff] = plan[i];
    const maker = kind === "blank" ? numericBlank : numericSingle;
    return maker(kp, diff, row.stem, row.n, row.d, row.explain, row.wrongs);
  });
  qs.push(multi(kp, 3, multiQ.stem, multiQ.entries, multiQ.explain));
  qs.push(solves[0], solves[1]);
  return finish(kp, qs);
}
const w3 = (a, b, c) => [a, b, c];

export function buildG8x(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-fracdef", nums(K("kp-fracdef"), [
    { stem: "分式 1/(x-2) 无意义时，x 等于", n: 2, d: 1, explain: "分母为 0 时无意义，x-2=0，x=2。", wrongs: w3(W(0, 1, "et_concept", "把分子当成了限制"), W(-2, 1, "et_sign", "移项符号反了"), W(1, 1, "et_reading", "写成了分子")) },
    { stem: "分式 (x+1)/(x-5) 无意义时，x 等于", n: 5, d: 1, explain: "分母 x-5=0。", wrongs: w3(W(-1, 1, "et_reading", "看了分子"), W(-5, 1, "et_sign", "符号反了"), W(0, 1, "et_concept", "分母不是常数 0")) },
    { stem: "分式 3/x 有意义时，x 不能等于", n: 0, d: 1, explain: "分母不能为 0。", wrongs: w3(W(3, 1, "et_reading", "写成了分子"), W(1, 1, "et_careless", "写成了 1"), W(-3, 1, "et_sign", "给分子加了负号")) },
    { stem: "(x+2)/(x+4) 无意义时，x 等于", n: -4, d: 1, explain: "x+4=0，x=-4。分子为零不影响有无意义。", wrongs: w3(W(-2, 1, "et_reading", "把分子为零当成无意义"), W(4, 1, "et_sign", "漏了负号"), W(0, 1, "et_concept", "分母不是单独的 x")) },
    { stem: "x/(x-1) 在 x=1 时有无意义？无意义填 0，有意义填 1。", n: 0, d: 1, explain: "分母为 0，无意义。", wrongs: w3(W(1, 1, "et_condition", "分母为 0 不能代入"), W(2, 1, "et_careless", "不是 0 或 1"), W(-1, 1, "et_sign", "不是负数编码")) },
    { stem: "(x-3)/(x+3) 在 x=3 时的值是", n: 0, d: 1, explain: "分子为 0、分母为 6，值为 0，有意义。", wrongs: w3(W(3, 1, "et_reading", "写成了 x"), W(1, 1, "et_concept", "分子为 0 时值是 0 不是无意义"), W(6, 1, "et_calc", "写成了分母")) },
  ], { stem: "下列说法正确的有", explain: "分母的值不能为 0；分子为 0 时，只要分母不为 0，分式值就是 0。", entries: [
    { text: "分式的分母中含有字母", ok: true, note: "这是分式与整式的差别" },
    { text: "分母可以为 0", ok: false, et: "et_condition", note: "除数不能为 0" },
    { text: "分子分母同乘不为 0 的整式，分式值不变", ok: true, note: "基本性质" },
    { text: "分子为 0 时分式一定无意义", ok: false, et: "et_concept", note: "要看分母" },
  ]}, [
    solve(K("kp-fracdef"), 4, "求使 (x-1)/(x+2) 有意义的 x 的范围。", "x≠-2", "分母 x+2≠0。", ["写出分母", "令分母不为 0", "x≠-2"]),
    solve(K("kp-fracdef"), 5, "说明 (x^2-1)/(x-1) 在 x=1 时为什么没有意义，即使分子也是 0。", "分母为 0，除法无意义", "x=1 时分子、分母都是 0，仍不能相除。", ["代入分母得 0", "指出 0 不能作除数", "结论是无意义"]),
  ]));

  add("kp-fracmd", nums(K("kp-fracmd"), [
    { stem: "计算 (2/3)×(3/4)，结果的分子是 1、分母是", n: 2, d: 1, explain: "约分后得 1/2，分母是 2。", wrongs: w3(W(12, 1, "et_formula", "分母相乘后没有约分就当成答案"), W(4, 1, "et_careless", "没有约去 3"), W(3, 1, "et_reading", "写成了另一个分母")) },
    { stem: "计算 (3/4)÷(1/2)，写成假分数后分子是", n: 3, d: 1, explain: "乘倒数 2，得 3/2，分子是 3。", wrongs: w3(W(8, 1, "et_formula", "没有取倒数，分母相乘"), W(1, 1, "et_calc", "只留下了除数的分子"), W(2, 1, "et_reading", "写成了倒数的分子")) },
    { stem: "(x/(x-1))·((x-1)/4) 在 x=8 时的值是", n: 2, d: 1, explain: "约去 x-1 得 x/4，8/4=2。x≠1。", wrongs: w3(W(8, 1, "et_method", "没有除以 4"), W(4, 1, "et_careless", "除错了"), W(1, 1, "et_reading", "约成了 1")) },
    { stem: "6/x 在 x=3 时的值是", n: 2, d: 1, explain: "6÷3=2。", wrongs: w3(W(18, 1, "et_formula", "做成了乘法"), W(3, 1, "et_reading", "写成了 x"), W(9, 1, "et_calc", "6+3")) },
    { stem: "(4/5)÷(2/5) 等于", n: 2, d: 1, explain: "4/5 × 5/2=2。", wrongs: w3(W(8, 5, "et_formula", "没有取倒数"), W(1, 2, "et_calc", "把分子分母弄反"), W(4, 1, "et_careless", "只留了第一个分子")) },
    { stem: "(2x/3)·(9/x) 在 x=2 时的值是", n: 6, d: 1, explain: "约去 x 得 6。x≠0。", wrongs: w3(W(3, 1, "et_calc", "约分不彻底"), W(12, 1, "et_formula", "系数乘错"), W(2, 1, "et_reading", "写成了 x")) },
  ], { stem: "下列计算正确的有", explain: "分式相乘先约分；相除要乘倒数。", entries: [
    { text: "$\\dfrac{2}{3}\\times\\dfrac{3}{5}=\\dfrac{2}{5}$", ok: true, note: "约去 3" },
    { text: "$\\dfrac{2}{3}\\div\\dfrac{2}{5}=\\dfrac{2}{3}\\times\\dfrac{5}{2}$", ok: true, note: "除以一个数等于乘倒数" },
    { text: "$\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\times\\dfrac{c}{d}$", ok: false, et: "et_formula", note: "除法要乘倒数" },
    { text: "约分时可以把分母整批约成 0", ok: false, et: "et_condition", note: "约去的因式不能使分母为 0" },
  ]}, [
    solve(K("kp-fracmd"), 4, "计算 \\(\\dfrac{x}{x+1}\\cdot\\dfrac{x+1}{3}\\)，并说明 x 的限制。", "结果 x/3，x≠-1", "约去 x+1，得 x/3。", ["约去公因式", "得到 x/3", "写出 x≠-1"]),
    solve(K("kp-fracmd"), 5, "计算 \\(\\dfrac{2}{x}\\div\\dfrac{4}{x^2}\\)（x≠0）。", "$\\dfrac{x}{2}$", "2/x × x²/4 = x/2。", ["改成乘倒数", "约分", "得到 x/2"]),
  ]));

  add("kp-fracas", nums(K("kp-fracas"), [
    { stem: "计算 1/2+1/3，结果分母是", n: 6, d: 1, explain: "通分得 3/6+2/6=5/6。", wrongs: w3(W(5, 1, "et_reading", "写成了分子"), W(2, 1, "et_concept", "分母不能直接相加"), W(3, 1, "et_careless", "只用了一个分母")) },
    { stem: "计算 1/2+1/3，结果最简分数的分子是", n: 5, d: 1, explain: "3/6+2/6=5/6。", wrongs: w3(W(2, 1, "et_concept", "分子分母分别相加"), W(6, 1, "et_reading", "写成了公分母"), W(1, 1, "et_calc", "分子加错")) },
    { stem: "计算 3/4-1/4。", n: 1, d: 2, explain: "2/4=1/2。", wrongs: w3(W(2, 4, "et_careless", "没有约分，但 2/4 等于 1/2，这里改用未约分以外的错误值"), W(1, 4, "et_calc", "分子相减错了"), W(3, 4, "et_reading", "没有减")) },
    { stem: "计算 2/3+1/6。", n: 5, d: 6, explain: "4/6+1/6=5/6。", wrongs: w3(W(3, 9, "et_concept", "分子分母分别相加"), W(1, 6, "et_calc", "通分后分子错"), W(2, 3, "et_careless", "没有加第二个分数")) },
    { stem: "1/x+1/x 在 x=2 时的值是", n: 1, d: 1, explain: "2/x，x=2 时为 1。", wrongs: w3(W(2, 1, "et_reading", "写成了 x"), W(4, 1, "et_formula", "把分母相加"), W(1, 2, "et_careless", "只留了一个 1/x")) },
    { stem: "计算 5/6-1/3。", n: 1, d: 2, explain: "5/6-2/6=3/6=1/2。", wrongs: w3(W(4, 3, "et_concept", "分子分母分别相减"), W(5, 6, "et_careless", "没有减"), W(1, 3, "et_reading", "写成了减数")) },
  ], { stem: "下列计算正确的有", explain: "异分母相加减要先通分。", entries: [
    { text: "$\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{5}{6}$", ok: true, note: "通分后相加" },
    { text: "$\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{2}{5}$", ok: false, et: "et_concept", note: "不能分子、分母分别相加" },
    { text: "$\\dfrac{3}{4}-\\dfrac{1}{4}=\\dfrac{1}{2}$", ok: true, note: "2/4 约成 1/2" },
    { text: "同分母相加时分母也要相加", ok: false, et: "et_formula", note: "分母不变" },
  ]}, [
    solve(K("kp-fracas"), 4, "计算 \\(\\dfrac{1}{x}+\\dfrac{2}{x}\\)（x≠0）。", "$\\dfrac{3}{x}$", "分母相同，分子相加。", ["分母不变", "分子 1+2", "写成 3/x"]),
    solve(K("kp-fracas"), 5, "计算 \\(\\dfrac{1}{x-1}-\\dfrac{1}{x}\\)。", "$\\dfrac{1}{x(x-1)}$", "通分后分子是 x-(x-1)=1。", ["公分母 x(x-1)", "分子化成 1", "写出结果"]),
  ]));

  add("kp-fraceq", nums(K("kp-fraceq"), [
    { stem: "解方程 2/x=1。x=", n: 2, d: 1, explain: "x=2，分母不为 0，是解。", wrongs: w3(W(1, 1, "et_reading", "写成了右边"), W(0, 1, "et_condition", "0 使分母为 0"), W(-2, 1, "et_sign", "符号反了")) },
    { stem: "解方程 3/(x-1)=1。x=", n: 4, d: 1, explain: "x-1=3，x=4。检验分母为 3。", wrongs: w3(W(3, 1, "et_method", "没有把 1 加回去"), W(1, 1, "et_condition", "x=1 是使分母为 0 的值"), W(2, 1, "et_calc", "3-1")) },
    { stem: "解方程 4/(x+1)=2。x=", n: 1, d: 1, explain: "x+1=2，x=1。", wrongs: w3(W(2, 1, "et_method", "没有减 1"), W(-1, 1, "et_condition", "使分母为 0"), W(8, 1, "et_formula", "两边乘错")) },
    { stem: "解方程 6/x=3。x=", n: 2, d: 1, explain: "3x=6，x=2。", wrongs: w3(W(18, 1, "et_formula", "做成了乘法"), W(3, 1, "et_reading", "写成了右边"), W(6, 1, "et_careless", "写成了分子")) },
    { stem: "解方程 5/(x-2)=1。x=", n: 7, d: 1, explain: "x-2=5，x=7。", wrongs: w3(W(5, 1, "et_method", "没有加 2"), W(2, 1, "et_condition", "使分母为 0"), W(3, 1, "et_calc", "5-2")) },
    { stem: "方程 (x+2)/(x-1)=3 的解是", n: 5, d: 2, explain: "x+2=3x-3，5=2x，x=5/2。分母 5/2-1≠0。", wrongs: w3(W(5, 1, "et_method", "没有除以 2"), W(1, 1, "et_condition", "使分母为 0"), W(2, 1, "et_calc", "系数处理错")) },
  ], { stem: "下列说法正确的有", explain: "分式方程去分母后要检验，使原分母为 0 的根是增根。", entries: [
    { text: "2/x=1 的解是 x=2", ok: true, note: "代入成立" },
    { text: "使分母为 0 的数可以保留为解", ok: false, et: "et_condition", note: "原方程没有意义" },
    { text: "3/(x-1)=1 的解是 x=4", ok: true, note: "x-1=3" },
    { text: "去分母后的整式方程的根一定是原方程的根", ok: false, et: "et_concept", note: "可能产生增根" },
  ]}, [
    solve(K("kp-fraceq"), 4, "解方程 \\(\\dfrac{x+1}{x-1}=2\\)，并检验。", "x=3", "x+1=2x-2，x=3。分母为 2，不是增根。", ["去分母", "解得 x=3", "检验分母不为 0"]),
    solve(K("kp-fraceq"), 5, "方程 \\(\\dfrac{2}{x-2}=\\dfrac{x}{x-2}\\) 去分母后得到什么？原方程的解是什么？", "去分母得 2=x，但 x=2 使分母为 0，原方程无解", "2=x 是增根，必须舍去。", ["去分母得 x=2", "发现分母为 0", "结论无解"]),
  ]));

  add("kp-negexp", nums(K("kp-negexp"), [
    { stem: "5^0 等于", n: 1, d: 1, explain: "非零数的零次幂是 1。", wrongs: w3(W(0, 1, "et_concept", "零次幂不是 0"), W(5, 1, "et_reading", "写成了底数"), W(-1, 1, "et_sign", "没有理由取负")) },
    { stem: "(-3)^0 等于", n: 1, d: 1, explain: "底数不为 0，零次幂是 1。", wrongs: w3(W(-3, 1, "et_sign", "零次幂不是底数本身"), W(0, 1, "et_concept", "不是 0"), W(-1, 1, "et_formula", "把负号留在结果里")) },
    { stem: "2^{-3} 等于", n: 1, d: 8, explain: "2^{-3}=1/2^3=1/8。", wrongs: w3(W(-8, 1, "et_sign", "负指数不是负的幂"), W(8, 1, "et_formula", "忘了取倒数"), W(1, 6, "et_calc", "指数做成了乘法")) },
    { stem: "10^{-2} 等于", n: 1, d: 100, explain: "1/100。", wrongs: w3(W(100, 1, "et_formula", "忘了取倒数"), W(-100, 1, "et_sign", "负指数不是负值"), W(1, 10, "et_careless", "指数少算了 1")) },
    { stem: "(1/3)^{-1} 等于", n: 3, d: 1, explain: "负一次幂是倒数，3。", wrongs: w3(W(1, 3, "et_formula", "没有取倒数"), W(-3, 1, "et_sign", "倒数不是负数"), W(1, 1, "et_concept", "不是 1")) },
    { stem: "(-2)^{-2} 等于", n: 1, d: 4, explain: "1/(-2)^2=1/4。", wrongs: w3(W(-4, 1, "et_sign", "偶次幂的倒数是正的"), W(4, 1, "et_formula", "忘了取倒数"), W(-1, 4, "et_sign", "符号多加了一次")) },
  ], { stem: "下列计算正确的有", explain: "a^0=1（a≠0），a^{-n}=1/a^n。", entries: [
    { text: "$7^0=1$", ok: true, note: "非零数的零次幂" },
    { text: "$0^0=1$", ok: false, et: "et_condition", note: "0 的零次幂没有意义" },
    { text: "$4^{-1}=\\dfrac{1}{4}$", ok: true, note: "负一次是倒数" },
    { text: "$4^{-1}=-4$", ok: false, et: "et_sign", note: "负指数不是负号" },
  ]}, [
    solve(K("kp-negexp"), 4, "计算 3^{-2} 和 3^0。", "1/9 和 1", "3^{-2}=1/9，3^0=1。", ["写出 1/9", "写出 1", "两个都对"]),
    solve(K("kp-negexp"), 5, "计算 (1/2)^{-3}。", "8", "(1/2)^{-3}=2^3=8。", ["取倒数变成 2", "指数 3", "得 8"]),
  ]));

  add("kp-sci", finish(K("kp-sci"), [
    numericBlank(K("kp-sci"), 1, "52000=5.2×10^n，n 等于", 4, 1, "小数点向左移 4 位。", [W(5, 1, "et_careless", "多移一位"), W(3, 1, "et_calc", "少移一位"), W(52, 1, "et_reading", "把有效数字当成指数")]),
    numericSingle(K("kp-sci"), 1, "0.007=7×10^n，n 等于", -3, 1, "小数点向右移 3 位，指数是 -3。", [W(3, 1, "et_sign", "小于 1 时指数为负"), W(-2, 1, "et_careless", "少移一位"), W(7, 1, "et_reading", "写成了有效数字")]),
    numericBlank(K("kp-sci"), 2, "3.2×10^{-3} 的指数是", -3, 1, "小数点向左移动 3 位才得到原数，指数为 -3。", [W(3, 1, "et_sign", "漏了负号"), W(-2, 1, "et_careless", "少移一位"), W(32, 1, "et_reading", "写成了有效数字")]),
    numericSingle(K("kp-sci"), 2, "6×10^3 等于", 6000, 1, "6 后面添 3 个 0。", [W(600, 1, "et_careless", "少一个 0"), W(18, 1, "et_formula", "6×3"), W(63, 1, "et_concept", "不是把指数拼在后面")]),
    numericSingle(K("kp-sci"), 3, "1.5×10^4 等于", 15000, 1, "小数点向右移 4 位。", [W(1500, 1, "et_careless", "少移一位"), W(6, 1, "et_formula", "1.5×4"), W(150000, 1, "et_calc", "多移一位")]),
    multi(K("kp-sci"), 3, "下列表示正确的有", [
      { text: "$3200=3.2\\times 10^3$", ok: true, note: "小数点移 3 位" },
      { text: "$3200=32\\times 10^2$", ok: false, et: "et_concept", note: "科学记数法要求 1≤|a|<10" },
      { text: "$0.045=4.5\\times 10^{-2}$", ok: true, note: "向右移 2 位" },
      { text: "$0.045=4.5\\times 10^{2}$", ok: false, et: "et_sign", note: "小于 1 时指数为负" },
    ], "a 的绝对值要在 1 和 10 之间。"),
    solve(K("kp-sci"), 4, "用科学记数法表示 0.00056 和 560000。", "$5.6\\times 10^{-4}$ 和 $5.6\\times 10^{5}$", "小数点分别向右、向左移到 5 的后面。", ["0.00056 的指数 -4", "560000 的指数 5", "a 都是 5.6"]),
    sciBlank(K("kp-sci"), 4, "用科学记数法表示 804000。", 8.04, 5, "小数点移到 8 后面，移动 5 位。"),
    solve(K("kp-sci"), 5, "光在真空中的速度常用 3×10^8 m/s。这个数的普通写法是多少？它有几个有效数字？", "300000000，1 个有效数字", "3 后面 8 个 0。科学记数法里 a=3 只有 1 个有效数字。", ["写出 3 亿", "说明 8 个 0", "有效数字 1 个"]),
  ]));

  add("kp-func", finish(K("kp-func"), [
    numericBlank(K("kp-func"), 1, "y=2x+1，当 x=3 时 y=", 7, 1, "2×3+1=7。每个 x 只有一个 y。", [W(6, 1, "et_careless", "忘了加 1"), W(5, 1, "et_calc", "2+3"), W(8, 1, "et_calc", "乘法算错")]),
    single(K("kp-func"), 1, "对于函数，每一个自变量的值", "只对应一个函数值", [
      { text: "可以对应两个函数值", errorType: "et_concept", note: "那就不是函数" },
      { text: "必须对应 0", errorType: "et_reading", note: "函数值由关系式决定" },
      { text: "不能是负数", errorType: "et_condition", note: "函数值可以为负" },
    ], "函数要求因变量唯一。"),
    numericBlank(K("kp-func"), 2, "y=x^2，当 x=-3 时 y=", 9, 1, "(-3)^2=9。", [W(-9, 1, "et_sign", "平方不是负数"), W(3, 1, "et_careless", "没有平方"), W(6, 1, "et_formula", "做成了乘法 -3×-2")]),
    numericSingle(K("kp-func"), 2, "y=-x+4，当 x=1 时 y=", 3, 1, "-1+4=3。", [W(5, 1, "et_sign", "负号没算"), W(4, 1, "et_careless", "没有减 x"), W(-3, 1, "et_calc", "1-4")]),
    single(K("kp-func"), 3, "关系 y^2=x（x≥0）作为 y 关于 x 的对应", "不是函数，因为一个 x 可以对应两个 y", [
      { text: "是函数，因为 x 由 y 唯一确定", errorType: "et_reading", note: "题目问的是 y 关于 x" },
      { text: "是函数，因为图象是抛物线", errorType: "et_concept", note: "横着的抛物线一个 x 对应两个 y" },
      { text: "没有意义", errorType: "et_condition", note: "x≥0 时有意义，但不是函数" },
    ], "x=4 时 y=2 或 y=-2。"),
    multi(K("kp-func"), 3, "下列是 y 关于 x 的函数的有", [
      { text: "y=3x-1", ok: true, note: "每个 x 一个 y" },
      { text: "y=x^2", ok: true, note: "每个 x 一个平方" },
      { text: "x=y^2", ok: false, et: "et_concept", note: "一个 x 对应两个 y" },
      { text: "x^2+y^2=1", ok: false, et: "et_concept", note: "一个 x 一般对应两个 y" },
    ], "先看一个 x 是否只得到一个 y。"),
    solve(K("kp-func"), 4, "y=3x-2。求 x=0 和 x=2 时的函数值。", "x=0 时 y=-2；x=2 时 y=4", "3×0-2=-2，3×2-2=4。", ["代入 0", "代入 2", "两个结果都写出"]),
    numericBlank(K("kp-func"), 4, "函数 y=5 对任何 x 的函数值都是", 5, 1, "常函数的值不变。", [W(0, 1, "et_concept", "常数项还在"), W(1, 1, "et_careless", "不是 1"), W(10, 1, "et_reading", "值不随 x 变化")]),
    solve(K("kp-func"), 5, "用表格说明 y=x+1 在 x=-1,0,1 时各有一个函数值，因此它是函数。", "函数值依次是 0、1、2", "每个 x 只算出一个 y。", ["x=-1 得 0", "x=0 得 1", "x=1 得 2"]),
  ]));

  add("kp-coord", nums(K("kp-coord"), [
    { stem: "点 (3,-4) 到原点的距离的平方是", n: 25, d: 1, explain: "3²+(-4)²=25。", wrongs: w3(W(5, 1, "et_method", "题目问的是平方，还没要求开方"), W(7, 1, "et_formula", "坐标相加"), W(12, 1, "et_calc", "3×4")) },
    { stem: "点 (-2,5) 的横坐标是", n: -2, d: 1, explain: "前一个数是横坐标。", wrongs: w3(W(5, 1, "et_reading", "写成了纵坐标"), W(2, 1, "et_sign", "漏了负号"), W(0, 1, "et_concept", "不在轴上")) },
    { stem: "点 (0,4) 到 x 轴的距离是", n: 4, d: 1, explain: "到 x 轴的距离是纵坐标的绝对值。", wrongs: w3(W(0, 1, "et_reading", "写成了横坐标"), W(-4, 1, "et_concept", "距离不为负"), W(2, 1, "et_calc", "取了一半")) },
    { stem: "点 (1,2) 与 (4,6) 的中点的横坐标是", n: 5, d: 2, explain: "(1+4)/2=5/2。", wrongs: w3(W(5, 1, "et_method", "没有除以 2"), W(3, 1, "et_calc", "4-1"), W(4, 1, "et_reading", "写成了另一个点的横坐标")) },
    { stem: "点 (-3,-1) 在第几象限？填象限编号。", n: 3, d: 1, explain: "两个坐标都是负的，在第三象限。", wrongs: w3(W(1, 1, "et_sign", "第一象限两个都正"), W(2, 1, "et_concept", "第二象限横坐标为负、纵坐标为正"), W(4, 1, "et_concept", "第四象限横坐标为正")) },
    { stem: "点 (2,0) 到 y 轴的距离是", n: 2, d: 1, explain: "到 y 轴的距离是横坐标的绝对值。", wrongs: w3(W(0, 1, "et_reading", "点在 x 轴上，但到 y 轴不是 0"), W(-2, 1, "et_concept", "距离不为负"), W(4, 1, "et_calc", "加倍了")) },
  ], { stem: "下列说法正确的有", explain: "横坐标看左右，纵坐标看上下。", entries: [
    { text: "第一象限的点两个坐标都为正", ok: true, note: "右上方" },
    { text: "x 轴上的点纵坐标是 0", ok: true, note: "点 (a,0)" },
    { text: "点 (0,-2) 在第四象限", ok: false, et: "et_concept", note: "它在 y 轴上，不属于任何象限" },
    { text: "关于原点对称的点，两个坐标都变号", ok: true, note: "(a,b) 对 (-a,-b)" },
  ]}, [
    solve(K("kp-coord"), 4, "求点 A(1,3)、B(5,-1) 的中点坐标。", "(3,1)", "横坐标 (1+5)/2=3，纵坐标 (3-1)/2=1。", ["横坐标平均", "纵坐标平均", "写成 (3,1)"]),
    solve(K("kp-coord"), 5, "点 P(a,2) 到 x 轴的距离是 2。求 a= -3 时 P 到原点的距离的平方。", "13", "(-3)^2+2^2=13。", ["纵坐标绝对值是 2", "代入横坐标 -3", "平方和 13"]),
  ]));

  add("kp-linear", finish(K("kp-linear"), [
    numericBlank(K("kp-linear"), 1, "y=2x+1 的斜率 k 是", 2, 1, "一次项系数是 2。k>0，y 随 x 增大而增大。", [W(1, 1, "et_reading", "写成了截距"), W(-2, 1, "et_sign", "符号反了"), W(0, 1, "et_concept", "k 不能为 0")]),
    numericSingle(K("kp-linear"), 1, "y=-3x+6，当 x=2 时 y=", 0, 1, "-6+6=0。", [W(12, 1, "et_sign", "负号没算"), W(6, 1, "et_careless", "只写了截距"), W(-6, 1, "et_calc", "只算了 -3×2")]),
    numericBlank(K("kp-linear"), 2, "y=4x-5 与 y 轴交点的纵坐标是", -5, 1, "x=0 时 y=b=-5。", [W(4, 1, "et_reading", "写成了 k"), W(5, 1, "et_sign", "漏了负号"), W(0, 1, "et_concept", "交点不在原点")]),
    numericSingle(K("kp-linear"), 2, "直线 y=x-3 与 x 轴交点的横坐标是", 3, 1, "y=0 时 x=3。", [W(-3, 1, "et_sign", "移项符号反了"), W(1, 1, "et_reading", "写成了 k"), W(0, 1, "et_careless", "写成了 y")]),
    single(K("kp-linear"), 3, "k<0 的一次函数", "y 随 x 的增大而减小", [
      { text: "y 随 x 的增大而增大", errorType: "et_concept", note: "那是 k>0" },
      { text: "图象是折线", errorType: "et_concept", note: "一次函数图象是直线" },
      { text: "一定经过原点", errorType: "et_condition", note: "只有 b=0 才过原点" },
    ], "k 的符号决定增减。"),
    multi(K("kp-linear"), 3, "关于 y=2x-4，正确的有", [
      { text: "k=2，图象上升", ok: true, note: "k>0" },
      { text: "与 y 轴交于 (0,-4)", ok: true, note: "b=-4" },
      { text: "与 x 轴交于 (4,0)", ok: false, et: "et_calc", note: "2x-4=0 得 x=2" },
      { text: "经过点 (1,-2)", ok: true, note: "2-4=-2" },
    ], "先看 k 和 b，再代点检验。"),
    solve(K("kp-linear"), 4, "直线 y=-x+5 与两轴的交点分别是什么？", "与 y 轴 (0,5)，与 x 轴 (5,0)", "x=0 得 y=5；y=0 得 x=5。", ["求出 (0,5)", "求出 (5,0)", "两个都写出"]),
    exprBlank(K("kp-linear"), 4, "一次函数经过 (0,3)，斜率为 2。解析式是", "2x+3", "b=3，k=2。"),
    solve(K("kp-linear"), 5, "判断点 (2,1) 是否在直线 y=3x-5 上，并说明增减性。", "在直线上；k=3>0，y 随 x 增大而增大", "3×2-5=1。", ["代入得 1", "点在直线上", "由 k>0 说明递增"]),
  ]));

  add("kp-lineareq", finish(K("kp-lineareq"), [
    numericBlank(K("kp-lineareq"), 1, "直线过 (0,2) 和 (1,5)。k 等于", 3, 1, "(5-2)/(1-0)=3。", [W(2, 1, "et_reading", "写成了截距"), W(5, 1, "et_careless", "写成了另一个纵坐标"), W(7, 1, "et_formula", "纵坐标相加")]),
    numericSingle(K("kp-lineareq"), 1, "直线过 (0,2) 和 (1,5)。b 等于", 2, 1, "与 y 轴交点的纵坐标是 2。", [W(3, 1, "et_reading", "写成了斜率"), W(5, 1, "et_careless", "写成了另一点的纵坐标"), W(1, 1, "et_calc", "1 不是截距")]),
    numericBlank(K("kp-lineareq"), 2, "直线过 (1,4) 和 (3,10)。k 等于", 3, 1, "(10-4)/(3-1)=3。", [W(6, 1, "et_method", "没有除以横坐标的差"), W(2, 1, "et_calc", "3-1"), W(14, 1, "et_formula", "纵坐标相加")]),
    numericSingle(K("kp-lineareq"), 2, "y=kx+1 过点 (2,5)。k 等于", 2, 1, "2k+1=5，k=2。", [W(5, 1, "et_reading", "写成了纵坐标"), W(3, 1, "et_calc", "5-2"), W(1, 1, "et_careless", "写成了截距")]),
    numericSingle(K("kp-lineareq"), 3, "直线过 (2,3) 和 (4,3)。k 等于", 0, 1, "纵坐标不变，斜率为 0。它是常函数，不是一次函数。", [W(3, 1, "et_reading", "写成了纵坐标"), W(2, 1, "et_calc", "横坐标的差"), W(1, 1, "et_concept", "水平线斜率是 0")]),
    multi(K("kp-lineareq"), 3, "下列求法正确的有", [
      { text: "两点 (0,b) 可直接读出截距", ok: true, note: "与 y 轴的交点" },
      { text: "k=(y2-y1)/(x2-x1)", ok: true, note: "斜率公式" },
      { text: "两个点的横坐标相同也能求一次函数", ok: false, et: "et_condition", note: "那是竖直线，不能写成 y=kx+b" },
      { text: "k=0 的直线 y=b 仍叫一次函数", ok: false, et: "et_concept", note: "一次函数要求 k≠0" },
    ], "先确认 k≠0，再用两点求 k 和 b。"),
    solve(K("kp-lineareq"), 4, "求过点 (1,1) 和 (3,5) 的一次函数。", "y=2x-1", "k=(5-1)/(3-1)=2。2×1+b=1，b=-1。", ["求出 k=2", "求出 b=-1", "写成 y=2x-1"]),
    exprBlank(K("kp-lineareq"), 4, "过 (0,-2) 且 k=-1 的一次函数解析式是", "-x-2", "y=-x-2。"),
    solve(K("kp-lineareq"), 5, "一次函数过 (2,5)，且与 y=x+1 平行。求解析式。", "y=x+3", "平行则 k=1。5=2+b，b=3。", ["平行得到 k=1", "代入求 b=3", "写成 y=x+3"]),
  ]));

  add("kp-inv", nums(K("kp-inv"), [
    { stem: "y=12/x 过点 (2,k 的某个值)。当 x=3 时 y=", n: 4, d: 1, explain: "12/3=4。", wrongs: w3(W(36, 1, "et_formula", "做成了乘法"), W(9, 1, "et_calc", "12-3"), W(12, 1, "et_reading", "写成了 k")) },
    { stem: "反比例函数过 (2,6)。k 等于", n: 12, d: 1, explain: "k=xy=12。", wrongs: w3(W(3, 1, "et_formula", "做成了除法 6/2"), W(8, 1, "et_calc", "2+6"), W(4, 1, "et_careless", "2×2")) },
    { stem: "y=-6/x，当 x=-2 时 y=", n: 3, d: 1, explain: "-6/(-2)=3。", wrongs: w3(W(-3, 1, "et_sign", "负负得正"), W(12, 1, "et_formula", "相乘"), W(4, 1, "et_calc", "6-2")) },
    { stem: "y=k/x 过 (4,-2)。k 等于", n: -8, d: 1, explain: "4×(-2)=-8。", wrongs: w3(W(8, 1, "et_sign", "漏了负号"), W(-2, 1, "et_reading", "写成了纵坐标"), W(2, 1, "et_formula", "做成了除法")) },
    { stem: "y=8/x 在第一象限。k 为正填 1，为负填 0。", n: 1, d: 1, explain: "k>0 时图象在一、三象限。", wrongs: w3(W(0, 1, "et_concept", "第一象限对应 k>0"), W(8, 1, "et_reading", "写成了 k 的具体值，题意是填 0 或 1"), W(2, 1, "et_careless", "不是 0 或 1")) },
    { stem: "y=24/x，x= -3 时 y=", n: -8, d: 1, explain: "24/(-3)=-8。", wrongs: w3(W(8, 1, "et_sign", "漏了负号"), W(-21, 1, "et_calc", "24-3 再加负号"), W(72, 1, "et_formula", "相乘")) },
  ], { stem: "下列说法正确的有", explain: "y=k/x（k≠0）。k>0 在一、三象限，k<0 在二、四象限。", entries: [
    { text: "过点 (2,3) 的反比例函数是 y=6/x", ok: true, note: "k=6" },
    { text: "k>0 时，在每个象限内 y 随 x 增大而减小", ok: true, note: "第一、三象限都是递减的一支" },
    { text: "图象经过原点", ok: false, et: "et_condition", note: "x 不能为 0" },
    { text: "k=0 也是反比例函数", ok: false, et: "et_concept", note: "k 必须不为 0" },
  ]}, [
    solve(K("kp-inv"), 4, "反比例函数过点 (-3,4)。求解析式，并判断图象所在象限。", "y=-12/x，在二、四象限", "k=-12<0。", ["求出 k=-12", "写出解析式", "二、四象限"]),
    solve(K("kp-inv"), 5, "y=k/x 过 (2,5)。求它与 y=x 的一个交点在第一象限时的坐标思路：先求 k，再解 x^2=k。", "k=10，交点 (\\(\\sqrt{10}\\),\\(\\sqrt{10}\\))", "2×5=10。x^2=10，第一象限 x=y=√10。", ["k=10", "x^2=10", "第一象限取正"]),
  ]));

  add("kp-funcapp", nums(K("kp-funcapp"), [
    { stem: "2x-1=7 时，x 等于", n: 4, d: 1, explain: "2x=8，x=4。这是直线 y=2x-1 与 y=7 的交点横坐标。", wrongs: w3(W(7, 1, "et_reading", "写成了右边"), W(3, 1, "et_calc", "7-4 之类"), W(8, 1, "et_method", "没有除以 2")) },
    { stem: "不等式 2x+1>5 的解是 x 大于", n: 2, d: 1, explain: "2x>4，x>2。对应直线在 y=5 上方的部分。", wrongs: w3(W(5, 1, "et_reading", "写成了 5"), W(3, 1, "et_calc", "5-2"), W(6, 1, "et_formula", "5+1")) },
    { stem: "y=x+3 与 y=7 的交点横坐标是", n: 4, d: 1, explain: "x+3=7，x=4。", wrongs: w3(W(7, 1, "et_reading", "写成了 7"), W(3, 1, "et_careless", "写成了截距"), W(10, 1, "et_sign", "做成了加法")) },
    { stem: "y=-2x+6 与 x 轴交点的横坐标是", n: 3, d: 1, explain: "-2x+6=0，x=3。", wrongs: w3(W(6, 1, "et_method", "没有除以 2"), W(-3, 1, "et_sign", "变号错了"), W(2, 1, "et_reading", "写成了系数的绝对值")) },
    { stem: "一次函数 y=3x-3 的函数值为正时，x 大于", n: 1, d: 1, explain: "3x-3>0，x>1。", wrongs: w3(W(3, 1, "et_method", "没有除以 3"), W(0, 1, "et_concept", "不是 x>0"), W(-1, 1, "et_sign", "方向反了")) },
    { stem: "y=2x 与 y=-x+6 的交点横坐标是", n: 2, d: 1, explain: "2x=-x+6，3x=6，x=2。", wrongs: w3(W(6, 1, "et_method", "没有除以 3"), W(3, 1, "et_calc", "系数和"), W(-2, 1, "et_sign", "移项反了")) },
  ], { stem: "下列转化正确的有", explain: "方程对应交点，不等式对应直线的某一侧。", entries: [
    { text: "2x-1=5 是直线 y=2x-1 与直线 y=5 的交点", ok: true, note: "函数值等于 5" },
    { text: "2x-1>5 是这条直线在 y=5 上方的部分", ok: true, note: "函数值大于 5" },
    { text: "一次函数与 x 轴的交点就是令 y=0", ok: true, note: "横坐标是方程的解" },
    { text: "k<0 时，不等式 kx>0 的解是 x>0", ok: false, et: "et_sign", note: "除以负数要变号，应为 x<0" },
  ]}, [
    solve(K("kp-funcapp"), 4, "用函数观点解不等式 -x+4>1。", "x<3", " -x>-3，变号后 x<3。直线 y=-x+4 在 y=1 上方。", ["写成 -x+4>1", "变号得 x<3", "说明对应直线的上方"]),
    solve(K("kp-funcapp"), 5, "求 y=2x+1 与 y=-x+7 的交点。", "(2,5)", "2x+1=-x+7，3x=6，x=2，y=5。", ["列方程", "求出 x=2", "求出 y=5"]),
  ]));

  add("kp-parap", nums(K("kp-parap"), [
    { stem: "平行四边形一个内角是 70°。它的邻角是", n: 110, d: 1, explain: "邻角互补，180-70=110。", wrongs: w3(W(70, 1, "et_formula", "邻角不是相等"), W(20, 1, "et_calc", "用 90 去减"), W(140, 1, "et_careless", "180-40")) },
    { stem: "平行四边形一个内角是 70°。它的对角是", n: 70, d: 1, explain: "对角相等。", wrongs: w3(W(110, 1, "et_formula", "求成了邻角"), W(140, 1, "et_calc", "加倍"), W(90, 1, "et_concept", "不一定是直角")) },
    { stem: "两边分别是 5 和 8。周长是", n: 26, d: 1, explain: "2×(5+8)=26。", wrongs: w3(W(13, 1, "et_careless", "忘了乘 2"), W(40, 1, "et_formula", "求成了面积"), W(16, 1, "et_calc", "只加了两条长边")) },
    { stem: "一个角是 100°。四个内角的和是", n: 360, d: 1, explain: "任意四边形内角和都是 360°。", wrongs: w3(W(180, 1, "et_formula", "写成了三角形内角和"), W(400, 1, "et_calc", "100×4"), W(260, 1, "et_careless", "只加了两组")) },
    { stem: "AB=6，BC=4。AD 等于", n: 4, d: 1, explain: "对边相等，AD=BC=4。", wrongs: w3(W(6, 1, "et_reading", "写成了邻边"), W(10, 1, "et_calc", "两边相加"), W(2, 1, "et_careless", "两边相减")) },
    { stem: "一个内角 55°。四个角里等于 55° 的角有几个？", n: 2, d: 1, explain: "一对对角都是 55°。", wrongs: w3(W(1, 1, "et_careless", "漏了对角"), W(4, 1, "et_concept", "另外两个是邻角"), W(125, 1, "et_reading", "写成了邻角的度数")) },
  ], { stem: "下列是平行四边形性质的有", explain: "对边平行且相等，对角相等，邻角互补，对角线互相平分。", entries: [
    { text: "对边相等", ok: true, note: "性质" },
    { text: "对角相等", ok: true, note: "性质" },
    { text: "邻角互补", ok: true, note: "同旁内角" },
    { text: "对角线互相垂直", ok: false, et: "et_formula", note: "那是菱形的性质，一般平行四边形只互相平分" },
  ]}, [
    solve(K("kp-parap"), 4, "平行四边形 ABCD 中 ∠A=72°。求其余三个角。", "∠B=∠D 的邻角：∠B=108°，∠C=72°，∠D=108°", "邻角互补，对角相等。", ["邻角 108°", "对角 72°", "三个角都写出"]),
    solve(K("kp-parap"), 5, "平行四边形周长 36，一边比邻边长 4。求两边。", "7 和 11", "设短边 x，x+(x+4)=18，x=7，邻边 11。", ["半周长 18", "列方程", "求出 7 和 11"]),
  ]));

  add("kp-paraj", finish(K("kp-paraj"), [
    single(K("kp-paraj"), 1, "两组对边分别相等的四边形是", "平行四边形", [
      { text: "一定是矩形", errorType: "et_condition", note: "还要有直角才是矩形" },
      { text: "一定是梯形", errorType: "et_concept", note: "梯形只有一组对边平行" },
      { text: "不能判定", errorType: "et_method", note: "这是判定定理" },
    ], "两组对边分别相等可判定平行四边形。"),
    exactBlank(K("kp-paraj"), 1, "一组对边平行且相等，可以判定四边形是什么？", ["平行四边形"], "这是常用判定。", [{ answer: "矩形", et: "et_condition", note: "还没有直角" }]),
    numericBlank(K("kp-paraj"), 2, "对角线互相平分。若一条对角线被交点分成两段，其中一段是 5，另一段是", 5, 1, "互相平分，两段相等。", [W(10, 1, "et_calc", "写成了整条对角线"), W(0, 1, "et_concept", "不是 0"), W(25, 1, "et_formula", "做成了平方")]),
    single(K("kp-paraj"), 2, "两组对角分别相等的四边形是", "平行四边形", [
      { text: "矩形", errorType: "et_condition", note: "对角相等还不能推出直角" },
      { text: "菱形", errorType: "et_condition", note: "还要邻边相等" },
      { text: "梯形", errorType: "et_concept", note: "梯形的判定不是对角相等" },
    ], "两组对角分别相等可判定平行四边形。"),
    numericSingle(K("kp-paraj"), 3, "四边形中一组对边都等于 6 且平行。另一组对边一条是 4。若它是平行四边形，另一条对边是", 4, 1, "对边相等。", [W(6, 1, "et_reading", "写成了已给的那组"), W(10, 1, "et_calc", "相加"), W(2, 1, "et_careless", "相减")]),
    multi(K("kp-paraj"), 3, "下列可以判定平行四边形的有", [
      { text: "两组对边分别平行", ok: true, note: "定义" },
      { text: "两组对边分别相等", ok: true, note: "判定定理" },
      { text: "对角线互相平分", ok: true, note: "判定定理" },
      { text: "只有一组对边平行", ok: false, et: "et_concept", note: "那是梯形" },
    ], "判定比性质的条件和结论对调。"),
    solve(K("kp-paraj"), 4, "四边形 ABCD 中 AB∥CD，AB=CD。它是不是平行四边形？写出依据。", "是，一组对边平行且相等", "这是判定定理。", ["写出平行", "写出相等", "得出平行四边形"]),
    numericBlank(K("kp-paraj"), 4, "对角线 AC、BD 相交于 O，AO=OC=3，BO=OD=4。AC 的长是", 6, 1, "互相平分，AC=6。", [W(3, 1, "et_careless", "只写了一半"), W(4, 1, "et_reading", "写成了另一条对角线的一半"), W(7, 1, "et_calc", "3+4")]),
    solve(K("kp-paraj"), 5, "已知 AB=CD，AD=BC，但没有先告诉平行。能否判定 ABCD 是平行四边形？", "能，两组对边分别相等", "不需要事先知道平行，这个条件本身就是判定。", ["指出两组对边相等", "引用判定定理", "结论是平行四边形"]),
  ]));

  add("kp-rectg", nums(K("kp-rectg"), [
    { stem: "矩形的每个内角是", n: 90, d: 1, explain: "矩形四个角都是直角。", wrongs: w3(W(180, 1, "et_concept", "那是邻角和"), W(60, 1, "et_careless", "当成了等边三角形"), W(45, 1, "et_calc", "取了一半")) },
    { stem: "矩形长 6、宽 8，对角线是", n: 10, d: 1, explain: "6-8-10。", wrongs: w3(W(14, 1, "et_formula", "长宽相加"), W(48, 1, "et_calc", "求成了面积"), W(28, 1, "et_reading", "求成了周长的一部分")) },
    { stem: "矩形长 6、宽 8，面积是", n: 48, d: 1, explain: "6×8=48。", wrongs: w3(W(28, 1, "et_formula", "求成了周长"), W(10, 1, "et_reading", "求成了对角线"), W(24, 1, "et_calc", "少乘了一部分")) },
    { stem: "矩形对角线一条长 10。另一条对角线长", n: 10, d: 1, explain: "矩形对角线相等。", wrongs: w3(W(5, 1, "et_careless", "取了一半"), W(20, 1, "et_calc", "加倍"), W(0, 1, "et_concept", "不是 0")) },
    { stem: "矩形长 9、宽 12，对角线是", n: 15, d: 1, explain: "9-12-15。", wrongs: w3(W(21, 1, "et_formula", "两边相加"), W(108, 1, "et_calc", "求成了面积"), W(3, 1, "et_careless", "两边相减")) },
    { stem: "矩形周长 28，长 8。宽是", n: 6, d: 1, explain: "半周长 14，宽 14-8=6。", wrongs: w3(W(20, 1, "et_formula", "周长减长"), W(8, 1, "et_reading", "写成了长"), W(14, 1, "et_method", "只求了半周长")) },
  ], { stem: "下列是矩形性质的有", explain: "矩形是有一个直角的平行四边形，对角线相等。", entries: [
    { text: "四个角都是直角", ok: true, note: "性质" },
    { text: "对角线相等", ok: true, note: "性质" },
    { text: "对角线互相垂直", ok: false, et: "et_formula", note: "一般矩形的对角线不垂直" },
    { text: "对边相等", ok: true, note: "它也是平行四边形" },
  ]}, [
    solve(K("kp-rectg"), 4, "矩形对角线相交于 O，对角线长 10。求 OA。", "5", "对角线互相平分且相等，OA 是一半。", ["对角线相等", "互相平分", "OA=5"]),
    solve(K("kp-rectg"), 5, "矩形宽 5，对角线 13。求长和面积。", "长 12，面积 60", "长 √(13²-5²)=12，面积 60。", ["用勾股定理", "长 12", "面积 60"]),
  ]));

  add("kp-rhomb", nums(K("kp-rhomb"), [
    { stem: "菱形边长 5，周长是", n: 20, d: 1, explain: "四边相等，5×4=20。", wrongs: w3(W(10, 1, "et_careless", "只加了两条"), W(25, 1, "et_formula", "求成了面积"), W(5, 1, "et_reading", "写成了边长")) },
    { stem: "菱形对角线 6 和 8，面积是", n: 24, d: 1, explain: "对角线乘积的一半：48/2=24。", wrongs: w3(W(48, 1, "et_formula", "忘了除以 2"), W(14, 1, "et_calc", "对角线相加"), W(7, 1, "et_careless", "半对角线相加")) },
    { stem: "菱形对角线 6 和 8，边长是", n: 5, d: 1, explain: "对角线互相垂直平分，半对角线 3 和 4，边长 5。", wrongs: w3(W(10, 1, "et_formula", "3+4 再加倍"), W(7, 1, "et_calc", "3+4"), W(24, 1, "et_reading", "写成了面积")) },
    { stem: "菱形一个内角 60°，邻角是", n: 120, d: 1, explain: "邻角互补。", wrongs: w3(W(60, 1, "et_formula", "邻角不相等"), W(30, 1, "et_calc", "取了一半"), W(90, 1, "et_concept", "不一定是直角")) },
    { stem: "菱形对角线互相垂直。若一条对角线被分成 5 和 5，整条对角线长", n: 10, d: 1, explain: "互相平分，5+5=10。", wrongs: w3(W(5, 1, "et_careless", "只写了一半"), W(25, 1, "et_formula", "做成了平方"), W(0, 1, "et_concept", "不是 0")) },
    { stem: "边长 13，一条对角线 10。另一条对角线是", n: 24, d: 1, explain: "半对角线 5，半边构成直角三角形，另一半是 12，整条 24。", wrongs: w3(W(12, 1, "et_method", "只写了一半"), W(26, 1, "et_formula", "边长加倍"), W(10, 1, "et_reading", "写成了已知对角线")) },
  ], { stem: "下列是菱形性质的有", explain: "菱形四边相等，对角线互相垂直平分。", entries: [
    { text: "四条边相等", ok: true, note: "定义性质" },
    { text: "对角线互相垂直", ok: true, note: "性质" },
    { text: "对角线相等", ok: false, et: "et_formula", note: "那是矩形；菱形对角线一般不相等" },
    { text: "面积等于对角线乘积的一半", ok: true, note: "因为对角线垂直" },
  ]}, [
    solve(K("kp-rhomb"), 4, "菱形对角线为 10 和 24。求边长和面积。", "边长 13，面积 120", "半对角线 5 和 12，边长 13。面积 10×24/2=120。", ["求出边长 13", "求出面积 120", "两个都写出"]),
    solve(K("kp-rhomb"), 5, "菱形有一个内角是 90°。它是什么特殊四边形？", "正方形", "有一个直角的菱形四边相等且有直角，是正方形。", ["它是菱形", "又有直角", "所以是正方形"]),
  ]));

  add("kp-sq", nums(K("kp-sq"), [
    { stem: "正方形边长 5，面积是", n: 25, d: 1, explain: "5²=25。", wrongs: w3(W(20, 1, "et_formula", "求成了周长"), W(10, 1, "et_calc", "5×2"), W(5, 1, "et_reading", "写成了边长")) },
    { stem: "正方形边长 5，周长是", n: 20, d: 1, explain: "5×4=20。", wrongs: w3(W(25, 1, "et_formula", "求成了面积"), W(10, 1, "et_careless", "只加了两条边"), W(15, 1, "et_calc", "加了三条边")) },
    { stem: "正方形边长 6，对角线长的平方是", n: 72, d: 1, explain: "6²+6²=72。", wrongs: w3(W(36, 1, "et_method", "只算了一边的平方"), W(12, 1, "et_formula", "两边相加"), W(6, 1, "et_reading", "写成了边长")) },
    { stem: "正方形一个内角是", n: 90, d: 1, explain: "四个角都是直角。", wrongs: w3(W(45, 1, "et_calc", "取了一半"), W(60, 1, "et_concept", "不是等边三角形"), W(180, 1, "et_reading", "写成了平角")) },
    { stem: "正方形对角线 10。面积是对角线平方的一半，等于", n: 50, d: 1, explain: "对角线平方 100，面积是它的一半 50。因为 d²=2a²。", wrongs: w3(W(100, 1, "et_method", "忘了除以 2"), W(25, 1, "et_calc", "先除以 2 再平方"), W(10, 1, "et_reading", "写成了对角线")) },
    { stem: "正方形周长 24。边长是", n: 6, d: 1, explain: "24÷4=6。", wrongs: w3(W(12, 1, "et_careless", "只除以 2"), W(24, 1, "et_reading", "写成了周长"), W(8, 1, "et_calc", "除以 3")) },
  ], { stem: "下列说法正确的有", explain: "正方形既是矩形又是菱形。", entries: [
    { text: "四个角都是直角", ok: true, note: "矩形的性质" },
    { text: "四条边相等", ok: true, note: "菱形的性质" },
    { text: "对角线相等且互相垂直", ok: true, note: "两种性质都有" },
    { text: "对角线不互相平分", ok: false, et: "et_concept", note: "平行四边形的对角线互相平分" },
  ]}, [
    solve(K("kp-sq"), 4, "正方形边长 4。求对角线。", "$4\\sqrt{2}$", "4²+4²=32，对角线 √32=4√2。", ["平方和 32", "开方", "化成 4√2"]),
    solve(K("kp-sq"), 5, "正方形对角线长 8。求边长和面积。", "边长 $4\\sqrt{2}$，面积 32", "对角线平方 64=2a²，a²=32，边长 √32=4√2，面积 32。", ["2a²=64", "面积等于 a²=32", "边长 4√2"]),
  ]));

  add("kp-mean", nums(K("kp-mean"), [
    { stem: "数据 2、4、6、8 的平均数是", n: 5, d: 1, explain: "20/4=5。", wrongs: w3(W(20, 1, "et_method", "没有除以个数"), W(4, 1, "et_calc", "除错了"), W(8, 1, "et_reading", "写成了最大数")) },
    { stem: "数据 1、2、3、4、5 的平均数是", n: 3, d: 1, explain: "15/5=3。", wrongs: w3(W(15, 1, "et_method", "没有除以 5"), W(5, 1, "et_reading", "写成了最大数"), W(2, 1, "et_calc", "除错了")) },
    { stem: "成绩 70、80、80、90 的平均数是", n: 80, d: 1, explain: "320/4=80。", wrongs: w3(W(70, 1, "et_reading", "写成了最低分"), W(90, 1, "et_reading", "写成了最高分"), W(320, 1, "et_method", "没有除以 4")) },
    { stem: "加权：80 分权重 1，90 分权重 3。加权平均数是", n: 175, d: 2, explain: "(80+270)/4=350/4=87.5。", wrongs: w3(W(85, 1, "et_formula", "没有按权重，只做了普通平均"), W(170, 1, "et_method", "没有除以总权重"), W(90, 1, "et_reading", "写成了高分")) },
    { stem: "数据 10、20、30 的平均数是", n: 20, d: 1, explain: "60/3=20。", wrongs: w3(W(60, 1, "et_method", "没有除以 3"), W(15, 1, "et_calc", "除错了"), W(30, 1, "et_reading", "写成了最大数")) },
    { stem: "5 个数的和是 40。平均数是", n: 8, d: 1, explain: "40/5=8。", wrongs: w3(W(40, 1, "et_method", "没有除"), W(5, 1, "et_reading", "写成了个数"), W(45, 1, "et_calc", "和加了个数")) },
  ], { stem: "下列说法正确的有", explain: "平均数是总和除以个数；加权平均要用权重。", entries: [
    { text: "一组数都加上 2，平均数也加 2", ok: true, note: "平移不改变差" },
    { text: "加权平均数忽略权重，只把分数相加再除以科数", ok: false, et: "et_formula", note: "必须乘权重" },
    { text: "平均数会受极端值影响", ok: true, note: "一个很大的数会把平均数拉高" },
    { text: "平均数一定等于这组数里的某一个", ok: false, et: "et_concept", note: "可以是小数，不在原数据中" },
  ]}, [
    solve(K("kp-mean"), 4, "求 4、7、7、10 的平均数。", "7", "28/4=7。", ["求和 28", "除以 4", "得 7"]),
    solve(K("kp-mean"), 5, "一次测验听、说、读按 1:2:2 计。三项成绩 80、70、90。求加权平均数。", "80", "(80+140+180)/5=400/5=80。", ["按权重求加权和 400", "总权重 5", "平均 80"]),
  ]));

  add("kp-median", nums(K("kp-median"), [
    { stem: "数据 3、1、2 的中位数是", n: 2, d: 1, explain: "排序 1、2、3，中间是 2。", wrongs: w3(W(1, 1, "et_method", "没有排序就取了原顺序的第一个"), W(3, 1, "et_reading", "取了最大数"), W(6, 1, "et_calc", "把数据加起来")) },
    { stem: "数据 5、1、4、2、3 的中位数是", n: 3, d: 1, explain: "排序 1、2、3、4、5，中间是 3。", wrongs: w3(W(5, 1, "et_reading", "取了最大数"), W(1, 1, "et_reading", "取了最小数"), W(4, 1, "et_method", "没有排序")) },
    { stem: "数据 1、2、3、4 的中位数是", n: 5, d: 2, explain: "偶数个，取中间两数 2 和 3 的平均 2.5。", wrongs: w3(W(2, 1, "et_method", "只取了中间偏左的一个"), W(3, 1, "et_method", "只取了中间偏右的一个"), W(4, 1, "et_reading", "取了最大数")) },
    { stem: "数据 2、2、3、3、3 的众数是", n: 3, d: 1, explain: "3 出现 3 次，最多。", wrongs: w3(W(2, 1, "et_reading", "2 出现次数更少"), W(5, 1, "et_calc", "把个数当成众数"), W(13, 1, "et_formula", "把数据加起来")) },
    { stem: "数据 4、4、1、4 的众数是", n: 4, d: 1, explain: "4 出现 3 次。", wrongs: w3(W(1, 1, "et_reading", "1 只出现一次"), W(3, 1, "et_calc", "写成了出现次数"), W(13, 1, "et_formula", "求和")) },
    { stem: "数据 8、2、5 的中位数是", n: 5, d: 1, explain: "排序 2、5、8，中位数 5。", wrongs: w3(W(8, 1, "et_method", "没有排序，取了第一个"), W(2, 1, "et_reading", "取了最小数"), W(15, 1, "et_calc", "把三个数加起来")) },
  ], { stem: "下列说法正确的有", explain: "中位数要先排序。众数是出现次数最多的数。", entries: [
    { text: "奇数个数据时，中位数是排序后正中间的一个", ok: true, note: "定义" },
    { text: "偶数个数据时，中位数是中间两个的平均数", ok: true, note: "初中常用算法" },
    { text: "众数一定只有一个", ok: false, et: "et_condition", note: "可以有多个众数" },
    { text: "中位数不受排序影响，按原顺序取中间即可", ok: false, et: "et_method", note: "必须先排序" },
  ]}, [
    solve(K("kp-median"), 4, "求 6、2、9、2、5 的中位数和众数。", "中位数 5，众数 2", "排序 2、2、5、6、9。2 出现两次。", ["排序", "中位数 5", "众数 2"]),
    solve(K("kp-median"), 5, "数据 1、3、5、7。求中位数，并说明为什么不取 3 或 5 单独一个。", "中位数是 4", "偶数个，中间是 3 和 5，平均为 4。", ["指出偶数个", "中间两数 3 和 5", "平均得 4"]),
  ]));

  add("kp-var", nums(K("kp-var"), [
    { stem: "数据 2、4、4、6 的平均数是 4。方差是", n: 2, d: 1, explain: "偏差平方 4、0、0、4，和 8，除以 4 得 2。", wrongs: w3(W(8, 1, "et_method", "没有除以个数"), W(4, 1, "et_reading", "写成了平均数"), W(0, 1, "et_concept", "数据并不完全相同")) },
    { stem: "数据 1、1、1 的方差是", n: 0, d: 1, explain: "每个数都等于平均数，方差是 0。", wrongs: w3(W(1, 1, "et_reading", "写成了数据本身"), W(3, 1, "et_calc", "写成了个数"), W(-1, 1, "et_concept", "方差不为负")) },
    { stem: "数据 5、5、5、9 的平均数是 6。方差是", n: 3, d: 1, explain: "偏差平方 1、1、1、9，和 12，除以 4 得 3。", wrongs: w3(W(12, 1, "et_method", "没有除以 4"), W(6, 1, "et_reading", "写成了平均数"), W(4, 1, "et_calc", "除错了")) },
    { stem: "数据 1、3 的方差是", n: 1, d: 1, explain: "平均数 2，偏差平方各为 1，平均是 1。", wrongs: w3(W(2, 1, "et_reading", "写成了平均数"), W(4, 1, "et_formula", "把偏差平方加起来没有除"), W(0, 1, "et_concept", "两个数不同，方差不是 0")) },
    { stem: "一组数据方差越小，说明数据", n: 1, d: 1, explain: "越稳定。本题用 1 表示更稳定。", wrongs: w3(W(0, 1, "et_concept", "方差小不是没有数据"), W(2, 1, "et_careless", "不是这个编码"), W(10, 1, "et_reading", "与波动方向相反")) },
    { stem: "数据 4、4、4、8 的平均数是 5。方差是", n: 3, d: 1, explain: "偏差 -1、-1、-1、3，平方和 12，除以 4 得 3。", wrongs: w3(W(5, 1, "et_reading", "写成了平均数"), W(12, 1, "et_method", "没有平均"), W(1, 1, "et_calc", "只留了一个偏差平方")) },
  ], { stem: "下列说法正确的有", explain: "方差是各数据与平均数之差的平方的平均数，除以数据个数 n。", entries: [
    { text: "方差为 0 说明所有数据都相等", ok: true, note: "每个偏差都是 0" },
    { text: "方差可以是负数", ok: false, et: "et_concept", note: "平方的平均不为负" },
    { text: "方差越小，数据越集中", ok: true, note: "波动小" },
    { text: "平均数相同则方差一定相同", ok: false, et: "et_condition", note: "分布可以不同" },
  ]}, [
    solve(K("kp-var"), 4, "求 3、3、3、7 的平均数和方差。", "平均数 4，方差 3", "偏差 -1、-1、-1、3，平方和 12，12/4=3。", ["平均数 4", "偏差平方和 12", "方差 3"]),
    solve(K("kp-var"), 5, "甲成绩 70、80、90，乙成绩 80、80、80。谁的方差更大？两人平均数都是 80。", "甲的方差更大", "甲的偏差平方是 100、0、100，方差 200/3。乙的方差是 0。", ["两人平均数都是 80", "甲的方差是 200/3", "乙为 0，所以甲更大"]),
  ]));

  add("kp-box", nums(K("kp-box"), [
    { stem: "五数概括：最小 2，Q1=5，中位数 8，Q3=11，最大 14。四分位距是", n: 6, d: 1, explain: "Q3-Q1=6。", wrongs: w3(W(12, 1, "et_formula", "求成了极差"), W(8, 1, "et_reading", "写成了中位数"), W(5, 1, "et_careless", "写成了 Q1")) },
    { stem: "上面这组五数的极差是", n: 12, d: 1, explain: "14-2=12。", wrongs: w3(W(6, 1, "et_formula", "求成了四分位距"), W(8, 1, "et_reading", "写成了中位数"), W(14, 1, "et_careless", "写成了最大值")) },
    { stem: "箱线图的箱子两端是", n: 2, d: 1, explain: "本题用 2 表示 Q1 和 Q3 这两个四分位数。", wrongs: w3(W(1, 1, "et_concept", "不是最小值和最大值"), W(3, 1, "et_reading", "不是中位数单独一个"), W(0, 1, "et_careless", "箱子有两端")) },
    { stem: "最小 1，最大 9。极差是", n: 8, d: 1, explain: "9-1=8。", wrongs: w3(W(9, 1, "et_reading", "写成了最大值"), W(1, 1, "et_reading", "写成了最小值"), W(10, 1, "et_calc", "相加")) },
    { stem: "Q1=4，Q3=10。四分位距是", n: 6, d: 1, explain: "10-4=6。中间约一半数据落在这个宽度里。", wrongs: w3(W(4, 1, "et_reading", "写成了 Q1"), W(14, 1, "et_calc", "相加"), W(2, 1, "et_formula", "除以 2 再减错")) },
    { stem: "中位数 7，它在箱子的", n: 1, d: 1, explain: "中位数是箱子内部的一条线。本题用 1 表示在箱内。", wrongs: w3(W(0, 1, "et_concept", "中位数不是在须线外"), W(7, 1, "et_reading", "题意不是把中位数再填一遍"), W(2, 1, "et_careless", "不是这个编码")) },
  ], { stem: "下列说法正确的有", explain: "箱线图用最小值、下四分位数、中位数、上四分位数和最大值描述分布。", entries: [
    { text: "四分位距是 Q3-Q1", ok: true, note: "箱子的长度" },
    { text: "极差是最大值减最小值", ok: true, note: "全距" },
    { text: "箱子越长，中间一半数据越分散", ok: true, note: "四分位距大" },
    { text: "中位数一定在箱子外面", ok: false, et: "et_concept", note: "中位数在 Q1 和 Q3 之间" },
  ]}, [
    solve(K("kp-box"), 4, "五数概括是 3、6、9、12、15。求极差和四分位距。", "极差 12，四分位距 6", "15-3=12，12-6=6。", ["极差 12", "四分位距 6", "两个都写出"]),
    solve(K("kp-box"), 5, "两组数据的中位数相同，甲的四分位距是 4，乙是 9。哪一组中间一半的数据更集中？", "甲更集中", "四分位距小，箱子更短，中间一半更集中。", ["比较 4 和 9", "甲的箱子更短", "结论是甲更集中"]),
  ]));
}
