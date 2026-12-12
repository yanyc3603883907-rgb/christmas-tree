# 任务：开篇信件（shell-opening）

你负责的目录：`src/shell/opening/`、`src/assets/fonts/`、`tools/subset-fonts.py`、`shots/shell-opening/`

## 接口
`src/shell/opening/index.js` 导出：
```js
export async function playOpening({ root, audio, seen, onFirstTap }) // 播完 resolve
```
- `root`：外壳 DOM 层。`audio`：core/audio.js。`seen`：是否看过（看过则 1 秒后右上角出现极小的「跳过」）。
- 第一次轻触时**同步**调用 `audio.unlock()` 和 `onFirstTap()`（安卓会进全屏锁横屏）。
- 结束时自己清理 DOM，resolve 后外壳显示 hub 和滚轮。

## 内容（一字不改，标点照抄，「陷人」是原书印法，保留）
> 我很高兴，简捷地说，是因为你经受了易于陷人的危险，寂寞而勇敢地生活在任何一处无情的现实中。即将来到的一年会使你在这样的生活里更为坚定。
>
> 永远
>
> 你的：
> 莱内·马利亚·里尔克

之后的落款：先出现「巴黎，一九〇八年圣诞节后第二日」，停留后它溶解，原位置浮现「二〇二六年，圣诞节后第二日」。（这封信原文就写于 1908 年 12 月 26 日，作品在 2026 年 12 月 26 日发布——这个对照是整个开篇的高潮，要给足时间和留白。）

## 视觉与节奏（横屏）
1. 纯黑。约 1.2 秒后，中央出现极小的一行「轻触」（宋体，字距大，呼吸式明暗）。用户轻触 = 解锁音频。
2. 一张纸从黑暗中被「照亮」：不是弹出卡片，而是像台灯慢慢亮起——纸面占满屏幕或一个大版心，暖白 #efe9df，带纸纤维纹理（canvas 程序化噪声生成，非外链图片）、轻微的不均匀光照（左上侧光，右下暗角），细微的纸张起伏阴影。
3. 正文用**竖排**（writing-mode: vertical-rl），从右往左，像书页一样——横屏下竖排的中文信件非常好看。思源宋体 Light，字号约 18–20px（按屏高自适应），行距宽松。逐句出现：每句以墨水渗开的感觉显现（opacity + 轻微 blur 4px→0 + 墨色由浅到深），句与句之间停顿 1.2–2 秒。轻触可加速到下一句，但不要跳过整篇。
4. 「永远」单独一列，出现前停顿更久。「你的：」与署名稍小、偏下、偏左（信件落款习惯）。
5. 落款日期出现在最左列底部，用更小的字。1908 → 2026 的转换：旧日期的笔画像墨迹被水晕开后淡去，新日期从同一位置浮现。
6. 结尾转场：纸上的文字（除「永远」二字外）逐个化为细小的雪粒/墨点飘落（canvas 粒子，采样文字像素），纸张光线熄灭，「永远」最后淡出，进入夜色——下雪的黑夜（hub 会接手，你只需淡出到 #050507，最后 0.8 秒可以叠一层轻雪粒子过渡）。
7. 全程 45–70 秒（不加速的情况下）。

## 声音（Web Audio 合成，不要外部音频文件）
- 轻触后：极低的房间底噪（粉噪声低通，非常轻），偶尔一声纸张摩擦（噪声 + 带通包络）。
- 每句出现时一个柔和的钢琴音（加法/FM 合成近似钢琴，带长衰减与轻混响——用 ConvolverNode + 程序化生成的脉冲响应），音高取 D 大调五声音阶，整体像一首不成曲的慢旋律。
- 「永远」出现时一个低八度的和弦。1908→2026 时一声极远的钟（合成钟声，非谐波泛音）。
- 所有声音走 audio.bus('music') / audio.bus('sfx')。

## 字体子集化
- 源字体在 `tools/fonts-src/`：NotoSerifSC-Light.otf、NotoSerifSC-Regular.otf、EBGaramond.ttf、JetBrainsMono.ttf、IBMPlexMono-Regular.ttf、IBMPlexMono-Light.ttf、Inter.ttf（均已下载，OFL 许可）。等宽字体用 IBM Plex Mono（不是 JetBrains Mono），另生成 Inter 的 Latin 子集 → src/assets/fonts/inter.woff2，声明为 'Inter UI'。
- 写 `tools/subset-fonts.py`（用 fontTools，已安装）：
  - `letter`：只含开篇用到的字 → `src/assets/fonts/letter-serif-light.woff2`（应只有几十 KB）。
  - `ui-serif`：扫描 `src/**/*.js` 中所有中文字符 + 常用标点数字 + 常用 3500 字的前 1000 个高频字 → `src/assets/fonts/ui-serif.woff2`（Regular）。
  - `mono`：IBM Plex Mono（Regular+Light）的 ASCII 子集 → `src/assets/fonts/mono.woff2`。
  - `garamond`：EB Garamond 的 Latin 子集 → `src/assets/fonts/garamond.woff2`。
- 在 `src/shell/opening/fonts.css`（被 index.js import）里声明 @font-face：'Letter Serif'（开篇专用）、'UI Serif'、'Mono'、'Garamond'，用相对路径让 Vite 打包。全局令牌 `--serif` 里写的是 'Letter Serif'，请让 'UI Serif' 也可用（在你的 css 里覆盖 `:root{--serif: 'UI Serif', ...原有回退}`，`--mono` 同理换成 'Mono'），开篇内部单独用 'Letter Serif'。
- 运行脚本生成字体文件。

## 自测
- `node tools/shot.mjs "/" --tap 422,195 --seq 8 --interval 4000 --wait 1500 --out shots/shell-opening/flow.png` 连拍检查全流程。
- 竖屏降级 `--size 390x844` 也截一张（竖排在竖屏也应可读）。
- 桌面 `--size 1440x900`。
- 美术自检：像不像一本真书的一页在夜里被台灯照亮？字距、行距、留白是否从容？有没有任何廉价感（渐变按钮、过亮的白、生硬的动画）？
