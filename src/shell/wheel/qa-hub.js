// 仅供独立截图。正式入口已改为各树实况预览，不再挂载 Hub。
import { createRenderer } from '../../core/renderer.js';
import { audio } from '../../core/audio.js';
import { haptic } from '../../core/haptics.js';
import { trees, isUnlocked } from '../../trees/registry.js';
import { createHub } from '../hub/index.js';
import { createWheel } from './index.js';

const renderer = createRenderer(document.querySelector('#gl'));
const hub = createHub({renderer:renderer.renderer, size:renderer, quality:renderer.tier, trees});
renderer.onResize(hub.resize);
const wheel = createWheel({
  root:document.querySelector('#shell'), trees, audio, haptic, renderer, isUnlocked,
  onFocus:hub.setFocus, onSelect(id) { wheel.setActive(id); hub.hide(); }
});
hub.show();
wheel.hint();
let last = performance.now();
function frame(now) {
  hub.update(Math.min(.05,(now-last)/1000),now/1000);
  last=now;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
