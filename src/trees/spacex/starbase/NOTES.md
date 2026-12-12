# Starbase · Boca Chica

## 交付口径

场景以任务书指定的 Pad 1 环形台、六支柱和水板为基准。塔高参考约 146 m，台面、臂长、厂房布局、工装编号、罐数与湿地轮廓按镜头估计。场地没有按地籍图测绘。机库放在台区以西约 4.8 km。沿 +X 望向海湾，−Z 为北。所有模型与纹理由 Three.js 在本地生成，没有外网请求、模型下载或自建渲染器。可选实箭模式会使用 vehicle 任务提供的本地资产。

- `pad.js` 生成分节格构塔、导向和提升车、带承接轨的双臂、QD、六柱 OLM、夹块、水冷钢板及管廊。环台内侧有耐热护面与导流肋，未使用 Pad 2 的深槽。
- `kit.js` 以运动父级、材质、基元合批。独立近景批次随距离隐藏，长焦保留外框和主斜撑。
- `coast.js`、`yard.js` 负责沙地、盐沼、近岸白浪、SH 4、岛上天际线、观众和勤务设施。中高档低机位使用 512 × 256 平面反射，约每 0.12 秒刷新。远景与高机位用天空近似。
- `air.js` 依时间重算天空 PMREM，近地雾、角向层云与潮湿金属共用场景光色。光照采用解析近似，灯柱用带噪声的相机朝向片表现。钢材反射里的塔影是简化遮挡。罐区预览白雾和喷水粒子独立于发射 VFX。
- `bay.js` 生成白灰外墙、双天车、作业塔和地坪。工位原点为 `bayCenter`，局部 +Z 为门口。只细做了内景机位可见的作业区。
- `cameras.js` 包含镜头、镜间插值、震动和可复用后处理。低档关闭后处理与镜面渲染，减弱动效关闭热扰动、绕飞、手持与震动。

## 接线

```js
import {createStarbase} from './starbase/index.js';

const base = await createStarbase(ctx, {timeOfDay:'dawn'});
scene.add(base.group);
base.cameras.cut('beachLongLens');
base.cameras.resize(width,height);
base.setChopsticks({height:109,open:0,swing:0});
base.setQDArm({open:1});
base.setDeluge(.8);

function frame(dt,t) {
  base.update(dt,t);
  base.render(scene);
}
// 离场调用 base.dispose()
```

- Y 向上，单位 m。`padCenter=(0,20,0)` 是台面中心，地面投影为原点。`towerTop=(-30,146,3)` 是避雷针顶。`ventPoints` 为场地局部 Vector3 数组，6 个立罐与 4 组卧罐排口。变换场地后用 `group.localToWorld(p.clone())` 转换。接入外部排气后可关闭 `ventMist.visible`。
- `setChopsticks` 可部分更新。height 是轨顶绝对标高，范围 22–134 m。open 从 0 合拢到 1 张开。swing 为绕 +Y 的弧度，限制 ±1.32。合拢且无偏转时轨中心在 z=±4.85 m。用承力点对齐轨顶。导演需在确认净空后再摆动，模块不做碰撞求解。
- `setQDArm({open})` 或直接传 0–1。0 接合，1 退开。前段收接板，再摆臂。`setDeluge(0..1)` 控制水板短喷束。大团蒸汽、推进、发射流程与助推器运动由其他模块驱动。
- `cameras.camera` 是 PerspectiveCamera。`cut(name)`、`blend(name,sec)`、`shake(intensity,freqHz)` 是实例方法。震动以触发时到台面的距离除以 343 m/s 延迟，返回秒数。远近场切换建议用 cut，blend 适合附近的机位，插值路径没有避障。长焦使用约 5.48 km 视距和 2.13° 垂直画角。
- 使用自有 composer 时调用 `base.update(dt,t,camera)` 和 `base.prepare(scene,camera)`，随后自行渲染。后处理在 `base.cameras.render(scene)` 中合成。只调用 renderer.render 时需自行处理热浪与镜头效果。首次 update / prepare 绑定 scene.environment，dispose 恢复原值。外部主光阴影由导演控制共享 renderer 的开关。镜头按场地默认变换布置。

## 实验台

`/?tree=spacex&lab=starbase&tod=night&cam=panorama&chop=0.5`

- tod 接受 dawn、day、dusk、night。cam 接受 beachLongLens、towerCam、padCam、droneOrbit、roadside、panorama、bayInterior 及任务书拼写 baynterior。
- chop 是开合度，height 是轨面标高，swing 是偏航角，qd 是脱开进度，deluge 是水量。t 为环境动画的起始秒数。
- 默认仅加载直径 9 m、高 120 m 的圆柱。stack=0 清空台面。stack=vehicle 尝试加载独立任务模型，lod=low 或 high，frost 控制结霜，失败时保留圆柱。联调其他世代的实箭仅作尺寸和光照试验。
- `window.__debug.starbase` 暴露上文 API 及 scene、camera、placeholder、vehicle、stats()，另有 cut / blend / shake 的快捷入口。stats 统计该帧渲染提交，包含镜面和最终合成。
- 运行 `node tools/blender/starbase/check.mjs` 检查轨面、排口、快拆臂、四种宽高比、延迟和转场。常规截图使用 `node tools/shot.mjs "/?tree=spacex&lab=starbase&tod=dawn&cam=beachLongLens" --out shots/spacex-starbase/lens.png --wait 5000`。

## 续做与验收

保留原来的 Three.js 程序化结构和 Pad 1 比例，实箭只由 ../vehicle 提供。增补塔身节点板、外挑检修台、导向架、QD 管束、台下护板与管夹。重做了罐体凝霜过渡、泄放雾、沿海岸终止的公路路基、浅滩盐线、障壁岛和海滩人群。机库新增天车加劲肋、滑轮、吊具警示漆、配电柜、远窗与作业区的地坪反光。

塔灯光柱按灯位向下投射，近地暖光随灯位衰减。中高档两盏冷白聚光灯，低档一盏。中高档长焦热扰动按 CSS 像素控制，上限分别为 0.8 / 1.4 px，随高度渐隐。另有 cam=islaBlanca，使用 3.06° 构图保留观众前景，不叠加整屏热扰动。原始 beachLongLens 保留 2.13° 和无遮挡水面。

实箭预览用圆柱近似水面倒影，省去镜面里逐环、逐发动机的绘制，镜面也不绘制近景小零件。只对实验台静态堆叠适用。外接导演时，base.prepare 按传入场景渲染镜面。导演层需自行控制外部模型的反射细节、雾色和点火动效。

### 截图

横屏 844 × 390，图像为 2 倍设备像素。下表路径均相对 shots/spacex-starbase/。实箭采用 stack=vehicle&lod=low&chop=.45&height=68&frost=.53，地面为 Pad 1，实箭是跨代联调。

| 图片 | 机位 | 时段 |
| --- | --- | --- |
| frame-0.png | panorama 夜班与倒影 | night |
| frame-1.png | beachLongLens 海滩热扰动 | dawn |
| frame-2.png | padCam 防爆机位 | dusk |
| frame-3.png | droneOrbit 航拍 | day |
| frame-4.png | baynterior 机库 | day |
| frame-5.png | islaBlanca 海滩观众 | dawn |
| frame-6.png | towerCam 塔上俯拍 | dawn |
| frame-7.png | roadside 公路 | dusk |

study/04-baseline-* 是接手时的实箭基线。study/05-coast-* 是岸线和镜面迭代。study/06-works-* 是灯光、机械与喷水迭代。frame-* 是第三轮。早先的 study/01 至 03 和 portrait.png 仍保留。

### 复查

- 复读了项目两份 SpaceX 文档。线上参考了 [RGV 航拍照片的图文说明，USCG Proceedings 第 43 页](https://www.dco.uscg.mil/Portals/9/DCO%20Documents/Proceedings%20Magazine/Archive/2023/Vol80_No1_Sum23.pdf#page=43)、[第四飞塔台照片说明](https://www.spacelaunchschedule.com/launch/starship-integrated-flight-test-4/)、[RGV 第 47 期](https://www.youtube.com/watch?v=zwQ-7Of7xJA) 与 [NSF 航拍](https://www.youtube.com/watch?v=RtStLviewLY)。网页返回的是图片说明和视频索引，浏览器未能打开原图或播放视频。没有做原片逐帧复刻或取色。
- 通过 npx vite build，构建输出定向到 shots/spacex-starbase/.build。全工程有大分块警告。node tools/blender/starbase/check.mjs 覆盖机械行程、QD 先退再摆、排气点、四组视口、声波延迟、切换和减弱动效。
- 本机 Chrome 调试连接反复中断，截图用 Edge + SwiftShader，通过现有 isolated.mjs 预加载器在 tools/shot.mjs 内打包运行真实的 lab、核心渲染器与本地模型。still=1 按步进帧截图，工具报告的 fps 只反映回调频率。没有验证真机帧率、微信内核或完整导演流程。
- 低档 390 × 844 竖屏截图为 portrait-low.png，使用默认圆柱，41 次绘制和 63,234 个三角面。横屏实箭联调八个采样帧中，夜景全景 236 次，黎明长焦 227 次，三角面最高约 40.1 万。取样包含镜面刷新、换时段时的阴影刷新和末级合成。仅代表抓帧，不能推断任意导演场景的累计开销。
- 海滩观众按远景处理，车辆、衣着和人物姿势为简化剪影。水面用单层平面反射，无法还原复杂波形、视差遮挡与海陆高差。塔上捕获、发动机点火和级间分离的时间线由导演与 VFX 层接管。

本机在仓库根目录复查实验台的 PowerShell 命令如下。使用前确认机器有对应路径的 Edge，普通环境仍可直接跑项目截图命令。

```powershell
$env:CHROME_PATH = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
$env:CHOKIDAR_USEPOLLING = 'true'
$env:CHOKIDAR_INTERVAL = '60000'
$env:STARBASE_SEQUENCE = '[["panorama","night"],["beachLongLens","dawn"],["padCam","dusk"],["droneOrbit","day"],["baynterior","day"],["islaBlanca","dawn"],["towerCam","dawn"],["roadside","dusk"]]'
node --import ./tools/blender/starbase/isolated.mjs tools/shot.mjs "/?tree=spacex&lab=starbase&still=1&tier=mid&stack=vehicle&chop=.45&height=68&frost=.53" --out shots/spacex-starbase/frame.png --seq 8 --interval 100 --wait 300
```

### 补拍与入口验证

- 第四轮抬高了 islaBlanca 机位，拓宽近岸沙地，补草丛和人物动作变化，重新检查了 frame-5.png。单独补拍时为 203 次绘制。high-lens-0.png 与 high-lens-1.png 是高档黎明长焦相邻步进帧，台脚与灯杆有轻微折射，塔顶保持稳定。
- entry.png 来自构建产物的完整外壳入口，包含原有滚轮和 9 × 120 m 圆柱。Edge 在直接访问本地 Vite 地址时断开，故 built.mjs 读取 .build/index.html，给文档设置本地资源基址，用 Puppeteer 请求拦截从同一构建目录读取 JS、CSS 和资源。没有替换场景、路由或渲染逻辑。实测 window.__debug.starbase 已挂载，采样帧 45 次绘制。无头软件光栅化下完整入口的连续运行约 1 fps，手机 30 fps 下限仍未验证。
- 先用上文的 Edge 和文件监听环境变量，再执行下列命令复查生产入口。

```powershell
npx vite build --outDir shots/spacex-starbase/.build --emptyOutDir false
node --import ./tools/blender/starbase/built.mjs tools/shot.mjs "/?tree=spacex&lab=starbase&tod=night&cam=panorama&chop=0.5" --out shots/spacex-starbase/entry.png --wait 2800 --eval "window.__debug.starbase.stats()"
```