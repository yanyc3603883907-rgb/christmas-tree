import { effect, step, fract } from './common.js';
import { create as plume } from './plume.js';
import { create as groundcloud } from './groundcloud.js';
import { create as heathaze } from './heathaze.js';
import { smoke } from './smoke.js';

// Default clock is relative to boostback start. Set phase='landing' to run
// only the final burn, with t=0 at ignition. Mount at the nozzle plane.
export function create(ctx,opts={}) {
  const p={phase:'return', landingAt:224, cutoff:26, engineCount:13, ...opts};
  const api=effect('boostback',p,(t,camera,dt)=>{
    const landing=p.phase==='landing' || t>=p.landingAt;
    const local=p.phase==='landing'?t:landing?t-p.landingAt:t;
    const end=landing?p.cutoff:56;
    const since=local-end;
    const throttle=(p.throttle??1)*(1-step(-.14,.13,since));
    const n=local<(landing?8:46)?p.engineCount:3;
    flame.set('count',p.count??n).set('throttle',throttle)
      .set('altitude',p.altitude??(landing?120:76000)).set('brightness',landing?1.18:.68);
    flame.update(dt,local,camera);
    const height=p.height??(16+.72*Math.max(0,-since)**2);
    const arrival=local-end+8;
    sand.object3d.visible=landing && arrival>=-1 && since<30;
    if(sand.object3d.visible){
      sand.object3d.position.y=-height;
      sand.set('power',throttle*.26);
      sand.update(dt,arrival,camera);
    }
    haze.set('strength',landing?step(-9,-4,since)*(1-step(0,3.3,since)):.1*throttle);
    haze.update(dt,local,camera);
    residual(local,camera,v=>{
      const f=fract(v.s+local/4);
      const age=f*4;
      v.x=(v.q-.5)*4+age*1.5;
      v.y=-.46-3.8*(1-Math.exp(-age))+.55*age*age;
      v.z=(v.r-.5)*5;
      v.size=1.45+age*4;
      v.alpha=step(-.12,.18,since-age)*(1-step(.5,3.1,since-age))*(1-f)*.42;
      v.lamp=landing? .4:.08;
    },.74);
  });
  const flame=api.add(plume(ctx));
  const sand=api.add(groundcloud(ctx,{duration:7,opacity:.48,radius:.15,water:0,ambient:.46}));
  const haze=api.add(heathaze(ctx,{length:33,radius:6}));
  const residual=smoke(ctx,api,53);
  api.pass=haze.pass;
  return api;
}
