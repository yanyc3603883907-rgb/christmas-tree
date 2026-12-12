# Gemini · 双子座流星雨

## 长曝光与望远镜 · tree-gemini-r2b

本节覆盖下方旧版的操作提示与视角限制。保留待机、进入运镜、接流星、十二盏灯、四角星和纪念物。

- 单指在天空停留 800 ms，偏移不足 12 CSS px 才开始曝光。松开才判定短按或 330 ms 内的快划。第二指接管时撤销待拍或曝光，取消事件、暂停、离开时同样撤销。锁定期间不收集，拍照结束恢复原天文时钟。
- trails.js 按 86164.09 秒恒星日、240 倍时间把 J2000 恒星反投到此前各时刻。每星一条实例化曲带，按角度增加分段，满一圈后不重复加亮。山和树在其后绘制。shower.js 记录快门打开后发光的流星，最多保存最近 96 条。计时器为真实按住秒数。相纸直接重绘并读取共享画布，加灯光层，输出 PNG 到 img。相纸会保留当前构图，仰望天顶或转身时树会出画。
- 双指张开与捏合按焦距比连续变化，限 1–60 倍，约 4 倍开始出现目镜。单指阻尼拖移，可环视。教学手势中心附近首次张开时辅助对准木星，其余按手指中心定位。对准约 1 秒显示名称。teach.js 依次接管第一颗、第 3 颗、第 6 颗的提示，以及相纸保存提示，不限制进度。
- astronomy-engine 的 Equator、Horizon、Rotation_EQJ_HOR 复用同一观测点和时钟。JupiterMoons 使用光行时修正后的 EQJ 矢量，含凌日和掩星。为手机辨认条纹和卫星，最高倍率时木星及轨道半径等比放大 4.45 倍。基准时刻三颗卫星投影在木星盘内，木卫一在前，二、三在后。另测北京时间 06:00 四颗分开的位置，天空仍用冬夜色调，未模拟晨光。
- 月面用太阳方向和月球视半径计算明暗，地形用固定种子生成，环形山非测绘数据。木星条带、大红斑、星云尘埃均为程序表现，未拟合大红斑实时经度。M42 参考 [SIMBAD](https://simbad.unistra.fr/simbad/sim-id?Ident=M42)，M45 以 [星团区域](https://spacecatalog.org/object/m45) 为中心，亮星使用原星表。暗星由赤道坐标分块生成，仅补视觉密度。未使用外部图片、录音或新增依赖。Inter 使用项目已有字体。
- 快门声为两组滤波噪声，走 ctx.audio 的 sfx 总线。真机微信图片菜单、音色、不同 GPU 帧率未验收。iOS 真机上是否允许从 data URL 保存仍需确认。

### 调试及截图

参数追加到 `/?tree=gemini`。截图位于 `shots/tree-gemini/`，统一前缀 `r2b-`。

| 参数或调用 | 文件 |
| --- | --- |
| `&caught=7&meteor=1&expose=12&still=1` | r1.png，星轨、流星、取景框与树根遮挡 |
| `&caught=8&expose=2&still=1` 或 `expose=22`，随后运行 `__debug.gemini.print()` | short.png、long.png、finder.png |
| `&scope=Jupiter` 或追加 `&t=14400` | Jupiter.png、satellites.png、r3.png |
| `&scope=Moon&t=2026-12-15T19:00:00%2B08:00` | Moon.png，基准时刻月亮在地平线以下 |
| `&scope=M42&zoom=54`、`&scope=M45&zoom=16` | M42.png、M45.png、portrait.png |
| `&caught=0&meteor=1`，或 caught 改为 3、6 | teach-catch.png、teach-exposure.png、teach-zoom.png |

`__debug.gemini` 增加 aim(name,zoom)、expose(seconds)、print()、close()。status() 提供 zoom、focus、exposure（-1 为未曝光）、photo。隔离页 stage.html 默认单帧，用 stage.step(1.1) 推进对准时间。

`node shots/tree-gemini/r2b-check.mjs` 用触屏点击与 PointerEvent 检查接住、长按、偏移取消、双指张开与捏回、计数不串扰、相纸关闭及四目标居中。截图来自本机无头 Chrome 的 844×390 横屏与 390×844 竖屏隔离页。检查了雪松正面、朝东木星、仰角更高的深空及竖屏构图。未改树根、枝条和雪地几何。

### 本轮复核

四轮 npx.cmd vite build 均得到成功产物，全站仍有大分块警告。用 node tools/shot.mjs 获取 r1 至 r4，第二轮单独截图超时后补拍月面 r2.png。首轮检查弧线和山脊，第二轮检查木卫投影、调整亮点和目镜边缘，第三轮增加木卫凌日及月面阴影层次，末轮将双指提示上移避让圆点（r4.png），并补测稀疏快划。双指教学截图固定了共享组件动画的相位。

此环境默认 Chrome 调试连接重置，验收时使用单进程无头 Chrome 仅访问本机隔离页。未改 tools/shot.mjs。截图目录内 r2b-build、r2b-build2、r2b-build3、r2b-build4 是阶段性构建产物，清理审批未通过，均不参与源码运行或交付打包。不要把截图目录作为发布站点。

## 待机实况与进入 · tree-gemini-preview

- 正式入口 `/?tree=gemini&preview=1` 展示待机，`/?tree=gemini` 保留直达关卡。待机不创建标题和提示，不订阅指针和陀螺仪，不点灯、不写提示或通关记录。外壳自行显示场名、滚轮与「轻触进入」，由它调用 `enter()`。待机忽略 caught、view、final、ending、meteor 等剧情跳转。
- 横屏待机仰角 17.8°，垂直 FOV 53.5°，相对游戏机位向左 0.86 m、向上 0.14 m、后退 2.35 m。竖屏仰角 21°、FOV 68°。进入用 2.5 秒五次平滑插值收至原机位，保留星表、光照、风声、谷雾与还没熄灭的流星。雪坡、树、石头有平移视差，天空和流星只接受旋转与变焦。镜头停稳才挂载标题和初访引导，游戏时钟从零开始，约 5.3 秒出现第一颗可接流星。
- 恒星按原天文时间实时转动。头一颗待机流星在 7–12 秒内出现，此后间隔 9–23 秒，亮程 0.42–0.62 秒。谷雾以方位和仰角采样已有噪声纹理，额外一行高度数据把它挡在近山后。待机 WebGL 重绘上限为低档 4 Hz、中高档 6 Hz，流星和进入运镜逐帧更新。直达链接需手势解锁 Web Audio，正常开篇已解锁时待机只有风声，进入后再开始远犬与落雪计时。
- `window.__debug.gemini.status()` 可看 phase、approach、elapsed、pitch、fov、count、meteors、time。隔离页 `/shots/tree-gemini/stage.html?preview=1&quality=mid` 配合 `stage.instance.enter(); stage.step(1.25)` 检查半程，`stage.step(1.25)` 到达。用 `node shots/tree-gemini/preview-check.mjs` 检查待机隔离、暂停恢复、重复进入、点亮首灯、清理和三档构图。

### 本轮截图与验收

均在 `shots/tree-gemini/`。此前游戏实现和验收记录保留在下方。

| 文件 | 检查项 |
| --- | --- |
| iterations/preview-r1.png、iterations/preview-r2.png | 首轮带外壳的广角，第二轮左移相机并加入近山遮挡的谷雾。最终版减弱雾的平行纹，放缓运镜起止，标题底色同步淡入 |
| preview.png、preview-first.png、preview-meteor.png | 正式入口隐藏外壳后的海报源图、隔离页待机首帧、不可接的流星 |
| enter-0.png 至 enter-6.png、enter-sheet.png | 正式入口派发 pointerup 的连续七帧与汇总图。截图有耗时，帧距不代表动画时长 |
| enter-middle.png、enter-arrival.png | 按场景时间推进 1.25 秒、到达游戏机位。检查广角左后方、半程、正面三个机位的树根贴雪、近枝和碎石，未见悬空或明显穿模 |
| enter-title.png、enter-hint.png、enter-first-light.png | 标题、初访提示、真实触摸事件接住第一颗后落灯 |
| preview-low.png、arrival-low.png、preview-high.png、arrival-high.png | 低档 390 × 844 竖屏、高档 720 × 405 横屏的待机和到达机位 |

海报复现时在根目录运行以下命令。仅在截图页隐藏外壳，冻结时间后把星表归零，避免把外壳标题或随机流星烘进海报。Pillow 使用 LANCZOS 输出 1688 × 780，JPEG 质量 94，4:4:4，优化编码，实测 230225 字节。

```powershell
node tools/shot.mjs "/?tree=gemini&preview=1" --wait 6000 --out shots/tree-gemini/preview.png --eval "document.querySelector('#shell').style.visibility='hidden'; new Promise(resolve=>{const poll=()=>{const g=window.__debug?.gemini;if(!g)return requestAnimationFrame(poll);g.freeze();g.setTime(0);resolve(g.status())};poll()})"
python -c "from PIL import Image; from pathlib import Path; im=Image.open('shots/tree-gemini/preview.png').convert('RGB'); print(im.size); assert im.size==(1688,780); im=im.resize((1688,780),Image.Resampling.LANCZOS); p=Path('public/assets/gemini/poster.jpg'); im.save(p,quality=94,subsampling=0,optimize=True); print(p.stat().st_size,Image.open(p).size); assert p.stat().st_size<=300000"
```

三轮 `npx.cmd vite build` 分别通过，产物定向至本任务临时目录。末轮 Gemini 模块 gzip 40.62 kB。中档待机首帧 6 次绘制、162867 三角面、5051 个点。最后一次 preview-check.mjs 断言全部通过。正式入口截图成功，但全站 /favicon.ico 缺失使 tools/shot.mjs 返回 1，未改外壳。构建另有全站大分块警告。此机默认 Chrome 子进程连接重置，验证时临时用限于本地地址的单进程无头 Chrome。未在微信或手机真机验证帧率、声音和姿态权限。海报是横屏固定比例，外壳的 cover 和 104% 放大会略裁边，竖屏实况会重新构图。

## 原关卡记录

在项目根目录启动 `npx vite`，访问 `/?tree=gemini`。流星划过时，点它经过的地方。向下拖可仰望冬季银河，接到的光会落回雪松。收满十二盏后，双子座亮起，光落在树梢。纪念物为「一粒法厄同」，发放后可留在山顶看流星。

## 实现

- `index.js` 使用共享渲染器、音频总线、设置及触觉。标题和仅初访可见的提示按场景时间淡入淡出，文字与光效层均挂在 ctx.ui。通关每次挂载只交付一次 `phaethon`，不重复播放和弦。离开时释放几何、材质、纹理、音频节点、姿态及指针监听，移除调试对象。
- `sky.js` 用 astronomy-engine 的 Rotation_EQJ_HOR 将 J2000 星表批量转到地平坐标。观测点为北纬 30°、东经 120°，基准时刻为北京时间 2026-12-14 02:00。赤经按度读，B−V 经 Ballesteros 近似色温转色，星等转相对光通量再做曝光压缩。低空增加消光、偏红和闪烁。七颗行星按视位置和星等计算，不闪烁。月亮按视距离定半径，用日月方向计算明暗面，亮面比例与高度影响地景。基准时刻月亮在地平线下。
- 五级银河等亮度轮廓按赤经展开，跨极环取奇偶填充。细小暗尘、星光颗粒为程序纹理。山谷按虚构地貌构建，没有挪动亮星来迁就画面。雪地、山脊与星空使用共享的 ACES 显示映射。
- `land.js` 生成五层山脊和谷雾、村灯、雪坡、碎石与草茎。雪坡有星光冷反射、晶粒微闪、树根接触阴影、随灯数变化的暖色反射和树顶微光。`cedar.js` 把十九层轮生枝、针叶和独立积雪面合并为一个网格。灯位在朝向镜头的真实枝杈中分区采样，避免挤在一起。按顶点预计算最近灯的空间衰减，落灯才照亮对应雪面。
- `look.js` 初始方位 188°，横屏仰角 10.85°，竖向视角 39.8°，按 24 mm 画幅高度折算约 33 mm。向天顶看时逐渐放宽到 67°。捕获时若树在画面外，镜头与光点按同一进度沿球面转回。接收 core 的 gyro 设置，iOS 在手势中申请权限，拒绝时保留拖动。
- `shower.js` 以赤经 112°、赤纬 +33° 为辐射点，沿单位球大圆运动。按约 100 km 发光高度、35 km/s 估算角行程。普通流星持续 0.58–1.08 秒，火流星 1.14 秒，另留 1.58 秒余迹。约 3.3–5 秒一颗，偶尔紧接第二颗。命中范围为已划过线段两侧 48 CSS 像素，含余迹结束后 0.3 秒，触发 0.3 秒慢动作。十二盏落定后暂停流星、逐段描出双子座、北河二与北河三牵光，随后光落树梢。四角星取四个圆的负形，蓝紫粉扫色只发生一次，收成微微呼吸的冷白星。减少动态模式取消扫色与呼吸。
- `sound.js` 全部用 Web Audio 合成。山风随阵风起伏，一次远犬带山谷回声，偶有枝雪滑落。十二次触碰按五声音阶上行，最后是和弦与玻璃泛音。直达链接需第一次手势解锁声音。

## 调试与复测

参数接在 `/?tree=gemini` 后，直接跳转会省略入场文字。

| 参数 | 效果 |
| --- | --- |
| `&caught=7` | 预亮七盏，可传 0–12，12 开始结尾 |
| `&view=sky` | 仰望猎户座、双子座与冬季银河 |
| `&meteor=1&still=1` | 定格一颗火流星，点中解除冻结 |
| `&meteor=catch&still=1` | 定格捕获后的光点 |
| `&ending=5.04&still=1` | 结尾第 5.04 秒牵光，7.35 秒下落，9.14 秒树顶扫光 |
| `&final=1` | 点亮后的状态，优先于 caught，正式入口会写入通关 |
| `&t=3600&rate=1` | t 是基准时刻偏移秒数，亦接受带时区 ISO 日期，rate 为 0–60 倍，默认实时 |
| `&caught=0&t=2026-12-15T19:00:00%2B08:00` | 测月相，向左下拖动约 250 × 127 CSS 像素可见弯月 |

`window.__debug.gemini` 提供 `spawnMeteor({x:235,y:28,bright:true,progress:.84})`、`catchAll(9.14)`、`setTime(0)`、`freeze(true)`、`status()`。无参 spawnMeteor 随机取点，catchAll 无参从头播放结尾。时间可直接传带时区 ISO 字符串。

```powershell
npx.cmd vite build
node tools/shot.mjs "/?tree=gemini&caught=6&meteor=1&still=1" --out shots/tree-gemini/game.png --wait 8000
node tools/shot.mjs "/shots/tree-gemini/stage.html?ending=9.14" --out shots/tree-gemini/star.png --wait 6000
node shots/tree-gemini/check.mjs --shell
```

`stage.html` 使用同一模块和 core，隔离滚轮、横屏遮罩和通关存档。默认单帧，`&play=1` 连续渲染，`&quality=low` 等可指定画质。`window.stage.step(秒数)` 按最大 50 ms 分步推进。测试页切换画质会调用 core 设置持久化，建议使用独立浏览器配置。

## 截图清单

以下文件均在 `shots/tree-gemini/`。

| 文件 | 内容 |
| --- | --- |
| 00-title.png、12-hint.png | 开场与首次引导 |
| 14-summit.png、01-winter-sky.png | 雪松和山谷、仰望冬季银河，两兄弟在中央上方，猎户座在右下方 |
| 02-meteor.png、15-contact.png、03-caught.png | 火流星、点中瞬间和转暖的光点 |
| 13-tilt.png、04-six-lights.png | 仰视接住后跟拍、树上六灯 |
| 05-twins.png、06-descent.png | 两星牵光、光落树梢 |
| 07-sparkle.png、08-afterglow.png | 四角星扫色与余辉 |
| 09-portrait.png、10-moon.png、16-widescreen.png | 390 × 844 低档竖屏、调时后高档月相、720 × 405 横屏 |
| 11-animated.png、game.png | 隔离页连续渲染、带外壳滚轮的正式入口 |

`iterations/` 和 r3-shell.png 为过程记录，旧构图和加载帧不作为交付预览。续作先确认了 `resume-sky.png`，随后分轮构建和截图。r4 修正树干断层、减面和积雪反光。r5 缩窄镜头并重排地景。r6 还给前景更多雪面，接住后用球面跟拍。最后一轮将分段光尾改为连续渐隐曲线，减少静置时的透明画布重绘。

## 验收与边界

- 最后一轮 Vite 构建通过，Gemini 模块约 39.65 kB（gzip）。正式入口首次直接截图超时，后用 check.mjs --shell 复测并取得 game.png。三份星表都返回 304 并使用缓存，唯一 404 是外壳的 /favicon.ico，不在本任务修改范围内。
- 中档 844 × 390 连续渲染隔离页，最后一次 tools/shot.mjs 的一秒采样约 28 fps，低于 30 fps 目标。该结果只代表本机无头环境，不代表手机。临时 Chrome 启动配置已移除。

- Windows 无头 Chrome，844 × 390 中档 WebGL 实测 6 次绘制、162,867 个三角面、5,051 个点，另有一层透明 Canvas 2D。原先同档 338,047 面。无外部资源请求，三份本地星表 gzip 合计约 273 KiB。镜头静止时星闪和雪晶按低档 8 Hz、其他档 12 Hz 的目标刷新。镜头、落灯、树顶照明变化时即时更新，流星、光点和星座连线逐帧绘制。
- `check.mjs` 在隔离页用合成指针与 Puppeteer 触摸检查 47 px 命中、49 px 未中、重复点击、暂停恢复、0.3 秒慢动作、宽限期内外、十二颗收集、停雨和恢复、纪念物仅发一次及退出清理。基准时刻月亮高度约 −65.92°，调至 12 月 15 日 19 时为 37.91°。
- Windows 沙箱中的默认 Chrome 子进程连接被重置，验证时只对本地回环地址使用临时单进程无头配置，未修改 tools/shot.mjs。无头测试受机器负载影响，静帧页报告的 rAF 不能视为游戏帧率。微信、安卓和 iOS 真机帧率、姿态授权、扬声器听感仍需实机验证。上一版记录的离线试听中，低音有时被风盖住。本次未新增双人玩法。
- 参考 [Capella Observatory 的少女峰猎户座广角摄影](https://www.capella-observatory.com/ImageHTMLs/StarFields/OrionWideField.htm)和[冬季比利牛斯山观测站 APOD](https://apod.nasa.gov/apod/ap080125.html)的文字资料，核对银河、亮星、山脊与地平辉光的关系。参考原图未能读取，未做曝光或像素级对照。保留六等星以内的星表，未叠加摄影长曝光可见的大量暗星。

## 数据与许可

- `public/assets/gemini/stars.6.json`、`mw.json`、`constellations.lines.json` 来自 [d3-celestial](https://github.com/ofrohn/d3-celestial)，按项目提供的 **BSD-3-Clause** 许可记录，待统一汇总至 `docs/CREDITS.md`，保留作者版权声明、许可条件和免责声明。未加载 starnames.json。
- [IMO 2026 流星雨历，第 20 页](https://imo.net/files/meteor-shower/cal2026.pdf#page=20)供辐射点及速度参考。[NASA 双子座流星雨](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/)供母体与活动季节参考。为交互调整了可见频率，未模拟实测每小时数量。未使用外部照片、品牌贴图或录音。
