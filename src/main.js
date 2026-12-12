import { createRenderer } from './core/renderer.js';
import { audio } from './core/audio.js';
import { haptic } from './core/haptics.js';
import { getSettings } from './core/settings.js';
import { progress } from './core/store.js';
import { env } from './core/quality.js';
import { trees, getTree, isUnlocked } from './trees/registry.js';
import { playOpening } from './shell/opening/index.js';
import { createWheel } from './shell/wheel/index.js';
import { createStage } from './shell/stage/index.js';
import { createOrientGuard } from './shell/orient.js';
import { playFinale } from './shell/finale/index.js';

// ───────────────────────────────────────────────────────────────
// 外壳状态机：开篇 → 待机实况（某棵树的 preview 模式）⇄ 关卡（play 模式）
// 树模块若导出 supportsPreview: true，则先以 ctx.mode='preview' 挂载，玩家轻触后调用 instance.enter() 进入关卡；
// 否则直接以 ctx.mode='play' 挂载。
// ───────────────────────────────────────────────────────────────

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('gl');
const treeUI = document.getElementById('tree-ui');
const shellRoot = document.getElementById('shell');

const R = createRenderer(canvas);
const orient = createOrientGuard(shellRoot);
const stage = createStage({ root: shellRoot, trees });

function reservedArea() {
  const r = 72;
  return { x: window.innerWidth - r, y: window.innerHeight - r, r };
}
function inReserved(x, y) {
  const a = reservedArea();
  return x > a.x && y > a.y;
}

const baseCtx = () => ({
  renderer: R.renderer,
  canvas,
  ui: treeUI,
  size: { width: R.width, height: R.height, dpr: R.dpr },
  quality: R.tier,
  profile: R.profile,
  audio,
  haptic,
  settings: getSettings,
  params,
  env,
  reserved: reservedArea(),
  asset: (p) => 'assets/' + p.replace(/^\/+/, '')
});

let active = null;      // { id, instance, mode: 'preview' | 'play' }
let token = 0;          // 每次切换自增，用于丢弃过期的异步加载
let wheel = null;
let selecting = false;  // 松手后是否发生了选择

// ── 截取当前画面（必须在同一帧渲染之后同步执行，所以放进主循环）
let snapWaiters = [];
function snapshot() {
  if (!active) return Promise.resolve(null);
  return new Promise((res) => snapWaiters.push(res));
}
function takeSnapshot() {
  const c = document.createElement('canvas');
  c.width = canvas.width;
  c.height = canvas.height;
  try { c.getContext('2d').drawImage(canvas, 0, 0); } catch (_) { return null; }
  return c;
}

function dirBetween(fromId, toId) {
  const a = trees.findIndex((t) => t.id === fromId);
  const b = trees.findIndex((t) => t.id === toId);
  if (a < 0 || b < 0 || a === b) return 0;
  return b > a ? 1 : -1;
}

function disposeActive() {
  if (!active) return;
  try { active.instance.dispose(); } catch (e) { console.error(e); }
  active = null;
  treeUI.innerHTML = '';
}

/** 切到某棵树（待机实况；不支持 preview 的树直接进入关卡） */
async function selectTree(id, { forcePlay = false } = {}) {
  const def = getTree(id);
  if (!def) return;
  if (active && active.id === id) {
    if (stage.hasCover()) stage.reveal(500);
    return;
  }
  const my = ++token;
  const fromId = active ? active.id : stage.posterId;

  // 1. 快照盖住当前画面，然后切到新树的定格画面
  if (active) {
    const snap = await snapshot();
    if (my !== token) return;
    stage.coverWith(snap);
  }
  stage.showPoster(def, dirBetween(fromId, id));
  disposeActive();
  wheel && wheel.setActive && wheel.setActive(id);
  stage.hint('');

  if (!isUnlocked(def)) return; // 未解锁：停在定格画面与倒计时

  // 2. 加载新树
  try {
    const mod = await def.load();
    if (my !== token) return;
    const supportsPreview = !!mod.default.supportsPreview && !forcePlay;
    const mode = supportsPreview ? 'preview' : 'play';
    stage.progress(0.02);
    const instance = await mod.default.mount({
      ...baseCtx(),
      mode,
      progress: (p) => { if (my === token) stage.progress(p); },
      complete: (memento) => {
        progress.addMemento(id, memento);
        window.dispatchEvent(new CustomEvent('trees:memento', { detail: { id, memento } }));
      }
    });
    if (my !== token) { try { instance.dispose(); } catch (_) {} return; }
    active = { id, instance, mode };
    progress.visit(id);
    try { localStorage.setItem('trees2026.last', id); } catch (_) {}
    instance.resize && instance.resize(R.width, R.height, R.dpr);
    stage.progress(1);
    // 多渲染两帧再溶解，避免露出空白帧
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (my !== token) return;
      stage.reveal(1000);
      if (mode === 'preview') stage.hint('轻 触 进 入');
      else stage.setTitle(null);
    }));
    wheel && wheel.setVisible && wheel.setVisible(mode === 'preview');
  } catch (e) {
    console.error(e);
    stage.progress(0);
  }
}

/** 待机实况中轻触 → 进入关卡 */
function enterPlay() {
  if (!active || active.mode !== 'preview') return;
  active.mode = 'play';
  stage.hint('');
  stage.setTitle(null);
  wheel && wheel.setVisible && wheel.setVisible(false);
  try { active.instance.enter && active.instance.enter(); } catch (e) { console.error(e); }
}

canvas.addEventListener('pointerup', (e) => {
  if (inReserved(e.clientX, e.clientY)) return;
  if (active && active.mode === 'preview' && !stage.hasCover()) enterPlay();
});

// 拨滚轮时松手但没有选中任何新树（例如停在未解锁项上），把画面还原到当前实况
window.addEventListener('pointerup', () => {
  if (!wheel) return;
  selecting = false;
  setTimeout(() => {
    if (selecting || !active) return;
    if (stage.posterId && stage.posterId !== active.id) {
      stage.setTitle(active.mode === 'preview' ? getTree(active.id) : null);
      stage.reveal(450);
    }
  }, 80);
}, true);

R.onResize((w, h, dpr) => {
  if (active && active.instance.resize) active.instance.resize(w, h, dpr);
});

// ── 主循环
let last = performance.now();
let running = true;
function frame(now) {
  if (!running) return;
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (active) {
    active.instance.update(dt, now / 1000);
    if (snapWaiters.length) {
      const snap = takeSnapshot();
      snapWaiters.forEach((r) => r(snap));
      snapWaiters = [];
    }
  } else {
    snapWaiters.forEach((r) => r(null));
    snapWaiters = [];
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    running = false;
    active && active.instance.pause && active.instance.pause();
  } else if (!running) {
    running = true;
    last = performance.now();
    active && active.instance.resume && active.instance.resume();
    requestAnimationFrame(frame);
  }
});

window.addEventListener('trees:contextlost', () => {
  stage.hint('画面中断了，请刷新页面');
});

// ── 终章：六件纪念物集齐后播放一次（之后可用 ?finale=1 重看）
const FINALE_KEY = 'trees2026.finaleSeen';
let finalePlaying = false;
async function maybeFinale(force = false) {
  if (finalePlaying) return;
  const ms = progress.mementos();
  const all = trees.every((t) => ms[t.id]);
  let seen = false;
  try { seen = localStorage.getItem(FINALE_KEY) === '1'; } catch (_) {}
  if (!force && (!all || seen)) return;
  finalePlaying = true;
  if (!force) await new Promise((r) => setTimeout(r, 9000)); // 让这棵树自己的结尾先走完
  const demo = force && !all;
  const mementos = demo
    ? { spacex: { id: 'bell', name: '一枚铃铛' }, doubao: { id: 'red-scarf', name: '红围巾' }, claude: { id: 'paper-crane', name: '纸鹤' }, gemini: { id: 'phaethon', name: '一粒法厄同' }, gpt: { id: 'yellow-circle', name: '一个黄色圆圈' }, deepseek: { id: 'marine-snow', name: '一粒海雪' } }
    : ms;
  active && active.instance.pause && active.instance.pause();
  await playFinale({ root: shellRoot, audio, mementos, trees });
  active && active.instance.resume && active.instance.resume();
  if (!demo) { try { localStorage.setItem(FINALE_KEY, '1'); } catch (_) {} }
  finalePlaying = false;
}
window.addEventListener('trees:memento', () => maybeFinale());

// 调试入口（无头截图与泄漏测试用）
(window.__debug ??= {}).shell = {
  select: (id) => selectTree(id),
  enter: () => enterPlay(),
  active: () => (active ? { id: active.id, mode: active.mode } : null),
  finale: () => maybeFinale(true),
  memory: () => {
    const i = R.renderer.info;
    return { geometries: i.memory.geometries, textures: i.memory.textures, programs: (i.programs || []).length, calls: i.render.calls, triangles: i.render.triangles, heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null };
  }
};

async function boot() {
  requestAnimationFrame(frame);

  const directTree = params.get('tree');
  const skipOpening = !!directTree || params.get('skip') === '1';

  // 开篇期间就开始预载第一棵树的定格画面
  let firstId = directTree;
  if (!firstId) {
    try { firstId = localStorage.getItem('trees2026.last'); } catch (_) {}
    if (!getTree(firstId) || !isUnlocked(getTree(firstId))) firstId = trees[0].id;
  }
  new Image().src = `assets/${firstId}/poster.jpg`;

  if (!skipOpening) {
    await playOpening({ root: shellRoot, audio, seen: progress.seenOpening, onFirstTap: () => orient.tryLock() });
    progress.markOpeningSeen();
  } else {
    const unlock = () => { audio.unlock(); orient.tryLock(); window.removeEventListener('pointerup', unlock); };
    window.addEventListener('pointerup', unlock);
  }

  wheel = createWheel({
    root: shellRoot,
    trees,
    audio,
    haptic,
    renderer: R,
    isUnlocked,
    // 拨动中：背景切换到聚焦树的定格画面（回到当前树则还原实况）
    onFocus: (id) => {
      const def = getTree(id);
      if (!def) return;
      if (active && id === active.id) {
        stage.setTitle(active.mode === 'preview' ? def : null);
        if (stage.hasCover()) stage.reveal(380);
        return;
      }
      stage.showPoster(def, dirBetween(stage.posterId || (active && active.id), id));
    },
    // 松手选中
    onSelect: (id) => { selecting = true; selectTree(id); }
  });

  // ?play=1 直接进关卡（开发用）
  selectTree(firstId, { forcePlay: !!directTree && params.get('preview') !== '1' });
  if (!directTree) wheel.hint && wheel.hint();
  if (params.get('finale') === '1') maybeFinale(true);
}

boot();
