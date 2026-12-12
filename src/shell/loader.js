// 切换树时的加载画面：黑底，树名，细进度线。
export function createLoader(root) {
  const el = document.createElement('div');
  el.className = 'tree-loader';
  el.innerHTML = `
    <div class="tl-inner">
      <div class="tl-en"></div>
      <div class="tl-title"></div>
      <div class="tl-bar"><i></i></div>
      <div class="tl-msg"></div>
    </div>`;
  const style = document.createElement('style');
  style.textContent = `
    .tree-loader{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;
      background:var(--night);opacity:0;pointer-events:none;transition:opacity .6s var(--ease-out)}
    .tree-loader.on{opacity:1;pointer-events:auto}
    .tl-inner{text-align:center;width:min(70vw,320px)}
    .tl-en{font:500 11px/1 var(--mono);letter-spacing:.32em;color:var(--frost-dim);margin-bottom:14px}
    .tl-title{font:400 22px/1.3 var(--serif);letter-spacing:.12em;color:var(--frost);margin-bottom:28px}
    .tl-bar{height:1px;background:var(--frost-faint);overflow:hidden}
    .tl-bar i{display:block;height:100%;width:0;background:var(--frost);transition:width .3s linear}
    .tl-msg{margin-top:16px;font:12px/1.6 var(--sans);color:var(--frost-dim);min-height:1.6em}
  `;
  document.head.appendChild(style);
  root.appendChild(el);
  const bar = el.querySelector('.tl-bar i');
  return {
    show(def) {
      el.querySelector('.tl-en').textContent = def.en || '';
      el.querySelector('.tl-title').textContent = def.title || '';
      el.querySelector('.tl-msg').textContent = '';
      bar.style.width = '0%';
      el.classList.add('on');
    },
    progress(p) { bar.style.width = Math.round(Math.max(0, Math.min(1, p)) * 100) + '%'; },
    hide() { setTimeout(() => el.classList.remove('on'), 250); },
    error(def, e) {
      el.classList.add('on');
      el.querySelector('.tl-msg').textContent = (e && e.message) || '加载失败';
      setTimeout(() => el.classList.remove('on'), 2600);
    }
  };
}
