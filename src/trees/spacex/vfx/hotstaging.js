import * as T from 'three';
import { effect, instances, noiseTexture, noise, step, output, random, tau, uniforms } from './common.js';
import { create as plume } from './plume.js';
import { smoke } from './smoke.js';

export const gapAt=t=>4.1*Math.max(0,t-.29)**2;

// Origin at the centre of the open truss. The outer exhaust is deflected at
// the dome, while the upper-stage engine plane moves with the increasing gap.
export function create(ctx,opts={}) {
  const p={height:4, intensity:1, ...opts};
  const light=new T.PointLight(0xffae67,0,58);
  const api=effect('hotstaging',p,(t,camera,dt)=>{
    const gap=p.gap??gapAt(t);
    const flash=step(0,.22,t)*(1-step(.49,1.86,t))*p.intensity;
    u.energy.value=flash;
    u.clock.value=t;
    jets.visible=flash>.001;
    light.intensity=flash*(1850+170*Math.sin(81*t));
    ship.object3d.position.y=p.height/2+gap;
    ship.set('throttle',step(.14,1.14,t)*p.intensity).set('light',.32);
    ship.set('brightness',step(.76,2.6,t));
    ship.update(dt,t,camera);
    mist(t,camera,v=>{
      const age=t-.53*v.k;
      if(age<=0)return;
      const a=v.i*2.39996, radius=4.4+age*(4+v.s*17);
      v.x=radius*Math.cos(a);
      v.y=age*(v.q-.65)*7;
      v.z=radius*Math.sin(a);
      v.size=2+age*(6+v.k*9);
      v.angle=v.s-.5;
      v.aspect=.41+v.r*.5;
      v.alpha=step(0,.24,age)*(1-step(.14,3,age))*.25*(1.-.64*step(.78,1.6,t));
      v.lamp=flash*3;
      v.fire=flash*13;
    },.64);
  });
  api.object3d.add(light);
  const ship=api.add(plume(ctx,{ship:true,altitude:67000}));
  const mist=smoke(ctx,api,52);
  const u=uniforms({field:noiseTexture(api),energy:0,clock:0});
  const jets=instances(api.object3d,new T.PlaneGeometry(1,1),32,{spray:4},{
    uniforms:u,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      attribute vec4 spray;
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        v=uv;
        seed=spray.w;
        float h=uv.y;
        float dist=h*spray.y*sqrt(energy)*(.95+.06*sin(71.*clock+seed));
        vec3 dir=vec3(cos(spray.x),0.,sin(spray.x));
        vec3 p=dir*(3.24+dist);
        p.y=dist*spray.z;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec3 sideways=cross(normalize(mv.xyz),normalMatrix*dir);
        mv.xyz+=normalize(sideways)*position.x*(2.4+.59*dist);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      ${noise}
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        float f=fbm(vec2(v.x*4.+seed,v.y*11.-clock*13.));
        float x=abs(v.x-.5)*2.;
        float a=(1.-smoothstep(.08,.97,x+(f-.5)*.58))*(1.-smoothstep(.66,1.,x));
        float falloff=exp(-v.y*5.)*(1.-smoothstep(.45,1.,v.y));
        vec3 color=mix(vec3(1.,.24,.048),vec3(1.,.75,.51),exp(-v.y*8.));
        gl_FragColor=vec4(color*energy*falloff*a*f*4.1,1.);
        ${output}
      }`
  },2);
  for(let i=0;i<32;i++) jets.geometry.attributes.spray.setXYZW(i,
    tau*(i+.5)/32,14+random(i)*22,(random(i+59)-.63)*.47,random(i+26)*100);
  return api;
}
