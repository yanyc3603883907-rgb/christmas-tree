# 选树滚轮、设置和雪原 · 第四轮增补

## 接口和入口

保留第三轮的硅胶轮面、压印 SVG、灯芯、细纹、圆肩、接触阴影、设置面板及雪原。收起时移除了 44 px 卵石。通过 `setVisible(true)` 显示半径 32 px 的薄边，`setVisible(false)` 只让入口透明，保留贴住右下角的 64 × 64 CSS px 指针区。滚轮收起后其余区域立即放行。通过 `setActive(id)` 记录当前树，防止重复进入。

本次续做期间，共享的 `src/main.js` 从 Hub 入口改成了 `createStage`。正式入口的待机画面由每棵树的 `supportsPreview` 决定。没有声明支持的树直接进游戏，此时第一帧实况便没有圆边。按住仍能换树。主程序、树、Stage 和 core 未在本任务内改写。原雪原 `createHub` 保留，另用 `qa-hub.js` 在截图构建中独立挂载。两条入口的截图分别标明。

## 手感与参数

- 按下时捕获第一根指针。弹簧采用 530 / 35，子步 ≤ 1/120 秒。材质在 180 ms 内按 smoothstep 从薄膜过渡至不透明，松手反向。减弱动效直接归位。手指下有轻微下沉和局部压痕。
- 半径取 0.46 倍屏高、190 px、0.62 倍屏宽三者最小值，844 × 390 下为 179.4 px。从正左往正上每 15° 一个扇区，按 registry 顺序排列。为让每个角度都能直选，六个图标常驻展开的弧面。两端图标向内收约 1.6°，选项边界留约 1° 回差。聚焦时图标放大 19%，热区按角度划分，不要求戳中线条。每次切项发一次 tick 和 6 ms 触觉。
- 移动超过 9 px 且进入 0.45R 到 1.08R 之间才允许选中。轻点、回到内圈、指针取消、失焦、原树、锁定项均不会选树。倒计时取北京时间的自然日，依据 registry 的 unlockAt。已收集项另刻一粒小点。
- 左上 45° 附近向外拉过 1.20R 出现「松开进入设置」，回到 1.14R 内取消。松手后设置保留在右下角，横屏宽约 46%。×、外部点击、Esc 或斜向右下甩回关闭。画质、音量、陀螺仪、触感、减弱动效、字幕和全屏沿用 core。重看开篇只清 seenOpening。致谢行等待项目总表。
- 键盘 M 打开，左右键或鼠标滚轮换项，Enter 确认，↑ 打开设置，Esc 退出。首次提示为「按住这里，选一棵树」，成功换树才写入 `trees2026.wheel.selected`。存储不可用时只在本页生效。
- Hub 使用两次绘制、两档本地雪原图、三层 GPU 雪、足印、门光及纪念物。标题在轮面展开时保持清晰，静置 6 秒后降至 30%，切换焦点时门光用 1.2 秒过渡。hide 后不渲染。

## 复查

PowerShell 在项目根目录执行。用 npx.cmd 避开本机 npx.ps1 脚本策略，输出限定在任务截图目录。原始 Chrome 连接出现 ECONNRESET，以下预加载脚本使用本机无头 Edge 与 SwiftShader。主入口采用 Vite 内联构建，测试页把 .qa 中回信和双子座的贴图、深度数据、星表转成 data URL，避开 file: 页面跨源限制，SW_HUB 选择独立雪原构建。修改代码后勿复用旧内联包。

```powershell
npx.cmd vite build --outDir shots/shell-wheel/.qa --no-emptyOutDir
node --import ./src/shell/wheel/shot-local.mjs tools/shot.mjs "/?tree=claude&unlock=all" --wait 3500 --out shots/shell-wheel/scene.png
node --import ./src/shell/wheel/shot-local.mjs src/shell/wheel/check.mjs
$env:SW_HUB='1'
node --import ./src/shell/wheel/shot-local.mjs tools/shot.mjs "/?skip=1&unlock=all" --wait 2500 --out shots/shell-wheel/hub.png
$env:SW_REUSE='1'
node --import ./src/shell/wheel/shot-local.mjs src/shell/wheel/check.mjs
```

`window.__debug.wheel` 保留 open()、close()、rotate(2)、openSettings()、setActive(id)、setVisible(bool)、hint()、destroy()。state 可看 mode、focus、active、radius、held、armed、pull、material 和 settled。现在 --tap 810,356 应当得到已收回的画面，定格展开图可用 `--eval "window.__debug.wheel.open()"`。

## 截图与验收边界

截图均在 `shots/shell-wheel/`。固定机位，检查横屏、竖屏与桌面的裁切，人影落地、穹顶与雪面、门光对位，以及扇面两端的图标和文字间距。没有独立旋转相机。

- 实况主入口触摸回归通过。game 为「回信」游戏中，game-held 为从透明热区按住滑到「双子座流星雨」的预览，game-switched 为松手后的双子座实况。检查了原树松手、跨树确认、收起与销毁。通过本地资产内联复测，未验证线上分发。
- 844 × 390 独立雪原入口。hub 为首次提示，edge 和 v4-3-hub 为轻点后的薄边。wheel 是按住未滑动，in-motion、doubao、claude、gemini、locked、whale 为一次连续手势经过的六个扇区。pull 为达到设置阈值，settings、about 是设置上下两段。
- 390 × 844。portrait-hub、portrait、portrait-settings 分别为收起、长标题、底部面板。
- 1440 × 900。desktop、desktop-wheel、desktop-settings、unlocked 分别为静置、鼠标按住、双栏设置、键盘切至全部开放的 GPT。桌面测试在隔离存档中模拟三件纪念物。
- v4-base 留存原三图标基线。v4-1 记录更换主入口后旧 setVisible 造成整层隐藏，v4-2 与 v4-2-stage 对比独立雪原和实况入口的轮面。更早的 before、round、review、baseline 属于前几轮历史。
- Vite 构建通过，有大分块提示。Edge 无头软件渲染不能代表手机 60 fps。微信、刘海屏、实际震动、音效听感、iOS 全屏降级和陀螺仪授权弹窗尚未在真机验证。未逐棵通关。

以 60 Hz、1/120 s 子步计算，展开弹簧在 150 ms 到达目标位移约 97.5%，183 ms 时约 100.4%，首个峰值约 101%。此为积分结果，实际显示受帧率影响。连续滑动、锁定项松手、拉回取消、设置开合、调整画质和触感、桌面滚轮与键盘确认、存储标记、销毁均通过独立 Hub 的自动化检查。

最后补测通过。game-switched 是松手后的双子座待机实况，仍可见薄边。点击画面后进入正式游戏，game-play 中圆边已消失，入口计算透明度为 0。
