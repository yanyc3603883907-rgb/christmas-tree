// 全局音频总线。iOS/微信要求用户手势后才能出声：开篇的第一次轻触会调用 audio.unlock()。
// 各模块只用这里的 API，不要自己 new AudioContext（多个 context 在 iOS 上会互相静音）。
import { getSettings, onSettings } from './settings.js';

let ctx = null;
let master, buses;
const bufferCache = new Map();

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC({ latencyHint: 'interactive' });
  master = ctx.createGain();
  master.connect(ctx.destination);
  buses = {
    music: ctx.createGain(),
    sfx: ctx.createGain(),
    ambience: ctx.createGain(),
    voice: ctx.createGain()
  };
  Object.values(buses).forEach((b) => b.connect(master));
  applyVolumes(getSettings());
  return ctx;
}

function applyVolumes(s) {
  if (!ctx) return;
  const t = ctx.currentTime;
  master.gain.setTargetAtTime(s.volume, t, 0.05);
  buses.music.gain.setTargetAtTime(s.music, t, 0.05);
  buses.sfx.gain.setTargetAtTime(s.sfx, t, 0.05);
  buses.ambience.gain.setTargetAtTime(s.sfx, t, 0.05);
  buses.voice.gain.setTargetAtTime(1, t, 0.05);
}
onSettings(applyVolumes);

export const audio = {
  get context() { return ensure(); },
  get unlocked() { return !!ctx && ctx.state === 'running'; },

  // 必须在 pointerup/touchend/click 回调里同步调用
  unlock() {
    const c = ensure();
    if (!c) return;
    if (c.state !== 'running') c.resume();
    // iOS 老版本需要播一个空 buffer 才真正解锁
    const b = c.createBuffer(1, 1, 22050);
    const s = c.createBufferSource();
    s.buffer = b;
    s.connect(c.destination);
    s.start(0);
  },

  bus(name) { ensure(); return buses[name]; },

  async load(url) {
    if (bufferCache.has(url)) return bufferCache.get(url);
    const p = (async () => {
      const c = ensure();
      const res = await fetch(url);
      const arr = await res.arrayBuffer();
      // Safari 旧版只支持回调式 decodeAudioData
      return await new Promise((resolve, reject) => c.decodeAudioData(arr, resolve, reject));
    })();
    bufferCache.set(url, p);
    return p;
  },

  // 播放一段 buffer。返回 { source, gain, stop(fadeSec) }
  play(buffer, { bus = 'sfx', loop = false, gain = 1, rate = 1, when = 0, offset = 0 } = {}) {
    const c = ensure();
    if (!c || !buffer) return null;
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.loop = loop;
    src.playbackRate.value = rate;
    const g = c.createGain();
    g.gain.value = gain;
    src.connect(g).connect(buses[bus] || buses.sfx);
    src.start(c.currentTime + when, offset);
    return {
      source: src,
      gain: g,
      stop(fade = 0.3) {
        const t = c.currentTime;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(g.gain.value, t);
        g.gain.linearRampToValueAtTime(0, t + fade);
        try { src.stop(t + fade + 0.02); } catch (_) { /* 已停 */ }
      }
    };
  },

  // 短促的界面「咔哒」声（滚轮刻度用），纯合成，无需资源
  tick(pitch = 1, gain = 0.25) {
    const c = ensure();
    if (!c || c.state !== 'running') return;
    const t = c.currentTime;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(2400 * pitch, t);
    o.frequency.exponentialRampToValueAtTime(900 * pitch, t + 0.012);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
    o.connect(g).connect(buses.sfx);
    o.start(t);
    o.stop(t + 0.03);
  },

  suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
  resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); }
};

document.addEventListener('visibilitychange', () => {
  if (document.hidden) audio.suspend();
  else audio.resume();
});
