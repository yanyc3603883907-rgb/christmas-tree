import { effect, step, tau, fract } from './common.js';
import { smoke } from './smoke.js';

// Keep this node at the pad. t=0 is first light, negative t runs deluge only.
export function create(ctx, opts={}) {
  const p = { ground:true, radius:1, wind:2.2, power:1, ambient:.55, duration:10, water:1, ...opts };
  const api = effect('groundcloud',p,(t,camera) => {
    const luminosity = p.power * step(0,.37,t)*(1-step(6.4,12,t));
    const scale = p.radius;
    draw(t,camera,(v,n) => {
      const {i,r,s,q,k} = v;
      const a = i*2.39996, dx = Math.sin(a), dz = Math.cos(a);
      if(i%7===0 && t<2) {
        const f = fract(t*.72+s);
        v.size = (3+f*12)*p.radius;
        v.x = dx*(3+f*14)*p.radius;
        v.z = dz*(3+f*14)*p.radius;
        v.y = (1.1 + 2.4*Math.sin(f*Math.PI))*scale;
        v.aspect=.55;
        v.angle=v.dust=0;
        v.alpha = step(-4,-2,t)*(1-step(.3,2,t))*Math.sin(f*Math.PI)*p.water;
        v.fire=luminosity;
        return;
      }
      if(i%7===0 || i%11===2) {
        // Replenish low steam behind the leading wave. Two-second cycles
        // blend in both directions so a jump in the local clock is harmless.
        const f=fract(.48*t+s);
        const spread=(8+f*(56+40*q))*scale;
        v.size=(27+f*80)*scale;
        v.x=dx*spread+p.wind*f;
        v.z=dz*spread*.74;
        const flank=step(.1,.78,Math.abs(dx));
        v.y=v.size*(.074+.07*q+.09*flank);
        v.aspect=.44+.22*k+.18*flank;
        v.angle=(k-.5)*.36-dx*f*.16;
        v.alpha=(p.opacity??1)*step(i%7===0?2:.14, i%7===0?2.7:.94,t)*
          (1-step(p.duration-2,p.duration+2,t))*Math.sin(f*Math.PI);
        v.fire=luminosity;
        v.dust=.09;
        return;
      }
      const dust = i%4===1;
      const birth = (i/n)**2 * p.duration + (dust? .46:0) + .28*k;
      const age = t-birth;
      if(age<=0) return;
      // Fast ground surge, then entrainment and lift. The two larger banks
      // rise across the pad, leaving a lower saddle for the column of fire.
      const bank=step(.14,.84,Math.abs(dx));
      const speed=(.72+.49*q)*(.67+.33*bank)*(dust?1.22:1);
      const distance=(4+speed*(99*Math.log1p(.74*age)+age*3.8))*scale;
      const roll=age*.88+k*tau;
      const size=(9+38*Math.sqrt(age)+age*1.6)*(.73+.53*r)*scale;
      v.size = size;
      v.x = dx*distance + p.wind*age;
      v.z = dz*distance;
      const lift=.32+.68*bank;
      v.y = size*(dust ? .055:(.097+.163*s+.053*Math.sin(roll))*lift);
      v.angle = (s-.5)*.28 + Math.cos(roll)*(dust ? .04:.27)*dx;
      v.aspect = dust ? .34:(.73+.34*q)*lift;
      // Compensate for fewer overlapping puffs on low by widening their
      // footprints only. Keep the crest height and roll timing unchanged.
      if(ctx.quality==='low'){
        v.size*=1.29;
        v.aspect/=1.29;
      }
      v.alpha = (p.opacity??1)*step(0,.57,age)*(1-step(14+s*7,39+k*10,age))*
        (dust ? .66:.92)*(.76+.47*k)*(.61+.39*bank);
      v.fire = luminosity*(dust ? .44:1)*(.65+.62*k);
      v.dust = dust ? .85:.08*r;
    },p.ambient);
  });
  const draw = smoke(ctx,api,224);
  return api;
}
