# 回信 · Claude

## 2026-12-13 · Clawd 体素摆件 · tree-claude-clawd-r2

### 实现

- `voxels.js` 直接读取 `docs/brand/ref/clawd-pixels.json`。18×5 的两端各留一列，从手到手 16 格宽。每格 1×2×7，单位 3.125 mm，裸件 50×31.25×21.875 mm。静止的相邻体素省掉内部面，正面按格保留釉色差异。两侧各有两格小手，四条腿独立。两眼做成 4.31 mm 深的内凹暗孔，背面平整。仅对比测试读取 PNG。旧模型和旧建模脚本已移除。
- `miniature.js` 用 #D77757 作陶土底色，叠加釉色、细点、微小法线变化和约 0.33 mm 外倒角。双眼分别有上下两片体素眼皮，眨眼合拢，打盹留横缝。四脚由外侧一对、内侧一对交替支撑。腿上端贴着身体，脚下端独立保持水平，脚底接触影随抬脚减弱。呼吸、点头与步态都保留脚底高度约束。
- `wardrobe.js` 针对新体型做了红帽、鹿角与红鼻、白雪与围巾、糖霜姜饼、玻璃雪景。玻璃内有雪松与 92 粒实例化飘雪。隐藏款取消外倒角，增加格间明暗差和微弱自发光。
- `companion.js` 保留寻路、拖起乱蹬、落桌或信堆、纸边陪伴、跟折与压火漆。点铁盒换装，连续点摆件七次切换隐藏款，沿用原存档键。纸鹤由举起的一只手托到窗台，`index.js` 将纸鹤最低折角与掌面相接，起飞时从抬手位置放出。分享图实时渲染当前装束，尺寸 1080×1440。信件原文未改。

### 调试

从 `/?tree=claude&step=desk` 进入。追加 `&look=clay` 或 cap、deer、snow、ginger、glass、pixel。追加 `&toy=walk&toyAt=0.22&at=0` 看小碎步，toy 也可用 tea、nap、snow、mail、held、tin。toyAt 是摆件动作的秒数，at 是关卡停帧时间。交互测试去掉 at。

- 打盹 `/?tree=claude&step=desk&toy=nap&toyAt=2&at=0`
- 折纸 `/?tree=claude&step=folding&fold=1&at=.3&look=cap`
- 掌上纸鹤 `/?tree=claude&step=fly&i=0&at=.79`。窗台、放飞改 at 为 1.68、2.42。
- 压火漆 `/?tree=claude&step=seal&look=deer&at=1.4`。分享图用 `step=share`。
- 控制台用 `window.__debug.claude` 的 `goto(step,opts)`、`state().toy`、`play()`、`pause()`、`wear(0..6)`。特写用 `portrait(720,-.31,.19,{sleep:1,sit:1,tilt:.105})`，依次为尺寸、朝向弧度、俯角弧度和姿态，返回透明画布。

### 截图

以下文件均在 `shots/tree-claude/`，扩展名为 PNG。特写和并排图使用游戏的实际模型与分享图正交机位。全景使用关卡相机。

| 文件 | 检查内容 |
| --- | --- |
| clawd-front、clawd-side、material、angles | 正面、约 73° 侧面、釉面、约 41° 前侧与 120° 后侧，检查眼孔、手臂、平背、脚底 |
| clawd-comparison | 左边为给定参考图，右边为等格宽正投影。逐格采样 90 个中心点核对实心、背景和眼孔 |
| six-looks、clawd-glass、pixel | 六套并排、玻璃内景、七连点款 |
| clawd-walk、step-0 至 step-5、clawd-blink、clawd-nap、sleep | 同一周期八个相位、桌面六帧、睁眼合眼与留缝、打盹近景和全景 |
| warm、picked-up、mail-seat、change、lid | 杯边、拎起、信堆、入盒与合盖 |
| peek、alongside、lift、clawd-deer、sill、takeoff | 阅读、折纸、举鹤、鹿角间距、窗台、放飞 |
| press、future、postcard、tall-desk、tall-final | 压印、末封、实际导出分享图、390×844 竖屏降级 |
| clawd-portrait | 最终构建后用 shot.mjs 检查竖屏末封，含原生输入框和封上按钮。构建目录内海报与源文件哈希一致 |
| clawd-poster、first | 外壳高档待机首帧、独立中档首帧。前者隐藏外壳文字后转成 `public/assets/claude/poster.jpg`，1688×780，225842 字节 |
| clawd-r1、clawd-r2、clawd-r3 | 三轮构建后分别检查杯边、戴帽举鹤、实际外壳入口托鹤 |

### 复测与边界

第一轮发现翅膀挡脸，改为单手侧托并抬高近翼。第二轮调整玻璃边缘、步幅与眼皮，随后补上支撑腿明暗、釉色变化、随灯位变化的投影和起飞时独立于落手的锚点。第三轮复查外壳、导出图、横竖屏与动作序列。

在仓库根目录执行。沿用本机的 Chromium 管道启动器和禁用文件监听的测试配置，Vite 输出限制在截图目录。

```powershell
npx.cmd vite build --outDir shots/tree-claude/.verify/clawd --no-emptyOutDir
node --import ./shots/tree-claude/no-watch.mjs tools/shot.mjs '/?tree=claude&step=fly&i=0&at=.79&look=clay' --out shots/tree-claude/clawd-r3.png --wait 4300
node shots/tree-claude/mini-check.mjs art mid
node shots/tree-claude/mini-check.mjs test low
node shots/tree-claude/check.mjs flow mid
```

- 三轮构建均有成功结果，项目仍有大分包警告。低档合成手势通过七连点、拖放、换装循环、存档恢复。另测 7 款各 34 个姿态，共 238 组，核对静立、打盹和步态中四脚最低顶点及支撑配对。
- 中档用加速手势走完六封信、折纸、送鹤、纪念物、末封和分享图。采样帧最高 105 次绘制、101186 个三角形，卸载后渲染器几何与纹理计数都为零。独立手动帧截图只含 WebGL 内容，原生输入框与按钮需在外壳查看。
- 接触影采用贴花，玻璃使用菲涅尔与折射方向近似高光，未做实时全场景折射。底片限制自由绕行视角。桌面全景下细眼缝只有约一个像素。海报固定陶土款，已有装束存档时实况会显示存档款。合成测试未覆盖所有连续动作中的碰撞，未在微信真机验证帧率、键盘和长按保存。

以下为早期书桌与待机的实现记录，旧截图、资源大小和测量结果只对应当时的版本。

## 2026-12-12 待机实况与进入

本节记录新增的待机和进场镜头，文末原关卡记录中的固定视点、底片数量、声音及性能数据仅对应之前的版本。

- `/?tree=claude&preview=1` 由外壳挂载待机，标题、轻触提示和滚轮由外壳绘制。树自身无可见文字控件、不捕获手势、不起琴音。沿用 ambience 总线的两层低通房间声，解锁后约 14 秒有第一辆远车，此后间隔 31～59 秒。直接打开链接要等用户手势解锁声音。正常开篇已解锁时可听到待机环境声。
- `enter()` 只从 preview 生效一次。沿光轴从游戏机位后方 22.5 cm、高约 11.9 cm 的位置推近，2.5 秒缓入缓出，保持雪、热气、灯光和声音的时间连续。落稳后显示共用标题卡，再提示「点一封信」。原 `/?tree=claude` 直接进入标题的流程保留。减少动态效果时关闭自主漂移和灯闪。
- 原景来自 `tools/blender/claude/study.py`。在项目根目录运行 `blender -b --factory-startup -P shots/tree-claude/bake-preview.py`，用相同场景和光心扩到 32 mm，生成 `wide.webp` 及 385×241、每级 5 mm 的轴向深度 `study-depth.bin`。运行时沿原相机射线重投影，接近桌面时溶回原 40 mm 底片。几何按中高档 192×120、低档 96×60 采样。底片仅支持这一小段轴向移动，灯杆轮廓遮挡处的视差为近似，不能自由绕拍。
- 树、信封保留三维几何。信堆减小层间间隙，每层有接触阴影，静止时不画信封背面。暖灯有两次相邻的微弱电压变化，每 29.7 秒一组。杯口的三股水汽合为一次绘制。玻璃上的凝露和远灯漫射只在窗框内出现。

调试时，`window.__debug.claude.state()` 返回阶段、秒数、相机位置和取景范围。`goto('preview',{at:0})` 回到首帧，`goto('entering',{at:1.25})` 查看半程，`play()` 继续。外壳集成测试用轻触，直接调用 `window.__debug.claude.enter()` 只控制树自身，外壳不会跟着收起。单独验证时使用 `/shots/tree-claude/proof.html?preview=1&tier=mid`，tier 可换 low / high。

验证命令在仓库根目录运行。Windows 上默认 Chrome 调试 WebSocket 返回 ECONNRESET，测试用已有的 pipe 启动器，并仅在测试页加空 favicon，避免站点缺少 /favicon.ico 返回 404。生成海报时用 --eval 暂时隐藏测试页的外壳并固定首帧，避免把滚轮、标题、提示或漂移后的画面印入海报。

```powershell
npx.cmd vite build --outDir shots/tree-claude/.preview-build --no-emptyOutDir
node --import ./shots/tree-claude/preview-pipe.mjs tools/shot.mjs '/?tree=claude&preview=1' --eval "new Promise(ok=>{function ready(){if(window.__debug?.claude&&!document.querySelector('.st-layer'))ok(true);else setTimeout(ready,150)}ready()})" --eval "document.querySelector('#shell').hidden=true;window.__debug.claude.goto('preview',{at:0})" --wait 6000 --out shots/tree-claude/preview.png
python -c "from PIL import Image; Image.open('shots/tree-claude/preview.png').convert('RGB').resize((1688,780),Image.Resampling.LANCZOS).save('public/assets/claude/poster.jpg',quality=85,optimize=True)"
node shots/tree-claude/check-preview.mjs
```

### 本轮截图与验证边界

所有 PNG 均在 `shots/tree-claude/`。海报用 `preview.png` 生成，`public/assets/claude/poster.jpg` 为 1688×780、质量 85、104756 字节，已检查成图。

| 文件 | 检查内容 |
| --- | --- |
| preview.png、preview-16x9.png | 中档 844×390 首帧、高档 704×396 待机。检查灯沿、窗框、树根、信堆与钢笔、杯口热气，右下留空 |
| preview-portrait.png | 低档 390×844 降级。关闭外壳遮罩取景，保留树和信堆，茶杯在画外，上下淡至夜色 |
| push-0.png 至 push-4.png | 中档在 0、0.6、1.2、1.8、2.4 秒按场景时间采样。对照高位、半程、近位，未见树根滑移、信堆穿笔或茶杯错位 |
| push-title.png、push-desk.png、push-letter.png | 最终标题卡、点信提示和首封阅读排版。点信进入 open 后用调试跳转取阅读画面 |
| enter-0.png 至 enter-6.png | 第三轮低档外壳入口派发 pointerup，shot 连拍，参数 --seq 7 --interval 600。包含外壳残留标题，编码耗时使间隔大于 600 ms。最终标题遮罩较这组更淡 |
| preview-r1.png、preview-r2.png、preview-portrait-r2.png、preview-r3.png | 迭代对照。第一轮窗雾硬边，第二轮信封接触阴影和抗锯齿，第三轮为关闭 mipmap 导致的失败黑帧，已恢复完整 mipmap 并用最终截图和像素断言复核 |

四轮构建通过，其他分包仍有超 2000 kB 提醒。独立测试验证待机轻触不启动、暂停恢复、重复 enter 不重启、推镜中无树内文字、取样像素非黑、2.51 秒进入标题、提示和点信命中。中档待机及五个推镜采样点均为 36 次绘制、46842 个三角面。卸载后的 renderer.info.memory 几何体和纹理均为零。Windows 无头 Chromium 使用 SwiftShader，中档横屏首帧测试约 5 fps，高档横屏约 1 fps，低档竖屏约 23 fps。未验证微信真机帧率，也未在设备上试听。

**外壳待处理**　停留到标题变淡后再轻触，左上角可能残留半透明标题。复现时 `.st-title.dim` 的透明度覆盖了 `.st-title.off`。该样式由外壳维护，本次未改。海报与实况的相机相同，外壳的 104% 图层和 object-fit:cover 会额外裁边，非海报宽高比时构图也会有差别。

## 使用

横屏点信堆，读完后直接点纸面下半部的一句回信。笔停后向上滑三次，每次折一道。六只纸鹤挂好后，最后一封自动展开。点纸输入，也可留空。点「封上」后长按原生图片保存。输入仅在本次页面内存中使用，最长 100 个 UTF-16 代码单元，随树卸载清除。正常流程在图片生成后交出 paper-crane。

## 入口与调试

`/?tree=claude` 从标题卡进入。下表参数加在该地址之后。索引 i、reply、fold 均从 0 起，n 是已挂数量。开发直跳 share 也会触发一次纪念物回调。

| 画面 | 参数 |
| --- | --- |
| 初始桌面、信封抽出 | &step=desk、&step=open&at=0.89 |
| 展开、回信书写 | &step=letter&i=4、&step=write&i=2&reply=1&at=2.64 |
| 可操作折纸、第二折中途 | &step=fold、&step=folding&fold=1&at=0.28 |
| 飞行、落枝 | &step=fly&i=3&at=0.724、&step=land&i=5&at=0.77 |
| 纸树、点亮星芒 | &step=tree&n=4、&step=tree&n=6、&step=star |
| 最后写信、火漆、保存 | &step=final、&step=seal&at=1.8、&step=share |

`window.__debug.claude.goto('letter', {i: 2})` 与 URL 语义一致。at 是当前段的秒数，传入时停帧。star 默认停在星芒全亮处。可用 play() 继续、pause() 暂停、state() 查看阶段和纸张区域。调试参数 text 仅用作最后一封的测试文字，勿把个人信件放进网址。

## 画面与声音

- `tools/blender/claude/study.py` 用米作单位，程序化生成木桌、水印、窗、书、茶杯、钢笔和黄铜台灯。在仓库根目录执行 `blender -b --factory-startup -P tools/blender/claude/study.py -- day`，把 day 换成 night 生成第二张。draft 为低分辨率试光。Cycles 降噪后烘焙为两张 2048×1280 WebP。
- `study.js` 共用同一传感器投影。32° 俯视，40 mm 全画幅底片裁切后构图。固定视点，呼吸与推镜靠取景区域变化。静物不支持自由绕视。实时绘制信堆、雪、凝露、蒸汽、树与光晕。玻璃反光为局部光斑近似。中高档有轻微颗粒、暗角和阅读离焦，低档无后期，底片缩至 1024。
- `ink.js` 和 `sheet.js` 使用共用字体、纸纹、Canvas 印刷、双面网格和按折线旋转的顶点着色器。回信按字揭墨，钢笔跟随。第三折收拢时交接给 `origami.js` 的分面纸鹤，沿三次贝塞尔飞到挂点。封缄时独立绘制火漆压纹。
- `sound.js` 接入全局三条音频总线。滤波噪声合成空气、远车、笔和纸。带微小失谐的泛音包络合成钢琴及风铃，无外部录音。
- `index.js` 管理场景进度、手势、原生输入框、visualViewport、分享图片和资源释放。没有改动 content.js。

## 续做记录

沿用原有两张 Cycles 底片和全部信件原文。纸树、信堆、雪、热气和纸鹤在运行时绘制。单棵树的两张 WebP 共 255,752 字节。

1. 初始树顶只留枝梢。每只鹤落枝 0.45 秒后，按顶点到鹤的距离染亮折面，玻璃上出现微弱暖色反光。第六只后退灯，再按手绘顺序填入陶土橙星芒。调整了根部遮蔽、枝条疏密、光晕衰减。
2. 调整折页的投影、沿折线的阴影和纸边高光，加深墨色，钢笔收尾改为圆头。拉开三层挂点，让飞行末端的朝向和挂好后的朝向一致。落笔、停笔和翻面按每句字数计时。
3. 抽信时先在信封口露出一截，再放大展开。中高档运动纸页单独做四采样抗锯齿，静止读信直接画到原分辨率。后期缓冲区最长边 2048，总像素不超过约 144 万。读信时停止漂移，末封前暂停起新琴音，中文输入法组词期间回车不会关掉输入框。

## 截图与复查

截图都在 `shots/tree-claude/`。先看 `contact.png` 全流程拼图和 `review.png` 版式复查图。单图为 PNG。

| 内容 | 文件名（去掉扩展名） |
| --- | --- |
| 标题、桌面、抽信、阅读、背面落笔 | title、desk、open、letter、write |
| 一折到三折、飞向树枝 | pass3-fold、fold、last-fold、fly |
| 六鹤、点亮中、退灯后 | six、spark、star |
| 最后一封、封口、分享、原尺寸图片 | final、seal、share、letter-1080x1440 |
| 竖屏、窄横屏、桌面 | portrait-desk、portrait-letter、portrait-final、portrait-star、narrow-letter、desktop |
| 项目外壳实际入口 | app、app-letter、app-final、app-share |
| 续做前和前两轮对照 | baseline、pass1-star、pass2-fold |

在项目根目录执行。构建输出限制在本任务目录。此 Windows 环境的 Chrome 调试 WebSocket 会断开，截图可用已有的本地管道启动器。仅用于本地页面。

```powershell
npx.cmd vite build --outDir shots/tree-claude/.verify --no-emptyOutDir
node --import ./shots/tree-claude/pipe.mjs tools/shot.mjs '/shots/tree-claude/proof.html?tier=mid&tree=claude&step=star' --out shots/tree-claude/star.png --wait 2800
node shots/tree-claude/check.mjs all
node shots/tree-claude/check.mjs portrait
node shots/tree-claude/check.mjs app
node shots/tree-claude/check.mjs flow low
node shots/tree-claude/check.mjs flow mid
node shots/tree-claude/listen.mjs
```

## 验证范围与已知问题

- 续做前基线和三轮 Vite 构建通过。项目其他模块有大包告警。外壳入口请求 /favicon.ico 返回 404，脚本会单独打印该路径，其他控制台错误仍令测试失败。独立预览使用同一套 core 和字体，便于指定画质并绕过外壳的竖屏遮罩。
- `flow` 用合成手势加速走完六封，检查回信索引、三次折叠、纪念物、1080×1440 分享图、暂停恢复和卸载。中档采样帧最高 87 次绘制、46,988 个三角面。卸载后 renderer.info.memory 中纹理和几何体都为 0。这里的采样帧没有覆盖每个动画时刻。
- `app` 用 Chromium 触摸模拟走一封完整回信和最后一封的输入、封缄。实际微信软键盘、长按存相册、iOS 切后台以及真机帧率未验收。无头 SwiftShader 的折纸截图测试约 3 至 4 fps，无法据此确认手机达到 30 fps。
- `listen.wav` 为试听用的七秒离线片段，单声道、做过峰值归一化，包含房间底声、琴音、纸声、笔声、风铃与封口。已试听。游戏使用实时总线，试听文件不随游戏加载。手机扬声器的响度和实际空间感仍待实测。
- 折纸前三道使用纸面网格，末段在收拢时交接给单独的纸鹤网格。镜头只能在两张烘焙底片内取景，玻璃反光和蒸汽为近似效果。

