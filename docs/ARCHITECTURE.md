（UTF-8）

# 工程架构与协作规则

项目：《圣诞节后第二日》——六棵圣诞树的网页游戏合集。2026-12-26 在微信朋友圈发布。
目标平台优先级：**微信内置浏览器（iOS WKWebView / 安卓 XWeb）> iOS Safari > 小米浏览器 > 安卓 Chrome > 桌面 Chrome/Safari/Edge**。**横屏为主**（用户三次强调）。竖着拿手机时外壳会盖一层「请横过来」提示（含关闭竖屏锁定的说明），并提供「竖着看也行」的降级入口——所以每个界面在竖屏下也必须不崩、能用，但构图、镜头、界面布局都按横屏 16:9～20:9 设计。

## 技术栈
- Vite 6 + 原生 ES 模块，**不用 React/TS**。three.js 0.170（`three` 与 `three/examples/jsm/...` 插件），postprocessing 6.36，@dimforge/rapier3d-compat 0.14（物理），astronomy-engine 2.1（天文）。
- 渲染用 WebGL2（`THREE.WebGLRenderer`），**不要用 WebGPU**（微信内核不稳）。
- 只能用 package.json 里已有的依赖。需要新依赖：写进 `docs/REQUESTS.md`，说明理由，不要自己 npm install。
- 不允许从外网 CDN 加载任何东西（国内网络 + 离线可用）。字体、贴图、音频都放进仓库。

## 目录
```
index.html            入口（不要改）
src/main.js           外壳状态机：开篇 → hub+滚轮 → 树（不要改，除非任务书明确让你改）
src/core/             全局基础设施（renderer / audio / settings / store / quality / fullscreen / haptics / ui）——只读，不要改
src/shell/opening/    开篇信件
src/shell/wheel/      右下角 1/4 圆滚轮 + 设置页
src/shell/hub/        未进入任何树时的背景场景
src/trees/<id>/       每棵树一个目录，入口 index.js
public/assets/<id>/   每棵树的二进制资源（glb、贴图、音频）。运行时路径用 ctx.asset('<id>/xxx.glb')
tools/                构建/截图/Blender 脚本
docs/                 文档、考据、任务书
```

## 待机实况（preview）与进入关卡（2026-12-12 新增，用户要求）
用户：「待机页面要和具体关卡的内容有关。比如 SpaceX 关卡，就是一张火箭发射基地的实况，然后可以丝滑地进入具体的关卡。摇动滚轮时，每个关卡切换都有转场动画。」
- 外壳不再有独立的 hub 场景。滚轮选中一棵树后，外壳以 **`ctx.mode = 'preview'`** 挂载该树：树显示一个**可长时间循环的待机实况**（固定或极缓慢运镜的建立镜头，有环境动画与环境声，没有任何界面和提示），性能要比正式关卡更省。
- 树模块默认导出要加 **`supportsPreview: true`**，实例要提供 **`enter()`**：玩家轻触画面后外壳调用它，树从待机镜头**连续地**运镜/过渡进入关卡第一幕（不重新加载、不黑屏）。
- **定格画面 poster**：`public/assets/<id>/poster.jpg`（1688×780 左右，JPG ≤ 300KB），必须是待机实况**第一帧同一机位**的高质量截图——外壳在拨滚轮时显示它，加载完成后从它溶解到实况，两者一致才不会跳。用 `node tools/shot.mjs "/?tree=<id>&preview=1" --out ...` 截取后用 PIL 缩放保存。
- 开发时 `?tree=<id>` 默认直接以 play 模式进入；`?tree=<id>&preview=1` 以 preview 模式进入。
- preview 模式下树不要占用右下角，也不要显示标题（外壳显示标题与「轻触进入」）。

## 树模块接口（每棵树必须遵守）
`src/trees/<id>/index.js` 默认导出 `{ id, async mount(ctx) }`，`mount` 返回实例：
```js
{
  update(dt, t),        // 每帧调用，dt 秒（已截断到 ≤0.05）。树自己负责 renderer.render 或 composer.render
  resize(w, h, dpr),    // 视口变化
  pause(), resume(),    // 切后台/回前台
  dispose()             // 释放所有 GPU 资源、事件监听、定时器、音频；清空 ctx.ui
}
```
ctx 字段见 `src/core/context.js`。要点：
- 全站**只有一个 renderer**（ctx.renderer）。不要 new WebGLRenderer。dispose 时不要 dispose renderer。renderer 的全局状态（toneMapping、clearColor、shadowMap.enabled 等）你改了就要在 dispose 时还原。
- 加载过程中调用 `ctx.progress(0..1)`，到 1 时外壳淡出加载画面。
- 通关时调用 `ctx.complete({ id, name, desc })` 交出纪念物（每棵树一件，终章会用到）。
- 自己的 DOM 界面挂在 `ctx.ui` 里；文字组件优先用 `src/core/ui.js`（caption / hint / titleCard）。
- 右下角 `ctx.reserved` 区域（约 72px）是滚轮按钮，树的触摸手势不要在那里响应。
- 音频只用 `ctx.audio`（总线：music / sfx / ambience / voice）。不要 new AudioContext。
- 画质用 `ctx.quality`（low/mid/high）和 `ctx.profile`，三档都必须能跑。
- URL 参数 `ctx.params` 用于开发跳转，例如 `?tree=spacex&act=launch`。每棵树都要支持用参数直接跳到任意一幕/状态，方便截图自测。
- 在 `window.__debug` 上挂一些调试方法（例如 `goto(act)`），方便无头截图时 `--eval` 调用。

## 性能预算（手机，mid 档）
- 每棵树首次加载的资源 ≤ 20 MB（gzip 后），开篇+滚轮 ≤ 3 MB。
- draw call ≤ 250，三角面 ≤ 1.5M，贴图总量 ≤ 150 MB 显存。iPhone 单页内存超过约 1 GB 会被系统强制刷新。
- 贴图用 WebP/JPG（≤2048，low 档降到 1024），模型用 glb（可用 meshopt 压缩，`three/examples/jsm/libs/meshopt_decoder.module.js`）。
- 能程序化生成的就程序化生成（几何、噪声贴图、合成音效），减少下载。
- 目标 60 fps，最差不低于 30 fps。

## 兼容性坑（必须处理）
- iOS 音频必须在用户手势里解锁（外壳已在开篇第一次轻触时调用 audio.unlock()）。
- iOS 陀螺仪需要 `DeviceOrientationEvent.requestPermission()`，必须在点击回调里调用。
- iPhone 没有真全屏，没有 navigator.vibrate。
- 微信里长按会弹菜单，已全局禁用选择；不要用长按作为唯一交互。
- `100vh` 在移动端不准，用 `window.innerHeight` 或 `inset:0`。
- 注意 `env(safe-area-inset-*)` 刘海/底部横条。
- localStorage 可能抛异常，一律 try/catch。

## 自测
- `npx vite build` 必须通过。
- 截图：`node tools/shot.mjs "/?tree=<id>&..." --out shots/<id>/xxx.png --wait 5000`（自动起服务器，打印页面报错；默认 iPhone 横屏 844x390；`--size 390x844` 测竖屏降级；`--size 1440x900` 桌面）。可 `--seq 6 --interval 1000` 连拍、`--eval "js"`、`--tap x,y`。
- 截图后**自己看图**判断效果，不满意就继续改。交付前在 shots/<id>/ 里留下关键画面截图。
- 无报错退出码为 0。

## 协作规则（多个 agent 并行）
- 每个任务只能改自己任务书里列出的目录。**禁止修改**：index.html、src/main.js、src/core/**、package.json、package-lock.json、vite.config.js、其他任务的目录。
- 不要 git init、不要删除别人的文件。
- 完成后在自己目录写 `NOTES.md`：做了什么、怎么跳转调试、已知问题、还缺什么。
