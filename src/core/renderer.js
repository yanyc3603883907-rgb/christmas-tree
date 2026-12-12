import * as THREE from 'three';
import { detectTier, tierProfile } from './quality.js';
import { getSettings, onSettings } from './settings.js';

// 全站只有一个 WebGLRenderer / 一个 WebGL 上下文（手机上多个上下文会崩）。
// 每棵树自己建 scene / camera / 后处理，但都用这个 renderer。

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,          // 抗锯齿交给后处理（SMAA/FXAA）或高 DPR
    alpha: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x050507, 1);

  const detected = detectTier(renderer);
  const state = {
    renderer,
    detectedTier: detected.tier,
    gpu: detected.gpu,
    tier: detected.tier,
    profile: tierProfile[detected.tier],
    width: 1,
    height: 1,
    dpr: 1,
    listeners: new Set()
  };

  function applyTier() {
    const q = getSettings().quality;
    state.tier = q === 'auto' ? state.detectedTier : q;
    state.profile = tierProfile[state.tier];
    resize();
  }

  function resize() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, state.profile.dpr);
    state.width = w;
    state.height = h;
    state.dpr = dpr;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    state.listeners.forEach((fn) => fn(w, h, dpr));
  }

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 250));
  onSettings((s, key) => { if (key === 'quality') applyTier(); });

  // WebGL 上下文丢失（iOS 切后台久了常见）：提示刷新
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('trees:contextlost'));
  });

  applyTier();
  state.onResize = (fn) => { state.listeners.add(fn); return () => state.listeners.delete(fn); };
  return state;
}
