# 星舰圣诞树 · Starship / Starbase 技术与视觉考据

[1 箭体与接口](#vehicle)　·　[2 塔台与地貌](#starbase)　·　[3 三次飞行时间表](#timeline)　·　[4 美术与镜头](#visual)　·　[5 声音与口令](#sound)　·　[6 开放素材](#assets)

**资料截点 2026-12-12（北京时间）**　任务日期按 Starbase 当地日历。下文 F5 即 Flight 5，B12 即 Booster 12，S30 即 Ship 30。尺度用米，任务钟用秒。只要出现「估」就是照片量测或计算值，「美术」是制作建议，「待核」表示现有资料不能确定。任务页中的 Countdown / Flight Timeline 均属约表，飞后文字、直播读数和任务结果另列。

**先定镜头的历史归属。** 截点前查到的最新实飞是 **F15，B22 + S42，双级 V3，Pad 2**。11 月 13 日升空，14 日被接住的是绕地球飞行后返回的 **Ship**。Booster 改降海湾，未被接住。官方任务页仍写双捕目标，实绩以[现场报道](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)与[任务记录](https://en.wikipedia.org/wiki/Starship_flight_15)为准。[SpaceX 任务库](https://www.spacex.com/content) · [F15 原定方案](https://www.spacex.com/launches/starship-flight-15) · [12 月后续试车报道](https://www.space.com/space-exploration/launches-spacecraft/spacex-gets-fired-up-for-its-next-starship-launch-with-full-duration-upper-stage-engine-test-video)

| 项目想呈现的段落 | 直接对照 | 画面连续性 |
|---|---|---|
| 一次完整的助推器返塔、飞船再入溅落 | [F5，2024-10-13](https://www.spacex.com/launches/starship-flight-5)，B12 + S30 | Pad 1，四舵，抛分离环，印度洋落水。Ship 走亚轨道，不能绕地球数圈。 |
| V2 的体形、在太空复燃和末段侧倾 | [F11，2025-10-13](https://www.spacex.com/launches/starship-flight-11)，B15 再飞 + S38 | 两级均海降。SpaceX 将该次称为第二代 Ship 和第一代 Super Heavy 的末飞。 |
| V3 真入轨、从轨道返回海上 | [F14，2026-09-28](https://www.spacex.com/launches/starship-flight-14)，B21 + S41 | 首次入轨，部署 26 星，提前离轨，**北太平洋**溅落。官网约表保留了较长的原计划。 |
| V3 在轨长滑行、真实飞船返塔 | [F15 飞后](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)，B22 + S42 | 约 14 圈、22.5 小时。助推器改降，次日 Ship 进 Pad 2。 |

**建议成片**采用 V3 外形和 Pad 2。若保留玩家操作的助推器夹取，借 F5 的接近节奏，换成 V3 的承力点，再接 F14 的入轨、离轨与海降。片头或片尾标「依据多次飞行重构，V3 助推器夹取为情景模拟」。若需要严格单次复原，选 F5 并把「在轨」改为「亚轨道滑行」。

<a id="vehicle"></a>

## 1　尺寸、朝向与可动件

### 1.1　先锁版本和比例

[SpaceX 车辆页](https://new.spacex.com/vehicles/starship)给出圆整值。[SpaceX 技术更新](https://www.spacex.com/updates)页内查 **Introducing Starship V3**，尤其留意 Super Heavy、Starship、Starbase Launch Pad 2 三段。[Super Heavy 版本表](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy)、[Ship 版本表](https://en.wikipedia.org/wiki/SpaceX_Starship_(spacecraft))与[照片量测笔记](https://github.com/spacecraft-models/starship/blob/main/dimensions.md)提供更细的尺寸口径。照片量测适合做外形，不能当作制造图。不同资料对早期一级的 Block 编号有分歧，资产名优先用飞行号和箭号。

| 组件 | F5 基准 | V2 组合，以 F11 为准 | V3，F12 首飞至 F15 |
|---|---|---|---|
| Super Heavy 高 × 筒径 | 约 71 × 9，含热分离段。裸级约 69 | 约 71 × 9，旧一级，部分表记 Block 2 | 官标 72 × 9，细表约 72.3，已含一体化级间段 |
| Ship 高 × 筒径 | 约 50.3 × 9 | 约 52.1 × 9 | 官标 52 × 9，外形细表约 52.1 |
| 全箭，不含台座 | 约 121 | 约 123 | 官标 **124**，两级细数相加约 124.4 |
| 动力和轮廓 | Raptor 2，大前翼 | Raptor 2，小前翼，靠背风侧 | Raptor 3，三栅格舵、开敞桁架、尾部外露更多 |
| 取证 | [F5 结构图与流程](https://everydayastronaut.com/starship-super-heavy-flight-5/) | [F7 前翼变化](https://www.space.com/space-exploration/launches-spacecraft/spacex-assembles-the-worlds-largest-rocket-for-starship-flight-7-test-launch-photos) · [F11 定代](https://www.spacex.com/launches/starship-flight-11) | [F12 首飞](https://www.spacex.com/launches/starship-flight-12) · [B21 实物](https://spaceflightnow.com/2026/09/21/spacexs-super-heavy-booster-arrives-at-pad-ahead-of-first-orbital-starship-launch/) · [S41 堆叠](https://spaceflightnow.com/2026/09/23/spacex-stack-starship-and-super-heavy-for-first-orbital-flight/) |

**坐标约定（美术）**　每一级单独设局部高度 h，向鼻尖为正。下表沿用[量测笔记](https://github.com/spacecraft-models/starship/blob/main/dimensions.md)的基准，Booster 从外圈喷口端面算，Ship 从后裙底边算。沿鼻尖向下看，迎风黑瓦中线为 0°，逆时针增加，背风银面朝塔侧约 180°，两侧约 90° 和 270°。转到 three.js 时可取 Y 轴向上。按两级接触面配准，热分离段只计一次。不要把发动机外伸、前后翼展算进 9 m。

### 1.2　底视图、栅格舵和分离环

| 部位 | 模型、骨骼与外观 | 依据 |
|---|---|---|
| Super Heavy，V2 组合及 V3 | **3 + 10 + 20 = 33**。中心三角与中圈 10 台共 13 台可摆动（TVC），外圈 20 台固定。中、外圈角节距 36°、18°。喷管是否转向与能否空中重启分开控制。 | [EA 底视图](https://everydayastronaut.com/starship-super-heavy-flight-5/) · [SpaceX](https://new.spacex.com/vehicles/starship) · [V3 改型](https://www.spacex.com/updates) |
| V3 尾段细化 | 取消大块单发动机罩，保留喷管间防护面和内 13 台转向机构的局部遮罩。照片估计中、外圈中心半径约 2.5、4.4 m，喷口边缘可超出筒壁。中心三台的精确夹角待核，别用三个等距圆圈代替。 | [V3 照片量测，Engines](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) · [SpaceX](https://www.spacex.com/updates) |
| Ship，V2 / V3 | **3 + 3 = 6**。中央三台海平面型喷管较小、可摆，外侧三台 RVac 大扩张喷管固定。尾视角先读出大小差别。翻转着陆用中央组。 | [配置](https://new.spacex.com/vehicles/starship) · [Ship 细表](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) · [F14 六机点火](https://www.spacex.com/launches/starship-flight-14) |
| 旧一级 | 顶部靠上级间段的 4 片钢格舵，两两成组，环向间隔 **120° / 60° / 120° / 60°**。全程伸出，只绕根轴转动。F5、F11 上端有约 1.8 m 高带开口的独立热分离环，返推后抛掉。 | [Ringwatchers 图解](https://ringwatchers.com/article/booster-grid-fins) · [分离环尺寸](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) · [F11 抛环](https://www.spacex.com/launches/starship-flight-11) |
| V3 一级 | 3 片舵呈 **T 形**，90° / 90° / 180°，塔侧空出。SpaceX 称单片大约增大 50%，未给各边比例。舵轴下移至上部甲烷箱区，照片估 h ≈ 65.4 m，向外伸约 4.2 ± 0.3 m。粗外框、削角、内部菱格透空。 | [官方变化](https://www.spacex.com/updates) · [布局](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) · [Grid fins 照片量测](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) |
| V3 热分离段 | 顶部一体化通透斜桁架，能看见下方覆钢的穹顶。照片估高约 4 m，h 约 68–72 m。分离后始终跟随一级，不生成抛环物体。 | [官方结构](https://www.spacex.com/updates) · [桁架量测](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) |

### 1.3　Ship 的前后翼、瓦面和接口

下列数值供中近景起模。[V3 侧视、背风面与近照量测](https://github.com/spacecraft-models/starship/blob/main/dimensions.md)以 S39 等为样本，**S42 的精确外形和翼角限位待核**。前翼沿弯曲鼻锥布置，照片投影宽度随偏角变化。V2 可沿用相近轮廓做初模，以下估值没有逐艘验证。

| 件名 | 位置与尺度 | 动画或材质约束 |
|---|---|---|
| 前襟翼 × 2，forward flaps | [V2 起缩小并往背风侧移](https://www.space.com/space-exploration/launches-spacecraft/spacex-assembles-the-worlds-largest-rocket-for-starship-flight-7-test-launch-photos)。估铰线两端 h ≈ 43.3–48.6 m，沿斜面长约 5.6 m，单翼外伸约 3.7 ± 0.4 m，翼尖短边约 2 m。 | [三处铰接](https://ringwatchers.com/article/s33-nose)，根部固定整流罩与薄翼面分件，后掠前缘。两翼平面约 140° 是一张照片的姿态，不能拿来定铰轴方位。 |
| 后襟翼 × 2，aft flaps | 发动机舱至液氧箱下部，两侧相对。估前缘根部 h ≈ 15 m，外缘顶约 8.6 m，单边外伸约 3.7–4 m，总展约 17 m。后缘下端及有效铰长待核。 | [四处铰接、翼根厚而翼尖薄](https://ringwatchers.com/article/s33-aft)。V3 每侧换为一套三电机驱动器，外部仍一整块翼面。[官方](https://www.spacex.com/updates) |
| TPS 热防护 | 黑色六边形瓦从鼻尖包向迎风腹面、前后翼及铰链罩。估直筒从 0° 向两侧各包约 105°，鼻锥段增至约 128°，尖端包满，边界在 h ≈ 39.5 m 外扩。[瓦界量测](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) | 背风面露钢。瓦边沿轮廓逐行收口，特殊形状用于曲率变化处。F5 约 1.8 万片只能作量级，V3 总数待核。[F5 热防护剖面](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html) |
| 整流外壳和 PEZ | 鼻锥和载荷舱保留。背风侧载荷舱筒段中部是横向圆角狭缝，照片估 V3 门高约 0.85 ± 0.1 m，h ≈ 35.3–36.2 m，沿筒壁弧长约 8.8 m，正视宽度更短。 | [门向内避让，分配器逐颗送出扁平卫星](https://ringwatchers.com/article/ship-pez-dispenser)。别抛两瓣整流罩。V3 改了驱动，F14 / F15 各部署 26 颗。[改型](https://www.spacex.com/updates) · [实绩](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/) |
| QD，quick disconnect | 一级接口在尾裙与 OLM 交界，旧版一处，V3 改两处分开的接点。Ship 的塔侧 QD 在背风面尾段，估 h ≈ 3 m，双接板并列。 | [一级分线](https://www.spacex.com/updates) · [二级尾段](https://ringwatchers.com/article/s33-aft) · [V3 接口估位](https://github.com/spacecraft-models/starship/blob/main/dimensions.md)。塔上 Ship QD 摆臂和两根捕获臂是三个独立件。 |
| 一级 catch pin / hardpoint | 旧一级在栅格舵下方两侧有独立承力点。V3 把承力点移到**两片相对的舵根下方**，第三片不接臂。[F5 接触过程](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html) · [V3](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) | 让平的承力面落在轨面上。不可让机械臂穿进菱格、夹扁箱体或钩住发动机。 |
| Ship catch pin | 部分后期 V2 已有试验件。V3 两枚在鼻锥基部两侧、前翼下方，楔形包瓦罩，估下承面 h ≈ 39.0 ± 0.3 m，外伸约 0.44 m。[照片估位](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) | [S42 实际进臂照片](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)。若切换 B 和 S，按承力面高度重算悬挂姿态，不能复用一级的根节点。 |

进一步看原图可沿 [NASASpaceflight 一级专题](https://www.nasaspaceflight.com/2026/05/super-heavy-block-3-booster-future/) 和 [Ship 专题](https://www.nasaspaceflight.com/2026/05/fligth12-debut-spacex-ship-evolution/) 回查。本次这两页受 robots 限制，细小尺寸取自上列公开量测笔记，未独立复测。该笔记早于 F15 的回收结论已过时。

<a id="starbase"></a>

## 2　Starbase 场景与堆叠

### 2.1　先定年代，再放塔台

| 场景层 | 史料与尺度 | 建模与分镜 |
|---|---|---|
| Mechazilla 塔身 | [FAA 环评摘要 p.18](https://www.faa.gov/sites/faa.gov/files/2022-06/Final_PEA_Executive_Summary.pdf#page=18)按两座 480 ft 的塔评估，即约 **146 m**。[旧塔施工记录](https://en.wikipedia.org/wiki/SpaceX_Starbase)也给出约 146 m。[F15 塔顶慢镜报道](https://www.space.com/space-exploration/launches-spacecraft/the-view-from-the-tower-watch-starship-come-in-for-chopsticks-catch-in-epic-slo-mo-video)同样给 Pad 2 约 146 m。精确竣工标高和顶部附件口径待核。 | 用 146 m 做远景占位。钢格构塔能透出天空，沿高度留出分节平台、斜撑、升降导向和密管线的一面。箭底抬高到台面再比塔顶，别把 124 m 从地面量。 |
| Chopsticks | 一副沿塔升降的承架带两根可水平开合的长桁架，臂顶有承接轨和对中件。Pad 2 臂更短，主驱动由液压改为机电。施工照片中每臂有滑座与推杆。[SpaceX](https://www.spacex.com/updates) · [臂顶对比图](https://starpath.global/news/starbase-pad-2-design-advancements-from-pad-1/) | 升降、开合、轨面接触分成三个动作。承架在塔旁，臂尖保持伸出。先让销高于轨面，收臂到销下，最后短距下沉承重。接住后尾裙仍悬空。 |
| Pad 1 旧 OLM，orbital launch mount | [旧台施工](https://en.wikipedia.org/wiki/SpaceX_Starbase)可见六根粗支柱托圆形发射台。F1 后加固，台下增加带水冷的钢板。[FAA 2023 年复核 p.3](https://www.faa.gov/media/72816#page=3) | F5 / F11 用高架圆台、中央通孔、外圈设备和下方喷水板。白汽从柱间涌出。F1 的基础破坏和大量碎石不适用于 F5。 |
| Pad 2，F12 起 | 新台架、压紧装置、两处一级 QD。台下有深槽，中央双向导流器把喷流分往两端，顶部另有防护。喷水位置包括导流面和脊部。[双向设计](https://www.spacex.com/updates) · [沟槽与水系统照片](https://starpath.global/news/starbase-pad-2-design-advancements-from-pad-1/) · [航拍](https://commons.wikimedia.org/wiki/File:SpaceX_Starbase_Launch_Site_Early_2026.jpg) | 顶视先画槽的长轴，再沿两端开喷流。不能把 Pad 1 的六腿圆台直接复制过来。导流器启动时刻、发动机出现火光时刻分开。 |
| Tank farm | 低温储罐、泵组与通往台区的密集管廊。Pad 2 配套扩容并增加泵数。[官方](https://www.spacex.com/updates) · [分区实拍](https://starpath.global/news/starbase-pad-2-design-advancements-from-pad-1/) | 按航拍逐组描罐区。画出白色圆筒的端盖、阀组、窄平台和罐体之间的暗缝。供水、低温储罐、排气源分层，别照早年照片固定罐数。 |
| Starfactory / Mega Bay | [S41 报道](https://spaceflightnow.com/2026/09/23/spacex-stack-starship-and-super-heavy-for-first-orbital-flight/)给出的生产区在发射台以西约 3 英里（4.8 km）。[B10 工位](https://ringwatchers.com/article/s28-b10-full-history)、[B15 / S38 周转](https://en.wikipedia.org/wiki/Starship_flight_test_11)可看 Mega Bay 1 的一级工位及 Mega Bay 2 的 Ship 作业。 | 生产区用长而低的厂房衬托高大矩形总装间。开口深黑，门内露出银色半筒与工作架。发射台近景只在相应方位画远处厂房。 |

**堆叠镜头（美术，依据 [B21 抵台](https://spaceflightnow.com/2026/09/21/spacexs-super-heavy-booster-arrives-at-pad-ahead-of-first-orbital-starship-launch/)、[S41 堆叠](https://spaceflightnow.com/2026/09/23/spacex-stack-starship-and-super-heavy-for-first-orbital-flight/)、[S42 / B22 图志](https://ringwatchers.com/article/s42-b22-chronology)）**　先拍竖立箭体由多轴平板车缓慢送入。一级被提升、平移到 OLM 上方并落座，筷子退出。换镜到 Ship，升至一级之上再横移，露出一线天空，然后垂落对接。等待接缝合拢再接上高处 QD。倒数末段 QD 脱离向塔侧摆开，捕获臂避让。各臂真实转速与脱离帧待核，切时间过渡比高速吊装更可信。

### 2.2　地平线、反射与空间方位

- **基底**用 [NOAA 2026 年 1 月正射影像](https://commons.wikimedia.org/wiki/File:SpaceX_Starbase_Launch_Site_Early_2026.jpg)定平面，台区当时仍在变化，F15 再叠[秋季实物照](https://spaceflightnow.com/2026/09/21/spacexs-super-heavy-booster-arrives-at-pad-ahead-of-first-orbital-starship-launch/)。 [FAA 位置说明](https://www.faa.gov/space/stakeholder_engagement/spacex_starship/operations)和[区域地图 Fig. 2](https://www.faa.gov/sites/faa.gov/files/space/environmental/nepa_docs/spacex_texas_eis/Final_BO_FAA_SpaceX_sm.pdf#page=94)给出海岸、道路和水系。图上的历史工程边界不能直接当成 2026 年设施。
- **东侧**是 Boca Chica Beach 的浅色窄沙带、低沙丘、近岸碎浪和墨西哥湾。州道 SH 4 从内陆通向海滩。F5 起飞后向东转出海，[现场轨迹描述](https://arstechnica.com/space/2024/10/spacex-catches-returning-rocket-in-mid-air-turning-a-fanciful-idea-into-reality/)可校核海陆方向。
- **北至西北**可见航道、South Bay 浅水与更远的 Laguna Madre 潟湖。South Padre Island 是北面狭长障壁岛。从台区向北看，岛上楼群只占低矮的一小段天际线。反打可参考 [Isla Blanca Park 望向发射塔的 F5 实录](https://commons.wikimedia.org/wiki/File:Space_X_Starship_Flight_5_Booster_Landing.webm)。
- **近地**按 [FAA 生境描述](https://www.faa.gov/space/stakeholder_engagement/spacex_starship/operations)做成灰绿湿地、亮盐泥滩、浅水斑、低草与风积沙丘。美术上把浅水高光压成断续横条，海面反光随浪面跳动。塔和地平线同时进不锈钢环境贴图，避免箭身反出不存在的山地。

<a id="timeline"></a>

## 3　飞行时间轴

### 3.1　加注与倒计时（T−，单位 s）

表内数字都是**距任务钟零点还剩的秒数**。例如 2,990 即 T−49:50。LOX 为液氧，CH₄ 为液甲烷。加注项是约表上的「已开始加注」，不代表阀门开启的精确帧。地面阶段箭体相对台座静止，表显高度和速度可置零。

| 节点 | [F5 约表，EA](https://everydayastronaut.com/starship-super-heavy-flight-5/) | [F11 约表，SpaceX](https://www.spacex.com/launches/starship-flight-11) | [F15 约表，SpaceX](https://www.spacex.com/launches/starship-flight-15) |
|---|---:|---:|---:|
| Flight Director 轮询，GO for propellant load | 4,500 | 4,500 | 3,000 |
| Ship CH₄ | 2,990 | 3,180 | 2,111 |
| Ship LOX | 2,920 | 2,770 | 2,112 |
| Booster CH₄ | 2,440 | 2,475 | 2,130 |
| Booster LOX | 2,043 | 2,152 | 2,133 |
| 两级 Raptor 预冷，engine chill | 1,180 | 1,180 | 1,300 |
| Ship 加注完成 | 200 | 200 | 130 |
| Booster 加注完成 | 170 | 170 | 170 |
| 最终 GO for launch | 30 | 30 | 30 |
| 台下导流 / 水系统启动提示 | 10 | 10 | 17 |
| 一级发动机启动序列 / 指令 | 3 | 3 | 3 |
| T−0 | 0 | 0 | 0 |

**时钟要分开。** F5、F11 约表把离台列在 T+2，F15 列在 T+0。F5 飞后复盘写「起飞后」，与约表混用可能相差几秒。下表保留各来源原点，不能用 1–2 秒的偏差推算阀门或点火次序。

### 3.2　三次任务的关键帧（T+，单位 s）

**F5** 以[龙雪丹等，《中国航天》直播复盘，图 2–7](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html)为主，缺项取 [EA 预告表](https://everydayastronaut.com/starship-super-heavy-flight-5/)、[飞行记录](https://en.wikipedia.org/wiki/Starship_flight_test_5)，海降以 [SpaceX 飞后](https://www.spacex.com/launches/starship-flight-5)为准。**F11、F15** 两列按 [F11 官表](https://www.spacex.com/launches/starship-flight-11)与 [F15 官表](https://www.spacex.com/launches/starship-flight-15)换算，带「实」的另有飞后依据。斜杠分隔同一行先后两个事件。「无」表示这段飞行没有该动作。

| 事件 | F5 · B12 / S30 | F11 · B15 / S38 | F15 · B22 / S42 |
|---|---:|---:|---:|
| 离台 / 上升 Max-Q | 2 计划 / 约 59 实 | 2 / 62 | 0 / 58 |
| MECO / 热分离 | 156 / 161 实 | 157 / 159 | 139 / 141 |
| 一级 boostback 开始 / 结束 | 165 / 221 实 | 169 / 218 | 146 / 182 |
| 一级抛热分离环 | 223 约 | 220 | 无，固定桁架 |
| 一级 landing burn 开始 | 389 实 | 380 | 370 |
| 一级结束 | 约 415 实，塔接住 | 396，海湾落水 | 395 是计划夹取时刻，**实飞改降海湾** |
| Ship SECO，主上升段结束 | 507 实 | 538 | 489 |
| 入轨点火开始 / 结束 | 无 | 无 | 1,570 / 1,590 |
| 载荷释放开始 / 结束 | 无 | 1,108 / 1,533，8 件模拟件 | 2,101 / 4,660，26 颗 Starlink V3 |
| 滑行段单机复燃试验 | 无 | 2,269 | 见入轨与离轨两项 |
| 离轨点火开始 / 结束 | 无 | 无 | 77,757 / 77,767 |
| Entry，约表定义 | 2,883 | 2,863 | 79,846 |
| 跨声速 / 亚声速，约表 | 3,754 / 3,823 | 3,810 / 3,832 | 80,974 / 81,013 |
| Ship 着陆点火 / 翻转 | 飞后约 3,920 同一动作段 | 3,958 / 3,960 | 81,136 / 81,138 |
| Ship 结束 | 3,940 实，印度洋 | 3,985，印度洋 | 81,154 计划，**实约 81,150**，Pad 2 塔接 |

- **MECO 在这些约表里是 most engines cut off**。F5 一级关掉 30 台，保留中心 3 台，Ship 在两级仍相连时点火。不要插入一段完全熄火的黑屏。[F5 复盘](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html)。[V3 首飞 F12 的飞后报道](https://spaceflightnow.com/2026/05/27/faa-requires-spacex-led-mishap-investigation-before-resumption-of-starship-launches/)记录上升段损失 1 台后，从 32 台分批减到 5 台再分离。F15 的逐机分组待核。
- **一级和 Ship 共用一只任务钟**。F5 夹住时 Ship 仍在加速，约 92 秒后才 SECO。F11 的 boostback 只有 12/13 台按计划工作，末段 13 台点着。F15 原定一级回塔的段落作废。[F11 飞后](https://www.spacex.com/launches/starship-flight-11) · [F15 飞后](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)
- **SECO 与入轨分开**。F14 先进入亚轨道，再用一台海平面发动机完成入轨。F15 的长滑行也要留出入轨和离轨两次独立点火。F5 / F11 不宜用闭合轨道线。[F14 官方复盘](https://www.spacex.com/launches/starship-flight-14) · [F15 飞行表](https://en.wikipedia.org/wiki/Starship_flight_15)
- **计划与实飞冲突**。EA 预告 F5 翻转 / 点火为 3,915 / 3,920，复盘只足以判定约 3,920 同段。F15 官表末点为 22:32:34，二手表与正文分别为 22:32:28、22:32:30，现场报道精确到分钟，故保留约数。[EA](https://everydayastronaut.com/starship-super-heavy-flight-5/) · [F15 记录](https://en.wikipedia.org/wiki/Starship_flight_15) · [现场](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)

### 3.3　用高度和速度校正动作

**F5 可用读数**　除注释外均为[《中国航天》按直播整理的约数](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html)。高度为 km，速度为 **km/h**，是显示的速度大小，不能直接当竖直速度。转 m/s 除以 3.6。表显 0 km 在近地会舍入，最后几十米改看塔和海面。没有逐帧原始导航文件，以下不作精密轨道重建。

| T+ s | 被跟踪物与画面 | 高度 km | 速度 km/h |
|---:|---|---:|---:|
| 59 | 上升 Max-Q | 待核 | 待核 |
| 156–161 | MECO 后到热分离，取分离附近读数 | 约 70 | 5,235 |
| 165 | B12 翻身、返推开始 | 72 | 5,170 |
| 211 | B12 中圈关机 | 93 | 1,742 |
| 221 | B12 中央关机，仍在上升 | 95 | 1,900 |
| 返推后，秒数待核 | B12 达最高点，[独立报道](https://arstechnica.com/space/2024/10/spacex-catches-returning-rocket-in-mid-air-turning-a-fanciful-idea-into-reality/) | 约 96 | 待核 |
| 389 | B12 着陆点火，13 台段 | 1–2 | 1,261 |
| 397 | B12 缩至中心 3 台 | <1 | 247 |
| 408 | B12 进臂上方 | 约 0.2 | 约 60 |
| 415 | B12 承力交接 | 悬空，精确高度待核 | 相对塔趋近 0 |
| 479 / 507 | S30 真空机 / 海平面机关机 | 关机高度待核 | 待核 |
| 滑行最高点 | S30，未入稳定轨道 | 约 212–213，[口径差异](https://en.wikipedia.org/wiki/Starship_flight_test_5) | 待核 |
| 2,864 | S30 复盘报 85 km、翼面参与控制，早于约表 Entry | 85 | 26,732 |
| 2,938 | 强加热开始 | 75 | 26,432 |
| 3,173 | 强加热中段 | 69 | 22,991 |
| 3,412 | 强加热将结束，动压继续增加 | 58 | 17,692 |
| 3,640 | 再入段最大动压，铰链区仍亮 | 42 | 7,918 |
| 3,757 / 3,780 | 约 Mach 2 / Mach 1 | 26 / 21 | 对应当地音速，km/h 待核 |
| 3,807 | 亚声速腹部朝下 | 16 | 748 |
| 3,920 → 3,940 | 翻转点火到海面接触 | 点火高度待核 → 约 0 | 接触约 7 |

**跨版本补点**　F11 与 F15 的公开约表只列事件。以下单独保存可回查的读数，避免跨任务挪用 F5 的高度曲线。

| 任务 / 阶段 | 时间或区间 | 高度与速度 | 可用程度 |
|---|---|---|---|
| F11，Ship 滑行 | SECO 后至再入前 | 远地点约 192 km。飞行中速度曾超过 26,500 km/h。 | [轨迹汇总](https://en.wikipedia.org/wiki/Starship_flight_test_11) · [西文飞后报道](https://lanzamientosespaciales.com/lanzamiento/starship-vuelo-11-de-prueba/)。两项不是同一时刻的读数，精确 SECO 速度待核。 |
| F15，上升 | 约 +62、+140 | 二手回看分别报约 9.8 km、超过 55.5 km。对应速度待核。 | [图像报道](https://www.teslaoracle.com/2026/11/17/spacex-releases-stunning-imagery-of-flight-15-starship-catch-musk-updates-on-ship-42-reusability-status-more/)，与约表有数秒差异，限粗定位。 |
| F15，Ship 绕行 | 入轨后，约 14 圈 | 轨道高度量级约 275 km。[直播报道](https://www.space.com/news/live/spacex-starship-flight-15-live-updates-nov-14-2026-starship-first-double-landing-attempt)记录途中约 26,442 km/h。按近圆轨道估惯性速度约 7.74 km/s，约 27,900 km/h。 | [轨道高度](https://en.wikipedia.org/wiki/Starship_flight_15) · [圈数](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)。估算取 √(398600 / (6371 + 275))，与直播显示值参考系可能不同，不能混插。 |
| F15，离轨前后 | 21:33:38，即 +77,618 | 251 km，26,434 km/h | [Polaris 转述画面](https://www.polarisintelligence.co/missions/starship-flight-15)。与原计划离轨时间有差距，精确点火帧待核。 |
| F15，接近稠密大气 | 22:02:30，即 +79,350 | 117 km，26,853 km/h | [同一画面索引](https://www.polarisintelligence.co/missions/starship-flight-15)。不能把 117 km 这一帧直接标成约表 Entry。 |
| F15，接住 | 约 +81,150 | 相对塔速度趋近 0，鼻锥基部销悬挂，绝对高度待核 | [现场图](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/) · [3 → 2 → 1 → 0 末段图](https://www.teslaoracle.com/2026/11/17/spacex-releases-stunning-imagery-of-flight-15-starship-catch-musk-updates-on-ship-42-reusability-status-more/) |

**复核入口**　[SpaceX 原播库](https://www.spacex.com/content)按任务钟定位。[StarDash 比较页](https://stardash.live/flights)可切 Liftoff / Entry / Landing 和 Event table，[归档](https://stardash.live/archive)与[字段说明](https://stardash.live/source-docs)区分原位置与差分速度。其 Entry 对齐取下降穿过 100 km，未必等于官网事件。F14 部分位置异常会放大差分速度误差。本表未将网页曲线当作已下载校验的遥测。

<a id="visual"></a>

## 4　美术与动画逐镜清单

除注明的飞行读数和结构事实，本节参数均为**美术起点**。曝光、风向、云团边缘与飞行状态分别控制。下列 T 值是任务钟，剪辑可以压缩等待时间，建议保留接触和分离的原速段。

### 4.1　冷钢、焊缝、瓦与涂装

| 观察尺度 | 可以直接执行的做法 | 对照片 |
|---|---|---|
| 全身剪影 | 先让深色塔影、亮天空、低处褐绿地面映到弧面上。镜头平移时黑色竖带应滑过焊缝，固定的电缆槽 raceway 应留在原位。反射太均匀时，先补环境，再加噪声。 | [F5 发射前](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_before_IFT-5.jpg) · [S41 上塔](https://spaceflightnow.com/2026/09/23/spacex-stack-starship-and-super-heavy-for-first-orbital-flight/) |
| 环段 ring | 钢卷先合成单环，故每环有一条短轴向合缝。环与环之间是连续周向焊缝。常见标准环约 **1.83 m（6 ft）**，按 9 m 直径看，约五条节距等于一筒宽。短环、穹顶与鼻段另分。V3 一级环宽报道有约 2 m 和按总长反推约 1.8 m 两种，逐环待核。 | [制造方法](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) · [V3 环数与误差](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) |
| 焊缝特写 | 主焊道做窄凸线，两侧各一带更宽的磨痕和浅麦色热影响区。先画微弱高低起伏，再叠短弧形打磨纹。跨过焊缝让天空反射略弯折，远景收掉凸线保留断续高光。竖缝按同箭实照排，不把整筒切成均匀方格。 | [官方光线样本 A](https://www.flickr.com/photos/spacex/52822653443) · [B21 尾部实物](https://spaceflightnow.com/2026/09/21/spacexs-super-heavy-booster-arrives-at-pad-ahead-of-first-orbital-starship-launch/) |
| 冷暖与擦痕 | 相邻环有轻微明暗和偏色，轴向留少数雨痕，检修区、舵根、快拆板边用局部擦亮。尾段可有暗护面和烟熏痕，前舱不平均铺锈。运输态、满箱态、返回态各留一套遮罩。 | [S42 / B22 影像索引](https://ringwatchers.com/article/s42-b22-chronology) · [F15 回塔照片](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/) |
| 标识、编号 | **S42 有可核对的特写**。11 月 12 日转运照中，黑色侧面可见「Don't panic」和「S42」同框。按图做单独贴花，精确环位、是否保留到再入后待核。B22 字号、SpaceX 字标的位置未核到，别默认把大标识贴满银面。直播角标另做屏幕层。 | [S42 原照转引与局部图](https://www.space.com/space-exploration/launches-spacecraft/dont-panic-spacex-pens-familiar-message-on-starship-ahead-of-historic-double-catch-test-flight) · [官方 X 原帖索引](https://x.com/SpaceX/status/2121044579470233638) · [商标政策](https://www.spacex.com/trademark) |
| 瓦缝和缺瓦 | 主体深炭黑，掠射角有弱反光，邻瓦微调法线。六角阵列到翼根、舱段台阶、鼻锥处改为裁边和异形瓦。缺瓦要露出有厚度的边缘、浅色或变暗的底层、局部固定点。只有烧穿才出现洞。 | [F5 材料层次](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html) · [F11 人为取瓦](https://spaceflightnow.com/2025/10/12/live-coverage-spacex-to-launch-final-version-2-starship-super-heavy-from-starbase/) · [F15 弧面瓦方案](https://www.spacex.com/launches/starship-flight-15) |

**three.js 起始值（美术，非测量）**　裸钢区可先用 metalness 0.95–1、roughness 0.22–0.40。焊缝磨带局部提高到 0.45–0.6。霜层覆盖后降金属感，粗糙度约 0.8。瓦面按非金属做。为每环分别控制低频法线和粗糙度，远景淡出细划痕和六角缝，避免闪烁。霜融化时先露出一片暗湿的倒影，再回到干钢高光。

### 4.2　加注与排气

1. **以四只主箱驱动四条霜线。** 两级都是下 LOX、上 CH₄。各自从受冷的下部起白，沿湿冷箱壁逐渐上爬。先出现发暗的凝露带，再出现粉白、不透亮的细晶层。液位附近允许断续边缘与时间滞后。霜线只是外壁温度的线索，不能充当精确液位计。[旧箭加注观测](https://everydayastronaut.com/orbital-launch-attempt-live-updates/) · [整箭湿彩排](https://everydayastronaut.com/starship-orbital-launch-timeline-checklist/) · [箱段布局](https://github.com/spacecraft-models/starship/blob/main/dimensions.md)
2. **区分世代。** F5 先让 Ship 露钢的箱段变白，再轮到 Booster。F15 四个约表时间只相差 22 秒，宜表现为多处近乎同时发展。上方载荷舱、桁架、外凸罩、黑瓦面保留原有明暗，别让一条全局白线从发动机扫到鼻尖。[倒计时依据](https://www.spacex.com/launches/starship-flight-15)
3. **拆分可见白雾的源头。** 冷气使周围水汽凝结，画面中的白色不能用来判断排出的是氧还是甲烷。先有窄亮喷束，再逐渐变粗、下坠、被侧风折弯，尾端变透明。无风参考时，先选一根地面排气柱定全场风，别让每个喷口各吹各的。

| 粒子挂点 | 可辨特征和时间 | 限制与参照 |
|---|---|---|
| Ship 银色箱壁侧面 | 主箱排气口可见横向喷气，靠近出口致密、远处断成团。盘绕后暂时遮住一两条焊缝。 | [V2 Main Tank Vents 图解](https://ringwatchers.com/article/s33-tanks)。外口与内部取气位置未必同高。 |
| Ship 尾段、QD 旁 | V3 背风面线槽下端、QD 两侧有向下开的排气罩。预冷时尾部和地面管线的白雾可增强。 | [V3 Attic vents 估位](https://github.com/spacecraft-models/starship/blob/main/dimensions.md) · [V2 Vent Pipes](https://ringwatchers.com/article/s33-aft)。不能把每个罩都当成持续主箱排气，也别从对接锥喷白烟。 |
| 旧 Booster 上部和中段 | 级间区及共底下方有排气位置，后者略朝尾端。箭体动时喷口随动，释放后的雾留在空气中。 | [Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) · [V3 未确认项](https://github.com/spacecraft-models/starship/blob/main/dimensions.md)。V3 具体孔位、哪一路在加注时开，待核。 |
| OLM、地面放空管及台底 | 加注初期固定位置断续出雾，发动机预冷后尾段积冷雾，导流器启动才出现强而连续的水幕。 | [EA 观测日志](https://everydayastronaut.com/starship-orbital-launch-timeline-checklist/) · [水冷系统](https://starpath.global/news/starbase-pad-2-design-advancements-from-pad-1/)。管线雾、喷淋水花、点火后热湿云分别控制。 |

### 4.3　33 台点火、离台与扬尘

| 时段 | 画面动作 | 依据与边界 |
|---|---|---|
| T−17（Pad 2）或 −10（旧台）至 −3 | 先见台底白水和水雾，近地雾被推开，箭身仍稳定。锁一个固定机位同时看到箭底与台柱。 | [F15](https://www.spacex.com/launches/starship-flight-15) · [F11](https://www.spacex.com/launches/starship-flight-11)。不要在喷水启动时让喷管提前发光。 |
| T−3 到离台 | 尾裙下局部闪亮，金属和湿地面先接到跳动反光，33 个发光核心迅速连成一束，亮度稳定后上移。中心、中圈、外圈各保留独立亮度通道。 | [V3 官方](https://www.spacex.com/updates)说明支持 33 台同时启动。旧版逐台顺序、V3 实际相差的毫秒数均待核。不要做沿圆周逐个点亮的跑马灯。 |
| 离台后近地 | 高曝光看近白或蓝白核心，较暗边缘露粉紫、蓝紫，低处雾团受照可偏黄橙、灰褐。火焰与雾分开调色，云背面保留冷灰。 | [F5 现场蓝白羽流](https://arstechnica.com/space/2024/10/spacex-catches-returning-rocket-in-mid-air-turning-a-fanciful-idea-into-reality/) · [底视照片 p.29](https://www.svfw.ch/site/assets/files/1/ae_1-2024.pdf#page=29) · [上升照片](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_during_IFT-5.jpg)。颜色随机位、白平衡与曝光变化。 |
| 清塔、爬升 | 保留尾喷分股与热扭曲。可辨的 shock diamonds 是射流中反复压缩和膨胀的明暗胞格，近喷口较清楚，后续渐弱。33 股互相遮挡并过曝时允许完全看不清。 | [UTSI 射流图](https://www.utsi.edu/horizon/horizon-research/supersonic-jet-noise/)。不要每一个喷口都套同一串发光圆环。空气变稀后羽流明显展宽。[F5 追踪](https://arstechnica.com/space/2024/10/spacex-catches-returning-rocket-in-mid-air-turning-a-fanciful-idea-into-reality/) |
| Max-Q 前后 | 塔架留在下方，机位从仰拍切跟踪。湿空气条件合适时才加短暂白色凝结片，别把 Max-Q、过音速和固定一圈白云绑定。 | [任务时刻](https://www.spacex.com/launches/starship-flight-11)。凝结形态与出现时点按当天画面，待核。 |

**云团分层（美术）**　[A 旧台喷水试验](https://arstechnica.com/space/2023/08/spacex-conducts-a-mostly-successful-test-of-its-super-heavy-booster/)、[B 新台导流照片](https://starpath.global/news/starbase-pad-2-design-advancements-from-pad-1/)、[C F5 发射及夹取视频](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_integrated_flight_test_-5_-_launch_and_catch_-_13_October_2024.webm)适合对照。贴地的灰褐尘薄而低，绕台柱和土堤分流。乳白水雾先遮台底，再形成向外翻滚的团块。喷口上方的热浪只扭曲背景。大块白云应滞留台区，不能随箭体上升被整团带走。

**扩散速度待核，以下为可替换的镜头测试值，非 Starbase 实测。** 用箭径 D = 9 m 衡量，从白云首次越过台边计时。0–2 s 让近侧前缘外推约 4D（均速 18 m/s），2–6 s 再推约 4D（9 m/s），之后交给风场与浮力。作为对照，若场景风速取 5 m/s，脱离源头的雾团 6 s 横漂约 30 m。灰尘先沿地表滚，水雾先铺开后抬升。别把可见云前缘速度当作发动机排气速度。替换测试值时选未变焦的塔侧画面，在同一景深取标尺，按「前缘像素位移 ÷ 该处每米像素 ÷ 帧间秒数」分段测量。朝镜头方向的分量、斜视透视与被遮挡部分另记待核。

### 4.4　热分离、一级返航和进臂

| 切点 | 可观察的连续动作 | 参照 |
|---|---|---|
| 热分离前后，F5 +156 至 +165 | 先减弱一级底部的大束亮光。级间镂空处先从内部透亮，再有朝侧面泄出的短促亮扇。筒壁出现一条随间隙迅速拉宽的暖反光。两级刚拉开才看清上面级尾焰和被照亮的一级顶盖。 | [分离定格](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_hot_staging_IFT-5.jpg) · [官方 F5 原播](https://www.youtube.com/watch?v=hI9HQfCAw64)。V3 让光穿过三角空隙，别给两级同时套球形爆炸。 |
| 返推 boostback | 保持 Ship 朝原飞行方向远去，一级翻身，喷管转向原来的运动方向。返推亮起时先打亮尾裙，再在稀薄空气中展开宽扇。箭体掉头时质心仍向前并继续升高。 | [F5 读数](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html)。V3 可有更大的复燃簇，F13 高推力段 33 台工作，[F14 实际 31/33](https://www.spacex.com/launches/starship-flight-14)，不能用统一的 13 台效果。[F13](https://www.spacex.com/launches/starship-flight-13) |
| 高点到下降 | 主喷流消失，保留短促排气、地球背景和舵叶透空。格舵绕各自根轴转，远看表现为菱格面积、亮暗和轮廓变化。舵在稀薄空气中作用弱，进入稠密大气后姿态修正更明显。 | [格舵结构](https://ringwatchers.com/article/booster-grid-fins)。美术用不同相位的小幅修正，变向前先减速，避免四片一起拍打。转角曲线待核。 |
| 着陆点火，F5 +389 至 +397 | 尾朝下高速进画，先短闪，再亮出 13 台的宽束，接着收窄到中心 3 台。相机短暂压暗天空，减速时地面尺度迅速变大。发动机启动闪光以几帧的曝光变化表现，具体帧数待核。 | [F5 现场](https://arstechnica.com/space/2024/10/spacex-catches-returning-rocket-in-mid-air-turning-a-fanciful-idea-into-reality/) · [跟踪长镜](https://www.youtube.com/watch?v=heF27ir_vj4)。F14 海降是 11 → 5 → 3，需另配曲线。[官方](https://www.spacex.com/launches/starship-flight-14) |
| 接近，F5 +397 至 +415 | 用塔柱作静止标尺。一级带一点横向偏移进场，再摆正，臂顶从承力点下方进入。缩短剩余间隙，承重点落轨，推力消失，尾端残雾穿过塔身。接住后留两秒，观众能从悬空喷管读懂载荷转移。 | [F5 近照](https://commons.wikimedia.org/wiki/File:Starship_5_Booster_Landing_on_Mechzilla.jpg) · [岛上原片](https://commons.wikimedia.org/wiki/File:Space_X_Starship_Flight_5_Booster_Landing.webm)。若用 V3 造型，销改到舵根，成功夹取标为模拟。 |

### 4.5　滑行、等离子体、翻转和落点

- **SECO**　F5 可见大喷管组先消失，中心组随后结束。关机后只留日照喷管唇、秒级衰减的薄雾和偶发小颗粒。外景天空接近黑，地平线是一层薄蓝弧，向阳钢面仍很亮。以地球曝光为准时星点可不见。用舷侧机位拍地球缓移，别用高速星线表达轨道速度。[F5 复盘](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html) · [F14 在轨任务](https://www.spacex.com/launches/starship-flight-14)
- **真正的在轨段**　用一次短复燃、PEZ 出舱、昼夜交界移动和一次离轨复燃区分阶段。卫星离开门口后先缓慢拉开，别在舱内展开太阳翼。[F15 任务说明](https://www.spacex.com/launches/starship-flight-15) · [F15 离轨原帖索引](https://x.com/SpaceX/status/2121701161040556374)。若采用 F5，不添加部署和多圈昼夜。
- **再入的气体与结构分层**　迎风面朝来流，亮层沿轮廓与激波区延伸，尾迹被气流向后拖曳。过热铰链与受热瓦是附着在结构上的热斑，降温比气流发光慢。不要给飞船套一圈各向等亮的火。
- **控姿**　前后翼分组，左右可差动。用机身滚转、地平线倾斜和翼面投影变化交代转弯。F11 末段有专门的动态侧倾测试，F15 返场有越海转向和对准塔的过程。[F11](https://spaceflightnow.com/2025/10/12/live-coverage-spacex-to-launch-final-version-2-starship-super-heavy-from-starbase/) · [F15](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)。精确舵令与舵偏角未公开，别把试验动作做成全程左右摇摆。

| 再入可调色的四段 | 画面与镜头 | 取证和例外 |
|---|---|---|
| F5 约 +2,864 起 | 黑背景中先在翼缘或侧边出现稀薄暗红、粉红亮膜，面向太空的银面保留反光。 | [NASA NTRS 收录的 TFAWS 研究，第 5、11–15 页](https://ntrs.nasa.gov/api/citations/20250007785/downloads/AERO-06-04_NEQAIR%20In-Flight%20Concept_Briant_v2.pdf#page=13)用 F5 前翼尖视线比对辐射和相机响应。 |
| +2,938 至 +3,412 | 增强红橙与粉紫流带，局部接近白色剪切，自动曝光把周围压暗。跟着来流方向滚动纹理，保持机身上的铰链位置稳定。 | [F4 影像描述](https://spaceflightnow.com/2024/06/07/live-coverage-spacex-to-launch-22-starlink-satellites-on-falcon-9-flight-from-cape-canaveral/) · [F11 橙紫画面](https://arstechnica.com/space/2025/10/after-year-of-hardships-spacexs-starship-finally-flirts-with-perfection/)。研究指出紫色可能部分来自感光像素饱和。不能把 RGB 当测温计。 |
| 强加热结束至 +3,640 | 大范围亮幕逐渐退去，局部仍发亮。F5 的翼面连接部可做边缘烧蚀和发光碎屑，保留主轮廓与动作。 | [F5 图 7](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html)。F11 部分瓦在飞前有意移除，回程未见同样明显的翼损。[飞前](https://spaceflightnow.com/2025/10/12/live-coverage-spacex-to-launch-final-version-2-starship-super-heavy-from-starbase/) · [飞后](https://arstechnica.com/space/2025/10/after-year-of-hardships-spacexs-starship-finally-flirts-with-perfection/) |
| 跨声速至接近落点 | 恢复海面、云层和低空阴影。腹部向下减速，发动机点火与快速俯仰衔接，尾部转向地面，反推逐步缩束。 | F15 约表点火先于翻转约 2 s，末段减至 1 台后关机。[回收图序](https://www.teslaoracle.com/2026/11/17/spacex-releases-stunning-imagery-of-flight-15-starship-catch-musk-updates-on-ship-42-reusability-status-more/)。不要让 Ship 无动力直立悬停。 |

**缺瓦连续性（美术）**　给每处缺口固定编号与出现时刻。出厂试验缺瓦从起飞前就存在，飞行中掉瓦才新增缺口，底层随后变色、侵蚀，气流把少量碎片向后卷走。关掉特效层也要能区分「瓦面熏黑」「整片缺失」「底层烧穿」。[F15 方案](https://www.spacex.com/launches/starship-flight-15)强调改进固定与瓦缝传热，不应每一次再入都演成 F4 的重损镜头。

**两个结尾**　海降用低机位或浮标视角，先见喷流在海面压出白色水花与雾幕，最后才是船体触水。F5 触水后的火球另切，别用它替代软着水瞬间。[F5 浮标记录](https://en.wikipedia.org/wiki/Starship_flight_test_5)。返塔则拍 S42 前翼下的承力点，筷子托住后留下大段悬空筒体。[F15 现场](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/) · [SpaceX 捕获原帖索引](https://x.com/SpaceX/status/2121715216597827756)。X 链接由[转引页](https://www.polarisintelligence.co/missions/starship-flight-15)定位，原帖未能在本次检索环境直接播放。

### 4.6　纪录片机位表

焦距为**全画幅等效试镜建议**，未取得原镜头 EXIF 时不能标成实拍参数。相机位置应先按可见基准物构图，再调整焦距。片中如附任务钟，应把 BOOSTER 和 SHIP 的遥测分开。

| 机位 | 构图、噪声和切点 | 参照片段 |
|---|---|---|
| 岛上超长焦，600–1,200 mm 起试 | 地面固定，底部保留窄水线，早晨逆光看霜层。热浪集中在远处低空和尾焰后方，用低幅折射扭曲远景，近处栏杆不抖。箭出画才跟。 | [岛上 45 秒](https://commons.wikimedia.org/wiki/File:Space_X_Starship_Flight_5_Booster_Landing.webm) · [现场摄影](https://arstechnica.com/space/2024/10/after-seeing-hundreds-of-launches-spacexs-rocket-catch-was-a-new-thrill/) |
| 塔上固定，18–28 mm | 留一角钢梁、扶栏或臂顶作尺度。不随箭走，让发动机从画面边缘掠过，蒸汽暂时遮画。只在气流抵达时加短促振动。 | [F5 原播，T−10 至离台](https://www.youtube.com/watch?v=hI9HQfCAw64) · [F15 塔顶四段慢镜](https://www.space.com/space-exploration/launches-spacecraft/the-view-from-the-tower-watch-starship-come-in-for-chopsticks-catch-in-epic-slo-mo-video) |
| 箭载超广角，12–18 mm | 固定在翼尖、级间或尾段。轻微桶形畸变，水珠和霜斑固定在镜片坐标，脱落冰片才随流场飞走。热分离保留前景桁架，再入保留可动翼缘。 | [F5 前翼视线研究](https://ntrs.nasa.gov/api/citations/20250007785/downloads/AERO-06-04_NEQAIR%20In-Flight%20Concept_Briant_v2.pdf#page=13)。鱼眼程度、结霜位置逐镜待核，不统一加满屏滤镜。 |
| 远距追踪，变焦 | 分离前先留两级空间，后分为两路。跟一级时允许取景落后半拍、短时脱焦再找回。进臂前锁住塔，避免镜头抖动掩盖横移。 | [F5 稳定跟踪版](https://www.youtube.com/watch?v=heF27ir_vj4)。视频进度条与任务钟零点不同。 |
| 在轨外视 / 回望 | 暗部允许丢细节。用瓦缝、凸起舱门和地球边缘比较相对运动。外部伴飞视角须有来源，否则标虚拟机位。 | [F12 两颗改装卫星成像](https://www.spacex.com/launches/starship-flight-12) · [F15 返回直播索引](https://x.com/SpaceX/status/2121698835659706459) |

**一轮复核的最短路径**　打开 [SpaceX F5 回放](https://www.youtube.com/watch?v=hI9HQfCAw64)，按屏内 T 时钟依次找 −10 至 +15、+150 至 +175、+385 至 +420、+2,860 至 +2,950、+3,630 至 +3,650、+3,915 至 +3,940。各截一帧保留天空亮度、地平线与至少一个固定构件。再切 [F15 飞后照片](https://spaceflightnow.com/2026/11/13/live-coverage-starship-flight-15-attempts-to-recover-full-vehicle-in-double-launch-pad-catch/)核对舵数、分离段、接触点和台型。

<a id="sound"></a>

## 5　声音和口令

### 5.1　分轨与距离

| 声轨 | 实际依据 | 声音设计（美术） |
|---|---|---|
| 环境、近场 | [岛上观测位置](https://commons.wikimedia.org/wiki/File:Space_X_Starship_Flight_5_Booster_Landing.webm)与[近地喷水试验](https://arstechnica.com/space/2023/08/spacex-conducts-a-mostly-successful-test-of-its-super-heavy-booster/)可确定声源场景。 | 先听到海风、观众底声。塔上才突出排气嘶声、水幕、机械动作。远景别把近处的阀声放到观众耳边。 |
| 发射轰鸣 | [Gee 等，ACOUSTICS 2025，图 3–6](https://www.acoustics.asn.au/conference_proceedings/AAS2025/papers/p126.pdf#page=5)在 **10.5 km** 测点比较 F5、F6、F9，宽频峰约 **4–16 Hz**。这是该远场测点的频谱，不是单台 Raptor 的固定音高。 | 多层宽带而非一个低音振荡器。手机端用 40–120 Hz 的可听低频和中频起伏提示体量，逐渐抬升后缓慢拖尾。限制总峰值，别按实测声压复刻响度。 |
| Crackle 噼啪 | 强喷流噪声传播时可发生非线性陡化，形成大量急剧上升的压力前沿。实测波形中有密集弱激波，听成撕裂和碎爆。声源与传播各自贡献仍在研究。[BYU 原理和示例](https://acoustics.byu.edu/nonlinearity) · [实测图 4](https://www.acoustics.asn.au/conference_proceedings/AAS2025/papers/p126.pdf#page=5) | 让短而不匀的尖脉冲跟随轰鸣包络。远处削弱高频，避免固定节拍、数字削波或逐台发动机模拟爆米花声。 |
| 返航、音爆、回收 | [F5 声学测量](https://pubmed.ncbi.nlm.nih.gov/39545820/)与[四类事件](https://pubs.aip.org/asa/jasa/article/157/4_Supplement/A152/3354358/Noise-measurements-from-Starship-Flight-5-and-the)区分起飞噪声、一级返航音爆、着陆发动机声音、抛环音爆。不同站点强弱和到达时刻不同。 | 返航音爆单独一轨，随后让反推轰鸣衰减。塔接触声只给近场。V3 没有自由下落的分离环，应删掉这一路音爆。 |
| 太空、再入 | 外部真空镜头没有经空气传到相机的发动机声。返回大气后外部远场与机内结构传声是两种听点。 | 滑行留无线电或安静底噪。机载低振动明确当作设计声，切远景不保留贴耳风啸。直播混音可继续保留解说。 |

**光先到，声后到。** 取 [20 °C 空气约 343 m/s](https://dbauer.physics.ucla.edu/5b/20-sound-waves/)，固定声源第一近似为「声延迟秒数 ≈ 声源至收音点的斜距（m）÷ 343」。

| 斜距 | 0.1 km | 1 km | 5 km | 9.7 km | 10.5 km |
|---|---:|---:|---:|---:|---:|
| 延迟约 s | 0.29 | 2.92 | 14.58 | 28.28 | 30.61 |

以 **9.7 km 的假想固定机位**为例，T−3 就出现的第一下强声若从台面发出，约 T+25.3 才传到，此时已经能看到箭身上升。峰值还会受指向性、风和温度梯度影响。做移动声源时用发声那一帧的空间位置安排到达时刻，音爆另行处理。无线电、直播导播混音和本地倒数不走这条空气延迟。若用观众现场录音，先检查源文件是否已包含真实延迟，避免重复推迟。

### 5.2　口令结构，供原创录音

以下只列信息顺序与术语，不代表官方逐字通话。依据 [F5 回放](https://www.youtube.com/watch?v=hI9HQfCAw64)、[F11 事件表](https://www.spacex.com/launches/starship-flight-11)和[F15 事件表](https://www.spacex.com/launches/starship-flight-15)。飞控通路短、平、稀疏，公众解说另轨留空隙。

1. **加注前**　Flight Director 发起 poll，相关席位回报 GO / NO-GO，汇总 GO for propellant load。随后报级别、推进剂、加注状态与 engine chill。
2. **终端倒计时**　报 propellant load complete，约 T−30 确认 GO for launch。随后进入十秒数字倒数、engine startup、liftoff 确认。导流器与自动序列可以只在画面提示，不必每个事件都喊。
3. **上升与分离**　Max-Q，MECO，Ship engine ignition，stage separation。分离后每次先说 Booster 或 Ship，避免把 boostback shutdown 与 Ship SECO 混听。
4. **回收与再入**　按任务选 return / divert，landing burn，catch 或 splashdown。Ship 另报 coast、payload deployment、deorbit burn（仅轨道任务）、entry、peak heating、transonic、flip、landing。接触画面后再报结果。F15 一级不可配成功回收口令。

<a id="assets"></a>

## 6　可复用素材与权利边界

**按单件页面判断。** 下表核的是页面许可和文件说明，未下载模型测试拓扑、贴图或性能，未试听音轨或逐帧检查视频。这里的「可用」指许可候选，不能代替实物质量验收。CC BY-NC 仅供符合非商业条件的使用，单列以免和商业可用资产混放。

### 6.1　照片、航拍与声音

| 素材与作者 | 页面许可 | 用途与注意 |
|---|---|---|
| Official SpaceX Photos，Flickr [52822653443](https://www.flickr.com/photos/spacex/52822653443)、[52822621855](https://www.flickr.com/photos/spacex/52822621855/) | 两张的 **Some rights reserved** 本次均点进 [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/) | 可在符合条件的非商业项目中署名使用及改编。两例均为 2023 年的 Starship Test Flight Mission，适合钢材与光线，不能用来给 V3 定尺寸。 |
| Steve Jurvetson，[F5 发射前](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_before_IFT-5.jpg)、[上升](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_during_IFT-5.jpg)、[热分离](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_hot_staging_IFT-5.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | 三张各有独立文件页，适合焊缝、羽流和两级间隙。拍摄者是 Jurvetson。 |
| Bech、Prospectprospekt、Steve Jurvetson，[F5 塔接图](https://commons.wikimedia.org/wiki/File:Starship_5_Booster_Landing_on_Mechzilla.jpg) | CC BY 2.0 | 可按原页列出参与者，尤其适合比较臂、舵与箭体的遮挡顺序。 |
| NOAA / NODD，[Starbase Launch Site Early 2026](https://commons.wikimedia.org/wiki/File:SpaceX_Starbase_Launch_Site_Early_2026.jpg)，4,109 × 2,309 | 文件页标 **Public domain，美国联邦政府作品** | 做平面配准与厂区底图，保留 NOAA 来源。公共领域依据与 CC0 自愿放弃权利不同。 |
| TimBunning1，[F5 Booster Landing](https://commons.wikimedia.org/wiki/File:Space_X_Starship_Flight_5_Booster_Landing.webm)，WebM，约 45 s，VP9 / Opus | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | South Padre 岛 Isla Blanca Park 自摄。优先检查这条的现场声、音爆、观众反应和真实延迟。 |
| Anne Toal，[F5 launch and catch](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_integrated_flight_test_-5_-_launch_and_catch_-_13_October_2024.webm)，约 60 s，VP9 / Opus，[原视频](https://www.youtube.com/watch?v=jawCFgILjP4) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)，Commons 有 2025-05-15 许可复核记录 | 可选发射和夹取音轨。片段有剪辑，时间轴不能直接当飞行钟。拆音时同样列作者、链接和修改。 |
| jackyuan08，[Starship IFT-3 Liftoff](https://commons.wikimedia.org/wiki/File:Starship_IFT-3_Liftoff.webm)，约 105 s，VP9 / Opus | 文件页标 CC BY 3.0 | 早期发射远景候选，先检查现场声、旁白、音乐和剪点，再决定是否截音。 |
| Sanderboah，[Rocket launch](https://freesound.org/people/Sanderboah/sounds/803852/)，约 63 s，立体声 WAV | 页面标 Creative Commons 0 | 合成设计声，适合临时试混。作者说明混用了其他素材，来源链待核，不标成 Starship 现场声。 |
| CocoaBeachProductions，[Space X – Falcon 9](https://freesound.org/people/CocoaBeachProductions/sounds/248111/)，约 120 s | CC BY 3.0 | 2014 年 Florida 现场，作者称麦克风放在车内。仅作远场质感备选，不能作为猛禽声的实证。 |

**SpaceX Flickr 结论**　[SpaceX 官网媒体和商标说明](https://www.spacex.com/trademark)把所链接的照片、视频用于非商业用途。上述两张 Flickr 的许可具体为 **CC BY-NC 2.0**，不能把整个账号、旧照片、官网视频、X、直播以及 NASASpaceflight 或 Everyday Astronaut 画面一律当成 CC0。下载时看对应文件的授权链接，尤其区分「公开可见 Public」和公共领域。商标、第三方音乐及出镜者权利另核，片头不做官方背书式排版。

### 6.2　模型候选，按许可核验情况排序

| 模型 | 许可核验 | 几何与使用判断 |
|---|---|---|
| Sketchfab · Ijsz23，[SpaceX Starship Superheavy V3](https://sketchfab.com/3d-models/spacex-starship-superheavy-v3-12c91924d743465aac22f29ad8ba2e45) | 模型页标 **CC Attribution**，有下载项。[采用方署名](https://starbase-simulator.com/credits)列为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，入库时保留下载页版本。 | **仅一级**，约 380 万三角面，作者称 3 个可动格舵、3/10/20 分组，明确未做实时优化。2025 年 7 月发布，早于 V3 首飞。可作高模候选，必须核对实飞承力点、尾罩和桁架。 |
| Sketchfab · Clarence365，[Ship 24 & Booster 7 V4](https://sketchfab.com/3d-models/spacex-starship-ship-24-booster-7-v4-97875d14b63e4b9ca9ed425ef4253306) | 页面标 **CC Attribution**，有下载项，具体版本以下载包为准。 | 约 88.38 万三角面。名称中 V4 是模型修订，原型是 S24 / B7。适合旧箭比较，不能直接扮演 F5 或 V3。 |
| Sketchfab · Clarence365，[SpaceX Starship Block 3](https://sketchfab.com/3d-models/spacex-starship-block-3-6f6c6f88a3eb4b4d822fdca66733fbb2) | [作者目录](https://sketchfab.com/clarence365)列可下载，[已使用该模型的项目](https://starbase-simulator.com/credits)和[第二份署名记录](https://github.com/haskaomni/blueprint)均列 CC BY 4.0。**原模型许可页未直接读取，待核。** | V3 Ship 候选。核翼轴、瓦片朝向、舱门能否独立运动，再确定是否采用。 |
| Sketchfab · omg3d，[Rocket SpaceX Starship Super Heavy and Tower](https://sketchfab.com/3d-models/rocket-spacex-starship-super-heavy-and-tower-30ab907b010f45b08f39438e9228728d) | 检索到含塔模型，但未确认 CC 或下载授权。**仅作观察，不纳入分发。** | 约 18.31 万三角面，早期构型。没有核到同时满足 Pad 2 实飞形态、清晰 CC 许可、可下载的高质量 Sketchfab 塔模。 |
| Thingiverse · MikeNotBrick，[5908857 原页](https://www.thingiverse.com/thing:5908857) / [索引及图](https://www.3dgo.app/models/thingiverse/5908857) | 索引列 **Creative Commons – Attribution**，原页许可版本待核。 | 1:144 可动旧塔、OLM、筷子和 QD 臂套件，2023 年。适合作分件参考，打印机构和实体厚度不能照搬。 |
| Thingiverse · herbys，[5403074 原页](https://www.thingiverse.com/thing:5403074) | [其他项目的核验表](https://dionismuzenitov.github.io/starship-catch-sim/docs/reference/launch-site-sourcing)列 CC BY 4.0，本次未核到原页，待核。 | 旧塔、滑架、滑轮、QD 和 OLM 的高细节 STL 候选。若许可未证实，按照片独立重建。 |

**入库清单**　保存作者、标题、原页、下载日期、许可版本及其链接、原始说明、改动记录，随网页保留可见署名入口。按 [Sketchfab 署名指引](https://sketchfab.com/developers/download-api/guidelines)给作者和模型来源留链接。贴图、HDR 环境、背景音乐分别查授权。NC 资产若改作商业用途须另核许可。

**可直接套用的署名例（仅在确实使用和裁切后）**　《[SpaceX Starship hot staging IFT-5](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_hot_staging_IFT-5.jpg)》，Steve Jurvetson，[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，原图经裁切。

**建议交付前核对**　远景先数舵和台柱，分离后看一级是否还带桁架，接触帧检查销下承面与轨面，降落后核对海域或塔号。最后关掉解说只听环境，检查远近声延迟、音爆与使用的分离环版本是否一致。
