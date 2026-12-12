import { Color } from 'three';
import { getSettings, onSettings } from '../../core/settings.js';
import { progress } from '../../core/store.js';
import { detectTier } from '../../core/quality.js';
import { createNight } from './night.js';
import './hub.css';

export function createHub({ renderer, size, quality, trees }) {
  const { scene, camera, uniforms: u, resize: fit, dispose: disposeNight } = createNight();
  const shade = document.createElement('div');
  shade.className = 'sw-night-fade';
  const title = document.createElement('div');
  title.className = 'sw-hub hide-in-immersive';
  title.innerHTML = '<div class="sw-hub-copy"><article aria-live="polite" aria-atomic="true"><small></small><h1></h1><p></p></article></div>';
  renderer.domElement.after(shade, title);
  const card = title.querySelector('article');
  let visible = false, focus = trees[0], reduced = getSettings().reducedMotion;
  let idle, change, transition, veil, browsing=false;
  let w, h, ratio;
  const autoTier = getSettings().quality==='auto' ? quality : detectTier(renderer).tier;
  const from = new Color(), target = new Color(focus.accent).convertLinearToSRGB();
  u.tint.value.copy(target);
  let elapsed = 1.2;

  function resize(width, height, dpr) {
    w = width; h = height; ratio = dpr;
    const tier = getSettings().quality;
    // 始终锁住门的位置，避免拨轮带动整个远景横移。
    u.lampX.value = w/h < .94 ? .45 : Math.min(.392, .28 + .21*(w/h-1));
    fit(w,h,ratio,tier === 'auto' ? autoTier : tier);
  }
  resize(size.width, size.height, size.dpr);

  function collected() {
    u.count.value = trees.filter(t => progress.hasMemento(t.id)).length;
  }
  function wake() {
    if (!visible) return;
    title.classList.remove('idle');
    clearTimeout(idle);
    if (!browsing) idle = setTimeout(() => title.classList.add('idle'), 6000);
  }
  function move(incoming) {
    transition?.cancel();
    const hidden = { opacity: 0, transform: 'translateY(' + (incoming ? 7 : -6) + 'px)', filter: 'blur(4px)' };
    const here = { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' };
    const frames = reduced ? [{opacity:0},{opacity:1}] : [hidden,here];
    transition = card.animate(incoming ? frames : frames.reverse(), {
      duration: reduced ? 90 : incoming ? 720 : 210,
      easing: incoming ? 'cubic-bezier(.22,1,.36,1)' : 'ease-in', fill: 'both'
    });
  }
  function writeTitle() {
    card.children[0].textContent = String(trees.indexOf(focus)+1).padStart(2,'0') + ' — ' + focus.en;
    card.children[1].textContent = focus.title;
    card.children[2].textContent = focus.subtitle;
    move(true);
  }
  function setFocus(id) {
    const next = trees.find(t => t.id === id);
    if (!next || focus === next) return;
    focus = next;
    from.copy(u.tint.value);
    target.set(focus.accent).convertLinearToSRGB();
    elapsed = 0;
    if (!visible) return;
    wake();
    if (change) return; // 连续越过多个刻度，只在淡出结束时排入最新标题。
    move(false);
    change = setTimeout(() => { change = null; writeTitle(); }, reduced ? 90 : 210);
  }
  function show() {
    if (visible) return;
    visible = true;
    window.dispatchEvent(new CustomEvent('trees:hub-show'));
    collected();
    wake();
    title.classList.add('is-shown');
    title.removeAttribute('aria-hidden');
    veil?.cancel();
    veil = shade.animate([{opacity:1},{opacity:0}], {duration:reduced ? 120 : 3200, easing:'cubic-bezier(.32,0,.18,1)'});
    writeTitle();
  }
  function hide() {
    if (!visible) return;
    visible = false;
    clearTimeout(change); change = null;
    clearTimeout(idle);
    title.classList.remove('is-shown');
    title.setAttribute('aria-hidden','true');
    veil?.cancel();
    veil = shade.animate([{opacity:0},{opacity:1,offset:.54},{opacity:0}], {duration:reduced ? 140 : 860, easing:'ease-in-out'});
  }
  function reframe(e) {
    browsing = e.detail;
    title.classList.toggle('hide-in-immersive',!e.detail);
    if (!e.detail) title.classList.remove('adjusting');
    wake();
  }
  function adjusting() { title.classList.add('adjusting'); }
  window.addEventListener('trees:settings-open', adjusting);
  window.addEventListener('trees:wheel', reframe);
  let held = false;
  function press(e) { held = e.detail; }
  window.addEventListener('trees:press',press);
  function update(dt) {
    if (!visible) return;
    if (!reduced) u.time.value += dt;
    u.touch.value += (Number(held)-u.touch.value)*(1-Math.exp(-dt*(held?22:4)));
    if (elapsed < 1.2) {
      elapsed = Math.min(elapsed + dt, 1.2);
      const t = elapsed / 1.2;
      u.tint.value.lerpColors(from, target, t*t*(3-2*t));
    }
    renderer.render(scene,camera);
  }
  title.classList.toggle('reduced', reduced);
  const unsubscribe = onSettings((settings,key) => {
    if (key === 'reducedMotion') {
      reduced = settings.reducedMotion;
      title.classList.toggle('reduced', reduced);
    }
    if (key === 'quality') resize(w,h,ratio);
  });
  const activity = ['pointerdown','pointermove','wheel','keydown'];
  for (const event of activity) window.addEventListener(event, wake, {capture:true,passive:true});
  window.addEventListener('trees:memento', collected);
  function dispose() {
    hide();
    window.removeEventListener('trees:settings-open',adjusting);
    window.removeEventListener('trees:wheel',reframe);
    window.removeEventListener('trees:press',press);
    unsubscribe();
    for (const event of activity) window.removeEventListener(event,wake,true);
    window.removeEventListener('trees:memento',collected);
    transition?.cancel(); veil?.cancel();
    title.remove(); shade.remove();
    disposeNight();
  }
  return { update, resize, setFocus, show, hide, dispose };
}
