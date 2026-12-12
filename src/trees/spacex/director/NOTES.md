# 星舰树 · 导演层

> 第三轮改动见 [spacex-r3](../NOTES.md)。下方为第一轮归档。当前版采用左右轻点切机位、横拖与按压接箭、倾斜或双轴拖动再入，旧夹取手势已移除。

从项目入口 `/?tree=spacex` 开始。Flight 26 是圣诞夜的虚构飞行。采用现有 V3 两级和 Pad 1 环形台，按项目考据组合第五飞助推器返塔节奏和第十五飞的轨道段、飞船回收。未取用直播音视频作运行时资源。遥测为按公开节点插值的画面读数，补点、轨迹、逐机分组、双回收和装饰均含演绎。城市、海岸和地球云层为程序生成。

## 播放与操作

无操作约 453.4 秒到黎明尾镜，再过 4 秒交付铃铛，尾镜可驻留。上滑、提前装满和在轨轻触会缩短总长。外壳保留区不参与手势。所有输入在 canvas，HUD 透传。背景暂停由外壳控制。

| act | 时长（秒） | 拍摄及参与 |
| --- | ---: | --- |
| title | 3.4 | 本地 D-DIN，2.5 秒起淡出 |
| megabay | 62 | 两级并排，拖动旋转、点选抽出，再点收起。拖左下水贴到表面，短暂推近。双指拉开拆解、向内合拢。上滑出库 |
| rollout | 30 | 省略平板车，路边看已上台的一级，航拍吊升、转臂，塔上看对接 |
| decorate | 54 | 点箭身三次，等升到鼻锥再点尖端。无操作在 9、21、32、44 秒自动补齐，后拉完留 4 秒 |
| countdown | 42 | 两级霜线、侧排和水板，末十秒持续按住增强低频及触感，自动点火 |
| liftoff | 68 | 台下、路边、海岸航拍、长焦、上升及 Max-Q；本幕 40 秒开始脱落 |
| staging | 20 | 第 5 秒 MECO，10 秒热分离和铃铛脱落，一级翻转 |
| catch | 64 | 返推、下降、着陆点火。50–59 秒把任务钟最后 3 秒放慢。双指收拢或向下滑，52–57.7 秒算对正，提前或迟到仍接住，沿承接轨偏 1.8 m |
| orbit | 38 | 拖动改视角，轻触继续。PEZ 门送出 154 个有景深位置的灯点 |
| reentry | 72 | 星熄灭、贴体看气鞘、翼面偏转、翻转点火，64 秒承力 |
| end | 驻留 | “它回来了。”后写入 bell。轻触回片头，滚轮离开 |

## 工程入口

- `director.js` 负责场景、时钟、调试和释放。只借用外壳 renderer、AudioContext 和总线。时钟积分受外壳限幅影响，持续掉帧会延长实际播放。
- `time.js` 分离剪辑秒数和任务钟，读数分别采样两条轨迹。`shots.js` 管镜头、承力点和事件。模型 +Y 朝鼻尖，回塔时绕 Y 轴转 90° 使左右销落在 ±Z。Booster 轨高 110 m，承面 64.88 m。Ship 轨高 112 m，承面 38.955 m。以销底接轨为约束。偏移沿轨长方向，避免把筒壁压向内侧。
- `bay.js` 在实例上调整原机库，冷白反射探针、灰地坪、车辙和底部遮蔽。拆解态缩小整个展示比例，保留实际模型零件。水贴在这次挂载中保留，最多八份，不自动覆盖实验台存档。
- `rig.js` 合并飞行筒段，保留分环焊缝和颜色，复用喷口网格。原件仍用于射线拾取、水贴和拆解。彩带和灯串沿模型螺旋逐段展开，后翼处绕行。模型本身的装饰 shader 负责撕裂。
- `render.js` 使用 postprocessing、ACES、分级泛光、暗角、颗粒、SMAA。地面模型先画一次，复制深度到独立附件供软粒子读取，再合成特效和长焦热浪。反射用筒形替身。low 或不支持浮点颜色附件时直出，low 使用远景 GLB 和 core 粒子预算。高亮阈值也会纳入少量特别亮的钢面反射。
- `../audio/index.js` 全部通过 ctx.audio 合成。海浪、阵风、低频电机、虫声、排气、短提示、脉冲噪声和金属余音。延迟取机位斜距除以 343，海滩首声约 T+16 秒，切入长焦时不重新计时。配乐只进装饰远景、在轨、尾镜。没有第三方音频。
- `../hud/` 放标题、提示、手势预览、遥测和字幕。窄屏逐步隐藏点阵和两侧读数。字体用仓内 D-DIN 和全局衬线栈。

## 调试与复查

`/?tree=spacex&act=catch&t=55&quality=mid` 中 t 是该幕剪辑秒数，有 t 时定格，去掉即播放。quality 可选 low、mid、high，开发覆盖不改全局存档与设备 DPR。控制台 `const d=window.__debug.spacex` 后可用 `d.goto('orbit')`、`d.goto('staging',11)`、`d.seek(10)`、`d.freeze()`、`d.step(.1)`、`d.play()`、`d.stats()`。定格模式测试手势后可调用 step 重绘，完整特效跳时用 seek。d.state、d.camera、d.scene、d.vehicle、d.base 可供检查。

```powershell
npx.cmd vite build --outDir shots/spacex-director/.build --emptyOutDir false
node tools/shot.mjs "/?tree=spacex&act=decorate&t=52" --out shots/spacex-director/tree.png --wait 5000
node shots/spacex-director/review/check.mjs
```

本机默认 Chrome 启动超时。沿用仓内 local-shot.mjs 的 Edge 管道与 SwiftShader，review/frames.mjs 将原截图工具的资源请求指向本任务独立构建目录，运行完整外壳。下列环境变量仅在截图命令会话生效，之后关闭该 PowerShell。SD=1 为一倍像素，省略即按原工具像素比。

```powershell
$env:CHOKIDAR_USEPOLLING='true'
$env:CHOKIDAR_INTERVAL='60000'
$env:CHROME_PATH='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
$env:NODE_OPTIONS='--import=./shots/spacex-director/review/frames.mjs'
$env:SD='1'
$env:FRAMES='megabay/14 megabay/14/part megabay/14/decal decorate/52 liftoff/7 reentry/20'
node tools/shot.mjs "/?tree=spacex&act=title&t=1&quality=mid" --out shots/spacex-director/review/test.png --seq 6 --wait 850 --interval 90
```

## 截图索引

所有路径相对 `shots/spacex-director/`。film-N.png 为 844 × 390 横屏。

| N | 画面 |
| --- | --- |
| 0–5 | 片头、机库正面、抽出筒段、雪花水贴、旋转侧视、双指拆解 |
| 6–7 | 航拍吊升、塔上俯视 |
| 8–11 | 格栅与串灯、鼻锥、圣诞树远景、加注和 HUD |
| 12–16 | 点火仰拍、海岸起飞、海滩长焦、Max-Q、热分离 |
| 17–19 | 慢动作、提前下滑偏移、对正下滑 |
| 20–21 | 开门放灯、在轨灯树 |
| 22–26 | 再入机载、翼面、翻转、黎明接船、片尾 |
| compare-liftoff.png、compare-reentry.png | 左为 BV1dY2BYoEZe 00:42 和 BV11Z26YEExk 80:12，右为 film-13 与 film-22 等高裁中。原片只作内部审片，review/compare.ps1 可重拼 |
| review/film-proof.png | 横屏 27 帧总览，按从左到右、从上到下排列 |
| portrait-0 至 5 | 390 × 844，low，关闭外壳方向提示后，机库、亮灯、夹取、灯树、再入、片尾 |
| high-0 至 4 | 844 × 390，high，装饰远景、路边冲击前后、长焦声到达、机载再入 |
| play.png | 自动切幕与手势回归后，low 横屏夹取画面 |

## 迭代与边界

review/r1-* 首轮检查机库过暗、天车遮挡、夜景重复绘制、升空仰拍黑场和在轨高光。r2-* 复查探针、水贴、单展、提前偏移和地面烟云。r3-* 复查合批、机载亮边、尾镜和吊装，发现俯拍被提升架遮住，最后把机位移到臂外并调整云团散射。旧图留作过程对照。

使用项目三个子系统的现有资产，跨版本尺寸与舵面热流存在近似。拆解、脱落、吊装、承重和湿地倒影按镜头设计，没有逐三角碰撞求解。固定时刻截图不代表连续帧率。未在微信 XWeb、iOS WKWebView、真机多指或手机扬声器验收，不能由无头浏览器定格回调的 fps 推断 30 fps 达标。

## 最后复测

- 六轮构建及截图，最后两轮针对窄屏裁切、外壳标题慢加载残影及声画延迟。全站仍有 Vite 大分块提示，导演块约 90 kB gzip。外壳的 dim 与 off 同时命中时，HUD 以 :has 作用域恢复隐藏，较早的浏览器可能仍有残影。
- film-1、4、5 核对两级和地坪，7–10 核对吊装、舵边灯带和鼻锥，17–19、25–26 核对两次承接。抽查的固定机位未见明显穿插。路边在第 3 至 5 秒会短暂被排烟遮去大半箭体，随后切到海岸远景。
- review/check.mjs 以每秒 60 次取样检查任务钟、两级速度高度和发动机数量。review/play.mjs 用作上述 NODE_OPTIONS 的替代入口，quality=low、FRAMES=catch/55、--seq 1。逐幕快进到结束前，验证十次自动换幕、一次 bell 事件、重播、上滑、四点装饰、滚轮避让、长按、双指收拢和在轨轻触。没有把快进当作七分半的实时跑机测试。
- review/listen.mjs 用 Edge 的 OfflineAudioContext 取八段声音，生成并试听了 review/listen.wav（28 秒，单声道，未乘外壳的用户音量）。机位按点火 T+0.08 s、离台 T+2.44 s、海滩 T+15.99 s 接收主要冲击。切片有时间跳跃，本次采样峰值约 0.60，无削波。
