import {Vector3} from 'three';
import {JupiterMoons,Equator} from 'astronomy-engine';
import {rad,clamp,smooth,random} from './math.js';
import {eq,site,bodyAt} from './sky.js';
import {jupiter,lunarTerrain,orion} from './surface.js';

const labels={
  Jupiter:'木星 · 四颗伽利略卫星绕它运行',
  Moon:'月亮 · 明暗交界处的山影最长',
  M42:'猎户座大星云 · 新的恒星在这里诞生',
  M45:'昴星团 · 蓝白色的星光照亮星际尘埃'
};
export function telescope(ctx,camera,sky,u){
  const layer=document.createElement('canvas'),g=layer.getContext('2d');
  layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const label=document.createElement('div');
  label.style.cssText='position:absolute;bottom:calc(8px + var(--safe-bottom));left:0;right:0;text-align:center;color:#e6e8edcc;font:400 11px var(--serif);letter-spacing:.1em;pointer-events:none;transition:opacity .55s;opacity:0;text-shadow:0 1px 4px black';
  let w,h,dpr,r,center,held=0,planet,nebula,terrain,luna,lastPhase=[],shade;
  const deep={M42:eq([83.82,-5.3875]),M45:eq([56.85,24.12])};
  function target(name,ms){
    if(deep[name]) return deep[name].clone().applyMatrix3(sky.matrix);
    return bodyAt(name,new Date(ms));
  }
  function resize(width,height,ratio){
    w=width;h=height;dpr=ratio;r=.416*Math.min(w,h);
    shade=null;
  }
  function project(v){
    const p=v.clone().project(camera);
    return {x:p.x*w/2,y:-p.y*h/2,visible:p.z<1 && p.z>-1 && v.y>.075};
  }
  function glow(x,y,size,color,alpha){
    const f=g.createRadialGradient(x,y,0,x,y,size);
    f.addColorStop(0,color);f.addColorStop(.24,color+'57');f.addColorStop(1,color+'00');
    g.globalAlpha=alpha;
    g.fillStyle=f;
    g.fillRect(x-size,y-size,size*2,size*2);
    g.globalAlpha=1;
  }
  // Seed by equatorial tile, including across the 0h seam. Each finer level
  // fades in without replacing stars visible at the preceding magnification.
  function field(focal,z){
    const skyDir=camera.getWorldDirection(new Vector3()).applyMatrix3(sky.matrix.clone().transpose());
    const ra=Math.atan2(skyDir.y,skyDir.x)/rad,dec=Math.asin(skyDir.z)/rad;
    const span=Math.atan(r/focal)/rad;
    for(const side of [4,1,.25]){
      const fade=smooth(8,21,z*side);
      if(!fade) continue;
      for(let j=Math.floor((dec-span)/side);j<=Math.floor((dec+span)/side);j++){
        const cos=Math.cos((j+.5)*side*rad);
        if(cos<=0) continue;
        const cols=Math.round(360*cos/side),step=360/cols;
        const range=Math.min(180,span*1.6/cos);
        const first=Math.floor((ra-range)/step);
        for(let i=first;i<=Math.min(first+cols-1,Math.floor((ra+range)/step));i++){
          const rand=random(Math.imul((i+cols)%cols,73856093)^Math.imul(j,19349663)^cols);
          for(let k=0;k<15;k++){
            const v=eq([(i+rand())*step,(j+rand())*side]).applyMatrix3(sky.matrix);
            const b=rand()**4;
            const p=project(v);
            if(!p.visible || Math.hypot(p.x,p.y)>r) continue;
            glow(p.x,p.y,1.16+b*1.55,k%5?'#dce9ff':'#ffe5ca',fade*(.23+.63*b));
          }
        }
      }
    }
  }
  function drawPlanet(v,p,ms,focal,z){
    const date=new Date(ms);
    const dist=Equator('Jupiter',date,site,false,true).dist;
    const moons=JupiterMoons(new Date(ms-dist*499005));
    // Project the orbit normal instead of estimating the equator from a
    // moon near conjunction, where its projected direction is ill-defined.
    const io=moons.io;
    const pole=new Vector3(io.x,io.y,io.z).cross(new Vector3(io.vx,io.vy,io.vz)).normalize().applyMatrix3(sky.matrix);
    const north=project(v.clone().addScaledVector(pole,.001));
    const axis=Math.atan2(north.y-p.y,north.x-p.x)+Math.PI/2;
    const transits=[];
    const size=focal*.0004779/dist;
    // Keep orbital separations in the same scale as the disk.
    const boost=1+3.45*smooth(5,52,z);
    const a=Math.max(2,size*boost);
    g.translate(p.x,p.y);
    for(const m of Object.values(moons)){
      const delta=new Vector3(m.x,m.y,m.z).applyMatrix3(sky.matrix);
      const b=project(v.clone().addScaledVector(delta,boost/dist).normalize());
      const x=b.x-p.x,y=b.y-p.y;
      if(Math.hypot(x,y)<a){
        if(delta.dot(v)<0) transits.push([x,y]);
        continue;
      }
      glow(x,y,6,'#ffefcb',.31);
      glow(x,y,2.65,'#fff4d7',1);
      g.fillStyle='#fffaeb';g.beginPath();g.arc(x,y,.78,0,2*Math.PI);g.fill();
    }
    g.rotate(axis);
    glow(0,0,a*2.4,'#ffebc3',.19);
    planet??=jupiter();
    g.globalCompositeOperation='source-over';
    g.drawImage(planet,-a,-a,2*a,2*a);
    g.rotate(-axis);
    for(const [x,y] of transits){
      g.fillStyle='#6b422bde';
      g.beginPath();g.arc(x,y,Math.max(.52,a*.037),0,Math.PI*2);g.fill();
    }
  }
  function drawMoon(v,p,focal){
    const a=focal*u.moonRadius.value;
    const sun=u.sun.value;
    const light=[sun.dot(new Vector3(1,0,0).applyQuaternion(camera.quaternion)),
      sun.dot(new Vector3(0,-1,0).applyQuaternion(camera.quaternion)),-sun.dot(v)];
    if(!luna || light.some((x,i)=>Math.abs(x-lastPhase[i])>.015)){
      terrain??=lunarTerrain(ctx.quality==='low'?320:512);
      luna=terrain(...light);
      lastPhase=light;
    }
    g.globalCompositeOperation='source-over';
    g.drawImage(luna,p.x-a,p.y-a,a*2,a*2);
  }
  function draw(z,ms,dt){
    if(z<=3.8){
      if(layer.isConnected){layer.remove();label.remove();center=null;held=0;label.style.opacity=0;}
      return;
    }
    if(!layer.isConnected) ctx.ui.append(layer,label);
    if(!shade){
      layer.width=Math.round(w*dpr);layer.height=Math.round(h*dpr);
      g.setTransform(dpr,0,0,dpr,w*dpr/2,h*dpr/2);
      shade=g.createRadialGradient(0,0,0,0,0,r*1.02);
      for(const [t,c] of [[0,'#02030908'],[.63,'#02030913'],[.87,'#0102064d'],[.951,'#02030895'],[.975,'#080f1aca'],[.985,'#16161ce6'],[1,'#030305']]) shade.addColorStop(t,c);
    }
    layer.style.opacity=smooth(3.8,5,z);
    g.clearRect(-w/2,-h/2,w,h);
    const focal=h*.5/Math.tan(camera.fov*rad/2);
    g.save();
    g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.clip();
    g.globalCompositeOperation='lighter';
    field(focal,z);
    let focus=null;
    for(const name of Object.keys(labels)){
      const v=target(name,ms),p=project(v),d=Math.hypot(p.x,p.y);
      if(!p.visible || d>r+focal*rad*1.7) continue;
      if(d<.22*r) focus=name;
      g.save();
      if(name==='Jupiter') drawPlanet(v,p,ms,focal,z);
      if(name==='Moon') drawMoon(v,p,focal);
      if(deep[name]){
        const north=project(v.clone().addScaledVector(new Vector3(0,0,1).applyMatrix3(sky.matrix),.001));
        g.translate(p.x,p.y);
        g.rotate(Math.atan2(north.y-p.y,north.x-p.x)+Math.PI/2);
        if(name==='M42'){
          nebula??=orion();
          const a=focal*rad*.54;
          g.drawImage(nebula,-a,-a,2*a,2*a);
          for(const [x,y] of [[0,0],[.008,.007],[-.004,.012],[.014,.017]]) glow(x*a,y*a,3,'#ecfaff',1);
        } else {
          const a=focal*rad;
          for(const star of sky.cluster){
            const x=(56.85-star[0])*.913*a,y=(24.12-star[1])*a;
            glow(x,y,a*.19,'#6495ce',.26);
            glow(x,y,11,'#92c6ff',.58);
            glow(x,y,3.8,'#e3f2ff',1);
          }
        }
      }
      g.restore();
    }
    g.restore();
    g.fillStyle=shade;g.fillRect(-w/2,-h/2,w,h);
    if(focus!==center){held=0;center=focus;label.style.opacity=0;}
    if(center && (held+=dt)>=1){label.textContent=labels[center];label.style.opacity=1;}
  }
  return {draw,resize,target,get center(){return center;}};
}
