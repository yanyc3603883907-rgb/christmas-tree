import * as T from 'three';
import { effect, step, noiseTexture, uniforms, noise, output } from './common.js';
import { smoke } from './smoke.js';
import { create as debris } from './debris.js';

// Mount at the waterline. t=0 is contact. Negative time is engine wash.
export function create(ctx,opts={}){
  const p={intensity:1,wind:2.7, ...opts};
  const api=effect('splashdown',p,(t,camera,dt)=>{
    spray.update(dt,t,camera);
    wash.visible=t>-.9 && t<14 && p.intensity>0;
    u.clock.value=t;
    u.strength.value=p.intensity*step(-.9,.48,t)*(1-step(3,14,t));
    mist(t,camera,v=>{
      const early=v.i%3===0;
      const age=t-(early?-1.6+v.k:1.16*v.k*v.k);
      if(age<0) return;
      const a=v.i*2.39996;
      const r=4.5+Math.log1p(age*1.7)*(10+v.s*13);
      v.x=Math.cos(a)*r+age*p.wind;
      v.z=Math.sin(a)*r;
      const y=age*((early?3:8)+v.r*10-4.905*age);
      v.y=Math.max(.6,y)+age*.72;
      v.size=3+Math.sqrt(age)*(6+v.q*11);
      v.aspect=early? .48:.65+v.q*.59;
      v.alpha=.74*p.intensity*step(0,.3,age)*(1-step(1.2,7,age))*(early? .49:.85);
      v.lamp=(1-step(-.25,1.3,t))*.89;
    },1.65);
  });
  const spray=api.add(debris(ctx,{mode:'water'}));
  const mist=smoke(ctx,api,152);
  // A thin aerated surface under the ballistic spray. Radial advection
  // breaks the rim apart as entrained air spreads into the wake.
  const u=uniforms({clock:0,strength:0,field:noiseTexture(api)});
  const wash=new T.Mesh(new T.PlaneGeometry(180,180),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:u,
    vertexShader:`
      varying vec2 xy;
      void main(){
        xy=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      ${noise}
      varying vec2 xy;
      uniform float clock,strength;
      void main(){
        float age=max(clock+.9,0.);
        float front=5.+19.*log(1.+1.75*age);
        vec2 q=xy/(1.+.17*age);
        float roll=fbm(.25*q+.7*clock);
        float foam=fbm(q*1.43+roll*4.);
        float distanceM=length(xy)+(roll-.5)*13.+(foam-.5)*5.;
        float rim=1.-smoothstep(0.,6.,abs(distanceM-front));
        float air=smoothstep(.27,.75,foam+.25*(roll-.5)+.26*rim);
        vec3 col=mix(vec3(.015,.18,.22),vec3(1.1,1.35,1.43),air);
        float cover=1.-smoothstep(front-5.,front+4.,distanceM);
        gl_FragColor=vec4(col,clamp(strength*cover*(.38+.65*air),0.,1.));
        ${output}
      }`
  }));
  wash.position.y=.12;
  wash.rotation.x=-Math.PI/2;
  wash.renderOrder=1;
  api.object3d.add(wash);
  return api;
}
