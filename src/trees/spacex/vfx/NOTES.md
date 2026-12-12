# 星舰特效 · spacex-vfx-r3

## 离台镜头

保留所有工厂、挂点、生命周期、深度纹理和调参接口。烟云仍挂在台面原点，羽流挂在喷口平面，沿局部 −Y 喷出。两者共用点火起算的秒数。没有新增下载资源或渲染通道。

- **烟云**　第一波沿地面快速扩张，随卷入空气减速，X 方向两翼抬升。低层扬尘跑在外侧，中央循环补汽。烟片底端弯向台面，按卷曲前的高度淡出。低档只加宽覆盖范围，省去扰动采样。返场复用同一模块，单独将半径系数调至 0.15。
- **光照**　按到羽流轴线亮段的距离、烟片朝向、图集透光率和光学厚度估算橙黄散射。近似 2000 K 的观感，未做光谱标定。背光区由天光主导。近轴处减弱后方烟片遮挡，保留前景烟对光柱的遮挡。火光在 6.4–12 秒间衰减，停火可直接设 `power=0`。
- **羽流**　保留 33 个独立实例和 1 个合束实例。近地满推力时先收窄喷口火焰，4.8–10 米渐入更宽的公共白芯和黄橙外焰。保留线性 HDR 给导演层 bloom。高空扇形、上面级和返场少发动机分支不做该增强。
- **成本**　地面烟雾一批次，low / mid / high 上限分别为 79 / 146 / 224 片，每片 48 三角形。中档最多 7008 三角形。羽流一批次，原有一盏点光。烟片重叠时的填充开销仍需真机测量。

中档估算包围范围如下。取实例不透明度至少 0.3，以烟片宽高的 38% 作为半径。该指标用于比较可见尺度，不代表真实三维体积或飞行遥测。

| 局部时间 | R2 横跨 | R3 横跨 | R3 峰高 |
|---|---:|---:|---:|
| 2 s | 93 m | 272 m | 47 m |
| 4 s | 142 m | 426 m | 62 m |
| 7 s | 198 m | 584 m | 87 m |

## 调试和截图

入口 `/?tree=spacex&lab=vfx&fx=liftoff&view=reference&lighting=night&t=7&quality=mid`。去掉 `t` 连播。实验台的 `lighting=night|dawn|day` 同时改变天幕、主灯、补光、远雾和烟雾 `ambient`（0.55 / 1.08 / 2.25）。正式场景可直接传原参数 `ambient`。烟雾还支持 `radius`、`wind`、`opacity`、`water`、`duration` 和 `power`。羽流的 `brightness` 控制自发光，`light` 控制点光。控制台示例 `window.__debug.vfx.set('power',0.7)`，再执行 `window.__debug.vfx.seek(7)`。

对照图在 `shots/spacex-vfx/`，左侧原格来自 `docs/brand/_frames/spacex/BV1dY2BYoEZe/sheet_00.jpg`，右侧为 844 × 390 实验台完整画幅。三张左图均为清晨实拍。右侧分别检验三套照明，按升空阶段配对，两个时钟不等同。

| 对照图 | 播放器 | 实验台 | 检查点 |
|---|---|---|---|
| compare-r3-day.png | 00:39 | day 4 s | 火光穿透、白色外缘 |
| compare-r3-dawn.png | 00:42 | dawn 5.5 s | 两翼隆起、冷暖转换 |
| compare-r3-night.png | 00:45 | night 7 s | 白芯入云、横向覆盖 |

原图和过程图在 `shots/spacex-vfx/r3/`。文件名均为 PNG。

- `r3-day`、`r3-dawn`、`r3-night` 为对照底图，`r3-dawn7` 补查同机位 7 秒晨光。`r3-wide` 为 896 × 504 高档夜景。第四轮单张夜景创建浏览器标签超时，844 × 390 夜景用批量脚本复拍，16:9 用 shot.mjs 复拍成功。
- `r3-ignition` 为台下仰拍 0.24 秒，`r3-nozzle` 为喷口斜侧特写 7 秒，`r3-medium` 为低机位 5 秒，`r3-side` 为侧向俯拍 7 秒。检查喷口衔接、塔架遮挡、烟底与地面相交。附加实验台参数为 `view=nozzle` 和 `view=side`。
- `r3-low`、`r3-low-day` 检查无后处理和无深度贴图的降级。`r3-portrait`、`r3-portrait-day` 检查 390 × 844 高档。另有 `r3-return` 返场 249 秒、`r3-highalt` 高空 88 秒。
- `pass1*` 验证扩张后发现中心偏白且台脚留空。`pass2*` 补充低层蒸汽，分开昼夜环境光，发现近景过平。`pass3*` 增加卷流明暗、修正遮挡，低档露出水平切口，特写焰根过曝。第四次调整弯折烟片底端，压低合束前的叠加亮度。

### 复现

每轮运行 `npx.cmd vite build` 和 `node tools/shot.mjs`。默认 Chrome 调试连接被拒，截图沿用本目录上一轮的 Edge 单进程 SwiftShader 离线挂载。以下环境变量仅在当前 PowerShell 会话生效。对照图脚本使用带 Pillow 的 Python。

```powershell
npx.cmd vite build
node tools/blender/vfx/check.mjs
$env:VFX_ISOLATE='1'
$env:VFX_QUALITY='mid'
node tools/blender/vfx/review.mjs --r3 r3-day/liftoff/4/day/reference r3-dawn/liftoff/5.5/dawn/reference r3-night/liftoff/7/night/reference
python tools/blender/vfx/compare.py r3
$env:NODE_OPTIONS='--import=./tools/blender/vfx/offline.mjs'
node tools/shot.mjs "/?tree=spacex&lab=vfx&fx=liftoff&t=7&quality=mid&view=reference" --out shots/spacex-vfx/r3/r3-night.png --wait 1600
```

### 已知边界

三档脚本检查粒子范围、火光关闭、确定性回跳、启停及释放。截图用实验台简模，未验收正式导演镜头和微信、iOS、安卓真机性能。烟雾使用分层烟片，近景较软，低档的储罐轮廓和烟团间隙更明显。合束位置是着色器的视觉过渡，近景受投影叠加和曝光影响，不能逐个辨认全部喷流。白芯、云亮度和光晕会随正式场景曝光与 bloom 改变。

---

# 星舰特效 · spacex-vfx-r2（历史记录）

## 运行与参数

`/?tree=spacex&lab=vfx&fx=liftoff&t=5&quality=high`。默认机位用于检查效果，横屏另有 `&view=reference` 用于对照实拍。原有挂点和模块接口不变。控制台可执行 `window.__debug.vfx.effects[0].set('light',.65)` 再 `window.__debug.vfx.seek(.22)`。时间按各效果的局部秒数计算。

- **起飞**　按有效推力在 13 至 26 台之间连续混入合束。33 台全开时几何包络长约 163 m，前几米合流。白芯外的压缩波按沿轴距离变宽，亮度和波节均为视觉近似。近地增强随高度淡出，高空仍用原扇形扩张。
- **点火**　新增 `flash` 默认 1，控制近地起焰白光和点光增量，0.24 至 0.86 秒消退。`brightness` 乘自发光，`light` 乘 `api.light` 的点光强度。导演层若另有灯可设 `light:0`。点光在喷口下方 4.5 m，范围 160 m。预览泛光对高亮做软压缩，保留原始 HDR。
- **地面烟云**　单批次实例和原有 WebP。按片元到羽流低段的距离衰减，结合烟团朝向和图集侧光透射，分出向火面与背光面。X 轴两翼蒸汽抬升，扬尘留在底层。灯光随 `power` 变化，环境光用 `ambient`。地面受光独立编译，放气和分离雾不走该分支。返场三机的地面反照单独减弱。
- **再入**　用一次实例绘制完成迎风面的薄余热边和外侧粉色气鞘，以视角近似可见厚度。尾迹用视线到船轴的距离抑制前景流带覆盖瓦面。襟翼前缘保留短促橙白光，紫色湍流顺气流拉长。`heat` 控制气鞘与尾迹，`metal` 控制余热，均建议 0–1。
- **热分离和溅落**　保留格栅短喷，分开后让残雾更早变薄。增大溅落水汽的横向范围，在水线以上 0.12 m 加一层向外扩散的浮沫，多一次绘制。没有新增下载资源。

## 实拍与截图清单

逐张查看了 4 组共 57 张 4×4 联系表。第五飞剪辑 BV1dY2BYoEZe 共 14 张，完整版 BV11Z26YEExk 共 32 张。第十三飞 BV1VL3u65EBh 共 6 张。第十五飞 BV15tWr6BEZg 共 5 张，其中 00:08、00:16、00:32 辅助检查侧向烟团、俯拍火光和白芯长度。黄色时间码是播放器时间。实拍帧只出现在审片材料中。

在 `shots/spacex-vfx/` 查看 `compare-<名称>-before.png` 和 `compare-<名称>-after.png`。左为实拍原格，右为实验台。PIL 等比裁中到 16:9，右侧前后锁定同一机位、时间及画质。拍摄位置和焦距按画面近似，简化场地、夜景和模型与实拍有差异。

| 名称 | 原片与时间 | fx / t（秒） | 观察点 |
|---|---|---|---|
| liftoff | 第五飞剪辑 00:45 | liftoff / 7 | 白芯入云，另查 00:48、00:54 |
| cloud | 第五飞剪辑 00:39 | liftoff / 4 | 俯视中心黄白、两翼逐渐转灰 |
| hotstaging | 第五飞剪辑 03:18 | hotstaging / 1.55 | 左分屏，短闪后从上面级望向一级 |
| reentry | 第五飞完整版 80:00 | reentry / 5 | 机载看向襟翼，暗面与发亮气层，另查 79:12–82:24 |
| splashdown | 第十三飞 02:10 | splashdown / 1.04 | 斜俯拍水汽和浮沫，另查 02:12–02:18 |

完整版在工作中途加入。最初的第十三飞末段只有余热，已改选第五飞高热阶段。为保证新机位可比，再入修改前图以改动前的着色器、几何和预览泛光在同一机位回放。其他四张在改特效前采集。`tools/blender/vfx/compare.py` 读取保留的 before / after 源图和原联系表，可直接重拼。

## 目视复查记录

1. 加强白芯、点火和火光投射。第一版前景水汽遮住火柱下半段，台架内侧过白。
2. 分开两侧烟团，压低台架反光，加水面浮沫。再入暗部恢复，但两条独立发光轮廓过于整齐。
3. 将两条外轮廓合并为一道有厚度的气鞘，收敛泛光，强化马赫环。五秒镜头可见焰芯入云，6.8 秒更容易检查波节。竖屏复查发现向后拉远时相机会钻到地面以下。
4. 修正竖屏地面镜头的相机高度，追加第五飞高热阶段机载对照。 机载沿轴观察时，对直筒段按视线在横截面上的投影求掠射角，避免亮边覆盖整块瓦面。

**截图目录**　顶层默认镜头沿用下方首轮表中的文件名与秒数，另有 `ascent.png`（6.8 秒）、`portrait-ascent.png`、`portrait-ignition.png` 和 `portrait-sea.png`。实验台原始对照截图为 `before-*.png` 和 `after-*.png`。本轮过程图在 `r2/`，第一轮任务的早期图在 `iterations/`。

**复现与验收边界**　Windows PowerShell 执行策略禁用 npx.ps1，使用同一安装的 `npx.cmd vite build`。每轮调用 `node tools/shot.mjs`，沿用下方 Edge 单进程 SwiftShader 隔离环境。批量命令示例在设置下方两项环境变量后执行。

```powershell
node tools/blender/vfx/review.mjs ignition/liftoff/.22 liftoff-5s/liftoff/5 ascent/liftoff/6.8 reentry/reentry/5
node tools/blender/vfx/review.mjs reference after-cloud/liftoff/4 after-liftoff/liftoff/7 after-hotstaging/hotstaging/1.55 after-reentry/reentry/5 after-splashdown/splashdown/1.04
node tools/blender/vfx/check.mjs
```

`check.mjs` 在三档下用代理贴图检查启停、回跳、一致性、点光熄灭、实例数据有限值和重复释放。实际 GLSL 与图集由截图验证。未测微信、iOS 和安卓真机帧率，也未与导演层及正式模型联调。气鞘按 52 m 标尺和固定翼形拟合，近景可见流带边界，低档直出色彩更浓。烟团为近似体积，水面为平面，近地硬遮挡和浮沫交界仍可能可见。实拍没有直接给出各台发动机的时序或气鞘尺寸。

---

# 第一轮记录 · 以下为历史说明


本目录可独立接到导演层。实验台沿用 `src/trees/spacex/index.js` 现有入口，不接管正式流程。镜头中的 9 m 筒体、格栅、塔和海面都是光色与遮挡的标尺，外形及任务钟组合为演示用。

## 使用

```js
import { create as makePlume } from './vfx/plume.js'
import { create as makeCloud } from './vfx/groundcloud.js'

const exhaust = makePlume(ctx)
const steam = makeCloud(ctx, { wind: 2.4 })
nozzlePlane.add(exhaust.object3d)
padOrigin.add(steam.object3d)
steam.setDepthTexture(opaqueDepth)
exhaust.start()
steam.start()

function update(dt, secondsSinceIgnition, altitude, camera) {
  exhaust.set('altitude', altitude).update(dt, secondsSinceIgnition, camera)
  steam.update(dt, secondsSinceIgnition, camera)
}
function dispose() {
  exhaust.dispose()
  steam.dispose()
}
```

局部坐标以米为单位，+Y 朝箭尖，喷流向 −Y。默认创建即启用。`start()` 复位内部钟，`stop()` 立即隐藏，缓关请先让推力下降。显式传给 `update` 的 t 是特效局部秒数，可以倒放和跳转。省略 t 则累加 dt。每帧先更新挂点与相机矩阵。所有模块返回 `object3d / start / stop / set / setDepthTexture / update / dispose`。释放不销毁宿主管理的深度纹理、相机或渲染器。

| 模块 | 挂点和主要参数 |
|---|---|
| venting | 建议挂在世界固定节点。`ports` 为 [x,y,z,横向喷速,尺度] 数组，`wind` 为 X 方向风速，`warm` 控制灯光，`rate` 控制浓度。移动挂点可提供 `sample(释放时刻,口编号,out)` 写入当时的局部坐标，需支持回查 6 s。 |
| plume | 喷口面。t=0 首台起焰，`altitude` 按米，`throttle` 及每台 `levels[i]` 为 0–1，`count` 取内向外前 N 台。可给 `nozzles: [{x,z,radius,ring,delay}, …]`，delay 以秒计。`ship:true` 改成 3 小 3 大，`brightness` 只管 HDR，`light` 缩放点光。 |
| groundcloud | 台底地面。负时间先喷水，`water` 控制前导水雾，`power` 控制内光，`ambient` 控制天空散射，`duration` 为出生窗口。烟不跟箭飞，按局部风场扩散。 |
| debris | 台底，短曝光速度拉丝，按重力抛落。可选 `mode` 为 launch、water、reentry。 |
| hotstaging | 固定在一级顶部桁架中心，`height` 为环高，`gap` 为两级分开距离。未传 gap 时使用导出的 `gapAt(t)` 演示曲线。自带二级尾焰，独立一级请继续给 plume 设置中心机状态。 |
| boostback | 一级喷口面。示例从返推计时，默认 224 s 转着陆，可直接用 `phase:'landing'` 从着陆点火计时。支持 `height` 离地距离、`engineCount`、`count`、`cutoff`。关机后仍要更新几秒。接近地面时假定机身竖直。 |
| reentry | Ship 尾裙中心，迎风面 +Z，翼展 X。默认热循环 15 s，或连续传 `heat` 和 `metal` 分别控制气层与结构余热。包络按 52 m 级机体绘制，转动翼面的动画需同步修正翼缘控制点。 |
| splashdown | 水线中心，t=0 接触，负时间有反推水雾。只负责水花与蒸汽。 |
| heathaze | 挂在热源或传世界坐标 Vector3 的 `center`、`end`，`radius` 控制影响半径，`strength` 控制强度。取 `.pass` 加入 three 的 EffectComposer，放在场景之后、bloom 之前。boostback 同样提供 `.pass`。 |

深度输入为标准透视投影、不反转、非对数、与输出同尺寸的独立 DepthTexture。避免采样正在写入的附件。可传 null 退回普通深度测试。透明烟按视深排序，片内按实测遮挡距离柔化。实验台以第 0 层做不透明预通道，第 1 层放特效。中高档用线性半浮点、四级阈值泛光、ACES、轻微颗粒和暗角。低档或半浮点颜色附件不可用时直接渲染。减少动效时停热浪。

## 离线资产

`tools/blender/vfx/volume.py` 用 NumPy 积分 16 个扰动密度场，每束光线 52 层，Pillow 封装无损 WebP。RGB 分别存不透明度、顶光、侧光的积分。运行时用投影方向做侧光翻转，结合滚动、风偏、噪声扰动和内外光染色。四乘四图集是 16 个不同体积样本，时间变化由着色器与粒子运动产生。贴图 1024²，443342 字节，含 mip 约 5.33 MiB。无外部图片或在线依赖。

## 参考与证据边界

- [第五飞官方飞后记录](https://www.spacex.com/launches/starship-flight-5/)、[第十五飞约表](https://www.spacex.com/launches/starship-flight-15)与仓内考据用于对齐事件先后。0–283 ms 为模拟点亮窗口，按圈交叠且有独立相差，未获得逐台遥测。实验台 t=0 对应效果起点，不等于任务倒数零点。
- [NASA 收录的 TFAWS 2025 报告](https://ntrs.nasa.gov/api/citations/20250007785/downloads/AERO-06-04_NEQAIR%20In-Flight%20Concept_Briant_v2.pdf)、[第五飞直播复盘](https://k.sina.com.cn/article_1887344341_707e96d502001jas4.html)用于约束前翼受热和亮度变化，粉色只作相机观感。
- 尝试访问[原片](https://www.youtube.com/watch?v=hI9HQfCAw64)与[现场录像](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_integrated_flight_test_-5_-_launch_and_catch_-_13_October_2024.webm)。网页检索只返回转播图文描述及研究文字，直接下载和浏览器播放均受限，未能完成连续实拍逐帧比对。下方复查限于实验台截图与能查到的资料。

## 调试与截图

启动 Vite 后用 `/?tree=spacex&lab=vfx&fx=liftoff&t=5` 打开。带 t 时定格，无 t 时播放。支持 `quality=low|mid|high` 覆盖实验台画质，`view=high&altitude=62000` 预览真空扩张，`phase=landing` 让返场从着陆点火计时。未加界面按钮，控制台使用 `window.__debug.vfx`。

- `goto('reentry',5)` 换段并定格，`seek(.22)` 只改时间，`play()` 继续，`freeze()` 暂停。定格绘制完会休眠，图集同步后 `ready` 为 true。
- `effects[0].set('heat',.45)` 修改当前模块后再 seek。也可 `set('wind',3)` 批量发给当前所有模块。分镜预设会每帧覆盖部分测试参数，例如发射高度。
- `camera`、`scene`、`haze` 可读。高空与起飞时间切换是检查镜头，未模拟完整轨道。手机横屏按 844×390 布局。独立实验台不重置全局画质设置。

| 文件，位于 shots/spacex-vfx | fx | t，秒 | 观察重点 |
|---|---|---:|---|
| ignition.png | liftoff | 0.22 | 台下看分组点火 |
| liftoff-5s.png | liftoff | 5 | 合束、烟水与塔架 |
| high-plume.png | liftoff | 88 | 稀薄大气中的扩张 |
| hotstaging.png | hotstaging | 0.58 | 级间格栅透光与短喷 |
| reentry.png | reentry | 5 | 迎风侧和翼缘拖迹 |
| venting.png | venting | 3.5 | 罐区和机身冷凝 |
| cloud.png | groundcloud | 5 | 独立地面水汽和浮尘 |
| boostback.png | boostback | 5 | 高空返推 |
| landing.png | boostback | 247 | 缩到三机后的近地反推 |
| shutdown.png | boostback | 251.2 | 塔位固定，残烟穿过尾裙 |
| splashdown.png | splashdown | 1.04 | 水柱和水雾 |
| low-ascent.png、low-entry.png | liftoff、reentry | 5、3.5 | low 无泛光与扭曲 |
| portrait.png | reentry | 4.7 | 390×844，mid |

## 本机验收边界

每轮运行 `npx vite build` 与 `node tools/shot.mjs`。现场也遇到共享工程其他目录正在修改，出现 hub 贴图缺失和 starbase 解析错误，未修改其他目录。此 Windows 环境的 Chrome GPU 子进程被拒，Edge 在最小本地 HTTP 导航中也断开。为此保留了仅测试时预加载的 `tools/blender/vfx/offline.mjs`。它给原截图工具选用 Edge 单进程 SwiftShader，通过 Vite 内联源码和同一张 WebP。隔离模式用 `trial.js` 挂载真实 core renderer 和实验台，沿用主 HTML 容器及基础样式，跳过其余树、壳层界面和字体加载。复查脚本 `review.mjs` 在同页跳时批量截图。均不被产品代码引用。

```powershell
$env:VFX_ISOLATE='1'
$env:NODE_OPTIONS='--import=./tools/blender/vfx/offline.mjs'
node tools/shot.mjs "/?tree=spacex&lab=vfx&fx=liftoff&t=5" --out shots/spacex-vfx/liftoff-5s.png --wait 1800
node tools/blender/vfx/review.mjs ignition/liftoff/.22 high-plume/liftoff/88 hotstaging/hotstaging/.58 reentry/reentry/5
```

脚本在独立 PowerShell 会话里用，关闭后不改机器配置。软件渲染定格时 fps 只表示页面回调频率，不能拿来承诺手机帧率。未上微信、iOS 或安卓真机，未与最终导演层、正式模型、发射场或遮挡深度合成联调。


## 逐轮复查

1. 第一轮的台下仰拍保留了颗粒和侧向暖反光，但 GLSL 保留字使钢筒没有画出来。更名后重新渲染，确认喷口在箭体下方。五秒中景的火光把大部分烟团染粉，底部还有明显平截。高空喷口和分离处过曝，前翼与机身关系也读不出来。
2. 第二轮收窄烟云内光范围、增加贴地渐隐，降低单机亮度并让高空焰芯更早衰减，拉开级间短喷与轴向长焰的出现时间。对照资料中蓝灰阴面和格栅先透亮的描述，轮廓更可辨。剩余问题包括高空羽流纵纹偏硬、返场尾焰被浓烟遮住、部分软粒子出现三角切片。再入背风钢面亮过翼缘。
3. 第三轮在取图集坐标前对索引取整，避免插值误差跨行取样。加强喷口附近的冷雾采样密度，降低着陆水汽的遮挡，柔化真空扇形纹路，减弱再入背光，改变机位以分开前后翼。静态塔架与标尺按材质合并，定格时图集就绪后暂停重复绘制。

最终 14 张在截图目录顶层。前两轮保存在 `iterations/`，包括第一轮材质编译失败的诊断图，不能当成成品。最终五秒中景和水花外缘未再出现之前的三角错片。返场中央束焰、关机后的白雾、竖屏机体轮廓均可辨。低档直出时焰芯容易过白，前翼和塔架细线存在锯齿。侧拍可见羽流的纵纹，烟雾与水面交界在部分角度仍能看出平面遮挡。实验台的暗海面只提供水线与反光，未模拟海浪。热分离后两级在实验台沿同轴拉开，一级翻转交由导演层。

另外以无渲染的 Three.js 场景和代理贴图做过三档模块测试，检查启停、倒放跳时、实例属性有限值、全推力时 33 个单机实例加 1 个合束实例，以及重复释放。最后一轮全站构建、单帧截图和批量截图均通过。
