// 横屏优先：手机竖着拿时盖一层提示。用户可以选「竖着看也行」关掉（本次会话内不再提示）。
import { env } from '../core/quality.js';
import { enterFullscreen, fullscreenSupported } from '../core/fullscreen.js';

export function createOrientGuard(root) {
  if (!env.isMobile) return { tryLock() {} };
  let dismissed = false;
  const el = document.createElement('div');
  el.className = 'orient-guard';
  const lockTip = env.isIOS
    ? '如果转不过来：从右上角下拉打开控制中心，关掉「竖排方向锁定」'
    : '如果转不过来：下拉通知栏，打开「自动旋转」';
  el.innerHTML = `
    <div class="og-phone"><i></i></div>
    <div class="og-zh">请把手机横过来</div>
    <div class="og-tip">${lockTip}</div>
    <button class="og-skip" type="button">竖着看也行</button>`;
  const style = document.createElement('style');
  style.textContent = `
    .orient-guard{position:fixed;inset:0;z-index:100;display:none;flex-direction:column;align-items:center;justify-content:center;
      background:var(--night);color:var(--frost);text-align:center;padding:0 36px}
    .orient-guard.on{display:flex}
    .og-phone{width:38px;height:64px;border:1.5px solid var(--frost);border-radius:8px;position:relative;margin-bottom:34px;
      animation:og-rot 2.8s var(--ease-out) infinite}
    .og-phone i{position:absolute;left:50%;bottom:5px;width:10px;height:1.5px;margin-left:-5px;background:var(--frost-dim);border-radius:1px}
    @keyframes og-rot{0%,18%{transform:rotate(0)}48%,82%{transform:rotate(-90deg)}100%{transform:rotate(0)}}
    .og-zh{font:400 19px/1.4 var(--serif);letter-spacing:.2em;padding-left:.2em}
    .og-tip{margin-top:16px;font:12px/1.8 var(--sans);color:var(--frost-dim);max-width:260px}
    .og-skip{margin-top:40px;background:none;border:0;color:var(--frost-dim);font:12px/1 var(--sans);letter-spacing:.1em;
      padding:10px 14px;text-decoration:underline;text-underline-offset:4px}
  `;
  document.head.appendChild(style);
  root.appendChild(el);

  function check() {
    const portrait = window.innerHeight > window.innerWidth;
    el.classList.toggle('on', portrait && !dismissed);
  }
  el.querySelector('.og-skip').addEventListener('click', () => { dismissed = true; check(); });
  window.addEventListener('resize', check);
  window.addEventListener('orientationchange', () => setTimeout(check, 200));
  check();

  return {
    // 在用户手势里调用：安卓可以进全屏并锁横屏
    tryLock() {
      if (env.isAndroid && fullscreenSupported()) enterFullscreen('landscape');
    }
  };
}
