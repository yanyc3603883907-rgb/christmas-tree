# 光在路上 · tree-gpt-r2

直接玩用 `/?tree=gpt`。待机用 `/?tree=gpt&preview=1`，轻触空白或胶囊进入。输入「在那里创建一个黄色圆圈」和发送由片头自动演示。每个可玩段都等玩家选择下一句，点第一个建议可以一路到祝福。也可以输入中英文指令。只在本地按关键词匹配，思考文字是事先写好的短独白。

## 画面与实现

- 看过 `F:/_vtmp/cg/sheet_01.jpg` 至 `sheet_04.jpg` 的分镜后，参照短片说明、手写引擎、场景和配乐工程。按年份卡大块纯色的 JPEG 众数取绿 #1BB47E、橙 #F35C2D、蓝 #3666F8、紫 #8B4BF9、墨 #0D0D0D。字体为短片的 Geist 和 Geist Mono 拉丁可变子集，版权与 SIL OFL 1.1 见 `public/assets/gpt/fonts/OFL.txt`。中文回退到设备字体。
- `paper.js` 管排版、字体、共享渲染器。Canvas 2D 画在不透明底上，原样传到一个正交全屏平面，保留外壳切树时的 WebGL 快照。渲染器全局状态不变。待机限制画面更新频率，静止的轨道读数在提示淡出后只随输入更新。视口变化先释放旧尺寸的纹理。已移除第一版房间、玻璃球、遮罩和烘焙图。
- `frames.js` 管胶囊、年份和章节卡、日月、118 光年、彩蛋与片尾。`crystal.js` 负责生长。`sky.js` 负责投影、拾取和颗粒收拢。星点先移动到三角网格，再以各自的相位闪烁。树顶的大黄点始终由 HIP 45075 这条记录生成。
- `index.js` 管调度、手势、资源释放和通关。`dialogue.js` 与 `style.css` 管输入、建议、可展开独白、软键盘与照片。双击非控件区显示 PNG，保留画面与胶囊，省去建议和思考按钮，可点保存或尝试长按。右下角为外壳留出 72 px。章节切换与彩蛋用整屏演出，结束后再显示交互栏。片尾打完 Merry Christmas. 回传一次 yellow-circle。
- `sound.js` 使用 ctx.audio 的 music / sfx。D 大调，120 BPM，八分音符步进，星空和结尾抽去鼓点。试听了参考工程 score.wav 的片段及合成器的离线渲染 `r2-audio.wav`。后者是 5 秒试听样本，不参与运行时加载。

## 玩法和资料边界

1. SOL 中沿椭圆拖动地球，左右拨黑色北极点调节倾角。以北纬 30° 的几何时角计算昼夜，忽略折射、太阳半径和轨道偏心。0° 时全年各 12 小时。NO WINTER 指倾角引起的季节变化消失。
2. LUNA 中太阳在左，月亮到最右侧进入模拟地影。亮面用圆盘裁剪与投影明暗界线构造。轨道为示意，未按比例。沿用第一版 astronomy-engine 的满月时刻，北京时间 2026 年 12 月 24 日 09:28。月食独立演示，不能拿这个日期预测月食。
3. TERRA 中向下变冷，向右增加水汽，松手后原晶体下落。参考 [Libbrecht 的雪晶形态图](https://www.snowcrystals.com/morphology/morphology.html) 做定性分区。−5 °C 高湿偏针晶，−15 °C 高湿偏枝晶。没有求解水汽扩散或真实天气。
4. ASTRA 复用 `gemini/stars.6.json`，赤道坐标立体投影，东在左，按视口平移让大熊座 τ 入画。点击或划过星点连线，可清空重画。沿用第一版 [HIP 45075](https://simbad.harvard.edu/simbad/sim-id?Ident=HIP+45075) 的视差 27.6487 mas，3261.56 / 27.6487 ≈ 117.96 光年。1908 年 12 月 26 日是借里尔克第十封信落款写的文学日期，测距无法精确到某一天。
5. 七项发现分别是地轴归零、月全食、地照（月牙）、草莓、1979、1908 / 里尔克和 Sora。保留 `gpt.finds` 本机记录。Sora 是原创几何拼贴动画，不调用视频服务。

## 调试与截图

使用 `/?tree=gpt&act=sol`、`&age=1.2` 或 `__debug.goto('sol',1.2)` 定格，`__debug.freeze(false)` 恢复。可用 `__debug.send('草莓')`、`__debug.state`、`__debug.layout`。从真实待机开始请用 `__debug.shell.enter()` 同步收起外壳。定格彩蛋不写入发现计数，实际游戏通过手势和输入发现。

截图在 `shots/tree-gpt/`。以下名称默认后缀为 .png。

- 待机和开篇有 poster-source、preview、r2-shell、intro、circle。poster.jpg 取无外壳的 poster-source 首帧，1688×780，65146 字节。
- 四章有 sol-card、sol、luna-card、luna、terra-card、terra、astra-card、astra。连线与结局有 constellation、triangle、tree、end。
- 彩蛋和其他状态有 zero、eclipse、crescent、berry、hung、1979、2026、1908、sora、thinking、photo。
- 尺寸检查有 wide-sol、wide-end、wide-tree、portrait、portrait-sol、portrait-tree、portrait-end。compare-r2.png 左列取短片联系表，右列为同类构图的实际游戏截图。r2-first、r2-second 是早期迭代过程图，第二轮从待机调试跳转时仍叠有外壳标题。最终单场景图按正式游玩状态拍摄。

## 验收

- Windows 下使用 `npx.cmd vite build --outDir shots/tree-gpt/.ready --emptyOutDir false`。未改共享配置，构建输出留在本任务目录。全站有大于 2000 kB 的块提示。首轮看开场和轨道，第二轮看玩法和外壳，第三轮修正旋转时旧画面被拉伸、叠字和色块，第四轮调了大标题字距与短屏边距。可用 r2-sizes.png、r2-cuts0 至 r2-cuts2 和 r2-final-type.png 查迭代细节，第四轮单图优先。
- 常规截图用 `node tools/shot.mjs "/?tree=gpt&act=tree" --out shots/tree-gpt/tree.png --wait 2400`。本机默认 Chrome 连接重置，开发页首轮报过 404，之后改用项目已有的 tools/blender/gpt/pipe.mjs 与 .ready 文件验证。并行开发期间共享的开发服务器也出现过导航超时。最终用 PowerShell 设置 `$env:NODE_OPTIONS='--import=./shots/tree-gpt/vite-preview.mjs'`，在构建包上重跑原有的 `node tools/shot.mjs` 成功，见 r2-production.png。还可直接执行 `node shots/tree-gpt/check-r2.mjs`，以相同的本地无头 Chromium 适配器读取构建包，不依赖开发服务器。设置环境变量 `R2_FRAMES` 为用空格隔开的场景名可批量截图，`R2_LISTEN=1` 生成试听文件。测试适配器只用于隔离的本机内容。
- 通过触摸开始、鼠标拖动和输入回车跑了全流程。逐项断言公转、倾角归零、月食、−5 °C 高湿、星座连线、yellow-circle、双击图像解码及七种发现。共享渲染器统计为 1 个绘制调用，2 个三角形，1 张纹理。另看过 844×390、720×405、640×360、880×396 和 390×844。高画质测试适配器曾在空白文档读 localStorage 时报告权限错误，普通流程不依赖该注入。
- 尚未在微信、Safari、安卓真机上验证软键盘、图片保存、音频解锁和持续帧率。无头 SwiftShader 在不同轮次约 8–26 fps，未达到 30 fps，不能作为手机验收依据。系统字体、刘海安全区和浏览器对小数间距的支持会影响排版。旧版截图和临时构建可能仍在 shots 目录中，以本清单为准。
