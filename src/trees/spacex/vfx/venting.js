import { effect, fract, step } from './common.js';
import { smoke } from './smoke.js';

// [x,y,z, lateral exit speed, scale]. Optional sample(t,i,out) gives a moving
// port's local coordinates at emission, so released vapour stays in the air.
export function create(ctx, opts={}) {
  const p = { ports:[[0,0,0,7,1]], wind:2.1, ambient:.72, warm:.72, rate:1, ...opts };
  const origin = [0,0,0];
  const api=effect('venting',p,(t,camera)=>{
    draw(t,camera,(v,n)=>{
      const id=v.i%p.ports.length;
      const port=p.ports[id], speed=port[3]??7, scale=port[4]??1;
      const f=fract((v.i-id)/n+t/6+v.r*.017);
      // Concentrate samples near the narrow exit so it reads as a continuous jet.
      const age=f*f*6, birth=t-age;
      const flow=(.86+.14*Math.sin(birth*2+id))*(1-Math.exp(-2.8*age));
      const puff=Math.sin(birth*3);
      const xyz=p.sample ? (p.sample(birth,id,origin),origin) : port;
      v.x=xyz[0]+scale*(speed*.68*flow+p.wind*age+(v.s-.5)*age*.68);
      v.y=xyz[1]+scale*(puff*age*.24 - age*(.58+age*.44)+(v.k-.5)*age*.75);
      v.z=xyz[2]+scale*(v.q-.5)*(.13+age*1.37);
      v.size=scale*(.56+age*(1.28+1.32*v.q));
      v.aspect=.65+.34*v.r;
      v.angle=-.17*Math.sign(speed)+f*(v.s-.5);
      v.alpha=step(0,.018,age)*(1-step(.23,1,f))*(.55+.37*flow)*p.rate;
      v.lamp=p.warm*(.45+v.r*.62)*(1.-.48*f);
    },p.ambient);
  });
  const draw=smoke(ctx,api,p.ports.length*73);
  return api;
}
