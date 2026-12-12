import * as T from 'three';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { effect, noise, noiseTexture, uniforms } from './common.js';

// Insert after the scene and before bloom. Center/end are world-space when
// provided, otherwise the source runs from the node's origin down its -Y axis.
export function create(ctx,opts={}) {
  const p={strength:1,length:46,radius:9, ...opts};
  const a=new T.Vector3(), b=a.clone();
  let enabled=true;
  const api=effect('heathaze',p,(t,camera)=>{
    u.lens.value=p.lens||0;
    if(p.lens){u.strength.value=0;pass.enabled=true;return;}
    pass.enabled=enabled && p.strength>0 && ctx.quality!=='low' && !ctx.settings?.().reducedMotion;
    if(!pass.enabled || !camera) return;
    camera.updateWorldMatrix(true,false);
    api.object3d.updateWorldMatrix(true,false);
    if(p.center) a.copy(p.center);
    else a.setFromMatrixPosition(api.object3d.matrixWorld);
    if(p.end) b.copy(p.end);
    else b.set(0,-p.length,0).applyMatrix4(api.object3d.matrixWorld);
    const depth=-a.applyMatrix4(camera.matrixWorldInverse).z;
    if(depth<camera.near){ pass.enabled=false; return; }
    a.applyMatrix4(camera.projectionMatrix);
    b.project(camera);
    u.segment.value.set(a.x,a.y,b.x,b.y).multiplyScalar(.5).addScalar(.5);
    u.radius.value=p.radius*camera.projectionMatrix.elements[5]*.5/depth;
    const cssHeight=ctx.renderer?.domElement.clientHeight || ctx.size?.height || 390;
    u.strength.value=p.strength*(ctx.quality==='mid'? .8:1.4)/cssHeight;
    u.opaque.value=p.depth||null;
    u.depthGate.value.set(camera.near,camera.far,p.depth?depth-p.radius:0);
    u.time.value=t;
  });
  const u=uniforms({field:noiseTexture(api),tDiffuse:null,time:0,segment:new T.Vector4(),radius:0,
    strength:0,lens:0,opaque:null,depthGate:new T.Vector3()});
  const pass=new ShaderPass(new T.ShaderMaterial({
    depthTest:false,depthWrite:false,uniforms:u,
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      ${noise}
      varying vec2 vUv;
      uniform vec4 segment;
      uniform float radius, strength, time,lens;
      uniform sampler2D tDiffuse, opaque;
      uniform vec3 depthGate;
      void main(){
        vec2 size=vec2(textureSize(tDiffuse,0));
        vec2 aspect=vec2(size.x/size.y,1.);
        if(lens>.5){
          vec2 p=vUv-.5;
          float r=dot(p,p);
          bool frost=lens>1.5;
          vec2 uv=vUv+p*(r-.5)*(frost?.61:.10);
          vec3 c=texture2D(tDiffuse,uv).rgb;
          vec2 g=p*aspect*219.;
          vec3 dirt=rnd(g);
          float edge=smoothstep(.1,.44,r+.07*dirt.r);
          float fog=smoothstep(.45,.91,fbm(g*.18)+.16*dirt.r);
          float fleck=smoothstep(.79,.94,dirt.g);
          float film=frost?edge*(fog*.29+fleck*.18):(.07+edge)*(.22*fog+.51*fleck);
          c=mix(c,frost?vec3(.68,.81,.93):vec3(.17,.11,.074),film);
          gl_FragColor=vec4(c*(1.-r*.68),1.);
          return;
        }
        vec2 ab=(segment.zw-segment.xy)*aspect, ap=(vUv-segment.xy)*aspect;
        float h=clamp(dot(ap,ab)/max(dot(ab,ab),.00001),0.,1.);
        float d=length(ap-ab*h);
        float mask=(1.-smoothstep(.0,radius*(1.+1.3*h),d));
        vec2 q=vUv*aspect*vec2(42.,67.)-vec2(1.4,time*7.);
        vec2 offset=(rnd(q).rg-.5)+.41*(rnd(q*2.64).gb-.5);
        if(depthGate.z>0.){
          float z=texture2D(opaque,vUv).r;
          float dist=depthGate.x*depthGate.y/(depthGate.y-z*(depthGate.y-depthGate.x));
          mask*=smoothstep(depthGate.z,depthGate.z+1.,dist);
        }
        gl_FragColor=texture2D(tDiffuse,vUv+offset*mask*strength/aspect);
      }`
  }));
  const start=api.start,stop=api.stop;
  api.start=()=>{enabled=true;return start();};
  api.stop=()=>{enabled=pass.enabled=false;return stop();};
  api.pass=pass;
  api.onDispose(()=>pass.dispose());
  return api;
}
