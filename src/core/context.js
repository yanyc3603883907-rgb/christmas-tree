// 传给每棵树 mount(ctx) 的上下文。类型说明见 docs/ARCHITECTURE.md

/**
 * @typedef {Object} TreeContext
 * @property {import('three').WebGLRenderer} renderer  全站唯一 renderer。树自己调用 renderer.render / composer.render
 * @property {HTMLCanvasElement} canvas
 * @property {HTMLDivElement} ui        这棵树专属的 DOM 层（字幕、HUD、按钮）。dispose 时清空
 * @property {{width:number,height:number,dpr:number}} size
 * @property {'low'|'mid'|'high'} quality
 * @property {Object} profile           tierProfile[quality]
 * @property {Object} audio             core/audio.js 的 audio 对象
 * @property {Function} haptic          core/haptics.js
 * @property {() => Object} settings    读当前设置
 * @property {(p:number) => void} progress   加载进度 0..1，到 1 时外壳淡出加载画面
 * @property {(memento:{id:string,name:string,desc:string}) => void} complete  通关，交出纪念物
 * @property {(path:string) => string} asset  资源路径解析：ctx.asset('spacex/starship.glb') → 'assets/spacex/starship.glb'
 * @property {URLSearchParams} params   URL 参数，开发用（例如 ?tree=spacex&act=launch）
 * @property {{x:number,y:number,r:number}} reserved  右下角滚轮占用区域（CSS 像素，视口坐标）。树的手势不要抢这里
 * @property {Object} env               core/quality.js 的 env（isIOS / isWeChat ...）
 */

export function makeContext(base, extra) {
  return { ...base, ...extra };
}
