# 任务：回信 · 待机实况与进入（tree-claude-preview）

你负责的目录：`src/trees/claude/`（content.js 只读）、`public/assets/claude/`、`shots/tree-claude/`
先读 docs/ARCHITECTURE.md 新增的「待机实况（preview）与进入关卡」一节。

1. 默认导出加 `supportsPreview: true`；`ctx.mode === 'preview'` 时：深夜书桌的建立镜头——比游戏机位略远略高，看得见窗外的雪、纸树（光秃）、台灯光斑、冒热气的茶杯、一叠信；镜头极缓慢地呼吸式漂移；雪在落、热气在升、台灯偶尔极轻微闪一下；环境声（雪夜室内底噪、远处偶尔车声）。不显示任何文字或提示，不响应点击（外壳负责）。
2. 实例提供 `enter()`：从待机镜头**连续**运镜（约 2.5 秒，缓入缓出）落到游戏机位，然后开始原有流程（标题卡 → 提示「点一封信」）。不重新加载、不黑屏。
3. 生成 poster：`node tools/shot.mjs "/?tree=claude&preview=1" --wait 6000 --out shots/tree-claude/preview.png`，用 PIL 缩放到 1688×780 存为 `public/assets/claude/poster.jpg`（JPG 质量 85，≤300KB）。必须与待机第一帧同机位。
4. 自测：preview 截图、enter 过程连拍（`--eval "window.__debug..."` 或模拟点击后 `--seq 5 --interval 600`），build 通过。
