import { env } from './quality.js';

const el = document.documentElement;

export function fullscreenSupported() {
  // iPhone 上 Safari/微信都不支持非视频元素全屏；iPad 支持
  return !!(el.requestFullscreen || el.webkitRequestFullscreen);
}

export function isFullscreen() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}

export async function enterFullscreen(orientation) {
  try {
    if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: 'hide' });
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    if (orientation && screen.orientation && screen.orientation.lock) {
      await screen.orientation.lock(orientation).catch(() => {});
    }
    return true;
  } catch (_) {
    return false;
  }
}

export async function exitFullscreen() {
  try {
    if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    if (document.exitFullscreen) await document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  } catch (_) { /* 忽略 */ }
}

// 拿不到真全屏时（iPhone）的替代：沉浸模式，隐藏所有带 .hide-in-immersive 的界面
export function setImmersive(on) {
  document.body.classList.toggle('immersive', !!on);
}

export function standaloneHint() {
  // 是否值得提示「添加到主屏幕」
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  return env.isIOS && !env.isWeChat && !standalone;
}
