import { exprBlank, finish, multi, numericBlank, numericSingle, piBlank, single, solve, W } from "../factory.js";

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

export function buildG9x(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-qf", nums(K("kp-qf"), [
    { stem: "y=2x²-3x+1 的二次项系数是", n: 2, d: 1, explain: "二次函数 y=ax²+bx+c 中 a=2，且 a≠0。", wrongs: w3(W(-3, 1, "et_reading", "写成了一次项系数"), W(1, 1, "et_reading", "写成了常数项"), W(0, 1, "et_concept", "二次项系数不能为 0")) },
    { stem: "y=x²，当 x=3 时 y=", n: 9, d: 1, explain: "3²=9。", wrongs: w3(W(3, 1, "et_careless", "没有平方"), W(6, 1, "et_formula", "做成了 2×3"), W(27, 1, "et_calc", "做成了立方")) },
    { stem: "y=-x²+4，当 x=1 时 y=", n: 3, d: 1, explain: "-1+4=3。", wrongs: w3(W(5, 1, "et_sign", "把 -x² 算成了正的"), W(4, 1, "et_careless", "忘了减 1"), W(-3, 1, "et_sign", "4 也加了负号")) },
    { stem: "y=x²-1，当 x=-2 时 y=", n: 3, d: 1, explain: "(-2)²-1=3。", wrongs: w3(W(-5, 1, "et_sign", "(-2)² 算成了 -4"), W(-3, 1, "et_formula", "先减再平方"), W(1, 1, "et_calc", "2-1")) },
    { stem: "y=3x²，当 x=2 时 y=", n: 12, d: 1, explain: "3×4=12。", wrongs: w3(W(6, 1, "et_formula", "3×2，没有平方"), W(36, 1, "et_calc", "把 3 也平方了"), W(9, 1, "et_careless", "只算了 3²")) },
    { stem: "y=(k-1)x²+x 是二次函数时，k 不能等于", n: 1, d: 1, explain: "二次项系数 k-1≠0，所以 k≠1。", wrongs: w3(W(0, 1, "et_concept", "限制的是二次项系数"), W(-1, 1, "et_sign", "k-1=0 的解是 1"), W(2, 1, "et_calc", "解错了")) },
  ], { stem: "下列说法正确的有", explain: "二次函数的一般式是 y=ax²+bx+c，a≠0。", entries: [
    { text: "y=x² 是二次函数", ok: true, note: "a=1" },
    { text: "y=2x+1 是二次函数", ok: false, et: "et_concept", note: "这是一次函数" },
    { text: "y=-x²+x 是二次函数", ok: true, note: "a=-1≠0" },
    { text: "a=0 时仍叫二次函数", ok: false, et: "et_condition", note: "a=0 就不是二次了" },
  ]}, [
    solve(K("kp-qf"), 4, "求 y=x²-2x 在 x=3 时的函数值。", "3", "9-6=3。", ["x²=9", "2x=6", "9-6=3"]),
    solve(K("kp-qf"), 5, "k 取什么值时 y=(k+2)x²+3 是二次函数？", "k≠-2", "二次项系数 k+2≠0。", ["二次项系数是 k+2", "令它不为 0", "k≠-2"]),
  ]));

  add("kp-qfgraph", nums(K("kp-qfgraph"), [
    { stem: "y=2x² 的开口向上填 1，向下填 -1。应填", n: 1, d: 1, explain: "a=2>0，开口向上。", wrongs: w3(W(-1, 1, "et_sign", "开口方向反了"), W(2, 1, "et_reading", "写成了 a"), W(0, 1, "et_concept", "不是水平")) },
    { stem: "y=-3x² 的开口向上填 1，向下填 -1。应填", n: -1, d: 1, explain: "a=-3<0，开口向下。", wrongs: w3(W(1, 1, "et_sign", "方向反了"), W(-3, 1, "et_reading", "写成了 a"), W(3, 1, "et_careless", "只看了绝对值")) },
    { stem: "y=x²-4x+1 的对称轴是 x=", n: 2, d: 1, explain: "对称轴 x=-b/(2a)=4/2=2。", wrongs: w3(W(4, 1, "et_method", "没有除以 2a"), W(-2, 1, "et_sign", "漏了负号的处理"), W(1, 1, "et_reading", "写成了常数项")) },
    { stem: "y=x²-2x-3 的顶点纵坐标是", n: -4, d: 1, explain: "对称轴 x=1，y=1-2-3=-4。", wrongs: w3(W(1, 1, "et_reading", "写成了横坐标"), W(-3, 1, "et_careless", "写成了常数项"), W(4, 1, "et_sign", "漏了负号")) },
    { stem: "y=-(x-2)²+5 的顶点横坐标是", n: 2, d: 1, explain: "顶点式 y=a(x-h)²+k 的横坐标是 h=2。", wrongs: w3(W(-2, 1, "et_sign", "括号里变号变反了"), W(5, 1, "et_reading", "写成了纵坐标"), W(0, 1, "et_concept", "不是在 y 轴上")) },
    { stem: "y=x²-6x+5 的对称轴是 x=", n: 3, d: 1, explain: "x=6/2=3。", wrongs: w3(W(6, 1, "et_method", "没有除以 2"), W(-3, 1, "et_sign", "符号反了"), W(5, 1, "et_reading", "写成了常数项")) },
  ], { stem: "下列判断正确的有", explain: "a>0 开口向上有最小值，a<0 开口向下有最大值。对称轴 x=-b/(2a)。", entries: [
    { text: "a>0 时开口向上", ok: true, note: "图象性质" },
    { text: "a<0 时有最大值", ok: true, note: "开口向下" },
    { text: "对称轴是 x=b/(2a)", ok: false, et: "et_sign", note: "公式里有负号" },
    { text: "顶点在对称轴上", ok: true, note: "顶点的横坐标就是对称轴" },
  ]}, [
    solve(K("kp-qfgraph"), 4, "求 y=x²-4x+3 的对称轴和顶点。", "对称轴 x=2，顶点 (2,-1)", "x=4/2=2，y=4-8+3=-1。", ["对称轴 x=2", "纵坐标 -1", "写成顶点"]),
    solve(K("kp-qfgraph"), 5, "把 y=-x²+2x+3 化成顶点式，并求最大值。", "y=-(x-1)²+4，最大值 4", "配方：-(x²-2x)+3=-(x-1)²+1+3。", ["配成 (x-1)²", "顶点式", "最大值 4"]),
  ]));

  add("kp-qfexpr", finish(K("kp-qfexpr"), [
    numericBlank(K("kp-qfexpr"), 1, "y=ax² 经过 (2,12)。a 等于", 3, 1, "4a=12，a=3。", [W(12, 1, "et_reading", "写成了纵坐标"), W(6, 1, "et_formula", "12÷2"), W(24, 1, "et_calc", "12×2")]),
    numericSingle(K("kp-qfexpr"), 1, "y=a(x-1)²+3 经过 (0,4)。a 等于", 1, 1, "a+3=4，a=1。", [W(4, 1, "et_reading", "写成了函数值"), W(3, 1, "et_careless", "写成了顶点纵坐标"), W(7, 1, "et_calc", "4+3")]),
    numericBlank(K("kp-qfexpr"), 2, "y=ax²+bx 经过 (1,2) 和 (2,6)。a 等于", 1, 1, "a+b=2，4a+2b=6。两式相减得 2a=2，a=1。", [W(2, 1, "et_method", "没有消元"), W(6, 1, "et_reading", "写成了第二个函数值"), W(3, 1, "et_calc", "6÷2")]),
    numericSingle(K("kp-qfexpr"), 2, "上题中 b 等于", 1, 1, "a=1 代入 a+b=2，b=1。", [W(2, 1, "et_careless", "写成了和"), W(0, 1, "et_concept", "不是没有一次项"), W(4, 1, "et_calc", "把第二个方程的系数当成了 b")]),
    numericSingle(K("kp-qfexpr"), 3, "y=ax²+c 经过 (0,-2) 和 (1,1)。c 等于", -2, 1, "x=0 时 y=c=-2。", [W(1, 1, "et_reading", "写成了另一个点的纵坐标"), W(2, 1, "et_sign", "漏了负号"), W(0, 1, "et_careless", "写成了横坐标")]),
    exprBlank(K("kp-qfexpr"), 4, "顶点是 (0,2)，且经过 (1,3)。解析式是", "x^2+2", "a+2=3，a=1，y=x²+2。"),
    multi(K("kp-qfexpr"), 3, "用待定系数法时正确的有", [
      { text: "一般式通常要三个独立条件", ok: true, note: "a、b、c 三个系数" },
      { text: "顶点式适合已知顶点", ok: true, note: "直接写出 h、k" },
      { text: "两个点一定能确定唯一的二次函数", ok: false, et: "et_condition", note: "一般还缺一个条件" },
      { text: "求出 a=0 时要检查是不是二次函数", ok: true, note: "a 必须不为 0" },
    ], "先选合适的形式，再代入点列方程。"),
    solve(K("kp-qfexpr"), 4, "二次函数顶点是 (1,4)，且经过 (0,3)。求解析式。", "y=-(x-1)²+4", "设 y=a(x-1)²+4。x=0 时 a+4=3，a=-1。", ["设顶点式", "代入 (0,3) 得 a=-1", "写出解析式"]),
    solve(K("kp-qfexpr"), 5, "y=ax²+bx+c 经过 (0,1)、(1,0)、(2,3)。求 a、b、c。", "a=2，b=-3，c=1", "c=1。a+b=-1，4a+2b=2。解得 a=2，b=-3。", ["c=1", "a=2", "b=-3"]),
  ]));

  add("kp-qfapp", nums(K("kp-qfapp"), [
    { stem: "矩形周长 20，一边长 x，邻边是 10-x。面积最大时 x=", n: 5, d: 1, explain: "面积 y=x(10-x)=-x²+10x，对称轴 x=5。", wrongs: w3(W(10, 1, "et_reading", "写成了邻边的常数"), W(20, 1, "et_careless", "写成了周长"), W(0, 1, "et_concept", "边长不能是 0")) },
    { stem: "上题的最大面积是", n: 25, d: 1, explain: "5×5=25。", wrongs: w3(W(20, 1, "et_reading", "写成了周长"), W(50, 1, "et_calc", "5×10"), W(10, 1, "et_careless", "写成了邻边表达式里的 10")) },
    { stem: "y=-x²+4x 的最大值是", n: 4, d: 1, explain: "对称轴 x=2，y=-4+8=4。", wrongs: w3(W(2, 1, "et_reading", "写成了横坐标"), W(-4, 1, "et_sign", "只算了 -x²"), W(0, 1, "et_concept", "最大值不是 0")) },
    { stem: "y=x²-2x+3 的最小值是", n: 2, d: 1, explain: "对称轴 x=1，y=1-2+3=2。", wrongs: w3(W(3, 1, "et_reading", "写成了常数项"), W(1, 1, "et_careless", "写成了对称轴"), W(-2, 1, "et_sign", "只看了一次项")) },
    { stem: "y=-(x-3)²+7 的最大值是", n: 7, d: 1, explain: "顶点式的 k 就是最大值。", wrongs: w3(W(3, 1, "et_reading", "写成了横坐标"), W(-7, 1, "et_sign", "开口向下不改变 k 的符号"), W(0, 1, "et_concept", "最大值不是 0")) },
    { stem: "一边靠墙，用 12 米篱笆围矩形，垂直于墙的边是 x。面积 y=x(12-2x)。面积最大时 x=", n: 3, d: 1, explain: "y=12x-2x²，对称轴 x=12/4=3。", wrongs: w3(W(6, 1, "et_method", "忘了二次项系数 2"), W(12, 1, "et_reading", "写成了篱笆长"), W(2, 1, "et_calc", "12÷6")) },
  ], { stem: "用二次函数求最值时正确的有", explain: "开口向下看顶点的最大值，开口向上看最小值，还要符合实际范围。", entries: [
    { text: "a<0 时顶点是最大值", ok: true, note: "开口向下" },
    { text: "a>0 时顶点是最小值", ok: true, note: "开口向上" },
    { text: "边长可以取负数", ok: false, et: "et_condition", note: "实际问题要检验范围" },
    { text: "对称轴公式是 x=-b/(2a)", ok: true, note: "顶点横坐标" },
  ]}, [
    solve(K("kp-qfapp"), 4, "y=-x²+6x+1。求它的最大值。", "10", "对称轴 x=3，y=-9+18+1=10。", ["对称轴 x=3", "代入", "最大值 10"]),
    solve(K("kp-qfapp"), 5, "用 16 米篱笆靠墙围矩形，垂直于墙的一边为 x 米。写出面积，并求最大面积。", "y=x(16-2x)，最大面积 32", "y=16x-2x²，x=4 时 y=32。", ["面积 x(16-2x)", "x=4", "最大面积 32"]),
  ]));

  add("kp-circle", nums(K("kp-circle"), [
    { stem: "半径 5 厘米。直径是", n: 10, d: 1, explain: "直径是半径的 2 倍。", wrongs: w3(W(5, 1, "et_reading", "写成了半径"), W(25, 1, "et_formula", "做成了面积里的 r²"), W(15, 1, "et_calc", "5×3")) },
    { stem: "直径 14 厘米。半径是", n: 7, d: 1, explain: "半径是直径的一半。", wrongs: w3(W(14, 1, "et_reading", "写成了直径"), W(28, 1, "et_calc", "加倍了"), W(7, 2, "et_careless", "又除了一次")) },
    { stem: "半径 5，半弦长 4。圆心到这条弦的距离是", n: 3, d: 1, explain: "垂直于弦的半径平分弦。√(25-16)=3。", wrongs: w3(W(1, 1, "et_calc", "5-4"), W(9, 1, "et_method", "没有开方"), W(20, 1, "et_formula", "5×4")) },
    { stem: "半径 8。这个圆中最长的弦是", n: 16, d: 1, explain: "最长的弦是直径。", wrongs: w3(W(8, 1, "et_reading", "写成了半径"), W(64, 1, "et_formula", "做成了平方"), W(4, 1, "et_calc", "取了一半")) },
    { stem: "半径 13，弦心距 5。半弦长是", n: 12, d: 1, explain: "√(169-25)=12。", wrongs: w3(W(8, 1, "et_calc", "13-5"), W(18, 1, "et_formula", "两边相加"), W(144, 1, "et_method", "没有开方")) },
    { stem: "同一圆中两条半径都等于 6。它们的差是", n: 0, d: 1, explain: "同圆半径相等。", wrongs: w3(W(6, 1, "et_reading", "写成了半径"), W(12, 1, "et_calc", "加起来了"), W(1, 1, "et_concept", "不是只差 1")) },
  ], { stem: "下列说法正确的有", explain: "同圆半径相等，直径是最长的弦，垂直于弦的直径平分这条弦。", entries: [
    { text: "同圆的半径相等", ok: true, note: "圆的定义" },
    { text: "直径是最长的弦", ok: true, note: "圆的性质" },
    { text: "任意弦都是直径", ok: false, et: "et_concept", note: "直径必须经过圆心" },
    { text: "垂直于弦的直径平分这条弦", ok: true, note: "垂径定理" },
  ]}, [
    solve(K("kp-circle"), 4, "半径 5 厘米，弦长 8 厘米。求圆心到弦的距离。", "3 厘米", "半弦 4，√(25-16)=3。", ["半弦 4", "勾股定理", "距离 3"]),
    solve(K("kp-circle"), 5, "直径 AB=10，C 在圆上。说明 AC²+BC² 等于多少，并求当 AC=6 时 BC。", "AC²+BC²=100，BC=8", "直径所对圆周角是直角，斜边是直径。", ["斜边 10", "平方和 100", "BC=8"]),
  ]));

  add("kp-insc", nums(K("kp-insc"), [
    { stem: "一条弧的圆心角是 80°。它所对的圆周角是", n: 40, d: 1, explain: "圆周角等于同弧圆心角的一半。", wrongs: w3(W(80, 1, "et_formula", "没有取一半"), W(160, 1, "et_calc", "加倍了"), W(20, 1, "et_careless", "又除了一次")) },
    { stem: "圆周角是 35°。同弧圆心角是", n: 70, d: 1, explain: "圆心角是圆周角的 2 倍。", wrongs: w3(W(35, 1, "et_reading", "写成了圆周角"), W(17, 1, "et_formula", "取了一半"), W(145, 1, "et_calc", "求成了补角")) },
    { stem: "直径所对的圆周角是", n: 90, d: 1, explain: "圆心角是 180°，圆周角是 90°。", wrongs: w3(W(180, 1, "et_formula", "写成了圆心角"), W(45, 1, "et_calc", "又取了一半"), W(60, 1, "et_careless", "写成了特殊角")) },
    { stem: "同弧上的一个圆周角是 42°。另一个同弧圆周角是", n: 42, d: 1, explain: "同弧所对圆周角相等。", wrongs: w3(W(84, 1, "et_calc", "加倍了"), W(21, 1, "et_formula", "又取了一半"), W(90, 1, "et_concept", "不是直角")) },
    { stem: "圆心角 120°。同弧圆周角是", n: 60, d: 1, explain: "120 的一半是 60。", wrongs: w3(W(120, 1, "et_formula", "没有取一半"), W(30, 1, "et_calc", "除以 4"), W(240, 1, "et_calc", "加倍了")) },
    { stem: "圆周角 90° 所对的弦是直径。半径 5 时，这条弦长", n: 10, d: 1, explain: "直径是 10。", wrongs: w3(W(5, 1, "et_reading", "写成了半径"), W(90, 1, "et_careless", "写成了角度"), W(25, 1, "et_formula", "做成了 r²")) },
  ], { stem: "下列说法正确的有", explain: "圆周角等于同弧圆心角的一半，同弧圆周角相等，直径所对圆周角是直角。", entries: [
    { text: "圆周角等于同弧圆心角的一半", ok: true, note: "圆周角定理" },
    { text: "同弧所对圆周角相等", ok: true, note: "圆周角定理" },
    { text: "直径所对圆周角是 60°", ok: false, et: "et_formula", note: "是 90°" },
    { text: "90° 的圆周角所对的弦是直径", ok: true, note: "推论的逆用" },
  ]}, [
    solve(K("kp-insc"), 4, "圆心角 ∠AOB=100°，C 在优弧上。求圆周角 ∠ACB。", "50°", "同弧圆周角是圆心角的一半。", ["同弧", "取一半", "50°"]),
    solve(K("kp-insc"), 5, "AB 是直径，C 在圆上，∠CAB=28°。求 ∠ACB 和 ∠ABC。", "∠ACB=90°，∠ABC=62°", "直径所对圆周角是直角，另一锐角 62°。", ["∠ACB=90°", "180-90-28", "∠ABC=62°"]),
  ]));

  add("kp-tan", nums(K("kp-tan"), [
    { stem: "圆心到直线的距离 d=5，半径 r=5。直线与圆的交点个数是", n: 1, d: 1, explain: "d=r 时相切，只有 1 个交点。", wrongs: w3(W(2, 1, "et_concept", "那是相交"), W(0, 1, "et_concept", "那是相离"), W(5, 1, "et_reading", "写成了半径")) },
    { stem: "d=3，r=5。交点个数是", n: 2, d: 1, explain: "d<r 时相交，有 2 个交点。", wrongs: w3(W(1, 1, "et_concept", "不是相切"), W(0, 1, "et_concept", "不是相离"), W(3, 1, "et_reading", "写成了距离")) },
    { stem: "d=7，r=5。交点个数是", n: 0, d: 1, explain: "d>r 时相离。", wrongs: w3(W(2, 1, "et_concept", "不是相交"), W(1, 1, "et_concept", "不是相切"), W(7, 1, "et_reading", "写成了距离")) },
    { stem: "圆心距 5，半径 3。切线长是", n: 4, d: 1, explain: "切线垂直半径，√(25-9)=4。", wrongs: w3(W(2, 1, "et_calc", "5-3"), W(8, 1, "et_formula", "两边相加"), W(16, 1, "et_method", "没有开方")) },
    { stem: "圆心距 13，半径 5。切线长是", n: 12, d: 1, explain: "√(169-25)=12。", wrongs: w3(W(8, 1, "et_calc", "13-5"), W(18, 1, "et_formula", "两边相加"), W(144, 1, "et_method", "没有开方")) },
    { stem: "切线与经过切点的半径所成的角是", n: 90, d: 1, explain: "切线垂直于经过切点的半径。", wrongs: w3(W(0, 1, "et_concept", "不是重合"), W(45, 1, "et_careless", "取了一半"), W(180, 1, "et_formula", "写成了平角")) },
  ], { stem: "下列说法正确的有", explain: "d<r 相交，d=r 相切，d>r 相离。切线垂直于半径。", entries: [
    { text: "d=r 时直线与圆相切", ok: true, note: "位置关系" },
    { text: "d>r 时没有公共点", ok: true, note: "相离" },
    { text: "切线可以和半径成 60°", ok: false, et: "et_formula", note: "切线垂直于半径" },
    { text: "从圆外一点可以引两条切线，并且它们相等", ok: true, note: "切线长定理" },
  ]}, [
    solve(K("kp-tan"), 4, "半径 6，圆心到直线的距离是 6。直线与圆是什么位置关系？有几个公共点？", "相切，1 个公共点", "距离等于半径。", ["比较 d 和 r", "d=r", "相切且 1 个公共点"]),
    solve(K("kp-tan"), 5, "圆外一点到圆心的距离是 10，半径是 6。求切线长。", "8", "√(100-36)=8。", ["作半径到切点", "勾股定理", "切线长 8"]),
  ]));

  add("kp-arc", finish(K("kp-arc"), [
    piBlank(K("kp-arc"), 1, "半径 6，圆心角 60°。弧长用 π 表示是", 2, 1, "弧长 = 60π×6/180 = 2π。"),
    numericSingle(K("kp-arc"), 1, "圆心角 60° 占整个圆的几分之一？分母是", 6, 1, "60/360=1/6。", [W(60, 1, "et_reading", "写成了圆心角"), W(2, 1, "et_calc", "360÷180"), W(360, 1, "et_careless", "写成了全圆度数")]),
    piBlank(K("kp-arc"), 2, "半径 6，圆心角 60°。扇形面积用 π 表示是", 6, 1, "面积 = 60π×36/360 = 6π。"),
    numericSingle(K("kp-arc"), 2, "半径 4，圆心角 90°。弧长是 π 的几倍？", 2, 1, "90×2π×4/360=2π。", [W(4, 1, "et_formula", "写成了半径"), W(1, 1, "et_calc", "漏了半径"), W(8, 1, "et_careless", "做成了直径再乘 90")]),
    numericSingle(K("kp-arc"), 3, "半径 10，圆心角 36°。弧长是 π 的几倍？", 2, 1, "36×2π×10/360=2π。", [W(10, 1, "et_reading", "写成了半径"), W(36, 1, "et_careless", "写成了圆心角"), W(4, 1, "et_calc", "公式用错")]),
    piBlank(K("kp-arc"), 4, "半径 3 的圆，周长用 π 表示是", 6, 1, "周长 2πr=6π。"),
    multi(K("kp-arc"), 3, "下列公式正确的有", [
      { text: "弧长 = nπr/180", ok: true, note: "n 是圆心角度数" },
      { text: "扇形面积 = nπr²/360", ok: true, note: "占整个圆的 n/360" },
      { text: "弧长 = nπr/360", ok: false, et: "et_formula", note: "弧长分母是 180" },
      { text: "半圆的弧长是 πr", ok: true, note: "180πr/180=πr" },
    ], "弧长看周长的几分之几，扇形面积看圆面积的几分之几。"),
    solve(K("kp-arc"), 4, "半径 9，圆心角 40°。求弧长。", "2π", "40π×9/180=2π。", ["写出公式", "约分", "得 2π"]),
    solve(K("kp-arc"), 5, "半径 6，圆心角 120°。求扇形面积。", "12π", "120π×36/360=12π。", ["写出公式", "36×120/360=12", "面积 12π"]),
  ]));

  add("kp-regpoly", nums(K("kp-regpoly"), [
    { stem: "正六边形的中心角是", n: 60, d: 1, explain: "360°/6=60°。", wrongs: w3(W(120, 1, "et_formula", "求成了内角"), W(6, 1, "et_reading", "写成了边数"), W(90, 1, "et_careless", "写成了正方形的角")) },
    { stem: "正五边形的中心角是", n: 72, d: 1, explain: "360°/5=72°。", wrongs: w3(W(108, 1, "et_formula", "求成了一个内角"), W(5, 1, "et_reading", "写成了边数"), W(36, 1, "et_calc", "除以 10")) },
    { stem: "正八边形的中心角是", n: 45, d: 1, explain: "360°/8=45°。", wrongs: w3(W(135, 1, "et_formula", "求成了内角"), W(8, 1, "et_reading", "写成了边数"), W(90, 1, "et_calc", "只除以 4")) },
    { stem: "正三角形的中心角是", n: 120, d: 1, explain: "360°/3=120°。", wrongs: w3(W(60, 1, "et_formula", "写成了内角"), W(180, 1, "et_calc", "写成了平角的一半以外"), W(3, 1, "et_reading", "写成了边数")) },
    { stem: "正方形的中心角是", n: 90, d: 1, explain: "360°/4=90°。", wrongs: w3(W(45, 1, "et_calc", "又取了一半"), W(360, 1, "et_careless", "没有除以边数"), W(4, 1, "et_reading", "写成了边数")) },
    { stem: "正十边形的中心角是", n: 36, d: 1, explain: "360°/10=36°。", wrongs: w3(W(10, 1, "et_reading", "写成了边数"), W(72, 1, "et_calc", "除以 5"), W(144, 1, "et_formula", "求成了内角")) },
  ], { stem: "下列说法正确的有", explain: "正多边形各边相等、各角相等，中心角是 360°/n。", entries: [
    { text: "中心角等于 360°/n", ok: true, note: "正多边形与圆" },
    { text: "正多边形一定有外接圆", ok: true, note: "各顶点到中心等距" },
    { text: "中心角等于内角", ok: false, et: "et_formula", note: "内角是 ((n-2)×180°)/n" },
    { text: "正六边形的中心角是 60°", ok: true, note: "360/6" },
  ]}, [
    solve(K("kp-regpoly"), 4, "求正十二边形的中心角。", "30°", "360/12=30。", ["边数 12", "360 除以 12", "30°"]),
    solve(K("kp-regpoly"), 5, "一个正多边形的中心角是 40°。它有几条边？每个外角是多少？", "9 条边，外角 40°", "360/40=9。正多边形外角等于中心角。", ["边数 9", "外角 40°", "两个都写出"]),
  ]));

  add("kp-sample", nums(K("kp-sample"), [
    { stem: "全班 40 人，抽出 8 人调查。样本容量是", n: 8, d: 1, explain: "样本容量是样本中个体的数目。", wrongs: w3(W(40, 1, "et_reading", "写成了总体容量"), W(32, 1, "et_calc", "40-8"), W(5, 1, "et_formula", "写成了抽样比的分母")) },
    { stem: "上题的总体容量是", n: 40, d: 1, explain: "调查对象的全体是 40 人。", wrongs: w3(W(8, 1, "et_reading", "写成了样本容量"), W(48, 1, "et_calc", "加起来了"), W(1, 1, "et_careless", "写成了 1 个班")) },
    { stem: "从 200 名学生中抽 20 名。样本容量是", n: 20, d: 1, explain: "抽出的人数是样本容量。", wrongs: w3(W(200, 1, "et_reading", "写成了总体"), W(10, 1, "et_formula", "200÷20"), W(180, 1, "et_calc", "200-20")) },
    { stem: "对 30 名同学做普查。样本容量是", n: 30, d: 1, explain: "普查时样本就是总体。", wrongs: w3(W(0, 1, "et_concept", "普查不是没有样本"), W(1, 1, "et_careless", "写成了一次调查"), W(15, 1, "et_calc", "取了一半")) },
    { stem: "样本要能反映总体。用 1 表示“应具有代表性”。应填", n: 1, d: 1, explain: "抽样要避免只抽某一类。", wrongs: w3(W(0, 1, "et_concept", "没有代表性就不能估计总体"), W(2, 1, "et_careless", "不是这个编码"), W(8, 1, "et_reading", "写成了某个样本容量")) },
    { stem: "40 人中抽 8 人，抽样比是 1/5。分母是", n: 5, d: 1, explain: "8/40=1/5。", wrongs: w3(W(8, 1, "et_reading", "写成了样本容量"), W(40, 1, "et_method", "没有约分"), W(1, 1, "et_reading", "写成了分子")) },
  ], { stem: "下列说法正确的有", explain: "总体是研究对象的全体，样本是抽出的一部分，样本容量是样本中的个数。", entries: [
    { text: "样本容量是样本中个体的数目", ok: true, note: "定义" },
    { text: "样本越大就一定越好，不必考虑代表性", ok: false, et: "et_concept", note: "还要看怎么抽" },
    { text: "普查适用于总体较小的情况", ok: true, note: "全体都可以调查" },
    { text: "抽样调查要让样本有代表性", ok: true, note: "否则估计会偏" },
  ]}, [
    solve(K("kp-sample"), 4, "某校九年级 300 人，随机抽 30 人了解睡眠时间。指出总体、样本和样本容量。", "总体是 300 名九年级学生，样本是抽出的 30 人，样本容量 30", "三个概念要分开。", ["总体 300 人", "样本是这 30 人", "样本容量 30"]),
    solve(K("kp-sample"), 5, "只调查校门口前 10 名到校的学生。这样的样本有什么问题？", "可能没有代表性", "早到的学生不能代表全校。", ["指出只抽了早到的人", "说明结构可能偏了", "结论是代表性不足"]),
  ]));

  add("kp-infer", nums(K("kp-infer"), [
    { stem: "样本数据 2、4、6。估计总体平均数是", n: 4, d: 1, explain: "样本平均数 (2+4+6)/3=4。", wrongs: w3(W(6, 1, "et_reading", "写成了最大数"), W(2, 1, "et_reading", "写成了最小数"), W(12, 1, "et_calc", "只加不除")) },
    { stem: "10 个数据的平均数是 6。它们的总和是", n: 60, d: 1, explain: "总和=平均数×个数。", wrongs: w3(W(6, 1, "et_reading", "写成了平均数"), W(16, 1, "et_calc", "10+6"), W(4, 1, "et_formula", "用除法了")) },
    { stem: "样本 1、3、5 的中位数是", n: 3, d: 1, explain: "排序后中间一个是 3，可用来估计总体中位数。", wrongs: w3(W(1, 1, "et_reading", "写成了最小数"), W(5, 1, "et_reading", "写成了最大数"), W(9, 1, "et_calc", "三个数相加")) },
    { stem: "样本平均数 80，用它估计总体平均数。估计值是", n: 80, d: 1, explain: "用样本平均数估计总体平均数。", wrongs: w3(W(0, 1, "et_concept", "不是估计成 0"), W(40, 1, "et_calc", "取了一半"), W(100, 1, "et_careless", "写成了百分制满分")) },
    { stem: "样本 4、4、4、8 的平均数是", n: 5, d: 1, explain: "(4+4+4+8)/4=5。", wrongs: w3(W(4, 1, "et_reading", "写成了众数"), W(8, 1, "et_reading", "写成了最大数"), W(20, 1, "et_calc", "只加不除")) },
    { stem: "样本方差较小，用 1 表示“估计总体更稳定”。应填", n: 1, d: 1, explain: "方差小表示波动小。", wrongs: w3(W(0, 1, "et_concept", "方差小不是更不稳定"), W(2, 1, "et_careless", "不是这个编码"), W(4, 1, "et_reading", "写成了数据里的一个数")) },
  ], { stem: "用样本估计总体时正确的有", explain: "平均数、中位数和方差都可以从样本估计到总体，样本要有代表性。", entries: [
    { text: "可以用样本平均数估计总体平均数", ok: true, note: "估计方法" },
    { text: "可以用样本方差估计总体的波动", ok: true, note: "离散程度" },
    { text: "样本中出现一次的极端值可以随便删掉", ok: false, et: "et_method", note: "不能为了好看改数据" },
    { text: "样本没有代表性时，估计可能偏离总体", ok: true, note: "抽样质量影响估计" },
  ]}, [
    solve(K("kp-infer"), 4, "5 名学生的成绩是 70、80、80、90、80。用样本估计总体的平均数和众数。", "平均数 80，众数 80", "(70+80+80+90+80)/5=80，80 出现最多。", ["总和 400", "平均数 80", "众数 80"]),
    solve(K("kp-infer"), 5, "样本 2、4、4、6 的方差是多少？它估计的是总体的哪一种特征？", "方差 2，估计总体的波动大小", "平均 4，偏差平方和 8，除以 4 得 2。", ["平均数 4", "方差 2", "说明估计的是波动"]),
  ]));

  add("kp-decide", nums(K("kp-decide"), [
    { stem: "甲、乙平均分都是 80。甲方差 2，乙方差 10。更稳定的一方用 1 表示甲、2 表示乙。应填", n: 1, d: 1, explain: "平均数相同，方差小的更稳定。", wrongs: w3(W(2, 1, "et_concept", "方差大表示波动大"), W(10, 1, "et_reading", "写成了乙的方差"), W(80, 1, "et_reading", "写成了平均分")) },
    { stem: "只看平均数就做决定，可能忽略波动。用 1 表示“还要看方差”。应填", n: 1, d: 1, explain: "平均数相同的两组，波动可以差很多。", wrongs: w3(W(0, 1, "et_concept", "平均数不能单独说明稳定性"), W(2, 1, "et_careless", "不是这个编码"), W(80, 1, "et_reading", "写成了分数")) },
    { stem: "甲平均 90，乙平均 85。只比较平均分时，较高的一方用 1 表示甲。应填", n: 1, d: 1, explain: "90>85。", wrongs: w3(W(2, 1, "et_calc", "比错了大小"), W(90, 1, "et_reading", "写成了分数"), W(5, 1, "et_calc", "写成了分差")) },
    { stem: "条形图纵轴从 70 开始，会把差距看起来更大。用 1 表示“这种图可能误导”。应填", n: 1, d: 1, explain: "纵轴不从 0 开始时，高低差会被放大。", wrongs: w3(W(0, 1, "et_concept", "这种画法确实容易误导"), W(70, 1, "et_reading", "写成了纵轴起点"), W(2, 1, "et_careless", "不是这个编码")) },
    { stem: "两组平均数相同，方差分别是 4 和 9。更稳定那组的方差是", n: 4, d: 1, explain: "方差越小越稳定。", wrongs: w3(W(9, 1, "et_concept", "方差大更不稳定"), W(13, 1, "et_calc", "两个方差相加"), W(5, 1, "et_calc", "9-4")) },
    { stem: "只根据 2 个人的数据决定全校方案。这个样本容量是", n: 2, d: 1, explain: "样本太小，结论不可靠。", wrongs: w3(W(1, 1, "et_careless", "不是只有 1 人"), W(0, 1, "et_concept", "不是没有样本"), W(100, 1, "et_reading", "写成了全校")) },
  ], { stem: "用统计做决定时正确的有", explain: "同时看平均水平和波动，并检查统计图有没有误导。", entries: [
    { text: "平均数相同，方差小的更稳定", ok: true, note: "离散程度" },
    { text: "样本很小就不宜代表全体", ok: true, note: "样本容量" },
    { text: "纵轴不从 0 开始也不会影响观感", ok: false, et: "et_reading", note: "差距会被放大" },
    { text: "做决定前要看数据是怎么得到的", ok: true, note: "样本是否有代表性" },
  ]}, [
    solve(K("kp-decide"), 4, "两家店平均等待时间都是 8 分钟。甲的方差是 1，乙的方差是 9。如果希望等待时间更稳定，选哪家？为什么？", "选甲，因为方差更小", "平均数相同，比较方差。", ["平均数相同", "甲的方差小", "选甲"]),
    solve(K("kp-decide"), 5, "一张条形图把 78 和 82 画得高低差一倍，纵轴从 76 开始。实际相差多少？这样画有什么问题？", "实际相差 4，纵轴不从 0 开始会夸大差距", "先算差，再看图形。", ["差是 4", "指出纵轴起点", "说明会夸大差距"]),
  ]));
}
