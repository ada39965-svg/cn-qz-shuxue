import { exactBlank, finish, multi, numericBlank, numericSingle, single, solve, W } from "../factory.js";

function linearSet(kp, triples) {
  const qs = [];
  const plan = [["blank", 1], ["single", 1], ["blank", 2], ["single", 2], ["single", 3], ["blank", 4]];
  triples.slice(0, 6).forEach(([a, b, c], index) => {
    const x = (c - b) / a;
    if (!Number.isInteger(x)) throw new Error(`方程不是整数解 ${a} ${b} ${c}`);
    const [kind, diff] = plan[index];
    const stem = kind === "blank" ? `解方程 $${a}x${b >= 0 ? "+" : ""}${b}=${c}$。x=` : `方程 $${a}x${b >= 0 ? "+" : ""}${b}=${c}$ 的解是`;
    const explain = `移项得 $${a}x=${c - b}$，所以 x=${x}。`;
    const wrongs = [W(c - b, 1, "et_method", "没有除以系数"), W(x + a, 1, "et_calc", "系数处理错了"), W(-x || x + 2, 1, "et_sign", "移项符号反了")];
    qs.push(kind === "blank" ? numericBlank(kp, diff, stem, x, 1, explain, wrongs) : numericSingle(kp, diff, stem, x, 1, explain, wrongs));
  });
  return qs;
}

export function buildG7x(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-eqconcept", finish(K("kp-eqconcept"), [
    exactBlank(K("kp-eqconcept"), 1, "含有未知数的等式叫什么？", ["方程"], "含未知数的等式是方程。", [{ answer: "代数式", et: "et_concept", note: "代数式不一定是等式" }]),
    single(K("kp-eqconcept"), 1, "等式两边同时加上同一个数，相等关系", "不变", [
      { text: "一定改变", errorType: "et_concept", note: "同加同减不改变相等" },
      { text: "只在加正数时不变", errorType: "et_condition", note: "负数也可以" },
      { text: "变成不等式", errorType: "et_concept", note: "仍然是等式" },
    ], "等式的性质。"),
    numericBlank(K("kp-eqconcept"), 2, "若 x+3=8，两边同时减 3 后，右边是", 5, 1, "8-3=5。", [W(8, 1, "et_careless", "右边没有减"), W(11, 1, "et_sign", "做成了加法"), W(3, 1, "et_reading", "写成了减去的数")]),
    single(K("kp-eqconcept"), 2, "等式两边同时乘 -2，相等关系", "不变", [
      { text: "改变，因为乘了负数", errorType: "et_concept", note: "等式乘负数仍相等，变号的是不等式" },
      { text: "只有乘 1 才不变", errorType: "et_condition", note: "非零的数都可以" },
      { text: "左边要变号、右边不变", errorType: "et_formula", note: "两边都要乘" },
    ], "等式两边乘同一个不为 0 的数，相等关系不变。"),
    numericSingle(K("kp-eqconcept"), 3, "若 2x=10，两边同时除以 2，x 等于", 5, 1, "10÷2=5。", [W(10, 1, "et_method", "没有除"), W(20, 1, "et_formula", "做成了乘法"), W(8, 1, "et_calc", "用减法")]),
    multi(K("kp-eqconcept"), 3, "下列说法正确的有", [
      { text: "方程是含未知数的等式", ok: true, note: "定义" },
      { text: "x+1 是方程", ok: false, et: "et_concept", note: "它不是等式" },
      { text: "等式两边不能同时除以 0", ok: true, note: "0 不能作除数" },
      { text: "两边同乘 -1 后相等关系消失", ok: false, et: "et_concept", note: "等式仍然成立" },
    ], "方程首先是等式，并且含有未知数。"),
    solve(K("kp-eqconcept"), 4, "说明为什么可以从 x-4=7 得到 x=11。", "两边同时加 4，得 x=11", "由等式性质，两边加 4：x=7+4=11。", ["指出两边加 4", "算出 11", "写明相等关系不变"]),
    numericBlank(K("kp-eqconcept"), 4, "若 3x=3y 且 x、y 都不为 0，则 x/y 等于", 1, 1, "两边除以 3 得 x=y，所以比值是 1。", [W(3, 1, "et_reading", "写成了系数"), W(0, 1, "et_concept", "x 不一定是 0"), W(9, 1, "et_calc", "把系数相乘")]),
    solve(K("kp-eqconcept"), 5, "判断 2x+1=2x+3 是否有解，并说明理由。", "无解", "两边减 2x 得 1=3，矛盾，所以无解。", ["两边减去 2x", "得到 1=3", "结论是无解"]),
  ]));

  const solveKp = K("kp-eqsolve");
  add("kp-eqsolve", finish(solveKp, [
    ...linearSet(solveKp, [[2, 3, 11], [3, 1, 10], [4, -2, 10], [5, 5, 20], [2, -1, 7], [6, 3, 15]]),
    multi(solveKp, 3, "下列方程的解正确的有", [
      { text: "$2x+1=7$ 的解是 $x=3$", ok: true, note: "2×3+1=7" },
      { text: "$2x+1=7$ 的解是 $x=4$", ok: false, et: "et_calc", note: "2×4+1=9" },
      { text: "$x-5=1$ 的解是 $x=6$", ok: true, note: "6-5=1" },
      { text: "$x-5=1$ 的解是 $x=4$", ok: false, et: "et_sign", note: "移项应加 5" },
    ], "解完要代回检验。"),
    solve(solveKp, 4, "解方程 3(x-1)=12。", "x=5", "x-1=4，x=5。", ["两边除以 3", "得到 x-1=4", "x=5"]),
    solve(solveKp, 5, "解方程 2(x+1)-x=7。", "x=5", "2x+2-x=7，x+2=7，x=5。", ["去括号得 2x+2", "合并得 x+2=7", "解得 x=5"]),
  ]));

  add("kp-eqapp", finish(K("kp-eqapp"), [
    numericBlank(K("kp-eqapp"), 1, "一个数的 2 倍是 18。这个数是", 9, 1, "2x=18，x=9。", [W(18, 1, "et_reading", "没有除以 2"), W(36, 1, "et_formula", "做成了乘法"), W(16, 1, "et_calc", "用减法")]),
    numericSingle(K("kp-eqapp"), 1, "比 12 大 7 的数是", 19, 1, "12+7=19。", [W(5, 1, "et_sign", "做成了减法"), W(84, 1, "et_formula", "做成了乘法"), W(12, 1, "et_reading", "没有加大的部分")]),
    numericBlank(K("kp-eqapp"), 2, "文具盒 x 元，买 3 个花了 24 元。x 等于", 8, 1, "3x=24，x=8。", [W(24, 1, "et_method", "没有除以 3"), W(21, 1, "et_calc", "用减法"), W(72, 1, "et_formula", "用乘法")]),
    numericSingle(K("kp-eqapp"), 2, "原有 30 本书，借出一些后剩 12 本。借出了", 18, 1, "30-x=12，x=18。", [W(12, 1, "et_reading", "写成了剩下的"), W(42, 1, "et_sign", "做成了加法"), W(30, 1, "et_careless", "写成了原来的")]),
    numericSingle(K("kp-eqapp"), 3, "商品打八折后是 64 元。原价是", 80, 1, "0.8x=64，x=80。", [W(64, 1, "et_reading", "把现价当成原价"), W(51, 1, "et_formula", "又乘了 0.8"), W(72, 1, "et_calc", "按九折反推")]),
    multi(K("kp-eqapp"), 3, "下列列式正确的有", [
      { text: "x 的 3 倍少 2 等于 10，可列 3x-2=10", ok: true, note: "少 2 用减法" },
      { text: "x 的 3 倍少 2 等于 10，可列 3(x-2)=10", ok: false, et: "et_reading", note: "少 2 不在括号里" },
      { text: "两数和是 20，一个是 x，另一个是 20-x", ok: true, note: "和固定时用减法表示另一个" },
      { text: "两数和是 20，另一个一定是 x-20", ok: false, et: "et_sign", note: "应是 20-x" },
    ], "先把文字里的“倍、多、少、和”译成运算。"),
    solve(K("kp-eqapp"), 4, "泉州某班有 42 人，男生比女生多 6 人。男女生各多少人？", "男生 24 人，女生 18 人", "设女生 x 人，x+(x+6)=42，2x=36，x=18，男生 24。", ["设女生为 x", "列出和为 42", "求出 18 和 24"]),
    numericBlank(K("kp-eqapp"), 4, "一段路，已走了 40%，还剩 18 千米。全长是多少千米？", 30, 1, "剩下 60% 是 18，全长 18÷0.6=30。", [W(18, 1, "et_reading", "写成了剩下的"), W(45, 1, "et_formula", "用 40% 去除"), W(12, 1, "et_calc", "18×0.6")]),
    solve(K("kp-eqapp"), 5, "甲、乙两人共有 50 元，甲比乙的 2 倍少 4 元。求乙有多少元。", "乙有 18 元", "设乙 x 元，甲 2x-4，x+2x-4=50，3x=54，x=18。", ["设乙为 x", "甲是 2x-4", "解得 18"]),
  ]));

  add("kp-sys", finish(K("kp-sys"), [
    numericBlank(K("kp-sys"), 1, "x+y=7，x=3。y 等于", 4, 1, "3+y=7，y=4。", [W(3, 1, "et_reading", "写成了 x"), W(10, 1, "et_sign", "做成了加法"), W(7, 1, "et_careless", "写成了和")]),
    single(K("kp-sys"), 1, "二元一次方程组含有", "两个未知数，每个未知数的次数都是 1", [
      { text: "两个未知数，可以有平方", errorType: "et_concept", note: "次数必须是 1" },
      { text: "只能有一个未知数", errorType: "et_reading", note: "那是一元方程" },
      { text: "必须有三个方程", errorType: "et_condition", note: "二元一般是两个方程" },
    ], "二元一次：两个未知数，次数为 1。"),
    numericSingle(K("kp-sys"), 2, "x-y=1 且 x=4。y 等于", 3, 1, "4-y=1，y=3。", [W(5, 1, "et_sign", "移项方向反了"), W(4, 1, "et_reading", "写成了 x"), W(1, 1, "et_careless", "写成了差")]),
    numericBlank(K("kp-sys"), 2, "2x+y=9，y=3。x 等于", 3, 1, "2x+3=9，2x=6，x=3。", [W(6, 1, "et_method", "没有除以 2"), W(9, 1, "et_reading", "写成了右边"), W(1, 1, "et_calc", "除错了")]),
    single(K("kp-sys"), 3, "方程组的解是", "同时满足每个方程的未知数的值", [
      { text: "只满足其中一个方程", errorType: "et_concept", note: "必须同时满足" },
      { text: "任意两个数", errorType: "et_condition", note: "要代入检验" },
      { text: "方程的个数", errorType: "et_reading", note: "解是数对，不是个数" },
    ], "解必须同时适合每一个方程。"),
    multi(K("kp-sys"), 3, "下列说法正确的有", [
      { text: "x=2，y=1 是 x+y=3 的一组解", ok: true, note: "2+1=3" },
      { text: "x=2，y=1 一定是任意方程组的解", ok: false, et: "et_condition", note: "还要满足另一个方程" },
      { text: "二元一次方程里未知数的次数是 1", ok: true, note: "一次的含义" },
      { text: "x^2+y=1 是二元一次方程", ok: false, et: "et_concept", note: "x 的次数是 2" },
    ], "先看次数，再把数对代进去检验。"),
    solve(K("kp-sys"), 4, "判断 x=1，y=2 是不是方程组 x+y=3、x-y=-1 的解。", "是", "1+2=3，1-2=-1，两个方程都满足。", ["检验第一个方程", "检验第二个方程", "结论是这组解"]),
    numericBlank(K("kp-sys"), 4, "x+y=10，x-y=4。x 等于", 7, 1, "两式相加 2x=14，x=7。", [W(4, 1, "et_reading", "写成了差"), W(10, 1, "et_careless", "写成了和"), W(3, 1, "et_calc", "用减法除错")]),
    solve(K("kp-sys"), 5, "已知 x+y=10，x-y=4。求 x 和 y。", "x=7，y=3", "相加得 2x=14，x=7，y=3。", ["两式相加得 x", "代回求 y", "写出 7 和 3"]),
  ]));

  add("kp-syssolve", finish(K("kp-syssolve"), [
    numericBlank(K("kp-syssolve"), 1, "x+y=8，x-y=2。x 等于", 5, 1, "相加得 2x=10，x=5。", [W(8, 1, "et_reading", "写成了和"), W(2, 1, "et_reading", "写成了差"), W(3, 1, "et_calc", "求成了 y")]),
    numericSingle(K("kp-syssolve"), 1, "x+y=8，x-y=2。y 等于", 3, 1, "x=5 代入，y=3。", [W(5, 1, "et_reading", "写成了 x"), W(6, 1, "et_calc", "相加除错"), W(10, 1, "et_formula", "两式相加没有除以 2")]),
    numericBlank(K("kp-syssolve"), 2, "y=x+1，x+y=7。x 等于", 3, 1, "x+(x+1)=7，2x=6，x=3。", [W(4, 1, "et_calc", "写成了 y"), W(7, 1, "et_method", "没有代入"), W(1, 1, "et_reading", "写成了多出来的 1")]),
    numericSingle(K("kp-syssolve"), 2, "2x+y=7，x-y=2。x 等于", 3, 1, "两式相加 3x=9，x=3。", [W(2, 1, "et_reading", "写成了第二个方程的右边"), W(9, 1, "et_method", "没有除以 3"), W(1, 1, "et_calc", "系数算错")]),
    numericSingle(K("kp-syssolve"), 3, "2x+y=7，x-y=2。y 等于", 1, 1, "x=3 代入 x-y=2，y=1。", [W(3, 1, "et_reading", "写成了 x"), W(5, 1, "et_sign", "3-2 的位置反了"), W(4, 1, "et_calc", "7-3")]),
    multi(K("kp-syssolve"), 3, "下列消元做法正确的有", [
      { text: "x+y=5 与 x-y=1 相加可以消去 y", ok: true, note: "y 与 -y 抵消" },
      { text: "两个方程相加一定能消去未知数", ok: false, et: "et_condition", note: "系数要互为相反数或先化成那样" },
      { text: "已知 y=2x 时可以代入另一个方程", ok: true, note: "这是代入法" },
      { text: "代入法不能用于二元一次方程组", ok: false, et: "et_method", note: "代入法是基本方法" },
    ], "加减法和代入法都是消元。"),
    solve(K("kp-syssolve"), 4, "用加减法解 x+y=9，x-y=3。", "x=6，y=3", "相加得 2x=12，x=6，y=3。", ["两式相加", "求出 x=6", "求出 y=3"]),
    numericBlank(K("kp-syssolve"), 4, "y=2x，x+y=9。x 等于", 3, 1, "x+2x=9，x=3。", [W(6, 1, "et_reading", "写成了 y"), W(9, 1, "et_method", "没有合并"), W(2, 1, "et_careless", "写成了系数")]),
    solve(K("kp-syssolve"), 5, "用代入法解 y=x-2，2x+y=10。", "x=4，y=2", "2x+(x-2)=10，3x=12，x=4，y=2。", ["把 y 代入", "求出 x=4", "求出 y=2"]),
  ]));

  add("kp-sys3", finish(K("kp-sys3"), [
    numericBlank(K("kp-sys3"), 1, "x+y+z=6，x=1，y=2。z 等于", 3, 1, "1+2+z=6，z=3。", [W(6, 1, "et_reading", "写成了和"), W(1, 1, "et_careless", "写成了 x"), W(9, 1, "et_sign", "做成了加法")]),
    numericSingle(K("kp-sys3"), 1, "三元一次方程组通常含有几个未知数？", 3, 1, "三个未知数。", [W(2, 1, "et_concept", "那是二元"), W(1, 1, "et_concept", "那是一元"), W(4, 1, "et_careless", "多算了一个")]),
    numericBlank(K("kp-sys3"), 2, "x+y=5，y+z=6，z=2。x 等于", 1, 1, "y=4，x=1。", [W(3, 1, "et_calc", "5-2 没有先求 y"), W(4, 1, "et_reading", "写成了 y"), W(2, 1, "et_careless", "写成了 z")]),
    numericSingle(K("kp-sys3"), 2, "x=y=z 且 x+y+z=12。x 等于", 4, 1, "3x=12，x=4。", [W(12, 1, "et_method", "没有除以 3"), W(3, 1, "et_reading", "写成了未知数个数"), W(6, 1, "et_calc", "除以 2")]),
    numericSingle(K("kp-sys3"), 3, "x+y=4，y+z=5，x+z=3。x 等于", 1, 1, "三式相加 2(x+y+z)=12，x+y+z=6，z=2，x=1。", [W(2, 1, "et_calc", "写成了 z"), W(3, 1, "et_reading", "写成了 x+z"), W(4, 1, "et_careless", "写成了 x+y")]),
    multi(K("kp-sys3"), 3, "下列说法正确的有", [
      { text: "三元方程组可以先消成二元", ok: true, note: "逐个消元" },
      { text: "三个未知数只用一个方程就能确定唯一解", ok: false, et: "et_condition", note: "一般需要三个独立方程" },
      { text: "代入仍然可以使用", ok: true, note: "代入法不限二元" },
      { text: "未知数的次数可以是 2", ok: false, et: "et_concept", note: "一次方程次数是 1" },
    ], "先消元，再解较小的方程组。"),
    solve(K("kp-sys3"), 4, "解 x+y=5，y+z=7，x=2。", "x=2，y=3，z=4", "由第一式 y=3，再 z=4。", ["写出 x=2", "求出 y=3", "求出 z=4"]),
    numericBlank(K("kp-sys3"), 4, "x+y+z=9，x=y=z。每个未知数等于", 3, 1, "3x=9，x=3。", [W(9, 1, "et_method", "没有平均"), W(1, 1, "et_calc", "除错了"), W(6, 1, "et_careless", "只除以 1.5 之类")]),
    solve(K("kp-sys3"), 5, "解 x+y+z=9，x+y=5，y+z=6。", "x=3，y=2，z=4", "由前两式 z=4，由第三式 y=2，于是 x=3。", ["求出 z=4", "求出 y=2", "求出 x=3"]),
  ]));

  add("kp-sysapp", finish(K("kp-sysapp"), [
    numericBlank(K("kp-sysapp"), 1, "两种本子共 10 本，一种比另一种多 2 本。较多的一种有", 6, 1, "设较少 x，x+(x+2)=10，x=4，较多 6。", [W(4, 1, "et_reading", "写成了较少的"), W(8, 1, "et_calc", "10-2"), W(2, 1, "et_careless", "写成了差")]),
    numericSingle(K("kp-sysapp"), 1, "鸡兔共 8 只，脚共 22 只。兔有", 3, 1, "设兔 x、鸡 y，x+y=8，4x+2y=22，得兔 3 只。", [W(5, 1, "et_calc", "写成了鸡"), W(8, 1, "et_reading", "写成了总只数"), W(22, 1, "et_reading", "写成了脚数")]),
    numericBlank(K("kp-sysapp"), 2, "甲乙共 30 元，甲是乙的 2 倍。乙有", 10, 1, "2x+x=30，x=10。", [W(20, 1, "et_reading", "写成了甲"), W(15, 1, "et_formula", "平均分了"), W(30, 1, "et_careless", "写成了总数")]),
    numericSingle(K("kp-sysapp"), 2, "一个两位数，十位与个位的和是 9，十位比个位大 1。这个两位数是", 54, 1, "十位 5、个位 4。", [W(45, 1, "et_reading", "十位和个位对调了"), W(9, 1, "et_careless", "只写了和"), W(18, 1, "et_calc", "把两个数字相乘")]),
    numericSingle(K("kp-sysapp"), 3, "路程相同，甲 4 小时、乙 5 小时走完。甲每小时比乙多走 3 千米。甲的速度是", 15, 1, "设乙 v，5v=4(v+3)，v=12，甲 15。", [W(12, 1, "et_reading", "写成了乙的速度"), W(3, 1, "et_careless", "写成了速度差"), W(60, 1, "et_calc", "写成了路程")]),
    multi(K("kp-sysapp"), 3, "列方程组时正确的有", [
      { text: "两个未知数通常需要两个等量关系", ok: true, note: "否则不定" },
      { text: "单位不同可以直接相加", ok: false, et: "et_reading", note: "要先统一单位" },
      { text: "求出的解要符合实际，只数不能是负的", ok: true, note: "要检验实际意义" },
      { text: "“共有”一定表示乘法", ok: false, et: "et_concept", note: "共有常常是加法" },
    ], "设未知数、找两个等量关系、再检验。"),
    solve(K("kp-sysapp"), 4, "篮球比足球贵 15 元，各买一个共 75 元。两种球各多少元？", "篮球 45 元，足球 30 元", "设足球 x，x+(x+15)=75，x=30，篮球 45。", ["设足球为 x", "列出和为 75", "求出 30 和 45"]),
    numericBlank(K("kp-sysapp"), 4, "大船每次 6 人、小船每次 4 人，共 5 船次、28 人。小船有几次？", 1, 1, "设小船 x，大船 5-x，4x+6(5-x)=28，x=1。", [W(4, 1, "et_reading", "写成了大船次数"), W(5, 1, "et_careless", "写成了总船次"), W(2, 1, "et_calc", "方程解错")]),
    solve(K("kp-sysapp"), 5, "浓度为 10% 与 30% 的盐水各取若干配成 20% 的盐水 100 克。10% 的盐水要用多少克？", "50 克", "设 10% 的 x 克，则 30% 的为 100-x。0.1x+0.3(100-x)=20，解得 x=50。", ["设 10% 的盐水为 x", "列出含盐量方程", "解得 50 克"]),
  ]));

  add("kp-ineq", finish(K("kp-ineq"), [
    single(K("kp-ineq"), 1, "不等式两边同时乘一个负数，不等号", "方向改变", [
      { text: "方向不变", errorType: "et_concept", note: "乘负数要变号" },
      { text: "变成等号", errorType: "et_formula", note: "它仍然是不等式" },
      { text: "两边只能乘正数", errorType: "et_condition", note: "可以乘负数，但要变号" },
    ], "乘或除以负数时，不等号方向改变。"),
    numericBlank(K("kp-ineq"), 1, "由 x>3，两边加 2，得 x 大于", 5, 1, "两边加同一个数，不等号方向不变，3+2=5。", [W(3, 1, "et_careless", "右边没有加"), W(1, 1, "et_sign", "做成了减法"), W(6, 1, "et_calc", "加错了")]),
    single(K("kp-ineq"), 2, "由 -2x>4，得", "x<-2", [
      { text: "x>-2", errorType: "et_sign", note: "除以负数要变号" },
      { text: "x<2", errorType: "et_calc", note: "4÷(-2)=-2，不是 2" },
      { text: "x>4", errorType: "et_method", note: "没有除以系数" },
    ], "两边除以 -2，不等号转向，x<-2。"),
    numericSingle(K("kp-ineq"), 2, "若 a<b，则 a-3 与 b-3 的大小：较小的一边对应的数仍是 a 减去 3。a=1，b=4 时，a-3 等于", -2, 1, "1-3=-2，并且 -2<1。", [W(1, 1, "et_careless", "没有减 3"), W(2, 1, "et_sign", "符号反了"), W(4, 1, "et_reading", "写成了 b")]),
    numericSingle(K("kp-ineq"), 3, "由 x/(-3)<2，x 的范围是 x 大于多少？填这个界。", -6, 1, "乘 -3 变号，x>-6。填 -6。", [W(6, 1, "et_sign", "没有改变不等号方向"), W(-2, 1, "et_calc", "只用了 2"), W(3, 1, "et_reading", "写成了除数的绝对值")]),
    multi(K("kp-ineq"), 3, "下列变形正确的有", [
      { text: "由 x>2 得 x+1>3", ok: true, note: "两边同加，方向不变" },
      { text: "由 x>2 得 -x>-2", ok: false, et: "et_sign", note: "乘 -1 后应是 -x<-2" },
      { text: "由 a<b 且 c>0 得 ac<bc", ok: true, note: "乘正数方向不变" },
      { text: "由 a<b 且 c<0 得 ac<bc", ok: false, et: "et_sign", note: "乘负数要改变方向" },
    ], "同加同减、乘正数，方向不变；乘负数，方向改变。"),
    solve(K("kp-ineq"), 4, "说明由 -x>3 为什么得到 x<-3。", "两边乘 -1，不等号转向", "两边乘 -1 得 x<-3。", ["指出要乘 -1", "不等号方向改变", "写成 x<-3"]),
    numericBlank(K("kp-ineq"), 4, "a=2，b=5。3a 与 3b 中较大的是", 15, 1, "乘正数 3，方向不变，3×5=15 更大。", [W(6, 1, "et_reading", "写成了较小的"), W(5, 1, "et_careless", "没有乘 3"), W(8, 1, "et_calc", "把 3 加到了 b 上")]),
    solve(K("kp-ineq"), 5, "已知 m<n<0。比较 1/m 与 1/n 的大小并说明。", "$\\dfrac{1}{m}>\\dfrac{1}{n}$", "m 更小，绝对值更大，倒数的绝对值更小。两个倒数都是负数，绝对值小的更大，所以 1/m>1/n。例如 m=-4，n=-2：-1/4>-1/2。", ["说明绝对值更大", "比较两个负倒数", "用例子 -1/4>-1/2 核对"]),
  ]));
}
