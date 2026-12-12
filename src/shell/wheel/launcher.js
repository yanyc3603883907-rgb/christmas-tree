import './launcher.css';

const HINT_KEY = 'trees2026.wheel.selected';
export function createLauncher(shell) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'sw-dot';
  button.setAttribute('aria-label','按住滑动选树，向左上拉出设置。键盘用方向键选择，回车确认');
  button.setAttribute('aria-expanded','false');
  button.innerHTML = '<i></i><span aria-hidden="true">按住这里，选一棵树</span>';
  shell.appendChild(button);
  let dismissed = false;
  try { dismissed = localStorage.getItem(HINT_KEY) === '1'; } catch {}
  return {
    button,
    film: button.firstChild,
    hint() { if (!dismissed) button.classList.add('hint'); },
    dismiss(success = false) {
      button.classList.remove('hint');
      if (dismissed || !success) return;
      dismissed = true;
      try { localStorage.setItem(HINT_KEY,'1'); } catch {}
    }
  };
}
