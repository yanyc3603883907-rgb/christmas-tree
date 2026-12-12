import { createLauncher } from './launcher.js';
import { createDial } from './dial.js';
import { Spring, mod, clamp } from './motion.js';
import { createSettings } from '../settings/index.js';
import { getSettings, onSettings } from '../../core/settings.js';

export function createWheel({root, trees, audio, haptic, renderer, isUnlocked, onFocus, onSelect}) {
  const shell = document.createElement('div');
  shell.className = 'sw-shell';
  root.appendChild(shell);
  const launcher = createLauncher(shell);
  const {button,film} = launcher;
  const {panel,dial,ring,enter,note,draw,refresh,flash} = createDial(shell,trees,isUnlocked);
  const dent = ring.querySelector('.sw-dent');
  const settings = createSettings(shell,renderer,()=>close());
  const {wall,interior} = settings;
  const size = new Spring(), expansion = new Spring(), press = new Spring();
  const springs = [size, expansion, press];
  const sector = Math.PI/(2*trees.length);
  let wallRadius = 0, material = 0, radius, frame, last, timer, reduced;
  let mode = 'closed', active = -1, focus = 0, drag = null;
  const emit = (name,detail) => window.dispatchEvent(new CustomEvent('trees:'+name,{detail}));

  function sync() {
    reduced = getSettings().reducedMotion;
    shell.classList.toggle('reduced',reduced);
    schedule();
  }
  const unsubscribe = onSettings(sync);
  function resize() {
    if (drag) close();
    radius = Math.min(190,innerHeight*.46,innerWidth*.62);
    shell.style.setProperty('--radius',radius+'px');
    if (!wall.hidden) measureWall();
    schedule();
  }
  function measureWall() {
    wallRadius = Math.hypot(wall.offsetWidth,wall.offsetHeight)+2;
  }
  function focusAt(n, tick=true) {
    const changed = focus!==n;
    focus = n;
    if (changed && tick) {
      audio.tick(.64,.14);
      haptic(6);
      flash(reduced);
    }
    if (changed) onFocus(trees[n].id);
    draw(n,drag?.pull);
  }
  function paint() {
    const s = Math.max(0,size.x), e = clamp(expansion.x);
    const r = 32 + (radius-32)*s + (wallRadius-radius)*e;
    const opacity = material*material*(3-2*material);
    film.style.opacity = 1-opacity;
    film.style.transform = 'scale('+Math.min(r,radius*1.4)/32+')';
    panel.hidden = mode==='closed' && size.rest && expansion.rest && !material;
    if (panel.hidden) { wall.hidden=true; return; }
    dial.style.transform = 'scale('+Math.min(r,radius*1.4)/180+')';
    dial.style.opacity = opacity*clamp(1-e*4);
    note.style.opacity = mode==='wheel' ? opacity : 0;
    ring.style.transform = 'scale('+(1-.012*press.x)+')';
    ring.style.opacity = enter.style.opacity = clamp(1-e*6)*clamp(3*s-1);
    dent.style.opacity = press.x;
    if (drag) dent.style.transform = `translate(${-drag.dx*180/r}px,${-drag.dy*180/r}px)`;
    wall.hidden = mode!=='settings' && expansion.rest && e===0;
    if (!wall.hidden) {
      wall.style.clipPath = e===1 ? 'none' : 'circle('+r+'px at 100% 100%)';
      wall.style.opacity = clamp(e*8);
      interior.style.opacity = clamp((e-.47)*2);
      interior.style.transform = 'translateY('+(1-e)*12+'px)';
    }
  }
  function loop(now) {
    frame = 0;
    const dt = clamp((now-last)/1000,0,.25);
    last = now;
    const target = mode==='closed'?0:1;
    if (reduced) {
      for (const spring of springs) spring.reset(spring.to);
      material = target;
    } else {
      press.step(dt,press.to?850:410,press.to?46:32);
      expansion.step(dt,225,26);
      if (target || expansion.x<.012) {
        size.step(dt,530,35);
        material = clamp(material + (target?1:-1)*dt/.18);
      }
    }
    paint();
    if (material!==target || springs.some(item=>!item.rest)) schedule();
    else last = 0;
  }
  function schedule() {
    if (frame) return;
    if (!last) last = performance.now();
    frame = requestAnimationFrame(loop);
  }
  function expanded(on) {
    button.setAttribute('aria-expanded',String(on));
    emit('wheel',on);
  }
  function updateLabels() {
    refresh();
    draw(focus,drag?.pull);
  }
  function open() {
    if (mode!=='closed') return;
    mode='wheel';
    if (active>=0) focus=active;
    panel.removeAttribute('aria-hidden');
    launcher.dismiss();
    updateLabels();
    timer = setInterval(updateLabels,15000);
    size.to=1;
    expanded(true);
    paint();
    schedule();
  }
  function stopDrag() {
    if (!drag) return;
    const {id,owner} = drag;
    drag=null;
    if (owner.hasPointerCapture(id)) owner.releasePointerCapture(id);
    press.to=0;
    emit('press',false);
  }
  function close(committed=false) {
    if (mode==='closed') return;
    if (!committed && active>=0 && focus!==active) onFocus(trees[active].id);
    mode='closed';
    clearInterval(timer);
    stopDrag();
    expansion.to=size.to=0;
    expanded(false);
    if (shell.contains(document.activeElement)) button.focus({preventScroll:true});
    wall.setAttribute('aria-hidden','true');
    panel.setAttribute('aria-hidden','true');
    schedule();
  }
  function openSettings() {
    if (mode==='closed') open();
    if (mode!=='wheel') return;
    mode='settings';
    emit('settings-open');
    if (active>=0) focusAt(active,false);
    stopDrag();
    size.to=expansion.to=1;
    wall.hidden=false;
    wall.removeAttribute('aria-hidden');
    measureWall();
    settings.prepare();
    panel.setAttribute('aria-hidden','true');
    schedule();
  }
  function rotate(steps) {
    if (mode==='closed') open();
    if (mode!=='wheel' || drag || !Number.isFinite(steps)) return;
    focusAt(mod(focus+Math.round(steps),trees.length));
  }
  function choose() {
    const tree = trees[focus];
    const select = active!==focus && isUnlocked(tree);
    close(select);
    if (select) {
      launcher.dismiss(true);
      onSelect(tree.id);
    }
  }
  function begin(e) {
    if (drag || e.button!==0 || !e.isPrimary) return;
    const owner=e.currentTarget;
    if (mode==='settings' || (owner===panel && !dial.contains(e.target))) return close();
    if (mode==='closed') open();
    if (mode!=='wheel') return;
    shell.classList.remove('keyboard');
    owner.setPointerCapture(e.pointerId);
    drag={owner,id:e.pointerId,x:e.clientX,y:e.clientY,initial:focus,
      dx:innerWidth-e.clientX,dy:innerHeight-e.clientY,armed:false,pull:false};
    emit('press',true);
    if (!audio.unlocked) audio.unlock?.();
    press.to=1;
    schedule();
  }
  function move(e) {
    const d=drag;
    if (!d || d.id!==e.pointerId) return;
    d.dx=innerWidth-e.clientX;
    d.dy=innerHeight-e.clientY;
    const r=Math.hypot(d.dx,d.dy);
    const angle=Math.atan2(d.dy,d.dx);
    const diagonal=Math.abs(angle-Math.PI/4)<Math.PI/8;
    const stretch=diagonal ? Math.max(0,r/radius-1) : 0;
    d.pull=stretch>(d.pull ? .14 : .20);
    size.to=1+.25*(1-Math.exp(-stretch*4));
    const wasArmed=d.armed;
    d.armed=!d.pull && r>=radius*.45 && r<=radius*1.08 && d.dx>=0 && d.dy>=0 &&
      Math.hypot(e.clientX-d.x,e.clientY-d.y)>9;
    if (d.armed) {
      // 初次进入直接按角度定位，边界留约 1° 回差，防止抬手时跨到相邻格。
      const n=clamp(Math.floor(angle/sector),0,trees.length-1);
      if (!wasArmed || Math.abs(angle-(focus+.5)*sector)>sector*.57) focusAt(n);
    } else focusAt(d.initial,false);
    schedule();
  }
  function release(e) {
    if (!drag || e.pointerId!==drag.id) return;
    if (e.type!=='pointerup') return close();
    move(e);
    if (drag.pull) openSettings();
    else if (drag.armed) choose();
    else close();
  }
  for (const owner of [button,panel]) {
    owner.onpointerdown=begin;
    owner.onpointermove=move;
    owner.onpointerup=owner.onpointercancel=owner.onlostpointercapture=release;
    owner.oncontextmenu=e=>e.preventDefault();
  }
  // 物理指针在 up 时已经完成选择，只接受键盘和辅助技术的激活。
  button.onclick=e=>{ if (!e.detail) open(); };
  panel.onclick=e=>{
    if (e.detail || mode!=='wheel') return;
    if (e.target.closest('.sw-pull')) return openSettings();
    const label=e.target.closest('.sw-name');
    if (label) { focusAt(+label.dataset.index); choose(); }
  };
  let wheelTime=-Infinity;
  panel.onwheel=e=>{
    if (mode!=='wheel') return;
    e.preventDefault();
    if (e.timeStamp-wheelTime<95) return;
    wheelTime=e.timeStamp;
    rotate(Math.sign(e.deltaY||e.deltaX));
  };
  function keydown(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
    if (e.key==='Tab' || shell.contains(document.activeElement)) shell.classList.add('keyboard');
    const arrow=e.key==='ArrowLeft' || e.key==='ArrowRight';
    if (mode==='closed') {
      if (e.target.isContentEditable || e.target.matches?.('input,textarea,select')) return;
      if ((!arrow || (shell.classList.contains('in-tree') && e.target!==button)) && e.key!=='m') return;
      open();
      if (!arrow) { e.preventDefault(); e.stopPropagation(); return; }
    }
    if (e.key==='Escape') close();
    else if (e.key==='Tab') {
      const container=mode==='settings'?wall:panel;
      const buttons=[...container.querySelectorAll('button,input')].filter(el=>el.tabIndex>=0 && !el.hidden);
      const i=buttons.indexOf(document.activeElement);
      buttons[mod(i+(e.shiftKey?-1:1),buttons.length)]?.focus();
    } else if (mode==='settings' || drag) return;
    else if (arrow) {
      rotate(e.key==='ArrowLeft'?-1:1);
      panel.querySelector('.focused')?.focus({preventScroll:true});
    }
    else if (e.key==='ArrowUp' || e.target.closest?.('.sw-pull') && e.key==='Enter') openSettings();
    else if (e.key==='Enter' || e.key===' ') choose();
    else return;
    e.preventDefault();
    e.stopPropagation();
  }
  function setActive(id) {
    const i=trees.findIndex(t=>t.id===id);
    if (i<0) return;
    active=focus=i;
    setVisible(false);
    if (mode==='wheel') updateLabels();
  }
  function hubShown() {
    active=-1;
    setVisible(true);
  }
  function setVisible(on) {
    // 实况预览显示薄边，进入游戏仅隐藏薄边，保留同一块捕获区。
    shell.classList.toggle('in-tree',!on);
  }
  function cancelHold() { if (drag) close(); }
  function destroy() {
    close();
    cancelAnimationFrame(frame);
    unsubscribe();
    settings.dispose();
    window.removeEventListener('keydown',keydown,true);
    window.removeEventListener('resize',resize);
    window.removeEventListener('blur',cancelHold);
    document.removeEventListener('visibilitychange',cancelHold);
    window.removeEventListener('trees:hub-show',hubShown);
    window.removeEventListener('trees:memento',updateLabels);
    if (window.__debug?.wheel===api) delete window.__debug.wheel;
    shell.remove();
  }
  const api={open,close,setActive,setVisible,hint:launcher.hint,destroy,rotate,openSettings,
    get state(){return {mode,focus:trees[focus].id,active:trees[active]?.id,position:focus,radius,
      held:!!drag,armed:!!drag?.armed,pull:!!drag?.pull,material,
      settled:!frame && springs.every(s=>s.rest)};}};
  (window.__debug ??= {}).wheel=api;
  window.addEventListener('keydown',keydown,true);
  window.addEventListener('resize',resize);
  window.addEventListener('blur',cancelHold);
  document.addEventListener('visibilitychange',cancelHold);
  window.addEventListener('trees:hub-show',hubShown);
  window.addEventListener('trees:memento',updateLabels);
  sync();
  resize();
  return api;
}
