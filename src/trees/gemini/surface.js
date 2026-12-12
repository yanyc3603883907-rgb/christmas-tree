import {canvas2d,clamp,noiseField,random,smooth} from './math.js';

// All maps are generated locally and cached only while this tree is mounted.
const noise=noiseField(287);
function grain(x,y){
  return noise(x,y)+.52*noise(x*2.4,y*2.4)+.26*noise(x*5.7,y*5.7)+.15*noise(x*13,y*13);
}
function raster(n,paint){
  const g=canvas2d(n,n),pixels=g.createImageData(n,n);
  for(let j=0;j<n;j++) for(let i=0;i<n;i++){
    const x=(i+.5)*2/n-1,y=(j+.5)*2/n-1;
    const color=paint(x,y,i+j*n);
    if(color) pixels.data.set(color,4*(i+j*n));
  }
  g.putImageData(pixels,0,0);
  return g.canvas;
}
export function jupiter(){
  return raster(192,(x,y)=>{
    y/=.935;
    const z=Math.sqrt(1-x*x-y*y);
    if(!(z>0)) return;
    const dx=(x+.28)*4.4,dy=(y-.37)*8;
    const storm=Math.hypot(dx,dy);
    const lat=y+.025*grain(x*4,y*21)+.085*dy*Math.exp(-storm*storm*.45);
    const belt=Math.exp(-((Math.abs(lat)-.31)**2)/.009)+.46*Math.exp(-((lat+.56)**2)/.003);
    const fine=.034*grain(x*9,lat*120)+.025*Math.cos(lat*86);
    let v=(1-.32*Math.abs(y)**3+fine)*(.48+.52*z**.46);
    const rust=storm<1?.84+.15*Math.sin(storm*12+Math.atan2(dy,dx)):belt*.66;
    return [v*(250-21*rust),v*(234-109*rust),v*(204-117*rust),255];
  });
}
export function lunarTerrain(n){
  const rand=random(162),h=new Float32Array(n*n);
  // Crater floors, raised rims and central peaks. Foreshorten toward the limb.
  for(let k=0;k<5800;k++){
    const x=rand()*2-1,y=rand()*2-1,z=Math.sqrt(1-x*x-y*y);
    if(!(z>.04)) continue;
    const r=n*(.0013+.036*rand()**12/(1+k/400));
    const a=(x+1)*n/2,b=(y+1)*n/2;
    for(let j=Math.max(0,Math.floor(b-r*1.5));j<Math.min(n,b+r*1.5);j++)
    for(let i=Math.max(0,Math.floor(a-r*1.5));i<Math.min(n,a+r*1.5);i++){
      const u=(i-a)/r,v=(j-b)/r,d=Math.hypot(u,v,(u*x+v*y)/z);
      if(d<1.5) h[i+j*n]+=r*(.125*Math.exp(-80*(d-1)**2)-.21*smooth(1,.53,d)+.07*Math.exp(-80*d*d));
    }
  }
  return (sx,sy,sz)=>raster(n,(x,y,i)=>{
    const z=Math.sqrt(1-x*x-y*y);
    if(!(z>0)) return;
    const n1=grain(x*9,y*9), n2=grain(x*72,y*72);
    const sea=smooth(.06,.25,Math.max(...[[-.36,-.26,.41],[.3,-.14,.25],[.19,-.39,.18],[.68,-.24,.115],[-.7,.03,.32],[-.2,.28,.17]].map(([a,b,r])=>r-Math.hypot(a-x,b-y)+.067*n1+.1)));
    const mu=x*sx+y*sy+z*sz;
    const slope=((h[i-1]-h[i+1])*(sx-mu*x)+(h[i-n]-h[i+n])*(sy-mu*y))*.43;
    const incidence=mu+(slope+.047*n2)*(1-.79*sea);
    const albedo=(.93-.36*sea+.059*n1+.081*n2);
    const lit=Math.pow(clamp(incidence),.45)*smooth(-.11,.01,mu);
    const v=albedo*(22+227*lit);
    return [v*1.04,v*1.01,v*.95+5,255];
  });
}
export function orion(){
  return raster(512,(x,y)=>{
    const a=grain(6*x,6*y), b=grain(x*23,y*23);
    const u=x+.052*a,v=y+.056*b;
    const r=Math.hypot(x,y);
    const arch=Math.abs(v+.14-1.38*Math.abs(u)**1.6);
    const filaments=Math.exp(-arch*11-2.7*r)*(1+.41*b);
    const cloud=Math.exp(-3.9*r)*(.77+.45*a+.36*b);
    const core=Math.exp(-13*r);
    const lane=1-.92*Math.exp(-Math.abs(x+.29*y-.038*b)*22)*smooth(.03,-.07,y);
    const f=clamp((cloud+.88*filaments+core)*lane)*smooth(1,.64,r);
    return [94+65*core+27*a,93+113*core+21*b,119+82*core,255*f];
  });
}
