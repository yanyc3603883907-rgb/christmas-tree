# 深度求索 · 第二轮真实感

本轮入口为 [前后与实拍对照](../../../shots/tree-deepseek/r2/compare.html)。截图全部位于 [r2](../../../shots/tree-deepseek/r2/)。网页中只有摄影参考需要外网，原图未入库。游戏无需网络、无需新依赖。

## 五组改动与调试

运行 `npm run dev`，访问 `/?tree=deepseek&act=twilight&time=1.3`。去掉 time 恢复动画，直接指定 `&depth=640` 可看过渡。`&lamp=0` 关灯，`&lights=9` 预置光点，调试台仍支持 `__debug.goto('skin')`、`__debug.frame(2)`、`__debug.resume()`、`__debug.step(3)`、`__debug.stats()`。正常游戏单击发声呐，双击切灯，横拖平移，按住下潜。

1. `submersible.js` 的局部坐标以米计，从采样篮到尾端约 9.76 m。沿横剖面放样白色分块浮力材料，橙顶下露出球舱，三个舷窗。双臂、油管、夹爪、网篮、取样筒、双滑橇、四个带罩螺旋桨、六灯横梁、摄像云台、吊环、天线和频闪。观察 `sub / bow / aft`。用漆面反射、局部污渍、磨损和环境高光区分材料。参照[奋斗者号](https://idsse.cas.cn/xwdt2015/mtbd2015/202503/t20250320_7561665.html)、[蛟龙号灯架](https://www.xinhuanet.com/photo/20240830/06462dd265394fe989d7691ddfa6c568/c.html)和 [Alvin 采样](https://www.inverse.com/article/53018-seafloor-volcanos-alvin-hov-dive-geologist)。
2. `vessels.js / ocean.js` 提高腹褶几何分辨率，调节肩背擦痕、藤壶簇、潮湿皮肤的粗糙度和法线，眼眶、鳍根和沟缝局部压暗。鲸写入深度，灯束按游动时间横扫。看 `twilight / skin / backlit / echo`。
3. `life.js` 用泳钟、苞片、摄食个体、细触丝和错相光点构成管水母。水母伞缘亮点与伞面同步搏动，伞内有放射管、生殖腺与褶带。栉板使用入射角、视角和时间调制反射色。另有鮟鱇的凹入口腔与两列齿、灯笼鱼的腹部发光器、吸血乌贼的耳鳍和八腕膜。看 `chain / jelly / prism / prismOff / angler / lantern / squid`。特写跟踪目标，有些特写会调灯轴。
4. `index.js / ocean.js` 的扩散细环由艇位发出。回波按片元到发射点的三维距离延迟，提取轮廓和世界高度等高线，约 2.9 秒衰尽。看 `sonar / echo / sounding / seabed`。地貌对照采用[北福德堆海底地形图](https://www1.kaiho.mlit.go.jp/kaiikiDB/kaiyo23-2.htm)。
5. 海面与浅水焦散沿用首轮。上方光柱在 100–810 m 渐隐，余蓝到 1000 m 衰尽。海雪按相机空间距离变化大小和模糊度，受同一灯束影响。后处理用深度纹理限制光锥内积分，低档 3 次、中高档 7 次。看 `sun / water / 640 / 880 / midnight / dark`。

## 截图与复验

- `01-sub.png / 02-whale.png / 03-life.png / 04-sonar.png / 05-sea.png` 为五组并排图。`03a` 至 `03e` 分别补充管水母、栉水母、鮟鱇、吸血乌贼、灯笼鱼。左右为首轮留存的 build5 与本轮同一深度、同一时刻，潜器特写更换了镜位。所有前后图保留原始曝光，细部另看对照页特写。
- 原图前缀 `old-` 是基准，`p1-` 至 `p3-` 为过程，`p4-` 为交付。另有 `pass1 / pass2 / pass3` 分别记录潜器、声呐与胶质伞。检查艇首、斜前、斜后、鲸头、逆光、鲸落、喷口俯视、坐底和反向机位。机械臂固定在收拢位，两侧夹爪与篮缘分开。鲸和艇错开纵深，鲸离场后再出现岩壁。鲸落平台收在潜器航道后方。坐底时消除艇身摇摆与侧倾，滑橇高度对齐整平的底面，清空落点碎石并补接触阴影。
- 使用 `npx.cmd vite build --outDir shots/tree-deepseek/r2/checked` 隔离构建。开发页拍摄示例为 `node tools/shot.mjs "/?tree=deepseek&act=skin&time=1.3" --wait 5500 --out shots/tree-deepseek/r2/skin.png`。批量复验在 PowerShell 里设置 BUILD 为 r2/checked、PREFIX 为 r2/p4-、TIER 为 mid、DPR 为 2，再运行 `node tools/blender/deepseek/suite.mjs sub twilight jelly sonar midnight portrait`。使用带 Pillow 的 Python 执行 `tools/blender/deepseek/pairs.py` 重新排版已有截图。
- 本机无头 Chrome 默认 GPU 启动失败。仅本地测试可通过 NODE_OPTIONS 预载 `./tools/blender/deepseek/software.mjs` 启用管道和单进程软件渲染，包含禁用浏览器沙箱的测试选项，只用于受控本地页面。勿用于日常浏览。公共入口 /favicon.ico 返回 404，导致截图工具报非零退出。未改公共入口。
- 全站构建最终通过，DeepSeek 分包 57.44 kB，gzip 26.60 kB。中档抽查 107 次绘制以内，最高约 45.9 万三角形。待机首帧用 high 档构建复拍，见 `cover-preview.png`，poster.jpg 为 1688 × 780，298397 字节。末轮开发页偶发导航超时，`seabed.png` 为第四轮开发页原图，`pass4.png` 和 `p4-seabed.png` 是拉宽镜头后的构建复拍。首轮到第三轮开发页由 tools/shot.mjs 直接拍摄，各阶段还用 suite.mjs 检查构建版本。
- 交互检查：一次无头浏览器 touch tap 未触发声呐。随后用同一浏览器任务内的合成 PointerEvent 验证，步进 0.1 秒半径 0.59，再过 5.6 秒半径超过 32，环与回波均结束。按住后悬停保持 8.48 m，关灯停留收到 4 个光点，双指开灯，4000 m 独白展开。连续步进到 10909 m，只收到一次 marine-snow。见 `expanded.png / finish.png`。测试输出没有写入用户浏览器。
- 低画质入场初测超时。等首帧渲染且封面淡出后，用 Chrome 自动触摸复测，入场进度 0 → 0.0116 → 1，54 次绘制、161428 个三角形，见 `low.png`。
- `shots/tree-deepseek/r2/build/` 是早期未完整的临时构建，清理审批请求失败后保留。`checked/` 是末轮测试构建，生成于更新封面之前，交付封面以 public/assets/deepseek/poster.jpg 为准。
- 检查局限：程序化模型的局部尺度按镜头压缩，艇、鲸和微小生物没有共享严格的米制比例。反射使用解析环境，胶质透射以透明混合近似，栉板为角度色带，声呐为可视化。低分辨率的触丝和金属网仍有亚像素闪烁风险。多角度抽查无法证明所有时刻和拖动路径零穿插。未做微信、Safari 或安卓真机验收。

---

# 首轮归档（下文的参数与检查结果对应首轮）

## 入口与玩法

在项目根目录运行 `npm run dev`，用 `/?tree=deepseek&preview=1` 看待机，轻触入水。`/?tree=deepseek` 从浅层开始。横屏构图以 844 × 390 为准。待机限频，进场用同一场景连续推镜。海面循环约 32 秒。

- 按住加速下潜，松手悬停。左右拖动平移，拖动期间不继续加速。避让右下角 72 px。
- 单击发出声呐，双击或双指轻点切灯。鲸会回应触碰，触碰水母会出现光波。栉板彩色衍射只在探照灯开启时出现。
- 接近生物时关灯并减速。高速靠近会使它们受惊约 1.9 秒，安静靠近约 1.56 秒开始跟随。光点拥有各自的颜色和树上落点。
- 200、1 000、4 000 和 10 909 m 的灰字可以点开或收起。正常游玩计时从入水即将结束时开始，后台暂停。直达调试镜头以估算秒数排版。
- 坐底后约 3 秒自动熄灯，可以手动重新打开。收到的光逐个游向管虫，8.8 秒后交出「一粒海雪」。即使零收集，喷口原有的生物也会依次亮起，保留结局。致敬日期和读数核对了[奋斗者号坐底记录](https://www.ccdi.gov.cn/toutiaon/202011/t20201120_98442.html)。

## 文件与调整

- `index.js` 负责生命周期、镜头、速度曲线、光源位置、纪念物和调试。`interface.js` 负责手势与四段独白。
- `geometry.js` 提供几何、合批和可复现随机数。`vessels.js` 沿站位曲线构造座头鲸，独立塑造胸鳍、尾叶、下颌、眼眶、藤壶和疤痕。深潜器有球形压力舱、橙白外壳、推进器、双臂、滑橇、舷窗与灯。
- `ocean.js` 中的 sun 采用逐通道指数系数 0.26、0.013、0.0052，600 至 1 000 m 再压低余光。surface 与 wet 分别控制波面高度、入水适应。波面采样场景颜色近似折射，配合菲涅尔、全反射、Snell 窗、动态月光和多尺度波纹。海水散射、焦散、鲸体弯曲、色斑、腹褶、湿润高光、半透明伞体与矿物共用着色管线。
- `particles.js` 有 820 / 2 100 / 3 300 粒 GPU 海雪、3 / 7 / 7 步锥内散射积分、喷气水雾、黑烟和批绘光晕。low 关闭颗粒后期、暗角和亮部扩散。
- `life.js` 包含水母、栉水母、管水母、灯笼鱼、鮟鱇、吸血乌贼和虾。用实例绘制发光器，合并触手几何。遭遇位置由 depths、xs、altitudes 指定，较深区域按压缩深度重复分布。`trench.js` 生成岩壁、鲸落、矿物、管虫及灯位。
- `audio.js` 接入 ctx.audio。风浪噪声、低通、推进器、声呐、晶体音、鲸歌的基频滑音与泛音、低通反馈延迟全部实时合成。首次手势前由外壳控制静音。

## 调试与截图

在直达链接后附加 `&depth=5250` 或 `&act=fall`。可选 `&lamp=0`、`&lights=9`、`&time=1.3`，time 会定格。控制台可用 `__debug.goto('dark')`、`__debug.frame(1.3)`、`__debug.resume()`、`__debug.step(3)`、`__debug.toggle()`、`__debug.tap(x,y)` 和 `__debug.stats()`。step 按 30 Hz 推进游玩逻辑。tree 是静态结局调试场景，不写纪念物，测试通关用 landing 或直接下潜。

截图位于 [shots/tree-deepseek](../../../shots/tree-deepseek/)。[摄影对照页](../../../shots/tree-deepseek/compare.html)并排展示 high 档特写和原站摄影，末尾有同一时刻开关灯对照。外站照片未保存到工程，断网或原站阻止外链时可点署名查看来源。游戏不发起这些请求。

| 画面 | PNG 文件名，省略扩展名 |
| --- | --- |
| 待机、穿越波面、浅层、暮光 | preview、entry、sun、twilight |
| 海水、鲸、水母、喷口 | water、whale、jelly、vent 及各自的 high- 版 |
| 开关灯、光串、声呐、衍射、发光云 | midnight、dark、trail、sonar、comb、cloud |
| 独白、展开、鲸落 | thought、expanded、fall |
| 坐底、点灯、从零连续下潜到结局 | landing、tree、finish |
| 舱体正前偏左、喷口反向、竖屏、低画质入水后机位 | sub、reverse、portrait、low |

preview 用 `/?tree=deepseek&preview=1&time=0`，截图时仅隐藏外壳标题及滚轮，转成 1688 × 780 JPEG，218 516 字节。其余场景名通常与 act 相同。trail 和 tree 为调试预置光点。portrait 隐藏了外壳方向遮罩，以检查树自身布局。

## 验证记录

- 五轮 Vite 构建通过，隔离输出到本任务截图目录。最后一轮 DeepSeek 分包 43 101 字节，运行时几何与噪声纹理本地生成。整个工程另有较大分包警告。
- 每轮用 tools/shot.mjs 截图，并在构建版本中用 Puppeteer 补拍。检查了鲸侧前方、深潜器正前偏左、喷口右前与左后斜视、鲸落侧视、仰拍水面。修正了海天竖纹、截断光束、实例堆叠、喷雾过曝、关灯后残留的粒子锥和海底机位避让。未逐帧做碰撞证明。
- 默认横屏 mid 抽查中，鲸落 60 次绘制，坐底画面约 43 万三角形。低档从实况点击进入，entry 从 0 到 1。高档四个特写均成功。仅在本机无头 Chrome 软件 WebGL 上检查，定格帧的刷新率不能表示游戏帧率。微信、Safari、安卓真机性能、音色与小扬声器听感待实测。
- 手势回归用触摸和合成 PointerEvent，结合定步推进。按住到 8.48 m 后松手，深度保持。快速横拖后关灯，2.6 秒时零收集，5.2 秒时四个光点。双指重新开灯、声呐、4 000 m 展开文字、连续下潜到 10 909 m 与单次 marine-snow 事件已核对。
- 程序化模型、深度与时间压缩、近似散射和局部光照为游戏取舍。海雪、鲸、鲸落和热液群落按叙事安排，不能视为对某一海沟真实物种、光谱或地质分布的重建。低分辨率下细触手和远浪有锯齿，个别角度的鳍根、管虫和矿物交界仍可能略显生硬。
- 本机 Chrome 默认 GPU 子进程启动失败。截图时临时使用同一系统沙箱内的软件渲染和管道连接。外壳自动请求的 /favicon.ico 返回 404，导致截图工具报告非零退出。未改动公共入口，最终验图未见树模块 JS 或 GLSL 错误。

清理构建输出的审批请求失败，shots/tree-deepseek/build 与 build2 至 build5 暂留约 91 MiB 中间产物，不参与游戏加载。v1-、v2-、v3- 开头的图片供查看迭代过程，交付画面以无版本前缀和 high- 文件为准。

在正常的本地 Chrome 环境可运行以下命令。脚本使用项目已有的 Vite 和 puppeteer-core，不依赖 Blender。批量检查脚本默认从本任务的 build5 读取刚生成的构建。

```powershell
npx vite build --outDir shots/tree-deepseek/build5
node tools/shot.mjs "/?tree=deepseek&preview=1&time=0" --out shots/tree-deepseek/preview.png --eval "document.getElementById('shell').style.visibility='hidden'"
node tools/blender/deepseek/suite.mjs sun twilight midnight dark jelly fall landing tree portrait
node tools/blender/deepseek/enter-test.mjs
node tools/blender/deepseek/input-test.mjs
```
