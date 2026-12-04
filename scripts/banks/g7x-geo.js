import { exactBlank, finish, multi, numericBlank, numericSingle, single, solve, W } from "../factory.js";

export function buildG7xGeo(kpById, add) {
  const K = (id) => kpById[id];

  add("kp-ineqsolve", finish(K("kp-ineqsolve"), [
    numericBlank(K("kp-ineqsolve"), 1, "解不等式 x+3>7。x 大于", 4, 1, "两边减 3，x>4。", [W(10, 1, "et_sign", "做成了加法"), W(7, 1, "et_reading", "写成了右边"), W(3, 1, "et_careless", "写成了加数")]),
    numericSingle(K("kp-ineqsolve"), 1, "解不等式 2x<10。x 小于", 5, 1, "两边除以 2，方向不变，x<5。", [W(10, 1, "et_method", "没有除以 2"), W(8, 1, "et_calc", "用减法"), W(20, 1, "et_formula", "做成了乘法")]),
    numericBlank(K("kp-ineqsolve"), 2, "解不等式 3x-1≥8。x 大于或等于", 3, 1, "3x≥9，x≥3。", [W(9, 1, "et_method", "没有除以 3"), W(7, 1, "et_calc", "8-1 没有再除"), W(1, 1, "et_sign", "移项方向反了")]),
    numericSingle(K("kp-ineqsolve"), 2, "解不等式 -x≤4。x 大于或等于多少？填这个界。", -4, 1, "两边乘 -1 变号，x≥-4。", [W(4, 1, "et_sign", "没有变号"), W(-1, 1, "et_careless", "写成了系数"), W(0, 1, "et_concept", "界不是 0")]),
    numericSingle(K("kp-ineqsolve"), 3, "不等式 2x+1>7 的正整数解中最小的是", 4, 1, "2x>6，x>3，最小正整数解是 4。", [W(3, 1, "et_condition", "3 不在解集里"), W(7, 1, "et_reading", "写成了右边"), W(2, 1, "et_calc", "只写了系数")]),
    multi(K("kp-ineqsolve"), 3, "下列解集正确的有", [
      { text: "x+1>2 的解集是 x>1", ok: true, note: "两边减 1" },
      { text: "x+1>2 的解集是 x>2", ok: false, et: "et_careless", note: "右边也要减 1" },
      { text: "-2x<6 的解集是 x>-3", ok: true, note: "除以 -2 要变号" },
      { text: "-2x<6 的解集是 x<-3", ok: false, et: "et_sign", note: "没有改变不等号方向" },
    ], "解不等式时，除以负数必须改变不等号方向。"),
    solve(K("kp-ineqsolve"), 4, "解不等式 5-2x≥1，并把解集写成 x≤某数。", "x≤2", " -2x≥-4，两边除以 -2 得 x≤2。", ["移项得 -2x≥-4", "除以 -2 并变号", "写成 x≤2"]),
    numericBlank(K("kp-ineqsolve"), 4, "不等式 x<5 的正整数解有多少个？", 4, 1, "1、2、3、4，共 4 个。", [W(5, 1, "et_condition", "5 不小于 5"), W(3, 1, "et_careless", "漏了一个"), W(9, 1, "et_calc", "把负数也数进去了")]),
    solve(K("kp-ineqsolve"), 5, "解不等式 (x-1)/2 ≥ 3，并写出一个整数解。", "x≥7，例如 7", "x-1≥6，x≥7。7 是一个解。", ["两边乘 2", "得到 x≥7", "举出整数解 7"]),
  ]));

  add("kp-ineqset", finish(K("kp-ineqset"), [
    numericBlank(K("kp-ineqset"), 1, "不等式组 x>2 且 x>5 的解集是 x 大于", 5, 1, "取更严格的那个下界，x>5。", [W(2, 1, "et_concept", "取了较松的下界"), W(7, 1, "et_calc", "把两个界相加"), W(3, 1, "et_careless", "取了差")]),
    numericSingle(K("kp-ineqset"), 1, "x<4 且 x<1 的解集是 x 小于", 1, 1, "两个上界取较小的，x<1。", [W(4, 1, "et_concept", "取了较大的上界"), W(5, 1, "et_calc", "相加了"), W(3, 1, "et_careless", "取了差")]),
    numericBlank(K("kp-ineqset"), 2, "1<x<4 的整数解有多少个？", 2, 1, "整数是 2 和 3，共 2 个。", [W(3, 1, "et_condition", "把端点 1 或 4 算进去了"), W(4, 1, "et_reading", "写成了上界"), W(1, 1, "et_careless", "漏了一个")]),
    numericSingle(K("kp-ineqset"), 2, "x≥2 且 x≤2 的解是", 2, 1, "只有 x=2。", [W(0, 1, "et_concept", "解集不是空的"), W(4, 1, "et_calc", "把两个界相加"), W(1, 1, "et_careless", "写成了不等式个数")]),
    single(K("kp-ineqset"), 3, "x>3 且 x<2 的解集是", "空集", [
      { text: "2<x<3", errorType: "et_concept", note: "两个范围没有公共部分" },
      { text: "x>3", errorType: "et_reading", note: "还要同时小于 2" },
      { text: "全体实数", errorType: "et_concept", note: "并不是随便哪个数都满足" },
    ], "大于 3 并且小于 2 不可能，解集是空集。"),
    multi(K("kp-ineqset"), 3, "下列解集正确的有", [
      { text: "x>1 且 x>4 的解集是 x>4", ok: true, note: "同向取更严的" },
      { text: "x>1 且 x<4 的解集是 1<x<4", ok: true, note: "一左一右取中间" },
      { text: "x>4 且 x<1 的解集是 1<x<4", ok: false, et: "et_concept", note: "没有公共部分" },
      { text: "x≥2 且 x≤5 包含 2 和 5", ok: true, note: "等号成立" },
    ], "不等式组的解是各个解集的公共部分。"),
    solve(K("kp-ineqset"), 4, "解不等式组：x+1>3 且 2x<10。", "1<x<5", "第一式 x>2 不对，x+1>3 得 x>2；第二式 x<5。公共部分是 2<x<5。", ["由第一式得 x>2", "由第二式得 x<5", "写成 2<x<5"]),
    numericBlank(K("kp-ineqset"), 4, "2≤x<6 的整数解有多少个？", 4, 1, "2、3、4、5，共 4 个。6 取不到。", [W(5, 1, "et_condition", "把 6 也算了"), W(3, 1, "et_careless", "漏了 2"), W(6, 1, "et_reading", "写成了上界")]),
    solve(K("kp-ineqset"), 5, "解不等式组 x-2≥1 且 x+3<8，并写出全部整数解。", "3≤x<5，整数解 3 和 4", "x≥3 且 x<5。整数解是 3、4。", ["得到 x≥3", "得到 x<5", "列出 3 和 4"]),
  ]));

  add("kp-tri", finish(K("kp-tri"), [
    numericBlank(K("kp-tri"), 1, "5、7 能否与 3 构成三角形？能填 1，不能填 0。", 0, 1, "3+5=8 不大于 7，不能构成。", [W(1, 1, "et_concept", "两边之和必须大于第三边"), W(15, 1, "et_calc", "把三边相加了"), W(2, 1, "et_careless", "用了差")]),
    numericSingle(K("kp-tri"), 1, "两边为 5 和 7。第三边为整数时，最大可以是", 11, 1, "第三边小于 12，最大整数是 11。", [W(12, 1, "et_condition", "和等于 12 不能构成"), W(13, 1, "et_calc", "大于两边之和"), W(7, 1, "et_reading", "写成了已知边")]),
    numericBlank(K("kp-tri"), 2, "两边为 5 和 7。第三边为整数时，最小可以是", 3, 1, "第三边大于 2，最小整数是 3。", [W(2, 1, "et_condition", "差等于 2 不能构成"), W(1, 1, "et_calc", "太短"), W(5, 1, "et_reading", "写成了较短的已知边")]),
    numericSingle(K("kp-tri"), 2, "两边 5、7 时，第三边的整数可能值有多少个？", 9, 1, "3 到 11 共 9 个。", [W(11, 1, "et_careless", "写成了最大值"), W(10, 1, "et_condition", "把不能取的端点算进去了"), W(7, 1, "et_calc", "只做了减法")]),
    single(K("kp-tri"), 3, "能构成三角形的是", "3、4、5", [
      { text: "1、2、3", errorType: "et_concept", note: "1+2 不大于 3" },
      { text: "2、3、6", errorType: "et_concept", note: "2+3 不大于 6" },
      { text: "1、1、3", errorType: "et_concept", note: "1+1 不大于 3" },
    ], "任意两边之和要大于第三边。3+4>5，3+5>4，4+5>3。"),
    multi(K("kp-tri"), 3, "下列说法正确的有", [
      { text: "3、4、5 能构成三角形", ok: true, note: "满足三边关系" },
      { text: "2、2、4 能构成三角形", ok: false, et: "et_condition", note: "2+2 不大于 4" },
      { text: "等腰三角形的两腰相等", ok: true, note: "定义" },
      { text: "任意三边都能构成三角形", ok: false, et: "et_concept", note: "必须满足两边之和大于第三边" },
    ], "相等时只能首尾相接成一条线段，不能围成三角形。"),
    solve(K("kp-tri"), 4, "两边长 6 cm 和 8 cm。求第三边的整数取值范围。", "大于 2 且小于 14 的整数，即 3 到 13", "|8-6|<x<8+6，所以 3 到 13。", ["写出大于 2", "写出小于 14", "列出整数 3 到 13"]),
    numericBlank(K("kp-tri"), 4, "等腰三角形腰长 5，底边长可以是 6 吗？能填 1，不能填 0。", 1, 1, "5+5>6，5+6>5，可以。", [W(0, 1, "et_concept", "三边关系是满足的"), W(6, 1, "et_reading", "题意是填 0 或 1"), W(5, 1, "et_careless", "写成了腰长")]),
    solve(K("kp-tri"), 5, "等腰三角形一边是 4，另一边是 9。腰长是多少？说明为什么底不能是 9。", "腰长是 9，底是 4", "若腰为 4，则 4+4 不大于 9，不能作底。所以腰是 9，底是 4。", ["排除腰长为 4", "确定腰是 9", "底是 4"]),
  ]));

  add("kp-trisum", finish(K("kp-trisum"), [
    numericBlank(K("kp-trisum"), 1, "三角形两个内角是 50° 和 60°。第三个内角是", 70, 1, "180-50-60=70。", [W(110, 1, "et_calc", "只减了一个角"), W(90, 1, "et_careless", "当成了直角"), W(180, 1, "et_reading", "没有减")]),
    numericSingle(K("kp-trisum"), 1, "直角三角形一个锐角是 35°。另一个锐角是", 55, 1, "90-35=55。", [W(65, 1, "et_calc", "用 100 去减"), W(35, 1, "et_reading", "写成了已知角"), W(145, 1, "et_formula", "求成了补角")]),
    numericBlank(K("kp-trisum"), 2, "三角形一个外角是 110°。与它不相邻的两个内角之和是", 110, 1, "外角等于不相邻两内角之和。", [W(70, 1, "et_formula", "求成了邻补内角"), W(180, 1, "et_concept", "不是内角和"), W(55, 1, "et_calc", "把外角分了一半")]),
    numericSingle(K("kp-trisum"), 2, "等边三角形每个内角是", 60, 1, "180÷3=60。", [W(90, 1, "et_concept", "不是直角"), W(45, 1, "et_calc", "除错了"), W(120, 1, "et_formula", "求成了外角")]),
    numericSingle(K("kp-trisum"), 3, "三角形一个外角是 100°，一个不相邻内角是 40°。另一个不相邻内角是", 60, 1, "100-40=60。", [W(80, 1, "et_formula", "求成了邻补内角"), W(40, 1, "et_reading", "写成了已知内角"), W(140, 1, "et_calc", "相加了")]),
    multi(K("kp-trisum"), 3, "下列说法正确的有", [
      { text: "三角形内角和是 180°", ok: true, note: "内角和定理" },
      { text: "三角形外角和是 180°", ok: false, et: "et_formula", note: "外角和是 360°" },
      { text: "外角等于不相邻两内角之和", ok: true, note: "外角定理" },
      { text: "直角三角形有两个直角", ok: false, et: "et_concept", note: "只有一个直角，否则内角和超过 180°" },
    ], "内角和 180°，每个顶点取一个外角时外角和是 360°。"),
    solve(K("kp-trisum"), 4, "等腰三角形顶角 40°。求一个底角。", "70°", "两个底角相等，(180-40)/2=70。", ["底角相等", "用 180 减去顶角", "除以 2 得 70°"]),
    numericBlank(K("kp-trisum"), 4, "三角形三个外角（每个顶点一个）的和是多少度？", 360, 1, "外角和是 360°。", [W(180, 1, "et_formula", "写成了内角和"), W(90, 1, "et_careless", "当成了直角"), W(540, 1, "et_calc", "把内角和再加了一遍")]),
    solve(K("kp-trisum"), 5, "一个外角是 120°，它的两个不相邻内角相等。求这两个内角和这个外角相邻的内角。", "不相邻内角各 60°，相邻内角 60°", "两个不相邻内角之和是 120°，各为 60°。相邻内角是 180-120=60°。这其实是等边三角形。", ["不相邻内角各 60°", "相邻内角 60°", "三个结果一致"]),
  ]));

  add("kp-poly", finish(K("kp-poly"), [
    numericBlank(K("kp-poly"), 1, "六边形的内角和是多少度？", 720, 1, "(6-2)×180=720。", [W(1080, 1, "et_formula", "用了 n×180"), W(360, 1, "et_concept", "写成了外角和"), W(180, 1, "et_careless", "当成了三角形")]),
    numericSingle(K("kp-poly"), 1, "任意多边形的外角和是", 360, 1, "每个顶点取一个外角，和为 360°。", [W(180, 1, "et_formula", "写成了三角形内角和"), W(720, 1, "et_reading", "写成了六边形内角和"), W(90, 1, "et_careless", "当成了直角")]),
    numericBlank(K("kp-poly"), 2, "正五边形一个内角是多少度？", 108, 1, "内角和 (5-2)×180=540，每个内角 540÷5=108。", [W(72, 1, "et_formula", "求成了外角"), W(540, 1, "et_method", "没有除以边数"), W(120, 1, "et_calc", "按六边形计算")]),
    numericSingle(K("kp-poly"), 2, "正多边形一个外角是 40°。它有几条边？", 9, 1, "360÷40=9。", [W(40, 1, "et_reading", "写成了外角度数"), W(8, 1, "et_calc", "除错了"), W(360, 1, "et_careless", "写成了外角和")]),
    numericSingle(K("kp-poly"), 3, "一个多边形内角和是 900°。它有几条边？", 7, 1, "(n-2)×180=900，n-2=5，n=7。", [W(5, 1, "et_method", "只求了 n-2"), W(9, 1, "et_calc", "900÷100"), W(6, 1, "et_careless", "少加了 1")]),
    multi(K("kp-poly"), 3, "下列说法正确的有", [
      { text: "n 边形内角和是 (n-2)×180°", ok: true, note: "内角和公式" },
      { text: "多边形外角和随边数增大而增大", ok: false, et: "et_formula", note: "外角和总是 360°" },
      { text: "正六边形每个内角是 120°", ok: true, note: "720÷6=120" },
      { text: "三角形外角和是 180°", ok: false, et: "et_concept", note: "也是 360°" },
    ], "内角和随边数增加，外角和不变。"),
    solve(K("kp-poly"), 4, "正八边形的一个内角和一个外角各是多少度？", "内角 135°，外角 45°", "外角 360÷8=45，内角 180-45=135。", ["外角 45°", "内角 135°", "两者互补"]),
    numericBlank(K("kp-poly"), 4, "若一个多边形每个内角都是 150°，它有几条边？", 12, 1, "外角 30°，360÷30=12。", [W(10, 1, "et_calc", "除错了"), W(6, 1, "et_formula", "用了错误公式"), W(150, 1, "et_reading", "写成了内角")]),
    solve(K("kp-poly"), 5, "一个多边形的内角和等于外角和的 2 倍。求边数。", "6 条边", "内角和 2×360=720，(n-2)×180=720，n=6。", ["内角和是 720°", "列出 (n-2)×180=720", "求出 n=6"]),
  ]));

  add("kp-tile", finish(K("kp-tile"), [
    numericBlank(K("kp-tile"), 1, "正六边形每个内角 120°。单独密铺时，一个顶点周围要排几个？", 3, 1, "360÷120=3。", [W(6, 1, "et_reading", "写成了边数"), W(2, 1, "et_calc", "除错了"), W(120, 1, "et_careless", "写成了内角")]),
    single(K("kp-tile"), 1, "能单独密铺平面的正多边形是", "正六边形", [
      { text: "正五边形", errorType: "et_concept", note: "内角 108° 不能整除 360°" },
      { text: "正七边形", errorType: "et_concept", note: "内角不能整除 360°" },
      { text: "正九边形", errorType: "et_calc", note: "内角不能整除 360°" },
    ], "正三角形、正方形、正六边形可以单独密铺。"),
    numericSingle(K("kp-tile"), 2, "正方形每个内角 90°。一个顶点周围要排几个才能密铺？", 4, 1, "360÷90=4。", [W(3, 1, "et_careless", "按正六边形去想"), W(6, 1, "et_reading", "写成了正六边形的边数"), W(90, 1, "et_concept", "写成了内角")]),
    numericBlank(K("kp-tile"), 2, "正三角形每个内角 60°。一个顶点周围要排几个？", 6, 1, "360÷60=6。", [W(3, 1, "et_reading", "写成了边数"), W(4, 1, "et_calc", "按正方形计算"), W(60, 1, "et_careless", "写成了内角")]),
    single(K("kp-tile"), 3, "正五边形不能单独密铺，是因为", "108 不能整除 360", [
      { text: "它没有对称轴", errorType: "et_concept", note: "正五边形有对称轴，但内角不合适" },
      { text: "它的边数是奇数", errorType: "et_condition", note: "正三角形边数也是奇数，却可以密铺" },
      { text: "它的外角不是 72°", errorType: "et_calc", note: "外角正是 72°，问题在内角" },
    ], "密铺看的是内角能否整除 360°。"),
    multi(K("kp-tile"), 3, "下列能单独密铺的有", [
      { text: "正三角形", ok: true, note: "6 个 60° 拼成 360°" },
      { text: "正方形", ok: true, note: "4 个 90° 拼成 360°" },
      { text: "正六边形", ok: true, note: "3 个 120° 拼成 360°" },
      { text: "正五边形", ok: false, et: "et_concept", note: "108 不能整除 360" },
    ], "只用一种正多边形时，常见的就是这三种。"),
    solve(K("kp-tile"), 4, "说明正八边形为什么不能单独密铺。", "内角 135° 不能整除 360°", "外角 45°，内角 135°。360÷135 不是整数，顶点周围留有空隙或重叠。", ["求出内角 135°", "360 不能被 135 整除", "结论是不能单独密铺"]),
    numericBlank(K("kp-tile"), 4, "若正多边形每个内角是 90°，一个顶点周围排几个？", 4, 1, "360÷90=4。", [W(8, 1, "et_reading", "写成了边数"), W(2, 1, "et_calc", "除错了"), W(90, 1, "et_careless", "写成了内角")]),
    solve(K("kp-tile"), 5, "用正三角形和正方形做边对边的密铺，一个顶点处 2 个正方形已经占了 180°。还要几个正三角形才能补满 360°？", "3 个", "还剩 180°，每个正三角形内角 60°，180÷60=3。", ["剩下 180°", "每个三角 60°", "需要 3 个"]),
  ]));

  add("kp-reflect", finish(K("kp-reflect"), [
    exactBlank(K("kp-reflect"), 1, "沿一条直线对折后两边重合的图形叫什么对称？", ["轴对称"], "这条直线是对称轴。", [{ answer: "中心对称", et: "et_concept", note: "中心对称是绕点旋转 180°" }]),
    single(K("kp-reflect"), 1, "成轴对称的两个点到对称轴的距离", "相等", [
      { text: "一定不等", errorType: "et_concept", note: "对应点到轴的距离相等" },
      { text: "和为 180°", errorType: "et_formula", note: "距离不是角度" },
      { text: "可以任意", errorType: "et_condition", note: "由轴对称的定义决定" },
    ], "对应点的连线被对称轴垂直平分。"),
    numericBlank(K("kp-reflect"), 2, "点 A 到对称轴的距离是 4 cm。它的对应点 A' 到对称轴的距离是多少厘米？", 4, 1, "对应点到轴的距离相等。", [W(8, 1, "et_calc", "把两段距离加起来了"), W(2, 1, "et_careless", "取了一半"), W(0, 1, "et_concept", "对应点一般不在轴上")]),
    numericSingle(K("kp-reflect"), 2, "等腰三角形至少有几条对称轴？", 1, 1, "顶角平分线所在直线是一条对称轴。", [W(3, 1, "et_reading", "那是等边三角形"), W(0, 1, "et_concept", "等腰三角形有对称轴"), W(2, 1, "et_calc", "多算了一条")]),
    single(K("kp-reflect"), 3, "线段的垂直平分线是这条线段的", "对称轴", [
      { text: "一条端点", errorType: "et_concept", note: "它是一条直线" },
      { text: "中位线", errorType: "et_reading", note: "中位线是三角形里的线段" },
      { text: "高，但不必经过中点", errorType: "et_condition", note: "垂直平分线既垂直又过中点" },
    ], "垂直平分线上的点到两端距离相等，折叠后两端重合。"),
    multi(K("kp-reflect"), 3, "下列图形一定是轴对称图形的有", [
      { text: "圆", ok: true, note: "任意直径所在直线都是对称轴" },
      { text: "等边三角形", ok: true, note: "有三条对称轴" },
      { text: "一般的平行四边形", ok: false, et: "et_concept", note: "一般平行四边形不是轴对称" },
      { text: "角", ok: true, note: "角平分线所在直线是对称轴" },
    ], "轴对称看的是对折后能否重合。"),
    solve(K("kp-reflect"), 4, "点 A 与 A' 关于直线 l 对称，l 与 AA' 交于 M。说明 M 的位置。", "M 是 AA' 的中点，并且 l 垂直 AA'", "对应点连线被对称轴垂直平分。", ["M 是中点", "l 垂直 AA'", "写出垂直平分"]),
    numericBlank(K("kp-reflect"), 4, "等边三角形有几条对称轴？", 3, 1, "每条边的中线所在直线都是对称轴，共 3 条。", [W(1, 1, "et_careless", "只数了一条"), W(6, 1, "et_calc", "把边数加倍"), W(0, 1, "et_concept", "它是轴对称图形")]),
    solve(K("kp-reflect"), 5, "在方格纸上，点 (2,1) 关于 y 轴的对应点是什么？说明理由。", "(-2,1)", "y 轴是对称轴时，横坐标变号，纵坐标不变。", ["横坐标变号", "纵坐标不变", "写出 (-2,1)"]),
  ]));

  add("kp-trans", finish(K("kp-trans"), [
    single(K("kp-trans"), 1, "平移不改变图形的", "形状和大小", [
      { text: "位置", errorType: "et_concept", note: "平移改变的就是位置" },
      { text: "对应点之间的距离", errorType: "et_reading", note: "对应点移动的距离都相等" },
      { text: "只有把图形放大才叫平移", errorType: "et_concept", note: "平移不放大" },
    ], "平移是沿某方向移动一定距离。"),
    numericBlank(K("kp-trans"), 1, "把点向右平移 4 个单位、向上平移 1 个单位。横坐标增加", 4, 1, "向右，横坐标加 4。", [W(1, 1, "et_reading", "写成了向上的距离"), W(-4, 1, "et_sign", "方向反了"), W(5, 1, "et_calc", "把两个距离加了")]),
    numericSingle(K("kp-trans"), 2, "点 (1,2) 向右 3、向上 4 后，纵坐标是", 6, 1, "2+4=6。", [W(4, 1, "et_calc", "1+3 是横坐标"), W(2, 1, "et_careless", "没有加"), W(-2, 1, "et_sign", "做成了减法")]),
    numericBlank(K("kp-trans"), 2, "一个三角形平移后还有几条边？", 3, 1, "平移不改变边数，仍是 3 条。", [W(0, 1, "et_concept", "图形还在"), W(4, 1, "et_calc", "不会增加边"), W(6, 1, "et_reading", "把原图和新图的边加起来")]),
    single(K("kp-trans"), 3, "平移后，对应点的连线", "平行且相等", [
      { text: "一定垂直", errorType: "et_concept", note: "方向由平移方向决定，不一定垂直" },
      { text: "长度可以不同", errorType: "et_formula", note: "每个点移动的距离相同" },
      { text: "都经过原点", errorType: "et_condition", note: "与原点无关" },
    ], "这是平移的基本性质。"),
    multi(K("kp-trans"), 3, "下列说法正确的有", [
      { text: "平移不改变角度", ok: true, note: "对应角相等" },
      { text: "平移后面积变大", ok: false, et: "et_concept", note: "大小不变" },
      { text: "对应点连线互相平行", ok: true, note: "方向相同" },
      { text: "平移一定关于某条轴对称", ok: false, et: "et_concept", note: "平移和轴对称是不同的变换" },
    ], "平移保持形状、大小和方向。"),
    solve(K("kp-trans"), 4, "把点 A(2,3) 向左平移 5 个单位。求对应点坐标。", "(-3,3)", "横坐标 2-5=-3，纵坐标不变。", ["横坐标减 5", "纵坐标不变", "写出 (-3,3)"]),
    numericBlank(K("kp-trans"), 4, "一个三角形平移后还有几个顶点？", 3, 1, "平移不改变顶点个数。", [W(6, 1, "et_reading", "把移动前后的顶点加起来"), W(0, 1, "et_concept", "图形还在"), W(4, 1, "et_careless", "数成了四边形")]),
    solve(K("kp-trans"), 5, "线段 AB 平移到 A'B'。已知 AA'=4 cm，AB=6 cm。求 A'B' 和 BB'。", "A'B'=6 cm，BB'=4 cm", "对应线段相等，对应点连线相等。", ["A'B'=AB=6", "BB'=AA'=4", "两个长度都写出"]),
  ]));

  add("kp-rot", finish(K("kp-rot"), [
    single(K("kp-rot"), 1, "确定一个旋转需要", "旋转中心、旋转方向和旋转角", [
      { text: "只需要旋转角", errorType: "et_condition", note: "还要中心和方向" },
      { text: "一条对称轴", errorType: "et_concept", note: "那是轴对称" },
      { text: "只需要把图形放大", errorType: "et_reading", note: "旋转不改变大小" },
    ], "三要素：中心、方向、角度。"),
    numericBlank(K("kp-rot"), 1, "点到旋转中心的距离是 6。旋转 90° 后，这个距离是", 6, 1, "旋转不改变点到中心的距离。", [W(12, 1, "et_concept", "距离不会加倍"), W(0, 1, "et_careless", "点没有落到中心"), W(90, 1, "et_reading", "写成了角度")]),
    numericSingle(K("kp-rot"), 2, "旋转 180° 再旋转 180°，相当于旋转", 360, 1, "方向相同时，180+180=360，图形回到原位。", [W(180, 1, "et_careless", "只算了一次"), W(0, 1, "et_concept", "0° 与 360° 效果相同，但角度和是 360"), W(90, 1, "et_calc", "取了平均")]),
    single(K("kp-rot"), 2, "旋转后，对应角", "相等", [
      { text: "一定互补", errorType: "et_formula", note: "旋转保持角度" },
      { text: "变成原来的一半", errorType: "et_concept", note: "大小不变" },
      { text: "无法判断", errorType: "et_method", note: "对应角相等是性质" },
    ], "旋转是全等变换。"),
    numericSingle(K("kp-rot"), 3, "正方形绕它的中心旋转多少度后与自身重合？最小正角度是", 90, 1, "正方形的旋转对称角是 90°。", [W(180, 1, "et_careless", "那也重合，但不是最小正角度"), W(45, 1, "et_calc", "取了一半"), W(360, 1, "et_reading", "那是转一整周")]),
    multi(K("kp-rot"), 3, "下列说法正确的有", [
      { text: "旋转不改变图形大小", ok: true, note: "对应线段相等" },
      { text: "对应点到旋转中心的距离相等", ok: true, note: "在同一个圆上" },
      { text: "旋转一定有对称轴", ok: false, et: "et_concept", note: "旋转和轴对称不同" },
      { text: "旋转角可以为 0°", ok: true, note: "相当于没有转动" },
    ], "旋转由中心、方向和角度决定。"),
    solve(K("kp-rot"), 4, "点 A 绕点 O 顺时针旋转 90° 到 A'。若 OA=5，求 OA'，并说明 AA' 是否等于 5。", "OA'=5；一般 AA' 不等于 5", "到中心的距离不变。旋转 90° 时，三角形 OAA' 是等腰直角三角形，AA'=5√2，不等于 5。", ["OA'=5", "说明 AA' 是斜边", "AA' 不等于 5"]),
    numericBlank(K("kp-rot"), 4, "等边三角形绕中心旋转最小正角度多少度后与自身重合？", 120, 1, "360÷3=120。", [W(60, 1, "et_formula", "写成了内角"), W(90, 1, "et_careless", "当成了正方形"), W(3, 1, "et_reading", "写成了边数")]),
    solve(K("kp-rot"), 5, "把时钟的分针从 12 转到 3，绕中心旋转了多少度？方向怎么说？", "顺时针 90°", "从 12 到 3 是圆周的四分之一，顺时针 90°。", ["四分之一周", "90°", "方向是顺时针"]),
  ]));

  add("kp-central", finish(K("kp-central"), [
    single(K("kp-central"), 1, "绕某点旋转 180° 后与自身重合的图形是", "中心对称图形", [
      { text: "只有轴对称图形", errorType: "et_concept", note: "中心对称看的是 180° 旋转" },
      { text: "任意三角形", errorType: "et_condition", note: "一般三角形不是" },
      { text: "只有圆", errorType: "et_careless", note: "平行四边形也是" },
    ], "旋转 180° 后重合，就是中心对称。"),
    numericBlank(K("kp-central"), 1, "中心对称中，对应点连线被对称中心分成两段。这两段的比是", 1, 1, "对称中心是对应点连线的中点，两段相等，比是 1。", [W(2, 1, "et_concept", "不是 2 倍"), W(180, 1, "et_reading", "写成了角度"), W(0, 1, "et_careless", "两段都不是 0")]),
    single(K("kp-central"), 2, "平行四边形是", "中心对称图形", [
      { text: "一定是轴对称图形", errorType: "et_concept", note: "一般平行四边形不是轴对称" },
      { text: "没有对称中心", errorType: "et_concept", note: "对角线交点是对称中心" },
      { text: "旋转 90° 就一定重合", errorType: "et_condition", note: "一般要 180°" },
    ], "对角线交点是对称中心。"),
    numericSingle(K("kp-central"), 2, "点 (2,-3) 关于原点对称的点的横坐标是", -2, 1, "关于原点对称，两个坐标都变号。", [W(2, 1, "et_sign", "没有变号"), W(-3, 1, "et_reading", "写成了纵坐标"), W(3, 1, "et_careless", "只改了纵坐标的符号")]),
    numericSingle(K("kp-central"), 3, "点 (2,-3) 关于原点对称的点的纵坐标是", 3, 1, "纵坐标 -3 变号为 3。", [W(-3, 1, "et_sign", "没有变号"), W(-2, 1, "et_reading", "写成了横坐标"), W(2, 1, "et_careless", "抄了原来的横坐标")]),
    multi(K("kp-central"), 3, "下列是中心对称图形的有", [
      { text: "平行四边形", ok: true, note: "绕对角线交点旋转 180°" },
      { text: "圆", ok: true, note: "绕圆心旋转 180°" },
      { text: "等边三角形", ok: false, et: "et_concept", note: "它是轴对称，不是中心对称" },
      { text: "线段", ok: true, note: "中点是对称中心" },
    ], "中心对称不等于轴对称。"),
    solve(K("kp-central"), 4, "求点 (4,1) 关于原点的对称点。", "(-4,-1)", "两个坐标都取相反数。", ["横坐标变号", "纵坐标变号", "写出 (-4,-1)"]),
    numericBlank(K("kp-central"), 4, "正方形既是轴对称图形，也是中心对称图形。它的对称轴有几条？", 4, 1, "两条对角线、两条对边中点的连线，共 4 条。", [W(2, 1, "et_careless", "只数了对角线"), W(1, 1, "et_reading", "只想到中心"), W(8, 1, "et_calc", "把边数加倍")]),
    solve(K("kp-central"), 5, "说明平行四边形为什么是中心对称图形。", "绕对角线交点旋转 180° 后重合", "对角线互相平分，对应点到交点的距离相等且方向相反，旋转 180° 后顶点落到另一顶点。", ["指出对称中心是对角线交点", "旋转 180°", "顶点互相交换后重合"]),
  ]));

  add("kp-congdef", finish(K("kp-congdef"), [
    single(K("kp-congdef"), 1, "能够完全重合的两个图形", "全等", [
      { text: "一定相似但大小可以不同", errorType: "et_concept", note: "完全重合要求大小也相同" },
      { text: "只有平移才算", errorType: "et_condition", note: "翻转、旋转后重合也算全等" },
      { text: "面积可以不同", errorType: "et_formula", note: "重合则面积相等" },
    ], "全等就是能够完全重合。"),
    numericBlank(K("kp-congdef"), 1, "两个全等三角形的对应边分别是 5 和未知边。未知边等于", 5, 1, "对应边相等。", [W(10, 1, "et_calc", "加倍了"), W(0, 1, "et_concept", "对应边不是 0"), W(3, 1, "et_careless", "与 5 无关")]),
    numericSingle(K("kp-congdef"), 2, "全等三角形对应角一个是 40°。另一个对应角是", 40, 1, "对应角相等。", [W(50, 1, "et_formula", "求成了余角"), W(140, 1, "et_formula", "求成了补角"), W(80, 1, "et_calc", "加倍了")]),
    single(K("kp-congdef"), 2, "全等用符号", "$\\cong$", [
      { text: "$\\parallel$", errorType: "et_reading", note: "这是平行" },
      { text: "$\\sim$", errorType: "et_concept", note: "这是相似" },
      { text: "$\\perp$", errorType: "et_reading", note: "这是垂直" },
    ], "全等号是 ≅。"),
    numericSingle(K("kp-congdef"), 3, "两个全等三角形周长一个是 18。另一个周长是", 18, 1, "对应边相等，周长相等。", [W(9, 1, "et_calc", "取了一半"), W(36, 1, "et_formula", "加倍了"), W(6, 1, "et_careless", "除以 3")]),
    multi(K("kp-congdef"), 3, "下列说法正确的有", [
      { text: "全等图形的对应边相等", ok: true, note: "能够重合" },
      { text: "全等图形的对应角相等", ok: true, note: "能够重合" },
      { text: "面积相等的三角形一定全等", ok: false, et: "et_concept", note: "形状可以不同" },
      { text: "平移、旋转、翻折都可以得到全等图形", ok: true, note: "它们都是全等变换" },
    ], "全等比只看面积更强，对应元素都要相等。"),
    solve(K("kp-congdef"), 4, "△ABC≌△DEF，∠A=50°，BC=6。写出对应角和对应边。", "∠D=50°，EF=6", "A 对 D，BC 对 EF。", ["对应角 ∠D=50°", "对应边 EF=6", "写出对应关系"]),
    numericBlank(K("kp-congdef"), 4, "全等三角形三条边是 3、4、5。它们的周长是", 12, 1, "3+4+5=12。", [W(6, 1, "et_formula", "求成了面积的一半"), W(60, 1, "et_calc", "把边相乘"), W(5, 1, "et_reading", "只写了最长边")]),
    solve(K("kp-congdef"), 5, "两个三角形周长都是 12，一个的边是 3、4、5，另一个的边是 2、5、5。它们全等吗？", "不全等", "对应边不能配对相等：2 没有对应的相等边。周长相同不能推出全等。", ["列出两组边", "指出没有 2 的对应边", "结论是不全等"]),
  ]));
}
