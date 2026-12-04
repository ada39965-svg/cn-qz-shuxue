/** 章节依据见 README「教材目录来源」。知识点说明是教学摘要，不是教材原文。 */

export const EDITION_NOTES = [
  { bookId: "7s", title: "七年级上册", edition: "华东师大版（2024秋，2022课标）", note: "依据华东师大出版社电子版目录，以及李文革《七年级上册修订前后内容对比》。共 4 章。" },
  { bookId: "7x", title: "七年级下册", edition: "华东师大版（2024/2025，2022课标）", note: "与七上连续编号：第 5–9 章为一元一次方程、一次方程组、一元一次不等式、三角形、轴对称平移与旋转。" },
  { bookId: "8s", title: "八年级上册", edition: "华东师大版（2024，2022课标）", note: "第 10–14 章。李文革文中称勾股定理为八年级上册第 13 章。" },
  { bookId: "8x", title: "八年级下册", edition: "华东师大版（2024审定）", note: "按带页码目录：第 15 章分式至第 19 章数据的分析（含箱线图）。" },
  { bookId: "9s", title: "九年级上册", edition: "华东师大版（2026秋）", note: "公开目录为第 20–24 章。中位线未单列成节，按 2022 课标放在相似性质中。" },
  { bookId: "9x", title: "九年级下册", edition: "现行华师大版内容，章号顺延", note: "截至 2026 年 11 月，未见与九上连续编号的九下正式目录。内容采用现行华师大版二次函数、圆、样本与总体，章号顺延为第 25–27 章。学校用书若仍是第 26–28 章，内容对应，章号以课本为准。" },
];

const kp = (id, name, description, prereq) => ({ id, name, description, prereq });
const sec = (number, title, kps) => ({ number, title, kps });
const ch = (number, title, sections) => ({ number, title, sections });

function book(id, grade, semester, gradeLabel, edition, chapters) {
  return { id, grade, semester, gradeLabel, edition, editionNote: EDITION_NOTES.find((e) => e.bookId === id)?.note || "小学基础，用作前置根节点。", chapters };
}

export const BOOKS = [
  book("p", 0, "小学", "小学基础", "小学基础（知识图谱根节点）", [
    ch(0, "小学基础", [
      sec("P.1", "数与运算", [
        kp("kp-p-int", "整数四则运算", "整数加、减、乘、除和运算顺序。", []),
        kp("kp-p-frac", "分数四则运算", "同分母、异分母分数加减和分数乘除。", ["kp-p-int"]),
        kp("kp-p-dec", "小数四则运算", "小数加减乘除。", ["kp-p-int"]),
        kp("kp-p-percent", "百分数", "百分数、小数、分数互化。", ["kp-p-dec"]),
      ]),
      sec("P.2", "数量关系与图形", [
        kp("kp-p-ratio", "比和比例", "化简比、按比分配。", ["kp-p-frac"]),
        kp("kp-p-rect", "长方形的周长与面积", "长方形、正方形的周长和面积。", ["kp-p-int"]),
        kp("kp-p-circle", "圆的周长与面积", "用 π 计算圆的周长和面积。", ["kp-p-dec"]),
        kp("kp-p-eq", "简易方程", "解 ax+b=c 且解为整数的方程。", ["kp-p-int"]),
      ]),
    ]),
  ]),
  book("7s", 7, "上", "七年级上册", "华东师大版（2024秋，2022课标）", [
    ch(1, "有理数", [
      sec("1.1", "有理数的引入", [
        kp("kp-pn", "正数与负数", "用正负数表示相反意义的量。", ["kp-p-int"]),
        kp("kp-rat", "有理数的分类", "整数和分数统称有理数。", ["kp-pn", "kp-p-frac"]),
      ]),
      sec("1.2", "数轴", [kp("kp-axis", "数轴", "用数轴表示有理数并看位置。", ["kp-pn"])]),
      sec("1.3", "相反数", [kp("kp-opp", "相反数", "和为 0 的两个数互为相反数。", ["kp-axis"])]),
      sec("1.4", "绝对值", [kp("kp-abs", "绝对值", "绝对值是到原点的距离，结果非负。", ["kp-opp"])]),
      sec("1.5", "有理数的大小比较", [kp("kp-cmp", "有理数大小比较", "右边的数更大；两个负数中绝对值大的更小。", ["kp-abs"])]),
      sec("1.6", "有理数的加法", [kp("kp-add", "有理数加法", "同号相加、异号相加以及与 0 相加。", ["kp-cmp"])]),
      sec("1.7", "有理数的减法", [kp("kp-sub", "有理数减法", "减去一个数等于加上它的相反数。", ["kp-add", "kp-opp"])]),
      sec("1.8", "有理数的加减混合运算", [kp("kp-addmix", "加减混合运算", "把减法统一成加法。", ["kp-sub"])]),
      sec("1.9", "有理数的乘法", [kp("kp-mul", "有理数乘法", "符号法则：负因数个数为奇数时积为负。", ["kp-add"])]),
      sec("1.10", "有理数的除法", [kp("kp-div", "有理数除法", "除以一个不为 0 的数等于乘它的倒数。", ["kp-mul", "kp-p-frac"])]),
      sec("1.11", "有理数的乘方", [kp("kp-pow", "乘方与科学记数法初步", "乘方是连乘；较大的数写成 a×10 的 n 次方。", ["kp-mul"])]),
      sec("1.12", "有理数的混合运算", [kp("kp-mix", "有理数混合运算", "先乘方，再乘除，后加减，有括号先算括号。", ["kp-addmix", "kp-div", "kp-pow"])]),
      sec("1.13", "近似数", [kp("kp-approx", "近似数", "四舍五入、精确度和有效数字。", ["kp-p-dec"])]),
      sec("1.14", "用计算器进行计算", [kp("kp-calc", "运算顺序与估算", "先确定运算顺序，再用估算检查数量级。", ["kp-mix"])]),
    ]),
    ch(2, "整式及其加减", [
      sec("2.1", "列代数式", [kp("kp-alg", "列代数式", "用字母表示数量关系。", ["kp-pn"])]),
      sec("2.2", "代数式的值", [kp("kp-algval", "代数式的值", "把数代入字母并求值。", ["kp-alg", "kp-mix"])]),
      sec("2.3", "整式", [kp("kp-mono", "单项式与多项式", "系数、次数，以及升幂、降幂排列。", ["kp-alg"])]),
      sec("2.4", "整式的加减", [
        kp("kp-like", "合并同类项", "系数相加，字母和指数不变。", ["kp-mono", "kp-mix"]),
        kp("kp-paren", "去括号与整式加减", "括号前是减号时，各项都要变号。", ["kp-like"]),
      ]),
    ]),
    ch(3, "图形的初步认识", [
      sec("3.1", "生活中的立体图形", [kp("kp-solid", "立体图形", "棱柱、棱锥、圆柱、圆锥和球。", [])]),
      sec("3.2", "立体图形的视图", [kp("kp-view", "三视图", "主视图、左视图和俯视图。", ["kp-solid"])]),
      sec("3.3", "立体图形的表面展开图", [kp("kp-net", "表面展开图", "正方体展开图有 6 个面；圆柱侧面展开是长方形。", ["kp-solid"])]),
      sec("3.4", "平面图形", [kp("kp-plane", "平面图形", "直线、射线、线段和常见多边形。", ["kp-solid"])]),
      sec("3.5", "最基本的图形——点和线", [kp("kp-seg", "线段与中点", "线段和差、中点。", ["kp-p-int"])]),
      sec("3.6", "角", [
        kp("kp-ang", "角的运算", "角的和、差、倍。", ["kp-seg"]),
        kp("kp-comp", "余角与补角", "和为 90° 互余，和为 180° 互补。", ["kp-ang"]),
      ]),
    ]),
    ch(4, "相交线和平行线", [
      sec("4.1", "相交线", [
        kp("kp-vert", "对顶角", "对顶角相等。", ["kp-ang"]),
        kp("kp-perp", "垂线", "垂直、点到直线的距离。", ["kp-comp"]),
        kp("kp-angle3", "三线八角", "同位角、内错角、同旁内角。", ["kp-vert"]),
      ]),
      sec("4.2", "平行线", [
        kp("kp-parj", "平行线的判定", "同位角相等、内错角相等或同旁内角互补，可判定平行。", ["kp-angle3"]),
        kp("kp-parp", "平行线的性质", "两直线平行，则同位角相等、内错角相等、同旁内角互补。", ["kp-parj"]),
      ]),
    ]),
  ]),
  book("7x", 7, "下", "七年级下册", "华东师大版（2024/2025，2022课标）", [
    ch(5, "一元一次方程", [
      sec("5.1", "从实际问题到方程", [kp("kp-eqconcept", "方程与等式性质", "等式两边同加、同减、同乘、同除（除数不为 0），相等关系不变。", ["kp-algval"])]),
      sec("5.2", "解一元一次方程", [kp("kp-eqsolve", "解一元一次方程", "去括号、移项、合并同类项、系数化为 1。", ["kp-eqconcept", "kp-paren"])]),
      sec("5.3", "实践与探究", [kp("kp-eqapp", "一元一次方程的应用", "找等量关系列方程，并检验是否符合实际。", ["kp-eqsolve", "kp-p-percent"])]),
    ]),
    ch(6, "一次方程组", [
      sec("6.1", "二元一次方程组和它的解", [kp("kp-sys", "二元一次方程组", "两个一次方程组成的方程组。", ["kp-eqsolve"])]),
      sec("6.2", "二元一次方程组的解法", [kp("kp-syssolve", "代入法与加减法", "消元求两个未知数。", ["kp-sys"])]),
      sec("6.3", "三元一次方程组及其解法", [kp("kp-sys3", "三元一次方程组", "逐个消元，化成二元一次方程组。", ["kp-syssolve"])]),
      sec("6.4", "实践与探究", [kp("kp-sysapp", "方程组的应用", "设两个未知数列方程组。", ["kp-syssolve"])]),
    ]),
    ch(7, "一元一次不等式", [
      sec("7.1", "认识不等式", [kp("kp-ineq", "不等式的性质", "乘除负数时不等号方向改变。", ["kp-cmp", "kp-eqconcept"])]),
      sec("7.3", "解一元一次不等式", [kp("kp-ineqsolve", "解一元一次不等式", "解集用不等式表示。", ["kp-ineq", "kp-eqsolve"])]),
      sec("7.4", "解一元一次不等式组", [kp("kp-ineqset", "一元一次不等式组", "取两个解集的公共部分。", ["kp-ineqsolve"])]),
    ]),
    ch(8, "三角形", [
      sec("8.1", "与三角形有关的边和角", [
        kp("kp-tri", "三角形三边关系", "两边之和大于第三边。", ["kp-seg"]),
        kp("kp-trisum", "内角和与外角", "内角和 180°，外角等于不相邻两内角之和。", ["kp-tri", "kp-ang"]),
      ]),
      sec("8.2", "多边形的内角和与外角和", [kp("kp-poly", "多边形内角和", "n 边形内角和 (n-2)×180°，外角和 360°。", ["kp-trisum"])]),
      sec("8.3", "用正多边形铺设地面", [kp("kp-tile", "正多边形密铺", "每个内角能整除 360° 才能单独密铺。", ["kp-poly"])]),
    ]),
    ch(9, "轴对称、平移与旋转", [
      sec("9.1", "轴对称", [kp("kp-reflect", "轴对称", "对应点到对称轴距离相等。", ["kp-plane", "kp-perp"])]),
      sec("9.2", "平移", [kp("kp-trans", "平移", "对应点连线平行且相等。", ["kp-plane"])]),
      sec("9.3", "旋转", [kp("kp-rot", "旋转", "由旋转中心、方向和旋转角决定。", ["kp-trans"])]),
      sec("9.4", "中心对称", [kp("kp-central", "中心对称", "绕一点旋转 180° 后重合。", ["kp-rot"])]),
      sec("9.5", "图形的全等", [kp("kp-congdef", "全等图形", "能够完全重合，对应边、对应角相等。", ["kp-reflect", "kp-trans"])]),
    ]),
  ]),
  book("8s", 8, "上", "八年级上册", "华东师大版（2024，2022课标）", [
    ch(10, "数的开方", [
      sec("10.1", "平方根和立方根", [
        kp("kp-sqrt", "平方根与算术平方根", "正数有两个平方根；算术平方根非负。", ["kp-pow"]),
        kp("kp-cbrt", "立方根", "每个数有一个立方根。", ["kp-sqrt"]),
      ]),
      sec("10.2", "实数", [kp("kp-real", "实数", "有理数和无理数统称实数。", ["kp-sqrt", "kp-rat"])]),
    ]),
    ch(11, "整式的乘除", [
      sec("11.1", "幂的运算", [kp("kp-exp", "幂的运算", "同底数幂相乘相除，幂的乘方，积的乘方。", ["kp-pow", "kp-mono"])]),
      sec("11.2", "整式的乘法", [kp("kp-polymul", "整式乘法", "单项式、多项式相乘。", ["kp-exp", "kp-paren"])]),
      sec("11.3", "乘法公式", [kp("kp-formula", "平方差与完全平方", "(a+b)(a-b)=a²-b²，(a±b)²=a²±2ab+b²。", ["kp-polymul"])]),
      sec("11.4", "整式的除法", [kp("kp-polydiv", "整式除法", "单项式除以单项式，多项式除以单项式。", ["kp-exp"])]),
      sec("11.5", "因式分解", [kp("kp-factor", "因式分解", "提公因式，用公式分解。", ["kp-formula"])]),
    ]),
    ch(12, "全等三角形", [
      sec("12.1", "命题、定义、定理与证明", [kp("kp-proof", "命题与证明", "题设、结论，以及证明要写理由。", ["kp-congdef"])]),
      sec("12.2", "三角形全等的判定", [kp("kp-sas", "全等三角形的判定", "SSS、SAS、ASA、AAS 和 HL。", ["kp-proof", "kp-trisum"])]),
      sec("12.3", "等腰三角形", [kp("kp-iso", "等腰三角形", "等边对等角，底角相等。", ["kp-sas"])]),
      sec("12.4", "逆命题和逆定理", [kp("kp-perpbi", "垂直平分线与角平分线", "到两端距离相等的点在垂直平分线上。", ["kp-iso", "kp-perp"])]),
    ]),
    ch(13, "勾股定理", [
      sec("13.1", "勾股定理及其逆定理", [
        kp("kp-pyth", "勾股定理", "直角边平方和等于斜边平方。", ["kp-sqrt", "kp-tri"]),
        kp("kp-pythinv", "勾股定理的逆定理", "若 a²+b²=c²，则 c 的对角是直角。", ["kp-pyth"]),
      ]),
      sec("13.2", "勾股定理的应用", [kp("kp-pythapp", "勾股定理的应用", "求距离和高。", ["kp-pyth"])]),
    ]),
    ch(14, "数据的收集与表示", [
      sec("14.1", "数据的收集", [kp("kp-survey", "数据的收集", "普查和抽样，一手数据与二手数据。", ["kp-p-int"])]),
      sec("14.2", "数据的表示", [
        kp("kp-hist", "频数分布", "频数、频率。", ["kp-survey"]),
        kp("kp-pie", "扇形统计图", "百分比乘 360° 得圆心角。", ["kp-hist", "kp-p-percent", "kp-ang"]),
      ]),
    ]),
  ]),
  book("8x", 8, "下", "八年级下册", "华东师大版（2024审定）", [
    ch(15, "分式", [
      sec("15.1", "分式及其基本性质", [kp("kp-fracdef", "分式及其基本性质", "分母含字母且值不为 0。", ["kp-mono", "kp-p-frac"])]),
      sec("15.2", "分式的运算", [
        kp("kp-fracmd", "分式的乘除", "约分，除以分式等于乘倒数。", ["kp-fracdef", "kp-factor"]),
        kp("kp-fracas", "分式的加减", "异分母先通分。", ["kp-fracmd"]),
      ]),
      sec("15.3", "可化为一元一次方程的分式方程", [kp("kp-fraceq", "分式方程", "去分母后必须检验增根。", ["kp-fracas", "kp-eqsolve"])]),
      sec("15.4", "零指数幂与负整数指数幂", [
        kp("kp-negexp", "零指数幂与负整数指数幂", "a⁰=1（a≠0），a⁻ⁿ=1/aⁿ。", ["kp-exp"]),
        kp("kp-sci", "科学记数法", "a×10ⁿ，1≤|a|<10。", ["kp-negexp", "kp-pow"]),
      ]),
    ]),
    ch(16, "函数及其图象", [
      sec("16.1", "变量与函数", [kp("kp-func", "变量与函数", "每个自变量对应唯一函数值。", ["kp-alg"])]),
      sec("16.2", "函数的图象", [kp("kp-coord", "平面直角坐标系", "用坐标表示点。", ["kp-axis", "kp-func"])]),
      sec("16.3", "一次函数", [
        kp("kp-linear", "一次函数的图象与性质", "y=kx+b（k≠0），k 决定增减。", ["kp-coord", "kp-eqsolve"]),
        kp("kp-lineareq", "待定系数法", "两点确定 k 和 b。", ["kp-linear", "kp-syssolve"]),
      ]),
      sec("16.4", "反比例函数", [kp("kp-inv", "反比例函数", "y=k/x（k≠0）。", ["kp-coord", "kp-fracdef"])]),
      sec("16.5", "实践与探索", [kp("kp-funcapp", "函数与方程", "y=kx+b 与一元一次方程可以互化。", ["kp-linear", "kp-ineqsolve"])]),
    ]),
    ch(17, "平行四边形", [
      sec("17.1", "平行四边形的性质", [kp("kp-parap", "平行四边形的性质", "对边相等，对角相等，邻角互补。", ["kp-parp", "kp-sas"])]),
      sec("17.2", "平行四边形的判定", [kp("kp-paraj", "平行四边形的判定", "两组对边分别相等，或一组对边平行且相等。", ["kp-parap"])]),
    ]),
    ch(18, "矩形、菱形与正方形", [
      sec("18.1", "矩形", [kp("kp-rectg", "矩形", "有一个直角的平行四边形；对角线相等。", ["kp-paraj", "kp-pyth"])]),
      sec("18.2", "菱形", [kp("kp-rhomb", "菱形", "一组邻边相等的平行四边形；对角线互相垂直。", ["kp-paraj"])]),
      sec("18.3", "正方形", [kp("kp-sq", "正方形", "既是矩形又是菱形。", ["kp-rectg", "kp-rhomb"])]),
    ]),
    ch(19, "数据的分析", [
      sec("19.1", "数据的集中趋势", [
        kp("kp-mean", "平均数与加权平均数", "普通平均数和按权重计算。", ["kp-p-dec", "kp-hist"]),
        kp("kp-median", "中位数与众数", "排序后的中间值，以及出现最多的数。", ["kp-mean"]),
      ]),
      sec("19.2", "数据的离散程度", [kp("kp-var", "方差", "偏差平方的平均数，刻画波动。", ["kp-mean"])]),
      sec("19.3", "借助箱线图描述数据的分布", [kp("kp-box", "箱线图", "最小值、下四分位数、中位数、上四分位数、最大值。", ["kp-median"])]),
    ]),
  ]),
  book("9s", 9, "上", "九年级上册", "华东师大版（2026秋）", [
    ch(20, "二次根式", [
      sec("20.1", "认识二次根式", [kp("kp-rad", "二次根式", "√a（a≥0）非负。", ["kp-sqrt", "kp-real"])]),
      sec("20.2", "二次根式的乘除", [kp("kp-radmd", "二次根式的乘除", "√a·√b=√(ab)，并化成最简二次根式。", ["kp-rad"])]),
      sec("20.3", "二次根式的加减", [kp("kp-radas", "二次根式的加减", "先化简，再合并同类二次根式。", ["kp-radmd", "kp-like"])]),
    ]),
    ch(21, "一元二次方程", [
      sec("21.1", "认识一元二次方程", [kp("kp-quad", "一元二次方程", "ax²+bx+c=0（a≠0）。", ["kp-eqsolve", "kp-factor"])]),
      sec("21.2", "一元二次方程的解法", [
        kp("kp-quadsolve", "一元二次方程的解法", "开平方法、因式分解、配方和公式法。", ["kp-quad", "kp-formula", "kp-sqrt"]),
        kp("kp-disc", "根的判别式", "Δ=b²-4ac 决定实根个数。", ["kp-quadsolve"]),
        kp("kp-vieta", "根与系数的关系", "x₁+x₂=-b/a，x₁x₂=c/a。", ["kp-disc"]),
      ]),
      sec("21.3", "实践与探索", [kp("kp-quadapp", "一元二次方程的应用", "面积、增长率，并检验实际意义。", ["kp-quadsolve"])]),
    ]),
    ch(22, "图形的相似", [
      sec("22.1", "成比例线段", [kp("kp-propseg", "成比例线段", "四条线段成比例。", ["kp-p-ratio", "kp-parp"])]),
      sec("22.2", "相似图形", [kp("kp-simfig", "相似图形", "形状相同，对应角相等，对应边成比例。", ["kp-propseg"])]),
      sec("22.3", "相似三角形", [
        kp("kp-sim", "相似三角形的判定", "两角相等即可判定相似。", ["kp-simfig", "kp-sas"]),
        kp("kp-simprop", "相似性质与中位线", "对应边成比例；中位线平行于第三边且等于一半。", ["kp-sim"]),
      ]),
      sec("22.4", "位似图形", [kp("kp-hom", "位似", "对应点连线交于一点的相似。", ["kp-simprop", "kp-coord"])]),
      sec("22.5", "图形与坐标", [kp("kp-coordfig", "图形变换与坐标", "平移、对称在坐标系中的坐标变化。", ["kp-hom", "kp-trans"])]),
    ]),
    ch(23, "解直角三角形", [
      sec("23.2", "直角三角形的性质", [kp("kp-rtprop", "直角三角形的性质", "两锐角互余；斜边上的中线等于斜边的一半。", ["kp-trisum", "kp-pyth"])]),
      sec("23.3", "锐角三角函数", [
        kp("kp-trig", "锐角三角函数", "正弦、余弦、正切是边的比。", ["kp-rtprop", "kp-p-ratio"]),
        kp("kp-trigsp", "特殊角的三角函数", "30°、45°、60° 的三角函数值。", ["kp-trig"]),
      ]),
      sec("23.4", "解直角三角形", [kp("kp-rtsolve", "解直角三角形", "由一边一角或两边求出其余元素。", ["kp-trigsp"])]),
    ]),
    ch(24, "随机事件及其概率", [
      sec("24.1", "在重复试验中观察随机现象", [kp("kp-rand", "随机事件", "必然事件、不可能事件和随机事件。", ["kp-survey"])]),
      sec("24.2", "随机事件的概率", [
        kp("kp-prob", "频率与概率", "大量重复时频率稳定在概率附近。", ["kp-rand", "kp-p-frac"]),
        kp("kp-classic", "古典概型", "机会均等时，概率等于所求结果数除以全部结果数。", ["kp-prob"]),
      ]),
    ]),
  ]),
  book("9x", 9, "下", "九年级下册", "现行华师大版内容，章号顺延为第 25–27 章", [
    ch(25, "二次函数", [
      sec("25.1", "二次函数", [kp("kp-qf", "二次函数的概念", "y=ax²+bx+c（a≠0）。", ["kp-linear", "kp-quad"])]),
      sec("25.2", "二次函数的图象与性质", [
        kp("kp-qfgraph", "抛物线的图象与性质", "开口、对称轴和顶点。", ["kp-qf"]),
        kp("kp-qfexpr", "求二次函数的表达式", "待定系数法。", ["kp-qfgraph", "kp-lineareq"]),
      ]),
      sec("25.3", "实践与探索", [kp("kp-qfapp", "二次函数的应用", "用顶点求最大值或最小值。", ["kp-qfexpr", "kp-quadapp"])]),
    ]),
    ch(26, "圆", [
      sec("26.1", "圆的认识", [
        kp("kp-circle", "圆的基本性质", "圆心、半径、弦和直径。", ["kp-p-circle", "kp-iso"]),
        kp("kp-insc", "圆周角", "圆周角等于同弧圆心角的一半；直径所对圆周角是 90°。", ["kp-circle", "kp-trisum"]),
      ]),
      sec("26.2", "与圆有关的位置关系", [kp("kp-tan", "直线与圆、切线", "距离 d 与半径 r 比较；切线垂直于半径。", ["kp-circle", "kp-perp"])]),
      sec("26.3", "圆中的计算问题", [kp("kp-arc", "弧长与扇形面积", "弧长 nπr/180，扇形面积 nπr²/360。", ["kp-circle"])]),
      sec("26.4", "正多边形和圆", [kp("kp-regpoly", "正多边形与圆", "中心角是 360°/n。", ["kp-arc", "kp-poly"])]),
    ]),
    ch(27, "样本与总体", [
      sec("27.1", "抽样调查的意义", [kp("kp-sample", "抽样调查", "样本要有代表性。", ["kp-survey"])]),
      sec("27.2", "用样本估计总体", [kp("kp-infer", "用样本估计总体", "用样本平均数、方差估计总体。", ["kp-sample", "kp-mean", "kp-var"])]),
      sec("27.3", "借助调查作决策", [kp("kp-decide", "用统计做决策", "同时看平均数和方差，并警惕误导性统计图。", ["kp-infer"])]),
    ]),
  ]),
];

export function compileCurriculum(books = BOOKS) {
  const chapters = [];
  const sections = [];
  const kps = [];
  let seq = 0;
  for (const b of books) {
    for (const c of b.chapters) {
      const order = b.id === "p" ? 0 : (seq += 1);
      const chapter = { id: `${b.id}-c${c.number}`, bookId: b.id, grade: b.grade, gradeLabel: b.gradeLabel, semester: b.semester, number: c.number, title: c.title, order, edition: b.edition };
      chapters.push(chapter);
      c.sections.forEach((s, index) => {
        const section = { id: `${chapter.id}-s${index + 1}`, chapterId: chapter.id, bookId: b.id, number: s.number, title: s.title };
        sections.push(section);
        for (const item of s.kps) {
          kps.push({ ...item, grade: b.grade, gradeLabel: b.gradeLabel, semester: b.semester, bookId: b.id, chapterId: chapter.id, chapterTitle: c.number ? `第${c.number}章 ${c.title}` : c.title, chapterNumber: c.number, chapterOrder: order, sectionId: section.id, sectionTitle: s.title, sectionNumber: s.number });
        }
      });
    }
  }
  const kpById = Object.fromEntries(kps.map((k) => [k.id, k]));
  const color = new Map();
  function dfs(id, stack) {
    const state = color.get(id) || 0;
    if (state === 1) throw new Error(`前置循环：${stack.join(">")}`);
    if (state === 2) return;
    if (!kpById[id]) throw new Error(`前置不存在 ${id}`);
    color.set(id, 1);
    for (const pid of kpById[id].prereq) dfs(pid, stack.concat(pid));
    color.set(id, 2);
  }
  for (const item of kps) dfs(item.id, [item.id]);
  return { books: books.map(({ chapters: _c, ...rest }) => rest), chapters, sections, kps, kpById };
}
