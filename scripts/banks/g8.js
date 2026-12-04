import { exactBlank, factorBlank, finish, multi, numericBlank, numericSingle, polyBlank, radicalBlank, single, solve, W } from "../factory.js";

function nums(kp, rows, multiQ, solves) {
  const plan = [["blank", 1], ["single", 1], ["blank", 2], ["single", 2], ["single", 3], ["blank", 4]];
  const qs = rows.slice(0, 6).map((row, index) => {
    const [kind, diff] = plan[index];
    const maker = kind === "blank" ? numericBlank : numericSingle;
    return maker(kp, diff, row.stem, row.n, row.d, row.explain, row.wrongs);
  });
  qs.push(multi(kp, 3, multiQ.stem, multiQ.entries, multiQ.explain));
  qs.push(solves[0], solves[1]);
  return finish(kp, qs);
}

const w3 = (a, b, c) => [a, b, c];

export function buildG8(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-sqrt", nums(K("kp-sqrt"), [
    { stem: "36 的算术平方根是", n: 6, d: 1, explain: "6²=36，算术平方根取非负，是 6。", wrongs: w3(W(-6, 1, "et_sign", "算术平方根不是负数"), W(36, 1, "et_reading", "写成了被开方数"), W(18, 1, "et_calc", "把平方根当成了除以 2")) },
    { stem: "49 的算术平方根是", n: 7, d: 1, explain: "7²=49。", wrongs: w3(W(-7, 1, "et_sign", "漏了非负"), W(49, 1, "et_reading", "没有开方"), W(14, 1, "et_calc", "除以 2 再加")) },
    { stem: "√(16/25) 等于", n: 4, d: 5, explain: "分子分母分别开方，4/5。", wrongs: w3(W(16, 25, "et_method", "没有开方"), W(2, 5, "et_calc", "开方开错"), W(8, 5, "et_careless", "分子加倍")) },
    { stem: "√0 等于", n: 0, d: 1, explain: "0²=0。", wrongs: w3(W(1, 1, "et_concept", "0 的平方根是 0"), W(-1, 1, "et_sign", "没有负的算术平方根"), W(10, 1, "et_careless", "与 0 无关")) },
    { stem: "(-8)² 的算术平方根是", n: 8, d: 1, explain: "(-8)²=64，算术平方根是 8。", wrongs: w3(W(-8, 1, "et_sign", "算术平方根非负"), W(64, 1, "et_reading", "还没有开方"), W(16, 1, "et_calc", "开方开错")) },
    { stem: "若 x²=25 且 x>0，则 x=", n: 5, d: 1, explain: "正平方根是 5。", wrongs: w3(W(-5, 1, "et_sign", "题目要求正数"), W(25, 1, "et_reading", "没有开方"), W(10, 1, "et_calc", "除以 2.5 之类")) },
  ], { stem: "下列说法正确的有", explain: "正数有两个平方根，算术平方根只取非负的那个。", entries: [
    { text: "9 的平方根是 ±3", ok: true, note: "3²=9，(-3)²=9" },
    { text: "9 的算术平方根是 -3", ok: false, et: "et_sign", note: "算术平方根是 3" },
    { text: "0 的平方根是 0", ok: true, note: "只有一个" },
    { text: "负数有算术平方根", ok: false, et: "et_condition", note: "负数不能开平方" },
  ]}, [
    solve(K("kp-sqrt"), 4, "求 81 的平方根和算术平方根。", "平方根 ±9，算术平方根 9", "9²=81。平方根有两个，算术平方根只取 9。", ["写出 ±9", "算术平方根是 9", "区分两个概念"]),
    solve(K("kp-sqrt"), 5, "化简 √12，写成最简二次根式。", "$2\\sqrt{3}$", "√12=√(4×3)=2√3。", ["拆出 4", "开方得 2", "写成 2√3"]),
  ]));

  add("kp-cbrt", nums(K("kp-cbrt"), [
    { stem: "8 的立方根是", n: 2, d: 1, explain: "2³=8。", wrongs: w3(W(-2, 1, "et_sign", "正数的立方根是正数"), W(4, 1, "et_calc", "开方开错"), W(8, 1, "et_reading", "没有开方")) },
    { stem: "-8 的立方根是", n: -2, d: 1, explain: "(-2)³=-8。", wrongs: w3(W(2, 1, "et_sign", "负数的立方根是负数"), W(-4, 1, "et_calc", "开方开错"), W(-8, 1, "et_reading", "没有开方")) },
    { stem: "27 的立方根是", n: 3, d: 1, explain: "3³=27。", wrongs: w3(W(9, 1, "et_calc", "开成了平方根附近的数"), W(-3, 1, "et_sign", "符号错了"), W(27, 1, "et_reading", "没有开方")) },
    { stem: "1 的立方根是", n: 1, d: 1, explain: "1³=1。", wrongs: w3(W(0, 1, "et_careless", "不是 0"), W(-1, 1, "et_sign", "1 的立方根是 1"), W(3, 1, "et_reading", "写成了指数")) },
    { stem: "0 的立方根是", n: 0, d: 1, explain: "0³=0。", wrongs: w3(W(1, 1, "et_concept", "0 的立方根是 0"), W(-1, 1, "et_sign", "不是 -1"), W(3, 1, "et_careless", "写成了次数")) },
    { stem: "64 的立方根是", n: 4, d: 1, explain: "4³=64。", wrongs: w3(W(8, 1, "et_formula", "开成了平方根"), W(-4, 1, "et_sign", "符号错了"), W(16, 1, "et_calc", "除以 4")) },
  ], { stem: "下列计算正确的有", explain: "每个数有且只有一个立方根，负数的立方根是负数。", entries: [
    { text: "$\\sqrt[3]{-27}=-3$", ok: true, note: "(-3)³=-27" },
    { text: "$\\sqrt[3]{-27}=3$", ok: false, et: "et_sign", note: "立方根应为负" },
    { text: "$\\sqrt[3]{1}=1$", ok: true, note: "1³=1" },
    { text: "负数没有立方根", ok: false, et: "et_concept", note: "负数有一个负的立方根" },
  ]}, [
    solve(K("kp-cbrt"), 4, "求 -125 的立方根。", "-5", "(-5)³=-125。", ["确定符号为负", "5³=125", "写出 -5"]),
    solve(K("kp-cbrt"), 5, "已知一个数的立方是 0.008。求这个数。", "0.2", "0.2³=0.008。", ["估计十分位", "验证 0.2³", "写出 0.2"]),
  ]));

  add("kp-real", finish(K("kp-real"), [
    exactBlank(K("kp-real"), 1, "有理数和无理数统称什么数？", ["实数"], "实数包括有理数和无理数。", [{ answer: "整数", et: "et_concept", note: "整数只是有理数的一部分" }]),
    single(K("kp-real"), 1, "下列是无理数的是", "$\\sqrt{2}$", [
      { text: "$0.5$", errorType: "et_concept", note: "0.5 是有理数" },
      { text: "$\\dfrac{3}{7}$", errorType: "et_concept", note: "分数是有理数" },
      { text: "$\\sqrt{4}$", errorType: "et_calc", note: "√4=2，是整数" },
    ], "√2 不能写成分数。"),
    single(K("kp-real"), 2, "0.1010010001…（两个 1 之间的 0 逐次多一个）是", "无理数", [
      { text: "有理数", errorType: "et_concept", note: "它不循环" },
      { text: "整数", errorType: "et_reading", note: "它是小数" },
      { text: "没有意义", errorType: "et_condition", note: "它可以在数轴上表示" },
    ], "无限不循环小数是无理数。"),
    numericBlank(K("kp-real"), 2, "√9 是有理数还是无理数？若是有理数，它等于", 3, 1, "√9=3，是有理数。", [W(9, 1, "et_method", "没有开方"), W(-3, 1, "et_sign", "算术平方根是 3"), W(81, 1, "et_formula", "做成了平方")]),
    single(K("kp-real"), 3, "实数与数轴上的点", "一一对应", [
      { text: "只有有理数能用点表示", errorType: "et_concept", note: "无理数也能" },
      { text: "一个点可以表示两个实数", errorType: "et_concept", note: "一一对应" },
      { text: "没有对应关系", errorType: "et_reading", note: "这是实数的几何意义" },
    ], "每一个实数对应数轴上唯一的点。"),
    multi(K("kp-real"), 3, "下列属于有理数的有", [
      { text: "$0.\\dot{3}$", ok: true, note: "循环小数是有理数" },
      { text: "$\\sqrt{2}$", ok: false, et: "et_concept", note: "√2 是无理数" },
      { text: "$-5$", ok: true, note: "整数是有理数" },
      { text: "$\\pi$", ok: false, et: "et_concept", note: "π 是无理数" },
    ], "能写成分数的是有理数。"),
    solve(K("kp-real"), 4, "把 -2、√4、√3、0.25 分成有理数和无理数。", "有理数 -2、√4、0.25；无理数 √3", "√4=2。√3 不能写成分数。", ["√4 化为 2", "指出 √3 是无理数", "其余是有理数"]),
    exactBlank(K("kp-real"), 4, "π 是有理数还是无理数？", ["无理数"], "π 是无限不循环小数。", [{ answer: "有理数", et: "et_concept", note: "π 不是循环小数" }]),
    solve(K("kp-real"), 5, "比较 √2 与 1.5 的大小。", "$\\sqrt{2}<1.5$", "1.4²=1.96，1.5²=2.25。√2 的平方是 2，介于 1.96 与 2.25 之间，所以 1.4<√2<1.5。", ["算出 1.4² 和 1.5²", "2 在两者之间", "得出 √2<1.5"]),
  ]));

  add("kp-exp", finish(K("kp-exp"), [
    numericBlank(K("kp-exp"), 1, "计算 2³×2²，把结果写成整数。", 32, 1, "同底数幂相乘，指数相加：2⁵=32。", [W(16, 1, "et_formula", "只算了 2⁴"), W(12, 1, "et_concept", "把指数相乘了"), W(10, 1, "et_calc", "底数相加")]),
    numericSingle(K("kp-exp"), 1, "(2³)² 等于", 64, 1, "幂的乘方，指数相乘：2⁶=64。", [W(32, 1, "et_formula", "指数相加了"), W(12, 1, "et_concept", "底数和指数混在一起"), W(16, 1, "et_careless", "少乘了一次")]),
    numericBlank(K("kp-exp"), 2, "2⁵÷2² 等于", 8, 1, "同底数幂相除，指数相减：2³=8。", [W(4, 1, "et_calc", "指数相减后算错"), W(32, 1, "et_formula", "做成了乘法"), W(16, 1, "et_careless", "指数只减了 1")]),
    numericSingle(K("kp-exp"), 2, "(2×5)² 等于", 100, 1, "积的乘方：2²×5²=4×25=100。", [W(20, 1, "et_formula", "只把指数移到了一个因数"), W(40, 1, "et_calc", "2×5 再乘 4"), W(14, 1, "et_concept", "底数相加再平方")]),
    numericSingle(K("kp-exp"), 3, "3²×3³÷3 等于", 81, 1, "指数 2+3-1=4，3⁴=81。", [W(27, 1, "et_careless", "指数少了 1"), W(9, 1, "et_calc", "只保留了平方"), W(243, 1, "et_formula", "没有做除法")]),
    multi(K("kp-exp"), 3, "下列运算正确的有", [
      { text: "$a^3\\cdot a^2=a^5$", ok: true, note: "指数相加" },
      { text: "$a^3\\cdot a^2=a^6$", ok: false, et: "et_formula", note: "指数不是相乘" },
      { text: "$(a^3)^2=a^6$", ok: true, note: "指数相乘" },
      { text: "$(ab)^2=a^2+b^2$", ok: false, et: "et_formula", note: "积的乘方是 a²b²" },
    ], "同底相乘指数相加，乘方再乘方指数相乘。"),
    solve(K("kp-exp"), 4, "计算 (3²)²÷3³。", "3", "3⁴÷3³=3。", ["先得 3⁴", "指数相减", "结果是 3"]),
    polyBlank(K("kp-exp"), 4, "计算 x³·x²，写成最简单项式。", "x^5", "同底数幂相乘，指数 3+2=5。"),
    solve(K("kp-exp"), 5, "已知 2^m=8，2^n=4。求 2^(m+n) 和 m+n。", "m+n=5，2^(m+n)=32", "m=3，n=2，和是 5，2⁵=32。也可以 8×4=32。", ["求出 m=3，n=2", "和是 5", "幂是 32"]),
  ]));

  add("kp-polymul", finish(K("kp-polymul"), [
    polyBlank(K("kp-polymul"), 1, "计算 2x·3x。", "6x^2", "系数相乘，指数相加。"),
    numericSingle(K("kp-polymul"), 1, "3x(x-2) 在 x=1 时的值是", -3, 1, "3×1×(1-2)=-3。", [W(3, 1, "et_sign", "括号算成了正数"), W(0, 1, "et_calc", "1-2 算成了 0"), W(-6, 1, "et_careless", "漏看了 x=1")]),
    polyBlank(K("kp-polymul"), 2, "计算 (x+1)(x+2)。", "x^2+3x+2", "交叉相乘后合并。"),
    numericSingle(K("kp-polymul"), 2, "(x+1)(x-1) 在 x=3 时的值是", 8, 1, "先化成 x²-1，9-1=8。直接算 4×2=8。", [W(9, 1, "et_careless", "忘了减 1"), W(0, 1, "et_calc", "3-1 再减 3"), W(6, 1, "et_formula", "只加了两个一次项")]),
    numericSingle(K("kp-polymul"), 3, "2x·(x+3) 在 x=-1 时的值是", -4, 1, "2×(-1)×2=-4。", [W(4, 1, "et_sign", "符号错了"), W(-2, 1, "et_careless", "漏乘了括号"), W(8, 1, "et_calc", "乘法顺序错")]),
    multi(K("kp-polymul"), 3, "下列乘法正确的有", [
      { text: "$x(x+1)=x^2+x$", ok: true, note: "分配律" },
      { text: "$x(x+1)=x^2+1$", ok: false, et: "et_formula", note: "1 也要乘 x" },
      { text: "$(x+2)(x+3)=x^2+5x+6$", ok: true, note: "交叉相乘" },
      { text: "$(x+2)(x+3)=x^2+6$", ok: false, et: "et_method", note: "漏了一次项" },
    ], "多项式相乘要每一项都乘到，再合并同类项。"),
    solve(K("kp-polymul"), 4, "计算 (2x-1)(x+3)。", "$2x^2+5x-3$", "2x·x+2x·3-1·x-1·3=2x²+6x-x-3=2x²+5x-3。", ["展开四项", "合并一次项", "得到 2x²+5x-3"]),
    polyBlank(K("kp-polymul"), 4, "计算 (x-4)(x+1)。", "x^2-3x-4", "x²+x-4x-4=x²-3x-4。"),
    solve(K("kp-polymul"), 5, "一个长方形长是 x+5，宽是 x-1。求面积的多项式。", "$x^2+4x-5$", "(x+5)(x-1)=x²+4x-5。", ["写出乘积", "展开", "合并成 x²+4x-5"]),
  ]));

  add("kp-formula", finish(K("kp-formula"), [
    polyBlank(K("kp-formula"), 1, "用公式计算 (x+3)²。", "x^2+6x+9", "(a+b)²=a²+2ab+b²。"),
    numericSingle(K("kp-formula"), 1, "(x-2)(x+2) 在 x=3 时的值是", 5, 1, "3²-4=5。", [W(9, 1, "et_formula", "漏减 4"), W(1, 1, "et_calc", "3-2"), W(13, 1, "et_careless", "3²+4")]),
    polyBlank(K("kp-formula"), 2, "用公式计算 (x-5)²。", "x^2-10x+25", "中间项是 -2·x·5。"),
    numericSingle(K("kp-formula"), 2, "(10+1)² 用公式展开后的值是", 121, 1, "100+20+1=121。", [W(101, 1, "et_formula", "漏了 2ab"), W(120, 1, "et_calc", "漏了 1"), W(11, 1, "et_careless", "没有平方")]),
    numericSingle(K("kp-formula"), 3, "102×98 等于", 9996, 1, "(100+2)(100-2)=10000-4=9996。", [W(10000, 1, "et_careless", "漏减 4"), W(9992, 1, "et_calc", "减成了 8"), W(196, 1, "et_formula", "只算了 14²")]),
    multi(K("kp-formula"), 3, "下列公式正确的有", [
      { text: "$(a+b)^2=a^2+2ab+b^2$", ok: true, note: "完全平方" },
      { text: "$(a+b)^2=a^2+b^2$", ok: false, et: "et_formula", note: "漏了 2ab" },
      { text: "$(a+b)(a-b)=a^2-b^2$", ok: true, note: "平方差" },
      { text: "$(a-b)^2=a^2-2ab-b^2$", ok: false, et: "et_sign", note: "b² 应是正的" },
    ], "完全平方有中间项，平方差没有。"),
    solve(K("kp-formula"), 4, "计算 (2x+1)²。", "$4x^2+4x+1$", "4x²+2·2x·1+1。", ["写出 4x²", "中间项 4x", "常数 1"]),
    polyBlank(K("kp-formula"), 4, "计算 (3x-1)(3x+1)。", "9x^2-1", "平方差：(3x)²-1²。"),
    solve(K("kp-formula"), 5, "用平方差计算 1.02×0.98。", "0.9996", "(1+0.02)(1-0.02)=1-0.0004=0.9996。", ["看成 1²-0.02²", "0.02²=0.0004", "得到 0.9996"]),
  ]));

  add("kp-polydiv", finish(K("kp-polydiv"), [
    polyBlank(K("kp-polydiv"), 1, "计算 6x²÷2x。", "3x", "系数 6÷2，指数 2-1。"),
    numericSingle(K("kp-polydiv"), 1, "(4x²-6x)÷2x 在 x=2 时的值是", 1, 1, "商是 2x-3，x=2 时为 1。", [W(2, 1, "et_careless", "只写了 x"), W(5, 1, "et_calc", "4-(-1) 之类"), W(0, 1, "et_formula", "把 2x-3 在 2 处算成 4-4")]),
    numericSingle(K("kp-polydiv"), 2, "8x³÷2x 在 x=1 时的值是", 4, 1, "商是 4x²，x=1 时为 4。", [W(8, 1, "et_method", "没有做除法"), W(2, 1, "et_calc", "系数除错"), W(16, 1, "et_formula", "做成了乘法")]),
    numericBlank(K("kp-polydiv"), 2, "10^6÷10^2 等于", 10000, 1, "10⁴=10000。", [W(100, 1, "et_careless", "指数少减了"), W(1000, 1, "et_calc", "10³"), W(100000, 1, "et_formula", "指数相加了")]),
    numericSingle(K("kp-polydiv"), 3, "(x²-1)÷(x-1) 在 x=3 时的值是", 4, 1, "商是 x+1，3+1=4。注意 x≠1。", [W(3, 1, "et_careless", "只写了 x"), W(8, 1, "et_calc", "直接用 9-1 再除以 2"), W(2, 1, "et_formula", "商写成了 x-1")]),
    multi(K("kp-polydiv"), 3, "下列除法正确的有", [
      { text: "$6x^2\\div 2x=3x$", ok: true, note: "系数和指数分别运算" },
      { text: "$6x^2\\div 2x=3x^2$", ok: false, et: "et_formula", note: "指数也要相减" },
      { text: "$(4x+2)\\div 2=2x+1$", ok: true, note: "逐项除" },
      { text: "$(4x+2)\\div 2=4x+1$", ok: false, et: "et_careless", note: "常数项也要除以 2" },
    ], "多项式除以单项式，每一项都要除。"),
    solve(K("kp-polydiv"), 4, "计算 (6x²-3x)÷3x。", "$2x-1$", "6x²÷3x=2x，-3x÷3x=-1。", ["第一项 2x", "第二项 -1", "写成 2x-1"]),
    polyBlank(K("kp-polydiv"), 4, "计算 (x²y)÷x。", "xy", "x 的指数 2-1=1，y 保留。"),
    solve(K("kp-polydiv"), 5, "已知一个单项式除以 2x 得 3x-1。求原来的单项式？它其实是多项式。求原来的多项式。", "$6x^2-2x$", "乘回 2x：(3x-1)·2x=6x²-2x。", ["乘回除式", "展开", "得到 6x²-2x"]),
  ]));

  add("kp-factor", finish(K("kp-factor"), [
    factorBlank(K("kp-factor"), 1, "因式分解：x²-9。", "(x-3)(x+3)", "x^2-9", "平方差。"),
    numericSingle(K("kp-factor"), 1, "x²-5x+6 在 x=1 时的值是", 2, 1, "1-5+6=2。", [W(1, 1, "et_careless", "只写了 x"), W(6, 1, "et_reading", "只写了常数"), W(0, 1, "et_calc", "1-5+4")]),
    factorBlank(K("kp-factor"), 2, "因式分解：x²+6x+9。", "(x+3)^2", "x^2+6x+9", "完全平方。"),
    numericSingle(K("kp-factor"), 2, "x²-4 在 x=3 时的值是", 5, 1, "(3-2)(3+2)=1×5=5。", [W(9, 1, "et_careless", "只算了平方"), W(0, 1, "et_calc", "3²-9"), W(13, 1, "et_formula", "3²+4")]),
    numericSingle(K("kp-factor"), 3, "2x²-2 分解后，在 x=2 时原式的值是", 6, 1, "2(4-1)=6。", [W(8, 1, "et_careless", "忘了减 2"), W(2, 1, "et_calc", "只留了公因数"), W(0, 1, "et_formula", "当成了平方差为零")]),
    multi(K("kp-factor"), 3, "下列分解正确的有", [
      { text: "$x^2-1=(x-1)(x+1)$", ok: true, note: "平方差" },
      { text: "$x^2-1=(x-1)^2$", ok: false, et: "et_formula", note: "完全平方展开还有中间项" },
      { text: "$x^2+4x+4=(x+2)^2$", ok: true, note: "完全平方" },
      { text: "$x^2+4x+4=(x+4)^2$", ok: false, et: "et_calc", note: "4 的平方是 16，不是 4" },
    ], "分解后乘回去应得到原式。"),
    solve(K("kp-factor"), 4, "提公因式：2x²-6x。", "$2x(x-3)$", "公因式是 2x。", ["找出 2x", "括号内 x-3", "写成积"]),
    factorBlank(K("kp-factor"), 4, "因式分解：x²-4x+4。", "(x-2)^2", "x^2-4x+4", "完全平方。"),
    solve(K("kp-factor"), 5, "把 4x²-9 因式分解。", "$(2x-3)(2x+3)$", "平方差：(2x)²-3²。", ["看成平方差", "写出 2x 和 3", "两个因式"]),
  ]));

  add("kp-pyth", nums(K("kp-pyth"), [
    { stem: "直角边 3 和 4，斜边是", n: 5, d: 1, explain: "3²+4²=25，斜边 5。", wrongs: w3(W(7, 1, "et_formula", "做成了加法"), W(12, 1, "et_calc", "3×4"), W(25, 1, "et_method", "没有开方")) },
    { stem: "直角边 6 和 8，斜边是", n: 10, d: 1, explain: "36+64=100，斜边 10。", wrongs: w3(W(14, 1, "et_formula", "两边相加"), W(48, 1, "et_calc", "两边相乘"), W(100, 1, "et_method", "没有开方")) },
    { stem: "直角边 5 和 12，斜边是", n: 13, d: 1, explain: "25+144=169=13²。", wrongs: w3(W(17, 1, "et_formula", "两边相加"), W(60, 1, "et_calc", "两边相乘"), W(7, 1, "et_calc", "12-5")) },
    { stem: "斜边 13，一条直角边 5，另一条直角边是", n: 12, d: 1, explain: "13²-5²=144，边长 12。", wrongs: w3(W(8, 1, "et_calc", "13-5"), W(18, 1, "et_formula", "13+5"), W(169, 1, "et_method", "没有开方")) },
    { stem: "直角边 8 和 15，斜边是", n: 17, d: 1, explain: "64+225=289=17²。", wrongs: w3(W(23, 1, "et_formula", "两边相加"), W(7, 1, "et_calc", "15-8"), W(120, 1, "et_calc", "两边相乘")) },
    { stem: "直角边 9 和 12，斜边是", n: 15, d: 1, explain: "这是 3 倍的 3-4-5。", wrongs: w3(W(21, 1, "et_formula", "两边相加"), W(108, 1, "et_calc", "两边相乘"), W(13, 1, "et_careless", "开方开错")) },
  ], { stem: "下列计算符合勾股定理的有", explain: "两直角边的平方和等于斜边的平方。", entries: [
    { text: "3、4、5 是直角三角形的三边", ok: true, note: "9+16=25" },
    { text: "2、3、4 是直角三角形的三边", ok: false, et: "et_calc", note: "4+9≠16" },
    { text: "5、12、13 是直角三角形的三边", ok: true, note: "25+144=169" },
    { text: "斜边等于两直角边之和", ok: false, et: "et_formula", note: "是平方和，不是和" },
  ]}, [
    solve(K("kp-pyth"), 4, "直角边 7 和 24，求斜边。", "25", "49+576=625=25²。", ["分别平方", "相加得 625", "开方得 25"]),
    solve(K("kp-pyth"), 5, "等腰直角三角形直角边是 1。斜边是多少？", "$\\sqrt{2}$", "1²+1²=2，斜边 √2。", ["写出平方和 2", "开方", "写成 √2"]),
  ]));

  add("kp-pythinv", finish(K("kp-pythinv"), [
    numericBlank(K("kp-pythinv"), 1, "三边 6、8、10。是直角三角形填 1，否则填 0。", 1, 1, "36+64=100，是直角三角形，直角对着 10。", [W(0, 1, "et_calc", "平方和是相等的"), W(10, 1, "et_reading", "题意是填 0 或 1"), W(2, 1, "et_careless", "不是这个编码")]),
    numericSingle(K("kp-pythinv"), 1, "三边 2、3、4。是直角三角形填 1，否则填 0。", 0, 1, "4+9=13，不等于 16。", [W(1, 1, "et_formula", "没有检验平方"), W(4, 1, "et_reading", "写成了最长边"), W(13, 1, "et_calc", "写成了平方和")]),
    numericBlank(K("kp-pythinv"), 2, "三边 5、5、6。最长边所对的角是直角吗？是填 1，不是填 0。", 0, 1, "25+25=50，36 的平方是 36，50≠36，不是直角。", [W(1, 1, "et_concept", "平方和不等于斜边平方"), W(6, 1, "et_reading", "写成了边长"), W(5, 1, "et_careless", "写成了腰")]),
    numericSingle(K("kp-pythinv"), 2, "三边 7、24、25。直角所对的边是", 25, 1, "49+576=625=25²，直角对着最长边。", [W(7, 1, "et_reading", "直角不对着短边"), W(24, 1, "et_reading", "直角对着斜边"), W(1, 1, "et_careless", "题意是边长")]),
    single(K("kp-pythinv"), 3, "若 a²+b²>c²，且 c 是最长边，则这个三角形是", "锐角三角形", [
      { text: "直角三角形", errorType: "et_formula", note: "相等才是直角" },
      { text: "钝角三角形", errorType: "et_concept", note: "小于才是钝角" },
      { text: "不能构成三角形", errorType: "et_condition", note: "题目已经是三角形" },
    ], "平方和大于最长边平方时，最大角是锐角。"),
    multi(K("kp-pythinv"), 3, "下列判断正确的有", [
      { text: "5、12、13 能构成直角三角形", ok: true, note: "25+144=169" },
      { text: "直角一定对着最长边", ok: true, note: "斜边最长" },
      { text: "4、5、6 能构成直角三角形", ok: false, et: "et_calc", note: "16+25≠36" },
      { text: "任意等腰三角形都是直角三角形", ok: false, et: "et_concept", note: "还要满足平方关系" },
    ], "逆定理用来判定直角，直角对着满足平方关系的那条边。"),
    solve(K("kp-pythinv"), 4, "三边 9、12、15。判断三角形的形状。", "直角三角形，直角对着 15", "81+144=225=15²。", ["计算平方和", "与 225 比较", "指出直角的位置"]),
    numericBlank(K("kp-pythinv"), 4, "三边 8、15、17。是直角三角形填 1，否则填 0。", 1, 1, "64+225=289=17²。", [W(0, 1, "et_calc", "平方和相等"), W(17, 1, "et_reading", "题意是填 0 或 1"), W(2, 1, "et_careless", "不是边数")]),
    solve(K("kp-pythinv"), 5, "三边 4、5、7。判断最大角是锐角、直角还是钝角。", "钝角", "16+25=41，49>41，所以最大角是钝角。", ["算出两短边平方和 41", "与 49 比较", "结论是钝角"]),
  ]));

  add("kp-pythapp", nums(K("kp-pythapp"), [
    { stem: "长方形长 8、宽 6，对角线是", n: 10, d: 1, explain: "对角线是直角三角形的斜边，6-8-10。", wrongs: w3(W(14, 1, "et_formula", "长宽相加"), W(48, 1, "et_calc", "长宽相乘"), W(8, 1, "et_reading", "写成了长")) },
    { stem: "旗杆高 8 米，影长 6 米。杆顶到影子端点的距离是", n: 10, d: 1, explain: "8-6-10。", wrongs: w3(W(14, 1, "et_formula", "两段相加"), W(2, 1, "et_calc", "两段相减"), W(48, 1, "et_calc", "两段相乘")) },
    { stem: "正方形边长 1，对角线长的平方是", n: 2, d: 1, explain: "1²+1²=2。", wrongs: w3(W(1, 1, "et_careless", "只算了一边"), W(4, 1, "et_formula", "边长加倍再平方"), W(0, 1, "et_calc", "相减了")) },
    { stem: "梯子长 13 米，底端离墙 5 米。上端离地", n: 12, d: 1, explain: "13²-5²=144，高 12。", wrongs: w3(W(8, 1, "et_calc", "13-5"), W(18, 1, "et_formula", "13+5"), W(13, 1, "et_reading", "写成了梯子长")) },
    { stem: "两地东西相距 9 千米、南北相距 12 千米。直线距离是", n: 15, d: 1, explain: "9-12-15。", wrongs: w3(W(21, 1, "et_formula", "两段相加"), W(3, 1, "et_calc", "两段相减"), W(108, 1, "et_calc", "两段相乘")) },
    { stem: "直角边 20 和 21，斜边是", n: 29, d: 1, explain: "400+441=841=29²。", wrongs: w3(W(41, 1, "et_formula", "两边相加"), W(1, 1, "et_calc", "21-20"), W(420, 1, "et_calc", "两边相乘")) },
  ], { stem: "下列应用正确的有", explain: "平面上互相垂直的两条距离可以合成斜边。", entries: [
    { text: "长方形对角线可以用勾股定理", ok: true, note: "四个角是直角" },
    { text: "任意三角形的一边都等于另两边之和", ok: false, et: "et_formula", note: "只有直角三角形才用平方和" },
    { text: "3、4、5 的倍数仍是直角三角形", ok: true, note: "6、8、10 就是" },
    { text: "对角线一定等于长加宽", ok: false, et: "et_concept", note: "对角线更短于两边之和，由平方决定" },
  ]}, [
    solve(K("kp-pythapp"), 4, "矩形长 9、宽 12。求对角线。", "15", "9²+12²=81+144=225=15²。", ["分别平方", "相加得 225", "对角线 15"]),
    solve(K("kp-pythapp"), 5, "轴截面是矩形，底面直径 6、高 4。求对角线。", "$2\\sqrt{13}$", "直角边 6 和 4，平方和 36+16=52，对角线 √52=2√13。", ["直角边是 6 和 4", "平方和 52", "化成 2√13"]),
  ]));

  add("kp-proof", finish(K("kp-proof"), [
    single(K("kp-proof"), 1, "命题“如果 a>0，那么 a²>0”的题设是", "a>0", [
      { text: "a²>0", errorType: "et_reading", note: "这是结论" },
      { text: "a=0", errorType: "et_concept", note: "题设是如果后面的条件" },
      { text: "a²=0", errorType: "et_careless", note: "不是这个命题的内容" },
    ], "“如果”后面是题设，“那么”后面是结论。"),
    exactBlank(K("kp-proof"), 1, "可以证明的真命题叫什么？", ["定理"], "经过证明的真命题是定理。", [{ answer: "定义", et: "et_concept", note: "定义是规定，不是由证明得到" }]),
    single(K("kp-proof"), 2, "证明一个命题时，第一步通常是", "写出已知和求证", [
      { text: "先写结论已经成立", errorType: "et_method", note: "结论是要证的" },
      { text: "随便画一个反例就结束", errorType: "et_condition", note: "反例用来否定，不能代替证明" },
      { text: "只写图，不写理由", errorType: "et_careless", note: "每一步要有依据" },
    ], "证明要由已知推出求证。"),
    numericBlank(K("kp-proof"), 2, "命题“对顶角相等”。若一个角是 30°，它的对顶角是", 30, 1, "这是用定理得到的相等。", [W(150, 1, "et_formula", "求成了补角"), W(60, 1, "et_calc", "加倍了"), W(0, 1, "et_concept", "对顶角不是 0")]),
    single(K("kp-proof"), 3, "假命题的处理方式是", "举出一个反例", [
      { text: "必须把所有情况都证明一遍", errorType: "et_method", note: "一个反例就够否定全称命题" },
      { text: "把它当成定理", errorType: "et_concept", note: "假命题不能当定理" },
      { text: "改写定义", errorType: "et_reading", note: "定义和真假是两件事" },
    ], "全称命题只要一个反例即可否定。"),
    multi(K("kp-proof"), 3, "下列说法正确的有", [
      { text: "定义可以当作推理的依据", ok: true, note: "定义是约定" },
      { text: "定理可以当作推理的依据", ok: true, note: "已经证明" },
      { text: "看起来正确的图形可以代替证明", ok: false, et: "et_method", note: "图形只是辅助" },
      { text: "题设和结论可以对调后一定仍真", ok: false, et: "et_concept", note: "逆命题不一定真" },
    ], "证明的每一步都要有定义、定理或已知。"),
    solve(K("kp-proof"), 4, "指出命题“如果两个角是对顶角，那么它们相等”的题设和结论。", "题设：两个角是对顶角；结论：它们相等", "如果后面是题设，那么后面是结论。", ["写出题设", "写出结论", "没有把两者对调"]),
    exactBlank(K("kp-proof"), 4, "“等式两边同加一个数，等式仍成立”这类依据在证明里属于性质还是随便的观察？填“性质”。", ["性质"], "它是等式的性质，可以作为依据。", [{ answer: "观察", et: "et_method", note: "要引用性质，不能只说看起来" }]),
    solve(K("kp-proof"), 5, "用反例说明“如果 a²=b²，那么 a=b”是假命题。", "例如 a=1，b=-1", "1²=(-1)²，但 1≠-1。", ["给出一组数", "平方相等", "两个数并不相等"]),
  ]));

  add("kp-sas", finish(K("kp-sas"), [
    single(K("kp-sas"), 1, "两边及其夹角对应相等，可以判定", "全等", [
      { text: "只有相似", errorType: "et_concept", note: "SAS 是全等判定" },
      { text: "一定是直角三角形", errorType: "et_condition", note: "夹角不一定是直角" },
      { text: "不能判定", errorType: "et_method", note: "这就是 SAS" },
    ], "SAS：两边及夹角。"),
    exactBlank(K("kp-sas"), 1, "三边对应相等的判定简称是？填三个字母。", ["SSS"], "三边对应相等是 SSS。", [{ answer: "SAS", et: "et_formula", note: "SAS 还需要夹角" }]),
    single(K("kp-sas"), 2, "两角及其夹边对应相等，判定是", "ASA", [
      { text: "SSS", errorType: "et_formula", note: "SSS 是三边" },
      { text: "HL", errorType: "et_condition", note: "HL 只用于直角三角形" },
      { text: "不能判定全等", errorType: "et_concept", note: "ASA 可以" },
    ], "ASA 是两角夹边。"),
    numericBlank(K("kp-sas"), 2, "已知两角分别是 40° 和 60°。若用它们和夹边判定全等，夹边所对的第三个角是", 80, 1, "180-40-60=80。第三个角由内角和确定，AAS 也可以转化。", [W(100, 1, "et_calc", "只减了一个角"), W(40, 1, "et_reading", "写成了已知角"), W(90, 1, "et_careless", "当成了直角")]),
    single(K("kp-sas"), 3, "直角三角形的斜边和一条直角边对应相等，可以用", "HL", [
      { text: "SSA，并且对任意三角形都成立", errorType: "et_concept", note: "一般的 SSA 不能判定全等" },
      { text: "只靠一个直角", errorType: "et_condition", note: "还要边" },
      { text: "AAA", errorType: "et_formula", note: "三角相等只能得到相似" },
    ], "HL 是直角三角形特有的判定。"),
    multi(K("kp-sas"), 3, "下列可以判定全等的有", [
      { text: "SSS", ok: true, note: "三边" },
      { text: "SAS", ok: true, note: "两边夹角" },
      { text: "AAA", ok: false, et: "et_concept", note: "只能判定相似" },
      { text: "ASA", ok: true, note: "两角夹边" },
    ], "SSA 一般不可以，AAA 只得到相似。"),
    solve(K("kp-sas"), 4, "△ABC 和 △DEF 中，AB=DE，AC=DF，∠A=∠D。用哪一个判定？对应顶点怎样写？", "SAS，△ABC≌△DEF", "A、D 是夹角顶点，所以 A 对 D，B 对 E，C 对 F。", ["指出 SAS", "夹角顶点对应", "写成 △ABC≌△DEF"]),
    exactBlank(K("kp-sas"), 4, "两角及其中一角的对边对应相等，判定简称是？", ["AAS"], "这是 AAS，可以转化为 ASA。", [{ answer: "AAA", et: "et_formula", note: "AAA 不是全等判定" }]),
    solve(K("kp-sas"), 5, "为什么“两边及其中一边的对角”一般不能判定全等？用一句话说明即可。", "已知角不一定是夹角，可能出现两解", "角若不是两边的夹角，同样的两边和一角可能摆出两个不全等的三角形。", ["指出角不是夹角", "说明可能有两种摆法", "结论是一般不能判定"]),
  ]));

  add("kp-iso", nums(K("kp-iso"), [
    { stem: "等腰三角形顶角 40°，一个底角是", n: 70, d: 1, explain: "(180-40)/2=70。", wrongs: w3(W(40, 1, "et_reading", "写成了顶角"), W(140, 1, "et_method", "没有除以 2"), W(50, 1, "et_calc", "用 90 去减")) },
    { stem: "等腰三角形一个底角 70°，顶角是", n: 40, d: 1, explain: "180-70-70=40。", wrongs: w3(W(70, 1, "et_reading", "写成了底角"), W(110, 1, "et_calc", "只减了一次"), W(20, 1, "et_careless", "减错了")) },
    { stem: "等边三角形一个内角是", n: 60, d: 1, explain: "180÷3=60。", wrongs: w3(W(90, 1, "et_concept", "不是直角"), W(45, 1, "et_calc", "除错了"), W(120, 1, "et_formula", "求成了外角")) },
    { stem: "等腰直角三角形的两个底角都是", n: 45, d: 1, explain: "顶角 90°，底角 (180-90)/2=45。", wrongs: w3(W(90, 1, "et_reading", "写成了顶角"), W(30, 1, "et_calc", "按等边去想"), W(60, 1, "et_formula", "用了 180÷3")) },
    { stem: "等腰三角形周长 16，底边 6。一腰长", n: 5, d: 1, explain: "(16-6)/2=5。", wrongs: w3(W(6, 1, "et_reading", "写成了底"), W(10, 1, "et_method", "没有除以 2"), W(8, 1, "et_calc", "16 的一半")) },
    { stem: "等腰三角形腰长 5，底边 6。底角不是顶角。周长是", n: 16, d: 1, explain: "5+5+6=16。", wrongs: w3(W(11, 1, "et_careless", "只加了一腰"), W(15, 1, "et_calc", "加错了"), W(30, 1, "et_formula", "腰和底相乘")) },
  ], { stem: "下列说法正确的有", explain: "等边对等角，等角对等边。", entries: [
    { text: "等腰三角形两底角相等", ok: true, note: "等边对等角" },
    { text: "有两个角相等的三角形是等腰三角形", ok: true, note: "等角对等边" },
    { text: "等腰三角形的三边一定都相等", ok: false, et: "et_concept", note: "底和腰可以不同" },
    { text: "顶角平分线、底边中线、底边高互相无关", ok: false, et: "et_formula", note: "这三条线互相重合" },
  ]}, [
    solve(K("kp-iso"), 4, "等腰三角形一个底角是 75°。求顶角。", "30°", "另一个底角也是 75°，顶角 180-150=30。", ["两个底角都是 75°", "和是 150°", "顶角 30°"]),
    solve(K("kp-iso"), 5, "等腰三角形顶角是底角的 2 倍。求三个角。", "顶角 90°，底角各 45°", "设底角 x，顶角 2x，2x+2x=180，x=45。", ["设底角 x", "方程 4x=180", "求出 45° 和 90°"]),
  ]));

  add("kp-perpbi", finish(K("kp-perpbi"), [
    single(K("kp-perpbi"), 1, "到线段两端距离相等的点在", "这条线段的垂直平分线上", [
      { text: "任意一条高上", errorType: "et_concept", note: "高不一定平分线段" },
      { text: "这条线段上", errorType: "et_condition", note: "线段上只有中点满足" },
      { text: "一个端点上", errorType: "et_calc", note: "端点到两端距离并不相等" },
    ], "垂直平分线定理的逆定理。"),
    numericBlank(K("kp-perpbi"), 1, "线段长 10。垂直平分线上任意一点到两端的距离相等。中点到一端的距离是", 5, 1, "中点把线段分成 5 和 5。", [W(10, 1, "et_reading", "写成了全长"), W(0, 1, "et_concept", "中点到端点不是 0"), W(20, 1, "et_calc", "加倍了")]),
    single(K("kp-perpbi"), 2, "角平分线上的点到角两边的距离", "相等", [
      { text: "一定不相等", errorType: "et_concept", note: "这是角平分线的性质" },
      { text: "等于角的度数", errorType: "et_reading", note: "距离和度数是不同的量" },
      { text: "只有直角才相等", errorType: "et_condition", note: "任意角都成立" },
    ], "角平分线性质：到两边距离相等。"),
    numericSingle(K("kp-perpbi"), 2, "等腰三角形顶角 80°。底边上的高把顶角分成两个", 40, 1, "三线合一，每个 40°。", [W(80, 1, "et_method", "没有平分"), W(50, 1, "et_calc", "用底角去减"), W(20, 1, "et_careless", "除错了")]),
    numericSingle(K("kp-perpbi"), 3, "角平分线上一点到两边的距离都是 3。这两段距离的和是", 6, 1, "3+3=6。", [W(3, 1, "et_careless", "只写了一段"), W(9, 1, "et_calc", "相乘了"), W(0, 1, "et_concept", "距离不是 0")]),
    multi(K("kp-perpbi"), 3, "下列说法正确的有", [
      { text: "线段垂直平分线上的点到两端距离相等", ok: true, note: "性质定理" },
      { text: "到两端距离相等的点在垂直平分线上", ok: true, note: "逆定理" },
      { text: "角平分线上的点到两边距离相等", ok: true, note: "角平分线性质" },
      { text: "三角形的高一定平分对边", ok: false, et: "et_condition", note: "只有等腰三角形顶角的高才平分底边" },
    ], "性质和判定是互逆的两句话。"),
    solve(K("kp-perpbi"), 4, "已知 PA=PB，P 不在 AB 上。P 在哪条线上？", "AB 的垂直平分线上", "到两端距离相等的点在线段的垂直平分线上。", ["写出 PA=PB", "引用逆定理", "结论是垂直平分线"]),
    numericBlank(K("kp-perpbi"), 4, "等边三角形边长 6。一边上的中线把这条边分成两段，每段长", 3, 1, "中线也是中线，中点分边为 3 和 3。", [W(6, 1, "et_reading", "写成了整边"), W(2, 1, "et_calc", "分成了三份"), W(4, 1, "et_careless", "减错了")]),
    solve(K("kp-perpbi"), 5, "角平分线上一点到两边的垂线段长都是 4 cm。说明这两条垂线段为什么相等，并求它们的和。", "由角平分线性质相等，和是 8 cm", "角平分线上的点到两边距离相等，所以都是 4，和为 8。", ["引用性质", "两条都是 4", "和是 8"]),
  ]));

  add("kp-survey", finish(K("kp-survey"), [
    single(K("kp-survey"), 1, "对全体对象都进行调查叫", "普查", [
      { text: "抽样调查", errorType: "et_concept", note: "抽样只调查一部分" },
      { text: "随机试验", errorType: "et_reading", note: "那是概率里的说法" },
      { text: "估计", errorType: "et_method", note: "普查是逐个调查" },
    ], "普查调查全部对象。"),
    exactBlank(K("kp-survey"), 1, "自己动手收集到的原始数据叫一手数据还是二手数据？", ["一手数据"], "亲自调查得到的是一手数据。", [{ answer: "二手数据", et: "et_concept", note: "二手数据是从资料中间接得到的" }]),
    numericBlank(K("kp-survey"), 2, "从 40 人中抽取 10 人。抽样比用百分数的分子表示是", 25, 1, "10/40=25%。填 25。", [W(10, 1, "et_reading", "写成了样本容量"), W(40, 1, "et_reading", "写成了总体容量"), W(4, 1, "et_formula", "把两个数相除后没有化成百分数")]),
    single(K("kp-survey"), 2, "想了解全市初中生的睡眠时间，较可行的是", "抽样调查", [
      { text: "必须普查每一个人", errorType: "et_method", note: "全市普查成本很高，常用抽样" },
      { text: "只问一个同学", errorType: "et_condition", note: "样本太小" },
      { text: "不收集数据，直接下结论", errorType: "et_concept", note: "结论要有数据" },
    ], "范围大时常用抽样。"),
    numericSingle(K("kp-survey"), 3, "样本容量是 20，其中男生 8 人。男生所占百分比的分子是", 40, 1, "8/20=40%。", [W(8, 1, "et_reading", "写成了人数"), W(20, 1, "et_careless", "写成了容量"), W(60, 1, "et_calc", "用女生人数去除")]),
    multi(K("kp-survey"), 3, "下列说法正确的有", [
      { text: "普查适合范围不大且需要准确结果的调查", ok: true, note: "例如班级人数" },
      { text: "抽样调查的样本要有代表性", ok: true, note: "否则估计会偏" },
      { text: "二手数据一定比一手数据可靠", ok: false, et: "et_concept", note: "要看来源" },
      { text: "样本容量是样本中的个体数目", ok: true, note: "定义" },
    ], "先分清普查和抽样，再看来源。"),
    solve(K("kp-survey"), 4, "要了解一所学校 1200 名学生的视力。为什么通常用抽样而不是普查？样本容量若取 60，抽样比是多少？", "范围较大；抽样比 5%", "1200 人逐个检查成本高。60/1200=5%。", ["说明抽样的理由", "60÷1200", "写成 5%"]),
    numericBlank(K("kp-survey"), 4, "总体有 200 个个体，抽样比 10%。样本容量是", 20, 1, "200×10%=20。", [W(10, 1, "et_reading", "写成了百分数"), W(200, 1, "et_careless", "写成了总体"), W(2, 1, "et_calc", "小数点错了")]),
    solve(K("kp-survey"), 5, "一位同学只调查了自己的 5 个朋友来估计全校最喜欢的运动。这样的样本有什么问题？", "样本小，而且都是朋友，缺少代表性", "方便样本容易和总体不一样。", ["指出样本容量小", "指出选择方式有偏", "结论是代表性不足"]),
  ]));

  add("kp-hist", nums(K("kp-hist"), [
    { stem: "一组数据的频数是 3、5、8、4。总数是", n: 20, d: 1, explain: "3+5+8+4=20。", wrongs: w3(W(8, 1, "et_reading", "只写了最大频数"), W(16, 1, "et_calc", "漏加了一组"), W(24, 1, "et_careless", "多加了 4")) },
    { stem: "总数 20，某组频数 5。这一组的频率是百分之几？填分子。", n: 25, d: 1, explain: "5/20=25%。", wrongs: w3(W(5, 1, "et_reading", "写成了频数"), W(20, 1, "et_careless", "写成了总数"), W(4, 1, "et_formula", "20÷5")) },
    { stem: "组距是 5，第一组从 10 开始。第二组的起点是", n: 15, d: 1, explain: "10+5=15。", wrongs: w3(W(5, 1, "et_reading", "写成了组距"), W(20, 1, "et_calc", "加了两次"), W(10, 1, "et_careless", "写成了第一组起点")) },
    { stem: "频数 2、6、6、4，频率最大的组的频数是", n: 6, d: 1, explain: "有两组频数同为 6，最大频数是 6。", wrongs: w3(W(2, 1, "et_reading", "写成了最小频数"), W(18, 1, "et_calc", "把频数加起来了"), W(4, 1, "et_careless", "写成了最后一组")) },
    { stem: "总数 40，频率 0.2 的组，频数是", n: 8, d: 1, explain: "40×0.2=8。", wrongs: w3(W(20, 1, "et_formula", "用 0.5 去乘"), W(2, 1, "et_careless", "40×0.05"), W(40, 1, "et_reading", "写成了总数")) },
    { stem: "四组频数 5、5、5、5。每一组的频率用百分数的分子表示是", n: 25, d: 1, explain: "每组占 1/4，即 25%。", wrongs: w3(W(5, 1, "et_reading", "写成了频数"), W(20, 1, "et_calc", "把四组加起来"), W(50, 1, "et_formula", "当成了一半")) },
  ], { stem: "下列说法正确的有", explain: "频率等于频数除以总数。", entries: [
    { text: "各组频率之和是 1", ok: true, note: "全部数据都被分到某一组" },
    { text: "频数越大，组距一定越大", ok: false, et: "et_concept", note: "组距是分组的宽度" },
    { text: "频率可以用百分数表示", ok: true, note: "0.25 就是 25%" },
    { text: "总数等于各组频数之和", ok: true, note: "没有遗漏和重复时" },
  ]}, [
    solve(K("kp-hist"), 4, "频数是 4、6、10。求总数和第三组的频率。", "总数 20，频率 0.5", "4+6+10=20，10/20=1/2。", ["求出总数 20", "10÷20", "频率 1/2"]),
    solve(K("kp-hist"), 5, "数据从 0 到 40，分成 4 组。组距是多少？若有 8 个数落在 20 到 30 这一组，这一组的起点和终点怎么写更合适？按等组距，第三组是 20≤x<30。组距填进答句。", "组距是 10", "40÷4=10。第三组可以写成 20≤x<30。", ["用全距除以组数", "组距 10", "写出第三组的范围"]),
  ]));

  add("kp-pie", nums(K("kp-pie"), [
    { stem: "某部分占 25%。扇形圆心角是多少度？", n: 90, d: 1, explain: "25%×360=90。", wrongs: w3(W(25, 1, "et_reading", "写成了百分数"), W(180, 1, "et_calc", "按一半计算"), W(360, 1, "et_careless", "写成了整圆")) },
    { stem: "圆心角 72°。这一部分占百分之几？填分子。", n: 20, d: 1, explain: "72/360=1/5=20%。", wrongs: w3(W(72, 1, "et_reading", "写成了角度"), W(5, 1, "et_formula", "只写了 1/5 的分母"), W(36, 1, "et_calc", "72 的一半")) },
    { stem: "总数 200 人，某项 50 人。对应圆心角是", n: 90, d: 1, explain: "50/200=1/4，圆心角 90°。", wrongs: w3(W(50, 1, "et_reading", "写成了人数"), W(45, 1, "et_calc", "用 180 去乘比例"), W(200, 1, "et_careless", "写成了总数")) },
    { stem: "三个扇形的圆心角是 120°、100° 和未知角。未知角是", n: 140, d: 1, explain: "360-120-100=140。", wrongs: w3(W(220, 1, "et_calc", "只减了 120 再加错"), W(120, 1, "et_reading", "写成了已知角"), W(360, 1, "et_careless", "没有减")) },
    { stem: "频率 0.4 的扇形，圆心角是", n: 144, d: 1, explain: "0.4×360=144。", wrongs: w3(W(40, 1, "et_reading", "写成了百分数的分子"), W(180, 1, "et_calc", "按一半估算"), W(90, 1, "et_formula", "当成了 25%")) },
    { stem: "圆心角 180° 的部分占总数的百分比分子是", n: 50, d: 1, explain: "半圆是 50%。", wrongs: w3(W(180, 1, "et_reading", "写成了角度"), W(25, 1, "et_calc", "当成了四分之一"), W(100, 1, "et_careless", "写成了整圆")) },
  ], { stem: "下列说法正确的有", explain: "圆心角 = 百分比 × 360°。", entries: [
    { text: "扇形统计图适合看部分占总体的比例", ok: true, note: "每个扇形是一个部分" },
    { text: "各扇形圆心角之和是 180°", ok: false, et: "et_formula", note: "应是 360°" },
    { text: "占 50% 的扇形是半圆", ok: true, note: "180°" },
    { text: "圆心角越大，百分比越小", ok: false, et: "et_concept", note: "角度和百分比成正比" },
  ]}, [
    solve(K("kp-pie"), 4, "一项调查中同意的人占 30%。求对应扇形的圆心角。", "108°", "0.3×360=108。", ["写成 30%", "乘 360", "得到 108°"]),
    solve(K("kp-pie"), 5, "扇形图有三类，圆心角分别是 90°、120° 和 150°。各类所占百分比是多少？", "25%、约 33.3%、约 41.7%", "90/360=25%，120/360=1/3，150/360=5/12≈41.7%。三者相加为 100%。", ["90° 对应 25%", "120° 对应 1/3", "150° 对应 5/12"]),
  ]));
}
