# 任务：双子座流星雨 · 待机实况与进入（tree-gemini-preview）

你负责的目录：`src/trees/gemini/`、`public/assets/gemini/`、`shots/tree-gemini/`
先读 docs/ARCHITECTURE.md 新增的「待机实况（preview）与进入关卡」一节。

1. 默认导出加 `supportsPreview: true`；`ctx.mode === 'preview'` 时：山顶星空的建立镜头（比游戏机位更广，天空占更多），恒星随时间极缓慢转动，流星偶尔自然划过（不可接），雪松上没有灯，山谷薄雾流动，风声。不显示文字、不响应点击。
2. `enter()`：镜头连续地缓慢下压/推近到游戏机位（约 2.5 秒），然后开始原有流程（标题卡 → 提示 → 可接流星）。不重新加载、不黑屏。
3. poster：`node tools/shot.mjs "/?tree=gemini&preview=1" --wait 6000 --out shots/tree-gemini/preview.png` → PIL 缩放 1688×780 → `public/assets/gemini/poster.jpg`（≤300KB），与待机第一帧同机位（如有流星随机出现，截 poster 时关掉随机性）。
4. 自测：preview、enter 连拍、build 通过。
