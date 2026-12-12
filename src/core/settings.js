// 持久化设置。localStorage 可能抛错（隐私模式、微信某些版本），一律 try/catch，失败就只存内存。
const KEY = 'trees2026.settings.v1';

const defaults = {
  quality: 'auto',      // auto | low | mid | high
  volume: 0.8,          // 0..1 总音量
  music: 0.8,           // 0..1
  sfx: 1.0,             // 0..1
  haptics: true,
  gyro: false,          // 陀螺仪视角（需要 iOS 授权）
  reducedMotion: false,
  subtitles: true
};

let state = { ...defaults };
const listeners = new Set();

try {
  const raw = localStorage.getItem(KEY);
  if (raw) state = { ...defaults, ...JSON.parse(raw) };
} catch (_) { /* 忽略 */ }

export function getSettings() { return state; }

export function setSetting(key, value) {
  if (state[key] === value) return;
  state = { ...state, [key]: value };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) { /* 忽略 */ }
  listeners.forEach((fn) => fn(state, key));
}

export function onSettings(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
