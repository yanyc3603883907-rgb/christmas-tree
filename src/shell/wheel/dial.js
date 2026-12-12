import { progress } from '../../core/store.js';
import { countdown } from './countdown.js';
import { stamp } from './icons.js';
import './dial.css';

function ticks() {
  let lines = '';
  for (let i=-14; i<=14; ++i) {
    if (Math.abs(i)<2) continue;
    const length = i%4 === 0 ? 7 : 3;
    lines += `<path transform="rotate(${i*3} 360 360)" d="M360 34v${length}"/>`;
  }
  return `<svg class="sw-ticks" viewBox="0 0 360 360" aria-hidden="true"><g transform="rotate(-45 360 360)">${lines}</g></svg>`;
}

export function createDial(shell, trees, isUnlocked) {
  const panel = document.createElement('div');
  panel.className = 'sw-panel';
  panel.hidden = true;
  panel.innerHTML = `<div class="sw-dial">
    <div class="sw-ring">${ticks()}
      <button class="sw-pull" aria-label="设置，可向左上拉开"></button>
      <div class="sw-names"></div>
      <i class="sw-led"></i><i class="sw-dent"></i>
    </div>
    <div class="sw-enter" aria-hidden="true"></div>
  </div><div class="sw-note" role="status"></div>`;
  shell.appendChild(panel);
  const dial = panel.firstChild;
  const ring = panel.querySelector('.sw-ring');
  const enter = panel.querySelector('.sw-enter');
  const led = panel.querySelector('.sw-led');
  const names = panel.querySelector('.sw-names');
  // 两端各向内收一点，留出图标放大和边缘抗锯齿的空间。
  const angleFor = i => (i+.5)*Math.PI/(2*trees.length)
    + (i===0 ? .028 : i===trees.length-1 ? -.028 : 0);
  const labels = trees.map((tree,i) => {
    const label = document.createElement('button');
    label.className = 'sw-name';
    label.dataset.index = i;
    label.innerHTML = stamp(tree.id);
    const angle = angleFor(i);
    const x = -128*Math.cos(angle), y = -128*Math.sin(angle);
    label.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    names.appendChild(label);
    return label;
  });
  function refresh() {
    trees.forEach((tree,i) => {
      const label = labels[i];
      const locked = !isUnlocked(tree);
      label.classList.toggle('locked',locked);
      label.classList.toggle('collected',progress.hasMemento(tree.id));
      label.setAttribute('aria-label',tree.title + (locked?'，'+countdown(tree):''));
      label.setAttribute('aria-disabled',String(locked));
    });
  }
  const note = panel.querySelector('.sw-note');
  function draw(active, pulling) {
    labels.forEach((label,i) => {
      label.classList.toggle('focused',active===i && !pulling);
      label.tabIndex = i===active ? 0 : -1;
    });
    const tree = trees[active];
    const locked = !isUnlocked(tree);
    const angle = angleFor(active);
    led.style.transform = `translate(${-108*Math.cos(angle)}px,${-108*Math.sin(angle)}px)`;
    led.hidden = pulling;
    note.classList.toggle('pulling',!!pulling);
    led.classList.toggle('dim',locked);
    const message = pulling ? '松开进入设置' : locked ? countdown(tree) : '';
    if(note.textContent!==message) note.textContent = message;
    note.hidden = !message;
  }
  function flash(reduced) {
    if (reduced) return;
    for (const mark of ring.querySelectorAll('.sw-ticks path:nth-child(13),.sw-ticks path:nth-child(14)'))
      mark.animate([{stroke:'#ffefd2',strokeWidth:2.4},{stroke:'#887463',strokeWidth:.85}],{duration:270});
    led.animate([{opacity:.6},{opacity:1,offset:.26},{opacity:.8}],{duration:350});
  }
  return {panel,dial,ring,enter,note,draw,refresh,flash};
}

