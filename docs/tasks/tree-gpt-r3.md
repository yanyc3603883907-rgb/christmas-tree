# 任务：GPT 树 · 把旧房间放回作为结尾镜头（tree-gpt-r3）

你负责的目录：`src/trees/gpt/`、`public/assets/gpt/`、`tools/blender/gpt/`、`shots/tree-gpt/`
先读 src/trees/gpt/NOTES.md（第二版：平面动态排版，已完成，全部保留）。

## 背景
第一版做过一间「GPT-6 Astra 宣传片」风格的温暖房间（雪夜窗、红色蘑菇落地灯、龟背竹、躺椅、整面墙投影、窗边一棵松树），用 Blender 固定机位烘焙：`tools/blender/gpt/studio.py`（`-- bake` 模式）+ `tools/blender/gpt/pack.py` 打包出 `lit/dim/holdout` 几张 webp。第二版换成平面风格时这些资源被删了，脚本还在。旧版截图参考：`shots/tree-gpt/wide.png`、`lights.png`、`end.png`、`real.png`、`tree.png`。
用户决定：**把房间放回来，只作为 GPT 树最后约 5–8 秒的结尾镜头**。

## 要做的
1. 用脚本重新烘焙出房间资源：`"D:/blender-4.5.9-windows-x64/blender.exe" -b --factory-startup -P tools/blender/gpt/studio.py -- bake`，再运行 pack.py。**注意：pack.py 里有写 `public/assets/gpt/poster.jpg` 的代码——绝对不能覆盖现在第二版的 poster.jpg（白底呼吸黑点那张）**。先修改 pack.py 让它不碰 poster.jpg，或在运行前备份、运行后还原，并在交付时确认 poster.jpg 未变（比较文件哈希）。
2. 结尾流程改为：
   - 现有结尾（白底、四角彩色圆、圆点圣诞树、`One year of light.`、输入框打出 `Merry Christmas.`）保持；
   - 之后输入框里自动出现一个建议药丸 **「把它变成真的」**（玩家点它，或 4 秒后自动发送）；
   - 发送 → 「思考了 2 秒」→ 画面转场：白底平面画面缩小成一块「屏幕」（圆角矩形，里面仍是那棵圆点树），镜头拉远，这块屏幕原来就是**房间墙上的投影**——无缝过渡进房间（白底收缩对齐到投影墙的位置与透视，用 2D 变换 + 房间烘焙图叠化完成）；
   - 房间里：雪夜窗、蘑菇灯、龟背竹、躺椅；投影墙上是那棵彩色圆点树；然后圆点一颗颗「飘出」屏幕（DOM/Canvas 粒子，带一点景深模糊），落到窗边那棵真松树上，松树的灯一盏盏亮起来（lit 与 dim 两张烘焙图按遮罩逐步混合，或叠加发光点），树顶一颗奶黄色的星最后亮；
   - 停 5 秒（雪继续下、灯轻轻闪），画面中央下方一行极小的 Geist 字 `MERRY CHRISTMAS, FROM 1908 TO 2026`，然后 `ctx.complete(...)`（若原来在别处调用，移到这里，保证只调用一次）。
3. 房间资源**只在进入结尾时才懒加载**（不要影响 GPT 树首次加载的体积与速度）；加载未完成时，平面结尾多停一会儿等待，不要黑屏。
4. 光影与质感按 ART-DIRECTION 第九节：烘焙图要干净无噪点（必要时提高 bake 采样），雪与灯的叠加要自然。
5. low 档也要能播（可用较小分辨率的烘焙图）。

## 自检
平面结尾 → 「把它变成真的」药丸 → 缩小成屏幕的过渡（连拍 4 张）→ 房间全景 → 圆点飘出 → 松树亮起 → 最终画面与字。确认 poster.jpg 哈希未变；确认首次进入 GPT 树时网络请求里没有房间资源。
