import './fonts.css';
import './opening.css';
import { getSettings } from '../../core/settings.js';
import { snowfall } from './snow.js';
import { score } from './sound.js';
import { letter } from './letter.js';
import { illuminate } from './paper.js';
import { cues, typeset, develop, fade } from './typeset.js';

export async function playOpening({ root, audio, seen, onFirstTap }) {
  const reduced = getSettings().reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = document.createElement('section');
  scene.className = 'opening-letter';
  scene.innerHTML = `
    <div class="opening-page"><canvas aria-hidden="true"></canvas><div class="opening-lamp"></div></div>
    <div class="opening-print"></div>
    <canvas class="opening-snow" aria-hidden="true"></canvas>
    <button type="button" class="opening-touch">${letter.touch}</button>
  `;
  const page = scene.querySelector('.opening-page');
  const lamp = scene.querySelector('.opening-lamp');
  const canvas = scene.querySelector('.opening-snow');
  const print = scene.querySelector('.opening-print');
  const touch = scene.querySelector('.opening-touch');
  const skip = document.createElement('button');
  skip.type = 'button';
  skip.className = 'opening-skip';
  skip.textContent = letter.skip;
  skip.disabled = true;
  if (seen) scene.appendChild(skip);
  root.appendChild(scene);

  let sound, dust, lines, frame, width, height, resizeFrame;
  let elapsed = 0, previous = 0, begun = false, finished = false, lastLight;
  let speedUp, skipping = 0;
  let finish;
  const done = new Promise(resolve => { finish = resolve; });
  const timer = seen && setTimeout(() => { skip.disabled = false; }, 1000);

  function render(t) {
    const light = fade(t, .08, 3.6) * (1 - fade(t, 53.1, 4.4));
    if (light !== lastLight) {
      page.style.opacity = light;
      lamp.style.opacity = 1 - light;
      if (seen) skip.style.color = light > .47 ? 'var(--ink)' : 'var(--paper)';
      lastLight = light;
    }
    develop(lines, t, reduced);
    if (!reduced && t >= cues.scatter && !dust) dust = snowfall(canvas, lines);
    dust?.(t);
  }

  function layout() {
    const w = scene.clientWidth, h = scene.clientHeight;
    if (!w || !h) return;
    if (!width || Math.abs(width / height - w / h) > .08) {
      illuminate(page.firstElementChild, w, h);
      width = w;
      height = h;
    }
    if (dust) canvas.width = 0;
    dust = null;
    lines = typeset(print);
    render(elapsed);
  }

  function resize() {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(layout);
  }

  function tick(now) {
    const dt = previous ? Math.min(.25, (now - previous) / 1000) : 0;
    previous = now;
    if (skipping) {
      skipping += dt;
      scene.style.opacity = 1 - fade(skipping, 0, .55);
      if (skipping >= .55) return finish();
    } else {
      if (speedUp) {
        speedUp.at += dt;
        elapsed = speedUp.from + (speedUp.to - speedUp.from) * fade(speedUp.at, 0, .68);
        if (speedUp.at >= .68) speedUp = null;
      } else {
        elapsed += dt;
      }
      render(elapsed);
      sound?.update(elapsed);
      if (elapsed >= cues.end) return finish();
    }
    frame = requestAnimationFrame(tick);
  }

  function activate(event) {
    if (skipping || finished || (event.type === 'pointerup' && event.isPrimary === false) || event.button > 0) return;
    const first = !begun;
    if (first) {
      begun = true;
      try { audio.unlock(); } catch { /* 无音频设备时继续读信 */ }
      onFirstTap?.();
      touch.remove();
      scene.style.background = 'var(--night)';
      frame = requestAnimationFrame(tick);
    }
    if (event.target === skip && !skip.disabled) {
      skipping = .001;
      skip.disabled = true;
      sound?.fade(.48);
    } else if (first) {
      try { sound = score(audio); } catch { /* 部分旧内核不支持卷积 */ }
    } else if (!speedUp) {
      const next = Object.values(cues).find(time => time > elapsed);
      if (next && next < cues.end) speedUp = { from: elapsed, to: next, at: 0 };
    }
  }

  function visibility() {
    previous = 0;
    cancelAnimationFrame(frame);
    if (!document.hidden && begun) frame = requestAnimationFrame(tick);
  }
  function keyboardClick(event) {
    if (event.detail === 0 && event.target.tagName === 'BUTTON') activate(event);
  }
  scene.addEventListener('pointerup', activate);
  scene.addEventListener('click', keyboardClick);
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('resize', resize);
  layout();

  const debug = window.__debug ??= {};
  debug.opening = {
    get time() { return elapsed; },
    goto(where) {
      if (!begun) return;
      const at = typeof where === 'number' ? where : cues[where];
      if (!Number.isFinite(at)) return;
      speedUp = null;
      elapsed = Math.min(cues.end, Math.max(at, 0));
      previous = 0;
      sound?.seek(elapsed);
      render(elapsed);
      return elapsed;
    }
  };

  await done;
  finished = true;
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  cancelAnimationFrame(resizeFrame);
  scene.removeEventListener('pointerup', activate);
  scene.removeEventListener('click', keyboardClick);
  document.removeEventListener('visibilitychange', visibility);
  window.removeEventListener('resize', resize);
  delete debug.opening;
  sound?.dispose();
  scene.remove();
  page.firstElementChild.width = canvas.width = 0;
}
