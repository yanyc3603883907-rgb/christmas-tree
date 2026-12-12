# 任务：星舰本体模型 + 拆解 + 水贴 + 圣诞装饰（spacex-vehicle）

你负责的目录：`src/trees/spacex/vehicle/`、`tools/blender/starship/`、`public/assets/spacex/vehicle/`、`shots/spacex-vehicle/`

参考资料：`docs/spacex-reference.md`（另一个调研任务正在写，若已存在必须读；不在就自己联网查）、`docs/brand/spacex.md`（同理）。

## 目标
一台尺寸准确、细节真实到经得起特写的 Starship（Super Heavy 助推器 + Ship 飞船，用 2026 年最新一次飞行的版本，V3/Block 3 若已飞过就用 V3），既能整体出现在发射场远景里，也能在机库里被拆成零件逐个端详，还能被玩家贴上水贴、挂上圣诞装饰。

## 建模方式
用 Blender 4.5 无头模式 + Python 脚本程序化建模（可复现、可改尺寸）：
`"D:/blender-4.5.9-windows-x64/blender.exe" -b --factory-startup -P tools/blender/starship/build.py -- --out public/assets/spacex/vehicle/starship.glb`
- 所有尺寸集中在 `tools/blender/starship/dims.py`，每个数字注明出处。
- 不锈钢环段：按真实环段高度切分，每段之间有焊缝（几何上微凸的环 + 法线贴图）；纵向焊缝错位分布。
- 助推器：33 台 Raptor（真实排布：内圈 3 / 中圈 10 / 外圈 20，各自的位置、喷管大小与是否可摆动按资料），每台有喷管、涡轮泵/管路的简化但可辨认的结构；栅格舵（按版本数量与位置）；热分离环（通风格栅）；chine 整流条；回收夹持点；发动机隔热罩；液氧/甲烷管路的外部导管（raceway）。
- 飞船：环段、鼻锥、前襟翼 ×2、后襟翼 ×2（含铰链与整流罩）、迎风面黑色六边形隔热瓦（几何上做成独立瓦片的实例化网格或高精度法线贴图 + 少量几何瓦片在边缘过渡区——**瓦片之间要有缝、有个别颜色更浅/缺块的瓦**）、3 台海平面 Raptor + 3 台真空 Raptor（RVac 大喷管）、载荷舱门（PEZ 门，可动画打开）、夹持销、Starlink 天线罩等可见附件。
- 面数预算：整箭 ≤ 600k 三角面（high），并在同一 glb 内或另一个 glb 输出 LOD（远景 ≤ 60k）。
- 节点命名规范：`booster/ring_00…`、`booster/raptor_00…32`、`booster/gridfin_0…`、`booster/hsr`、`ship/flap_fwd_L` 等，三维端按名字找零件。每个零件的局部原点放在合理的转轴处（襟翼在铰链、栅格舵在根部、舱门在铰链）。

## 材质（重点：真实感）
- 不锈钢：各向异性的拉丝感（three 端用 MeshPhysicalMaterial：metalness 1、roughness 0.25–0.4 变化、anisotropy 可用就用）。用 Blender 烘焙或程序化生成的贴图表达：每个环段亮度与色调微差、焊缝周边的热变色（淡金/淡蓝）、雨水/冷凝水流痕、指纹与划痕、喷涂文字（`SPACEX` 字样与编号——用你自己排版的近似字形，不要拷贝官方 logo 图片）、底部的烟熏与烧蚀。贴图 ≤2048，WebP。
- 隔热瓦：近黑的哑光，每片有轻微色差，边缘有白色/灰色的填缝毡。
- 发动机：喷管内壁铜色/烧蚀暗色，外部黑色，管路金属。
- **霜**：three 端在材质上用 `onBeforeCompile` 注入「霜线」：`setFrost(boosterLevel, shipLevel)` 控制液氧/甲烷箱高度以下的区域覆盖一层带噪声边缘的白霜（加注时霜线上升，是发射前最有标志性的画面）。霜带有颗粒感、边缘不规则、在环段焊缝处略有间断。
- 再入加热：`setHeat(0..1)` 让飞船迎风面边缘发出暗红到橙的辉光。

## three.js 端 API（`src/trees/spacex/vehicle/index.js`）
```js
export async function createStarship(ctx, { lod = 'high' }) → {
  group, booster, ship,                 // THREE.Object3D
  parts,                                // 名字 → Object3D
  setFrost(b, s), setHeat(h),
  setFlaps({ fwdL, fwdR, aftL, aftR }),  // 弧度
  setGridFins(angles[]),
  setEngineGimbal(i, x, y),
  openPayloadDoor(t),                   // 0..1
  separate(t),                          // 0..1：热分离时飞船离开助推器的相对位移（导演层可另行控制）
  explode(t, { mode: 'radial' | 'axial' }), // 拆解视图 0..1，零件沿合理方向分开，带错落的时间偏移
  decorations,                          // 见下
  decals,                               // 见下
  dispose()
}
```

## 圣诞装饰（`decorations.js`）
- 装饰挂在堆叠好的整箭上，让它像一棵「圣诞树」：螺旋缠绕的金/银色彩带（tinsel，用实例化的细碎反光片沿样条分布，有随风的轻微飘动）、串灯（暖白小灯，沿螺旋，闪烁可调）、铃铛（几个大铜铃挂在栅格舵和襟翼上，有摆动）、塔顶一颗星（放在飞船鼻锥顶）。
- 玩家放置：`place(type, hitPoint, normal)`，导演层负责射线拾取。
- `detach(event)`：
  - `'maxq'`：彩带被气流从上往下撕开，碎片向后下方飘走（GPU 粒子或带简单物理的条带），串灯一串串断开。
  - `'staging'`：铃铛被甩飞，翻滚着落向下方。
  - 剩下的星在飞船顶上一直保留到再入时被等离子体烧掉（`detach('reentry')`）。
- 装饰的反光要真实：在钢面上的灯光要有反射高光。

## 水贴（`decals.js`，高达模型式）
- 用 three 的 `DecalGeometry` 把贴纸投影到曲面上。水贴库（程序化生成 canvas 贴图，不用外部图片）：圣诞系列（雪花、冬青、礼物盒、驯鹿剪影、"MERRY CHRISTMAS" 字样、"26 DEC 2026"）、任务徽章（圆形，自动写入玩家起的名字）、编号贴、警示贴（"NO STEP"、"REMOVE BEFORE FLIGHT" 红色飘带）、几何条纹。
- 贴上后有一点「刚贴上的湿润光泽 → 晾干变哑光」的过渡。
- `apply(decalId, part, point, normal, size, rotation)`、`list()`、`remove(id)`、`serialize()/load()`（存 localStorage，try/catch）。

## 实验台 `src/trees/spacex/vehicle/lab.js`
导出 `mount(ctx)`（同树模块接口）。一个空旷的机库地面（混凝土 + 灰尘 + 远处一盏工业高天棚灯的冷白光 + 一盏暖色侧光），整箭居中竖立，可拖动旋转、双指缩放；URL 参数：
- `?tree=spacex&lab=vehicle&view=full|booster-engines|ship-tiles|flaps|explode|decor|decals|frost|heat`
- `window.__debug.vehicle` 暴露上面所有 API。
截图要求：整体、发动机仰视特写、隔热瓦特写、拆解、挂装饰、贴水贴、霜线、再入加热，各一张。

## 质量自检
- 和真实照片比：比例对吗？发动机排布对吗？隔热瓦覆盖边界对吗？不锈钢是不是「有点脏、有点不完美但很有科技感」，而不是镜面玩具？
