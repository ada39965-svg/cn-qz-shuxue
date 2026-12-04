import { arith, exactBlank, finish, multi, numericBlank, numericSingle, piBlank, polyBlank, sciBlank, single, solve, texInt, texMid, W } from "../factory.js";

const I = (n) => ({ n, d: 1 });

function explainAdd(a, b, v) {
  if (a === 0 || b === 0) return `一个数与 0 相加仍得这个数，结果是 $${v.n}$。`;
  const same = (a > 0 && b > 0) || (a < 0 && b < 0);
  if (same) return `同号相加，符号不变，绝对值相加，结果是 $${v.n}$。`;
  return `异号相加，取绝对值较大者的符号，绝对值相减，结果是 $${v.n}$。`;
}

export function buildEarly(kpById, add) {
  const K = (id) => {
    const kp = kpById[id];
    if (!kp) throw new Error(`缺少知识点 ${id}`);
    return kp;
  };

  add("kp-p-int", finish(K("kp-p-int"), [
    numericBlank(K("kp-p-int"), 1, "计算：$36+27=$", 63, 1, "个位 6+7=13，写 3 进 1；十位 3+2+1=6，得 63。", [W(53, 1, "et_careless", "漏了进位"), W(9, 1, "et_reading", "做成了减法"), W(73, 1, "et_calc", "十位算错")]),
    numericSingle(K("kp-p-int"), 1, "计算 $80-47$ 的结果是", 33, 1, "退位后 10-7=3，十位 7-4=3，得 33。", [W(47, 1, "et_calc", "只减了个位"), W(127, 1, "et_concept", "做成了加法"), W(43, 1, "et_careless", "退位错误")]),
    numericBlank(K("kp-p-int"), 2, "计算：$14\\times 6=$", 84, 1, "14×6=84。", [W(74, 1, "et_calc", "进位错误"), W(20, 1, "et_formula", "做成了加法"), W(42, 1, "et_careless", "少乘了一部分")]),
    numericSingle(K("kp-p-int"), 2, "计算 $72\\div 8$ 的结果是", 9, 1, "因为 8×9=72，所以商是 9。", [W(8, 1, "et_careless", "商小了 1"), W(64, 1, "et_calc", "运算类型弄错"), W(80, 1, "et_calc", "把除数加到了被除数上")]),
    numericSingle(K("kp-p-int"), 3, "计算 $3+4\\times 5$ 的结果是", 23, 1, "先乘后加：4×5=20，3+20=23。", [W(35, 1, "et_method", "先算了 3+4"), W(60, 1, "et_formula", "三个数连乘"), W(12, 1, "et_calc", "只算了乘法的一部分")]),
    multi(K("kp-p-int"), 3, "下列计算正确的有", [
      { text: "$27+36=63$", ok: true, note: "27+36=63" },
      { text: "$27+36=53$", ok: false, et: "et_careless", note: "进位漏了，正确是 63" },
      { text: "$15\\times 4=60$", ok: true, note: "15×4=60" },
      { text: "$15\\times 4=45$", ok: false, et: "et_calc", note: "15×3 才是 45" },
    ], "整数加减要处理进位退位，乘法先算积。"),
    solve(K("kp-p-int"), 4, "丰泽区一个图书角有故事书 36 本，科普书比故事书多 18 本。两种书一共有多少本？", "$90$ 本", "科普书 $36+18=54$ 本，合计 $36+54=90$ 本。", ["求出科普书 54 本", "与 36 相加", "答出 90 本"]),
    numericBlank(K("kp-p-int"), 4, "计算：$(12-4)\\times 3=$", 24, 1, "先算括号 12-4=8，再 8×3=24。", [W(32, 1, "et_method", "没有先算括号"), W(8, 1, "et_careless", "只算了差"), W(36, 1, "et_calc", "乘法算错")]),
    solve(K("kp-p-int"), 5, "惠安县某班要完成 240 道练习，已经做了 8 组、每组 18 道。还剩多少道？", "$96$ 道", "已完成 $8\\times 18=144$ 道，还剩 $240-144=96$ 道。", ["算出已完成 144 道", "用 240 去减", "答出还剩 96 道"]),
  ]));

  add("kp-p-frac", finish(K("kp-p-frac"), [
    numericBlank(K("kp-p-frac"), 1, "计算：$\\dfrac{1}{4}+\\dfrac{2}{4}=$", 3, 4, "同分母相加，分母不变，分子 1+2=3，得 3/4。", [W(3, 8, "et_concept", "把分母也加了"), W(2, 4, "et_calc", "分子没有相加"), W(1, 2, "et_careless", "约分方向错了")]),
    numericSingle(K("kp-p-frac"), 1, "计算 $\\dfrac{3}{5}-\\dfrac{1}{5}$ 的结果是", 2, 5, "分子 3-1=2，分母仍是 5。", [W(4, 5, "et_calc", "做成了加法"), W(2, 1, "et_concept", "分母也减了"), W(1, 5, "et_careless", "分子算成 1")]),
    numericBlank(K("kp-p-frac"), 2, "计算：$\\dfrac{1}{2}+\\dfrac{1}{3}=$", 5, 6, "通分：3/6+2/6=5/6。", [W(2, 5, "et_concept", "分子分母分别相加"), W(1, 6, "et_calc", "通分后分子加错"), W(1, 5, "et_formula", "通分母用错")]),
    numericSingle(K("kp-p-frac"), 2, "计算 $\\dfrac{2}{3}\\times\\dfrac{3}{5}$ 的结果是", 2, 5, "先约去 3，得 2/5。", [W(5, 6, "et_concept", "做成了加法通分"), W(6, 8, "et_calc", "分子分母都乘错"), W(3, 5, "et_careless", "约分后分子留错")]),
    numericSingle(K("kp-p-frac"), 3, "计算 $\\dfrac{3}{4}\\div\\dfrac{1}{2}$ 的结果是", 3, 2, "除以分数等于乘倒数：3/4×2=3/2。", [W(3, 8, "et_formula", "没有取倒数"), W(1, 2, "et_calc", "只把分母相除"), W(4, 3, "et_careless", "把结果取了倒数")]),
    multi(K("kp-p-frac"), 3, "下列计算正确的有", [
      { text: "$\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{5}{6}$", ok: true, note: "通分后 3/6+2/6" },
      { text: "$\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{2}{5}$", ok: false, et: "et_concept", note: "不能把分子、分母分别相加" },
      { text: "$\\dfrac{2}{3}\\times\\dfrac{3}{4}=\\dfrac{1}{2}$", ok: true, note: "约分后是 1/2" },
      { text: "$\\dfrac{2}{3}\\times\\dfrac{3}{4}=\\dfrac{5}{7}$", ok: false, et: "et_formula", note: "乘法不是分子分母分别相加" },
    ], "异分母相加先通分；相乘是分子乘分子、分母乘分母。"),
    solve(K("kp-p-frac"), 4, "一块布用去 $\\dfrac{1}{3}$，又用去 $\\dfrac{1}{4}$。一共用去几分之几？", "$\\dfrac{7}{12}$", "通分得 4/12+3/12=7/12。", ["通分成 12 为分母", "分子相加得 7", "答出 7/12"]),
    numericBlank(K("kp-p-frac"), 4, "计算：$\\dfrac{5}{6}-\\dfrac{1}{2}=$", 1, 3, "5/6-3/6=2/6=1/3。", [W(4, 4, "et_concept", "分子分母分别相减"), W(1, 2, "et_calc", "减数没有通分"), W(5, 3, "et_careless", "分母用错")]),
    solve(K("kp-p-frac"), 5, "一瓶果汁 $\\dfrac{3}{4}$ 升，平均分给 6 人。每人多少升？", "$\\dfrac{1}{8}$ 升", "3/4÷6=3/4×1/6=1/8。", ["写成除以 6", "化为乘 1/6", "算出 1/8 升"]),
  ]));

  add("kp-p-dec", finish(K("kp-p-dec"), [
    numericBlank(K("kp-p-dec"), 1, "计算：$1.5+2.3=$", 38, 10, "小数点对齐，1.5+2.3=3.8。", [W(38, 100, "et_careless", "小数点多移了一位"), W(4, 1, "et_calc", "只粗加了整数"), W(28, 10, "et_calc", "十分位进位错")]),
    numericSingle(K("kp-p-dec"), 1, "计算 $5-1.25$ 的结果是", 375, 100, "5.00-1.25=3.75。", [W(425, 100, "et_calc", "退位错误"), W(625, 100, "et_reading", "做成了加法"), W(375, 10, "et_careless", "小数点位置错")]),
    numericBlank(K("kp-p-dec"), 2, "计算：$0.4\\times 0.3=$", 12, 100, "4×3=12，共两位小数，积是 0.12。", [W(12, 10, "et_careless", "小数位数少了 1 位"), W(12, 1, "et_concept", "没有点小数点"), W(7, 10, "et_formula", "做成了加法")]),
    numericSingle(K("kp-p-dec"), 2, "计算 $1.2\\div 0.3$ 的结果是", 4, 1, "同时乘 10 后，12÷3=4。", [W(4, 10, "et_careless", "商的小数点错了"), W(36, 10, "et_formula", "做成了乘法"), W(15, 10, "et_calc", "商算错")]),
    numericSingle(K("kp-p-dec"), 3, "计算 $2.5\\times 0.4$ 的结果是", 1, 1, "25×4=100，两位小数，积是 1。", [W(10, 1, "et_careless", "小数点少移一位"), W(1, 10, "et_calc", "多留了一位小数"), W(9, 1, "et_calc", "按加法估算当成了精确值")]),
    multi(K("kp-p-dec"), 3, "下列计算正确的有", [
      { text: "$0.6+0.25=0.85$", ok: true, note: "0.60+0.25=0.85" },
      { text: "$0.6+0.25=0.31$", ok: false, et: "et_calc", note: "这是减法的结果" },
      { text: "$1.2\\times 0.5=0.6$", ok: true, note: "两位小数，积是 0.60" },
      { text: "$1.2\\times 0.5=6$", ok: false, et: "et_careless", note: "小数点少移了一位" },
    ], "小数加减要对齐小数点；乘法先按整数乘，再点上原来的小数位数。"),
    solve(K("kp-p-dec"), 4, "练习本每本 1.6 元，买 4 本，付 10 元。应找回多少元？", "$3.6$ 元", "应付 1.6×4=6.4 元，找回 10-6.4=3.6 元。", ["算出应付 6.4 元", "用 10 去减", "答出 3.6 元"]),
    numericBlank(K("kp-p-dec"), 4, "计算：$3.6\\div 0.12=$", 30, 1, "同时扩大 100 倍：360÷12=30。", [W(3, 1, "et_careless", "商的小数点错了"), W(300, 1, "et_calc", "扩大倍数弄错"), W(12, 1, "et_reading", "被除数和除数弄反")]),
    solve(K("kp-p-dec"), 5, "绳子长 2.4 米，剪去 0.75 米，剩下的平均分成 3 段。每段多长？", "$0.55$ 米", "剩下 2.4-0.75=1.65 米，每段 1.65÷3=0.55 米。", ["算出剩下 1.65 米", "再除以 3", "答出 0.55 米"]),
  ]));

  add("kp-p-percent", finish(K("kp-p-percent"), [
    numericBlank(K("kp-p-percent"), 1, "200 的 $15\\%$ 是多少？", 30, 1, "200×0.15=30。", [W(15, 1, "et_reading", "只写了百分号前的数"), W(300, 1, "et_formula", "把百分数当成整数去乘"), W(3, 1, "et_careless", "小数点位置错")]),
    numericSingle(K("kp-p-percent"), 1, "把 0.25 化成百分数，百分号前的数是", 25, 1, "0.25=25%。填 25。", [W(25, 100, "et_concept", "写成了分数而不是百分号前的数"), W(4, 1, "et_formula", "取了倒数"), W(250, 1, "et_careless", "小数点多移了一位")]),
    numericBlank(K("kp-p-percent"), 2, "原价 80 元，打八折后是多少元？", 64, 1, "八折是 80%，80×0.8=64。", [W(16, 1, "et_reading", "求成了便宜的钱"), W(72, 1, "et_calc", "按九折计算"), W(80, 1, "et_careless", "没有打折")]),
    numericSingle(K("kp-p-percent"), 2, "40 是 200 的百分之几？填百分号前的数。", 20, 1, "40÷200=0.2=20%。", [W(5, 1, "et_formula", "两个数的位置弄反"), W(40, 1, "et_reading", "直接把 40 当成百分数"), W(2, 1, "et_careless", "没有化成百分数")]),
    numericSingle(K("kp-p-percent"), 3, "原价 100 元，先涨 10% 再降 10%，现价是", 99, 1, "涨后 110 元，再乘 0.9 得 99 元。", [W(100, 1, "et_concept", "误以为涨跌同一个百分数后价格不变"), W(90, 1, "et_calc", "只做了降价"), W(110, 1, "et_reading", "只做了涨价")]),
    multi(K("kp-p-percent"), 3, "下列说法正确的有", [
      { text: "$\\dfrac{1}{4}=25\\%$", ok: true, note: "1/4=0.25=25%" },
      { text: "$\\dfrac{1}{4}=4\\%$", ok: false, et: "et_formula", note: "1/4 不是 4%" },
      { text: "打九折就是按原价的 90% 出售", ok: true, note: "九折即 90%" },
      { text: "打九折就是降价 90%", ok: false, et: "et_concept", note: "打九折只降了 10%" },
    ], "折扣表示现价占原价的成数。"),
    solve(K("kp-p-percent"), 4, "南安市某班 40 人中有 18 人参加合唱团。参加的人数占全班的百分之几？", "$45\\%$", "18÷40=0.45=45%。", ["用 18 除以 40", "化成百分数", "写出 45%"]),
    numericBlank(K("kp-p-percent"), 4, "完成了 35%，还剩百分之几？填百分号前的数。", 65, 1, "100-35=65。", [W(35, 1, "et_reading", "写成了已完成的部分"), W(75, 1, "et_calc", "减法算错"), W(65, 100, "et_concept", "写成了分数")]),
    solve(K("kp-p-percent"), 5, "苹果 50 千克，先卖出 20%，再卖出剩下的 25%。还剩多少千克？", "$30$ 千克", "第一次剩 40 千克，再卖出 10 千克，还剩 30 千克。", ["第一次卖出后剩 40 千克", "再卖出剩下的 25%", "答出 30 千克"]),
  ]));

  add("kp-p-ratio", finish(K("kp-p-ratio"), [
    numericBlank(K("kp-p-ratio"), 1, "把 12:18 化成最简整数比后，前项是", 2, 1, "同除以 6 得 2:3，前项是 2。", [W(6, 1, "et_careless", "公因数没有除尽"), W(3, 1, "et_reading", "写成了后项"), W(12, 1, "et_method", "没有化简")]),
    numericSingle(K("kp-p-ratio"), 1, "比值 6:3 等于", 2, 1, "前项除以后项：6÷3=2。", [W(1, 2, "et_formula", "前后项弄反"), W(3, 1, "et_calc", "做成了减法"), W(9, 1, "et_calc", "做成了加法")]),
    numericBlank(K("kp-p-ratio"), 2, "按 2:3 分配 40 本练习本，甲占 2 份。甲分到多少本？", 16, 1, "每份 40÷5=8 本，甲得 16 本。", [W(24, 1, "et_reading", "算成了乙的本数"), W(8, 1, "et_careless", "只算了一份"), W(20, 1, "et_formula", "平均分了")]),
    numericSingle(K("kp-p-ratio"), 2, "比例 2:3=8:x 中，x 等于", 12, 1, "2x=24，x=12。", [W(6, 1, "et_formula", "比例基本性质用反"), W(16, 1, "et_calc", "8 又乘了 2"), W(3, 1, "et_reading", "抄了比的后项")]),
    numericSingle(K("kp-p-ratio"), 3, "比例尺 1:5000，图上 3 厘米表示实际多少米？", 150, 1, "1 厘米表示 50 米，3 厘米表示 150 米。", [W(15000, 1, "et_careless", "没有把厘米换成米"), W(15, 1, "et_calc", "把 5000 厘米当成 5 米"), W(5000, 1, "et_reading", "没有乘图上距离")]),
    multi(K("kp-p-ratio"), 3, "下列说法正确的有", [
      { text: "4:6 与 2:3 的比值相等", ok: true, note: "都等于 2/3" },
      { text: "4:6=6:4", ok: false, et: "et_concept", note: "前后项对调后比值变成倒数" },
      { text: "比值是前项除以后项所得的商", ok: true, note: "这是比值的定义" },
      { text: "比的后项可以是 0", ok: false, et: "et_condition", note: "后项相当于除数，不能为 0" },
    ], "化简比不改变比值；后项不能为 0。"),
    solve(K("kp-p-ratio"), 4, "浓缩汁与水的比是 1:4，要配制 500 毫升。需要浓缩汁多少毫升？", "$100$ 毫升", "总份数 5，每份 100 毫升，浓缩汁 100 毫升。", ["总份数是 5", "每份 100 毫升", "答出浓缩汁 100 毫升"]),
    numericBlank(K("kp-p-ratio"), 4, "已知 x:6=3:9，则 x=", 2, 1, "9x=18，x=2。", [W(18, 1, "et_careless", "没有再除以 9"), W(4, 1, "et_calc", "比例算错"), W(1, 1, "et_formula", "用差不变来做")]),
    solve(K("kp-p-ratio"), 5, "照片长与宽之比是 3:2，宽是 8 厘米。面积是多少平方厘米？", "$96$ 平方厘米", "长是 8×3/2=12 厘米，面积 12×8=96。", ["求出长为 12 厘米", "长乘宽", "答出 96 平方厘米"]),
  ]));

  add("kp-p-rect", finish(K("kp-p-rect"), [
    numericBlank(K("kp-p-rect"), 1, "长 8 厘米、宽 5 厘米的长方形，周长是多少厘米？", 26, 1, "2×(8+5)=26。", [W(40, 1, "et_formula", "求成了面积"), W(13, 1, "et_careless", "忘了乘 2"), W(21, 1, "et_calc", "只加了三条边")]),
    numericSingle(K("kp-p-rect"), 1, "长 8 厘米、宽 5 厘米的长方形，面积是", 40, 1, "8×5=40。", [W(26, 1, "et_formula", "求成了周长"), W(13, 1, "et_calc", "把长和宽相加"), W(80, 1, "et_careless", "多乘了 2")]),
    numericBlank(K("kp-p-rect"), 2, "边长 6 厘米的正方形，面积是多少平方厘米？", 36, 1, "6×6=36。", [W(24, 1, "et_formula", "求成了周长"), W(12, 1, "et_calc", "只乘了 2"), W(6, 1, "et_reading", "把边长当成面积")]),
    numericSingle(K("kp-p-rect"), 2, "边长 6 厘米的正方形，周长是多少厘米？", 24, 1, "6×4=24。", [W(36, 1, "et_formula", "求成了面积"), W(12, 1, "et_careless", "只加了两条边"), W(18, 1, "et_calc", "按三条边计算")]),
    numericSingle(K("kp-p-rect"), 3, "周长 20 厘米、长 6 厘米的长方形，宽是", 4, 1, "长与宽的和是 10，宽=10-6=4。", [W(14, 1, "et_formula", "用周长直接减长"), W(7, 1, "et_calc", "和算错"), W(6, 1, "et_reading", "把长抄成了宽")]),
    multi(K("kp-p-rect"), 3, "下列说法正确的有", [
      { text: "长方形面积 = 长 × 宽", ok: true, note: "面积公式" },
      { text: "长方形周长 = 长 × 宽", ok: false, et: "et_formula", note: "周长是相邻两边和的 2 倍" },
      { text: "正方形四条边相等", ok: true, note: "正方形的定义特征" },
      { text: "周长相等的长方形面积一定相等", ok: false, et: "et_concept", note: "6×4 与 8×2 周长都是 20，面积分别是 24 和 16" },
    ], "面积和周长公式不能混用。"),
    solve(K("kp-p-rect"), 4, "菜地长 12 米、宽 7 米。篱笆要多长？面积是多少？", "篱笆 38 米，面积 84 平方米", "周长 2×(12+7)=38，面积 12×7=84。", ["算出周长 38 米", "算出面积 84 平方米", "单位正确"]),
    numericBlank(K("kp-p-rect"), 4, "正方形面积 49 平方厘米，边长是多少厘米？", 7, 1, "因为 7×7=49。", [W(49, 1, "et_reading", "把面积当成边长"), W(14, 1, "et_formula", "用了周长的算法"), W(98, 1, "et_calc", "把面积乘了 2")]),
    solve(K("kp-p-rect"), 5, "用 24 厘米铁丝围成长方形，长是 7 厘米。面积是多少？", "$35$ 平方厘米", "宽=(24÷2)-7=5，面积 7×5=35。", ["长加宽等于 12", "宽是 5 厘米", "面积 35"]),
  ]));

  add("kp-p-circle", finish(K("kp-p-circle"), [
    piBlank(K("kp-p-circle"), 1, "半径 3 厘米的圆，周长用 π 表示是多少厘米？", 6, 1, "周长 2πr=6π。"),
    numericSingle(K("kp-p-circle"), 1, "半径 3 厘米的圆，面积是 9π。π 前面的系数是", 9, 1, "面积 πr²=9π，系数是 9。", [W(6, 1, "et_formula", "用成了周长"), W(3, 1, "et_careless", "只写了半径"), W(18, 1, "et_calc", "3 的平方算成了 6 再乘 3")]),
    numericSingle(K("kp-p-circle"), 2, "直径 10 厘米的圆，半径是多少厘米？", 5, 1, "半径是直径的一半。", [W(10, 1, "et_concept", "把直径当成半径"), W(20, 1, "et_formula", "又乘了 2"), W(3, 1, "et_calc", "除错了")]),
    piBlank(K("kp-p-circle"), 2, "直径 8 厘米的圆，周长用 π 表示是", 8, 1, "周长 = πd = 8π。"),
    numericSingle(K("kp-p-circle"), 3, "周长是 12π 厘米的圆，半径是多少厘米？", 6, 1, "2πr=12π，所以 r=6。", [W(12, 1, "et_formula", "忘了除以 2"), W(24, 1, "et_calc", "乘了 2"), W(3, 1, "et_careless", "除错了数")]),
    multi(K("kp-p-circle"), 3, "下列说法正确的有", [
      { text: "圆的周长 = 2πr", ok: true, note: "周长公式" },
      { text: "圆的面积 = 2πr", ok: false, et: "et_formula", note: "面积是 πr²" },
      { text: "同圆中直径是半径的 2 倍", ok: true, note: "d=2r" },
      { text: "半径越大，π 越大", ok: false, et: "et_concept", note: "π 是常数" },
    ], "π 不随半径改变。"),
    solve(K("kp-p-circle"), 4, "圆形花坛半径 5 米。周长和面积各是多少？用 π 表示。", "周长 $10\\pi$ 米，面积 $25\\pi$ 平方米", "2π×5=10π，π×25=25π。", ["写出周长 10π", "写出面积 25π", "单位正确"]),
    piBlank(K("kp-p-circle"), 4, "半径 6 厘米的半圆，弧长（不含直径）用 π 表示是", 6, 1, "整圆周长 12π，弧长是一半，为 6π。"),
    solve(K("kp-p-circle"), 5, "圆环外半径 5 厘米、内半径 3 厘米。圆环面积用 π 表示是多少？", "$16\\pi$ 平方厘米", "25π-9π=16π。", ["外圆面积 25π", "内圆面积 9π", "相减得 16π"]),
  ]));

  add("kp-p-eq", arith(K("kp-p-eq"), {
    pairs: [[12, 7], [15, 3], [9, 1], [4, 6], [6, 2], [20, 5]],
    compute(a, b) {
      if (b === 3) return I(a / b);
      if (b === 2) return I(a * b);
      if (b === 1) return I((a - 1) / 2);
      if (b === 6) return I(a + b);
      if (b === 5) return I((a + 5) / 5);
      return I(a - b);
    },
    symbol(a, b) {
      if (b === 3) return `${b}x=${a}`;
      if (b === 2) return `x/${b}=${a}`;
      if (b === 1) return `2x+1=${a}`;
      if (b === 6) return `x-${b}=${a}`;
      if (b === 5) return `5x-5=${a}`;
      return `x+${b}=${a}`;
    },
    explain(a, b, v) { return `按等式性质逐步化简，得 x=${v.n}。`; },
    wrongs(a, b, v) { return [W(a + b, 1, "et_sign", "移项方向反了"), W(v.n + 1, 1, "et_calc", "算术失误"), W(b, 1, "et_reading", "把已知数当成了解")]; },
    multiStem: "下列方程的解正确的有",
    multi: [
      { text: "$x+5=9$ 的解是 $x=4$", ok: true, note: "4+5=9" },
      { text: "$x+5=9$ 的解是 $x=14$", ok: false, et: "et_sign", note: "应减 5" },
      { text: "$4x=20$ 的解是 $x=5$", ok: true, note: "20÷4=5" },
      { text: "$4x=20$ 的解是 $x=16$", ok: false, et: "et_calc", note: "20-4 不是除法" },
    ],
    multiExplain: "解出后可以代回原方程检验。",
    solve4: (kp) => solve(kp, 4, "拿出 8 支后还剩 5 支。原来有多少支？列方程求解。", "原来有 13 支", "设原来 x 支，x-8=5，x=13。", ["列出 x-8=5", "解得 13", "答出原来有 13 支"]),
    solve5: (kp) => solve(kp, 5, "一个数的 3 倍比这个数大 14。求这个数。", "这个数是 7", "3x-x=14，2x=14，x=7。", ["列出 3x-x=14", "解得 7", "检验 21-7=14"]),
  }));
}
