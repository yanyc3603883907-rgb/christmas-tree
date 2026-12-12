// 各棵树共用的 DOM 文字组件：字幕、提示、标题卡。统一字体与动效，避免六棵树六种界面风格。
// 用法：import { caption, hint, titleCard } from '../../core/ui.js';

let styleInjected = false;
function injectStyle() {
  if (styleInjected) return;
  styleInjected = true;
  const s = document.createElement('style');
  s.textContent = `
  .ui-caption{position:absolute;left:50%;bottom:calc(64px + var(--safe-bottom));transform:translate(-50%,8px);
    max-width:min(86vw,560px);text-align:center;font:400 15px/1.75 var(--serif);letter-spacing:.06em;color:var(--frost);
    text-shadow:0 1px 12px rgba(0,0,0,.65);opacity:0;transition:opacity .9s var(--ease-out),transform .9s var(--ease-out);pointer-events:none}
  .ui-caption.on{opacity:1;transform:translate(-50%,0)}
  .ui-caption small{display:block;font:500 10px/1.6 var(--mono);letter-spacing:.28em;color:var(--frost-dim);margin-bottom:4px;text-transform:uppercase}
  .ui-hint{position:absolute;left:50%;top:calc(22px + var(--safe-top));transform:translateX(-50%);
    padding:7px 14px;border-radius:999px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
    border:.5px solid var(--glass-edge);font:500 12px/1.4 var(--sans);letter-spacing:.04em;color:var(--frost);
    opacity:0;transition:opacity .5s var(--ease-out);pointer-events:none;white-space:nowrap}
  .ui-hint.on{opacity:1}
  .ui-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;
    opacity:0;transition:opacity 1.6s var(--ease-out)}
  .ui-title.on{opacity:1}
  .ui-title .en{font:500 11px/1 var(--mono);letter-spacing:.42em;color:var(--frost-dim);margin-bottom:18px;padding-left:.42em}
  .ui-title .zh{font:400 30px/1.3 var(--serif);letter-spacing:.24em;color:var(--frost);padding-left:.24em}
  .ui-title .sub{margin-top:14px;font:400 13px/1.6 var(--serif);letter-spacing:.16em;color:var(--frost-dim)}
  `;
  document.head.appendChild(s);
}

function el(parent, cls, html) {
  injectStyle();
  const d = document.createElement('div');
  d.className = cls;
  d.innerHTML = html;
  parent.appendChild(d);
  return d;
}

/** 底部字幕。返回 Promise，显示 duration 秒后淡出并移除。label 是上方的小号等宽标签（如 T-00:00:10） */
export function caption(parent, text, { duration = 3.5, label = '' } = {}) {
  const d = el(parent, 'ui-caption hide-in-immersive', (label ? `<small>${label}</small>` : '') + text);
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on')));
  return new Promise((res) => {
    setTimeout(() => {
      d.classList.remove('on');
      setTimeout(() => { d.remove(); res(); }, 900);
    }, duration * 1000);
  });
}

/** 顶部胶囊提示（操作指引）。返回 { hide() } */
export function hint(parent, text) {
  const d = el(parent, 'ui-hint', text);
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on')));
  return {
    set(t) { d.textContent = t; },
    hide() { d.classList.remove('on'); setTimeout(() => d.remove(), 500); }
  };
}

/** 进入每棵树时的标题卡 */
export function titleCard(parent, { en, zh, sub = '' }, { duration = 3.2 } = {}) {
  const d = el(parent, 'ui-title', `<div class="en">${en}</div><div class="zh">${zh}</div>${sub ? `<div class="sub">${sub}</div>` : ''}`);
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on')));
  return new Promise((res) => {
    setTimeout(() => {
      d.classList.remove('on');
      setTimeout(() => { d.remove(); res(); }, 1600);
    }, duration * 1000);
  });
}
