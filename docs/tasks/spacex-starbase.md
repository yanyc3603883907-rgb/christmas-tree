# 任务：Starbase 发射场 + 机库 + 纪录片机位（spacex-starbase）

你负责的目录：`src/trees/spacex/starbase/`、`tools/blender/starbase/`、`public/assets/spacex/starbase/`、`shots/spacex-starbase/`

参考：`docs/spacex-reference.md`、`docs/brand/spacex.md`（正在由别的任务生成，存在就读，最后打磨前再读一次）。自己也要联网看 Starbase 的照片和航拍视频。

## 目标
Boca Chica 的 Starbase，纪录片真实感：潮湿的海风、盐雾、湿地、沙地、锈迹、灰尘、钠灯。玩家在这里看到星舰被筷子堆叠、加注、发射、助推器返场被夹住。

## 内容
用 Blender 无头脚本（`"D:/blender-4.5.9-windows-x64/blender.exe" -b --factory-startup -P tools/blender/starbase/build.py`）程序化建模导出 glb，或在 three 端程序化生成——你自己判断，按效果和体积取舍。
1. **发射塔（Mechazilla / OLIT）**：真实高度，桁架结构（钢管桁架要有可辨认的斜撑，远景用 alpha 贴图/简化网格，近景用实际几何）、塔顶避雷针与吊臂、**筷子臂**（两根带轨道车的机械臂，可上下移动、开合，`setChopsticks({ height, open, swing })`）、快拆臂（QD arm，可摆动连接/脱离飞船）、塔上的灯与栏杆。
2. **OLM 发射台**：环形支架、夹持器、导流板、喷水系统（水板 deluge），台下的混凝土与烧蚀痕迹。
3. **储罐农场（tank farm）**：一排竖立/卧式的不锈钢储罐，带霜、带管路、带排气白雾的接口位置（把排气点位置导出给 vfx 任务用：`ventPoints`）。
4. **Mega Bay 机库**：巨大的白色/浅灰钢结构厂房外观 + **内景**（给拆解/水贴环节用）：高大空间、天车、脚手架、工作平台、地面黄线与编号、远处的工具车、高天棚灯——内景只需一个镜头可及的区域，重点在氛围。
5. **地形与环境**：平坦海岸、沙地、湿地潟湖（水面反射）、海（远景海面 + 海浪线）、道路（Highway 4）、栅栏、电线杆、远处 South Padre Island 的楼群剪影、远处的观众车辆/帐篷（发射日海滩上的人群，小剪影）。
6. **天空与时间**：`setTimeOfDay('dawn'|'day'|'dusk'|'night')`，物理天空（three 的 Sky 或自写大气散射）、海雾/薄雾（高度雾）、夜间：钠灯橙色泛光 + 塔上的冷白探照灯 + 灯在湿地面上的倒影 + 光柱里的水汽。黎明：粉橙地平线、钢材反射天空。用环境贴图（PMREM 从天空生成）给不锈钢正确的反射。
7. **纪录片机位**：`cameras.js` 导出一组相机预设与运镜函数：
   - `beachLongLens`：5–6 km 外海滩上的超长焦（FOV 2–4°），画面带热浪扰动（后处理的热浪扭曲，用屏幕空间噪声位移）、大气透视（远处偏蓝灰、对比度低）。
   - `towerCam`：塔上俯拍固定机位、`padCam`：台下仰拍防爆机位（带轻微鱼眼与镜头脏污）、`droneOrbit`：航拍缓慢环绕、`roadside`：路边人眼高度手持（轻微手持晃动）。
   - `shake(intensity, freq)`：发射时的震动（声波到达有延迟，按距离计算）。
   - 镜头切换函数 `cut(name)` 与 `blend(name, sec)`。

## 实验台 `src/trees/spacex/starbase/lab.js`
`mount(ctx)`，参数：`?tree=spacex&lab=starbase&tod=night&cam=beachLongLens|towerCam|padCam|droneOrbit|roadside|baynterior&chop=0.5`
`window.__debug.starbase` 暴露 API。发射台上放一个简单的占位圆柱（9 m 直径、约 120 m 高）代表星舰（真模型由 spacex-vehicle 任务做，你不要建星舰本体），也可以尝试动态 import `../vehicle/index.js` 的 `createStarship`，失败就用占位。

## 导出给导演层的 API（`src/trees/spacex/starbase/index.js`）
```js
export async function createStarbase(ctx, { timeOfDay }) → {
  group, tower, olm, tankFarm, megaBay, interior,
  setTimeOfDay(tod), setChopsticks(p), setQDArm(p),
  ventPoints, padCenter, towerTop,     // 坐标
  cameras,                              // 见上
  update(dt, t), dispose()
}
```
全部以米为单位，Y 轴向上，发射台中心为原点附近。

## 质量自检
截图：夜景全景、黎明长焦（热浪）、塔下仰拍、航拍、机库内景，各一张。和真实照片比：塔的比例与桁架密度、灯光的颜色与分布、地面的湿润与灰尘感。不要像游戏引擎的默认场景。
