import * as T from 'three';
import { effect, instances, output, random, uniforms } from './common.js';

// Instanced streaks projected between two analytical shutter samples. No particle
// history: a seek, a frame skip and continuous playback produce the same image.
export function create(ctx,opts={}) {
  const p={mode:'launch',intensity:1, ...opts};
  const n=Math.ceil((p.mode==='contact'?230:p.mode==='reentry'?198:550)*ctx.profile.particles);
  const u=uniforms({clock:0,intensity:1,stress:0});
  const api=effect('debris',p,t=>{
    u.clock.value=t;
    u.stress.value=p.stress??0;
    u.intensity.value=p.intensity;
    mesh.visible=p.intensity>0 && t>=0 && (p.mode==='reentry'||t<7);
  });
  const mesh=instances(api.object3d,new T.PlaneGeometry(1,1),n,{seed:4},{
    uniforms:u, defines:{[p.mode.toUpperCase()]:1},
    vertexShader:`
      attribute vec4 seed;
      uniform float clock,intensity,stress;
      varying vec2 v;
      varying vec3 rgb;
      void main(){
        v=uv*2.-1.;
        float a=seed.x*6.283185, r=seed.y, s=seed.z, q=seed.w;
        vec3 radial=vec3(cos(a),0.,sin(a));
        float age=clock-2.8*q*q;
        vec3 start=radial*(3.+r*2.);
        vec3 velocity=radial*(9.+32.*s)+vec3(0.,3.+r*r*16.,0.);
        float width=.012+.046*s;
        float life=.48+r*2.;
        float shutter=.011;
        rgb=mix(vec3(.13,.087,.042),vec3(5.,1.3,.19),step(.79,s));
        #ifdef CONTACT
          age=clock-.16*q;
          life=.49+.46*s;
          start=vec3(sign(r-.5)*5.1,65.19,.13);
          velocity=vec3(sign(r-.5)*(1.5+6.*s),7.*s-1.,cos(a)*10.);
          rgb=vec3(6.,2.7,.5);
          width=.052+.059*q;
          shutter=.041;
        #endif
        #ifdef WATER
          velocity=radial*(4.+s*16.)+vec3(0.,6.+r*15.,0.);
          width*=2.;
          rgb=vec3(.32,.42,.48);
          age=clock-q*.74;
          life=3.;
        #endif
        #ifdef REENTRY
          age=mod(clock+q*1.8,1.8);
          if(q>.12+.88*stress)age=-1.;
          float tile=sign(r-.5);
          start=vec3(tile*4.42,4.+s*36.,1.15);
          if(s>.68)start=vec3(tile*5.3,42.+q*3.,.2);
          velocity=vec3(tile*(4.+s*12.),-46.-s*56.,1.8-r*11.);
          width=.044+.071*r;
          life=.12+.31*s;
          shutter=.024;
          rgb=vec3(6.,1.4,.38);
        #endif
        if(age<0. || age>life) {gl_Position=vec4(-2.,-2.,-2.,1.);return;}
        vec3 p=start+age*(velocity-vec3(0.,4.905*age,0.));
        vec4 head=modelViewMatrix*vec4(p,1.);
        vec2 delta=(modelViewMatrix*vec4(velocity-vec3(0.,9.81*age,0.),0.)).xy*shutter;
        vec2 n=normalize(delta+vec2(.0001));
        head.xy+=vec2(n.y,-n.x)*width*v.x+v.y*(delta+n*width);
        rgb*=intensity*(1.-smoothstep(.16,1.,age/life));
        gl_Position=projectionMatrix*head;
      }`,
    fragmentShader:`
      varying vec2 v;
      varying vec3 rgb;
      void main(){
        gl_FragColor=vec4(rgb*max(0.,1.-dot(v,v)),1.);
        ${output}
      }`
  },4);
  for(let i=0;i<n;i++) mesh.geometry.attributes.seed.setXYZW(i,random(i),random(i+981),random(i+2027),random(i+12));
  return api;
}
