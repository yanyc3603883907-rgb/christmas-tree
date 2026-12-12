# 豆包角色 · 第二轮质感

2026-12-12。先看 `shots/doubao-character/compare-r2.png`，左为项目提供的官方全身裁片，右为等身高截取的实验台实拍。横屏实景看 `room-mid-r2.png`。侧后形体依正面参考推断，约 3.44 头身，脚底原点，身高约 1.60 m，+Z 向前。

## 角色实现

- `bob.py` 从中分到颈后铺两片有连续表面的分束网格。两侧各有 14 组随发流弯曲的沟槽，发顶双侧抬升，末端内卷并错开，耳前留细束。顶点色表现发根、束间遮蔽和发梢。着色器取蒙皮后 UV 的纵向导数作为发丝切线，用实际光源计算两道偏移的 Kajiya–Kay 近似高光。左右发梢分别响应步频和转头角速度。
- `tailor.py` 在腰、腋下、肘、胯、膝处塑形，用连续曲面的局部导数烘焙顶点法线及褶谷遮蔽。肩缝、袖窿和靴面明线共用一个批次。棉绒、罗纹和斜纹分用不同的法线与粗糙度。翻边有厚度，鞋面压折、鞋头降粗糙度，鞋底带沿条和落地胎纹。
- `scarf.py` 分开构造绕颈内层、前侧斜压层和垂端。横绕和纵垂的 V 形针目跟着布片转向。细绒用稀疏三角片，八股绞线流苏带散头。沿用 Scarf、Fringe 两个显示开关，胸前接触影随围巾穿戴改变。皮肤在耳、鼻和指尖有局部暖色过渡，用顶点色与柔和反射近似散射。
- `bake.py` 离线生成 8 张 384×384 无损 WebP。RG 是切线空间法线 XY，B 是粗糙度，A 是凹处的局部遮蔽，法线 Z 在着色器重建。使用 mipmap，低档各向异性过滤为 1，其他档为 2。虹膜仍使用 512×256 的本地画布。WebP 共 3,336,396 字节，约 3.18 MiB。
- `doubao.glb` 共 2,456,624 字节。15 个蒙皮网格，身体服饰 39,856 三角面，头发 13,656，合计 53,512。客厅未戴围巾时隐藏两批。单独查看 GLB 缺少 three.js 上的眼睛、材质和二级动画。

## 对接与调试

沿用 `await createDoubao(ctx)`、`object3d`、`update(dt)`、`play(name,{loop,fade})`、`setWalkSpeed(mps)`、`lookAt(worldPos|null)` 和 `dispose()`。基准步速 0.95 m/s，场景负责根节点位移。保留 WristR、WristL 挂点，腕下约 63 mm 为掌心。默认淡入 0.22 秒。

循环片段为 idle、walk、read_sit、sit_sofa、warm_hands。单次片段为 pickup、eat、drink、startle、adjust_scarf、take_scarf。动作关键帧沿用原版。

Vite 下访问 `/?tree=doubao&lab=character&view=hair&angle=-65&time=.42` 或 `/src/trees/doubao-character/preview.html?view=face&quality=mid`。独立页的 quality 可选 low、mid、high。view 支持 full、face、hair、scarf、knit、fringe、cloth、cuff、knee、boots。angle 为水平角度，tilt 为机位升高量与水平距离的比值，anim 选择动作，time 以秒定格，省略则连续播放。单指转动，双指或滚轮缩放。实验台提供 `window.__debug.turn(35)` 和 `window.__debug.play('walk')`。

## 构建与复拍

在仓库根目录执行。纹理脚本及对比图使用带 NumPy 和 Pillow 的 Python，模型使用 Blender 4.5.9 自带 Python。运行游戏无需安装这些制作工具。

```powershell
$python = "$HOME\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
& $python tools/blender/doubao-character/bake.py
& 'D:/blender-4.5.9-windows-x64/blender.exe' -b --factory-startup --python-exit-code 1 -P tools/blender/doubao-character/build.py
npx.cmd vite build
node tools/shot.mjs "/src/trees/doubao-character/preview.html?view=scarf&angle=14&time=.6" --size 1200x800 --eval "window.ready.then(()=>true)" --out shots/doubao-character/r2-pass3.png
node tools/blender/doubao-character/check.mjs
node tools/blender/doubao-character/poses.mjs r2
& $python tools/blender/doubao-character/compare.py r2
& $python tools/blender/doubao-character/compare.py audit
node tools/blender/doubao-character/room.mjs
```

本机 Chrome 默认调试连接重置，使用目录已有的 local-preview.mjs 管道启动器和 SwiftShader，本机测试时还启用了该启动器的 DOUBAO_LOCAL_TEST=1 选项，仅用于本地受信任的预览页面。批量脚本自动引入启动器。复拍单张可用 `node --import ./tools/blender/doubao-character/local-preview.mjs tools/shot.mjs` 加上述参数。批量脚本可追加无扩展名文件名，如 `poses.mjs r2 hair-r2 cuff-r2`。客厅脚本从 `/?tree=doubao` 进入，使用现有调试接口取围巾、推进时间后将角色放回沙发区，固定机位拍摄。

## 截图与检查

全部在 `shots/doubao-character/`。本轮成片以后缀 -r2 标识。

| 文件 | 检查内容 |
| --- | --- |
| compare-r2、match-r2 | 等高并排对比、原始正面定妆图 |
| full-r2、side-r2、portrait-r2 | 844×390 横屏正面与 −90° 侧面，390×844 竖屏低档 |
| face-r2、ear-r2、hair-r2、high-r2 | 面部、54° 露耳侧、−65° 发束与高光、高档转头 |
| cloth-r2、cuff-r2、knees-r2 | 肩袖、肘部、罗纹袖口与下摆、膝胯褶皱 |
| scarf-r2、fringe-r2、boots-r2 | 围巾绕颈、针目与流苏、皮面与鞋底 |
| walk-r2、poses-r2 | 六角度行走及 11 个片段的拼图，原帧 r2-a0 至 r2-a16 |
| room-mid-r2、room-r2 | 客厅中档主图与低档试拍，低档试拍包含场景字幕 |
| r2-pass1、r2-pass2、r2-pass3 | 三轮构建后实拍。第一轮调整发梢高差和背面亮度，第二轮重做针目与缝线，第三轮复核垂端、指尖和材质 |

行走在 0.14 秒检查 0°、62°、119°、180°、−125°、−62°。另查坐读 37°、坐姿 92°、烤手 115°、受惊 172°、喝水 −50°、进食 30°、整理围巾 −19°、俯身 −82° 和取围巾 40° / 90°。修补了掌端开口，垂端根部收进外层折边。上述截图未见明显的手腕穿袖、脖子穿围巾或身体穿衣。动作切换、跟随注视、速度变化、矩阵数值和重复释放检查通过。

## 已知边界

- 与正面参考相比，分缝与发顶转折更明显。极近看可见个别发丝和袖边的亚像素亮点，低档没有实验台多重采样。皮肤使用近似散射。衣料褶皱跟随骨骼，未做通用布料碰撞，截图抽查无法覆盖任意动作混合及客厅全部道具。
- Vite 三轮构建通过，均有全站大分块警告。客厅中档截图时场景统计为 146 次绘制、304,226 三角面。客厅脚本会记录站点根目录 favicon.ico 的 HTTP 404 并返回非零，图像已保存且角色资源均加载成功。未改全局入口。
- 仅在本机无头 Chrome 验证。视口和 UA 模拟不能代表微信真机画质、帧率或内存表现。
