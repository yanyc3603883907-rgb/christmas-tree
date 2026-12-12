import { getSettings } from './settings.js';

// 安卓支持 navigator.vibrate；iOS 网页没有震动 API，靠 audio.tick() 的声音补偿
export function haptic(ms = 8) {
  if (!getSettings().haptics) return;
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) { /* 忽略 */ }
}
