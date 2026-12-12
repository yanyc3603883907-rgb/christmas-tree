import * as T from 'three';
import { instances, noiseTexture, noise, output, uniforms, random } from './common.js';

const atlases = new Map();
function acquire(ctx, owner) {
  const url = ctx.asset('spacex/vfx/scatter.webp');
  if (!atlases.has(url)) {
    const texture = new T.TextureLoader().load(url);
    texture.flipY = false; // the green channel was integrated from row zero down
    atlases.set(url, { texture, refs:0 });
  }
  const map = atlases.get(url);
  map.refs++;
  owner.onDispose(() => {
    if (!--map.refs) {
      map.texture.dispose();
      atlases.delete(url);
    }
  });
  return map.texture;
}

export function waitingForSmoke() {
  return Array.from(atlases.values()).some(a=>!a.texture.image);
}

// RGB stores camera opacity, premultiplied transmission from above and from the side.
const vertexShader = `
  attribute vec4 centerSize, shape, light;
  varying vec4 vShape, vLight;
  varying vec2 vUv;
  varying vec3 vView;
  varying float groundFade;
  #ifdef ON_GROUND
    varying vec3 toFire;
    varying vec2 radial;
    varying vec3 jetRay;
    uniform float radius, time, jet;
  #endif
  void main(){
    vec4 p = modelViewMatrix * vec4(centerSize.xyz,1.);
    vec3 up=normalize(modelViewMatrix[1].xyz);
    vec2 q = position.xy * vec2(1.,mix(shape.x,.95,smoothstep(.74,.99,abs(up.z))));
    float c=cos(shape.y),s=sin(shape.y);
    vec2 delta=mat2(c,s,-s,c) * q * centerSize.w;
    float scale=length(modelMatrix[0].xyz);
    p.xy += delta*scale;
    groundFade=(centerSize.y+dot(delta,up.xy))/centerSize.w;
    #ifdef ON_GROUND
      // Curl the lower part of the card onto the pad. Preserve its original
      // height for extinction. This also works without a scene depth texture.
      float foot=.5*(sqrt(groundFade*groundFade+.0036)-groundFade);
      vec3 outward=vec3(0.,0.,1.)-up*up.z;
      p.xyz+=(up+outward*1.34)*foot*centerSize.w*scale;
      // Nearest bright section of the vertical exhaust, in camera space.
      float y=clamp(centerSize.y,5.*radius,(15.+min(100.,2.1*pow(max(time-.8,0.),2.)))*radius);
      toFire=((modelViewMatrix*vec4(0.,y,0.,1.)).xyz-p.xyz)/
             max(.001,scale*radius);
      // Closest point on the projected exhaust axis, in view metres.
      vec3 axis=modelViewMatrix[3].xyz;
      vec3 tip=axis+up*max(jet,.1);
      vec2 start=axis.xy/max(.1,abs(axis.z)),to=tip.xy/max(.1,abs(tip.z));
      vec2 ray=p.xy/max(.1,-p.z);
      vec2 line=to-start;
      float along=clamp(dot(ray-start,line)/max(dot(line,line),1e-8),0.,1.);
      jetRay=vec3((ray-mix(start,to,along))*abs(axis.z),along*jet);
      radial=delta*2./centerSize.w;
    #endif
    vView = p.xyz;
    vUv = vec2(uv.x,1.-uv.y);
    vShape = vec4(shape.zw,centerSize.w,shape.x);
    vLight = light;
    gl_Position = projectionMatrix * p;
  }`;
const fragmentShader = `
  ${noise}
  uniform sampler2D atlas, sceneDepth;
  uniform float time, ambient;
  uniform vec2 clipPlanes;
  varying vec4 vShape, vLight;
  varying vec2 vUv;
  varying vec3 vView;
  varying float groundFade;
  #ifdef ON_GROUND
    varying vec3 toFire;
    varying vec2 radial;
    varying vec3 jetRay;
  #endif
  void main(){
    #ifdef ON_GROUND
      if(groundFade<-.33) discard;
    #endif
    vec2 uv = vUv;
    if(vLight.w<0.) uv.x=1.-uv.x;
    float tile=floor(vShape.y+.5);
    #ifndef CHEAP
      vec2 drift = vec2(.29,.65)*time + tile*8.;
      uv += (rnd(uv*7.+drift).rg-.5)*.047+(rnd(uv*25.-drift).rg-.5)*.013;
    #endif
    vec2 coord = (clamp(uv,.021,.979)+vec2(mod(tile,4.),floor(tile/4.)))*.25;
    vec3 d = texture2D(atlas,coord).rgb;
    if(d.r<.003) discard;
    float alpha=clamp(vShape.x*d.r,0.,.997);
    vec2 border=smoothstep(vec2(.0),vec2(.074),min(vUv,1.-vUv));
    alpha*=border.x*border.y;
    #ifdef ON_GROUND
      alpha*=smoothstep(-.33,.028,groundFade);
    #endif
    if(clipPlanes.y>0.){
      float z=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).x;
      float distanceToScene = clipPlanes.x*clipPlanes.y / (clipPlanes.y-z*(clipPlanes.y-clipPlanes.x));
      float softness=max(.24,vShape.z*.14);
      #ifdef ON_GROUND
        softness*=mix(.07,1.,smoothstep(-.08,.16,groundFade));
      #endif
      alpha *= smoothstep(0.,softness,distanceToScene+vView.z);
    }
    float sky = clamp(d.g/d.r,0.,1.);
    float side = clamp(d.b/d.r,0.,1.);
    vec3 tint = mix(vec3(.76,.84,1.),vec3(.62,.394,.215),vLight.x);
    vec3 sun = tint * (.055+.66*sky+.09*side) * ambient;
    float scatter = (.13+.68*side+.12*sky)*exp(-1.75*uv.x);
    vec3 lamp = vec3(1.,.61,.32)*vLight.z*(.08+sky*.47+side*.43);
    vec3 glow = vec3(1.,.255,.061)*vLight.y*scatter*(1.+.076*sin(53.*time));
    #ifdef ON_GROUND
      // Approximate the facing hemisphere of each puff, breaking up the
      // terminator with the baked lateral transmittance and top shadow.
      float d2=dot(toFire,toFire);
      vec3 N=normalize(vec3(radial+(vec2(.48-side,sky-.48))*.43,
                            sqrt(max(.06,1.-dot(radial,radial)))));
      float facing=max(0.,dot(N,toFire)*inversesqrt(1.+d2));
      // A cylindrical source in a scattering medium. The atlas stores
      // transmission, so dense interiors still receive indirect orange light.
      float falloff=1./(1.+d2*.000047);
      // Let the plume show through smoke behind it. Only apply this inside
      // the projected shaft, and fade it out as the source recedes.
      float behind=smoothstep(-8.,12.,toFire.z);
      float shaft=1.-smoothstep(4.,12.,length(toFire.xy));
      alpha*=1.-behind*shaft*smoothstep(.0,.55,vLight.y);
      float hot=(1.-smoothstep(3.,10.,length(jetRay.xy)))*smoothstep(21.,42.,jetRay.z);
      alpha*=1.-.96*hot*smoothstep(.045,.41,vLight.y);
      float eddy=0.;
      #ifndef CHEAP
        vec2 curl=uv*13.+vec2(tile,time*.47);
        eddy=rnd(curl+1.7*rnd(curl*.45).rg).b-.5;
      #endif
      float interior=.08+.26*d.r+.35*side*side;
      float diffuse=interior+1.1*facing*(.18+.82*side);
      diffuse*=max(.26,1.+.57*eddy+.44*(sky-.46));
      float energy=9.*vLight.y*falloff*falloff*diffuse*(1.+.032*sin(time*53.));
      energy*=1.-.95*smoothstep(135.,235.,sqrt(d2));
      energy*=.49+.51*smoothstep(-.12,.17,groundFade);
      glow=vec3(1.,.18+.079*smoothstep(2.,8.,energy),.003)*energy;
      // Forward scattering where the visible white core disappears into steam.
      float spill=exp(-length(jetRay.xy)*.066)*smoothstep(.03,.5,vLight.y);
      glow+=vec3(2.8,1.29,.19)*spill*smoothstep(6.,23.,jetRay.z);
      float skylight=ambient*mix(.24,1.,smoothstep(.55,1.8,ambient));
      sun=mix(vec3(.82,.91,1.),vec3(.57,.35,.17),vLight.x)*
          (.036+.86*sky+.045*side)*skylight*(1.+.38*eddy)/(1.+energy*4.);
    #endif
    gl_FragColor = vec4(sun+glow+lamp,alpha);
    ${output}
  }`;

export function smoke(ctx, owner, max, order=5) {
  const low = ctx.quality === 'low';
  const n = Math.ceil(max*ctx.profile.particles);
  const u = uniforms({ field:noiseTexture(owner), atlas:acquire(ctx,owner), time:0,
    ambient:1, radius:1, jet:0, sceneDepth:null, clipPlanes:new T.Vector2() });
  const card=owner.parameters.ground ? new T.PlaneGeometry(1,1,3,8) : new T.PlaneGeometry(1,1);
  const mesh = instances(owner.object3d, card, n,
    { centerSize:4, shape:4, light:4 },
    { vertexShader, fragmentShader, uniforms:u, defines:{
      ...(low?{CHEAP:1}:{}), ...(owner.parameters.ground?{ON_GROUND:1}:{})
    }, blending:T.NormalBlending },order);
  const g = mesh.geometry, a=g.attributes;
  const cache = Array.from({length:n},(_,i)=>({
    i, r:random(i+101), s:random(i+411), q:random(i+756), k:random(i+981),
    tile:Math.floor(random(i+511)*16), x:0,y:0,z:0,angle:0,size:1,aspect:1,alpha:0,
    dust:0,fire:0,lamp:0
  }));
  const view = new T.Matrix4(), visible = [];
  return (t, camera, fill, ambient=1) => {
    mesh.updateWorldMatrix(true,false);
    if (camera) {
      camera.updateWorldMatrix(true,false);
      view.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld);
    }
    const m = view.elements;
    u.time.value = t;
    u.ambient.value = ambient;
    u.radius.value = owner.parameters.radius??1;
    u.jet.value = owner.parameters.jet??0;
    u.sceneDepth.value = owner.parameters.depth ?? null;
    if (camera?.isPerspectiveCamera && u.sceneDepth.value) u.clipPlanes.value.set(camera.near,camera.far);
    else u.clipPlanes.value.set(0,0);
    visible.length = 0;
    for (const p of cache) {
      p.alpha=0;
      fill(p,n);
      if (p.alpha < .002 || p.size <= .01) continue;
      p.depth=m[2]*p.x+m[6]*p.y+m[10]*p.z+m[14];
      if (owner.parameters.ground) {
        if (p.depth>=0) continue;
        p.alpha*=T.MathUtils.smoothstep(-p.depth,.04*p.size,.38*p.size);
      }
      visible.push(p);
    }
    visible.sort((a,b)=>a.depth-b.depth);
    visible.forEach((p,i) => {
      a.centerSize.setXYZW(i,p.x,p.y,p.z,p.size);
      a.shape.setXYZW(i,p.aspect,p.angle,p.alpha,p.tile);
      a.light.setXYZW(i,p.dust,p.fire,p.lamp,m[0]*p.x+m[8]*p.z);
    });
    a.centerSize.needsUpdate=a.shape.needsUpdate=a.light.needsUpdate=true;
    g.instanceCount=visible.length;
    mesh.visible=visible.length>0;
  };
}
