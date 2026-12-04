import { arith, exactBlank, exprBlank, finish, multi, numericBlank, numericSingle, polyBlank, sciBlank, single, solve, texInt, texMid, W } from "../factory.js";

const I = (n) => ({ n, d: 1 });

export function buildG7s(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-pn", finish(K("kp-pn"), [
    numericBlank(K("kp-pn"), 1, "向东为正。向西走 6 km 应记作多少 km？只填数。", -6, 1, "相反方向记为负数，是 -6。", [W(6, 1, "et_sign", "方向相反却写成正数"), W(-4, 1, "et_reading", "抄错了距离"), W(0, 1, "et_concept", "相反方向不是 0")]),
    single(K("kp-pn"), 1, "零下 3℃ 记作", "$-3^\\circ\\mathrm{C}$", [
      { text: "$+3^\\circ\\mathrm{C}$", errorType: "et_sign", note: "零下要用负数" },
      { text: "$0^\\circ\\mathrm{C}$", errorType: "et_concept", note: "零下 3 度不是 0 度" },
      { text: "$-0.3^\\circ\\mathrm{C}$", errorType: "et_careless", note: "把 3 写成了 0.3" },
    ], "零下用负数表示。"),
    numericBlank(K("kp-pn"), 2, "上升为正。下降 5 m 记作多少 m？只填数。", -5, 1, "下降与上升相反，记作 -5。", [W(5, 1, "et_sign", "没有用负号"), W(-8, 1, "et_careless", "距离抄错"), W(-3, 1, "et_calc", "把两个数相减了")]),
    single(K("kp-pn"), 2, "盈利记为正，则 -200 元表示", "亏损 200 元", [
      { text: "盈利 200 元", errorType: "et_sign", note: "负号表示亏损" },
      { text: "不盈不亏", errorType: "et_reading", note: "0 才表示不盈不亏" },
      { text: "盈利 20 元", errorType: "et_careless", note: "数量也读错了" },
    ], "正数表示盈利时，负数表示亏损。"),
    multi(K("kp-pn"), 3, "下列说法正确的有", [
      { text: "0 既不是正数也不是负数", ok: true, note: "0 是分界" },
      { text: "0 是正数", ok: false, et: "et_concept", note: "0 不是正数" },
      { text: "所有正数都大于 0", ok: true, note: "正数的定义" },
      { text: "所有负数都大于 0", ok: false, et: "et_concept", note: "负数都小于 0" },
    ], "正数大于 0，负数小于 0。"),
    single(K("kp-pn"), 3, "海拔 +15 m 表示高出水平面 15 m。海拔 -8 m 表示", "低于水平面 8 m", [
      { text: "高出水平面 8 m", errorType: "et_sign", note: "负号表示低于水平面" },
      { text: "低于水平面 15 m", errorType: "et_careless", note: "抄了另一个海拔" },
      { text: "与水平面相平", errorType: "et_concept", note: "只有 0 才相平" },
    ], "同一标准下，正负表示相反意义。"),
    solve(K("kp-pn"), 4, "收入 30 元记作 +30 元。按同一规定，支出 12 元应怎样记？", "记作 -12 元", "支出与收入相反，记作 -12 元。", ["指出支出与收入相反", "使用负号", "写成 -12 元"]),
    exactBlank(K("kp-pn"), 4, "-0.5 是正数还是负数？", ["负数"], "小于 0 的数是负数。", [{ answer: "正数", et: "et_concept", note: "带负号且不为 0 的数是负数" }]),
    solve(K("kp-pn"), 5, "最高气温 11℃，最低气温 -2℃。最高比最低高多少摄氏度？", "高 13℃", "11-(-2)=13。", ["读出两个温度", "列出 11-(-2)", "算出 13℃"]),
  ]));

  add("kp-rat", finish(K("kp-rat"), [
    exactBlank(K("kp-rat"), 1, "整数和分数统称什么数？", ["有理数"], "整数和分数统称有理数。", [{ answer: "自然数", et: "et_concept", note: "自然数只是一部分整数" }]),
    single(K("kp-rat"), 1, "下列各数中是负数的是", "$-\\dfrac{2}{3}$", [
      { text: "$\\dfrac{2}{3}$", errorType: "et_sign", note: "这是正分数" },
      { text: "$0$", errorType: "et_concept", note: "0 不是负数" },
      { text: "$3$", errorType: "et_reading", note: "3 是正整数" },
    ], "带负号的分数仍是负数。"),
    single(K("kp-rat"), 2, "下列各数中是整数的是", "$-4$", [
      { text: "$0.4$", errorType: "et_concept", note: "0.4 不是整数" },
      { text: "$\\dfrac{1}{4}$", errorType: "et_concept", note: "这是分数" },
      { text: "$1.5$", errorType: "et_concept", note: "1.5 不是整数" },
    ], "负整数也是整数。"),
    numericBlank(K("kp-rat"), 2, "在 -3、0、1/2、4 中，正数有多少个？", 2, 1, "正数是 1/2 和 4，共 2 个。", [W(3, 1, "et_concept", "把 0 也算进去了"), W(1, 1, "et_careless", "漏了一个"), W(4, 1, "et_reading", "四个数都数了")]),
    multi(K("kp-rat"), 3, "下列说法正确的有", [
      { text: "-5 既是整数也是有理数", ok: true, note: "负整数属于有理数" },
      { text: "分数不是有理数", ok: false, et: "et_concept", note: "分数是有理数" },
      { text: "0 是整数", ok: true, note: "0 是整数" },
      { text: "1/3 是无理数", ok: false, et: "et_concept", note: "无限循环小数仍是有理数" },
    ], "有理数包括整数和分数。"),
    single(K("kp-rat"), 3, "1/3 是", "有理数，但不是整数", [
      { text: "整数", errorType: "et_concept", note: "分母不是 1" },
      { text: "无理数", errorType: "et_concept", note: "它可以写成分数" },
      { text: "既不是有理数也不是分数", errorType: "et_concept", note: "它本身就是分数" },
    ], "分数属于有理数。"),
    solve(K("kp-rat"), 4, "从 -2、0.5、0、3/4、6 中写出全部整数，并说明 0.5 为什么不是整数。", "整数是 -2、0、6", "0.5=1/2，不是整数。整数是 -2、0、6。", ["列出 -2、0、6", "说明 0.5 是分数", "没有把 3/4 当成整数"]),
    exactBlank(K("kp-rat"), 4, "0 是整数吗？填“是”或“不是”。", ["是"], "0 是整数，也是有理数。", [{ answer: "不是", et: "et_concept", note: "0 是整数" }]),
    solve(K("kp-rat"), 5, "把 -6/2 化成整数，并判断它是正数还是负数。", "等于 -3，是负整数", "-6/2=-3，是负整数，因而也是有理数。", ["算出 -3", "指出是负整数", "说明它仍是有理数"]),
  ]));

  add("kp-axis", finish(K("kp-axis"), [
    numericBlank(K("kp-axis"), 1, "表示 -2 的点向右移动 5 个单位，到达的数是", 3, 1, "向右是加正数：-2+5=3。", [W(-7, 1, "et_sign", "向右做成了减法"), W(5, 1, "et_reading", "只写了移动距离"), W(2, 1, "et_calc", "加法算错")]),
    numericSingle(K("kp-axis"), 1, "原点左边 4 个单位的点表示", -4, 1, "向左为负，表示 -4。", [W(4, 1, "et_sign", "左右弄反"), W(0, 1, "et_concept", "不是原点"), W(-3, 1, "et_careless", "数错单位")]),
    numericBlank(K("kp-axis"), 2, "表示 -1 与 4 的两点距离是", 5, 1, "|4-(-1)|=5。", [W(3, 1, "et_formula", "没有用绝对值"), W(4, 1, "et_careless", "漏加了 1"), W(-5, 1, "et_concept", "距离不能为负")]),
    numericSingle(K("kp-axis"), 2, "从 6 向左移动 9 个单位，到达", -3, 1, "6-9=-3。", [W(3, 1, "et_sign", "方向弄反"), W(15, 1, "et_reading", "做成了加法"), W(-9, 1, "et_careless", "忘了起点")]),
    single(K("kp-axis"), 3, "-1.5 在数轴上的位置是", "在 -2 和 -1 之间", [
      { text: "在 0 和 1 之间", errorType: "et_sign", note: "它在原点左边" },
      { text: "在 -1 的右边", errorType: "et_concept", note: "-1.5 比 -1 更小" },
      { text: "与 -2 重合", errorType: "et_careless", note: "-1.5 不等于 -2" },
    ], "-2 < -1.5 < -1。"),
    multi(K("kp-axis"), 3, "关于数轴，正确的有", [
      { text: "原点表示 0", ok: true, note: "原点是基准点" },
      { text: "数轴要有原点、正方向和单位长度", ok: true, note: "三要素" },
      { text: "右边的点表示的数更小", ok: false, et: "et_concept", note: "右边的数更大" },
      { text: "单位长度可以不规定", ok: false, et: "et_condition", note: "没有单位长度就不能读数" },
    ], "向右为正时，右边的数更大。"),
    solve(K("kp-axis"), 4, "点 A 表示 -3，点 B 在 A 右边且 AB=7。B 表示什么数？为什么不是 -10？", "点 B 表示 4", "-3+7=4。-10 在 A 的左边。", ["向右用加法", "算出 4", "说明 -10 在左侧"]),
    numericBlank(K("kp-axis"), 4, "到原点距离为 6 的负数是", -6, 1, "绝对值等于 6 的负数是 -6。", [W(6, 1, "et_reading", "写成了正数"), W(0, 1, "et_concept", "原点距离是 0"), W(-12, 1, "et_calc", "把距离加倍")]),
    solve(K("kp-axis"), 5, "点 P 表示 a。向右 3 个单位再向左 8 个单位到达 Q。Q 表示的式子是什么？a=-1 时是多少？", "Q 表示 a-5；a=-1 时是 -6", "a+3-8=a-5，代入得 -6。", ["写出 a+3-8", "化简为 a-5", "代入得 -6"]),
  ]));

  add("kp-opp", finish(K("kp-opp"), [
    numericBlank(K("kp-opp"), 1, "-7 的相反数是", 7, 1, "只改变符号，得 7。", [W(-7, 1, "et_concept", "没有改变符号"), W(-8, 1, "et_careless", "又减了 1"), W(0, 1, "et_formula", "误写成 0")]),
    numericSingle(K("kp-opp"), 1, "4 的相反数是", -4, 1, "正数的相反数是对应的负数。", [W(4, 1, "et_concept", "没有变号"), W(1, 4, "et_formula", "求成了倒数"), W(0, 1, "et_calc", "结果不是 0")]),
    numericBlank(K("kp-opp"), 2, "0 的相反数是", 0, 1, "0+0=0，相反数仍是 0。", [W(1, 1, "et_concept", "0 的相反数不是 1"), W(-1, 1, "et_careless", "多写了负号")]),
    numericSingle(K("kp-opp"), 2, "若 a 的相反数是 5，则 a 等于", -5, 1, "a+5=0，所以 a=-5。", [W(5, 1, "et_sign", "没有再取一次相反数"), W(-1, 5, "et_formula", "求成了倒数"), W(0, 1, "et_concept", "只有 0 的相反数是 0")]),
    single(K("kp-opp"), 3, "下列说法正确的是", "若 a+b=0，则 a 与 b 互为相反数", [
      { text: "若 a+b=1，则 a 与 b 互为相反数", errorType: "et_formula", note: "和必须为 0" },
      { text: "任何数的相反数都是负数", errorType: "et_concept", note: "负数的相反数是正数" },
      { text: "正数没有相反数", errorType: "et_concept", note: "每个有理数都有相反数" },
    ], "和为 0 的两个数互为相反数。"),
    multi(K("kp-opp"), 3, "下列说法正确的有", [
      { text: "6 与 -6 互为相反数", ok: true, note: "和为 0" },
      { text: "-6 的相反数是 -6", ok: false, et: "et_sign", note: "相反数应是 6" },
      { text: "0 的相反数是 0", ok: true, note: "0+0=0" },
      { text: "相反数一定一正一负", ok: false, et: "et_condition", note: "0 与 0 也互为相反数" },
    ], "互为相反数的两数之和为 0。"),
    solve(K("kp-opp"), 4, "一个数与 -4 互为相反数。求这个数，并用和为 0 说明。", "这个数是 4", "x+(-4)=0，所以 x=4。", ["写出和为 0", "解得 4", "点明互为相反数"]),
    numericBlank(K("kp-opp"), 4, "2/5 的相反数是多少？", -2, 5, "相反数是 -2/5。", [W(2, 5, "et_sign", "少了负号"), W(-5, 2, "et_formula", "求成了倒数"), W(5, 2, "et_concept", "倒数又丢了符号")]),
    solve(K("kp-opp"), 5, "说明一个数的相反数的相反数是它本身，并用 a=-3 举例。", "相反数的相反数是原数；例子回到 -3", "设相反数为 b，则 a+b=0。b 的相反数仍满足与 b 的和为 0，所以是 a。-3 的相反数是 3，3 的相反数是 -3。", ["写出 a+b=0", "说明再取一次回到 a", "用 -3 举例"]),
  ]));

  add("kp-abs", finish(K("kp-abs"), [
    numericBlank(K("kp-abs"), 1, "计算：|-5|=", 5, 1, "到原点的距离是 5。", [W(-5, 1, "et_concept", "绝对值不能为负"), W(0, 1, "et_calc", "不是 0"), W(4, 1, "et_careless", "距离数错")]),
    numericSingle(K("kp-abs"), 1, "|0| 等于", 0, 1, "原点到自身的距离是 0。", [W(1, 1, "et_concept", "0 的绝对值不是 1"), W(10, 1, "et_careless", "与 0 无关")]),
    numericBlank(K("kp-abs"), 2, "计算：-|-3|=", -3, 1, "先得 3，再取相反数得 -3。", [W(3, 1, "et_reading", "少看了外面的负号"), W(-4, 1, "et_calc", "绝对值算错"), W(0, 1, "et_concept", "负号不会把结果变成 0")]),
    numericSingle(K("kp-abs"), 2, "|3|+|-2| 等于", 5, 1, "3+2=5。", [W(1, 1, "et_sign", "把里面的数相减"), W(-5, 1, "et_concept", "和不应为负"), W(6, 1, "et_calc", "加法算错")]),
    numericSingle(K("kp-abs"), 3, "若 |x|=4，则 x 的两个可能值之和是", 0, 1, "x=4 或 x=-4，和为 0。", [W(4, 1, "et_condition", "只取了正数"), W(8, 1, "et_calc", "把绝对值又加了一次"), W(-4, 1, "et_reading", "只取了负数")]),
    multi(K("kp-abs"), 3, "下列计算正确的有", [
      { text: "$|-6|=6$", ok: true, note: "绝对值非负" },
      { text: "$|-6|=-6$", ok: false, et: "et_concept", note: "绝对值不能为负" },
      { text: "$|2-5|=3$", ok: true, note: "先算得 -3，绝对值为 3" },
      { text: "$|2-5|=|2|-|5|$", ok: false, et: "et_formula", note: "不能拆开再相减" },
    ], "绝对值表示距离，结果大于或等于 0。"),
    solve(K("kp-abs"), 4, "点 A 表示 -8。它到原点的距离是多少？为什么等于 |-8|？", "距离是 8", "距离定义为绝对值，|-8|=8。", ["用绝对值表示距离", "算出 8", "说明不是 -8"]),
    numericBlank(K("kp-abs"), 4, "计算：|-2|+|0|+|-4|=", 6, 1, "2+0+4=6。", [W(-6, 1, "et_sign", "结果写成了负数"), W(2, 1, "et_careless", "漏加了一项"), W(8, 1, "et_calc", "把 0 加成了别的数")]),
    solve(K("kp-abs"), 5, "已知 |a-2|+|b+1|=0。求 a+b。", "a+b=1", "各项都为 0，所以 a=2，b=-1，和为 1。", ["由和为 0 得到各项为 0", "求出 a=2，b=-1", "算出和为 1"]),
  ]));

  add("kp-cmp", finish(K("kp-cmp"), [
    numericBlank(K("kp-cmp"), 1, "-3 和 -5 中较大的数是", -3, 1, "两个负数，绝对值小的更大，所以 -3 较大。", [W(-5, 1, "et_concept", "把绝对值大的当成了较大"), W(2, 1, "et_calc", "求成了差"), W(5, 1, "et_sign", "去掉了负号")]),
    numericSingle(K("kp-cmp"), 1, "-1、0、-4、2 中最大的是", 2, 1, "正数大于 0，0 大于负数。", [W(0, 1, "et_concept", "0 不是最大"), W(-1, 1, "et_sign", "还有正数"), W(-4, 1, "et_concept", "这是最小的")]),
    numericBlank(K("kp-cmp"), 2, "把 -1、-1/2、-1/3 从小到大排，中间的数是", -1, 2, "-1 < -1/2 < -1/3，中间是 -1/2。", [W(-1, 3, "et_concept", "负数比较方向反了"), W(-1, 1, "et_careless", "选了最小的"), W(1, 2, "et_sign", "丢掉负号")]),
    single(K("kp-cmp"), 2, "若 a<0<b，一定成立的是", "$a<b$", [
      { text: "$|a|<|b|$", errorType: "et_condition", note: "不知道谁离原点更远" },
      { text: "$a>b$", errorType: "et_concept", note: "负数小于正数" },
      { text: "$a+b<0$", errorType: "et_condition", note: "和的符号不能确定" },
    ], "负数小于正数。"),
    numericSingle(K("kp-cmp"), 3, "|-6| 与 -4 中较大的数是", 6, 1, "|-6|=6，6 比 -4 大。", [W(-6, 1, "et_reading", "比较了绝对值外面的原数"), W(-4, 1, "et_concept", "6 更大"), W(4, 1, "et_careless", "改了数")]),
    multi(K("kp-cmp"), 3, "下列关系正确的有", [
      { text: "$-2<0$", ok: true, note: "负数小于 0" },
      { text: "$-2>-5$", ok: true, note: "-2 在 -5 右边" },
      { text: "$-7>-1$", ok: false, et: "et_concept", note: "-7 更小" },
      { text: "$|-3|>3$", ok: false, et: "et_formula", note: "绝对值等于 3" },
    ], "右边的数更大。"),
    solve(K("kp-cmp"), 4, "比较 -3/4 与 -2/3 的大小并说明理由。", "$-\\dfrac{3}{4}<-\\dfrac{2}{3}$", "9/12>8/12，所以带负号后 -3/4 更小。", ["通分", "比较绝对值", "确定负号下的方向"]),
    numericBlank(K("kp-cmp"), 4, "a=-5，b=3。a 和 b 的最小值是", -5, 1, "-5<3。", [W(3, 1, "et_reading", "写成了较大值"), W(8, 1, "et_calc", "求成了差的绝对值"), W(-2, 1, "et_calc", "把两数相加")]),
    solve(K("kp-cmp"), 5, "a<b<c 且 a+b+c=0。判断 c 的符号，并用 a=-4，b=-1，c=5 检验。", "c 一定是正数", "若 c≤0，三个数都≤0 且不全为 0，和为负，矛盾。例子：-4-1+5=0。", ["假设 c≤0 推出和为负", "得出 c>0", "用例子检验"]),
  ]));

  const addExplain = (a, b, v) => (a === 0 || b === 0 ? `与 0 相加仍得原数，结果 $${v.n}$。` : (a > 0 && b > 0) || (a < 0 && b < 0) ? `同号相加，结果 $${v.n}$。` : `异号相加，结果 $${v.n}$。`);
  add("kp-add", arith(K("kp-add"), {
    pairs: [[-3, 5], [-7, -2], [8, -3], [-4, 4], [0, -6], [-12, 7]],
    compute: (a, b) => I(a + b),
    symbol: (a, b) => `${texInt(a)}+${texMid(b)}`,
    explain: addExplain,
    wrongs: (a, b, v) => [W(a - b, 1, "et_calc", "做成了减法"), W(-(Math.abs(a) + Math.abs(b)), 1, "et_sign", "符号取反"), W(Math.abs(a) + Math.abs(b), 1, "et_concept", "只加了绝对值"), W(v.n + 1, 1, "et_careless", "多了 1")],
    multiStem: "下列计算正确的有",
    multi: [
      { text: "$(-3)+5=2$", ok: true, note: "异号相加得 2" },
      { text: "$(-3)+5=-2$", ok: false, et: "et_sign", note: "符号应与 5 相同" },
      { text: "$(-6)+(-4)=-10$", ok: true, note: "同号相加仍为负" },
      { text: "$(-6)+(-4)=10$", ok: false, et: "et_concept", note: "同号相加不能变正" },
    ],
    multiExplain: "同号相加取同号；异号相加取绝对值较大者的符号。",
    solve4: (kp) => solve(kp, 4, "凌晨气温 -3℃，到中午上升 8℃。中午气温是多少？", "5℃", "-3+8=5。", ["上升写成加法", "算出 5", "写出单位"]),
    solve5: (kp) => solve(kp, 5, "向东 12 km 记为正，再向西 19 km。相对起点的位置怎样记？", "西侧 7 km，记作 -7 km", "12+(-19)=-7。", ["向西记作 -19", "算出 -7", "解释负号表示西侧"]),
  }));

  add("kp-sub", arith(K("kp-sub"), {
    pairs: [[5, -2], [-3, 4], [-6, -1], [0, -8], [7, 9], [-4, -9]],
    compute: (a, b) => I(a - b),
    symbol: (a, b) => `${texInt(a)}-${texMid(b)}`,
    explain: (a, b, v) => `减去一个数等于加上相反数：${texInt(a)}+${texMid(-b)}=${v.n}。`,
    wrongs: (a, b, v) => [W(a + b, 1, "et_formula", "没有改成加相反数"), W(-v.n || v.n + 3, 1, "et_sign", "符号取反"), W(b - a, 1, "et_reading", "被减数弄反"), W(v.n + 2, 1, "et_careless", "算术失误")],
    multiStem: "下列计算正确的有",
    multi: [
      { text: "$5-(-2)=7$", ok: true, note: "减去 -2 等于加 2" },
      { text: "$5-(-2)=3$", ok: false, et: "et_sign", note: "负号没有变成加" },
      { text: "$(-6)-(-1)=-5$", ok: true, note: "-6+1=-5" },
      { text: "$(-6)-(-1)=-7$", ok: false, et: "et_formula", note: "应加 1 而不是再减 1" },
    ],
    multiExplain: "减去一个数等于加上它的相反数。",
    solve4: (kp) => solve(kp, 4, "计算 20-(-6)，并说明减号怎样处理。", "26", "20-(-6)=20+6=26。", ["改写成加法", "加上 6", "得到 26"]),
    solve5: (kp) => solve(kp, 5, "最高 9℃，最低 -4℃。温差是多少？", "13℃", "9-(-4)=13。", ["列出 9-(-4)", "改成 9+4", "得到 13"]),
  }));

  add("kp-addmix", finish(K("kp-addmix"), [
    numericBlank(K("kp-addmix"), 1, "计算：(-3)+5-(-2)=", 4, 1, "统一成 -3+5+2=4。", [W(0, 1, "et_sign", "最后一个负号没有变成加"), W(6, 1, "et_calc", "重复加了一次"), W(-10, 1, "et_concept", "全部按负数相加")]),
    numericSingle(K("kp-addmix"), 1, "计算 8-3-2 的结果是", 3, 1, "8-3=5，5-2=3。", [W(7, 1, "et_calc", "顺序算错"), W(13, 1, "et_sign", "减号当成加号"), W(1, 1, "et_careless", "最后一步错")]),
    numericBlank(K("kp-addmix"), 2, "计算：(-7)-(-4)+(-1)=", -4, 1, "-7+4-1=-4。", [W(-12, 1, "et_sign", "减负号没有变号"), W(4, 1, "et_calc", "符号弄反"), W(-2, 1, "et_careless", "中间步骤失误")]),
    numericSingle(K("kp-addmix"), 2, "计算 0-(-5)-3 的结果是", 2, 1, "0+5-3=2。", [W(-8, 1, "et_sign", "第一项变号失败"), W(8, 1, "et_calc", "没有减 3"), W(-2, 1, "et_careless", "5-3 的符号错")]),
    numericSingle(K("kp-addmix"), 3, "计算 -2+(-3)-(-6)+1 的结果是", 2, 1, "-2-3+6+1=2。", [W(-12, 1, "et_sign", "所有符号都按负号"), W(6, 1, "et_calc", "漏了前面的负数"), W(0, 1, "et_careless", "抵消时数错")]),
    multi(K("kp-addmix"), 3, "下列计算正确的有", [
      { text: "$(-3)+5-(-2)=4$", ok: true, note: "-3+5+2=4" },
      { text: "$(-3)+5-(-2)=0$", ok: false, et: "et_sign", note: "减 -2 应加 2" },
      { text: "$6-9+1=-2$", ok: true, note: "6-9+1=-2" },
      { text: "$6-9+1=16$", ok: false, et: "et_calc", note: "不是把绝对值全加起来" },
    ], "减法可以改成加上相反数。"),
    solve(K("kp-addmix"), 4, "计算 (-12)+7-(-3)-4，写出统一成加法的过程。", "-6", "-12+7+3-4=-6。", ["两处减法改成加法", "合并正数和负数", "得到 -6"]),
    numericBlank(K("kp-addmix"), 4, "先加 -5，再减去 -2，相当于原数增加多少？", -3, 1, "-5+2=-3。", [W(-7, 1, "et_sign", "减去 -2 没有变成加 2"), W(3, 1, "et_sign", "整体符号反了"), W(-5, 1, "et_reading", "只看了第一步")]),
    solve(K("kp-addmix"), 5, "从海拔 2 m 下潜 9 m，再上升 4 m。此时海拔是多少？", "-3 m", "2-9+4=-3。", ["下潜用减法、上升用加法", "算出 2-9+4", "答出 -3 m"]),
  ]));

  add("kp-mul", arith(K("kp-mul"), {
    pairs: [[-3, 4], [-5, -2], [6, -3], [-4, 1], [7, -1], [-8, -3]],
    compute: (a, b) => I(a * b),
    symbol: (a, b) => `${texInt(a)}\\times ${texMid(b)}`,
    explain: (a, b, v) => `负数个数是 ${(a < 0 ? 1 : 0) + (b < 0 ? 1 : 0)}，积为 $${v.n}$。`,
    wrongs: (a, b, v) => [W(-v.n || v.n + 1, 1, "et_sign", "符号弄反"), W(a + b, 1, "et_formula", "做成了加法"), W(Math.abs(v.n) + 1, 1, "et_calc", "绝对值相乘后算错")],
    multiStem: "下列计算正确的有",
    multi: [
      { text: "$(-3)\\times(-4)=12$", ok: true, note: "两负得正" },
      { text: "$(-3)\\times(-4)=-12$", ok: false, et: "et_sign", note: "负负不得负" },
      { text: "$(-5)\\times 2=-10$", ok: true, note: "一负得负" },
      { text: "$(-5)\\times 0=-5$", ok: false, et: "et_concept", note: "与 0 相乘得 0" },
    ],
    multiExplain: "有一个因数是 0 则积为 0；否则看负因数个数。",
    solve4: (kp) => solve(kp, 4, "计算 (-6)×4×(-2)，说明符号。", "48", "先得 -24，再乘 -2 得 48。两个负数，积为正。", ["先算出 -24", "再乘 -2", "结果 48"]),
    solve5: (kp) => solve(kp, 5, "用“和为 0”说明 (-1)×(-1)=1。", "等于 1", "(-1)+1=0，两边同乘 -1，得 (-1)×(-1)+(-1)=0，所以乘积是 1。", ["写出 (-1)+1=0", "两边同乘 -1", "得出乘积是 1"]),
  }));

  add("kp-div", arith(K("kp-div"), {
    pairs: [[-12, 3], [-12, -3], [18, -6], [-20, 4], [24, -8], [-30, 5]],
    compute: (a, b) => I(a / b),
    symbol: (a, b) => `${texInt(a)}\\div ${texMid(b)}`,
    explain: (a, b, v) => `除法符号法则与乘法相同，商是 $${v.n}$。0 不能作除数。`,
    wrongs: (a, b, v) => [W(-v.n || v.n + 3, 1, "et_sign", "商的符号反了"), W(a * b, 1, "et_formula", "做成了乘法"), W(v.n + 2, 1, "et_careless", "商不正确")],
    multiStem: "下列计算正确的有",
    multi: [
      { text: "$(-12)\\div 3=-4$", ok: true, note: "一负，商为负" },
      { text: "$(-12)\\div 3=4$", ok: false, et: "et_sign", note: "商应为负" },
      { text: "$(-12)\\div(-3)=4$", ok: true, note: "两负，商为正" },
      { text: "$(-5)\\div 0=0$", ok: false, et: "et_condition", note: "除数不能为 0" },
    ],
    multiExplain: "0 不能作除数。",
    solve4: (kp) => solve(kp, 4, "计算 (-36)÷4÷(-3)。为什么结果是正数？", "3", "先得 -9，再除以 -3 得 3。两次负号，结果为正。", ["先算出 -9", "再除以 -3", "用符号法则解释"]),
    solve5: (kp) => solve(kp, 5, "计算 $6\\div\\left(-\\dfrac{2}{3}\\right)$。", "-9", "6×(-3/2)=-9。", ["写出倒数 -3/2", "除法改成乘法", "算出 -9"]),
  }));

  add("kp-pow", finish(K("kp-pow"), [
    numericBlank(K("kp-pow"), 1, "计算：$2^5=$", 32, 1, "5 个 2 相乘得 32。", [W(10, 1, "et_formula", "做成了 2×5"), W(25, 1, "et_calc", "算成了 5 的平方"), W(16, 1, "et_careless", "少乘一次")]),
    numericSingle(K("kp-pow"), 1, "(-2)^3 等于", -8, 1, "指数是奇数，结果为负。", [W(8, 1, "et_sign", "奇数次方应为负"), W(-6, 1, "et_formula", "做成了 -2×3"), W(6, 1, "et_calc", "符号和乘法都错")]),
    numericBlank(K("kp-pow"), 2, "计算：(-2)^4=", 16, 1, "偶数次方为正，2^4=16。", [W(-16, 1, "et_sign", "偶次方不是负数"), W(8, 1, "et_careless", "少乘一次"), W(-8, 1, "et_reading", "算成了立方")]),
    numericSingle(K("kp-pow"), 2, "52000=5.2×10^n，指数 n 是", 4, 1, "小数点移到 5 后面，移动了 4 位。", [W(5, 1, "et_careless", "多移了一位"), W(3, 1, "et_calc", "少移了一位"), W(2, 1, "et_reading", "只数了小数部分")]),
    numericSingle(K("kp-pow"), 3, "3^2×3 等于", 27, 1, "9×3=27。", [W(9, 1, "et_careless", "少乘了 3"), W(18, 1, "et_formula", "指数相加后算错"), W(6, 1, "et_concept", "底数和指数相加")]),
    multi(K("kp-pow"), 3, "下列计算正确的有", [
      { text: "$(-3)^2=9$", ok: true, note: "偶次方为正" },
      { text: "$(-3)^2=-9$", ok: false, et: "et_sign", note: "两个 -3 相乘为正" },
      { text: "$10^3=1000$", ok: true, note: "10 的立方是 1000" },
      { text: "$10^3=30$", ok: false, et: "et_formula", note: "乘方不是底数乘指数" },
    ], "负底数的偶次方为正，奇次方为负。"),
    solve(K("kp-pow"), 4, "比较 (-5)^2 与 -5^2，说明负号在不在乘方里。", "(-5)^2=25 更大，-5^2=-25", "有括号时底数是 -5；没有括号时只对 5 乘方，前面再取相反数。", ["算出 25", "算出 -25", "比较出前者更大"]),
    sciBlank(K("kp-pow"), 4, "用科学记数法表示 0.007。", 7, -3, "小数点向右移 3 位，指数是 -3。"),
    solve(K("kp-pow"), 5, "正方体棱长是 10^2 厘米。体积是多少？用科学记数法表示。", "$1\\times 10^{6}$ 立方厘米", "棱长 100，体积 100^3=10^6=1×10^6。", ["棱长是 100", "体积是 10^6", "写成 1×10^6"]),
  ]));

  add("kp-mix", finish(K("kp-mix"), [
    numericBlank(K("kp-mix"), 1, "计算：(-3)^2-4=", 5, 1, "先平方得 9，再 9-4=5。", [W(-13, 1, "et_sign", "把平方算成 -9"), W(13, 1, "et_calc", "做成了加法"), W(1, 1, "et_method", "先减后平方")]),
    numericSingle(K("kp-mix"), 1, "计算 2+(-3)×4 的结果是", -10, 1, "先乘得 -12，再 2-12=-10。", [W(-4, 1, "et_method", "先做了加法"), W(14, 1, "et_sign", "乘法符号错"), W(-14, 1, "et_calc", "2 也取了负")]),
    numericBlank(K("kp-mix"), 2, "计算：(-8)+4÷(-2)=", -10, 1, "先除得 -2，再 -8-2=-10。", [W(-2, 1, "et_method", "先加了 -8+4"), W(10, 1, "et_sign", "除法符号反了"), W(-6, 1, "et_calc", "除法做成减法")]),
    numericSingle(K("kp-mix"), 2, "计算 (-2)^3+6 的结果是", -2, 1, "-8+6=-2。", [W(14, 1, "et_sign", "立方算成正 8"), W(2, 1, "et_calc", "运算方向错"), W(-14, 1, "et_formula", "6 也取了相反数")]),
    numericSingle(K("kp-mix"), 3, "计算 (-1/2)×(-4)+(-3)^2 的结果是", 11, 1, "2+9=11。", [W(-7, 1, "et_sign", "平方算成负数"), W(7, 1, "et_calc", "2 和 9 相减"), W(13, 1, "et_careless", "加法算错")]),
    multi(K("kp-mix"), 3, "下列说法或计算正确的有", [
      { text: "有乘方时先算乘方", ok: true, note: "运算顺序" },
      { text: "$3+2\\times 4=20$", ok: false, et: "et_method", note: "应先乘，得 11" },
      { text: "$(-1)^2+1=2$", ok: true, note: "1+1=2" },
      { text: "有括号时仍先算括号外的乘方", ok: false, et: "et_method", note: "括号要先算" },
    ], "顺序是括号、乘方、乘除、加减。"),
    solve(K("kp-mix"), 4, "计算 (-2)^2×3-(-6)÷2。", "15", "4×3=12，(-6)÷2=-3，12-(-3)=15。", ["先处理乘方和除法", "得到 12 和 -3", "算出 15"]),
    numericBlank(K("kp-mix"), 4, "计算：-2^2+(-3)×(-1)=", -1, 1, "-2^2=-4，(-3)×(-1)=3，-4+3=-1。", [W(7, 1, "et_reading", "把 -2^2 当成 (-2)^2"), W(-7, 1, "et_sign", "乘法符号错"), W(1, 1, "et_calc", "-4+3 算反")]),
    solve(K("kp-mix"), 5, "计算 1/2 - (1/3)×(3/2)。为什么必须先算乘法？", "0", "先乘得 1/2，再相减得 0。若先减就会改变运算顺序。", ["指出先乘后减", "乘法得 1/2", "差为 0"]),
  ]));

  add("kp-approx", finish(K("kp-approx"), [
    numericSingle(K("kp-approx"), 1, "2.5 精确到个位是", 3, 1, "十分位是 5，向个位进 1，得 3。", [W(2, 1, "et_formula", "看到 5 却舍去"), W(5, 1, "et_careless", "把十分位当成结果"), W(25, 1, "et_reading", "没有取近似")]),
    numericBlank(K("kp-approx"), 1, "3.1416 精确到千分位，若写成三位小数，小数部分的千分位数字对应的数（以 0.001 为单位的整数，即 3142 表示 3.142）请直接填 3.142 对应的千分位近似值的 1000 倍再除回。为便于填写，本题答案按小数填写也可，标准数值是 3.142。请填这个近似数。", 3142, 1000, "万分位是 6，向千分位进 1，得 3.142。", [W(3141, 1000, "et_formula", "应入未入"), W(314, 100, "et_reading", "只精确到百分位"), W(3, 1, "et_careless", "精确到了个位")]),
    numericBlank(K("kp-approx"), 2, "9.96 精确到十分位。若结果是整数就填整数。", 10, 1, "百分位 6 使十分位 9 连续进位，得 10。", [W(9, 1, "et_careless", "直接砍去小数"), W(99, 10, "et_formula", "没有连续进位"), W(100, 1, "et_calc", "进位过头")]),
    numericSingle(K("kp-approx"), 2, "0.03050 有多少个有效数字？", 4, 1, "从 3 到末位 0，共 4 个。", [W(3, 1, "et_concept", "漏了末尾的 0"), W(5, 1, "et_concept", "把前导 0 也数了"), W(2, 1, "et_careless", "只数非零数字")]),
    single(K("kp-approx"), 3, "近似数 3.50 的有效数字有", "3 个", [
      { text: "2 个", errorType: "et_concept", note: "小数末尾的 0 要算" },
      { text: "4 个", errorType: "et_careless", note: "并没有 4 个数字" },
      { text: "1 个", errorType: "et_concept", note: "不只首位" },
    ], "3.50 从 3 到末尾 0 共 3 个有效数字。"),
    multi(K("kp-approx"), 3, "下列近似正确的有", [
      { text: "2.346 精确到百分位是 2.35", ok: true, note: "千分位 6 进 1" },
      { text: "2.344 精确到百分位是 2.35", ok: false, et: "et_formula", note: "千分位 4 应舍去，得 2.34" },
      { text: "下一位是 5 时向前进 1", ok: true, note: "四舍五入" },
      { text: "3.50 只有 2 个有效数字", ok: false, et: "et_concept", note: "末尾 0 也算，共 3 个" },
    ], "小于 5 舍去，大于或等于 5 进 1。"),
    solve(K("kp-approx"), 4, "把 2.346 分别精确到十分位和百分位。", "十分位 2.3，百分位 2.35", "看百分位 4 舍去得 2.3；看千分位 6 进 1 得 2.35。", ["得到 2.3", "得到 2.35", "说明舍或入"]),
    numericBlank(K("kp-approx"), 4, "4.05×10^3 中，有效数字有多少个？", 3, 1, "4.05 的三位都有效。", [W(4, 1, "et_concept", "把指数也数了"), W(2, 1, "et_careless", "漏了中间的 0"), W(1, 1, "et_reading", "只看首位")]),
    solve(K("kp-approx"), 5, "测量得 1.25 km，精确到 0.01 km。有效数字有几个？再精确到 0.1 km 是多少？", "3 个有效数字；精确到 0.1 km 是 1.3 km", "1、2、5 三个有效数字。百分位 5 进 1，得 1.3。", ["说出 3 个有效数字", "说明精确度", "四舍五入得 1.3"]),
  ]));

  add("kp-calc", finish(K("kp-calc"), [
    numericBlank(K("kp-calc"), 1, "把 19.8 和 5.1 分别看成最接近的整数后，估算积是", 100, 1, "20×5=100。精确值约 100.98。", [W(1000, 1, "et_careless", "多看了一个数量级"), W(25, 1, "et_calc", "把两个整数相加"), W(15, 1, "et_formula", "做成了减法")]),
    single(K("kp-calc"), 1, "48×21 较合理的估算是", "约 1000", [
      { text: "约 100", errorType: "et_careless", note: "50×20 已经是 1000" },
      { text: "约 10000", errorType: "et_calc", note: "多了一个数量级" },
      { text: "约 70", errorType: "et_formula", note: "估成了加法" },
    ], "48≈50，21≈20，积大约 1000。精确值是 1008。"),
    numericBlank(K("kp-calc"), 2, "3+4×5 应先算的那个积是", 20, 1, "先乘：4×5=20。", [W(7, 1, "et_method", "先算了 3+4"), W(60, 1, "et_calc", "三个数连乘"), W(12, 1, "et_careless", "4×5 算错")]),
    numericSingle(K("kp-calc"), 2, "(-15)+28 的精确结果是", 13, 1, "-15+28=13。估算可看成 -15+30=15，精确值是 13。", [W(43, 1, "et_sign", "负号当成了加"), W(-13, 1, "et_sign", "结果符号反了"), W(15, 1, "et_careless", "把估算值当成了精确值")]),
    numericSingle(K("kp-calc"), 3, "先算括号：(20-4)÷8 的结果是", 2, 1, "先得 16，再 16÷8=2。", [W(4, 1, "et_method", "没有先算括号"), W(16, 1, "et_careless", "只算了差"), W(8, 1, "et_calc", "除法算错")]),
    multi(K("kp-calc"), 3, "下列估算或顺序正确的有", [
      { text: "49×21 大约是 1000", ok: true, note: "50×20=1000" },
      { text: "49×21 大约是 70", ok: false, et: "et_formula", note: "这是加法的数量级" },
      { text: "有乘除时要先于加减", ok: true, note: "运算顺序" },
      { text: "估算可以代替精确计算写进答句且不必说明", ok: false, et: "et_reading", note: "估算用于检查，精确题仍要精确值" },
    ], "估算用来判断数量级，精确计算仍按运算顺序。"),
    solve(K("kp-calc"), 4, "计算 6+18÷3×2，并写出先算哪一步。", "18", "先从左到右做乘除：18÷3=6，6×2=12，再 6+12=18。", ["先算 18÷3", "再乘 2 得 12", "加 6 得 18"]),
    numericBlank(K("kp-calc"), 4, "98×11 的精确值是多少？可先估算再计算。", 1078, 1, "100×11=1100，少算的 2×11=22，1100-22=1078。", [W(1100, 1, "et_careless", "停在估算"), W(1089, 1, "et_calc", "99×11 的结果"), W(978, 1, "et_calc", "减法方向错")]),
    solve(K("kp-calc"), 5, "小鲤估计 3.9×5.2 约是 20。请给出估算过程，并判断这个估计是否合理。精确值是 20.28。", "约 4×5=20，估计合理", "3.9≈4，5.2≈5，积约 20。精确值 20.28，估计合理。", ["两个因数取整", "得到约 20", "与 20.28 比较并下结论"]),
  ]));

  add("kp-alg", finish(K("kp-alg"), [
    polyBlank(K("kp-alg"), 1, "每支笔 x 元，买 3 支，再加 5 元笔记本。总价的代数式是", "3x+5", "3 支是 3x，再加上 5，得 3x+5。"),
    numericSingle(K("kp-alg"), 1, "n+4 比 n 大多少？", 4, 1, "(n+4)-n=4，与 n 的具体值无关。", [W(1, 1, "et_careless", "只看成了加 1"), W(8, 1, "et_calc", "把 4 又乘了 2"), W(0, 1, "et_concept", "误以为字母相减后没有剩下常数")]),
    polyBlank(K("kp-alg"), 2, "长方形长 x，宽比长短 2。面积用 x 表示（展开成最简多项式）。", "x^2-2x", "宽是 x-2，面积 x(x-2)=x^2-2x。"),
    single(K("kp-alg"), 2, "“一个数的 2 倍少 3”用字母 x 表示是", "$2x-3$", [
      { text: "$2(x-3)$", errorType: "et_reading", note: "这是 2 倍的（x-3）" },
      { text: "$x^2-3$", errorType: "et_formula", note: "2 倍不是平方" },
      { text: "$3-2x$", errorType: "et_sign", note: "少 3 应写在减号后面" },
    ], "2 倍是 2x，再少 3 是 2x-3。"),
    numericSingle(K("kp-alg"), 3, "设路程 s=vt。v=4，t=3 时路程是", 12, 1, "s=4×3=12。", [W(7, 1, "et_formula", "做成了加法"), W(1, 1, "et_calc", "做成了减法"), W(43, 1, "et_careless", "把两个数拼在一起")]),
    multi(K("kp-alg"), 3, "下列代数式与文字相符的有", [
      { text: "x 的一半是 x/2", ok: true, note: "一半就是除以 2" },
      { text: "x 的一半是 2/x", ok: false, et: "et_formula", note: "这是 2 除以 x" },
      { text: "比 x 大 1 的数是 x+1", ok: true, note: "大 1 用加法" },
      { text: "比 x 大 1 的数是 1-x", ok: false, et: "et_sign", note: "减 x 不是比 x 大" },
    ], "列代数式要先看“倍、分、多、少”各对应哪种运算。"),
    solve(K("kp-alg"), 4, "一件商品标价 x 元，打八折后再减 5 元。写出实付金额的代数式。", "$0.8x-5$", "八折是 0.8x，再减 5。", ["八折写成 0.8x", "再减 5", "写成 0.8x-5"]),
    polyBlank(K("kp-alg"), 4, "正方形边长是 x+1。周长展开成最简多项式。", "4x+4", "4(x+1)=4x+4。"),
    solve(K("kp-alg"), 5, "甲每小时走 x 千米，乙比甲每小时多走 2 千米。两人同时走 3 小时，一共走多少千米？用含 x 的式子表示。", "$6x+6$", "乙的速度是 x+2，两人一小时共 2x+2，三小时是 3(2x+2)=6x+6。", ["乙的速度 x+2", "两人速度和 2x+2", "乘 3 得 6x+6"]),
  ]));

  add("kp-algval", finish(K("kp-algval"), [
    numericBlank(K("kp-algval"), 1, "当 x=3 时，2x+1 的值是", 7, 1, "2×3+1=7。", [W(6, 1, "et_careless", "忘了加 1"), W(5, 1, "et_calc", "只加了系数"), W(8, 1, "et_calc", "乘法算错")]),
    numericSingle(K("kp-algval"), 1, "当 x=-2 时，x+5 的值是", 3, 1, "-2+5=3。", [W(-7, 1, "et_sign", "做成了减法"), W(7, 1, "et_sign", "忽略了负号"), W(-3, 1, "et_calc", "5-2 的符号错")]),
    numericBlank(K("kp-algval"), 2, "当 x=-1 时，x^2-3 的值是", -2, 1, "(-1)^2-3=1-3=-2。", [W(-4, 1, "et_sign", "把平方算成 -1"), W(2, 1, "et_calc", "1-3 的符号反了"), W(4, 1, "et_formula", "先减再平方")]),
    numericSingle(K("kp-algval"), 2, "当 a=4、b=-1 时，a+2b 的值是", 2, 1, "4+2×(-1)=2。", [W(6, 1, "et_sign", "2b 算成了正 2"), W(5, 1, "et_calc", "只加了 b 一次"), W(8, 1, "et_formula", "把系数都加到 a 上")]),
    numericSingle(K("kp-algval"), 3, "当 x=2 时，(x-1)^2+x 的值是", 3, 1, "(1)^2+2=3。", [W(1, 1, "et_careless", "忘了再加 x"), W(5, 1, "et_calc", "括号算成了 3"), W(6, 1, "et_method", "先加后平方")]),
    multi(K("kp-algval"), 3, "下列求值正确的有", [
      { text: "x=0 时，3x+2=2", ok: true, note: "3×0+2=2" },
      { text: "x=0 时，3x+2=0", ok: false, et: "et_careless", note: "常数项还在" },
      { text: "x=-3 时，-x=3", ok: true, note: "相反数是 3" },
      { text: "x=-3 时，-x=-3", ok: false, et: "et_sign", note: "负负得正" },
    ], "代入后按有理数运算顺序计算。"),
    solve(K("kp-algval"), 4, "已知 y=2x-5。求 x=-1 和 x=4 时的 y。", "x=-1 时 y=-7；x=4 时 y=3", "2×(-1)-5=-7，2×4-5=3。", ["代入 -1 得 -7", "代入 4 得 3", "两个结果都写出"]),
    numericBlank(K("kp-algval"), 4, "当 x=1/2 时，4x-1 的值是", 1, 1, "4×1/2-1=1。", [W(2, 1, "et_calc", "4×1/2 算成 2 后没有减 1 的方向错"), W(0, 1, "et_careless", "减过了"), W(3, 1, "et_formula", "4+1/2 再减")]),
    solve(K("kp-algval"), 5, "代数式 2a-b 中，a=-2，b=-3。求值并说明两处符号。", "值是 -1", "2×(-2)-(-3)=-4+3=-1。", ["2a=-4", "减去 -3 变成加 3", "得到 -1"]),
  ]));

  add("kp-mono", finish(K("kp-mono"), [
    numericBlank(K("kp-mono"), 1, "单项式 -5x^2y 的次数是", 3, 1, "x 的指数 2 加 y 的指数 1，次数是 3。", [W(2, 1, "et_careless", "只看了 x 的指数"), W(5, 1, "et_concept", "把系数当成次数"), W(-3, 1, "et_sign", "次数不为负")]),
    numericSingle(K("kp-mono"), 1, "单项式 -5x^2y 的系数是", -5, 1, "数字因数 -5 是系数。", [W(5, 1, "et_sign", "漏了负号"), W(2, 1, "et_reading", "把指数当成系数"), W(-1, 1, "et_concept", "系数不是 -1")]),
    numericBlank(K("kp-mono"), 2, "多项式 3x^2-2x+1 的次数是", 2, 1, "最高次项是 3x^2，次数是 2。", [W(3, 1, "et_concept", "把项数当成次数"), W(1, 1, "et_careless", "看了最低次"), W(5, 1, "et_calc", "把指数相加")]),
    numericSingle(K("kp-mono"), 2, "多项式 3x^2-2x+1 有几项？", 3, 1, "3x^2、-2x、1 共 3 项。", [W(2, 1, "et_careless", "漏了常数项"), W(6, 1, "et_concept", "把系数加起来"), W(1, 1, "et_reading", "只看了第一项")]),
    single(K("kp-mono"), 3, "把 2x-x^2+3 按 x 的降幂排列是", "$-x^2+2x+3$", [
      { text: "$2x-x^2+3$", errorType: "et_method", note: "这还不是降幂" },
      { text: "$3+2x-x^2$", errorType: "et_reading", note: "这是升幂" },
      { text: "$-x^2+3+2x$", errorType: "et_careless", note: "一次项和常数项的顺序不对" },
    ], "降幂是指数从高到低：二次、一次、常数。"),
    multi(K("kp-mono"), 3, "下列说法正确的有", [
      { text: "单独一个数也是单项式", ok: true, note: "次数看作 0" },
      { text: "x/2 不是单项式", ok: false, et: "et_concept", note: "它等于 (1/2)x，是单项式" },
      { text: "1/x 不是整式", ok: true, note: "分母含字母，是分式" },
      { text: "多项式至少有三项", ok: false, et: "et_concept", note: "两项也可以是多项式" },
    ], "整式包括单项式和多项式。字母在分母里就不是整式。"),
    solve(K("kp-mono"), 4, "指出 4x^3y 的系数和次数，并说明次数怎样数。", "系数 4，次数 4", "系数是数字因数 4。次数是各字母指数之和 3+1=4。", ["写出系数 4", "指数 3 和 1 相加", "次数是 4"]),
    numericBlank(K("kp-mono"), 4, "单项式 7 的次数是", 0, 1, "非零常数的次数是 0。", [W(7, 1, "et_concept", "把本身当成次数"), W(1, 1, "et_careless", "当成了一次"), W(-1, 1, "et_formula", "次数不为负")]),
    solve(K("kp-mono"), 5, "把 -2x+x^3-5+4x^2 按 x 降幂排列，并指出它是几次几项式。", "三次四项式：$x^3+4x^2-2x-5$", "最高次数是 3，共 4 项。", ["按降幂排列", "指出三次", "指出四项"]),
  ]));

  add("kp-like", finish(K("kp-like"), [
    polyBlank(K("kp-like"), 1, "合并同类项：3x+2x", "5x", "系数 3+2=5，字母不变。"),
    numericSingle(K("kp-like"), 1, "合并 4x-x 后，x 的系数是", 3, 1, "4 与 -1 相加得 3。", [W(4, 1, "et_careless", "没有减去 1"), W(5, 1, "et_sign", "把减号当成加号"), W(-3, 1, "et_sign", "系数符号反了")]),
    polyBlank(K("kp-like"), 2, "合并同类项：2x+3y-x+y", "x+4y", "x 的系数 2-1=1，y 的系数 3+1=4。"),
    numericSingle(K("kp-like"), 2, "3x^2 与 -x^2 合并后，x^2 的系数是", 2, 1, "3+(-1)=2。", [W(4, 1, "et_sign", "减号当成加"), W(-3, 1, "et_calc", "系数算错"), W(3, 1, "et_careless", "没有合并")]),
    single(K("kp-like"), 3, "与 2xy 是同类项的是", "$-xy$", [
      { text: "$2x$", errorType: "et_concept", note: "缺少 y" },
      { text: "$xy^2$", errorType: "et_concept", note: "y 的指数不同" },
      { text: "$2+xy$", errorType: "et_reading", note: "这是多项式，不是一个项" },
    ], "同类项的字母相同，相同字母的指数也相同。"),
    multi(K("kp-like"), 3, "下列合并正确的有", [
      { text: "$5a-2a=3a$，用 x 写就是 $5x-2x=3x$", ok: true, note: "系数相减" },
      { text: "$2x+3y=5xy$", ok: false, et: "et_concept", note: "不是同类项，不能合并成一项" },
      { text: "$x^2+x^2=2x^2$", ok: true, note: "同类项系数相加" },
      { text: "$x^2+x^2=x^4$", ok: false, et: "et_formula", note: "合并不是把指数相加" },
    ], "只有同类项才能合并，合并时指数不变。"),
    solve(K("kp-like"), 4, "合并同类项：3x-2y+x+5y-4。写出按字母整理后的结果。", "$4x+3y-4$", "x 的系数 3+1=4，y 的系数 -2+5=3，常数 -4。", ["合并 x 得 4x", "合并 y 得 3y", "保留常数 -4"]),
    polyBlank(K("kp-like"), 4, "合并同类项：x^2+2x-3x^2+x", "-2x^2+3x", "x^2 的系数 1-3=-2，x 的系数 2+1=3。"),
    solve(K("kp-like"), 5, "说明为什么 2x 与 2x^2 不能合并，并把 2x+2x^2-x 化简。", "不能合并；结果是 $2x^2+x$", "字母相同但指数不同，不是同类项。2x-x=x，二次项仍是 2x^2。", ["指出指数不同", "合并一次项得 x", "结果 2x^2+x"]),
  ]));

  add("kp-paren", finish(K("kp-paren"), [
    polyBlank(K("kp-paren"), 1, "去括号并化简：2(x+3)", "2x+6", "分配律：2x+6。"),
    single(K("kp-paren"), 1, "-(x-4) 去括号后是", "$-x+4$", [
      { text: "$-x-4$", errorType: "et_sign", note: "-4 也要变号" },
      { text: "$x-4$", errorType: "et_reading", note: "括号前的负号不能丢掉" },
      { text: "$x+4$", errorType: "et_sign", note: "第一项没有变号" },
    ], "括号前是负号，两项都要变号。"),
    polyBlank(K("kp-paren"), 2, "化简：3(x-1)-(x+2)", "2x-5", "3x-3-x-2=2x-5。"),
    numericSingle(K("kp-paren"), 2, "化简 2(x-1)-2x 后的常数项是", -2, 1, "2x-2-2x=-2。", [W(2, 1, "et_sign", "去括号没有变号"), W(0, 1, "et_calc", "常数被消掉了"), W(-1, 1, "et_careless", "只看了括号里的 -1")]),
    single(K("kp-paren"), 3, "-(2x-5) 去括号后是", "$-2x+5$", [
      { text: "$-2x-5$", errorType: "et_sign", note: "-5 也要变号" },
      { text: "$2x-5$", errorType: "et_reading", note: "括号前的负号不能丢掉" },
      { text: "$-2x+10$", errorType: "et_calc", note: "5 没有被乘以 -1 以外的数" },
    ], "括号前是负号时，去掉括号要改变每一项的符号。"),
    multi(K("kp-paren"), 3, "下列化简正确的有", [
      { text: "$2(x-3)=2x-6$", ok: true, note: "分配律" },
      { text: "$2(x-3)=2x-3$", ok: false, et: "et_formula", note: "3 也要乘 2" },
      { text: "$-(x+1)=-x-1$", ok: true, note: "两项都变号" },
      { text: "$-(x+1)=-x+1$", ok: false, et: "et_sign", note: "+1 应变为 -1" },
    ], "分配律和变号都要作用到括号里的每一项。"),
    solve(K("kp-paren"), 4, "化简 4(x-2)-2(x-5)。", "$2x+2$", "4x-8-2x+10=2x+2。", ["展开 4(x-2)", "展开 -2(x-5) 时变号", "合并得 2x+2"]),
    polyBlank(K("kp-paren"), 4, "化简：(x+1)-(2x-3)+(x-4)", "0", "x+1-2x+3+x-4=0。常数 1+3-4=0，x 的系数 1-2+1=0。"),
    solve(K("kp-paren"), 5, "一个长方形长是 x+2，宽是 x-1。用去括号的方法求周长的最简式。", "$4x+2$", "周长 2[(x+2)+(x-1)]=2(2x+1)=4x+2。", ["先求长加宽 2x+1", "再乘 2", "得到 4x+2"]),
  ]));
}
