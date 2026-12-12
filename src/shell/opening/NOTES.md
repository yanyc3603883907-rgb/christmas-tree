# 开篇信件

入口为 `playOpening({ root, audio, seen, onFirstTap })`。第一次抬指在同一次手势内解锁总线并调用外壳回调。等候时长不计入正文的 59.6 秒，切到后台会暂停计时。再点一次，用 0.68 秒读完当前段落，最多到下一个提示点。回访时右上角「跳过」在 1 秒后开放，首次手势直接点它也会解锁。结束时清除页面、声音、定时器及事件监听。

## 画面与节奏

- `letter.js` 是唯一的正文和日期来源。保留「陷人」与「〇」。`typeset.js` 按安全区测量横、竖版心。横屏第一句三列各 15 字，第二句两列。竖屏第一句在「危险，」后换列。日期末字落在同一底线上。
- `paper.js` 在 Canvas 中叠加多尺度纸浆、纤维、纸面弯曲和书脊的阴影。灯的遮光层随亮度退场。没有外链图。只在宽高比明显变化时重绘。
- `typeset.js` 的 `cues` 以首触为零点。两句分别从 3.3、12.5 秒起笔，21 秒落下「永远」，25.6 秒写「你的：」，27.2 秒署名。31.4 秒出现巴黎的旧日期，38.6 秒开始晕开，42 秒起浮现 2026，50 秒才散墨。最后只留下「永远」，画面收至 #050507。
- `snow.js` 在散墨前将实际字形一次栅格化，按 DOM 位置撒下笔画像素。系统或游戏开启减少动态效果时，保留文字与日期的停顿，去掉位移、模糊与粒子。
- `sound.js` 只接 music / sfx。粉噪低通、带通纸声、加法双弦琴音、D 大调五声、低八度和弦与带非整数倍泛音的钟。房间响应由两路不同的噪声衰减生成。无音频设备时仍可读信。

## 字体

在工程根目录运行 `python -X utf8 tools/subset-fonts.py`。需要 fontTools，压缩优先用 Python Brotli，缺失时用 Node 自带的 zlib。脚本只往 `src/assets/fonts/` 写文件。原 OTF 不完整时，自动查找 Windows 字体目录下的 NotoSerifSC-VF.ttf。其他机器可用 `--serif-vf 路径` 提供同款完整的可变字库。此机两份 OTF 的 CFF 表都被截断，本次使用系统 Noto Serif SC 可变字体固定到 300 / 400，未覆盖源文件。

- Letter Serif 只收 `letter.js` 中 82 个字符，保留竖排替换。UI Serif 取全站 JS 的汉字、常用标点、ASCII 与按 hz6763 频序选取的前 1000 个 GB2312 一级字。工程没有附单独的 3500 字频表。其他模块更改文案后应重跑脚本。
- IBM Plex Mono 的 Regular 和 Light 为两个静态字重，分别是 `mono.woff2` 和 `mono-light.woff2`，在 CSS 中同属 Mono。Garamond 与 Inter UI 保留 Latin 可变字重。
- `fonts.css` 只覆盖全局 `--serif` 与 `--mono`。开篇专用字体单列，Inter UI 只注册字体族。

## 自测与调试

启动 Vite，进入 `/`。首触后用 `window.__debug.opening.goto(35)` 按秒定位，或 `goto('wash')`、`goto('now')`、`goto('scatter')` 跳到节点。`window.__debug.opening.time` 读秒。调试定位不会重放越过的音符，完整声音从刷新后首触开始听。竖屏先点外壳「竖着看也行」。`?skip=1` 由外壳直接略过开篇。

```sh
npx vite build
node tools/shot.mjs "/" --tap 422,195 --seq 8 --interval 4000 --wait 1500 --out shots/shell-opening/flow.png
node tools/shot.mjs "/" --tap 422,195 --eval "window.__debug.opening.goto(35)" --wait 320 --out shots/shell-opening/1908.png
node tools/shot.mjs "/" --size 390x844 --tap 195,520 --tap 195,422 --eval "window.__debug.opening.goto(46)" --wait 410 --out shots/shell-opening/portrait.png
node tools/shot.mjs "/" --size 1440x900 --tap 720,450 --eval "window.__debug.opening.goto(35)" --wait 380 --out shots/shell-opening/desktop.png
```

## 截图

全部在 `shots/shell-opening/` 下。首两轮过程图另存 `iterations/`。

| 文件 | 核对内容 |
| --- | --- |
| `touch.png`、`seen.png` | 纯黑轻触、回访入口 |
| `flow-0.png` 至 `flow-7.png` | 首触后连续截取的灯光、正文、署名及落款 |
| `letter.png` | 第 30 秒的署名与留白，六个字体文件均通过浏览器加载验证 |
| `1908.png`、`wash.png`、`2026.png` | 旧日期、墨线晕染、新日期 |
| `ink.png`、`fall.png`、`forever.png`、`night.png` | 逐字成粒、熄灯、留字、转夜 |
| `portrait.png`、`desktop.png` | 390×844、1440×900 |

## 验证边界

- 已跑三轮构建和截图。第一轮实测发现全局 `#shell > *` 让透明加载层接收触摸。开篇改用层级 60，高于加载层 50、低于方向提示 100。开篇结束后屏幕中心仍可命中外壳的 `.tl-inner`，此处没有改外壳。
- Chrome 测试覆盖 320×568、375×812、390×844、667×375、844×390、932×430、1024×768、1440×900。检查了首触解锁、单次加速、竖屏入口、旋转重排、原文、回访首触跳过、自然结束后 DOM 和调试入口清理、进度记录。844×390 下正文 18.8px。用 Web Audio 离线渲染并试听了缩短间隔的纸声、单音、和弦、钟声片段。
- 本机默认无头 Chrome 的 GPU 子进程启动失败。验证使用项目原截图工具，临时通过 Node 预加载参数让 Chrome 在本地走管道与 SwiftShader，测试页指定空站点图标以免工程缺少 `/favicon.ico` 产生无关的 404。未改截图脚本和入口 HTML。截图工具在桌面、竖屏静态信页约 61 fps，延长连拍后打印的 15 fps 采样时已移交 hub。这些结果不能代表手机性能。
- 微信真机、iOS 音频策略、安卓全屏横屏锁定及手机扬声器听感仍需实机确认。
