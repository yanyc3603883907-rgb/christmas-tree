// 舞台层：待机实况与关卡之间的过渡。
// - 拨滚轮时：叠在画面上的「定格画面」（每棵树的 poster）按拨动方向滑入/溶解切换
// - 松手选中：先把当前 WebGL 画面截成快照盖住 → 切到新树的 poster → 新树实况加载好后 poster 溶解露出实况
// - 待机实况里轻触 → 树自己做镜头推进进入关卡（instance.enter），外壳只负责收起标题
import { isUnlocked } from '../../trees/registry.js';

const DUR = 560;

export function createStage({ root, trees }) {
  const el = document.createElement('div');
  el.className = 'stage';
  el.innerHTML = `
    <div class="st-layers"></div>
    <div class="st-title hide-in-immersive">
      <div class="st-code"></div>
      <div class="st-zh"></div>
      <div class="st-sub"></div>
    </div>
    <div class="st-progress"><i></i></div>
    <div class="st-hint"></div>`;
  const style = document.createElement('style');
  style.textContent = `
    .stage{position:fixed;inset:0;z-index:8;pointer-events:none}
    .st-layers{position:absolute;inset:0;overflow:hidden}
    .st-layer{position:absolute;inset:-2%;width:104%;height:104%;object-fit:cover;will-change:transform,opacity,filter;
      transition:transform ${DUR}ms var(--ease-out),opacity ${DUR}ms var(--ease-out),filter ${DUR}ms var(--ease-out)}
    .st-layer.fallback{display:flex;align-items:center;justify-content:center}
    .st-title{position:absolute;left:calc(7vw + var(--safe-left));top:calc(13vh + var(--safe-top));color:var(--frost);
      transition:opacity 1.2s var(--ease-out),transform 1.2s var(--ease-out);text-shadow:0 1px 18px rgba(0,0,0,.35)}
    .st-title.dim{opacity:.3}
    .st-title.off{opacity:0;transform:translateY(-6px)}
    .st-code{font:400 11px/1 var(--mono);letter-spacing:.42em;opacity:.78;margin-bottom:16px}
    .st-zh{font:400 clamp(26px,5.2vh,44px)/1.25 var(--serif);letter-spacing:.2em}
    .st-sub{margin-top:12px;font:400 13px/1.6 var(--serif);letter-spacing:.16em;opacity:.72}
    .st-title.swap .st-code,.st-title.swap .st-zh,.st-title.swap .st-sub{animation:st-swap ${DUR}ms var(--ease-out)}
    @keyframes st-swap{0%{opacity:0;transform:translateY(8px);filter:blur(4px)}100%{opacity:1;transform:none;filter:none}}
    .st-progress{position:absolute;left:0;right:0;bottom:0;height:1px;opacity:0;transition:opacity .4s}
    .st-progress.on{opacity:1}
    .st-progress i{display:block;height:100%;width:0;background:rgba(255,255,255,.7);transition:width .25s linear}
    .st-hint{position:absolute;left:50%;bottom:calc(26px + var(--safe-bottom));transform:translateX(-50%);
      font:400 12px/1 var(--serif);letter-spacing:.3em;color:var(--frost);opacity:0;transition:opacity .8s var(--ease-out);
      text-shadow:0 1px 10px rgba(0,0,0,.5);white-space:nowrap}
    .st-hint.on{opacity:.62;animation:st-breathe 3.2s ease-in-out infinite}
    @keyframes st-breathe{0%,100%{opacity:.62}50%{opacity:.32}}
  `;
  document.head.appendChild(style);
  root.appendChild(el);

  const layers = el.querySelector('.st-layers');
  const title = el.querySelector('.st-title');
  const bar = el.querySelector('.st-progress');
  const hintEl = el.querySelector('.st-hint');
  let posterId = null;
  let dimTimer = 0;

  function makePoster(def) {
    const img = new Image();
    img.className = 'st-layer';
    img.decoding = 'async';
    img.alt = '';
    img.src = `assets/${def.id}/poster.jpg`;
    img.onerror = () => {
      const d = document.createElement('div');
      d.className = 'st-layer fallback';
      d.style.background = `radial-gradient(ellipse at 62% 58%, ${def.accent}33 0%, #0b0b0e 62%, #050507 100%)`;
      d.style.cssText += ';' + img.style.cssText;
      if (img.parentNode) img.replaceWith(d);
    };
    return img;
  }

  function pushLayer(node, dir) {
    // dir: +1 = 新画面从右侧来（列表向后），-1 = 从左侧来，0 = 原地溶解
    const old = [...layers.children];
    node.style.opacity = '0';
    node.style.transform = `translateX(${dir * 3}%) scale(1.03)`;
    node.style.filter = 'blur(6px)';
    layers.appendChild(node);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      node.style.opacity = '1';
      node.style.transform = 'none';
      node.style.filter = 'none';
      old.forEach((o) => {
        o.style.opacity = '0';
        o.style.transform = `translateX(${-dir * 3}%) scale(1.02)`;
        o.style.filter = 'blur(8px)';
        setTimeout(() => o.remove(), DUR + 40);
      });
    }));
  }

  function setTitle(def, { dimAfter = 6000 } = {}) {
    clearTimeout(dimTimer);
    if (!def) { title.classList.remove('dim'); title.classList.add('off'); return; }
    const idx = trees.indexOf(def) + 1;
    title.querySelector('.st-code').textContent = `${String(idx).padStart(2, '0')} — ${def.en}`;
    title.querySelector('.st-zh').textContent = def.title;
    let sub = def.subtitle || '';
    if (!isUnlocked(def)) {
      const d = new Date(def.unlockAt);
      const days = Math.max(1, Math.ceil((d - Date.now()) / 86400000));
      sub = `${d.getMonth() + 1} 月 ${d.getDate()} 日 · 还有 ${days} 天`;
    }
    title.querySelector('.st-sub').textContent = sub;
    title.classList.remove('off', 'dim', 'swap');
    void title.offsetWidth;
    title.classList.add('swap');
    if (dimAfter) dimTimer = setTimeout(() => title.classList.add('dim'), dimAfter);
  }

  return {
    get posterId() { return posterId; },
    /** 拨滚轮时：显示某棵树的定格画面 */
    showPoster(def, dir = 0) {
      if (posterId === def.id && layers.children.length) return;
      posterId = def.id;
      pushLayer(makePoster(def), dir);
      setTitle(def);
    },
    /** 用当前 WebGL 画面的快照立即盖住（无动画），之后可以安全地换掉底下的树 */
    coverWith(snapshotCanvas) {
      if (!snapshotCanvas) return;
      snapshotCanvas.className = 'st-layer';
      [...layers.children].forEach((o) => o.remove());
      layers.appendChild(snapshotCanvas);
      posterId = null;
    },
    /** 溶解掉所有覆盖层，露出实况 */
    reveal(ms = 900) {
      posterId = null;
      [...layers.children].forEach((o) => {
        o.style.transition = `opacity ${ms}ms var(--ease-out), filter ${ms}ms var(--ease-out)`;
        o.style.opacity = '0';
        setTimeout(() => o.remove(), ms + 40);
      });
    },
    hasCover() { return layers.children.length > 0; },
    setTitle,
    progress(p) {
      bar.classList.toggle('on', p > 0 && p < 1);
      bar.querySelector('i').style.width = Math.round(Math.max(0, Math.min(1, p)) * 100) + '%';
    },
    hint(text) {
      hintEl.textContent = text || '';
      hintEl.classList.toggle('on', !!text);
    }
  };
}
