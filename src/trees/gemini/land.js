import * as T from 'three';
import { clamp, smooth, noiseField, random, canvas2d, texture, screenspace, expose } from './math.js';

// A cylindrical panorama from five successive height fields. Walk each ridge towards
// the camera. The gradient of the surface determines exposed rock and snow cover.
function ranges(size) {
  const n = noiseField(438), rnd = random(2018);
  const w = size * 2, px = w / 360;
  const h = Math.ceil(40*px);
  const g = canvas2d(w,h);
  const img = g.createImageData(w,h), rgba = img.data;
  const colors = [[58,76,99],[36,51,77],[23,36,55],[14,24,40],[6,14,25]];
  const ridge = new Float32Array(w);
  const previous = new Float32Array(w);
  // Closest ridge occludes the moving mist. Store its silhouette, not a
  // second colour panorama. Adjacent columns share one height sample.
  const horizon = new Uint8Array(size);
  const village = [];
  const peak = (x,at,height,slope) => Math.max(0,height-Math.abs(x-at)*slope);
  for(let k=0;k<5;k++) {
    const base = colors[k];
    for(let i=0;i<w;i++) {
      const x = i / px - 180;
      const v = n(x*.054, k*15) + n(.18*x,38+k)*.46 + n(.41*x,42+k)*.17;
      const envelope = [
        5.3 + 2.6*v,
        3.1 + Math.max(peak(x,-38,7.8,.42),peak(x,-49,6,.67),peak(x,8,5,.48),
          peak(x,42,8,.44),peak(x,24,3,.55)) + v*2,
        1.5 + 2*v + peak(x,31,4,.24) + peak(x,-53,6.2,.26),
        -.7 + v*1.6 + peak(x,-43,4,.23)+peak(x,43,4,.18),
        -5+v*.95 + peak(x,36,7,.17)+peak(x,-55,7,.24)
      ][k];
      ridge[i] = envelope;
    }
    previous.fill(-99);
    const steps = k<2? 96 : 54;
    for (let j=0; j<steps; j++) {
      const d = j/steps;
      let left = -99;
      for (let i=0;i<w;i++) {
        const x = i/px-180;
        // Skew outcrops along spurs, break up the summit at several scales.
        const a = x + d * 7 * n(x*.14,k+71) + .79*n(x*.48,d*4+k*9);
        const z = d*1.9 + k*17;
        const f = .94-Math.abs(n(.48*a,z))-.49*Math.abs(n(a,z*2))
          -.23*Math.abs(n(2.35*a,z*5))-.12*Math.abs(n(4.85*a,z*10));
        const shear = Math.floor(w+ i + px*d*7*n(x*.072,82+k))%w;
        const back = ridge[shear] - (k===0?1.42:k===1?1.15:0) + d*n(x*.26,d*6)*1.7;
        const altitude = back+(k===0?.77:k===1?1.51:k===2?.69:.46)*f - d*(k===4?19:13);
        const top = Math.round((20-altitude)*px);
        const bottom = j===0 ? top+1 : Math.round((20-previous[i])*px);
        const gradX = (altitude-left)*px, gradZ = (previous[i]-altitude)*steps/13;
        previous[i] = left = altitude;
        if (top<bottom-1 || bottom>=h) continue;
        if(k===4) horizon[i>>1]=Math.max(horizon[i>>1],255*clamp(1-top/h));
        const slope = Math.abs(gradX)*.44 + gradZ*.53;
        const ice = smooth(1.54,.34,slope+.17*rnd()) * smooth(1,9,altitude+f*2);
        const key = clamp(.52+gradX*.39+f*.3);
        const mist = Math.exp(-.28*(altitude-.1)**2) * (.54+.45*n(x*.1,d)) * (k<4?1:0);
        const light = (k<2 ? (.16+key*.84)*(ice*42+11) : key*5) + mist*26;
        const amber = Math.exp(-.003*(x+26)**2)*[36,23,15,7,1][k];
        for(let y=Math.max(0,bottom-1);y<=top && y<h;y++) {
          const p = (y*w+i)*4;
          const grain = (rnd()-.5)*(k<2?7:3);
          rgba[p]   = base[0]+light*.83+grain+amber;
          rgba[p+1] = base[1]+light*.94+grain+amber*.46;
          rgba[p+2] = base[2]+light+grain;
          rgba[p+3] = 255;
        }
        if(k===3 && j===3 && (Math.abs(x+17)<2.2 || Math.abs(x+24)<1.4 || Math.abs(x-3)<1.1) && rnd()<.16)
          village.push([i,top+rnd()*5]);
      }
    }
    if (k===3) {
      g.putImageData(img,0,0);
      for (const [x,y] of village) {
        const r = 2+rnd()*4.5;
        const bloom = g.createRadialGradient(x,y,0,x,y,r);
        bloom.addColorStop(0,'#ffb3592b');
        bloom.addColorStop(1,'#ffc37700');
        g.fillStyle = bloom;
        g.fillRect(x-r,y-r,2*r,2*r);
        g.fillStyle = rnd()<.27?'#fff4c6':'#ecaa6e';
        g.fillRect(x,y,.74+rnd()*.84,1.35);
      }
      rgba.set(g.getImageData(0,0,w,h).data);
    }
  }
  g.putImageData(img,0,0);
  const mask = new T.DataTexture(horizon,size,1,T.RedFormat);
  mask.minFilter=mask.magFilter=T.LinearFilter;
  mask.needsUpdate=true;
  return [mask,...[0,1].map(i=>{
    const part = canvas2d(size,h);
    part.drawImage(g.canvas,-size*i,0);
    return texture(part.canvas);
  })];
}

// Summit in metres, camera at the origin. A wind-carved cornice falls away into the valley.
const n = noiseField(650);
export function snowY(x,z) {
  const r = Math.sqrt(x*x+z*z);
  const ridge = 13.6 + 1.7*n(x*.15,z*.08) + 1.6*Math.sin(x*.34);
  const bank = .76*smooth(-2,-11,x) - .31*Math.exp(-.065*(x+3)**2)
    + .10*Math.exp(-2.3*((x-3.47)**2+(z+12)**2));
  return -1.09 + bank*.67 + .02*x + .15*n(x*.29,z*.41) + .17*n(x*.125,z*.14)
    + .055*n(x*.78,z*.85) + .018*n(x*2,z*3) + .009*n(x*4,z*6) - .33*Math.max(0,r-ridge)**1.69;
}
export const root = new T.Vector3(3.47, snowY(3.47,-12)-.09, -12);
export const treeScale = .67;
export const cedarHeight = 7.42;

export function landscape(scene,u,size) {
  const [ridge,west,east] = ranges(size);
  u.ridge = {value:ridge};
  u.west = {value:west};
  u.east = {value:east};
  screenspace(scene,u,`
    uniform sampler2D west,east,dust,ridge;
    uniform float moonLight,detail,time;
    void main(){
      vec3 d = normalize(ray);
      if(d.y>.342) discard;
      float az=atan(d.x,-d.z);
      vec2 p = vec2((az+.37*sin(az))/3.14159265,asin(d.y)*2.08+.5);
      vec4 a = texture2D(west,vec2(p.x+1.,p.y));
      vec4 b = texture2D(east,p);
      vec4 col = p.x<0. ? a:b;
      // Long low streamers move across the saddle, in angular coordinates
      // so the wind keeps its direction during a pan or change of focal length.
      if(abs(d.y)<.09) {
        float edge=texture2D(ridge,vec2(.5+.5*p.x,.5)).r;
        float above=smoothstep(edge,edge+.012,p.y);
        vec2 q=vec2(az*3.5-time*.007,d.y*13.);
        float bank=texture2D(dust,vec2(q.x*.008,.42)).r;
        q.y+=.28*(bank-.5);
        float roll=texture2D(dust,q*.03125).r;
        float billow=texture2D(dust,(q+vec2(.001*time,roll*.22))*.089).r;
        float veil=smoothstep(.14,.88,.36*bank+.46*roll+.18*billow);
        float height=(d.y-.002-.019*(roll-.5))/.027;
        float fog=above*exp(-height*height)*(.045+.29*veil);
        col.rgb=mix(col.rgb,vec3(.27,.331,.407)*col.a,fog);
      }
      col.rgb *= 1.+.52*moonLight;
      col.rgb += (texture2D(dust,gl_FragCoord.xy/256.).r-.5)*.018*detail;
      vec3 unassociated=col.rgb/max(.12,col.a);
      gl_FragColor=vec4(expose(unassociated),col.a);
    }`,3,true);

  const divisions=size===1024?88:144;
  const geom = new T.PlaneGeometry(38,38,divisions,divisions);
  geom.rotateX(-Math.PI/2);
  const pos = geom.attributes.position;
  for(let i=0;i<pos.count;i++) pos.setY(i,snowY(pos.getX(i),pos.getZ(i)));
  geom.computeVertexNormals();
  u.root = {value:root};
  const slope = new T.Mesh(geom,new T.ShaderMaterial({
    uniforms:u,transparent:true,depthTest:true,depthWrite:true,
    vertexShader:`
      varying vec3 world, slope;
      void main(){ world = position; slope = normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.); }`,
    fragmentShader:expose+`
      uniform float moonLight, detail, time, magic, warmth;
      uniform vec3 moon,root;
      uniform sampler2D dust;
      varying vec3 world,slope;
      void main(){
        vec2 p = world.xz;
        vec2 off = p-root.xz;
        vec3 dir = normalize(slope);
        float drift = texture2D(dust,p*vec2(.034,.16)+dir.xz*.024).r;
        float flakes = texture2D(dust,p*.147,-1.).r;
        float field = texture2D(dust,p*.005).r;
        float grain = texture2D(dust,gl_FragCoord.xy/256.).r;
        float ao = smoothstep(.12,3.8,length(off*vec2(.7,1.3)));
        float ripples = texture2D(dust,p*vec2(.013,.104)+.026*field).r;
        float light = .47+.49*dot(dir,normalize(vec3(-.74,.52,-.36)))+(drift-.5)*.14+(field-.5)*.22;
        light += .07*(ripples-.5);
        light *= .44+.56*ao;
        light *= .62+.38*smoothstep(.1,.8,length(off));
        light *= 1.-.46*smoothstep(14.,20.,length(p));
        vec3 col = vec3(.336,.467,.635)*light;
        col += vec3(.23,.28,.34)*moonLight*max(0.,dot(moon,dir));
        col += vec3(.20,.104,.032)*warmth*exp(-dot(off,off)*.206);
        col += vec3(.075,.085,.16)*magic*exp(-dot(off,off)*.043);
        col += (grain-.5)*(.028+detail*.026)+(flakes-.5)*.045;
        float glint = smoothstep(.955,1.,grain)*smoothstep(.67,.87,flakes)*(.55+.45*sin(time*2.4+field*266.));
        col += vec3(.43,.59,.73)*glint;
        gl_FragColor=vec4(expose(col),1.);
      }`
  }));
  slope.renderOrder = 4;
  scene.add(slope);
  outcrops(scene,u);
}

// A few scraps of alpine grass and dark stone breaking the nearest layer of drift.
// Combine them into one mesh so that depth, rather than a screen mask, clips the bases.
function outcrops(scene,u) {
  const rnd=random(31148), coords=[], colors=[];
  function vert(p,c) {
    coords.push(...p);
    colors.push(.31*c,.43*c,.57*c);
  }
  const rock=new T.IcosahedronGeometry(1,1);
  const pos=rock.attributes.position;
  for(const [x,z,scale] of [[-6.1,-9.6,.39],[-5.2,-9.4,.23],[-4.2,-9.1,.13],[4.84,-11.8,.17],[6.2,-9.2,.21]]) {
    for(let i=0;i<6;i++) {
      const X=x+(rnd()-.5)*scale*4, Z=z+(rnd()-.5)*scale*1.6;
      const Y=snowY(X,Z);
      const r=scale*(i===0?1:rnd()*.5);
      for(let j=0;j<pos.count;j+=3) {
        const light=.09+rnd()*.12;
        for(let k=0;k<3;k++) {
          const a=pos.getX(j+k), b=pos.getY(j+k), c=pos.getZ(j+k);
          const cap=b+.3*a-.14*c>.4;
          const offset=(cap?.08:0)+.11*Math.sin(a*9+b*3+c*11);
          vert([X+r*a,Y+r*(.54*b+offset-.21),Z+r*c*.69],cap?.45+.37*b:light);
        }
      }
      if(i%2===1) continue;
      for(let j=0;j<9;j++) {
        const base=X+r*(rnd()*.58+.92);
        const y=snowY(base,Z);
        vert([base-.008,y-.022,Z],.12);
        vert([base+.012,y-.022,Z],.14);
        vert([base+(rnd()-.25)*.18,y+.035+rnd()*.16,Z+.05],.28);
      }
    }
  }
  rock.dispose();
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const group=new T.Mesh(geom,new T.ShaderMaterial({
    uniforms:u, side:T.DoubleSide, transparent:true, forceSinglePass:true, vertexColors:true,
    vertexShader:`
      varying vec3 albedo;
      void main(){albedo=color; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:expose+`
      varying vec3 albedo;
      uniform float moonLight;
      void main(){gl_FragColor=vec4(expose(albedo*(1.+.53*moonLight)),1.);}`
  }));
  group.renderOrder=5;
  scene.add(group);
}
