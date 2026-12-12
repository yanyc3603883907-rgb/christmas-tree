import * as THREE from 'three';
import { winterField, grainMap } from './landscape.js';

// 背景画布和灯色均使用显示色值，不改变共用 renderer 的曝光与映射。
const fieldFragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D field, grain;
  uniform vec3 tint;
  uniform vec2 size;
  uniform float lampX, detail, touch;
  // 足印以雪面深度排布。步距随透视缩短，背光侧的雪沿留一线亮边。
  float pathInSnow(vec2 p, float grit) {
    float z = .335 - p.y;
    if (z < .035 || abs(p.x + z*1.07) > .17) return 0.;
    float stepNo = 1.55/z;
    float i = floor(stepNo+.5);
    float foot = mod(i,2.)-.5;
    float sway = .12*sin(i*.44) + foot*.153;
    vec2 q = vec2((p.x/z + 1.06 + .12*sin(z*11.) - sway)*17.,(stepNo-i)*5.);
    q.x -= q.y*(.14 + foot*.24);
    float d = length(q) + grit*.47;
    float dent = 1.-smoothstep(.31,1.19,d);
    float lip = 1.-smoothstep(.0,.39,abs(d-1.16));
    return (.113*lip - dent*(.215 + .083*q.y))*smoothstep(.038,.15,z);
  }
  void main() {
    vec2 uv = vUv;
    float aspect = size.x / size.y;
    // bake.mjs 的世界坐标范围 [-1.63, 1.33]，门心 x = -.042。
    // 竖屏仅延展空天，把穹顶维持在与横屏相同的宽高比。
    float fit = max(1.,.78/aspect);
    float y = uv.y < .335 ? uv.y : .335 + min((uv.y-.335)*fit, .24 + (uv.y-.335)*.64);
    vec2 p = vec2((uv.x - lampX) * clamp(aspect,.78,2.24), y - .335);
    vec2 land = vec2((1.63 - .042 + p.x) / 2.96, y);
    vec3 col = texture2D(field, land).rgb;
    float haze = 0.;
    if (detail>.5) {
      haze = texture2D(grain, land * vec2(.064,.22)).r - .5;
      float wisp = texture2D(grain, land * vec2(.21,1.3)).r - .5;
      col += (.018 * haze + .009 * wisp) * exp(-8. * abs(p.y));
    }
    if (p.y < -.035) col += pathInSnow(vec2(p.x,y),texture2D(grain,land*vec2(8.,4.)).r-.5);
    if (abs(p.x)<.48 && abs(p.y)<.32) {
      float d = length(p * vec2(.84, 1.26));
      vec3 light = mix(vec3(1.,.58,.22),tint,smoothstep(.003,.03,d)*.8);
      float pool = exp(-abs(p.x)*10. - abs(p.y+.032)*55.);
      float halo = (.085 + .047 * haze) * exp(-10. * d) + .36 * exp(-40. * d);
      halo += .14 * pool + .72 * exp(-154. * d);
      col += light * halo * (1.+touch*.6) + vec3(1.,.94,.83) * (1.-smoothstep(.0,.005,d));
    }
    if (detail > .5) {
      vec2 v = uv - .5;
      col *= 1. - .24 * dot(v,v);
      col += (texture2D(grain, gl_FragCoord.xy/128.).r - .5) * .017;
    }
    gl_FragColor = vec4(col,1.);
  }`;

const snowVertex = /* glsl */ `
  uniform vec2 size;
  uniform float time, dpr, lampX, count;
  attribute vec3 shape;
  varying float alpha, softness;
  varying vec3 color;
  void main() {
    // 深度按三组采样，速度以屏幕像素/秒计，横竖屏不改变重力方向。
    float z = position.z;
    float scale = shape.x;
    float seed = shape.y;
    float t = time * (.68 + .44*scale);
    float y = 1. - fract(position.y + t * (5. + 26.*z) / (size.y+36.));
    float x = fract(position.x + ((1.+6.*z)*t + (3.+z*8.)*sin(.68*t+seed)
      + 5.*cos(t*.27+seed*1.3))/(size.x+36.));
    vec2 xy = (vec2(x,y)*(size+36.)-18.) / size;
    gl_Position = vec4(xy*2.-1.,0.,1.);
    gl_PointSize = max(1.,shape.z*dpr);
    softness = z;
    alpha = (.44 + .56*scale) * (.82 + .17*sin(t*1.3+seed));
    alpha *= z>.8 ? .36 : (z>.2 ? .72 : .52);
    alpha *= smoothstep(.1,.46,xy.y+z*.56);
    color = vec3(1.,.99,.98);
    if(z < 0.) {
      float i = -z-1.;
      xy = vec2(lampX + position.x / clamp(size.x/size.y,.78,2.24), .321+position.y);
      gl_Position.xy = xy*2.-1.;
      gl_PointSize = dpr*13.;
      alpha = step(i+.5, count);
      color = vec3(1.,.76,.43);
    }
  }`;

const snowFragment = /* glsl */ `
  varying float alpha, softness;
  varying vec3 color;
  void main() {
    vec2 p = gl_PointCoord*2.-1.;
    float d = dot(p,p);
    float a = 1.-smoothstep(.0,1.,d);
    a *= mix(1.,a*a,softness);
    if(softness<0.) a = .46*exp(-6.*d) + 1.-smoothstep(.0,.049,d);
    gl_FragColor = vec4(color, alpha*a);
  }`;

export function createNight() {
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const uniforms = {
    field: { value: null }, grain: { value: grainMap() },
    size: { value: new THREE.Vector2() }, time: { value: 0 }, dpr: { value: 1 },
    lampX: { value: .6 }, tint: { value: new THREE.Color() }, count: { value: 0 },
    detail: { value: 1 }, touch: { value: 0 }
  };

  function shader(vertexShader, fragmentShader, transparent = false) {
    return new THREE.ShaderMaterial({
      vertexShader, fragmentShader, uniforms, transparent,
      depthWrite: false, depthTest: false, toneMapped: false
    });
  }
  const background = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shader(
    'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}', fieldFragment));
  const geo = new THREE.BufferGeometry();
  const points = [], shapes = [];
  for (const [i, x] of [-.107,.084,-.139,.127,-.068,.165].entries()) {
    points.push(x, i % 2 * .004, -i-1);
    shapes.push(1,0,0);
  }
  for (let i = 0; i < 2400; i++) {
    const near = i % 23 === 0;
    const mid = !near && i % 4 === 0;
    const scale = Math.random();
    points.push(Math.random(), Math.random(), near ? 1 : mid ? .46 : .05);
    shapes.push(scale, Math.random()*70, near ? 4 + scale*4 : mid ? 1.5 + scale*1.4 : .8 + scale*.72);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('shape', new THREE.Float32BufferAttribute(shapes,3));
  const snow = new THREE.Points(geo, shader(snowVertex, snowFragment, true));
  snow.frustumCulled = background.frustumCulled = false;
  scene.add(background, snow);
  let low;
  return {
    scene, camera, uniforms,
    resize(w,h,dpr,tier) {
      uniforms.size.value.set(w,h);
      if (low !== (tier === 'low')) {
        low = tier === 'low';
        uniforms.field.value?.dispose();
        uniforms.field.value = winterField(low);
      }
      uniforms.dpr.value = dpr;
      uniforms.detail.value = tier === 'low' ? 0 : 1;
      const n = Math.max(120, w*h / 1640) * ({low:.76,mid:1,high:1.13}[tier] || 1);
      geo.setDrawRange(0, 6 + Math.min(2400, Math.floor(n)));
    },
    dispose() {
      uniforms.field.value.dispose();
      uniforms.grain.value.dispose();
      for (const item of [snow, background]) {
        item.geometry.dispose();
        item.material.dispose();
      }
    }
  };
}
