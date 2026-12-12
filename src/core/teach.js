// 教学组件：「幽灵手指」——全作品统一的操作引导。
//
// 原则：用到时才教、一次一个动作、做到就消失且永不再出现、卡住才再提醒、永不卡关。
//
// 用法（树里）：
//   import { teach } from '../../core/teach.js';
//   const t = teach(ctx.ui, {
//     id: 'gemini.exposure',          // 全局唯一，做到后记入本机，永不再教
//     gesture: 'hold',                // tap | double-tap | hold | drag-x | drag-y | drag-left | drag-right | swipe-up | swipe-down | pinch-out | pinch-in | circle | two-thumbs | tilt
//     at: { x: 0.5, y: 0.45 },        // 视口比例坐标；或 'left' | 'right' | 'center'
//     text: '按住，开始曝光',          // ≤ 10 个字
//     delay: 0.6,                     // 秒；出现前等待
//     idle: 12,                       // 秒；做到之前若这么久没有任何操作，再提醒一次
//   });
//   …玩家做到了： t.done();
//   …这一段结束（不管做没做到）： t.cancel();
//
// 全局：teach.reset() 清除所有「已学会」记录（设置页「重新看引导」用）。

const KEY = 'trees2026.learned.v1';
let learned = {};
try { learned = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) { learned = {}; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(learned)); } catch (_) { /* 忽略 */ } }

let styled = false;
function injectStyle() {
  if (styled) return;
  styled = true;
  const s = document.createElement('style');
  s.textContent = `
  .tch{position:absolute;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity .6s var(--ease-out)}
  .tch.on{opacity:1}
  .tch-hand{position:absolute;width:0;height:0}
  .tch-dot{position:absolute;left:-11px;top:-11px;width:22px;height:22px;border-radius:50%;
    background:rgba(255,255,255,.34);box-shadow:0 0 0 1px rgba(255,255,255,.55),0 2px 14px rgba(0,0,0,.28);
    -webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
  .tch-dot.b{display:none}
  .tch-ring{position:absolute;left:-11px;top:-11px;width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,.7);opacity:0}
  .tch-arc{position:absolute;left:-17px;top:-17px;width:34px;height:34px;display:none}
  .tch-arc circle{fill:none;stroke:rgba(255,255,255,.85);stroke-width:1.5;stroke-dasharray:100;stroke-dashoffset:100;transform:rotate(-90deg);transform-origin:50% 50%}
  .tch-path{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .tch-path path{fill:none;stroke:rgba(255,255,255,.35);stroke-width:1.2;stroke-dasharray:3 5}
  .tch-text{position:absolute;transform:translate(-50%,0);white-space:nowrap;font:400 13px/1.4 var(--serif);letter-spacing:.12em;
    color:rgba(255,255,255,.92);text-shadow:0 1px 10px rgba(0,0,0,.6)}
  .tch.dark .tch-dot{background:rgba(20,18,16,.18);box-shadow:0 0 0 1px rgba(20,18,16,.45),0 2px 10px rgba(0,0,0,.12)}
  .tch.dark .tch-ring{border-color:rgba(20,18,16,.55)}
  .tch.dark .tch-arc circle{stroke:rgba(20,18,16,.7)}
  .tch.dark .tch-path path{stroke:rgba(20,18,16,.3)}
  .tch.dark .tch-text{color:rgba(30,26,22,.85);text-shadow:none}

  /* 各手势的循环动画：周期 2.4s */
  .g-tap .a{animation:t-tap 2.4s infinite}
  .g-tap .tch-ring{animation:t-ripple 2.4s infinite}
  @keyframes t-tap{0%,30%{transform:scale(1)}36%{transform:scale(.78)}46%,100%{transform:scale(1)}}
  @keyframes t-ripple{0%,34%{opacity:0;transform:scale(1)}38%{opacity:.9}70%,100%{opacity:0;transform:scale(2.6)}}
  .g-double-tap .a{animation:t-dtap 2.4s infinite}
  .g-double-tap .tch-ring{animation:t-dripple 2.4s infinite}
  @keyframes t-dtap{0%,26%{transform:scale(1)}30%{transform:scale(.78)}34%{transform:scale(1)}40%{transform:scale(.78)}44%,100%{transform:scale(1)}}
  @keyframes t-dripple{0%,38%{opacity:0;transform:scale(1)}42%{opacity:.9}74%,100%{opacity:0;transform:scale(2.8)}}
  .g-hold .a{animation:t-hold 2.4s infinite}
  .g-hold .tch-arc{display:block}
  .g-hold .tch-arc circle{animation:t-arc 2.4s infinite}
  @keyframes t-hold{0%,12%{transform:scale(1)}18%,78%{transform:scale(.8)}86%,100%{transform:scale(1)}}
  @keyframes t-arc{0%,18%{stroke-dashoffset:100;opacity:1}78%{stroke-dashoffset:0;opacity:1}90%,100%{stroke-dashoffset:0;opacity:0}}
  .tch-hand.mv{animation:var(--mv) 2.4s cubic-bezier(.45,.05,.3,1) infinite}
  .tch-hand.mv .a{animation:t-press 2.4s infinite}
  @keyframes t-press{0%,10%{transform:scale(1);opacity:0}16%{opacity:1;transform:scale(.82)}74%{opacity:1;transform:scale(.82)}84%,100%{opacity:0;transform:scale(1)}}
  .g-pinch-out .b,.g-pinch-in .b,.g-two-thumbs .b{display:block}
  .g-tilt .a{animation:t-tilt 2.4s ease-in-out infinite}
  @keyframes t-tilt{0%,100%{transform:translateX(-18px)}50%{transform:translateX(18px)}}
  `;
  document.head.appendChild(s);
}

// 每种拖动手势的位移路径（像素，相对起点）
const MOVES = {
  'drag-x': [[-60, 0], [60, 0]],
  'drag-left': [[50, 0], [-60, 0]],
  'drag-right': [[-50, 0], [60, 0]],
  'drag-y': [[0, 40], [0, -40]],
  'swipe-up': [[0, 40], [0, -50]],
  'swipe-down': [[0, -40], [0, 50]]
};

let kfId = 0;
function moveKeyframes(from, to) {
  const name = 'tmv' + (++kfId);
  const s = document.createElement('style');
  s.textContent = `@keyframes ${name}{0%,14%{transform:translate(${from[0]}px,${from[1]}px)}74%{transform:translate(${to[0]}px,${to[1]}px)}100%{transform:translate(${to[0]}px,${to[1]}px)}}`;
  document.head.appendChild(s);
  return { name, el: s };
}

function resolveAt(at) {
  if (at === 'left') return { x: 0.26, y: 0.62 };
  if (at === 'right') return { x: 0.68, y: 0.5 };
  if (!at || at === 'center') return { x: 0.5, y: 0.5 };
  return at;
}

export function teach(parent, opts) {
  const { id, gesture = 'tap', text = '', delay = 0.6, idle = 12, tone = 'light', textBelow = true } = opts;
  if (!id || learned[id] || !parent) return { done() { if (id) { learned[id] = 1; save(); } }, cancel() {}, get learned() { return true; } };
  injectStyle();
  const at = resolveAt(opts.at);
  const el = document.createElement('div');
  el.className = 'tch g-' + gesture + (tone === 'dark' ? ' dark' : '');
  el.setAttribute('aria-hidden', 'true');
  const hand = document.createElement('div');
  hand.className = 'tch-hand';
  hand.innerHTML = `<div class="tch-dot a"></div><div class="tch-ring"></div>
    <svg class="tch-arc" viewBox="0 0 34 34"><circle cx="17" cy="17" r="15.9" pathLength="100"/></svg>`;
  el.appendChild(hand);
  let extra = null;
  let kf = null;

  function place() {
    const w = parent.clientWidth || window.innerWidth;
    const h = parent.clientHeight || window.innerHeight;
    const x = at.x * w, y = at.y * h;
    hand.style.left = x + 'px';
    hand.style.top = y + 'px';
    if (label) { label.style.left = x + 'px'; label.style.top = (textBelow ? y + 34 : y - 52) + 'px'; }
  }

  if (MOVES[gesture]) {
    const [from, to] = MOVES[gesture];
    kf = moveKeyframes(from, to);
    hand.classList.add('mv');
    hand.style.setProperty('--mv', kf.name);
  } else if (gesture === 'pinch-out' || gesture === 'pinch-in') {
    // 两个点向外/向内分开
    const out = gesture === 'pinch-out';
    const k1 = moveKeyframes(out ? [-8, 8] : [-46, 46], out ? [-46, 46] : [-8, 8]);
    const k2 = moveKeyframes(out ? [8, -8] : [46, -46], out ? [46, -46] : [8, -8]);
    hand.classList.add('mv');
    hand.style.setProperty('--mv', k1.name);
    const hand2 = hand.cloneNode(true);
    hand2.style.setProperty('--mv', k2.name);
    el.appendChild(hand2);
    extra = { hand2, styles: [k1.el, k2.el] };
  } else if (gesture === 'circle') {
    const name = 'tcirc' + (++kfId);
    const s = document.createElement('style');
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      pts.push(`${10 + (i / 8) * 70}%{transform:translate(${(Math.cos(a) * 38).toFixed(1)}px,${(Math.sin(a) * 30).toFixed(1)}px)}`);
    }
    s.textContent = `@keyframes ${name}{0%{transform:translate(0,-30px)}${pts.join('')}100%{transform:translate(0,-30px)}}`;
    document.head.appendChild(s);
    hand.classList.add('mv');
    hand.style.setProperty('--mv', name);
    extra = { styles: [s] };
  } else if (gesture === 'two-thumbs') {
    const hand2 = hand.cloneNode(true);
    el.appendChild(hand2);
    extra = { hand2, two: true };
  }

  const label = text ? document.createElement('div') : null;
  if (label) { label.className = 'tch-text'; label.textContent = text; el.appendChild(label); }

  if (extra && extra.two) {
    // 两根拇指：左右各一个点
    const w = () => parent.clientWidth || window.innerWidth;
    const h = () => parent.clientHeight || window.innerHeight;
    const placeTwo = () => {
      hand.style.left = w() * 0.22 + 'px'; hand.style.top = h() * 0.6 + 'px';
      extra.hand2.style.left = w() * 0.7 + 'px'; extra.hand2.style.top = h() * 0.6 + 'px';
      if (label) { label.style.left = w() * 0.46 + 'px'; label.style.top = h() * 0.6 + 34 + 'px'; }
    };
    placeTwo();
    window.addEventListener('resize', placeTwo);
  } else {
    place();
    if (extra && extra.hand2) { extra.hand2.style.left = hand.style.left; extra.hand2.style.top = hand.style.top; }
    window.addEventListener('resize', place);
  }

  parent.appendChild(el);
  let finished = false;
  let showTimer = setTimeout(show, delay * 1000);
  let idleTimer = 0;
  let hideTimer = 0;

  function show() {
    if (finished) return;
    el.classList.add('on');
    // 显示 7 秒后自动淡出；之后若仍未做到且空闲 idle 秒，再出现一次
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { el.classList.remove('on'); armIdle(); }, 7000);
  }
  function armIdle() {
    clearTimeout(idleTimer);
    if (finished || !idle) return;
    idleTimer = setTimeout(show, idle * 1000);
  }
  // 任何操作都重置空闲计时
  const onAny = () => { if (!el.classList.contains('on')) armIdle(); };
  window.addEventListener('pointerdown', onAny, true);

  function teardown() {
    finished = true;
    clearTimeout(showTimer); clearTimeout(idleTimer); clearTimeout(hideTimer);
    window.removeEventListener('pointerdown', onAny, true);
    window.removeEventListener('resize', place);
    el.classList.remove('on');
    setTimeout(() => {
      el.remove();
      if (kf) kf.el.remove();
      if (extra && extra.styles) extra.styles.forEach((s) => s.remove());
    }, 700);
  }

  return {
    get learned() { return false; },
    /** 玩家做到了：淡出并永久记住 */
    done() { if (finished) return; learned[id] = 1; save(); teardown(); },
    /** 这一段结束：淡出，但不记为学会（下次还会教） */
    cancel() { if (!finished) teardown(); },
    /** 立即再显示一次（例如玩家做了错误的手势） */
    nudge() { if (!finished) show(); }
  };
}

teach.reset = () => { learned = {}; save(); };
teach.isLearned = (id) => !!learned[id];
