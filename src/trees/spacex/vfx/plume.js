import * as T from 'three';
import { effect, instances, noiseTexture, noise, nozzles, output, random, step, uniforms } from './common.js';

const vertexShader = `
  attribute vec4 nozzle;
  attribute vec4 state;
  uniform float vacuum, cluster;
  varying vec4 data;
  varying vec3 n, view, ray, engineAxis;
  void main(){
    float h=.5-position.y;
    float merged=nozzle.w;
    float radius=nozzle.z;
    float lengthM=state.y;
    float width=radius*(1.+h*(.85+vacuum*1.6));
    width*=mix(1.,.74+.26*smoothstep(.5,8.,h*lengthM),cluster);
    if(merged>.5){
      width=radius*(1.14+h*1.8)+vacuum*lengthM*(.42*h+.195*sin(3.14159*h));
      width+=cluster*radius*(.52+.7*h)*smoothstep(0.,12.,h*lengthM);
    }
    vec3 p=vec3(nozzle.x+width*position.x,-h*lengthM,nozzle.y+width*position.z);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    view=-mv.xyz;
    engineAxis=normalMatrix[1];
    n=normalMatrix*vec3(position.x,0.,position.z);
    ray=vec3(position.x,h,position.z);
    data=vec4(state.x,state.z,merged,lengthM);
    gl_Position=projectionMatrix*mv;
  }`;
const fragmentShader = `
  ${noise}
  varying vec4 data;
  varying vec3 n, view, ray, engineAxis;
  uniform float time, vacuum, cluster, ignition;
  void main(){
    float h=ray.y;
    float edge=sqrt(max(.0,1.-pow(min(1.,abs(dot(normalize(view),normalize(n)))),2.)));
    float seed=data.y;
    vec2 p=vec2((ray.x+ray.z*.61)*3.+seed,h*13.-time*17.);
    float f=fbm(p);
    float jitter=f-.5;
    float r=edge+jitter*(.1+h*.59);
    float mask=(1.-smoothstep(.56,1.,r))*(1.-smoothstep(.43,1.,h+jitter*.36));
    vec3 col;
    if(data.z<.5){
      float phase=(h*data.w*2.86/(1.+h*.25)+seed*.1);
      float diamonds=pow(max(0.,cos(phase-abs(r)*2.8)),4.);
      float core=1.-smoothstep(.34,.69,r+.18*h-.09*sin(phase));
      vec3 hot=mix(vec3(.29,.28,1.),vec3(1.6,1.85,2.1),core);
      col=mix(vec3(1.,.19,.035),hot,1.-smoothstep(.61,.86,r));
      col*= (.28+1.36*exp(-h*9.)+.85*diamonds)*(.59+.66*f)*mask;
      col*=1.-smoothstep(.23,.91,h+.25*jitter);
      col*=mix(1.,.26*exp(-h*2.8),vacuum);
      float join=smoothstep(.5,8.8,h*data.w);
      col*=mix(1.,.53+.32*join,cluster);
      col+=cluster*vec3(1.8,1.04,.28)*mask*(.45+f)*(.24+join)*(1.-smoothstep(6.,12.,h*data.w));
      col+=vec3(4.8,4.15,3.65)*ignition*mask*exp(-h*4.2)*(.65+f);
    }else{
      float v=h+jitter*.2;
      float axial=smoothstep(.0,.135,h);
      float core=1.-smoothstep(.12,.68,r+.34*h);
      vec3 inner=mix(vec3(1.15,.32,.08),vec3(.61,.68,1.),1.-smoothstep(.08,.38,v));
      vec3 column=mix(vec3(1.,.23,.029),inner,core)*(.7+4.2*core)*2.5;
      column*=exp(-max(0.,v)*3.6)*(.12+f*1.66)*mask*axial;
      // Dense launch exhaust. Keep the shock cells nearly stationary in metres
      // while the hotter gas streams through them. Vary the width at the edge
      // so the compression bands still read when the centre clips to white.
      if(cluster>0.){
        float y=h*data.w;
        float phase=6.28318*y/(9.6+.029*y)+.11*sin(36.*time);
        float ripple=cos(phase+2.4*edge*edge);
        float cell=pow(max(0.,ripple),3.);
        float radial=edge+jitter*(.13+.47*h)+.063*ripple;
        float core=1.-smoothstep(.42-.21*h,.69-.2*h,radial);
        float fringe=1.-smoothstep(.72,1.,radial);
        float burn=smoothstep(4.8,10.,y)*(1.-smoothstep(.64,1.,h+.2*jitter));
        vec3 flame=vec3(6.5,1.87,.042)*fringe*(.74+cell*.61);
        flame+=vec3(21.,19.,12.9)*core*(.85+cell*.39);
        flame*=1.-smoothstep(.87,1.,edge);
        column=mix(column,flame*burn*(.69+.65*f)*exp(-1.22*h),cluster);
      }
      float veil=exp(-abs(r-.68+.29*h)*16.)*.37;
      float cell=exp(-abs(v*.86+.33*r*r-.36)*18.);
      float strands=fbm(vec2(p.x*6.,p.y*.51));
      float shell=pow(1.-min(1.,abs(r)),1.2)+veil;
      vec3 fan=mix(vec3(.45,.56,1.),vec3(1.,.57,.36),clamp(.9-r+v*.32,0.,1.));
      fan*=(shell+.34*cell)*(.26+strands*strands*.71)*exp(-h*3.1)*smoothstep(0.,.036,h)*mask;
      col=mix(column,fan,vacuum);
      // Near-axial views see the optical depth down the exhaust column.
      // The usual silhouette mask tends to zero in this direction.
      float axialView=smoothstep(.91,.998,edge)*smoothstep(.36,.98,abs(dot(normalize(view),normalize(engineAxis))));
      col+=axialView*mix(vec3(3.,1.13,.29),vec3(.83,.49,.42),vacuum)
        *(.4+f)*exp(-h*5.3)*smoothstep(.01,.09,h)*(1.-smoothstep(.36,.89,h));
    }
    gl_FragColor=vec4(max(col*data.x,vec3(0.)),1.);
    ${output}
  }`;

// Mount at the nozzle plane, +Y towards nose. Positions and delays may be supplied
// per engine. Activation groups are a visual approximation, not flight telemetry.
export function create(ctx, opts={}) {
  const p = { altitude:0, throttle:1, brightness:1, light:1, flash:1, ship:false, ...opts };
  const layout = p.nozzles ?? nozzles(p.ship);
  const engines = layout.map((engine,i)=>({
    ...engine, delay:engine.delay ?? (.083*engine.ring+.117*random(i)), seed:random(i+27)
  }));
  const light = new T.PointLight(0xffb272,0,160,2);
  const api=effect('plume',p,(t)=>{
    const vacuum=step(7500,50000,p.altitude);
    const flicker=1+.056*Math.sin(t*64)+.035*Math.sin(t*142);
    const {nozzle,state}=mesh.geometry.attributes;
    let alive=0, power=0, radius=0;
    for (let i=0;i<engines.length;i++){
      const e=engines[i];
      const burn=step(e.delay,e.delay+.13,t)*p.throttle*(p.levels?.[i]??1)*(i<(p.count??engines.length)?1:0);
      if(burn<=0) continue;
      power+=burn;
      radius=Math.max(radius, Math.hypot(e.x,e.z)+e.radius);
      nozzle.setXYZW(alive,e.x,e.z,e.radius*1.15,0);
      const gain=burn*p.brightness*(1+.09*Math.sin(t*81+i));
      state.setXYZW(alive,gain,(13+9*e.seed)*(1+.36*vacuum)*Math.sqrt(burn),e.seed*50,0);
      alive++;
    }
    const launch=p.ship?0:1-vacuum;
    const cluster=launch*step(13,26,power);
    const ignition=launch*p.flash*(1-step(.24,.86,t));
    if (alive) {
      const length=(34+Math.sqrt(power)*13+vacuum*152+265*cluster)*step(0,.42,t);
      nozzle.setXYZW(alive,0,0,radius,1);
      state.setXYZW(alive,Math.min(1,power*.27)*flicker*p.brightness,length,9,0);
      alive++;
    }
    mesh.geometry.instanceCount=alive;
    mesh.visible=alive>0;
    state.needsUpdate=nozzle.needsUpdate=true;
    u.vacuum.value=vacuum;
    u.cluster.value=cluster;
    u.ignition.value=ignition;
    u.time.value=t;
    light.position.set(.28*Math.cos(t*11),-4.5,.3*Math.sin(t*8));
    light.color.setRGB(1,.34+.15*flicker,.19+.12*flicker);
    light.intensity=p.light*power*(185+260*cluster+550*ignition)*flicker;
  });
  const u=uniforms({field:noiseTexture(api),vacuum:0,time:0,cluster:0,ignition:0});
  const mesh=instances(api.object3d,new T.CylinderGeometry(1,1,1,24,14,true),engines.length+1,
    { nozzle:4, state:4 },{vertexShader,fragmentShader,uniforms:u,side:T.FrontSide});
  api.object3d.add(light);
  api.light=light;
  return api;
}
