// 画质分档：low / mid / high。用户可在设置里覆盖（settings.quality = 'auto' | 'low' | 'mid' | 'high'）。
// 各模块只读 ctx.quality 的结果，不要自己做设备嗅探。

const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';

export const env = {
  ua,
  isIOS: /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1),
  isAndroid: /Android/i.test(ua),
  isWeChat: /MicroMessenger/i.test(ua),
  isMiui: /MiuiBrowser|XiaoMi/i.test(ua),
  isMobile: /Android|iP(hone|ad|od)|Mobile/i.test(ua) || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 900),
  touch: typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
};

export function detectTier(renderer) {
  const gl = renderer.getContext();
  let gpu = '';
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
  } catch (_) { /* 有的浏览器禁止读取 */ }
  const mem = navigator.deviceMemory || 4;
  const cores = navigator.hardwareConcurrency || 4;
  const g = gpu.toLowerCase();

  if (!env.isMobile) {
    if (/intel.*(hd|uhd) graphics [0-9]{3}\b|swiftshader|llvmpipe|basic render/.test(g)) return { tier: 'low', gpu };
    return { tier: 'high', gpu };
  }
  // 手机：新款 Apple GPU / Adreno 7xx-8xx / Mali-G7xx 以上给 mid，旗舰给 high
  if (env.isIOS) {
    // iOS 不暴露型号，靠屏幕和内核数粗分
    return { tier: cores >= 6 ? 'mid' : 'low', gpu };
  }
  const adreno = g.match(/adreno[^0-9]*([0-9]{3})/);
  if (adreno) {
    const n = +adreno[1];
    if (n >= 740) return { tier: 'high', gpu };
    if (n >= 640) return { tier: 'mid', gpu };
    return { tier: 'low', gpu };
  }
  if (/immortalis|mali-g7[1-9]|mali-g9|maleoon|xclipse/.test(g)) return { tier: mem >= 8 ? 'high' : 'mid', gpu };
  return { tier: mem >= 6 ? 'mid' : 'low', gpu };
}

// 每档的建议参数，模块可按需参考
export const tierProfile = {
  low:  { dpr: 1.0, shadows: false, shadowMap: 1024, post: false, particles: 0.35, maxTex: 1024 },
  mid:  { dpr: 1.5, shadows: true,  shadowMap: 1024, post: true,  particles: 0.65, maxTex: 2048 },
  high: { dpr: 2.0, shadows: true,  shadowMap: 2048, post: true,  particles: 1.0,  maxTex: 4096 }
};
