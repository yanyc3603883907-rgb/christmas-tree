# 任务：豆包客厅 · 待机实况与进入（tree-doubao-preview）

你负责的目录：`src/trees/doubao/`、`public/assets/doubao/`、`shots/tree-doubao/`
先读 docs/ARCHITECTURE.md「待机实况（preview）与进入关卡」一节。
1. 默认导出 `supportsPreview: true`。`ctx.mode === 'preview'`：**从屋外雪夜看进客厅的窗**——镜头在室外，雪落在窗台和镜头前（近处雪花虚化），窗框里是温暖的客厅：壁炉火光闪动、圣诞树彩灯闪烁、豆包在屋里做自己的事（待机动作：坐在沙发上、烤火、看书轮换），窗玻璃有冷凝和雪光反射，室外是蓝调的冷色、室内是 2700K 暖色，强烈的冷暖对比。环境声：室外风雪声 + 隔着玻璃隐约的壁炉噼啪与八音盒。
2. `enter()`：镜头连续地穿过窗户/推门进入室内（约 3 秒），落到游戏第三人称机位，然后开始原有流程。不黑屏、不重载。
3. poster：`?tree=doubao&preview=1` 截图 → 1688×780 → `public/assets/doubao/poster.jpg`（≤300KB），与待机第一帧同机位。
