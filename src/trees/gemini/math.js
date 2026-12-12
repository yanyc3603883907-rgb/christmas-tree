import * as T from 'three';

export const rad = Math.PI / 180;
export const bearing = 188;
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const mix = (a, b, k) => a + (b - a) * k;
export function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function random(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export function canvas2d(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c.getContext('2d');
}
export function texture(canvas, repeat = false) {
  const map = new T.CanvasTexture(canvas);
  if (repeat) map.wrapS = map.wrapT = T.RepeatWrapping;
  return map;
}
export function noiseField(seed) {
  const rnd = random(seed);
  const a = Float32Array.from({ length: 65536 }, () => rnd() * 2 - 1);
  return (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const l = ix & 255, r = (ix + 1) & 255, t = (iy & 255) << 8, b = ((iy + 1) & 255) << 8;
    x -= ix;
    y -= iy;
    x *= x * (3 - 2 * x);
    return mix(mix(a[t + l], a[t + r], x), mix(a[b + l], a[b + r], x), y * y * (3 - 2 * y));
  };
}
// The procedural palette specifies a low-light exposure ramp. Convert the ramp
// to scene radiance before the shared renderer's ACES fit and display transform.
export const expose = `
  vec3 expose(vec3 x) {
    x=max(x,vec3(0.));
    vec3 light=.003+x*(.193+x*(.23+.16*x));
    #ifdef TONE_MAPPING
      return linearToOutputTexel(vec4(toneMapping(light),1.)).rgb;
    #else
      return x;
    #endif
  }
`;
export function screenspace(scene, uniforms, fragmentShader, order, transparent = false) {
  const obj = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    uniforms, transparent, depthTest: false, depthWrite: false,
    vertexShader: `
      varying vec3 ray;
      varying vec2 screen;
      void main(){
        screen = position.xy;
        vec3 eye = vec3(screen.x/projectionMatrix[0][0],screen.y/projectionMatrix[1][1],-1.);
        ray = eye * mat3(viewMatrix);
        gl_Position = vec4(screen,0.,1.);
      }`,
    fragmentShader: 'varying vec3 ray; varying vec2 screen;\n' + expose + fragmentShader
  }));
  obj.frustumCulled = false;
  obj.renderOrder = order;
  scene.add(obj);
  return obj;
}
