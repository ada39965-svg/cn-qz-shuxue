import { exactBlank, finish, multi, numericBlank, numericSingle, radicalBlank, single, solve, W } from "../factory.js";

function nums(kp, rows, multiQ, solves) {
  const plan = [["blank", 1], ["single", 1], ["blank", 2], ["single", 2], ["single", 3], ["blank", 4]];
  const qs = rows.slice(0, 6).map((row, i) => {
    const [kind, diff] = plan[i];
    return (kind === "blank" ? numericBlank : numericSingle)(kp, diff, row.stem, row.n, row.d, row.explain, row.wrongs);
  });
  qs.push(multi(kp, 3, multiQ.stem, multiQ.entries, multiQ.explain));
  qs.push(solves[0], solves[1]);
  return finish(kp, qs);
}
const w3 = (a, b, c) => [a, b, c];

export function buildG9s(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-rad", finish(K("kp-rad"), [
    numericSingle(K("kp-rad"), 1, "√9 等于", 3, 1, "二次根式 √a（a≥0）非负，√9=3。", [W(-3, 1, "et_sign", "二次根式不取负"), W(9, 1, "et_reading", "没有开方"), W(81, 1, "et_formula", "做成了平方")]),
    radicalBlank(K("kp-rad"), 1, "化简 √12。", "\\sqrt{12}", "√12=√(4×3)=2√3。"),
    numericBlank(K("kp-rad"), 2, "使 √(x-2) 有意义的最小整数 x 是", 2, 1, "被开方数 x-2≥0，x≥2，最小整数是 2。", [W(1, 1, "et_condition", "x=1 时被开方数为负"), W(0, 1, "et_concept", "0 不是最小允许整数"), W(3, 1, "et_careless", "漏了等于 2")]),
    numericSingle(K("kp-rad"), 2, "√(16/25) 等于", 4, 5, "4/5。", [W(16, 25, "et_method", "没有开方"), W(2, 5, "et_calc", "开方开错"), W(8, 5, "et_careless", "分子加倍")]),
    single(K("kp-rad"), 3, "√a 有意义的条件是", "a≥0", [
      { text: "a>0", errorType: "et_condition", note: "a=0 时 √0=0，有意义" },
      { text: "a 可以是任意实数", errorType: "et_concept", note: "负数不能开平方" },
      { text: "a≤0", errorType: "et_sign", note: "方向反了" },
    ], "被开方数非负，二次根式本身也非负。"),
    multi(K("kp-rad"), 3, "下列说法正确的有", [
      { text: "√4=2", ok: true, note: "算术平方根" },
      { text: "√4=±2", ok: false, et: "et_sign", note: "二次根式只表示非负根" },
      { text: "√(a²)=|a|", ok: true, note: "结果非负" },
      { text: "√(-4) 等于 -2", ok: false, et: "et_condition", note: "被开方数不能为负" },
    ], "二次根式和“平方根有两个”不是同一句话。"),
    solve(K("kp-rad"), 4, "求 √(x-1) 有意义的 x 的范围。", "x≥1", "被开方数 x-1≥0。", ["写出被开方数", "令它≥0", "x≥1"]),
    radicalBlank(K("kp-rad"), 4, "化简 √50。", "\\sqrt{50}", "√50=√(25×2)=5√2。"),
    solve(K("kp-rad"), 5, "化简 √(a²) 当 a=-3 时的值，并说明为什么不是 -3。", "3", "√(a²)=|a|=3。二次根式非负。", ["写出绝对值", "代入得 3", "说明不是 -3"]),
  ]));

  add("kp-radmd", finish(K("kp-radmd"), [
    numericBlank(K("kp-radmd"), 1, "√3×√12 等于", 6, 1, "√36=6。", [W(36, 1, "et_method", "没有开方"), W(15, 1, "et_formula", "被开方数相加"), W(4, 1, "et_calc", "开方开错")]),
    numericSingle(K("kp-radmd"), 1, "√18÷√2 等于", 3, 1, "√(18/2)=√9=3。", [W(9, 1, "et_method", "没有开方"), W(16, 1, "et_formula", "18-2"), W(6, 1, "et_calc", "把根号外的系数乘错")]),
    radicalBlank(K("kp-radmd"), 2, "化简 √8。", "\\sqrt{8}", "√8=2√2。"),
    numericSingle(K("kp-radmd"), 2, "√(4/9)×√9 等于", 2, 1, "(2/3)×3=2。", [W(4, 1, "et_calc", "没有约分"), W(6, 1, "et_formula", "系数相加"), W(1, 1, "et_careless", "约分过度")]),
    numericSingle(K("kp-radmd"), 3, "(√12)² 等于", 12, 1, "二次根式的平方回到被开方数。", [W(144, 1, "et_formula", "把 12 再平方"), W(6, 1, "et_calc", "先化简后没有平方"), W(4, 1, "et_careless", "只平方了系数")]),
    multi(K("kp-radmd"), 3, "下列计算正确的有", [
      { text: "$\\sqrt{a}\\sqrt{b}=\\sqrt{ab}$（a≥0，b≥0）", ok: true, note: "乘法法则" },
      { text: "$\\sqrt{a}/\\sqrt{b}=\\sqrt{a/b}$（a≥0，b>0）", ok: true, note: "除法法则" },
      { text: "$\\sqrt{a}+\\sqrt{b}=\\sqrt{a+b}$", ok: false, et: "et_formula", note: "加法不能直接合并被开方数" },
      { text: "$(\\sqrt{5})^2=5$", ok: true, note: "平方还原" },
    ], "乘除可以进根号，加减一般不行。"),
    solve(K("kp-radmd"), 4, "化简 √20×√5。", "10", "√100=10。", ["被开方数相乘得 100", "开方", "得 10"]),
    radicalBlank(K("kp-radmd"), 4, "化简 √48。", "\\sqrt{48}", "√48=√(16×3)=4√3。"),
    solve(K("kp-radmd"), 5, "化简 √(1/2)。", "$\\dfrac{\\sqrt{2}}{2}$", "√(1/2)=1/√2=√2/2。", ["写成 1/√2", "分母有理化", "得到 √2/2"]),
  ]));

  add("kp-radas", finish(K("kp-radas"), [
    radicalBlank(K("kp-radas"), 1, "合并 √8+√2。", "3\\sqrt{2}", "2√2+√2=3√2。"),
    numericSingle(K("kp-radas"), 1, "√9+√16 等于", 7, 1, "3+4=7。", [W(25, 1, "et_formula", "根号内相加再开方"), W(5, 1, "et_calc", "只开了一次方"), W(12, 1, "et_careless", "3×4")]),
    radicalBlank(K("kp-radas"), 2, "合并 √12+√27。", "5\\sqrt{3}", "2√3+3√3=5√3。"),
    numericSingle(K("kp-radas"), 2, "√18-√8 化简后，若写成最简式，√2 的系数是", 1, 1, "3√2-2√2=√2，系数是 1。", [W(5, 1, "et_sign", "做成了加法"), W(3, 1, "et_careless", "只留了第一项系数"), W(-1, 1, "et_sign", "减反了")]),
    numericSingle(K("kp-radas"), 3, "2√3×√3 等于", 6, 1, "2×3=6。", [W(2, 1, "et_careless", "忘了乘 3"), W(9, 1, "et_calc", "把 3 再平方"), W(5, 1, "et_formula", "系数相加")]),
    multi(K("kp-radas"), 3, "下列合并正确的有", [
      { text: "$\\sqrt{8}+\\sqrt{2}=3\\sqrt{2}$", ok: true, note: "先化成同类二次根式" },
      { text: "$\\sqrt{8}+\\sqrt{2}=\\sqrt{10}$", ok: false, et: "et_formula", note: "不能把被开方数相加" },
      { text: "$\\sqrt{12}-\\sqrt{3}=\\sqrt{3}$", ok: true, note: "2√3-√3" },
      { text: "$\\sqrt{3}+\\sqrt{5}=\\sqrt{8}$", ok: false, et: "et_formula", note: "不是同类，也不能合并被开方数" },
    ], "先化成最简二次根式，再合并同类项。"),
    solve(K("kp-radas"), 4, "化简 √27-√12+√3。", "$2\\sqrt{3}$", "3√3-2√3+√3=2√3。", ["化成 3√3", "化成 2√3", "合并得 2√3"]),
    numericBlank(K("kp-radas"), 4, "√50-√18 化简后 √2 的系数是", 2, 1, "5√2-3√2=2√2。", [W(8, 1, "et_formula", "被开方数相减"), W(5, 1, "et_careless", "只留第一项"), W(-2, 1, "et_sign", "减反了")]),
    solve(K("kp-radas"), 5, "化简 √(1/2)+√(2/9)。", "$\\dfrac{5\\sqrt{2}}{6}$", "√2/2 + √2/3 = 3√2/6 + 2√2/6 = 5√2/6。", ["第一项 √2/2", "第二项 √2/3", "通分得 5√2/6"]),
  ]));

  add("kp-quad", nums(K("kp-quad"), [
    { stem: "方程 x²-5x+6=0 中，二次项系数是", n: 1, d: 1, explain: "一般式 ax²+bx+c=0，a=1，且 a≠0。", wrongs: w3(W(-5, 1, "et_reading", "写成了一次项系数"), W(6, 1, "et_reading", "写成了常数项"), W(0, 1, "et_concept", "二次项系数不能为 0")) },
    { stem: "方程 2x²=8 化成一般式后，常数项是", n: -8, d: 1, explain: "2x²-8=0，常数项是 -8。", wrongs: w3(W(8, 1, "et_sign", "移项没有变号"), W(2, 1, "et_reading", "写成了二次项系数"), W(0, 1, "et_method", "没有移项")) },
    { stem: "方程 x(x-1)=2 化成一般式后，一次项系数是", n: -1, d: 1, explain: "x²-x-2=0，一次项系数是 -1。", wrongs: w3(W(1, 1, "et_sign", "漏了负号"), W(-2, 1, "et_reading", "写成了常数项"), W(2, 1, "et_careless", "写成了右边")) },
    { stem: "3x²-x=0 的二次项系数是", n: 3, d: 1, explain: "a=3≠0，它是一元二次方程。", wrongs: w3(W(-1, 1, "et_reading", "写成了一次项"), W(0, 1, "et_concept", "常数项是 0，但二次项不是"), W(1, 1, "et_careless", "漏了系数")) },
    { stem: "方程 (x+1)²=4 展开后常数项是", n: -3, d: 1, explain: "x²+2x+1-4=0，常数项 -3。", wrongs: w3(W(1, 1, "et_method", "没有把 4 移项"), W(4, 1, "et_reading", "写成了右边"), W(5, 1, "et_calc", "1+4")) },
    { stem: "关于 x 的方程 (m-1)x²+x+1=0 是一元二次方程时，m 不能等于", n: 1, d: 1, explain: "二次项系数 m-1≠0，m≠1。", wrongs: w3(W(0, 1, "et_concept", "限制的是二次项系数不为 0"), W(-1, 1, "et_sign", "m-1=0 得 m=1"), W(2, 1, "et_calc", "解错了")) },
  ], { stem: "下列是一元二次方程的有", explain: "只含一个未知数，最高次数是 2，且二次项系数不为 0。", entries: [
    { text: "x²-1=0", ok: true, note: "二次项系数是 1" },
    { text: "x+1=0", ok: false, et: "et_concept", note: "这是一次方程" },
    { text: "2x²=x", ok: true, note: "可化成 2x²-x=0" },
    { text: "1/x + x = 1", ok: false, et: "et_concept", note: "含分式，不是整式方程" },
  ]}, [
    solve(K("kp-quad"), 4, "把 (x-2)(x+3)=0 写成一般式，并指出 a、b、c。", "x²+x-6=0，a=1，b=1，c=-6", "展开后合并。", ["展开", "写成一般式", "指出三个系数"]),
    solve(K("kp-quad"), 5, "m 取什么值时，(m-2)x²+3x-1=0 是关于 x 的一元二次方程？", "m≠2", "二次项系数不为 0。", ["二次项系数是 m-2", "令它不为 0", "m≠2"]),
  ]));

  add("kp-quadsolve", nums(K("kp-quadsolve"), [
    { stem: "方程 x²=9 的正根是", n: 3, d: 1, explain: "直接开平方，x=±3，正根是 3。", wrongs: w3(W(9, 1, "et_reading", "没有开方"), W(-3, 1, "et_sign", "题目要正根"), W(81, 1, "et_formula", "又平方了")) },
    { stem: "(x-1)(x-4)=0 的较大根是", n: 4, d: 1, explain: "因式分解，根是 1 和 4。", wrongs: w3(W(1, 1, "et_reading", "写成了较小根"), W(5, 1, "et_calc", "1+4"), W(0, 1, "et_concept", "根不是 0")) },
    { stem: "x²-5x+6=0 的较小根是", n: 2, d: 1, explain: "(x-2)(x-3)=0，根是 2 和 3。", wrongs: w3(W(3, 1, "et_reading", "写成了较大根"), W(6, 1, "et_careless", "写成了常数"), W(5, 1, "et_formula", "写成了一次项系数的相反数，那是两根之和")) },
    { stem: "x²-2x-3=0 的正根是", n: 3, d: 1, explain: "(x-3)(x+1)=0，正根是 3。", wrongs: w3(W(-1, 1, "et_sign", "这是负根"), W(2, 1, "et_reading", "写成了一次项系数"), W(1, 1, "et_calc", "分解错了")) },
    { stem: "x²-4x+4=0 的根是（二重根）", n: 2, d: 1, explain: "(x-2)²=0，x=2。", wrongs: w3(W(4, 1, "et_reading", "写成了一次项系数的绝对值"), W(0, 1, "et_concept", "不是 0"), W(-2, 1, "et_sign", "完全平方是 x-2")) },
    { stem: "2x²-8=0 的正根是", n: 2, d: 1, explain: "x²=4，正根 2。", wrongs: w3(W(4, 1, "et_method", "没有开方"), W(8, 1, "et_reading", "写成了常数的绝对值"), W(-2, 1, "et_sign", "题目要正根")) },
  ], { stem: "下列方程与根匹配的有", explain: "可以用开平方、因式分解、配方或公式法。", entries: [
    { text: "x²-9=0 的根是 ±3", ok: true, note: "直接开平方" },
    { text: "(x-1)(x+2)=0 的根是 1 和 -2", ok: true, note: "每个因式为 0" },
    { text: "x²+1=0 有实数根", ok: false, et: "et_condition", note: "x²=-1 没有实数根" },
    { text: "x²-2x+1=0 的根是 1 和 -1", ok: false, et: "et_calc", note: "它是 (x-1)²，只有根 1" },
  ]}, [
    solve(K("kp-quadsolve"), 4, "用因式分解解 x²-x-6=0。", "x=3 或 x=-2", "(x-3)(x+2)=0。", ["分解", "令每个因式为 0", "写出两个根"]),
    solve(K("kp-quadsolve"), 5, "用公式法解 x²-4x+1=0。", "$2\\pm\\sqrt{3}$", "Δ=16-4=12，x=(4±√12)/2=2±√3。", ["算出 Δ=12", "代入公式", "化简成 2±√3"]),
  ]));

  add("kp-disc", nums(K("kp-disc"), [
    { stem: "x²-4x+4=0 的判别式 Δ 是", n: 0, d: 1, explain: "16-16=0，有两个相等实根。", wrongs: w3(W(16, 1, "et_careless", "只算了 b²"), W(4, 1, "et_reading", "写成了 b 的绝对值"), W(32, 1, "et_formula", "4ac 用错")) },
    { stem: "x²-3x+2=0 的判别式是", n: 1, d: 1, explain: "9-8=1>0，两个不相等实根。", wrongs: w3(W(9, 1, "et_method", "只算了 b²"), W(-1, 1, "et_sign", "8-9"), W(17, 1, "et_calc", "9+8")) },
    { stem: "x²+1=0 的判别式是", n: -4, d: 1, explain: "0-4=-4<0，没有实根。", wrongs: w3(W(4, 1, "et_sign", "漏了负号"), W(1, 1, "et_reading", "写成了常数"), W(0, 1, "et_concept", "不是 0")) },
    { stem: "x²-2x-3=0 的判别式是", n: 16, d: 1, explain: "4+12=16>0。", wrongs: w3(W(4, 1, "et_careless", "只算了 b²"), W(-8, 1, "et_sign", "4ac 的符号错了"), W(10, 1, "et_calc", "2+8")) },
    { stem: "2x²-3x+1=0 的判别式是", n: 1, d: 1, explain: "9-8=1。", wrongs: w3(W(9, 1, "et_method", "没有减 4ac"), W(17, 1, "et_calc", "9+8"), W(-1, 1, "et_sign", "减反了")) },
    { stem: "x²+2x+k=0 有两个相等实根时，k 等于", n: 1, d: 1, explain: "Δ=4-4k=0，k=1。", wrongs: w3(W(0, 1, "et_concept", "Δ=0 不是 k=0"), W(4, 1, "et_method", "没有除以 4"), W(-1, 1, "et_sign", "移项反了")) },
  ], { stem: "下列判断正确的有", explain: "Δ>0 两个不等实根，Δ=0 两个相等实根，Δ<0 无实根。", entries: [
    { text: "Δ=0 时有两个相等实根", ok: true, note: "判别式" },
    { text: "Δ<0 时没有实数根", ok: true, note: "判别式" },
    { text: "Δ>0 时没有实数根", ok: false, et: "et_concept", note: "大于 0 是两个不等实根" },
    { text: "Δ=b²-4ac", ok: true, note: "公式" },
  ]}, [
    solve(K("kp-disc"), 4, "不解方程，判断 x²-5x+6=0 的实根个数。", "两个不相等实根", "Δ=25-24=1>0。", ["算出 Δ=1", "与 0 比较", "两个不等实根"]),
    solve(K("kp-disc"), 5, "k 取何值时 x²-4x+k=0 没有实根？", "k>4", "Δ=16-4k<0，k>4。", ["写出 Δ", "列不等式", "k>4"]),
  ]));

  add("kp-vieta", nums(K("kp-vieta"), [
    { stem: "x²-5x+6=0 的两根之和是", n: 5, d: 1, explain: "对于 x²+bx+c=0，和是 -b。这里 -b=5。", wrongs: w3(W(-5, 1, "et_sign", "漏了相反数"), W(6, 1, "et_formula", "写成了积"), W(1, 1, "et_reading", "写成了 a")) },
    { stem: "x²-5x+6=0 的两根之积是", n: 6, d: 1, explain: "积是 c/a=6。", wrongs: w3(W(5, 1, "et_formula", "写成了和"), W(-6, 1, "et_sign", "多了负号"), W(30, 1, "et_calc", "5×6")) },
    { stem: "2x²-6x+4=0 的两根之和是", n: 3, d: 1, explain: "和是 -b/a=6/2=3。", wrongs: w3(W(6, 1, "et_method", "没有除以 a"), W(-3, 1, "et_sign", "符号反了"), W(2, 1, "et_reading", "写成了 a")) },
    { stem: "2x²-6x+4=0 的两根之积是", n: 2, d: 1, explain: "积是 c/a=4/2=2。", wrongs: w3(W(4, 1, "et_method", "没有除以 a"), W(6, 1, "et_reading", "写成了一次项系数的绝对值"), W(-2, 1, "et_sign", "多了负号")) },
    { stem: "两根是 2 和 3 的首项系数为 1 的方程，一次项系数是", n: -5, d: 1, explain: "和是 5，一次项系数是 -5。", wrongs: w3(W(5, 1, "et_sign", "忘了取相反数"), W(6, 1, "et_formula", "写成了积"), W(-6, 1, "et_calc", "积的相反数")) },
    { stem: "两根是 2 和 -1。和是", n: 1, d: 1, explain: "2+(-1)=1。", wrongs: w3(W(-1, 1, "et_reading", "只写了一个根"), W(2, 1, "et_reading", "只写了另一个根"), W(-2, 1, "et_formula", "写成了积")) },
  ], { stem: "对于 ax²+bx+c=0，正确的有", explain: "x1+x2=-b/a，x1x2=c/a。", entries: [
    { text: "两根之和是 -b/a", ok: true, note: "韦达" },
    { text: "两根之积是 c/a", ok: true, note: "韦达" },
    { text: "x²-5x+6=0 的两根之和是 -5", ok: false, et: "et_sign", note: "和是 5" },
    { text: "两根是 1 和 4 时，首项为 1 的方程可以是 x²-5x+4=0", ok: true, note: "和 5、积 4" },
  ]}, [
    solve(K("kp-vieta"), 4, "不解方程，求 x²-7x+10=0 的两根之和与积。", "和 7，积 10", "直接用韦达。", ["和是 7", "积是 10", "两个都写出"]),
    solve(K("kp-vieta"), 5, "两根是 3 和 -2，求首项系数为 1 的整式方程。", "x²-x-6=0", "和是 1，积是 -6。", ["和为 1", "积为 -6", "写成 x²-x-6=0"]),
  ]));

  add("kp-quadapp", nums(K("kp-quadapp"), [
    { stem: "长方形长比宽多 2，宽为 x，面积 15。则 x(x+2)=15 的正根是", n: 3, d: 1, explain: "x²+2x-15=0，(x+5)(x-3)=0，正根 3。", wrongs: w3(W(5, 1, "et_sign", "负根不能作边长"), W(15, 1, "et_reading", "写成了面积"), W(2, 1, "et_careless", "写成了差")) },
    { stem: "两数之和 8，之积 15。较大的数是", n: 5, d: 1, explain: "t²-8t+15=0，根 3 和 5。", wrongs: w3(W(3, 1, "et_reading", "写成了较小的数"), W(8, 1, "et_careless", "写成了和"), W(15, 1, "et_reading", "写成了积")) },
    { stem: "一个数的平方等于 49。这个正数是", n: 7, d: 1, explain: "x²=49，正数 7。", wrongs: w3(W(49, 1, "et_method", "没有开方"), W(-7, 1, "et_sign", "题目要正数"), W(14, 1, "et_calc", "除以 2 再加")) },
    { stem: "直角三角形一条直角边 6，斜边 10。另一条直角边是", n: 8, d: 1, explain: "x²+36=100，x=8。", wrongs: w3(W(4, 1, "et_calc", "10-6"), W(16, 1, "et_method", "没有开方"), W(64, 1, "et_reading", "写成了平方")) },
    { stem: "连续两个正整数的积是 12。较大的是", n: 4, d: 1, explain: "n(n+1)=12，n²+n-12=0，n=3，较大是 4。", wrongs: w3(W(3, 1, "et_reading", "写成了较小的"), W(12, 1, "et_careless", "写成了积"), W(6, 1, "et_calc", "12 的一半")) },
    { stem: "正方形边长增加 2 后面积增加 20。原边长是", n: 4, d: 1, explain: "(x+2)²-x²=20，4x+4=20，x=4。", wrongs: w3(W(5, 1, "et_calc", "方程解错"), W(2, 1, "et_reading", "写成了增加的长度"), W(20, 1, "et_careless", "写成了增加的面积")) },
  ], { stem: "列一元二次方程时正确的有", explain: "求出的根要符合实际意义，边长必须为正。", entries: [
    { text: "边长方程出现负根时应舍去", ok: true, note: "长度为正" },
    { text: "两个根都要保留，即使是负数长度", ok: false, et: "et_condition", note: "不符合实际的根要舍" },
    { text: "面积关系常常得到二次方程", ok: true, note: "长宽相乘" },
    { text: "检验时不必代回原题", ok: false, et: "et_method", note: "要检验是否符合题意" },
  ]}, [
    solve(K("kp-quadapp"), 4, "一个数与它的倒数之和是 2。求这个数。", "1", "x+1/x=2，x²-2x+1=0，(x-1)²=0，x=1。", ["去分母", "得 (x-1)²=0", "x=1"]),
    solve(K("kp-quadapp"), 5, "矩形一边是 x，邻边是 x+3，面积 40。求边长。", "5 和 8", "x(x+3)=40，x²+3x-40=0，(x+8)(x-5)=0，正根 5，邻边 8。", ["列出方程", "求出正根 5", "邻边 8"]),
  ]));

  add("kp-propseg", nums(K("kp-propseg"), [
    { stem: "2/3=x/12。x 等于", n: 8, d: 1, explain: "3x=24，x=8。", wrongs: w3(W(18, 1, "et_formula", "12×3/2 算反了"), W(6, 1, "et_calc", "12 的一半"), W(12, 1, "et_reading", "写成了分母")) },
    { stem: "4/x=2/5。x 等于", n: 10, d: 1, explain: "2x=20，x=10。", wrongs: w3(W(8, 1, "et_calc", "4×2"), W(5, 1, "et_reading", "写成了 5"), W(20, 1, "et_method", "没有除以 2")) },
    { stem: "线段 a,b,c,d 成比例 a/b=c/d。a=2，b=3，c=6。d 等于", n: 9, d: 1, explain: "2/3=6/d，d=9。", wrongs: w3(W(4, 1, "et_calc", "6-2"), W(12, 1, "et_formula", "6×2"), W(3, 1, "et_reading", "写成了 b")) },
    { stem: "1.5/3=x/8。x 等于", n: 4, d: 1, explain: "1.5/3=1/2，x=4。", wrongs: w3(W(8, 1, "et_reading", "写成了 8"), W(16, 1, "et_formula", "比例乘反了"), W(2, 1, "et_careless", "只写了比值的分母")) },
    { stem: "平行线分线段成比例。若 AB/BC=2/3，AB=4。BC 等于", n: 6, d: 1, explain: "4/BC=2/3，BC=6。", wrongs: w3(W(8, 1, "et_calc", "4×2"), W(3, 1, "et_reading", "写成了比的后项"), W(12, 1, "et_formula", "4×3")) },
    { stem: "黄金分割的近似值常取 0.618。若全长 10，较长部分约是 6.18。本题用整数比 5:8 近似，全长 13 时较长部分是", n: 8, d: 1, explain: "5+8=13，较长部分按 8。", wrongs: w3(W(5, 1, "et_reading", "写成了较短部分"), W(13, 1, "et_careless", "写成了全长"), W(6, 1, "et_calc", "13 的一半取整")) },
  ], { stem: "下列比例正确的有", explain: "外项积等于内项积。", entries: [
    { text: "2:3=4:6", ok: true, note: "2×6=3×4" },
    { text: "2:3=3:2", ok: false, et: "et_concept", note: "前后项对调后比值变成倒数" },
    { text: "若 a/b=c/d，则 ad=bc", ok: true, note: "交叉相乘" },
    { text: "比例的后项可以是 0", ok: false, et: "et_condition", note: "除数不能为 0" },
  ]}, [
    solve(K("kp-propseg"), 4, "已知 3/5=(x-1)/10。求 x。", "7", "5(x-1)=30，x-1=6，x=7。", ["交叉相乘", "x-1=6", "x=7"]),
    solve(K("kp-propseg"), 5, "平行于三角形一边的直线截其他两边，所得对应线段成比例。若截得的两段是 2 和 3，另一边被分成的对应段中较短段是 4。较长段是多少？", "6", "2/3=4/x，x=6。", ["写出比例 2/3=4/x", "求出 x=6", "答出较长段"]),
  ]));

  add("kp-simfig", finish(K("kp-simfig"), [
    single(K("kp-simfig"), 1, "相似图形的对应角", "相等", [
      { text: "互补", errorType: "et_formula", note: "相似要求对应角相等" },
      { text: "可以随意", errorType: "et_concept", note: "形状相同" },
      { text: "都是 60°", errorType: "et_condition", note: "角度由图形决定" },
    ], "形状相同：对应角相等，对应边成比例。"),
    numericBlank(K("kp-simfig"), 1, "两个相似图形的相似比是 2。对应边 3 和", 6, 1, "3×2=6。", [W(1, 1, "et_formula", "用除法除反了"), W(5, 1, "et_calc", "3+2"), W(9, 1, "et_careless", "3 的平方")]),
    numericSingle(K("kp-simfig"), 2, "相似比是 1:3。较短对应边是 4，较长的是", 12, 1, "4×3=12。", [W(4, 1, "et_reading", "写成了已知边"), W(7, 1, "et_calc", "4+3"), W(3, 1, "et_careless", "写成了比的后项")]),
    single(K("kp-simfig"), 2, "全等是相似比为", "1 的相似", [
      { text: "0 的相似", errorType: "et_concept", note: "相似比不能是 0" },
      { text: "任意相似比的相似", errorType: "et_condition", note: "全等要求大小也相同" },
      { text: "不是相似", errorType: "et_concept", note: "全等是特殊的相似" },
    ], "相似比为 1 时对应边相等。"),
    numericSingle(K("kp-simfig"), 3, "相似比 2:3。周长比是 2:3。若较小周长是 10，较大周长是", 15, 1, "周长比等于相似比，10×3/2=15。", [W(20, 1, "et_formula", "当成了面积比"), W(13, 1, "et_calc", "10+3"), W(10, 1, "et_reading", "写成了较小周长")]),
    multi(K("kp-simfig"), 3, "下列说法正确的有", [
      { text: "相似图形对应角相等", ok: true, note: "定义" },
      { text: "相似图形对应边成比例", ok: true, note: "定义" },
      { text: "面积比等于相似比", ok: false, et: "et_formula", note: "面积比是相似比的平方" },
      { text: "全等图形一定相似", ok: true, note: "相似比为 1" },
    ], "周长比等于相似比，面积比是平方。"),
    solve(K("kp-simfig"), 4, "两个相似多边形相似比 2:5，较小周长 8。求较大周长。", "20", "8×5/2=20。", ["周长比等于相似比", "乘 5/2", "得 20"]),
    numericBlank(K("kp-simfig"), 4, "相似比 1:2。面积比是 1 比", 4, 1, "面积比是平方，1:4。", [W(2, 1, "et_formula", "没有平方"), W(8, 1, "et_calc", "立方了"), W(1, 1, "et_careless", "写成了 1:1")]),
    solve(K("kp-simfig"), 5, "相似比 3:4。较小面积 18。求较大面积。", "32", "面积比 9:16。18×16/9=32。", ["面积比 9:16", "18×16/9", "得 32"]),
  ]));

  add("kp-sim", finish(K("kp-sim"), [
    single(K("kp-sim"), 1, "两角分别相等的两个三角形", "相似", [
      { text: "一定全等", errorType: "et_concept", note: "还缺边，只能相似" },
      { text: "不能判定", errorType: "et_method", note: "这是相似判定" },
      { text: "一定是直角三角形", errorType: "et_condition", note: "角没有这个限制" },
    ], "两角相等则第三角也相等。"),
    numericBlank(K("kp-sim"), 1, "相似三角形一组对应角是 50°。另一组对应角也是", 50, 1, "对应角相等。", [W(130, 1, "et_formula", "求成了补角"), W(40, 1, "et_calc", "用 90 去减"), W(100, 1, "et_careless", "加倍")]),
    numericSingle(K("kp-sim"), 2, "一个三角形两角 40° 和 60°。与它相似的三角形对应第三角是", 80, 1, "180-40-60=80。", [W(100, 1, "et_calc", "只减了一个角"), W(40, 1, "et_reading", "写成了已知角"), W(90, 1, "et_careless", "当成直角")]),
    single(K("kp-sim"), 2, "三边成比例可以判定三角形", "相似", [
      { text: "全等，不需要边相等", errorType: "et_concept", note: "成比例不等于相等" },
      { text: "平行", errorType: "et_reading", note: "三角形不是直线" },
      { text: "不能判定", errorType: "et_method", note: "三边成比例是判定" },
    ], "三边成比例则相似。"),
    numericSingle(K("kp-sim"), 3, "两边成比例且夹角相等。夹角是 70°。另一个三角形的对应夹角是", 70, 1, "对应角相等。", [W(110, 1, "et_formula", "求成了补角"), W(35, 1, "et_calc", "取了一半"), W(20, 1, "et_careless", "用 90 去减")]),
    multi(K("kp-sim"), 3, "下列可以判定三角形相似的有", [
      { text: "两角分别相等", ok: true, note: "AA" },
      { text: "三边成比例", ok: true, note: "SSS 相似" },
      { text: "两边成比例且夹角相等", ok: true, note: "SAS 相似" },
      { text: "只有一组角相等", ok: false, et: "et_condition", note: "一个角不够" },
    ], "平行于三角形一边的直线截得的三角形与原三角形相似。"),
    solve(K("kp-sim"), 4, "△ABC 中 DE∥BC，D、E 在 AB、AC 上。为什么 △ADE∽△ABC？", "对应角相等", "公共角 ∠A，同位角 ∠ADE=∠B。两角相等。", ["公共角", "平行得到相等角", "两角相等所以相似"]),
    exactBlank(K("kp-sim"), 4, "相似的符号是 ∼ 还是 ≅？填“相似”对应的符号名称：相似。", ["相似"], "∼ 表示相似，≅ 表示全等。", [{ answer: "全等", et: "et_concept", note: "全等还要求边相等" }]),
    solve(K("kp-sim"), 5, "两边 3、6 夹角 40°，另一三角形两边 5、10 夹角 40°。是否相似？相似比是多少？", "相似，相似比 3:5", "3/5=6/10，且夹角相等。", ["比都是 3:5", "夹角相等", "判定相似"]),
  ]));

  add("kp-simprop", nums(K("kp-simprop"), [
    { stem: "相似比 2:3，一组对应边较小的是 4。较大的是", n: 6, d: 1, explain: "4×3/2=6。", wrongs: w3(W(8, 1, "et_formula", "乘了 2"), W(5, 1, "et_calc", "4+1"), W(12, 1, "et_careless", "4×3")) },
    { stem: "三角形一边长 10。它的中位线长", n: 5, d: 1, explain: "中位线等于第三边的一半。", wrongs: w3(W(10, 1, "et_formula", "写成了第三边"), W(20, 1, "et_calc", "加倍了"), W(0, 1, "et_concept", "不是 0")) },
    { stem: "中位线长 4。第三边长", n: 8, d: 1, explain: "第三边是中位线的 2 倍。", wrongs: w3(W(4, 1, "et_reading", "写成了中位线"), W(2, 1, "et_formula", "除以 2"), W(16, 1, "et_calc", "平方了")) },
    { stem: "相似三角形面积比 1:4。相似比的前项是 1，后项是", n: 2, d: 1, explain: "面积比是相似比的平方，相似比 1:2。", wrongs: w3(W(4, 1, "et_formula", "没有开方"), W(16, 1, "et_calc", "又平方了"), W(1, 1, "et_careless", "写成了 1:1")) },
    { stem: "相似比 3:5，较小面积 18。较大面积是", n: 50, d: 1, explain: "面积比 9:25。18×25/9=50。", wrongs: w3(W(30, 1, "et_formula", "用了相似比而不是平方"), W(9, 1, "et_reading", "写成了 9"), W(25, 1, "et_reading", "写成了 25")) },
    { stem: "中位线与第三边的位置关系用 1 表示平行、0 表示垂直。应填", n: 1, d: 1, explain: "中位线平行于第三边。", wrongs: w3(W(0, 1, "et_concept", "不是垂直"), W(2, 1, "et_careless", "不是这个编码"), W(90, 1, "et_reading", "写成了角度")) },
  ], { stem: "下列说法正确的有", explain: "相似三角形对应边成比例，对应角相等。中位线平行于第三边且等于一半。", entries: [
    { text: "中位线等于第三边的一半", ok: true, note: "中位线定理" },
    { text: "中位线平行于第三边", ok: true, note: "中位线定理" },
    { text: "面积比等于相似比", ok: false, et: "et_formula", note: "面积比是平方" },
    { text: "对应角相等", ok: true, note: "相似的性质" },
  ]}, [
    solve(K("kp-simprop"), 4, "△ABC∽△DEF，相似比 2:3，AB=6。求 DE。", "9", "6×3/2=9。", ["相似比 2:3", "乘 3/2", "DE=9"]),
    solve(K("kp-simprop"), 5, "三角形边长 8。中点连线形成的中位线有多长？它与第三边什么关系？", "长 4，并且平行于第三边", "中位线定理。", ["长度是一半", "写出 4", "说明平行"]),
  ]));

  add("kp-hom", nums(K("kp-hom"), [
    { stem: "以原点为位似中心，位似比 2。点 (1,3) 的对应点横坐标是", n: 2, d: 1, explain: "坐标乘 2。", wrongs: w3(W(1, 1, "et_careless", "没有乘"), W(3, 1, "et_reading", "写成了纵坐标"), W(4, 1, "et_calc", "1+3")) },
    { stem: "上题对应点的纵坐标是", n: 6, d: 1, explain: "3×2=6。", wrongs: w3(W(3, 1, "et_careless", "没有乘"), W(2, 1, "et_reading", "写成了横坐标"), W(5, 1, "et_calc", "相加")) },
    { stem: "位似比 -1，相当于关于中心旋转", n: 180, d: 1, explain: "位似比 -1 是中心对称，旋转 180°。", wrongs: w3(W(90, 1, "et_concept", "不是 90°"), W(0, 1, "et_reading", "不是不动"), W(360, 1, "et_careless", "那是转一整周")) },
    { stem: "位似比 3，对应线段的比是 3。原线段长 4，对应线段长", n: 12, d: 1, explain: "4×3=12。", wrongs: w3(W(7, 1, "et_calc", "4+3"), W(4, 1, "et_careless", "没有乘"), W(9, 1, "et_formula", "把 3 平方了再加")) },
    { stem: "位似比 k=1/2。原面积 20，对应面积是", n: 5, d: 1, explain: "面积比是 (1/2)²=1/4，20/4=5。", wrongs: w3(W(10, 1, "et_formula", "只用了位似比，没有平方"), W(40, 1, "et_sign", "乘了 2 而不是除"), W(20, 1, "et_careless", "面积不变")) },
    { stem: "点 (4,-2) 以原点为中心、位似比 -2 后，横坐标是", n: -8, d: 1, explain: "4×(-2)=-8。", wrongs: w3(W(8, 1, "et_sign", "漏了负号"), W(-2, 1, "et_reading", "写成了位似比"), W(4, 1, "et_careless", "没有乘")) },
  ], { stem: "下列说法正确的有", explain: "位似是对应点连线交于一点的相似。", entries: [
    { text: "位似图形一定相似", ok: true, note: "位似是特殊相似" },
    { text: "位似比可以是负数", ok: true, note: "负号表示在中心异侧" },
    { text: "所有相似图形都是位似", ok: false, et: "et_concept", note: "对应点连线不一定共点" },
    { text: "位似中心在对应点连线上", ok: true, note: "定义" },
  ]}, [
    solve(K("kp-hom"), 4, "以原点为位似中心，位似比 3，求 (1,-2) 的对应点。", "(3,-6)", "两个坐标都乘 3。", ["横坐标 3", "纵坐标 -6", "写成坐标"]),
    solve(K("kp-hom"), 5, "位似比 -2。点 A(2,1) 的对应点是什么？它和 A 在中心的同侧还是异侧？", "(-4,-2)，异侧", "坐标乘 -2，负号表示异侧。", ["乘 -2", "写出坐标", "说明异侧"]),
  ]));

  add("kp-coordfig", nums(K("kp-coordfig"), [
    { stem: "点 (2,3) 向右平移 1、向上平移 2 后，横坐标是", n: 3, d: 1, explain: "2+1=3。", wrongs: w3(W(2, 1, "et_careless", "没有加"), W(5, 1, "et_reading", "写成了纵坐标的变化"), W(4, 1, "et_calc", "2+2")) },
    { stem: "点 (2,3) 关于 x 轴对称的点的纵坐标是", n: -3, d: 1, explain: "关于 x 轴对称，纵坐标变号。", wrongs: w3(W(3, 1, "et_sign", "没有变号"), W(2, 1, "et_reading", "写成了横坐标"), W(-2, 1, "et_concept", "变的是纵坐标")) },
    { stem: "点 (2,3) 关于 y 轴对称的点的横坐标是", n: -2, d: 1, explain: "关于 y 轴对称，横坐标变号。", wrongs: w3(W(2, 1, "et_sign", "没有变号"), W(-3, 1, "et_reading", "写成了纵坐标"), W(3, 1, "et_careless", "纵坐标没有变号的必要")) },
    { stem: "点 (1,4) 关于原点对称的点的横坐标是", n: -1, d: 1, explain: "两个坐标都变号。", wrongs: w3(W(1, 1, "et_sign", "没有变号"), W(-4, 1, "et_reading", "写成了纵坐标"), W(4, 1, "et_careless", "抄了另一个坐标")) },
    { stem: "点 (3,1) 向上平移 5 后，纵坐标是", n: 6, d: 1, explain: "1+5=6，横坐标不变。", wrongs: w3(W(8, 1, "et_reading", "把横坐标也加了"), W(5, 1, "et_careless", "写成了平移距离"), W(1, 1, "et_method", "没有加")) },
    { stem: "把点 (x,y) 关于 x 轴对称后再关于 y 轴对称，相当于关于原点对称。新横坐标与原横坐标的比，当 x≠0 时是", n: -1, d: 1, explain: "两次变号后横坐标是 -x，比是 -1。", wrongs: w3(W(1, 1, "et_sign", "漏了一次变号"), W(0, 1, "et_concept", "不是变成 0"), W(2, 1, "et_calc", "与变换次数混淆")) },
  ], { stem: "下列坐标变化正确的有", explain: "平移改加减，轴对称改相应坐标的符号。", entries: [
    { text: "关于 x 轴对称：(x,y)→(x,-y)", ok: true, note: "纵坐标变号" },
    { text: "关于 y 轴对称：(x,y)→(-x,y)", ok: true, note: "横坐标变号" },
    { text: "向右平移 a：(x,y)→(x-a,y)", ok: false, et: "et_sign", note: "向右是加 a" },
    { text: "关于原点对称：(x,y)→(-x,-y)", ok: true, note: "两个坐标都变号" },
  ]}, [
    solve(K("kp-coordfig"), 4, "点 A(3,-2) 先关于 x 轴对称，再向右平移 2。求最后坐标。", "(5,2)", "关于 x 轴得 (3,2)，再向右得 (5,2)。", ["关于 x 轴得 (3,2)", "横坐标加 2", "写成 (5,2)"]),
    solve(K("kp-coordfig"), 5, "点 (1,2) 关于原点的对称点是什么？它到原点的距离与原点点的距离是否相等？", "对称点 (-1,-2)，距离相等", "两个坐标变号，距离仍是 √5。", ["写出 (-1,-2)", "距离都是 √5", "说明相等"]),
  ]));

  add("kp-rtprop", nums(K("kp-rtprop"), [
    { stem: "直角三角形一个锐角 28°。另一个锐角是", n: 62, d: 1, explain: "两锐角互余，90-28=62。", wrongs: w3(W(152, 1, "et_formula", "求成了补角"), W(28, 1, "et_reading", "写成了已知角"), W(90, 1, "et_careless", "没有减")) },
    { stem: "斜边 10。斜边上的中线长", n: 5, d: 1, explain: "斜边上的中线等于斜边的一半。", wrongs: w3(W(10, 1, "et_formula", "写成了斜边"), W(20, 1, "et_calc", "加倍了"), W(0, 1, "et_concept", "不是 0")) },
    { stem: "斜边上的中线长 6。斜边长", n: 12, d: 1, explain: "斜边是中线的 2 倍。", wrongs: w3(W(6, 1, "et_reading", "写成了中线"), W(3, 1, "et_formula", "又除了一次"), W(36, 1, "et_calc", "平方了")) },
    { stem: "直角边 5 和 12，斜边是", n: 13, d: 1, explain: "5-12-13。", wrongs: w3(W(17, 1, "et_formula", "两边相加"), W(7, 1, "et_calc", "12-5"), W(60, 1, "et_calc", "两边相乘")) },
    { stem: "30° 所对直角边是斜边的一半。斜边 8 时，30° 对边是", n: 4, d: 1, explain: "8/2=4。", wrongs: w3(W(8, 1, "et_reading", "写成了斜边"), W(16, 1, "et_formula", "加倍了"), W(2, 1, "et_careless", "除错了")) },
    { stem: "直角三角形两锐角的和是", n: 90, d: 1, explain: "互余。", wrongs: w3(W(180, 1, "et_formula", "写成了三个内角的和"), W(45, 1, "et_calc", "取了一半"), W(60, 1, "et_careless", "当成了特殊角")) },
  ], { stem: "下列说法正确的有", explain: "直角三角形两锐角互余，斜边上的中线等于斜边的一半。", entries: [
    { text: "两锐角互余", ok: true, note: "性质" },
    { text: "斜边上的中线等于斜边的一半", ok: true, note: "性质" },
    { text: "30° 所对直角边等于斜边", ok: false, et: "et_formula", note: "等于斜边的一半" },
    { text: "直角三角形只有一个直角", ok: true, note: "否则内角和超过 180°" },
  ]}, [
    solve(K("kp-rtprop"), 4, "直角三角形斜边 10，一个锐角 30°。求 30° 所对的直角边和斜边上的中线。", "直角边 5，中线 5", "30° 对边是斜边一半，中线也是斜边一半。", ["对边 5", "中线 5", "两个都写出"]),
    solve(K("kp-rtprop"), 5, "Rt△ABC 中 ∠C=90°，∠A=35°。求 ∠B，并求斜边 AB=12 时斜边上的中线。", "∠B=55°，中线 6", "两锐角互余。中线是斜边一半。", ["∠B=55°", "中线 6", "两个结果都写出"]),
  ]));

  add("kp-trig", nums(K("kp-trig"), [
    { stem: "直角边对 3、邻 4、斜边 5。这个锐角的正弦是 3/5。分子是", n: 3, d: 1, explain: "sin=对边/斜边=3/5。", wrongs: w3(W(4, 1, "et_formula", "写成了邻边，那是余弦"), W(5, 1, "et_reading", "写成了斜边"), W(1, 1, "et_careless", "约分过度")) },
    { stem: "同一三角形里，这个角的余弦的分子是", n: 4, d: 1, explain: "cos=邻边/斜边=4/5。", wrongs: w3(W(3, 1, "et_formula", "写成了对边"), W(5, 1, "et_reading", "写成了斜边"), W(12, 1, "et_calc", "3×4")) },
    { stem: "这个角的正切等于 3/4。若写成最简分数，分母是", n: 4, d: 1, explain: "tan=对边/邻边=3/4。", wrongs: w3(W(5, 1, "et_formula", "用了斜边"), W(3, 1, "et_reading", "写成了分子"), W(1, 1, "et_careless", "约分过度")) },
    { stem: "直角边 5、12，斜边 13。较小锐角的正弦若对着 5，则正弦等于 5/13。分母是", n: 13, d: 1, explain: "对边/斜边。", wrongs: w3(W(12, 1, "et_formula", "写成了邻边"), W(5, 1, "et_reading", "写成了对边"), W(17, 1, "et_calc", "5+12")) },
    { stem: "若 sinA=3/5，斜边 10。对边是", n: 6, d: 1, explain: "对边=10×3/5=6。", wrongs: w3(W(8, 1, "et_formula", "求成了邻边"), W(3, 1, "et_reading", "写成了分子"), W(15, 1, "et_calc", "10×3/2")) },
    { stem: "上题的邻边是", n: 8, d: 1, explain: "√(10²-6²)=8。", wrongs: w3(W(6, 1, "et_reading", "写成了对边"), W(4, 1, "et_calc", "10-6"), W(16, 1, "et_method", "没有开方")) },
  ], { stem: "在直角三角形中，正确的有", explain: "sin 对/斜，cos 邻/斜，tan 对/邻。", entries: [
    { text: "sinA=对边/斜边", ok: true, note: "定义" },
    { text: "cosA=邻边/斜边", ok: true, note: "定义" },
    { text: "tanA=斜边/对边", ok: false, et: "et_formula", note: "正切是对边/邻边" },
    { text: "sinA 的值在 0 和 1 之间（锐角）", ok: true, note: "对边小于斜边" },
  ]}, [
    solve(K("kp-trig"), 4, "直角边 8 和 15，斜边 17。求较小锐角的正弦和余弦。较小锐角对着 8。", "sin=8/17，cos=15/17", "对边 8，邻边 15，斜边 17。", ["正弦 8/17", "余弦 15/17", "两个都写出"]),
    solve(K("kp-trig"), 5, "sinA=5/13，A 为锐角，斜边 13。求对边、邻边和 tanA。", "对边 5，邻边 12，tanA=5/12", "邻边 √(169-25)=12。", ["对边 5", "邻边 12", "正切 5/12"]),
  ]));

  add("kp-trigsp", finish(K("kp-trigsp"), [
    numericBlank(K("kp-trigsp"), 1, "sin30° 等于 1/2。分子是", 1, 1, "sin30°=1/2。", [W(2, 1, "et_reading", "写成了分母"), W(30, 1, "et_careless", "写成了角度"), W(0, 1, "et_concept", "不是 0")]),
    numericSingle(K("kp-trigsp"), 1, "cos60° 等于 1/2。分母是", 2, 1, "cos60°=1/2。", [W(1, 1, "et_reading", "写成了分子"), W(60, 1, "et_careless", "写成了角度"), W(3, 1, "et_formula", "与 √3 混淆")]),
    numericBlank(K("kp-trigsp"), 2, "tan45° 等于", 1, 1, "对边等于邻边。", [W(45, 1, "et_reading", "写成了角度"), W(0, 1, "et_concept", "不是 0"), W(2, 1, "et_calc", "与 30° 的分母混淆")]),
    single(K("kp-trigsp"), 2, "sin60° 等于", "$\\dfrac{\\sqrt{3}}{2}$", [
      { text: "$\\dfrac{1}{2}$", errorType: "et_formula", note: "那是 sin30° 或 cos60°" },
      { text: "$\\sqrt{3}$", errorType: "et_careless", note: "漏了分母 2" },
      { text: "$\\dfrac{\\sqrt{2}}{2}$", errorType: "et_formula", note: "那是 45°" },
    ], "30°、45°、60° 的值要分开记。"),
    single(K("kp-trigsp"), 3, "tan30° 等于", "$\\dfrac{\\sqrt{3}}{3}$", [
      { text: "$\\sqrt{3}$", errorType: "et_formula", note: "那是 tan60°" },
      { text: "$\\dfrac{1}{2}$", errorType: "et_concept", note: "那是正弦或余弦" },
      { text: "$1$", errorType: "et_careless", note: "那是 tan45°" },
    ], "tan30°=1/√3=√3/3。"),
    multi(K("kp-trigsp"), 3, "下列正确的有", [
      { text: "sin30°=1/2", ok: true, note: "特殊角" },
      { text: "cos30°=1/2", ok: false, et: "et_formula", note: "cos30°=√3/2" },
      { text: "tan45°=1", ok: true, note: "特殊角" },
      { text: "sin45°=cos45°", ok: true, note: "都是 √2/2" },
    ], "同角的正弦和余弦在 30° 与 60° 要对调。"),
    solve(K("kp-trigsp"), 4, "写出 sin30°、cos30°、tan30°。", "1/2，√3/2，√3/3", "特殊角表。", ["正弦 1/2", "余弦 √3/2", "正切 √3/3"]),
    numericBlank(K("kp-trigsp"), 4, "sin²30°+cos²30° 等于", 1, 1, "同角平方和为 1。1/4+3/4=1。", [W(0, 1, "et_calc", "相减了"), W(2, 1, "et_formula", "相加没有平方"), W(30, 1, "et_reading", "写成了角度")]),
    solve(K("kp-trigsp"), 5, "比较 sin30° 与 sin45° 的大小，并写出两者的值。", "sin30°=1/2 < √2/2=sin45°", "1/2=0.5，√2/2≈0.707。锐角正弦随角度增大。", ["写出 1/2", "写出 √2/2", "比较大小"]),
  ]));

  add("kp-rtsolve", nums(K("kp-rtsolve"), [
    { stem: "斜边 10，一个锐角 30°。30° 的对边是", n: 5, d: 1, explain: "对边=斜边×sin30°=10×1/2=5。", wrongs: w3(W(10, 1, "et_formula", "写成了斜边"), W(20, 1, "et_calc", "加倍了"), W(30, 1, "et_reading", "写成了角度")) },
    { stem: "上题另一个锐角是", n: 60, d: 1, explain: "两锐角互余，90-30=60。", wrongs: w3(W(30, 1, "et_reading", "写成了已知角"), W(90, 1, "et_careless", "没有相减"), W(150, 1, "et_formula", "求成了补角")) },
    { stem: "直角边 5 和 12。斜边是", n: 13, d: 1, explain: "勾股定理，√(25+144)=13。", wrongs: w3(W(17, 1, "et_formula", "两边相加"), W(7, 1, "et_calc", "12-5"), W(60, 1, "et_calc", "两边相乘")) },
    { stem: "等腰直角三角形一个锐角是", n: 45, d: 1, explain: "两锐角相等且互余，各 45°。", wrongs: w3(W(90, 1, "et_reading", "写成了直角"), W(30, 1, "et_formula", "写成了另一个特殊角"), W(60, 1, "et_careless", "和 30° 配成一对")) },
    { stem: "直角边 9 和 12。斜边是", n: 15, d: 1, explain: "9-12-15 是 3-4-5 的 3 倍。", wrongs: w3(W(21, 1, "et_formula", "两边相加"), W(3, 1, "et_calc", "12-9"), W(108, 1, "et_calc", "两边相乘")) },
    { stem: "斜边 25，一条直角边 7。另一条直角边是", n: 24, d: 1, explain: "√(625-49)=√576=24。", wrongs: w3(W(18, 1, "et_calc", "25-7"), W(32, 1, "et_formula", "没有开方"), W(576, 1, "et_method", "写成了平方差")) },
  ], { stem: "解直角三角形时正确的有", explain: "先选对边、邻边、斜边，再用正弦、余弦或正切。", entries: [
    { text: "已知斜边和一锐角，对边=斜边×正弦", ok: true, note: "正弦定义" },
    { text: "已知两直角边，可以用勾股定理求斜边", ok: true, note: "勾股定理" },
    { text: "求出负的边长也要保留", ok: false, et: "et_condition", note: "边长取正" },
    { text: "30° 的对边等于斜边的一半", ok: true, note: "特殊角" },
  ]}, [
    solve(K("kp-rtsolve"), 4, "直角三角形斜边 6，一个锐角 30°。求 30° 的对边和另一个锐角。", "对边 3，另一锐角 60°", "对边=6×1/2=3。另一锐角 60°。", ["对边 3", "另一锐角 60°", "两个都写出"]),
    solve(K("kp-rtsolve"), 5, "直角边 8 和 15。求斜边，以及较小锐角的正弦。较小锐角对着 8。", "斜边 17，正弦 8/17", "√(64+225)=17。正弦=对边/斜边。", ["斜边 17", "正弦 8/17", "两个都写出"]),
  ]));

  add("kp-rand", nums(K("kp-rand"), [
    { stem: "必然事件的概率是", n: 1, d: 1, explain: "一定会发生，概率是 1。", wrongs: w3(W(0, 1, "et_concept", "0 是不可能事件"), W(1, 2, "et_formula", "写成了一半"), W(2, 1, "et_calc", "概率不能大于 1")) },
    { stem: "不可能事件的概率是", n: 0, d: 1, explain: "一定不会发生，概率是 0。", wrongs: w3(W(1, 1, "et_concept", "1 是必然事件"), W(1, 2, "et_formula", "写成了一半"), W(-1, 1, "et_sign", "概率不能为负")) },
    { stem: "掷一枚均匀骰子，所有可能结果有几个？", n: 6, d: 1, explain: "1 到 6 共 6 种。", wrongs: w3(W(2, 1, "et_concept", "那是硬币"), W(1, 1, "et_careless", "只写了一种"), W(12, 1, "et_calc", "点数加起来了")) },
    { stem: "随机事件的概率 p 满足 0≤p≤1。其中上限是", n: 1, d: 1, explain: "概率最大是 1。", wrongs: w3(W(0, 1, "et_reading", "写成了下限"), W(100, 1, "et_careless", "把百分数写成了整数 100"), W(2, 1, "et_calc", "超出了范围")) },
    { stem: "袋中有 3 红 2 蓝，摸出的颜色不能事先确定。这种事件用 1 表示随机、0 表示必然。应填", n: 1, d: 1, explain: "可能摸到红，也可能摸到蓝，是随机事件。", wrongs: w3(W(0, 1, "et_concept", "不是必然发生某一种颜色"), W(2, 1, "et_reading", "写成了蓝球个数"), W(5, 1, "et_calc", "写成了球的总数")) },
    { stem: "明天一定日出。这件事的概率是", n: 1, d: 1, explain: "在本题设定下这是必然事件。", wrongs: w3(W(0, 1, "et_concept", "不是不可能"), W(1, 2, "et_formula", "不是各半"), W(365, 1, "et_reading", "写成了一年的天数")) },
  ], { stem: "下列判断正确的有", explain: "必然概率 1，不可能概率 0，其余是随机事件。", entries: [
    { text: "掷骰子点数为 7 是不可能事件", ok: true, note: "骰子只有 1 到 6" },
    { text: "掷骰子点数不超过 6 是必然事件", ok: true, note: "每种结果都不超过 6" },
    { text: "概率可以是 1.2", ok: false, et: "et_condition", note: "概率不超过 1" },
    { text: "随机事件既可能发生也可能不发生", ok: true, note: "定义" },
  ]}, [
    solve(K("kp-rand"), 4, "从只装白球的袋子里摸一个球。摸到白球、摸到黑球各是什么事件？概率各是多少？", "摸到白球是必然事件，概率 1；摸到黑球是不可能事件，概率 0", "袋子里没有黑球。", ["白球概率 1", "黑球概率 0", "说出事件类型"]),
    solve(K("kp-rand"), 5, "说明“明天下雨”为什么一般是随机事件，并写出它的概率应落在什么范围。", "可能下也可能不下，概率在 0 和 1 之间", "不能事先确定。", ["不能确定是否发生", "所以是随机事件", "概率在 0 与 1 之间"]),
  ]));

  add("kp-prob", nums(K("kp-prob"), [
    { stem: "做 20 次试验，事件发生 8 次。频率是 2/5。分子是", n: 2, d: 1, explain: "8/20=2/5。", wrongs: w3(W(8, 1, "et_method", "没有约分"), W(5, 1, "et_reading", "写成了分母"), W(20, 1, "et_reading", "写成了试验次数")) },
    { stem: "频率是 2/5，试验 20 次。事件发生了几次？", n: 8, d: 1, explain: "20×2/5=8。", wrongs: w3(W(2, 1, "et_reading", "写成了分子"), W(10, 1, "et_calc", "取了一半"), W(40, 1, "et_formula", "20×2")) },
    { stem: "做 40 次，发生 10 次。频率约成最简分数后分母是", n: 4, d: 1, explain: "10/40=1/4，分母是 4。", wrongs: w3(W(40, 1, "et_method", "没有约分"), W(10, 1, "et_reading", "写成了发生次数"), W(1, 1, "et_reading", "写成了分子")) },
    { stem: "100 次试验中发生 25 次。频率是 1/4。若用百分数，是", n: 25, d: 1, explain: "25/100=25%。这里填 25。", wrongs: w3(W(100, 1, "et_reading", "写成了试验次数"), W(4, 1, "et_formula", "写成了最简分母"), W(75, 1, "et_calc", "写成了没发生的百分比")) },
    { stem: "频率 3/10，试验 50 次。发生次数是", n: 15, d: 1, explain: "50×3/10=15。", wrongs: w3(W(3, 1, "et_reading", "写成了分子"), W(30, 1, "et_formula", "50×3/5"), W(150, 1, "et_calc", "50×3")) },
    { stem: "同样条件下试验次数增多，频率会稳定在概率附近。用 1 表示这个判断正确。应填", n: 1, d: 1, explain: "频率的稳定性是用频率估计概率的依据。", wrongs: w3(W(0, 1, "et_concept", "次数增多后频率不是越来越随意"), W(2, 1, "et_careless", "不是这个编码"), W(10, 1, "et_reading", "写成了某个次数")) },
  ], { stem: "关于频率，正确的有", explain: "频率=发生次数/试验次数，大量重复时稳定于概率。", entries: [
    { text: "频率=发生次数÷试验次数", ok: true, note: "定义" },
    { text: "试验次数很少时，频率就一定等于概率", ok: false, et: "et_concept", note: "要用大量重复试验" },
    { text: "频率在 0 和 1 之间", ok: true, note: "次数不会超过试验次数" },
    { text: "可以用频率估计概率", ok: true, note: "频率的稳定性" },
  ]}, [
    solve(K("kp-prob"), 4, "抛一枚图钉 80 次，针尖朝上 20 次。求频率，并说明它能不能当作朝上的概率的估计。", "频率 1/4，可以当作估计", "20/80=1/4。次数已经比较多，可以估计。", ["20/80", "化成 1/4", "说明可以估计"]),
    solve(K("kp-prob"), 5, "甲做 20 次发生 9 次，乙做 200 次发生 82 次。谁的频率更适合估计概率？两个频率各是多少？", "乙更适合。甲 9/20，乙 41/100", "试验次数多的更稳定。", ["甲 9/20", "乙 82/200=41/100", "选乙"]),
  ]));

  add("kp-classic", nums(K("kp-classic"), [
    { stem: "掷一枚均匀骰子，点数为偶数的概率是 1/2。分子是", n: 1, d: 1, explain: "2、4、6 共 3 个，3/6=1/2。", wrongs: w3(W(3, 1, "et_method", "没有约分"), W(6, 1, "et_reading", "写成了全部结果数"), W(2, 1, "et_careless", "写成了最小偶数")) },
    { stem: "袋中 3 红 2 蓝，摸一个。摸到红球的概率是 3/5。分母是", n: 5, d: 1, explain: "全部 5 个球，红球 3 个。", wrongs: w3(W(3, 1, "et_reading", "写成了分子"), W(2, 1, "et_reading", "写成了蓝球数"), W(1, 1, "et_careless", "约分过度")) },
    { stem: "掷两枚均匀硬币，两面都是正面的概率是 1/4。分母是", n: 4, d: 1, explain: "结果正正、正反、反正、反反，各 1 个。", wrongs: w3(W(2, 1, "et_concept", "不是只看一枚"), W(1, 1, "et_reading", "写成了分子"), W(3, 1, "et_calc", "漏了一种结果")) },
    { stem: "骰子点数大于 4 的概率是 1/3。分母是", n: 3, d: 1, explain: "5 和 6，2/6=1/3。", wrongs: w3(W(6, 1, "et_method", "没有约分"), W(2, 1, "et_reading", "写成了分子对应的个数"), W(4, 1, "et_careless", "写成了 4")) },
    { stem: "5 张卡片中 2 张是 A。随机抽 1 张抽到 A 的概率是 2/5。分子是", n: 2, d: 1, explain: "有利结果 2 个，全部 5 个。", wrongs: w3(W(5, 1, "et_reading", "写成了分母"), W(1, 1, "et_careless", "约成了 1"), W(3, 1, "et_calc", "5-2")) },
    { stem: "摸到红球概率 3/5。摸到不是红球的概率是 2/5。分子是", n: 2, d: 1, explain: "对立事件概率 1-3/5=2/5。", wrongs: w3(W(3, 1, "et_sign", "没有用 1 去减"), W(5, 1, "et_reading", "写成了分母"), W(1, 1, "et_careless", "约分过度")) },
  ], { stem: "古典概型中正确的有", explain: "每个结果等可能时，概率=有利结果数/全部结果数。", entries: [
    { text: "结果要等可能", ok: true, note: "古典概型的条件" },
    { text: "P=有利结果数/全部结果数", ok: true, note: "公式" },
    { text: "可以漏数一种结果", ok: false, et: "et_method", note: "样本空间要列全" },
    { text: "对立事件概率之和是 1", ok: true, note: "P(A)+P(非A)=1" },
  ]}, [
    solve(K("kp-classic"), 4, "袋中 4 红 1 蓝。随机摸 1 个，求摸到蓝球的概率。", "1/5", "全部 5 个，蓝球 1 个。", ["全部 5 个", "有利 1 个", "概率 1/5"]),
    solve(K("kp-classic"), 5, "袋中 3 红 2 蓝，不放回地连摸 2 个。求两次都是红球的概率。", "3/10", "全部 C(5,2)=10，红球 C(3,2)=3。", ["全部 10 种", "有利 3 种", "概率 3/10"]),
  ]));
}
