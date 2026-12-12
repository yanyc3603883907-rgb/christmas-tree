# 任务：星舰 · 待机实况与进入（spacex-preview）

你负责的目录：`src/trees/spacex/director.js`、`src/trees/spacex/director/`、`public/assets/spacex/poster.jpg`、`shots/spacex-director/`
先读 docs/ARCHITECTURE.md「待机实况（preview）与进入关卡」一节，以及 src/trees/spacex/director 的 NOTES.md。
1. `src/trees/spacex/index.js` 默认导出需要 `supportsPreview: true`（这个文件你可以改这一行；lab 分发逻辑保持）。
2. `ctx.mode === 'preview'`：**Starbase 夜间实况**——用户原话「一张火箭发射基地的实况」。像 NASASpaceflight 的 24 小时直播镜头：几公里外的长焦固定机位（轻微热浪/大气扰动），夜色、钠灯橙、探照灯冷白、塔上的航空障碍灯闪烁、助推器立在发射台上（飞船尚未堆叠，与正式流程的剧情一致）、储罐偶尔排出白色冷凝雾、湿地水面倒影、偶尔有车灯在路上移动、远处海浪声与风声。可以在画面角落放极小的「LIVE」式时间码（D-DIN，本地时间换算成 Starbase 时间 CST），克制。
3. `enter()`：从长焦实况镜头连续过渡进正式流程第一幕——例如镜头缓慢拉开、转向 Mega Bay，大门打开，推进机库（megabay 幕）。约 3–4 秒，不黑屏、不重载。
4. poster：`?tree=spacex&preview=1` 截图 → 1688×780 → `public/assets/spacex/poster.jpg`（≤300KB），与待机第一帧同机位。
