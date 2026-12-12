# 任务：豆包客厅 · 第二轮（tree-doubao-r2）

你负责的目录：`src/trees/doubao/`、`public/assets/doubao/`、`tools/blender/doubao/`、`shots/tree-doubao/`
只读：`src/trees/doubao-character/`（正式角色，已完成，见其 NOTES.md）。

第一轮已完成（看 src/trees/doubao/NOTES.md 与 shots/tree-doubao/）。本轮三件事：

## 1. 换上正式角色
用 `src/trees/doubao-character/index.js` 的 `createDoubao(ctx)` 替换现在的占位角色（API：object3d / play(name) / setWalkSpeed / lookAt / update / dispose，动画片段名见其 NOTES.md）。角色是忠实还原的豆包官方形象，**不要改它的造型**。把寻路走路、吃、喝、读书、坐沙发、烤火、取围巾等动作接上对应片段。
同时在 `src/trees/doubao/index.js` 加 `?lab=character` 时转发到 `../doubao-character/lab.js`。

## 2. 光影与材质（docs/ART-DIRECTION.md 第九节，用户原话：「所有的东西要重新注意光影、质感，注重还原原材质，不要穿模」）
现在的客厅温暖但偏「玩具感」：颜色饱和、材质像塑料/色块、木纹太均匀、地毯像贴图、物件边缘缺少接触阴影。请：
- 降低整体饱和度，钨丝灯 2700K 暖光 + 窗外蓝调冷光的对比更明确，暗部更深（不是到处都亮）。
- 逐种材质对照真实照片重做：实木地板（木纹方向、板缝、清漆的柔和反射、磨损区域更哑）、羊毛地毯（绒感 sheen、纤维法线）、布艺沙发（织物纹理）、砖砌壁炉（砖缝、烟熏）、陶瓷杯（釉面高光）、玻璃圣诞球（反射环境、菲涅尔）、松针（细密、深浅变化）、包装纸（细微褶皱与反光）、书脊（布面/纸面不同）。
- 每个物件与桌面/地面接触处要有接触阴影（烘焙 AO 或接触阴影贴花）；物件要贴合表面，不悬空不陷入。
- 重新烘焙光照（Cycles，提高采样到降噪后无斑点）。
## 3. 不穿模
角色与家具、角色手与杯子/书/饼干、围巾与身体、物件之间。从至少 6 个角度专门截图检查（NOTES.md 列出），修复寻路网格让角色不穿过家具。

## 年度文化物件
`docs/2026-culture.md` 的「先挑这 15 件」如果还没放进场景，按其「藏法」放进去（含蓄，作为物件，可「看看」查看一句说明）。

## 自检
客厅全景（和第一轮 pass6 对比）、豆包走路、喝热可可（手与杯子不穿模）、坐沙发、读书、烤火、取围巾，以及 6 张穿模检查图。
