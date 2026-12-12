import { trails } from './trails.js';
import * as T from 'three';
import { Observer, Rotation_EQJ_HOR, Equator, Horizon, Illumination } from 'astronomy-engine';
import { rad, bearing, clamp, mix, canvas2d, texture, random, screenspace } from './math.js';

export const epoch = Date.parse('2026-12-14T02:00:00+08:00');
export const site = new Observer(30, 120, 0);
const c = Math.cos(bearing * rad), s = Math.sin(bearing * rad);
// Astronomy Engine horizontal axes: north, west, zenith. Camera faces bearing at yaw zero.
const toScene = new T.Matrix3().set(-s, -c, 0, 0, 0, 1, -c, s, 0);
export function eq([ra, dec]) {
  const d = Math.cos(dec * rad);
  return new T.Vector3(d * Math.cos(ra * rad), d * Math.sin(ra * rad), Math.sin(dec * rad));
}
export function bodyAt(body, date) {
  const pos = Equator(body, date, site, true, true);
  const p = Horizon(date, site, pos.ra, pos.dec, 'normal');
  const az = (p.azimuth - bearing) * rad, alt = p.altitude * rad;
  return new T.Vector3(Math.cos(alt) * Math.sin(az), Math.sin(alt), -Math.cos(alt) * Math.cos(az));
}

// B−V → Ballesteros colour temperature → blackbody sRGB approximation.
function colour(bv) {
  const b = clamp(Number.parseFloat(bv) || 0, -0.4, 2);
  const k = 46 * (1 / (0.92 * b + 1.7) + 1 / (0.92 * b + 0.62));
  return [
    k <= 66 ? 255 : 330 * (k - 60) ** -0.133,
    k <= 66 ? 99.47 * Math.log(k) - 161.1 : 288 * (k - 60) ** -0.0755,
    k >= 66 ? 255 : 138.52 * Math.log(k - 10) - 305.04
  ].map(v => mix(1, clamp(v / 255), 0.82));
}

export async function catalogues(ctx) {
  let done = 0;
  return Promise.all(['stars.6', 'mw', 'constellations.lines'].map(async name => {
    const res = await fetch(ctx.asset('gemini/' + name + '.json'));
    if (!res.ok) throw Error('无法读取 Gemini 星表 ' + name);
    const data = await res.json();
    ctx.progress(++done * 0.18);
    return data.features;
  }));
}

// Unwrap the RA seam. The first two ol1 rings circle the pole in opposite directions.
// Close each through the south pole and take their symmetric difference.
function milkyWay(features, size) {
  const g = canvas2d(size, size / 2);
  g.fillStyle = 'black';
  g.fillRect(0, 0, size, size / 2);
  g.globalCompositeOperation = 'lighter';
  for (const [i, feature] of features.entries()) {
    g.beginPath();
    for (const polygon of feature.geometry.coordinates) for (const ring of polygon) {
      let last = ring[0][0];
      const points = ring.map(([a, d]) => {
        a += 360 * Math.round((last - a) / 360);
        last = a;
        return [a, d];
      });
      if (Math.abs(last - points[0][0]) > 180) points.push([last,-90], [points[0][0],-90]);
      for (const shift of [-180, 180, 540]) {
        points.forEach(([x, y], j) => {
          const u = (x + shift) * size / 360, v = (90 - y) * size / 360;
          if (j) g.lineTo(u, v);
          else g.moveTo(u, v);
        });
        g.closePath();
      }
    }
    const v = [83, 65, 48, 34, 25][i];
    g.fillStyle = 'rgb(' + [v,v,v].join(',') + ')';
    g.fill('evenodd');
  }
  return texture(g.canvas, true);
}

const skyFragment = `
  uniform sampler2D band, dust;
  uniform mat3 sky;
  uniform vec3 moon, sun;
  uniform float moonLight, moonRadius, detail, zoom;
  float noise(vec2 p){ return texture2D(dust,p).r; }
  void main(){
    vec3 dir = normalize(ray);
    vec3 v = dir * sky;
    vec2 uv = vec2(atan(v.y,v.x)/6.2831853, asin(clamp(v.z,-1.,1.))/3.14159265)+.5;
    vec2 st = uv * vec2(3.,1.5);
    float a = max(dir.y,0.);
    float density = exp(-3.8*a);
    vec3 col = vec3(.022,.042,.084)+vec3(.125,.194,.265)*density;
    float light = exp(-3.5*max(0.,1.-dot(dir,vec3(-.47,0.,-.882))))*exp(-6.8*a);
    col += light*vec3(.44,.205,.064);
    col += vec3(.065,.11,.118)*exp(-36.*abs(a-.118))*.32;
    float n = noise(st*.21)*.55+noise(st*.74)*.28+noise(st*2.8)*.17;
    vec2 offset = .007*vec2(n-.5,noise(st*.48)-.5);
    float mw = texture2D(band,uv+offset,3.8).r*.54+
               texture2D(band,uv+offset*.7,2.4).r*.32+texture2D(band,uv,1.).r*.14;
    float cloud = pow(max(n*1.96,0.),1.68) * (.6+noise(st*7.3)*.8);
    col += vec3(.155,.172,.18)*mw*cloud*smoothstep(.02,.38,a);
    col += (n-.5)*.038;
    float dist = length(dir-moon);
    col += vec3(.1,.14,.2)*moonLight*(.5+exp(-dist*5.)+2.*exp(-dist*42.));
    if(zoom<5. && dist < moonRadius+.0008 && moon.y>0.){
      vec3 tangent = dir-moon;
      vec3 normal = tangent/moonRadius - moon*sqrt(max(0.,1.-pow(dist/moonRadius,2.)));
      float lit = smoothstep(-.05,.05,dot(normal,sun));
      col = mix(col,vec3(.17,.19,.21)+lit*vec3(.9,.87,.77),1.-smoothstep(moonRadius-.00075,moonRadius+.00075,dist));
    }
    col *= 1.-.085*detail*dot(screen,screen);
    col += (noise(gl_FragCoord.xy/256.)-.5)*.018*detail;
    gl_FragColor=vec4(expose(col),1.);
  }`;

function makeStars(scene, uniforms, stars, planets) {
  const coords = [], photometry = [], colours = [];
  for (const {geometry,properties,id} of stars) {
    coords.push(...eq(geometry.coordinates).toArray());
    photometry.push(properties.mag, id % 997, 0);
    colours.push(...colour(properties.bv));
  }
  for (const [, bv] of planets) {
    coords.push(0,0,0);
    photometry.push(0,0,1);
    colours.push(...colour(bv));
  }
  const geometry = new T.BufferGeometry();
  for (const [key,arr] of Object.entries({position:coords, flux:photometry, tint:colours}))
    geometry.setAttribute(key,new T.Float32BufferAttribute(arr,3));
  const points = new T.Points(geometry, new T.ShaderMaterial({
    uniforms, transparent:true, depthWrite:false, depthTest:false, blending:T.AdditiveBlending,
    vertexShader: `
      uniform mat3 sky;
      uniform float pixel, time, moonLight,zoom;
      uniform vec3 jove;
      attribute vec3 flux, tint;
      varying vec3 energy;
      varying float widthPx, psf, halo;
      varying vec2 fringe;
      void main(){
        vec3 p = flux.z>.5 ? position : sky*position;
        float air = 1./max(.038,p.y+.025);
        float mag = flux.x+.175*(air-1.)+.5*moonLight;
        float bright = clamp((5.6-mag)/5.6,0.,1.5);
        float scint = (sin(time*4.8+flux.y)*.6+sin(time*11.7+flux.y*13.)*.4)*
          (.07+.26*exp(-p.y*5.))*(1.-flux.z);
        float power = pow(10.,-.4*(mag-2.));
        energy = tint * (1.+scint) * (1.46*pow(power,.295)) *
          vec3(1.,exp(-.018*air),exp(-.043*air));
        psf = (1.+.55*smoothstep(3.,16.,zoom))*(.35+.44*bright*bright)*pixel;
        halo = bright*bright;
        widthPx = ceil((5.+halo*18.)*pixel);
        gl_PointSize = widthPx;
        // Infinite sky. Dolly parallax belongs to the snow and cedar alone.
        gl_Position = projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
        vec2 ndc=gl_Position.xy/max(.01,gl_Position.w);
        ndc*=vec2(projectionMatrix[1][1]/projectionMatrix[0][0],-1.);
        fringe=ndc*.27*smoothstep(4.,15.,zoom);
        if(flux.z>.5 && distance(p,jove)<.00001 && zoom>5.) energy*=.12;
        if(p.y<0. || mag>6.7) gl_Position=vec4(3.,3.,3.,1.);
      }`,
    fragmentShader: `
      varying vec3 energy;
      varying float widthPx, psf, halo;
      varying vec2 fringe;
      void main(){
        vec2 xy=(gl_PointCoord-.5)*widthPx/psf;
        float r=length(xy);
        float f = exp(-.56*r*r)+halo*.097*exp(-.34*r);
        vec3 offset=vec3(dot(xy,fringe),0.,-dot(xy,fringe));
        gl_FragColor=vec4(energy*f*clamp(1.+offset,0.,2.),1.);
      }`
  }));
  points.frustumCulled = false;
  points.renderOrder = 1;
  scene.add(points);
  const trace=trails(scene,uniforms,geometry);
  function updatePlanets(date) {
    planets.forEach(([body], i) => {
      const v = bodyAt(body, date);
      if(body==='Jupiter') uniforms.jove.value.copy(v);
      const index = stars.length + i;
      geometry.attributes.position.setXYZ(index, v.x,v.y,v.z);
      geometry.attributes.flux.setX(index,Illumination(body,date).mag);
    });
    for (const attr of [geometry.attributes.position,geometry.attributes.flux]) {
      attr.addUpdateRange(stars.length * 3, planets.length * 3);
      attr.needsUpdate = true;
    }
  }
  return {trace,updatePlanets};
}

export function skyDome(scene, u, [stars,mw,lines], size) {
  const rng = random(311);
  const noise = new T.DataTexture(Uint8Array.from({length:65536},()=>rng()*256),256,256,T.RedFormat);
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  noise.magFilter = T.LinearFilter;
  noise.minFilter = T.LinearMipmapLinearFilter;
  noise.generateMipmaps = noise.needsUpdate = true;
  const matrix = new T.Matrix3();
  Object.assign(u,{
    jove:{value:new T.Vector3()},sky:{value:matrix}, moon:{value:new T.Vector3()}, sun:{value:new T.Vector3()},
    moonRadius:{value:0}, moonLight:{value:0}, dust:{value:noise}, band:{value:milkyWay(mw,size)}
  });
  screenspace(scene,u,skyFragment,0);
  const {trace,updatePlanets} = makeStars(scene,u,stars,[
    ['Mercury',.75], ['Venus',.8], ['Mars',1.45], ['Jupiter',.84],
    ['Saturn',1.04], ['Uranus',.18], ['Neptune',-.15]
  ]);
  const gem = lines.find(f=>f.id==='Gem').geometry.coordinates.map(line=>line.map(eq));
  const radiant = eq([112,33]);
  let previous = -Infinity;
  return {
    cluster:stars.filter(o=>o.properties.mag<5.3 && Math.hypot(o.geometry.coordinates[0]-56.85,o.geometry.coordinates[1]-24.12)<1.12).map(o=>o.geometry.coordinates),
    gem, matrix, radiant, trace,
    update(ms) {
      const date = new Date(ms);
      const rot = Rotation_EQJ_HOR(date,site).rot;
      matrix.fromArray(rot.flat()).premultiply(toScene);
      if (Math.abs(previous-ms) < (u.zoom.value>3?200:4000)) return;
      previous = ms;
      updatePlanets(date);
      const moon = bodyAt('Moon',date);
      u.moon.value.copy(moon);
      u.sun.value.copy(bodyAt('Sun',date));
      u.moonLight.value = Math.sqrt(Math.max(0,moon.y))*Illumination('Moon',date).phase_fraction;
      u.moonRadius.value = 1737.4 / (Equator('Moon',date,site,true,true).dist * 149597870.7);
    }
  };
}
