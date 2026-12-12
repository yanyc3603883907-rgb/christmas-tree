# 星舰 · spacex-r3

本轮仍是虚构的 Flight 26。沿用两档 Meshopt 模型、离线资源、D-DIN、场地和自动导播。装饰向下滑切换的 `state.bare` 与本机存档保留，加载器仍使用 `setMeshoptDecoder`。下方 r2 和 director/NOTES.md 中的双指接箭、旧提示、固定接取时刻仅供历史对照。

## 入口和手势

- `/?tree=spacex&act=countdown&quality=low` 从倒数幕播放。其他入口包括 liftoff、staging、catch、reentry。带 `&t=36` 会定格在幕内第 36 秒，测试操作可在控制台用 `const d=window.__debug.spacex` 后 `d.play()`。另有 `d.goto('catch',34)`、`d.freeze()`、`d.step(.1)`、`d.stats()`，定格下输入后用 step 重绘。可加 `&bare=1` 和 `&seed=1`，后者固定再入风场相位。
- 所有飞行手势从 canvas 起手，按当前窗口与 ctx.reserved.r 排除右下角方区及滚轮圆区。切台同时排除经过或抬手进入该区的动作。除机库双指拆合外只接第一指。取消、失焦暂停、换幕会解除按压。HUD 透传，只有硬接后出现的重试文字允许点击。
- 机库上滑、贴花、抽件、装饰点按及向下滑、在轨拖动和轻触继续都按原幕分发。倒计时第 32 秒至分离幕结束，单指位移不到 12 px、按下不足 320 ms，左半屏切上一个、右半屏切下一个。倒数按住超过 0.42 秒仍有增强低频与触感，抬手不换机位。自动剪辑保留路边、航拍、分离特写。手动选择后 8 秒恢复，按三幕连续剪辑时间计时，每次切换续期。
- 手动四路为台下防护玻璃、约 5.48 km 海滩长焦、塔顶外伸俯视、随箭侧面。高空镜头沿用原工程的局部原点和合成地平线，地面三路用各自的追踪角度近似超远距拍摄。热分离时第四路转到飞船。台下、塔上与海滩按任务时间计声到，海滩约 T+16 秒才有主轰鸣。箭载以结构声、风噪为主。低档按美术总纲关闭屏幕后处理，保留广角、机身振动、发光与机位声。中高档复用热浪通道做污渍、霜和桶形畸变，无额外全屏缓冲。
- 返场第 34 秒接管。拖动改沿轨目标，按住点火，抬手切断。ALT 是承力销距轨面的垂直余量，DESC 是向下速度，OFFSET 正值表示屏幕右偏。每拖 1 CSS px 修正 0.06 m，行程 ±8 m。栅格舵跟随横向力，贴轨前回中。无操作 15 秒接管，玩家可重新触摸接手。接住后留约 5 秒，然后自动去在轨幕。只有 HARD CATCH 能轻点「再来一次」，从第 34 秒重新开始，不重复操作提示。
- 再入第 8–38 秒控制。三角相对中心的左右、上下位置代表滚转和俯仰，向相反方向修正。默认依外壳开关，关闭时直接拖动，水平约 79 px、垂直 63 px 达满舵，松手回中。开关打开且 iOS 需要授权时，在本幕首次轻点抬手同步请求。初次有效数据、旋屏和暂停恢复后重置中立位。拒绝、设备无数据或断流可拖动，有数据时拖动优先。结束后只显示评级，不影响后续翻转和回收。

## 参数和验证

- `director/landing.js` 以 184 m、16 m/s、右偏 4.4 m 起始。0.45 倍慢镜，模拟重力 9.81 m/s²、二次阻力、推力上限 26 m/s²、燃料 3.28 等效满推秒。按下期间自动节流，以便普通玩家留出校正时间。按得过早会耗尽燃料。以实际触轨瞬间判断，速度 < 5 m/s 且绝对偏差 < 2 m 为 CATCH，速度达标、偏差 2 至不足 6 m 为 CATCH OFFSET，其余为 HARD CATCH。三者均沿同一轨面承接。无操作约 25 秒触轨，人工约 20–30 秒，任务钟末段为剪辑读数。
- `director/entry.js` 叠加多频扰动，叠加角速度后阻尼回正。四片襟翼按前后、左右差动，气流发射点随铰链偏转。AOA 基准 60°。归一化滚转及俯仰误差平方和取 30 秒均方根，低于 0.215 为 SMOOTH，低于 0.58 为 BUMPY，其余为 ROUGH。减弱动效关闭热浪及镜头抖动。
- `node shots/spacex-r3/check.mjs` 测跨幕 8 秒、20/30/60/120 Hz 积分、判定边界、提前耗尽、六组风场的三档评级、模拟授权及三个屏幕角度。30 Hz 下手动对齐约 3.79 m/s，偏接 3.38 m，松手硬接约 21 m/s。此处仅为输入模拟，没有真人上手次数统计。
- `listen.mjs` 用 Edge OfflineAudioContext 生成 `listen.wav`。13 秒顺序为台下 2 秒、海滩 4 秒、塔上 2 秒、箭载 3 秒、硬接 2 秒。约第 4 秒海滩主声到达。离线峰值约 0.77，未发生削波，只核对信号与时序，未验证手机外放听感。

## 复现

在项目根目录用 PowerShell，复用前一轮的 Edge 管道和 SwiftShader，截图工具加载本任务隔离构建和完整外壳。

```powershell
npx.cmd vite build --outDir shots/spacex-r3/.build --emptyOutDir false
node shots/spacex-r3/check.mjs
$env:CHROME_PATH='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
node shots/spacex-r3/listen.mjs
$env:CHOKIDAR_USEPOLLING='true'
$env:CHOKIDAR_INTERVAL='60000'
$env:NODE_OPTIONS='--import=./shots/spacex-r3/frames.mjs'
$env:SD='1'
$env:FRAMES='liftoff/0.15/cam1 liftoff/6/cam2 liftoff/3/cam3 liftoff/12/cam4 liftoff/8/cam2cut catch/46/burn catch/46/good catch/46/offset catch/46/hard reentry/29/stable reentry/29/rough reentry/8/turbulent reentry/18/stable reentry/18/rough'
node tools/shot.mjs "/?tree=spacex&act=title&t=1&quality=mid" --out shots/spacex-r3/final.png --seq 14 --wait 850 --interval 80
$env:FRAMES='countdown/34/verify catch/36 catch/46/hard reentry/18/rough reentry/8/grade liftoff/6/cam3/390x844 liftoff/12/cam4 catch/46/burn catch/46/good reentry/29/stable reentry/18/rough staging/12/cam4/704x396'
node tools/shot.mjs "/?tree=spacex&act=title&t=1&quality=low" --out shots/spacex-r3/low.png --seq 12 --wait 850 --interval 80
```

## 最终截图与边界

目录 `shots/spacex-r3/`，编号从 0 起。

| 文件 | 实际检查内容 |
| --- | --- |
| final-0 至 4 | 844×390 中档。防护玻璃仰拍、海滩、塔侧俯视、箭载朝下、切台瞬间。核对台脚、塔臂、外壳与灯带的相对位置 |
| final-5 至 8 | 横拖修正并点火、对正、偏 3.4 m、硬接。检查栅格舵下销、两根臂与筒壁的间隔、烟气、火花和重试入口 |
| final-9、10 | 第 31 秒同机位对比，AOA 60° 与 70°，观察腹部瓦面、差动翼面与尾迹 |
| final-11 | 持续大幅操作后的 ROUGH 评级 |
| final-12、13 | 第 20 秒近景对比，AOA 60° 与 73°，检查前翼铰链、瓦边和火花 |
| low-0 至 4 | 低档手势回归完成后进入再入、接管提示、硬接、失稳、BUMPY 评级 |
| low-5 至 10 | 390×844 低档，塔上、箭载、点火、合臂、平稳和失稳 |
| low-11 | 704×396 低档，分离后第四路飞船镜头 |

- 首轮调整了霜层和顺轴尾焰。第二轮发现外壳第二个时钟参数被当成定格步进，修正后重跑。第三轮根据两组姿态对比调整鞘层密度、白光与火花，复拍中档与低档。浏览器模拟指针验证了装饰开关往返、机库退出、滚轮避让、倒数长按、双向切台、点火与关机、硬接重试、自动接管和在轨轻触。
- 最终中档 14 帧最大 152 次绘制、724351 个三角形，低档 12 帧最大 92 次绘制、186678 个三角形。抽样未见明显穿模。按销底与轨面解算，未做连续网格碰撞测试。窄屏和低档强光下有细杆锯齿及气鞘高光截白。Vite 仍提示共享大分块。
- Edge 无头软件渲染，定格截图的回调帧率不能说明手机达标。未在微信、iOS 实机上核对传感器方向、授权弹窗、触控、扬声器和持续帧率，未全程实时播放。

## 过程截图

`shots/spacex-r3/` 下 r1-0 至 8 查看倒数提示、仰拍、远景、塔架、箭载和分离换船。r2-0 至 7 查看低档接管、舵面修正、三种接触、自动驾驶、箭上及长焦切换。r3-0 至 6 是两组再入对照、评级、初段和另一面襟翼。过程帧保留旧的结霜密度、尾焰、气鞘及字幕位置，以 final 和 low 为准。

---

# 星舰 · spacex-r2

本轮在原有导演层、两档 GLB、程序化场地与 R3 特效上续作。保留 Flight 26 的虚构剧情、交互、任务钟和铃铛纪念物。实拍只作本地审片对照，无外部运行时请求。

## 入口和操作

- `/?tree=spacex&preview=1` 是夜班长焦实况。轻触由外壳呼叫同一实例的 `enter()`。约 3.8 秒溶接、开门、推进，直接进入 megabay。外壳负责标题和提示，星舰不另加时间码或常驻 UI。待机只显示一级，机库仍保留原来的两级并排交互展示，属于装配过程的回看。
- `/?tree=spacex` 保留直接播放与标题卡。可用 `&act=countdown&t=19&quality=mid` 跳到倒计时第 19 秒。t 是幕内剪辑时间，加上就定格。去掉 t 连播。quality 可用 low、mid、high。可跳 preview、arrival、title、megabay、rollout、decorate、countdown、liftoff、staging、catch、orbit、reentry、end。单独跳 arrival 只看进门镜头，查看叠化请从 preview 轻触。
- 控制台取 `const d=window.__debug.spacex`，可调用 `d.goto('liftoff',9)`、`d.play()`、`d.freeze()`、`d.step(.1)`、`d.stats()`，查看 d.state、d.scene、d.camera、d.base、d.vehicle。实验台仍可用 lab=vehicle、starbase、vfx，完整手势及时间线见 director/NOTES.md。
- 机库单指转动，轻点抽出零件，双指拆合，左下水贴可拖到曲面，上滑出库。装饰点三次箭身再点鼻锥。倒数末十秒可按住。助推器入臂双指合拢或下滑，在轨拖动转向、轻点继续。无操作也会自动推进。

## 画面和声音

1. **实况**。约 2.9 km 固定机位，长焦局部扰动，航空灯脉冲、冷白工作灯与钠灯、间歇排气、约 54 秒一趟的车灯、风吹碎的湿地倒影。中高档使用平面反射，低档近似反光。待机限制更新频率，省掉台面遮挡的发动机批次。海风、浪和远处电机由 ctx.audio 合成，进门时海浪衰减。直接用调试网址进入时，要等外壳获得用户手势后音频才能解锁。
2. **材质**。starbase/probes.js 从夜景、蓝调、日出、地球与机库内景捕获并缓存 PMREM，机库探针避开箭体。时间流逝中在线性空间混合已卷积的粗糙度层，高空根据大气浓度渐变。钢材保留分环色差、焊缝、法线扰动、霜与灯串反射。分开调了现场灯、定向补光与环境反射。黑瓦保留在迎风侧，正对瓦面的机位能看到大块黑色。
3. **剪辑**。装饰尾镜和倒计时起点共用夜色与构图。倒数前 32 秒加速云层与日照，天光、雾色、水面、反射、工作灯一起变化。8 至 27.5 秒留给固定全景。最后十秒保持黎明。起飞白黄光柱贯入中心蒸汽，高空逐步扩散，助推器返塔和次日飞船回收延续海岸晨光。
4. **机库**。浅灰跨度结构、磨砂顶窗与灯光反射、薄层散射和浮尘，地面增加磨损、油迹、接触阴影。底部支架、剪叉车、脚手架、工具车及电缆给出尺度。修正了续做时微尘随机函数缺失造成的挂载失败。
5. **接触检查**。在两种精度模型上沿灯带截面向内投射，检查外壳、翼缘、铰链和导管。调整了后翼、快拆口附近走线与金属箔长度。灯未点亮时不提前出现灯泡的投影。核对机库底座、引擎离地、吊装、栅格舵和两次承接。横向轨面按销底对齐。

## 截图索引

以下均在 `shots/spacex-r2/`。r1、r2 是接手前的工作图，含旧遮挡。baseline 是恢复挂载后的复查。pass1、pass2 是本轮前两次修改的审片，film 是第三次。

| 文件 | 检查内容 |
| --- | --- |
| film-proof.png、film-0 至 4 | 全流程总览，夜景与进门四个时刻 |
| film-5 至 8 | 机库、水贴跨环、吊升与俯视对接 |
| film-9 至 13 | 彩带、亮灯、鼻锥、装饰尾镜到倒数起点 |
| film-14 至 19 | 倒数 6、15、24、30、36、41 秒 |
| film-20 至 25 | 离台、入云、长焦、Max-Q 和分离 |
| film-26 至 32 | 返塔、轨面侧视、在轨、再入、翻转、飞船销座与尾镜 |
| pass1-0、1、7、8、17、18 | 夜景两时刻，地坪低机位、拆解、一级承力、二级翼面 |
| pass2-1、2、5、6、15、23 | 转动、抽件、绕线斜侧、后翼背面、台下、分离远景 |
| portrait-proof.png、portrait-0 至 9 | 390×844 低档实况、外壳轻触入库及飞行节点 |
| reference.png、colour.png | 实拍选帧与取色对照。L 是第五飞长版 BV11Z26YEExk，S 是短版 BV1dY2BYoEZe。时间为播放器黄码。 |
| poster.png | 同待机机位的干净首帧，输出至 public/assets/spacex/poster.jpg |

## 复查

PowerShell 在项目根目录执行，构建写入本任务的截图目录。frames.mjs 沿用工程内 Edge 管道与 SwiftShader，通过 Puppeteer 从独立构建目录提供完整页面资源。原版 tools/shot.mjs、外壳和共享代码未改。设 SD=1 为一倍像素，CLEAN=1 隐藏外壳取干净画面。

```powershell
npx.cmd vite build --outDir shots/spacex-r2/.build --emptyOutDir false
node tools/blender/starship/check.mjs
node tools/blender/starbase/check.mjs
node tools/blender/vfx/check.mjs
node shots/spacex-director/review/check.mjs
node shots/spacex-r2/clearance.mjs
$env:CHOKIDAR_USEPOLLING='true'
$env:CHOKIDAR_INTERVAL='60000'
$env:CHROME_PATH='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
$env:NODE_OPTIONS='--import=./shots/spacex-r2/frames.mjs'
$env:SD='1'
$env:FRAMES='initial arrival/1.7 arrival/3.25 megabay/12 countdown/24 liftoff/9 catch/60/rails'
node tools/shot.mjs "/?tree=spacex&preview=1&t=0&quality=mid" --out shots/spacex-r2/check.png --wait 850 --seq 7 --interval 90
$env:CLEAN='1'
$env:FRAMES='initial'
node tools/shot.mjs "/?tree=spacex&preview=1&t=0&quality=high" --size 1688x780 --out shots/spacex-r2/poster.png --wait 850
```

使用带 Pillow 的 Python 执行 `shots/spacex-r2/review.py` 合成 film-proof 和 colour。附加参数 poster 只生成海报。取色用 9×9 sRGB 中位数，不同焦距、取景与光向只做视觉校准。


## 验收记录和已知局限

- Vite 独立构建及三轮修改后的截图均通过。共享入口压缩前约 2.16 MB，Vite 仍有大分块提示。最终海报 1688×780，244871 字节，和打包后的文件 SHA-256 一致。
- 横屏 844×390 中档 33 个取样点中，记录到的最大绘制调用数为 188，最大三角形数为 785252。镜面刷新、过渡和首次编译成本有波动，这些数值不代表整片峰值或帧率。
- 实拍与成片的机库钢面分别为 #939AA4 和 #97A1AC，黑瓦 #1F2025 和 #303336。晨光下结霜区仍偏冷，实拍 #E7C9C2，成片 #B9BAC0。日间羽流核心局部到纯白。远处细杆、钢索在一倍像素下仍可能有轻微闪动。
- 两档 GLB、场地与塔臂行程、三档特效、任务钟及灯带抽检通过。沿灯带取样的最小径向间距约为一级 0.25 m、飞船 0.315 m。61 个拆解位置的发动机最低离地约 0.438 m。仅覆盖抽样位置与指定机位，未做所有零件的连续碰撞检测。
- 进门用实况最后一帧放大淡出，叠入实时开门镜头。两地相隔数公里，切换期间不并行渲染两套场景。低档水面使用近似反射。
- listen.wav 为 12 秒单声道离线试听，依次是 7 秒实况、3.8 秒进门和 1.2 秒机库。听到海风与浪声随进门平滑减弱，未听到明显爆音。仅验证桌面 Edge 无头环境和离线音频。手机微信、硬件 GPU 帧率、触控手感及外放均未实测。
- play.mjs 在低档按幕末时间推进，10 次自动换幕均成功，铃铛事件恰好一次。模拟重播、上滑出库、四步装饰、避让外壳转盘、长按、双指夹取及在轨轻触均通过。play.png 为测试结束后回看一级回收第 55 秒。复跑可接上面的 PowerShell 环境执行以下命令。

```powershell
$env:NODE_OPTIONS='--import=./shots/spacex-r2/play.mjs'
$env:CLEAN=''
$env:FRAMES='catch/55'
node tools/shot.mjs "/?tree=spacex&act=title&t=1&quality=low" --size 844x390 --out shots/spacex-r2/play.png --wait 850
```
