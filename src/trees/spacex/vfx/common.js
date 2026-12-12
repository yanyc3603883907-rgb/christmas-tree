import * as T from 'three';

export const tau = 2 * Math.PI;
export const clamp = x => Math.max(0, Math.min(1, x));
export const step = (a, b, t) => T.MathUtils.smoothstep(t, a, b);
export const fract = x => x - Math.floor(x);
export function random(i) {
  let x = Math.imul(i ^ 1234567, 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}
export const uniforms = obj => Object.fromEntries(
  Object.entries(obj).map(([key, value]) => [key, { value }])
);
export const output = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

// Sole graphics resources borrowed from the director are the depth map and camera.
export function release(root) {
  const owned = new Set();
  root.traverse(o => {
    if (o.geometry) owned.add(o.geometry);
    if (o.material) owned.add(o.material);
    if (o.isInstancedMesh || o.isLight) owned.add(o);
  });
  for (const x of owned) x.dispose();
  root.removeFromParent();
  root.clear();
}

export function effect(name, params, draw) {
  const root = new T.Group();
  root.name = 'vfx/' + name;
  const children = [];
  const cleanup = [];
  let alive = true, time = 0;
  const api = {
    object3d: root, parameters: params,
    add(part) {
      children.push(part);
      root.add(part.object3d);
      return part;
    },
    onDispose(fn) { cleanup.push(fn); },
    start() { time = 0; root.visible = true; return api; },
    stop() { root.visible = false; if(api.pass) api.pass.enabled=false; return api; },
    set(k, v) { params[k] = v; return api; },
    setDepthTexture(tex) {
      params.depth = tex;
      children.forEach(c => c.setDepthTexture(tex));
      return api;
    },
    update(dt = 0, t, camera) {
      if (!alive || !root.visible) return;
      time = Number.isFinite(t) ? t : time + dt;
      draw(time, camera, dt);
    },
    dispose() {
      if (!alive) return;
      alive = false;
      children.forEach(c => c.dispose());
      cleanup.forEach(fn => fn());
      release(root);
    }
  };
  return api;
}

// A small, periodic noise field. Filtered in hardware even on the low tier.
let field, users = 0;
export function noiseTexture(owner) {
  if (!field) {
    const n = 256, data = new Uint8Array(n*n*4);
    for (let i=0; i<data.length; i++) data[i] = random(i)*256;
    field = new T.DataTexture(data, n, n);
    field.wrapS = field.wrapT = T.RepeatWrapping;
    field.magFilter = T.LinearFilter;
    field.minFilter = T.LinearMipmapLinearFilter;
    field.generateMipmaps = true;
    field.needsUpdate = true;
  }
  users++;
  owner.onDispose(() => { if (!--users) { field.dispose(); field = null; } });
  return field;
}
export const noise = `
  uniform sampler2D field;
  vec3 rnd(vec2 p) { return texture2D(field, (p+.5)/256.).rgb; }
  float fbm(vec2 p) {
    return dot(vec3(rnd(p).r, rnd(2.17*p).g, rnd(5.41*p).b),vec3(.56,.29,.15));
  }
`;

export function instances(parent, geometry, n, attrs, shader, order = 1) {
  const g = new T.InstancedBufferGeometry();
  g.index = geometry.index;
  for (const [key, a] of Object.entries(geometry.attributes)) g.setAttribute(key, a);
  for (const [key, size] of Object.entries(attrs)) {
    const a = new T.InstancedBufferAttribute(new Float32Array(n*size), size);
    a.setUsage(T.DynamicDrawUsage);
    g.setAttribute(key, a);
  }
  g.instanceCount = n;
  const mesh = new T.Mesh(g, new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, ...shader
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = order;
  parent.add(mesh);
  return mesh;
}

export function nozzles(ship = false) {
  const layout = ship ? [[3,.88,.57],[3,2.85,1.16]] : [[3,.88,.61],[10,2.47,.62],[20,4.32,.61]];
  return layout.flatMap(([n, r, w], ring) => Array.from({ length:n }, (_,i) => {
    const a = (i + (ring===1 ? .5 : 0))*tau/n;
    return { x:Math.sin(a)*r, z:Math.cos(a)*r, radius:w, ring };
  }));
}
