# 豆包客厅 · 平安夜的五件小事

## 第三轮 · 手机操作与可玩性

默认 `/?tree=doubao`，待机衔接沿用 `&preview=1`。入口只在进入游戏后绑定操作。完整动作表、预计时长与输入回放见 [PLAYTEST.md](./PLAYTEST.md)。下面的旧笔记保留前两轮的制作和调试记录。

### 实现

- controls.js 按指针 ID 分配左右手。左手死区 5 px，推至 45 px 达到 1.6 m/s，环与点白色 30%。实际位移驱动步频。方向按当前相机的水平投影计算，沿用 A* 的净空判断分轴滑动。右侧两指、左侧两指或约 110 ms 内同时落下的两个静止手指可捏合。已有移动中的左拇指时右手独立环绕。右下按外壳预留边长随视口重新计算。取消指针、失焦、暂停和旋转屏幕均清理输入。
- character.js 在正式动作采样后调整肩、肘与腕，以两腕下方的掌心为持物参考。carry.js 管理拾取、移动、选面、近旁避让、落位和树上挂点。手持期间停用原刚体。礼物叠放时压平下层蝴蝶结。右侧快速划过 53 px，时长小于 265 ms 且平均速度超过 0.63 px/ms 时按镜头方向给 Rapier 刚体施加冲量。手动放下时清速度、休眠，受撞后可再唤醒。
- eve.js 和 paper.js 负责五条便签、纸面和雪景拼图、猫喝水、蒸汽、挂袜及六人名牌。厨房的搪瓷杯独立于茶几上那杯可可。五件都完成时亮灯、飘字，约 3.85 秒后可在树前取围巾。保留旧剧情路线。便签和年度物件计数在本次挂载内有效，纪念物交给外壳存储。首次提示使用本地键 `trees2026.doubao.hands.v1`，浏览器拒绝存储时仅本次进入有效。

### 调试

可从 `?tree=doubao&item=note&act=inspect&time=1` 看便签，换成 `item=under&act=inspect&time=.8` 看蓝色拼片，`item=pot&act=heat&time=5.4` 看加热，`item=pillow&act=pickup&time=.8` 看持物。原有 spawn、cam、tier 复拍方法见下文。场景画质由外壳指定，复拍脚本会把 tier 写入临时浏览器设置。

调试对象 `const d=window.__debug.doubao`。d.status() 新增 held、busy、done、placed、sky、hot、rest、found、heading 和 zoom。d.location(id) 返回世界坐标，d.project(x,y,z) 返回屏幕坐标与裁剪深度，d.inspectHit(x,y) 可核对点选对象、命中位置、叠放支撑物、挂点、自身和放置面高度。d.freeze() 后 d.advance(秒) 按 60 Hz 推进，d.settle() 等待寻路和放置收尾，d.follow() 取消检查机位。测试用的新 ID 有 note、jug、bowl、under、sky、mug、mallow、tag0 到 tag5、sock 和 hook。

### 复拍

在项目根目录执行。输出目录需为本任务专用的新编号，脚本只读取本地对应构建。r3.mjs 使用已有 local.mjs 中的无头 Chrome 软件渲染配置，仅用于本机可信构建。

```powershell
npx.cmd vite build --outDir shots/tree-doubao/.build308
node --import ./tools/blender/doubao/r3.mjs tools/shot.mjs "/shots/tree-doubao/.build308/index.html?tree=doubao&tier=mid" --out shots/tree-doubao/r3-all.png --wait 1550
node --import ./tools/blender/doubao/r3.mjs tools/shot.mjs "/shots/tree-doubao/.build308/index.html?tree=doubao&tier=mid" --out shots/tree-doubao/r3-polish.png --wait 1550
node --import ./tools/blender/doubao/r3.mjs tools/shot.mjs "/shots/tree-doubao/.build308/index.html?tree=doubao&tier=mid" --out shots/tree-doubao/r3-table.png --wait 1550
node --import ./tools/blender/doubao/r3.mjs tools/shot.mjs "/shots/tree-doubao/.build308/index.html?tree=doubao&tier=low" --size 390x844 --eval "document.querySelector('.og-skip').click()" --out shots/tree-doubao/r3-upright.png --wait 1400
node tools/blender/doubao/input-check.mjs hands original
node tools/blender/doubao/input-check.mjs physics final
```

输出文件名选择回放内容。all 依次跑 physics 和 final，polish 跑 hands 和 physics，table 单独复查厨房、计数和礼物。各轮会更新同名 PNG。input-check.mjs 需 Node 24，替代 DOM 和渲染、材质、布景及声音，保留正式模型动画、相机、点选、导航、刚体与玩法逻辑。它检查动作结果，不可用来判断视觉效果。

### 截图与复查

[离线连拍](../../../shots/tree-doubao/playtest.html) 与原图保存在 `shots/tree-doubao/`。下列名称统一加上 `r3-` 和 `.png`。

| 组别 | 文件 | 观察 |
| --- | --- | --- |
| 双手 | stick、orbit | 左拇指仍按在原处，右手把视野从树转到沙发。 |
| 抱起与摆放 | hold-walk、sofa、flick、bounce、stack、hung | 拿走靠垫后座面不再留下第二块阴影。放下后手臂自然垂下。投掷两帧分别取离手后约 0.24 秒和 0.91 秒。 |
| 冰箱与猫 | note、water-jug、cat、crossed | 对照纸面第一条，检查猫低头的位置。 |
| 沙发与厨房 | under、puzzle、heat、pour、cocoa | 找到拼片并合上缺口。复拍时将杯子与糖袋移出灶板边缘，热气从锅移到杯口。 |
| 年度物件与礼物 | count、gifts-1、gifts-0 | 右上角首次计数。礼物改用高俯角复拍，避免人物挡住中间两张名字牌。 |
| 结尾 | socks、rest、done、scarf、end | 挂袜、亮灯、五条全部划掉、取围巾和戴上后的近景。 |
| 进场 | hands、carry、final、all、polish、table | 各次回放的起始画面，按阶段保留。 |
| 竖屏 | portrait、upright | 390×844 外壳转屏提示和选择「竖着看也行」后的客厅。 |

六张穿模检查的机位参数为弧度，依次是水平角和俯角。

| 文件 | 角度 | 复查位置 |
| --- | --- | --- |
| contact-1 | 0.32 / 0.30 | 掌心托在靠垫正面，手掌挡住部分纽扣。 |
| contact-2 | −0.76 / 0.49 | 从另一侧看手腕、袖口与靠垫后沿。 |
| contact-3 | 0.42 / 0.29 | 靠垫立在座面，底部有接触阴影。 |
| contact-4 | 0.82 / 0.21 | Ana 的小盒落在 Jo 的大盒上，下层蝴蝶结收起。 |
| contact-5 | −0.85 / 0.31 | 红玻璃球的金色挂线接到松枝，球面露在外侧。 |
| contact-6 | 1.80 / 0.57 | 绿袜子平放在扶手上，袜尖略探出边缘。 |

### 适用范围

本机 Windows、无头 Chrome、SwiftShader，手机横屏主体 844×390。中档开场记录 211 次绘制、317734 个三角形、79 张纹理。Vite 对含物理库的大分块仍有警告。没有实测 iOS、安卓、微信内核、手机帧率或扬声器。截图只覆盖指定姿态。拾取和落位用短弧插值，大件按手距缩放。布料、手指、装饰带和斜放物体使用简化碰撞范围，极端叠放、高速撞击和中途转身不能保证逐三角无相交。水、蒸汽和猫的动作是程序动画。模拟点击采用调试相机选角，无法估计玩家在手机上找每个物品的真实耗时。

---

# 前两轮 · 雪夜窗前

## 待机和进场

打开 `/?tree=doubao&preview=1`，等外壳的封面淡出后轻触。直接打开 `/?tree=doubao` 保留原来的出生点和交互。待机不注册游戏输入、不推进刚体、不累计阅读等通关条件。声音经外壳解锁后从 ctx.audio 输出，直接打开开发链接时，浏览器可能要求先有一次手势。

- window.js 搭建临时第四面墙。木挂板、窗框、积雪和雪片在室外空间内，玻璃以窗格边缘距离、噪声和视向模拟凝结、菲涅尔及雪光。冷色前景与原客厅共用相机和深度。为了让沙发、壁炉和树在一个窗口里可见，机位选在电视墙外，暂时裁掉该侧的烘焙墙裙和电视柜。镜头越过后恢复原几何并释放外景。游戏内回头看仍是电视墙。
- idle.js 用正式角色的 read_sit、sit_sofa、walk、warm_hands 循环。窗前读物是独立的摊开书模型，放回沙发后保留，不占用书架物品。进场若正在读书会先收书、起身，若正在走动或烤火则在原处停下转向。3 秒内连续插值眼点、注视点和视场角，最后一帧交还原第三人称相机与输入。
- sound.js 用低频阵风和雪声铺底，玻璃外对炉火、八音盒分别低通，穿窗时逐步打开滤波并收掉阵风。树灯独立变亮、变暗。中高档静止机位按 30 Hz 刷新场景，其余帧重用颜色与深度绘制最后一遍，供外壳随时取快照。低档直接渲染。松针按密度排列，待机只画约 49%，推进时补齐。

## 复拍与排查

给 preview 链接增加 `&idle=0` 冻结第一帧，换成 10、15、18、26、33 可检查沙发、走动、炉边、返程和下一轮。控制台 `const d=window.__debug.doubao`，用 `d.preview()` 看阶段、眼点和视场角，`d.status()` 看开销和进度。冻结后用 `d.advance(秒)` 步进或 `d.freeze(false)` 继续。触摸会由外壳接管，单独调用 `d.enter()` 仅驱动场景，外壳文字仍在。

截图在 `shots/tree-doubao/`。window-1 是第一轮，窗棂挡脸、墙裙遮住炉底。window-2、window-2-sit、window-2-fire 为调整后的阅读、休息和烤火。window-2-pass 与 window-2-land 从炉边进场，检查手与炉口、脚与地面。window-3-clean、window-3-near、window-3-threshold、window-3-inside 和 window-3-walk 从沙发进场，检查侧面持书、起身时膝盖与茶几、进场正面与沙发、落点及再次触摸。window-3-portrait 暴露了窄屏窗棂遮挡，之后改为保持横屏眼点。

### 定稿、验证与限制

高档横屏 844×390、DPR 2。window-final.png 含外壳，window-final-clean.png 是冻结在第 0 秒并隐藏外壳的原图，PIL 以 RGB、JPEG 质量 86、4:4:4 编码为 1688×780、267036 字节的 poster.jpg。两者机位相同，眼点 (0.43, 1.46, 6.65)，垂直视场角 39.395°。window-final-portrait 是 390×844，window-final-wide 是旋回横屏。window-final-near、threshold、inside、walk 分别记录约 0.92 秒、1.83 秒、3 秒和交还控制后点中茶几拼写卡。进场落地时四项剧情进度仍为 false。

复拍命令在项目根目录执行。将构建输出指向独立的临时目录，避免覆盖其他场景产物。window-check.mjs 基于仓库已有的本地启动配置，仅用于受信任的本机测试。末尾还会生成 window-sound.wav，以离线音频上下文渲染九秒合成声作试听，前半段为室外，约第 5 秒切换。试听能听见风声退去和炉火变清晰，室外旋律较轻，未测手机扬声器。

```powershell
npx.cmd vite build --outDir shots/tree-doubao/.build33
$env:WINDOW_CHECK='final'
node --import ./shots/tree-doubao/window-check.mjs tools/shot.mjs "/shots/tree-doubao/.build33/index.html?tree=doubao&preview=1&tier=high&idle=0" --out shots/tree-doubao/window-final.png --wait 2300
```

中档第三轮待机 206 次绘制、302016 个三角形。高档定稿待机 206 次、288216 个三角形。两次测试间共用角色资产有更新。另用模拟骨架接口对行走网格和状态机检查 74 个进场时刻，含第 132 秒，均在 3 秒内回到站姿。模拟不覆盖蒙皮碰撞。放书轨迹由掌心插值到坐垫，未做逐指抓握。玻璃反射为程序近似，未做街景镜像。测试为 Windows 无头 Chrome 软件渲染，未验证微信、iOS 和安卓真机性能。Vite 仍会提示大分块。

低档补拍 window-low.png 为 896×504 横屏、第 18 秒炉边，201 次绘制、257008 个三角形。低档的玻璃与树针保留，窗框和灯罩边缘可见锯齿。

## 现有玩法与制作记录

## 入口与交互

打开 `/?tree=doubao`。点地面行走，点物件靠近并选择动词，拖动环绕，双指或滚轮调远近。点书架上的书，豆包会带书去沙发。读书时左右滑动翻页，点一下合书。吃过东西、打开过书页、实际洒出过饮料后，靠近树会自动走到取围巾的位置，完成后交出 `red-scarf`。

- `/?tree=doubao&lab=character&view=full&anim=walk&time=.36` 转交正式角色实验台。
- `spawn=sofa|tree|kitchen`、`cam=wide|follow`、`debug=physics` 可以组合。
- `item=cocoa&act=drink&time=1.26` 选择物件、触发动作、定格。去掉 time 连续播放。另可用 cookie/eat、sofa/sit、fire/warm、book1/read、tree/scarf、postcard/inspect。time 从选动词开始计，读书包括去沙发的步行。
- `const d=window.__debug.doubao`。d.select(id) 走近，d.act(id,verb) 直接表演，d.walk(x,z)、d.teleport('tree')、d.turn(1)、d.close()、d.spill('milk')、d.status()、d.audit()。d.freeze() 后 d.advance(秒) 分步推进。d.angle(弧度方位,俯角,距离,[相对根节点的 x,y,z],垂直视场角) 用于检查，teleport 清除检查镜头。

## 实现

- 通过 createDoubao 加载正式资产。保留模型、骨架、材质和弹簧，行走基准按 1.04 m/s 驱动。腕下 63 mm 设掌心参考点。杯、食物、书和拾取物从掌心解算世界位置。首段只显示树上的围巾，take_scarf 开始时切换成正式模型的 Scarf 和 Fringe。坐姿根据裤料下缘和座面高度补偿 259 mm。旧冬装 GLB 未再加载。
- 10.8 cm 的 A* 网格留 33.3 cm 净空，避让树下礼物、猫窝和柜门开启范围，连通性过滤后简化路径。audit 从当前位置逐目标检查平面路线和最近可走格。路径通过不代表物体表面逐三角形无交叠。
- Blender Cycles 漫反射直接光和间接光从 8 提至 64 样本，3 次反弹，双边降噪，平方根编码。hearth.jpg 为 2048，低档 hearth-small.jpg 为 1024。通过第二套 UV 区分木板、木饰面、砖和台面。运行时按木板方向、接缝和磨损区调整颜色、微法线及粗糙度。台灯与餐桌暖光按 2700 K 调色，雪窗为冷侧光，火光随时间变化。
- 地毯有厚度、短流苏、纤维法线与 sheen，沙发织物和纸面用周期高度场生成切线法线。杯身用清漆层，球饰用镀银底、玻璃外层和室内 PMREM。树针按内外层改变密度和色调。书脊区分纸与布。合批接触阴影跟随刚体，书、桌腿、灯座、杯盘、枕头和角色另有接触点。

## 年度物件

按 docs/2026-culture.md 选定的 15 件同时出场，原始索引只用于代码和自测。图案与文案为本地绘制及改写。

| 位置 | 调试 ID 与素材 |
| --- | --- |
| 树旁、地毯、茶几脚 | ponies C01、postcard C02、receipt B09 |
| 茶几 | phone A03、spelling E07 |
| 餐桌两侧 | soup C03、forecast C07 |
| 冰箱门、窗台 | recipe M07、snow B02 |
| 书架上层 | tower S12、album E01、epic F06、sleeve A01 |
| 电视柜 | caps B14、laundry A13 |

## 复测

在仓库根目录用 PowerShell 运行。构建输出定向到截图目录，避免其他场景同时构建时覆盖产物。local.mjs 只用于本机可信的客厅构建。

```powershell
& 'D:/blender-4.5.9-windows-x64/blender.exe' -b --factory-startup -t 6 --python-exit-code 1 -P tools/blender/doubao/build.py
node tools/blender/doubao/measure.mjs
node tools/blender/doubao/contact.mjs
npx.cmd vite build --outDir shots/tree-doubao/.build25
$env:DOUBAO_TEST='final'
node --import ./tools/blender/doubao/local.mjs tools/shot.mjs "/shots/tree-doubao/.build25/index.html?tree=doubao" --out shots/tree-doubao/r2-final.png --wait 5800
```

画质与实验台单独复测时，把上面的 DOUBAO_TEST 改为 tiers，改用以下命令。

```powershell
$env:DOUBAO_TEST='tiers'
node --import ./tools/blender/doubao/local.mjs tools/shot.mjs "/shots/tree-doubao/.build25/index.html?tree=doubao&lab=character&anim=walk&time=.36" --out shots/tree-doubao/r2-lab.png --wait 4500
```

## 截图与检查

本机记录到的全景首帧如下，三档均在无头 Chrome 成功加载，统计包含后处理绘制。实验台见 r2-lab.png。

| 档位与截图 | 视口 | 绘制次数 | 三角形 | 纹理数 |
| --- | --- | ---: | ---: | ---: |
| low · r2-low.png | 844×390 | 220 | 241528 | 68 |
| mid · r2-final.png | 844×390 | 222 | 306800 | 71 |
| high · r2-high.png | 1280×720 | 212 | 302710 | 70 |

第 4 轮跑完动作、通关、低高档及实验台。第 5 轮调整电视、键帽、便签、窗台雪景和纸筒的摆位及近景，重新检查中档全景与四个物件，近景中心拾取均命中。补拍图也保留在 stage5-caps、stage5-laundry、stage5-snow、stage5-tower。中档从出生点到 144 个目标的 audit 结果中，blocked 和 unreachable 均为空。切换目标时，近处的物件会遮挡远处的点击框，例如开场从左侧点书架最下面第一本书会先点到灯，可以先走近。

截图目录 `shots/tree-doubao/`。pass6.png 是第一轮。r2-1、r2-2、r2-3 是第二轮的过程图，stage1 至 stage3 前缀为对应阶段的动作与检查。最终以 r2-final.png 和 final- 前缀为准。全景、行走、喝可可、吃曲奇、读书、翻页、坐沙发、烤火、取围巾、戴好和竖屏分别见 r2-final、final-walk、final-drink、final-eat、final-read、final-pages、final-sit、final-warm、final-scarf、final-worn、final-portrait。

| 专项图 | 方位角、俯角，单位为弧度 | 检查部位 |
| --- | --- | --- |
| final-01-cup | −2.46 / 0.16 | 持杯一侧掌心与杯壁 |
| final-02-rim | −0.22 / 0.38 | 另一侧杯沿、嘴唇和杯柄 |
| final-03-cookie | −2.64 / 0.02 | 曲奇与手、下巴 |
| final-04-book | 2.66 / 0.59 | 双手与摊开的书 |
| final-05-seat | 0.28 / 0.082 | 臀部、膝窝和坐垫前沿 |
| final-06-hearth | 1.73 / 0.37 | 前臂与壁炉、袜子 |
| final-07-wrap | −2.57 / 0.058 | 围巾、手臂与颈部 |

年度图按 final- 加物件 ID 命名，《奥德赛》为 final-ticket。final-spill 是牛奶翻倒后的厨房。

## 边界

- contact.mjs 按 60 Hz 取样，检查 0.55–2.03 秒的持物段，曲奇到第二口为止。以蒙皮顶点到简化杯身、饼干圆柱和左右书页的距离估算，掌心最小间距依次约 0.72、0.55、0.39 mm。未覆盖杯柄、装饰碎屑、任意动画交叉淡化和全局逐三角碰撞。围巾沿用正式角色的骨链，交接使用两个网格的可见性切换。手持物按掌宽缩放，拿起、放回和折书采用近似过渡。
- 烘焙去噪用贴图空间的双边滤波，灯罩旁仍可能有细小明暗起伏。反射来自单个室内探针，移动物件不会更新探针。玻璃球模拟镀银玻璃，未做透射光线追踪。实物照片检索能取得部分图源信息，但原图读取失败，联网审批请求也未成功，无法宣称已逐种对照实拍完成标定。
- 本机 Windows 无头 Chrome 使用 SwiftShader 和模拟视口。冻结时间后驱动动作，脚本中的 fps 不能代表实机帧率。未做微信、iOS、安卓真机或扬声器试听验收。Vite 仍提示含 Rapier 的分块超过 2000 kB。
