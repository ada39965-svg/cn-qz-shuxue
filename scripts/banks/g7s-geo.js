import { exactBlank, finish, multi, numericBlank, numericSingle, single, solve, W } from "../factory.js";

export function buildG7sGeo(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-solid", finish(K("kp-solid"), [
    exactBlank(K("kp-solid"), 1, "篮球最接近哪一种立体图形？填“球”“圆柱”或“圆锥”。", ["球"], "篮球的表面是球面。", [{ answer: "圆柱", et: "et_concept", note: "圆柱有两个底面" }]),
    single(K("kp-solid"), 1, "有 6 个面、12 条棱、8 个顶点的立体图形是", "长方体", [
      { text: "圆柱", errorType: "et_concept", note: "圆柱没有这样的棱和顶点" },
      { text: "球", errorType: "et_concept", note: "球没有棱" },
      { text: "三棱锥", errorType: "et_calc", note: "三棱锥有 4 个面" },
    ], "长方体是四棱柱，面、棱、顶点分别是 6、12、8。"),
    numericBlank(K("kp-solid"), 2, "三棱柱有几个侧面？", 3, 1, "底面是三角形，侧面有 3 个。", [W(2, 1, "et_careless", "漏了一个侧面"), W(5, 1, "et_concept", "把两个底面也算进侧面"), W(6, 1, "et_reading", "当成了长方体的面数")]),
    single(K("kp-solid"), 2, "圆锥的侧面展开前，它有几个顶点？", "1 个", [
      { text: "0 个", errorType: "et_concept", note: "圆锥有一个顶点" },
      { text: "2 个", errorType: "et_concept", note: "圆柱没有顶点，圆锥只有 1 个" },
      { text: "无数个", errorType: "et_reading", note: "底面圆周上的点不是立体图形的顶点" },
    ], "圆锥由一个顶点和一个底面圆组成。"),
    numericSingle(K("kp-solid"), 3, "四棱锥的面数是", 5, 1, "1 个底面加 4 个侧面，共 5 个面。", [W(4, 1, "et_careless", "漏了底面"), W(8, 1, "et_concept", "把棱数当成面数"), W(6, 1, "et_reading", "当成了长方体")]),
    multi(K("kp-solid"), 3, "下列说法正确的有", [
      { text: "圆柱有两个互相平行的底面", ok: true, note: "两个底面是全等的圆" },
      { text: "球有一条棱", ok: false, et: "et_concept", note: "球没有棱" },
      { text: "棱柱的侧面都是长方形或平行四边形", ok: true, note: "直棱柱侧面是长方形" },
      { text: "圆锥有两个顶点", ok: false, et: "et_calc", note: "只有一个顶点" },
    ], "先分清柱、锥、球，再数面、棱、顶点。"),
    solve(K("kp-solid"), 4, "一个几何体由 6 个全等的正方形围成。它是什么？有几条棱？", "正方体，12 条棱", "六个正方形围成正方体。每条棱被两个面共用，6×4/2=12。", ["判断是正方体", "用 6×4/2", "得到 12 条棱"]),
    numericBlank(K("kp-solid"), 4, "五棱柱有几条侧棱？", 5, 1, "底面是五边形，侧棱有 5 条。", [W(10, 1, "et_calc", "把上下底的边也加进去"), W(7, 1, "et_concept", "面数和棱数混了"), W(3, 1, "et_careless", "数成了三棱柱")]),
    solve(K("kp-solid"), 5, "比较圆柱和圆锥：各有几个底面、几个顶点？", "圆柱 2 个底面、0 个顶点；圆锥 1 个底面、1 个顶点", "圆柱上下各一个圆底，没有尖顶。圆锥有一个圆底和一个顶点。", ["说出圆柱的底面和顶点", "说出圆锥的底面和顶点", "没有把侧面圆周上的点当成顶点"]),
  ]));

  add("kp-view", finish(K("kp-view"), [
    exactBlank(K("kp-view"), 1, "从正面看到的图形叫做什么视图？", ["主视图"], "正面是主视图，左面是左视图，上面是俯视图。", [{ answer: "俯视图", et: "et_concept", note: "俯视图是从上往下看" }]),
    single(K("kp-view"), 1, "圆柱的俯视图是", "圆", [
      { text: "长方形", errorType: "et_concept", note: "主视图才是长方形" },
      { text: "三角形", errorType: "et_concept", note: "圆锥的主视图才是三角形" },
      { text: "点", errorType: "et_careless", note: "从上往下能看到整个圆" },
    ], "从上往下看圆柱，看到的是底面的圆。"),
    single(K("kp-view"), 2, "圆锥的主视图是", "等腰三角形", [
      { text: "圆", errorType: "et_reading", note: "圆是俯视图" },
      { text: "长方形", errorType: "et_concept", note: "那是圆柱的主视图" },
      { text: "梯形", errorType: "et_concept", note: "圆锥正面看是三角形" },
    ], "从正面看圆锥，是一个等腰三角形。"),
    numericBlank(K("kp-view"), 2, "球的三种视图都是圆。不同形状的视图有几种？", 1, 1, "主视图、左视图、俯视图都是圆，形状只有 1 种。", [W(3, 1, "et_reading", "把三个方向数成三种形状"), W(2, 1, "et_concept", "球的视图没有第二种"), W(0, 1, "et_careless", "球的视图不是空的")]),
    single(K("kp-view"), 3, "一个由两个小正方体上下叠成的几何体，俯视图是", "一个正方形", [
      { text: "两个分开的正方形", errorType: "et_concept", note: "从上往下它们重叠" },
      { text: "长方形", errorType: "et_reading", note: "主视图才可能是长方形" },
      { text: "圆", errorType: "et_concept", note: "正方体的视图不是圆" },
    ], "上下叠放时，俯视图只能看到上面那一个正方形。"),
    multi(K("kp-view"), 3, "下列说法正确的有", [
      { text: "圆柱的主视图是长方形", ok: true, note: "正面看到矩形" },
      { text: "圆柱的俯视图是长方形", ok: false, et: "et_concept", note: "俯视图是圆" },
      { text: "球的主视图是圆", ok: true, note: "三个方向都是圆" },
      { text: "看视图时可以随便换观察方向而不改名称", ok: false, et: "et_reading", note: "主、左、俯有固定方向" },
    ], "主视、左视、俯视的方向是固定的。"),
    solve(K("kp-view"), 4, "说出圆柱的主视图、左视图和俯视图分别是什么图形。", "主视图和左视图是长方形，俯视图是圆", "从正面和左面都看到矩形，从上面看到圆。", ["主视图是长方形", "左视图是长方形", "俯视图是圆"]),
    exactBlank(K("kp-view"), 4, "从上面往下看得到的视图叫什么？", ["俯视图"], "上面观察到的是俯视图。", [{ answer: "主视图", et: "et_concept", note: "主视图来自正面" }]),
    solve(K("kp-view"), 5, "两个同样的圆柱，一个直立，一个横放。哪一个的俯视图是长方形？说明理由。", "横放的圆柱，俯视图是长方形", "直立时从上往下看到圆。横放时从上往下看到的是侧面的长方形。", ["直立的俯视图是圆", "横放时看到侧面", "结论是横放的俯视图为长方形"]),
  ]));

  add("kp-net", finish(K("kp-net"), [
    numericBlank(K("kp-net"), 1, "正方体的表面展开图由几个正方形组成？", 6, 1, "正方体有 6 个面。", [W(4, 1, "et_careless", "只数了侧面"), W(8, 1, "et_concept", "把顶点数当成面数"), W(12, 1, "et_reading", "把棱数当成面数")]),
    exactBlank(K("kp-net"), 1, "圆柱的侧面沿一条高剪开展成什么图形？", ["长方形"], "侧面展开是长方形，长等于底面周长。", [{ answer: "圆", et: "et_concept", note: "圆是底面，不是侧面展开" }]),
    single(K("kp-net"), 2, "圆锥的侧面展开图是", "扇形", [
      { text: "三角形", errorType: "et_concept", note: "主视图才是三角形" },
      { text: "长方形", errorType: "et_concept", note: "那是圆柱的侧面展开" },
      { text: "圆", errorType: "et_reading", note: "圆是底面" },
    ], "沿一条母线剪开，得到扇形。"),
    single(K("kp-net"), 2, "正方体展开图中不可能出现的是", "四个正方形拼成田字", [
      { text: "一排四个正方形", errorType: "et_concept", note: "一排四个可以围成侧面" },
      { text: "一共六个正方形", errorType: "et_reading", note: "面数必须是 6" },
      { text: "出现“凹”字形的六连方中的一部分合法摆法", errorType: "et_careless", note: "题干问的是不可能出现的" },
    ], "四个正方形围成 2×2 的田字时，折起来会重叠，不能围成正方体。"),
    numericSingle(K("kp-net"), 3, "若展开图有 7 个正方形，还能围成正方体吗？不能的话，多了几个面？", 1, 1, "正方体只有 6 个面，多了 1 个。", [W(7, 1, "et_reading", "问的是多出来的个数"), W(0, 1, "et_concept", "7 个面无法正好围成"), W(2, 1, "et_calc", "6 与 7 的差算错")]),
    multi(K("kp-net"), 3, "下列说法正确的有", [
      { text: "正方体展开图有 6 个面", ok: true, note: "面数是 6" },
      { text: "一排 5 个正方形仍可能是正方体展开图的一部分", ok: false, et: "et_concept", note: "一排最多 4 个" },
      { text: "圆柱侧面展开是长方形", ok: true, note: "长为底面周长" },
      { text: "出现田字的四个正方形可以围成正方体", ok: false, et: "et_concept", note: "田字会重叠" },
    ], "正方体展开图既要 6 个面，又不能出现重叠的摆法。"),
    solve(K("kp-net"), 4, "为什么正方体展开图不能有 7 个正方形？", "因为正方体只有 6 个面", "每个面对应展开图中的一个正方形，多一个就会余下无法贴合的面。", ["指出正方体有 6 个面", "展开图与面一一对应", "7 个面无法围成"]),
    numericBlank(K("kp-net"), 4, "圆柱底面半径 2、高 5。侧面展开成长方形，这个长方形的一条边是高 5，另一条边是底面周长。若用 π 表示，周长是 4π。本题只填高。", 5, 1, "高就是展开矩形的一条边，等于 5。", [W(2, 1, "et_reading", "写成了半径"), W(4, 1, "et_formula", "写成了直径"), W(10, 1, "et_calc", "半径乘高")]),
    solve(K("kp-net"), 5, "圆柱底面半径 2、高 5。侧面展开矩形的两边分别是多少？其中一条用 π 表示。", "两边分别是 5 和 $4\\pi$", "高是 5，另一边是底面周长 2πr=4π。", ["一边是高 5", "另一边是周长 4π", "两个数据都写出"]),
  ]));

  add("kp-plane", finish(K("kp-plane"), [
    exactBlank(K("kp-plane"), 1, "有一个端点、向一方无限延伸的线叫什么？", ["射线"], "射线有一个端点。直线没有端点，线段有两个端点。", [{ answer: "直线", et: "et_concept", note: "直线没有端点" }]),
    single(K("kp-plane"), 1, "线段 AB 有几个端点？", "2 个", [
      { text: "1 个", errorType: "et_concept", note: "那是射线" },
      { text: "0 个", errorType: "et_concept", note: "那是直线" },
      { text: "无数个", errorType: "et_reading", note: "端点只有两个" },
    ], "线段是直线上两点及其之间的部分。"),
    numericBlank(K("kp-plane"), 2, "三角形有几条边？", 3, 1, "三角形由三条线段围成。", [W(4, 1, "et_careless", "数成了四边形"), W(2, 1, "et_calc", "少了一条"), W(6, 1, "et_concept", "把顶点和边都数了")]),
    single(K("kp-plane"), 2, "过两点可以确定", "一条直线", [
      { text: "两条直线", errorType: "et_concept", note: "两点确定唯一一条直线" },
      { text: "一条射线", errorType: "et_reading", note: "没有规定端点和方向" },
      { text: "一条线段，且不能延长", errorType: "et_concept", note: "两点之间是线段，但它们也确定一条直线" },
    ], "两点确定一条直线。"),
    numericSingle(K("kp-plane"), 3, "一个五边形有几个顶点？", 5, 1, "五条边首尾相接，有 5 个顶点。", [W(4, 1, "et_careless", "少了一个"), W(6, 1, "et_calc", "多了一个"), W(10, 1, "et_concept", "把边和顶点相加")]),
    multi(K("kp-plane"), 3, "下列说法正确的有", [
      { text: "直线没有端点", ok: true, note: "向两方无限延伸" },
      { text: "射线有两个端点", ok: false, et: "et_concept", note: "射线只有一个端点" },
      { text: "线段可以度量长度", ok: true, note: "线段有长度" },
      { text: "直线的长度是 0", ok: false, et: "et_concept", note: "直线无限长，不能说长度是 0" },
    ], "直线、射线、线段的差别在端点个数。"),
    solve(K("kp-plane"), 4, "用端点个数区分直线、射线和线段。", "直线 0 个，射线 1 个，线段 2 个", "直线向两方延伸，射线向一方延伸，线段有两个端点。", ["直线没有端点", "射线有 1 个", "线段有 2 个"]),
    exactBlank(K("kp-plane"), 4, "由不在同一条直线上的三条线段首尾相接围成的图形叫什么？", ["三角形"], "三条线段围成三角形。", [{ answer: "直线", et: "et_concept", note: "直线不能围成封闭图形" }]),
    solve(K("kp-plane"), 5, "点 A、B、C 不共线。能确定几条直线？说明理由。", "3 条", "AB、BC、CA 各确定一条，共 3 条。", ["每两点确定一条", "列出三条", "说明没有第四条"]),
  ]));

  add("kp-seg", finish(K("kp-seg"), [
    numericBlank(K("kp-seg"), 1, "线段 AB=8 cm，C 是中点。AC 是多少厘米？", 4, 1, "中点把线段分成相等的两段，8÷2=4。", [W(8, 1, "et_reading", "写成了整段"), W(2, 1, "et_calc", "除错了"), W(16, 1, "et_formula", "乘了 2")]),
    numericSingle(K("kp-seg"), 1, "A、B、C 在一条直线上，AB=3，BC=5，且 B 在 A、C 之间。AC 等于", 8, 1, "AC=AB+BC=8。", [W(2, 1, "et_reading", "做成了差，那是 B 不在中间"), W(15, 1, "et_calc", "做成了乘法"), W(5, 1, "et_careless", "只写了 BC")]),
    numericBlank(K("kp-seg"), 2, "AC=10，B 在 A、C 之间，AB=4。BC 是多少？", 6, 1, "BC=AC-AB=6。", [W(14, 1, "et_formula", "做成了和"), W(4, 1, "et_reading", "写成了 AB"), W(10, 1, "et_careless", "没有相减")]),
    numericSingle(K("kp-seg"), 2, "M 是 AB 中点，AM=3。AB 等于", 6, 1, "中点到两端相等，AB=6。", [W(3, 1, "et_reading", "只写了半段"), W(9, 1, "et_calc", "多加了一段"), W(12, 1, "et_formula", "又乘了一次")]),
    numericSingle(K("kp-seg"), 3, "A、B、C 共线，AB=7，AC=3，且 C 在 A、B 之间。BC 等于", 4, 1, "BC=AB-AC=4。", [W(10, 1, "et_reading", "C 不在延长线上，不能相加"), W(3, 1, "et_careless", "写成了 AC"), W(7, 1, "et_careless", "写成了 AB")]),
    multi(K("kp-seg"), 3, "下列说法正确的有", [
      { text: "两点之间的距离是连接它们的线段的长", ok: true, note: "距离用线段度量" },
      { text: "中点到两端的距离相等", ok: true, note: "中点的定义" },
      { text: "两点之间的线段有无数条", ok: false, et: "et_concept", note: "两点确定一条线段" },
      { text: "若 B 在 A、C 之间，则 AB+BC=AC", ok: true, note: "线段的和" },
    ], "三点共线且一点在中间时，两段之和等于整段。"),
    solve(K("kp-seg"), 4, "已知 AB=9 cm，点 C 在 AB 上，且 AC=2BC。求 AC、BC。", "AC=6 cm，BC=3 cm", "设 BC=x，则 AC=2x，3x=9，x=3。", ["设 BC=x，AC=2x", "3x=9", "求出 6 和 3"]),
    numericBlank(K("kp-seg"), 4, "一条线段长 12 cm，把它分成 1:2 的两段。较短的一段是多少厘米？", 4, 1, "总份数 3，每份 4 cm。", [W(6, 1, "et_formula", "平均分成了两段"), W(8, 1, "et_reading", "写成了较长的一段"), W(2, 1, "et_calc", "份数算错")]),
    solve(K("kp-seg"), 5, "A、B、C 三点共线，AB=5，BC=3。AC 可能是多少？写出两种情况。", "8 或 2", "B 在 A、C 之间时 AC=8；C 在 A、B 之间时 AC=AB-BC=2。若 A 在 B、C 之间则 AC=|5-3| 仍要按位置讨论，本题两种常见结果是 8 和 2。", ["B 在中间时和为 8", "一点在另两点之间时差为 2", "两种都写出"]),
  ]));

  add("kp-ang", finish(K("kp-ang"), [
    numericBlank(K("kp-ang"), 1, "一个角是 30°，它的 2 倍是多少度？", 60, 1, "30×2=60。", [W(15, 1, "et_formula", "做成了除法"), W(32, 1, "et_calc", "加法代替乘法"), W(90, 1, "et_careless", "用了直角")]),
    numericSingle(K("kp-ang"), 1, "50° 与 20° 的和是", 70, 1, "50+20=70。", [W(30, 1, "et_calc", "做成了差"), W(1000, 1, "et_careless", "把度数相乘"), W(90, 1, "et_reading", "当成了直角")]),
    numericBlank(K("kp-ang"), 2, "平角是多少度？", 180, 1, "平角等于 180°。", [W(90, 1, "et_concept", "那是直角"), W(360, 1, "et_concept", "那是周角"), W(0, 1, "et_careless", "平角不是 0")]),
    numericSingle(K("kp-ang"), 2, "周角是多少度？", 360, 1, "一条射线绕端点转一周是 360°。", [W(180, 1, "et_concept", "那是平角"), W(90, 1, "et_concept", "那是直角"), W(270, 1, "et_calc", "少了 90")]),
    numericSingle(K("kp-ang"), 3, "∠AOB=70°，射线 OC 在角的内部，∠AOC=25°。∠COB 等于", 45, 1, "70-25=45。", [W(95, 1, "et_formula", "做成了和"), W(25, 1, "et_reading", "写成了已知的一部分"), W(70, 1, "et_careless", "没有相减")]),
    multi(K("kp-ang"), 3, "下列说法正确的有", [
      { text: "直角是 90°", ok: true, note: "直角的度数" },
      { text: "平角是 90°", ok: false, et: "et_concept", note: "平角是 180°" },
      { text: "周角是 360°", ok: true, note: "一周是 360°" },
      { text: "小于 90° 的角都是钝角", ok: false, et: "et_concept", note: "小于 90° 是锐角" },
    ], "锐角小于 90°，钝角大于 90° 且小于 180°。"),
    solve(K("kp-ang"), 4, "一个角是 35°。求它的余角和补角。", "余角 55°，补角 145°", "90-35=55，180-35=145。", ["用 90 减得余角", "用 180 减得补角", "两个结果都写出"]),
    numericBlank(K("kp-ang"), 4, "时钟 3 点时，时针与分针的夹角是多少度？", 90, 1, "3 点时分针指向 12，时针指向 3，夹角是直角 90°。", [W(30, 1, "et_calc", "只算了一大格"), W(180, 1, "et_concept", "不是平角"), W(60, 1, "et_careless", "按两大格计算")]),
    solve(K("kp-ang"), 5, "∠1 与 ∠2 互余，且 ∠1 比 ∠2 大 20°。求这两个角。", "55° 和 35°", "设较小角 x，则 x+(x+20)=90，2x=70，x=35。", ["设未知数并列出和为 90", "解得 35 和 55", "两个角都写出"]),
  ]));

  add("kp-comp", finish(K("kp-comp"), [
    numericBlank(K("kp-comp"), 1, "28° 的余角是多少度？", 62, 1, "90-28=62。", [W(152, 1, "et_formula", "求成了补角"), W(28, 1, "et_reading", "写成了原角"), W(90, 1, "et_careless", "没有相减")]),
    numericSingle(K("kp-comp"), 1, "40° 的补角是", 140, 1, "180-40=140。", [W(50, 1, "et_formula", "求成了余角"), W(40, 1, "et_reading", "没有做减法"), W(180, 1, "et_careless", "写成了平角")]),
    numericBlank(K("kp-comp"), 2, "一个角的余角是 15°。这个角是多少度？", 75, 1, "90-15=75。", [W(165, 1, "et_formula", "用了 180"), W(15, 1, "et_reading", "把余角当成了这个角"), W(105, 1, "et_calc", "减法算错")]),
    numericSingle(K("kp-comp"), 2, "若两个角互余，且一个是另一个的 2 倍。较大的角是", 60, 1, "x+2x=90，较大角 60°。", [W(45, 1, "et_careless", "平均分成了两个 45°"), W(30, 1, "et_reading", "写成了较小角"), W(120, 1, "et_formula", "用了补角关系")]),
    single(K("kp-comp"), 3, "互为补角的两个角", "和为 180°", [
      { text: "和为 90°", errorType: "et_formula", note: "那是余角" },
      { text: "一定都是锐角", errorType: "et_concept", note: "一个钝角可以和一个锐角互补" },
      { text: "差一定是 90°", errorType: "et_calc", note: "差没有这个限制" },
    ], "互补是和为 180°，互余是和为 90°。"),
    multi(K("kp-comp"), 3, "下列说法正确的有", [
      { text: "30° 与 60° 互余", ok: true, note: "和为 90°" },
      { text: "30° 与 60° 互补", ok: false, et: "et_formula", note: "和不是 180°" },
      { text: "同角的余角相等", ok: true, note: "都等于 90° 减去这个角" },
      { text: "钝角有余角", ok: false, et: "et_condition", note: "钝角大于 90°，没有余角" },
    ], "余角、补角都是两个角之间的和的关系。"),
    solve(K("kp-comp"), 4, "一个角是 36°。它的余角的补角是多少度？", "126°", "余角 54°，54° 的补角是 180-54=126°。", ["先求余角 54°", "再求补角", "得到 126°"]),
    numericBlank(K("kp-comp"), 4, "两个角的和是 180°，差是 20°。较大的角是多少度？", 100, 1, "较大角是 (180+20)/2=100。", [W(80, 1, "et_reading", "写成了较小角"), W(90, 1, "et_calc", "只取了平均"), W(160, 1, "et_formula", "用差直接去减")]),
    solve(K("kp-comp"), 5, "∠1 与 ∠2 互补，∠2 与 ∠3 互补。说明 ∠1=∠3。", "同角（或等角）的补角相等，所以 ∠1=∠3", "∠1=180°-∠2，∠3=180°-∠2，因此相等。", ["写出两个补角关系", "都表示成 180° 减 ∠2", "得出相等"]),
  ]));

  add("kp-vert", finish(K("kp-vert"), [
    numericBlank(K("kp-vert"), 1, "两条直线相交，一个角是 35°。它的对顶角是多少度？", 35, 1, "对顶角相等，仍是 35°。", [W(145, 1, "et_formula", "求成了邻补角"), W(55, 1, "et_formula", "求成了余角"), W(70, 1, "et_calc", "把度数加倍")]),
    numericSingle(K("kp-vert"), 1, "对顶角之一是 110°，另一个对顶角是", 110, 1, "对顶角相等。", [W(70, 1, "et_formula", "求成了补角"), W(20, 1, "et_calc", "用 90 去减"), W(220, 1, "et_careless", "把度数加倍")]),
    numericBlank(K("kp-vert"), 2, "两条直线相交，一个角是 40°。它的邻补角是多少度？", 140, 1, "相邻两角组成平角，180-40=140。", [W(40, 1, "et_concept", "邻补角不是对顶角"), W(50, 1, "et_formula", "求成了余角"), W(90, 1, "et_careless", "当成了直角")]),
    numericSingle(K("kp-vert"), 2, "两条直线相交形成的四个角中，锐角有几个？已知其中一个角是 40°。", 2, 1, "两个对顶的 40° 是锐角，另外两个是 140°。", [W(1, 1, "et_careless", "漏了对顶的那个"), W(4, 1, "et_concept", "钝角不是锐角"), W(0, 1, "et_reading", "40° 是锐角")]),
    single(K("kp-vert"), 3, "对顶角相等的依据是", "它们都与同一个邻补角互补", [
      { text: "它们是同一个角", errorType: "et_concept", note: "对顶角是两个角" },
      { text: "它们的和是 90°", errorType: "et_formula", note: "一般不是余角" },
      { text: "它们一定都是 45°", errorType: "et_condition", note: "度数由相交情况决定" },
    ], "每个角都和邻补角合成 180°，所以两个对顶角相等。"),
    multi(K("kp-vert"), 3, "两条直线相交，其中一个角是 50°。正确的有", [
      { text: "对顶角是 50°", ok: true, note: "对顶角相等" },
      { text: "邻补角是 130°", ok: true, note: "180-50=130" },
      { text: "四个角都是 50°", ok: false, et: "et_concept", note: "还有两个 130° 的角" },
      { text: "邻补角是 40°", ok: false, et: "et_formula", note: "不是用 90 去减" },
    ], "对顶角相等，邻角互补。"),
    solve(K("kp-vert"), 4, "两条直线相交，∠1=68°。求∠1 的对顶角和邻补角。", "对顶角 68°，邻补角 112°", "对顶角相等；邻补角 180-68=112。", ["对顶角写 68°", "用 180 减", "得到 112°"]),
    numericBlank(K("kp-vert"), 4, "相交直线中，一对邻补角的比是 2:3。较小的角是多少度？", 72, 1, "2+3=5 份，180÷5=36，较小角 72°。", [W(108, 1, "et_reading", "写成了较大角"), W(90, 1, "et_calc", "平均分了"), W(36, 1, "et_careless", "只写了一份")]),
    solve(K("kp-vert"), 5, "说明：两条直线相交，如果有一个角是直角，那么四个角都是直角。", "四个角都是 90°", "邻补角是 180-90=90，对顶角也是 90，所以四个都是直角。", ["邻补角也是 90°", "对顶角是 90°", "四个角都是直角"]),
  ]));

  add("kp-perp", finish(K("kp-perp"), [
    numericBlank(K("kp-perp"), 1, "两条直线互相垂直，它们的夹角是多少度？", 90, 1, "垂直就是夹角为 90°。", [W(180, 1, "et_concept", "那是平角"), W(0, 1, "et_concept", "垂直不是重合"), W(45, 1, "et_calc", "取了直角的一半")]),
    single(K("kp-perp"), 1, "点到直线的距离是", "该点到垂足的线段长", [
      { text: "该点到直线上任意一点的距离", errorType: "et_concept", note: "距离是最短的那一条，即垂线段" },
      { text: "这条直线的长度", errorType: "et_reading", note: "直线没有确定的长度" },
      { text: "0", errorType: "et_condition", note: "只有点在直线上时距离才是 0" },
    ], "点到直线的距离是垂线段的长度。"),
    numericBlank(K("kp-perp"), 2, "直线外一点到直线的垂线段长 5 cm。这一点到直线的距离是多少厘米？", 5, 1, "距离就是这条垂线段的长。", [W(10, 1, "et_calc", "无故加倍"), W(0, 1, "et_concept", "点在直线外，距离不是 0"), W(25, 1, "et_formula", "做成了平方")]),
    numericSingle(K("kp-perp"), 2, "过直线外一点，可以作几条这条直线的垂线？", 1, 1, "过直线外一点有且只有一条垂线。", [W(2, 1, "et_concept", "垂线是唯一的"), W(0, 1, "et_condition", "点在直线外可以作垂线"), W(4, 1, "et_calc", "与相交成的角的个数混淆")]),
    single(K("kp-perp"), 3, "若 AB⊥CD，垂足为 O，则 ∠AOC 等于", "90°", [
      { text: "180°", errorType: "et_concept", note: "垂直的夹角是直角" },
      { text: "45°", errorType: "et_calc", note: "没有理由取一半" },
      { text: "0°", errorType: "et_reading", note: "两条直线不重合" },
    ], "互相垂直的两条直线交成 90°。"),
    multi(K("kp-perp"), 3, "下列说法正确的有", [
      { text: "垂直用符号 ⊥ 表示", ok: true, note: "⊥ 读作垂直于" },
      { text: "点到直线的距离是垂线段的长", ok: true, note: "距离的定义" },
      { text: "两条直线相交就一定垂直", ok: false, et: "et_concept", note: "夹角必须是 90°" },
      { text: "过一点可以作一条直线的无数条垂线", ok: false, et: "et_concept", note: "垂线是唯一的" },
    ], "垂直是特殊的相交，夹角为直角。"),
    solve(K("kp-perp"), 4, "点 P 到直线 l 的垂足是 H，PH=6。P 到 l 上另一点 A 的距离是 10。求 HA。", "HA=8", "PH 垂直于 l，所以三角形 PHA 是直角三角形，HA=√(10²-6²)=8。", ["指出 PH 是直角边", "用勾股定理", "算出 8"]),
    numericBlank(K("kp-perp"), 4, "直角三角形两条直角边垂直。若一个锐角是 32°，另一个锐角是多少度？", 58, 1, "两锐角互余，90-32=58。", [W(148, 1, "et_formula", "求成了补角"), W(32, 1, "et_reading", "写成了已知角"), W(90, 1, "et_careless", "没有相减")]),
    solve(K("kp-perp"), 5, "说明：直线外一点与直线上各点的连线中，垂线段最短。", "垂线段是点到直线的距离，所以最短", "其他连线是斜线段。在斜线和垂线组成的直角三角形中，斜边大于直角边，所以垂线段最短。", ["其他连线构成直角三角形的斜边", "斜边大于直角边", "结论是垂线段最短"]),
  ]));

  add("kp-angle3", finish(K("kp-angle3"), [
    exactBlank(K("kp-angle3"), 1, "两条直线被第三条直线所截，在截线同侧、两条被截直线同一方的一对角叫什么角？", ["同位角"], "位置相同的一对角是同位角。", [{ answer: "内错角", et: "et_concept", note: "内错角在截线两侧" }]),
    single(K("kp-angle3"), 1, "在两条直线之间、截线两侧的一对角是", "内错角", [
      { text: "同位角", errorType: "et_concept", note: "同位角在截线同侧" },
      { text: "对顶角", errorType: "et_reading", note: "对顶角来自两直线相交" },
      { text: "同旁内角", errorType: "et_concept", note: "同旁内角在截线同侧" },
    ], "内错角：内部，并且错开在截线两侧。"),
    single(K("kp-angle3"), 2, "同旁内角的位置是", "两条直线之间，并且在截线同侧", [
      { text: "在截线两侧", errorType: "et_concept", note: "那是内错角的一侧特征" },
      { text: "一定相等", errorType: "et_condition", note: "只有平行时同旁内角才互补，且不一定相等" },
      { text: "在两条直线的外部", errorType: "et_reading", note: "“内”表示在两条直线之间" },
    ], "同旁内角在内部且同侧。"),
    numericBlank(K("kp-angle3"), 2, "两条直线被第三条所截，可以形成多少个同位角？按“角的个数”计，同位角一共有几个（成对之前先数能称为同位角关系中的角，本题问：一对相交形成的 8 个角里，同位角有几对）？", 4, 1, "8 个角中，同位角有 4 对。", [W(2, 1, "et_careless", "少看了另一侧"), W(8, 1, "et_reading", "把角的个数当成对数"), W(1, 1, "et_concept", "不只一对")]),
    single(K("kp-angle3"), 3, "识别三线八角时，首先要找到", "截线", [
      { text: "对顶角", errorType: "et_method", note: "对顶角不是三线八角的分类标准" },
      { text: "直角", errorType: "et_condition", note: "这些角不一定是直角" },
      { text: "中点", errorType: "et_reading", note: "与中点无关" },
    ], "先确定哪一条是截线，再看角在截线的哪一侧、在两条直线的内部还是外部。"),
    multi(K("kp-angle3"), 3, "下列说法正确的有", [
      { text: "同位角在截线的同侧", ok: true, note: "位置相同" },
      { text: "内错角在截线的两侧", ok: true, note: "错开" },
      { text: "同旁内角一定互补", ok: false, et: "et_condition", note: "两直线平行时才互补" },
      { text: "对顶角就是内错角", ok: false, et: "et_concept", note: "对顶角是两条直线相交形成的" },
    ], "三线八角先看位置，相等或互补要有平行条件。"),
    solve(K("kp-angle3"), 4, "用自己的话说明同位角、内错角、同旁内角的位置差别。", "同位角同侧；内错角在内部且异侧；同旁内角在内部且同侧", "三类角都由截线和两条直线形成，差别在同侧或异侧、内部或对应位置。", ["说明同位角", "说明内错角", "说明同旁内角"]),
    exactBlank(K("kp-angle3"), 4, "两条直线平行时，同旁内角的数量关系是“互补”还是“相等”？", ["互补"], "两直线平行，同旁内角互补。", [{ answer: "相等", et: "et_formula", note: "相等的是同位角和内错角" }]),
    solve(K("kp-angle3"), 5, "直线 AB、CD 被 EF 所截。∠1 与 ∠2 是内错角，∠1=70°，且 AB∥CD。求 ∠2，并写出用到的位置名称。", "∠2=70°", "内错角在平行时相等，所以 ∠2=70°。", ["指出是内错角", "由平行得到相等", "写出 70°"]),
  ]));

  add("kp-parj", finish(K("kp-parj"), [
    exactBlank(K("kp-parj"), 1, "同位角相等，可以判定两条直线怎样？填“平行”或“垂直”。", ["平行"], "同位角相等，两直线平行。", [{ answer: "垂直", et: "et_formula", note: "垂直要看夹角是不是 90°" }]),
    single(K("kp-parj"), 1, "能够判定 AB∥CD 的条件是", "内错角相等", [
      { text: "对顶角相等", errorType: "et_concept", note: "对顶角总相等，不能用来判定另一组直线平行" },
      { text: "同旁内角相等", errorType: "et_formula", note: "同旁内角应互补" },
      { text: "有一个角是锐角", errorType: "et_condition", note: "锐角不能判定平行" },
    ], "内错角相等是平行线的判定方法之一。"),
    numericBlank(K("kp-parj"), 2, "同位角分别是 70° 和 70°。若要用同旁内角来检验，与 70° 的同位角相邻的同旁内角应是多少度才符合平行？", 110, 1, "平行时同旁内角互补，180-70=110。", [W(70, 1, "et_formula", "同旁内角不是相等"), W(20, 1, "et_calc", "用 90 去减"), W(180, 1, "et_careless", "没有减")]),
    single(K("kp-parj"), 2, "同旁内角互补，则", "两条直线平行", [
      { text: "两条直线垂直", errorType: "et_formula", note: "互补不是垂直" },
      { text: "这两条直线一定重合", errorType: "et_concept", note: "平行线不相交" },
      { text: "不能得到任何结论", errorType: "et_method", note: "这正是判定定理" },
    ], "同旁内角互补可以判定平行。"),
    numericSingle(K("kp-parj"), 3, "截线一侧的同位角一个是 65°，另一个是 115°。这两条直线平行吗？若把“平行”记为 1、“不平行”记为 0，应填", 0, 1, "同位角不相等，不能判定平行，按题意填 0。", [W(1, 1, "et_concept", "65° 不等于 115°"), W(180, 1, "et_reading", "题意是填 0 或 1"), W(65, 1, "et_careless", "写成了角度")]),
    multi(K("kp-parj"), 3, "下列可以判定两直线平行的有", [
      { text: "同位角相等", ok: true, note: "判定定理" },
      { text: "内错角相等", ok: true, note: "判定定理" },
      { text: "同旁内角互补", ok: true, note: "判定定理" },
      { text: "对顶角相等", ok: false, et: "et_concept", note: "对顶角相等总成立，不能判定平行" },
    ], "三条判定：同位角相等、内错角相等、同旁内角互补。"),
    solve(K("kp-parj"), 4, "直线 a、b 被 c 所截，一对内错角都是 48°。判断 a 与 b 是否平行，并写出依据。", "a∥b，因为内错角相等", "内错角相等，两直线平行。", ["算出或指出两个角都是 48°", "指出它们是内错角", "得出平行"]),
    exactBlank(K("kp-parj"), 4, "同旁内角互补时，两条直线的关系是？填“平行”。", ["平行"], "这是平行线的判定。", [{ answer: "垂直", et: "et_formula", note: "互补不能推出垂直" }]),
    solve(K("kp-parj"), 5, "已知同位角 ∠1=∠2。∠2 的对顶角是 ∠3。说明 ∠1 与 ∠3 也相等，并由此仍可判定平行。", "∠1=∠3，仍可用同位或内错关系判定平行", "对顶角 ∠2=∠3，所以 ∠1=∠3。相等的这一对如果是内错角或同位角，就可以判定平行。", ["由对顶角得 ∠2=∠3", "等量代换得 ∠1=∠3", "说明仍能判定平行"]),
  ]));

  add("kp-parp", finish(K("kp-parp"), [
    numericBlank(K("kp-parp"), 1, "AB∥CD，同位角 ∠1=70°。与它对应的同位角 ∠2 是多少度？", 70, 1, "两直线平行，同位角相等。", [W(110, 1, "et_formula", "求成了同旁内角"), W(20, 1, "et_calc", "用 90 去减"), W(140, 1, "et_careless", "用 2 倍再减")]),
    numericSingle(K("kp-parp"), 1, "AB∥CD，同旁内角之一是 55°。另一个同旁内角是", 125, 1, "同旁内角互补，180-55=125。", [W(55, 1, "et_formula", "误当成相等"), W(35, 1, "et_calc", "求成了余角"), W(180, 1, "et_careless", "没有相减")]),
    numericBlank(K("kp-parp"), 2, "AB∥CD，内错角 ∠1=38°。另一个内错角是多少度？", 38, 1, "两直线平行，内错角相等。", [W(142, 1, "et_formula", "求成了补角"), W(52, 1, "et_calc", "求成了余角"), W(76, 1, "et_careless", "把度数加倍")]),
    numericSingle(K("kp-parp"), 2, "AB∥CD，截线与 AB 的夹角是 80°，且这个角与所求角是同位角。所求角是", 80, 1, "同位角相等。", [W(100, 1, "et_formula", "求成了补角"), W(10, 1, "et_calc", "用 90 去减"), W(160, 1, "et_careless", "加倍")]),
    numericSingle(K("kp-parp"), 3, "AB∥CD，∠1 与 ∠2 是同旁内角，∠1=3∠2。∠2 等于", 45, 1, "3x+x=180，x=45。", [W(135, 1, "et_reading", "写成了较大的角"), W(60, 1, "et_formula", "当成了互余"), W(90, 1, "et_calc", "平均分成两个直角")]),
    multi(K("kp-parp"), 3, "AB∥CD 时，正确的有", [
      { text: "同位角相等", ok: true, note: "平行线的性质" },
      { text: "内错角相等", ok: true, note: "平行线的性质" },
      { text: "同旁内角互补", ok: true, note: "平行线的性质" },
      { text: "同旁内角相等", ok: false, et: "et_formula", note: "同旁内角互补，一般不相等" },
    ], "性质与判定的条件和结论正好对调。"),
    solve(K("kp-parp"), 4, "AB∥CD，∠1=64°，∠1 与 ∠2 是内错角。求 ∠2，并写理由。", "∠2=64°", "两直线平行，内错角相等。", ["写出平行条件", "指出内错角", "得到 64°"]),
    numericBlank(K("kp-parp"), 4, "AB∥CD，一条截线使一对同旁内角分别为 x 和 2x。x 等于多少度？", 60, 1, "x+2x=180，x=60。", [W(120, 1, "et_reading", "写成了 2x"), W(90, 1, "et_calc", "没有按 1:2 分配"), W(45, 1, "et_formula", "当成了互余")]),
    solve(K("kp-parp"), 5, "AB∥CD，∠1=70°，∠1 与 ∠2 是同旁内角。求 ∠2。若再知道 ∠2 的对顶角是 ∠3，求 ∠3。", "∠2=110°，∠3=110°", "同旁内角互补得 110°。对顶角相等，∠3 也是 110°。", ["由平行得互补", "算出 110°", "对顶角仍是 110°"]),
  ]));
}
