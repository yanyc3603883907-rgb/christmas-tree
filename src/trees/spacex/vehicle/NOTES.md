# Starship · Vehicle

本目录负责模型、材质、可动件与独立机库。正式流程由外部导演层调用。保留原有建模器与实验台，续做时修正了栅格舵交叉格、PEZ 门内收轨迹、前翼背板、隔热瓦收边、罩体、内裙、装饰反光和拆解取景。

## 版本与坐标

- 以 2026-12-12 为截点，采用 [Flight 15](https://www.spacex.com/launches/starship-flight-15) 的 B22 和 S42，双级 V3。[Flight 16 当时仍在准备](https://www.space.com/space-exploration/launches-spacecraft/spacex-gets-fired-up-for-its-next-starship-launch-with-full-duration-upper-stage-engine-test-video)。配置与量测分别参考 [SpaceX 资料](https://www.spacex.com/updates)、[实物照片索引](https://starshipdesk.com/media/)及[照片量测笔记](https://github.com/spacecraft-models/starship/blob/main/dimensions.md)，项目依据见 `docs/spacex-reference.md` 第 1、4 节。运行时不联网，不使用官方图片。
- 单位米，three.js 中 +Y 指向鼻尖，+Z 为迎风黑瓦中线，−Z 为背风门及塔侧。外圈喷口平面是一级零点，二级后裙位于 72.3，鼻尖 124.4，直径 9。中央喷口下探约 0.5，所以含外伸件包围盒约高 124.9。三级发动机圈为 3 / 10 / 20，前 13 台可摆。Ship 中间 3 台可摆，外侧 3 台为固定真空型。T 形三舵的两片相对舵下有承力件，一体式级间桁架始终跟随一级。
- 尺寸和出处在 `tools/blender/starship/dims.py`。型号与主要外形依据公开资料。环数、焊缝方位、喷管和泵管细部、天线罩、涂字、试验缺瓦、门连杆行程均含估算或美术选择。局部轮廓、装饰截面、细小紧固件与着色噪声另有绘制常量。并非生产图纸或 S42 每片瓦的逐一复刻。

## 接入与试玩

在仓库根目录启动 Vite，打开 `/?tree=spacex&lab=vehicle&view=full`。单指拖动旋转，双指缩放和平移，桌面支持滚轮和 Shift 拖动。竖屏通过外壳的继续入口查看。右下角保留给外壳。

- `view=full|booster-engines|ship-engines|ship-tiles|flaps|gridfin|payload|explode|decor|decor-detail|decals|frost|heat`。拆解默认径向，可加 `&mode=axial`。只有拆解在横屏沿长边展开，转回竖屏自动立起。加 `&lod=low` 强制远景资产，`&lod=high` 强制近景模型。
- `&tool=snowflake&size=0.65&turn=0.2` 后轻点箭体，投影宽度以米计，旋转为弧度。可换 `mission&name=FEILCIA`、`holly`、`gift`、`reindeer`、`merry`、`date`、`number`、`no-step`、`remove-before-flight`、`stripes`，也可换 `star|bell|tinsel|lights`。加 `&save=1` 在成功贴图后存储，`&restore=1` 进场读取。默认不会覆盖玩家存档。
- 在外层执行 `const v = await createStarship(ctx, { lod: 'high' })`，添加 `v.group`，设置场景环境照明，每帧调用 `v.update(dt)`，退出调用 `v.dispose()`。实验台通过 `window.__debug.vehicle` 取同一接口。可用 `v.stats()` 查看当前实验台渲染统计。只加载 GLB 能看见基础颜色，钢板、霜、瓦纹、字样和发光由 three.js 补全。
- `parts` 使用完整名称，如 `booster/ring_00`、`booster/gridfin_1`、`booster/hsr`、`ship/flap_fwd_L`、`ship/payload_door`。角度为弧度。调用 `setGridFins([a,b,c])`、`setFlaps({fwdL,fwdR,aftL,aftR})`、`setEngineGimbal(i,x,y)`。全局编号 0–32 为一级，33–38 为二级，固定机返回 false。门、分离、拆解、加热和霜的输入均为 0–1。分离与拆解位移可叠加，外部另行接管位姿后避免同时驱动同一轴。
- `v.setFrost(.73,.78)` 让每级两只箱分别从底部起霜，`setHeat(.96)` 在迎风面、翼缘和鼻尖升温。霜线与热色仅作视觉提示。瓦面采用解析六边格、法线扰动和实体倒角边瓦。高档和中档使用各向异性，低档限制钢板贴图为 1024。
- `v.decorations.dress()` 装上整套。也可 `place(type, hitPoint, normal)`，点和法向均为世界坐标。用 `setTwinkle(0..1)` 控制闪烁，依次 `detach('maxq')`、`detach('staging')`、`detach('reentry')`，重播先 `clear()`。离体运动是局部空间近似，串灯高光来自按实际灯位绘制的圆柱投影，未做光线追踪。整套装饰针对合体状态，拆解前可清除。
- `v.decals.apply(decalId,part,point,normal,size,rotation)` 接收部件名或 Mesh、世界点和世界法向，返回贴纸 ID。可设 `playerName` 和 `number`。跨环贴纸按各环局部空间保存，约 5.5 秒晾干。`list()`、`remove(id)`、`serialize()`、`load(json?)` 支持内存与 localStorage，键名 `trees2026.spacex.decals.v1`。浏览器禁用存储时仍可手动传 JSON。

## 复现与检查

在项目根目录用 PowerShell 执行以下命令。

```powershell
& "D:/blender-4.5.9-windows-x64/blender.exe" -b --factory-startup -P tools/blender/starship/build.py -- --out public/assets/spacex/vehicle/starship.glb
node tools/blender/starship/check.mjs
npx.cmd vite build
node tools/shot.mjs "/?tree=spacex&lab=vehicle&view=ship-tiles" --out shots/spacex-vehicle/ship-tiles.png --wait 5000
node tools/blender/starship/gallery.mjs full booster-engines ship-tiles flaps explode decor decals frost heat decor-detail gridfin payload ship-engines "explode&mode=axial:axial"
node tools/blender/starship/verify.mjs full:verify "ship-tiles&tool=gift&size=0.5:stamp" "full&lod=low:portrait"
```

Blender 可追加 `--mesh-only` 复用同一对 WebP。两档均为 131 个命名网格。独立解析 GLB 得高档 441,224 三角面、远景 22,020。高档 GLB 约 8.42 MB，gzip 约 1.77 MB。实验台还会绘制机库和装饰，帧统计高于单箭统计。

截图均在 `shots/spacex-vehicle/`。主镜头以 view 同名 PNG 保存，另有 `axial.png`、低模竖屏 `portrait.png`、回归后复位 `verify.png`。带有 round、r 加轮次、baseline、previous 的文件是中间对照，部分保留修复前的瑕疵。批量脚本默认使用开发服务器，构建通过后可设 `$env:VEHICLE_PREVIEW='1'` 用 Vite 预览生产包。

## 验证边界

八张主图合在 `overview.png`，结构对照在 `inspection.png`。无头浏览器回归覆盖 131 个部件复位、可动轴与固定机、舱门、11 款水贴序列化、三个脱落事件。模拟触点把礼物盒贴到 `ship/ring_09`，见 `stamp.png`。844×390 横屏模拟下，整箭含机库 139 次绘制，挂饰后 169 次。软件光栅受测试机器负载影响，曾低至约 1 fps，未能证明手机达到了 30 fps。共享构建目录和开发服务器测试期间遇过页面超时和短暂的入口 404，重试后完成出图，装饰反光修改后单独复拍了两张装饰图。

本机为 Windows、Blender 4.5.9、无头 Chrome。沙箱中 Chrome 的默认 WebSocket 连接被重置，使用原有隔离测试辅助脚本 `pipe.mjs` 通过管道和 SwiftShader 验证。它只适用于隔离的本地测试环境。项目外壳没有 `/favicon.ico`，会使原始 shot.mjs 保存截图后以 1 退出，批量脚本将这条 404 单列警告，其余控制台错误仍算失败。未改外壳或通用工具。软件光栅帧率不能代表真实手机，微信 XWeb、iOS WKWebView、真实双指手势及整树导演层联调尚未验收。
