# Google Gemini · 双子座流星雨

**让观众先看到一颗星，最后才认出 Gemini。** 流星的尾迹消失后，树梢有一小块光还留着。四个向内凹的弧面逐渐清楚，蓝紫只从里面流过一次。相机别急着跟过去，给眼睛一点追上它的时间。

> 2026-12-12 · 资料核对稿。已查 Google 官方片页、Google Design 的形状与动效说明、广告转录及带时间的自动分镜。未取得可播放的画面和音轨，**实看 0 部，实听 0 部**。第 4 节的原片时间码可用于回看，来自分镜索引，切点、画幅、焦段、音画同步与逐帧色值待核。所有 three.js 参数均为本作建议。

## 1. 视频清单与查阅区间

| 编号与官方视频 | 时长 | 本次核对的资料范围 |
|---|---:|---|
| G1 [Google's newest and most capable AI ｜ Gemini](https://www.youtube.com/watch?v=jV1vkHv4zq8) · Google | 约 04:34 | [Launchscene 分镜](https://launchscene.app/v/gemini-google-s-newest-and-most-capable-ai-gemini) 00:01–00:08、02:21–02:32、04:22–04:34。访谈、蓝色结构、星场、字标。 |
| G2 [Google – Welcome to the Gemini era](https://www.youtube.com/watch?v=_fuimO6ErKI) · Google | 约 01:00 | 已核发布说明和[同名片目时长](https://www.metatube.com/en/videos/551395/Google-Welcome-to-the-Gemini-era/)。起止镜头待核。[口述影像版](https://www.youtube.com/watch?v=u8HK5GEt9KY)供复核，未重复计数。 |
| G3 [Dream Job ｜ Google Pixel SB Commercial 2025](https://www.youtube.com/watch?v=-7e6g11BJc0) · Made by Google | 02:06 | [Google 片介](https://blog.google/products-and-platforms/devices/pixel/pixel-ad-dream-job-gemini-live/)和[影评](https://mbloom1501.substack.com/p/humanizing-the-machine-the-emotional)覆盖厨房练习、育儿回忆和离家段。精确切点待核。 |
| G4 [Google Pixel 10 With Gemini Live ｜ Impressive](https://www.youtube.com/watch?v=h-XbeLZag-k) · Made by Google | 00:31 | [美版 30 秒广告转录](https://adinception.com/commercial/google-electronics-phones-google-pixel-10-with-gemini-live-impressive-commercial-ad-creative-united-states-h-xbelzag-k) 00:00–00:25，旁白、用户发问、助手接话。与线上版末秒差异待核。 |
| G5 [Gemini Live's biggest upgrade yet, powered by Gemini 3.1 Flash Live](https://x.com/i/status/2037190629999206673) · Google Gemini | 约 00:57 | [自动分镜](https://launchscene.app/v/gemini-live-google-gemini-gemini-live-just-got-its-biggest-u) 00:00–00:20、00:29–00:45。实景手机、标题卡、波形和转录。片名沿用索引。 |
| G6 [Google's biggest visual evolution in a decade, built around energy](https://x.com/googledesign/status/2130086786558992666) · Google Design | 约 00:50 | [自动分镜](https://launchscene.app/v/google-what-does-it-look-like-to-design-google-for-the-ai) 00:09–00:15、00:38–00:42，重点为四角星与下一画面的衔接。[设计团队原文](https://design.google/library/google-ai-era-visual-identity)可对照。 |

G3、G4 时长来自 [Made by Google 频道片目](https://digitalcreators.jp/en/channel/en/UCIG1k8umaCIIrujZPzZPIMA/popular-videos/)。G3 另有[赛事 60 秒剪本](https://www.marketingdive.com/news/ad-tracker-super-bowl-lix-marketing-campaigns/730932/)，勿把两个版本的时间相加。G5、G6 的秒数按索引取整。

## 2. 色彩

**先区分版本。** [2025 年 7 月移动图标换版记录](https://9to5google.com/2025/07/04/gemini-icon-android-iphone/)显示，较早的蓝紫系后来改用 Google 四色，右侧仍偏蓝，尖端也更圆。G6 记录的是四色星。依[美术总纲](../ART-DIRECTION.md)取早期蓝紫配色，借鉴新版的收放节奏。没有证据表明蓝紫版曾按下文指定方向或秒数扫光。

[Google Design 对 Gemini 的说明](https://design.google/library/gemini-ai-visual-design)将渐变写成有方向的光，行进端集中、近乎不透明，后缘扩散。另一篇[设计说明](https://design.google/library/google-ai-era-visual-identity)提到升亮时会向邻近色相偏移。把亮蓝推向青，把暗蓝过渡到紫，可以保住饱和度与方向感。

| 参照与变化 | 本作 sRGB 起始值，取样待核 | 建议的画面面积与观感 |
|---|---|---|
| G1 暖暗访谈 → 黑底蓝片 | 木墙 `#835337`、衣料 `#42688E`、图形蓝 `#578BFA`、背景 `#080A10` | 室内暗／中／亮约 45／45／10。切到图示后约 80／16／4。暖色留给回忆和有人迹处。 |
| G5、G6 黑底与渐变 | 近黑 `#07090E`、文字 `#F3F6FD`、靛 `#525FD2`、亮蓝 `#79BAFF` | 大片中性背景让小面积彩色承担反馈。只允许一道光成为当前焦点。 |
| 雪山常态 → 树顶 | 天顶 `#05070F`、地平线 `#16243B`、雪影 `#405676`、雪脊 `#9CB6CE` | 暗／中／亮约 79／19／2。雪偏冷但有灰。流星核心 `#F2FFF9`，白绿余迹 `#BEEADB`。 |
| 单次 sparkle | 尾端紫 `#9469DF` → 中段蓝 `#4D82F4` → 前缘青蓝 `#91D6FF`，极小白芯 `#F7FAFF` | 彩色只在星内部，连光晕小于屏幕面积 0.5%。结束后恢复冷白。 |

## 3. 字体与版式

[Google Sans 项目](https://github.com/googlefonts/googlesans)说明它基于几何无衬线传统。圆形较完整，字腔开阔，标题不用力挤窄。Google Design 已将 Google Sans Flex 作为后继主字体，现有 [Google Fonts 下载页](https://fonts.google.com/specimen/Google+Sans+Flex)和 [OFL 文件](https://github.com/google/fonts/blob/main/ofl/googlesansflex/OFL.txt)。品牌字标仍有单独绘制的曲线，广告的每一行字幕用字待核。

- **对照版。** 1280 × 720 上，Google Sans Flex 500，主标题 44/50 px，字距 −0.02em。功能说明 22/30 px，400，常规字距。用 Gemini、Gemini Live 的大小写，短标题居中，第二行白色，第一行仅一个蓝色关键词。左右各留至少 22%。
- **游戏版。** 英文若需出现，直接用现有 [Inter](https://fonts.google.com/specimen/Inter) 500，32/38 px，−0.015em。中文场名用 Noto Serif SC 400，28/40 px，0.06em。不要为了仿界面向山顶加一组标题。临时观测读数才用 IBM Plex Mono 11 px、0.20em。
- **留空。** 星空占屏高 64–72%。首次提示留在雪面负空间，最多一行。树梢上下各 10% 屏高禁排文字。引导消失后只保留外壳原有滚轮点。

## 4. 镜头与剪辑

以下是**可回查的自动分镜描述**，焦段和机位是为对应空间关系拟定的试拍值。按 16:9 横屏、36 mm 等效画宽换算，three.js 使用垂直 FOV。近轴拍平的图形可以直接用正交相机。

| 原片时间 | 资料记录的构图与剪辑 | 在山顶如何摆机 |
|---|---|---|
| [G1 00:01–00:08](https://www.youtube.com/watch?v=jV1vkHv4zq8&t=1s) | 暖墙前蓝衣受访者，左下出现蓝白信息条，随后换为更紧的人脸景别。 | 学主体和背景的冷暖分离。取 65 mm / 17.7°，与近枝同高，前方雪晶清晰，远处灯点轻虚，硬切一次到枝尖。 |
| [G1 02:21–02:32](https://www.youtube.com/watch?v=jV1vkHv4zq8&t=141s) | 黑底蓝菱片和细线形成几组不同尺度的立体分枝，先有中间的大结构，右侧再补小结构。 | 固定视点，约 50 mm / 22.9°，树冠置于 x=0.43。用远中近三层枝梢的反光先后显形，留出右侧空场。 |
| [G1 04:25–04:34](https://www.youtube.com/watch?v=jV1vkHv4zq8&t=265s) | 蓝白星场拉出横向流动，粒子聚成 Gemini 字样，散开后重组为 Google。索引对相机前进或后退的文字与标签有冲突，方向待核。 | 先用 28 mm / 39.8° 固定山脊。远星锁在无穷远，让近处冰晶产生视差。只借用由散到聚的逻辑，终点是一颗星。 |
| G5 00:00–00:02、00:08–00:19 | 户外地面失焦，手机界面清晰，蓝色从下方升起。后段正视手机居中，转录和波形同场，收黑。 | 前一段以 50 mm 近景拍雪枝，后一段 35 mm / 32.3° 锁机。树梢稳定后才让第一缕光沿枝由下到上。 |
| G6 00:10–00:15 | 黑场里中央符号换状态，约 00:14 四色四角星发亮放大，交给正中手机，背景点阵仍在微动。 | 保留同一视觉中心。星顶放在 (0.53, 0.30)，星扩张时不推镜。下一拍让内色退掉，后方夜空保持连续。 |

G1 索引约 114 段，均值 2.4 秒。G5 约 14 段，均值 4.1 秒，1–2 秒标题对上 9–14 秒演示。G6 约 38 段，均值 1.3 秒。自动分段可能把同镜内文字变化算成切镜。游戏采用 G5 的长停留，反馈才用 G6 的短时变化。手持、小滑轨和航拍器材均待核。

## 5. 动效语言

**形状有一手依据。** Google Design 明确说明四角星由四个相邻圆之间的负形产生。在局部坐标 −1 至 1 的正方形内，把半径 1 的圆心放在四角。满足 `length(1.0 - abs(p)) > 1.0` 的中央区域就是四个内凹弧之间的星。实际 shader 应先限制在方框内，用 `fwidth` 抗锯齿，小尺寸时留 1 px 圆钝尖端。

**运动有方向。** 同篇资料说明语音可用径向波纹，功能提示可用渐变条和图标展开。把这些规律压进树顶的一个动作，别将不同功能的演示全叠在星上。以下为游戏时间。

| 触发后 | 外轮廓 | 内部色场 |
|---|---|---|
| 0–0.16 s | 枝梢出现 2 px 冷白光，轮廓暂不可辨 | 前一颗流星已经熄灭，周围雪亮度不动 |
| 0.16–0.54 s | 尺度 0.48 → 1，缓出，无旋转 | 光从左下入，投影到右上方向。前缘过渡宽约星径 6%，后方拖尾宽约 34% |
| 0.54–0.96 s | 保持固定，避免观众追着边缘看 | 青蓝亮边穿过中心，随后留下蓝和较淡的紫。只移动取色坐标，不转整个贴图 |
| 0.96–1.64 s | 尺度 1 → 0.78，退回普通星点 | 色度逐渐归零，光晕半径收至 0。该轮不再重复 |

轮廓用 `cubic-bezier(.22,1,.36,1)`，内部光程用平滑 S 曲线。色标先转至线性空间，和场景光合成后仅做一次显示转换。G1 的字标聚合、G6 的星形接镜是两种落款，本作保留后者的单次聚焦。

## 6. 声音

G1 自动索引给出访谈、旁白和约 99 BPM，节拍待核。G3 的影评描述轻缓钢琴、厨房里的犹豫和助手温和的回应。G4 广告转录标出片头摇滚贝斯和鼓、约 00:15 人物发问、00:20 助手答、00:25 和声回到前景。可见不同片种的音乐跨度很大。风声、底噪、停顿长度及实际乐器尚未试听。

本作只让风给山脊定方位。第一颗流星不配同步音效，星形聚起前把风压低 3 dB，停 0.35 秒，随后用原创玻璃泛音轻触一次，起音 55 ms，余音 1.8 秒。不要把远处流星配成从耳边飞过的物体，也无需一位助手来解释星空。

## 7. 质感与细节

G3 的文字资料分出自然暗光的现实与带颗粒的回忆，G1 的图形段重在清楚的边界。游戏把差别留在雪和天空之间。雪面 roughness 0.84，树针 0.63，树梢冰壳 0.24。近景压出风纹和少量破损针叶，远星保持定位稳定。大面积深蓝用约 0.5/255 的静态抖动减色带，避免每帧随机闪烁。光晕只影响亮芯，尖端和凹弧仍需清晰。

## 8. 本场禁忌

避免直边菱形、五角星、正负形颠倒、四角星像风车自转、整片天空持续蓝紫呼吸。勿将每颗流星都做成商标。避免让常驻聊天框、霓虹地平线和强镜头光斑争抢叙事。四色图标在新版有依据，本场按早期配色取舍。

## 9. 给这棵树的 10 条可执行建议

1. 按 16:9 从 28 mm / 39.8° 起，机高 1.45 m，雪脊落在 y=0.70，树顶放在 (0.53, 0.30)。超宽屏锁垂直视角并延展两侧。
2. 前 4 秒只让近处枝梢横移约屏宽 0.4%，远星完全不随相机平移。手指触屏立即交出方向控制。
3. 流星试设为 0.22–0.48 秒划过 7–16°，最亮点放在行程 55% 处，尾迹再衰减 0.24 秒。首批三颗之间分别空 2.4 秒和 4.1 秒。
4. 将最后一条流星的方向延长至树顶附近，实际末端距树顶至少 4°，留 0.35 秒黑场呼吸，避免看成光线击中树。
5. 用四圆负形生成树梢星，目标直径 `clamp(22px, 4.6vh, 54px)`。以 24 px 和 48 px 尺寸检查四条内弧无毛边、不粘连。
6. 按第 5 节 1.64 秒时间线做单次扫色。用场景级布尔值锁住触发，切回前台、调整窗口和玩家转身都不应重播。
7. 把树梢独立放进发光遮罩。初调 bloom 阈值 1.15、强度 0.18，光晕最远不超星径 1.6 倍。低档直接用一层软透明片。
8. 中文场名 Noto Serif SC 400、28 px、0.06em。0.65 秒向上移 5 px 并淡入，停 1.4 秒，0.45 秒退净。第一颗流星前清空文字。
9. 泛音只在色场穿过中心时触发一次。玩家静音时保留聚光和余辉的完整时序，不以声音作为通关条件。
10. 用横屏 844 × 390 和 1920 × 1080 检查静止、扫光过半、退色后三帧。减弱动态模式取消位移和扫光，改为一次 0.6 秒的淡入淡出，仍只出现一颗星。
