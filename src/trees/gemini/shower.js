import { Vector3 } from 'three';
import { clamp, smooth, rad } from './math.js';
import { tip } from './cedar.js';
import { root } from './land.js';

function segmentDistance(x,y,a,b) {
  const dx=b.x-a.x, dy=b.y-a.y;
  const f=clamp(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy || 1));
  return Math.hypot(x-a.x-dx*f,y-a.y-dy*f);
}
function arc(a,b,f) {
  const angle=a.angleTo(b);
  if(angle<.0001) return a.clone();
  return a.clone().multiplyScalar(Math.sin(angle*(1-f)))
    .addScaledVector(b,Math.sin(angle*f)).normalize();
}
export function shower(ctx,camera,sky,lamps,sound) {
  const canvas=document.createElement('canvas');
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  ctx.ui.appendChild(canvas);
  const g=canvas.getContext('2d');
  const meteors=[], drops=[], prints=[];
  let exposing=false;
  let w,h,unit;
  function project(v,distant=false) {
    const p=v.clone();
    if(distant) p.add(camera.position);
    p.project(camera);
    return {x:(p.x+1)*.5*w,y:(1-p.y)*.5*h, visible:p.z<1 && p.z>-1};
  }
  function ray(x,y) {
    return new Vector3(x*2/w-1,1-y*2/h,.5).unproject(camera).sub(camera.position).normalize();
  }
  function resize(width,height,dpr) {
    w=width;h=height;
    unit=clamp(Math.min(w,h)/390,.88,1.75);
    canvas.width=Math.round(w*dpr);
    canvas.height=Math.round(h*dpr);
    g.setTransform(dpr,0,0,dpr,0,0);
    g.lineCap='round';
    g.globalCompositeOperation='lighter';
  }
  function halo(p,r,color,alpha=1) {
    if(alpha<=0 || p.visible===false || p.x< -r || p.x>w+r || p.y< -r || p.y>h+r) return;
    const fill=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
    for(const [d,v] of [[0,1],[.09,.72],[.26,.35],[.53,.12],[1,0]])
      fill.addColorStop(d,'rgba('+color+','+clamp(alpha*v)+')');
    g.fillStyle=fill;
    g.fillRect(p.x-r,p.y-r,2*r,2*r);
  }
  function stroke(a,b,color,width,alpha=1) {
    if(a.visible===false || b.visible===false || alpha<=0) return;
    g.globalAlpha=clamp(alpha);
    g.strokeStyle=color;
    g.lineWidth=width;
    g.beginPath();
    g.moveTo(a.x,a.y);
    g.lineTo(b.x,b.y);
    g.stroke();
    g.globalAlpha=1;
  }
  function ember(p,r,intensity=1) {
    halo(p,r*10,'255,124,37',.36*intensity);
    halo(p,r*3.5,'255,163,66',intensity);
    halo(p,r*1.52,'255,238,166',intensity);
    halo(p,r*.94,'255,255,255',intensity);
  }
  // A single continuous path avoids bright beads at the overlapping ends
  // of additive strokes. Stop at the camera plane if the player turns away.
  function lightTrail(pos,f,steps,color,width,alpha) {
    const head=pos(f);
    if(!head.visible || alpha<=0) return;
    let tail=head;
    g.beginPath();
    g.moveTo(head.x,head.y);
    for(let i=1;i<=steps;i++) {
      const t=Math.max(0,f-i*.009);
      const p=pos(t);
      if(!p.visible) break;
      tail=p;
      g.lineTo(p.x,p.y);
      if(!t) break;
    }
    if(Math.hypot(head.x-tail.x,head.y-tail.y)<.5) return;
    const grad=g.createLinearGradient(head.x,head.y,tail.x,tail.y);
    grad.addColorStop(0,color);
    grad.addColorStop(.48,color+'73');
    grad.addColorStop(1,color+'00');
    g.strokeStyle=grad;
    g.lineJoin='round';
    g.globalAlpha=alpha*.14;
    g.lineWidth=width*unit*3.1;
    g.stroke();
    g.globalAlpha=alpha;
    g.lineWidth=width*unit;
    g.stroke();
    g.globalAlpha=1;
  }
  function spawn(options={}) {
    const bolide=options.bright??(Math.random()<.13);
    const R=sky.radiant.clone().applyMatrix3(sky.matrix);
    const top=project(tip), foot=project(root);
    const duration=options.duration??(bolide?1.14:.58+Math.random()*.5);
    for(let i=0;i<42;i++) {
      const x=options.x??((.1+.8*Math.random())*w);
      const y=options.y??((.06+.29*Math.random())*h);
      const a=ray(x,y);
      // Project 35 km/s across a luminous layer ~100 km high. The cross-track
      // velocity goes to zero on the radiant. Rotate in the plane through R and a.
      const axis=R.clone().cross(a);
      const length=clamp(35/100*duration*axis.length()*Math.sqrt(Math.max(0,a.y)),4*rad,20*rad);
      const b=a.clone().applyAxisAngle(axis.normalize(),length);
      const p=project(b,true);
      if(options.x==null && i<41 && (b.y<.19 || p.x<17 || p.x>w-17 || p.y>h-45 ||
          p.y<15 || Math.hypot(p.x-x,p.y-y)<32 ||
          (top.visible && foot.visible && segmentDistance(p.x,p.y,top,foot)<h*.17))) continue;
      const m={a,b,duration,bolide,age:duration*(options.progress||0),linger:bolide?1.58:.27};
      meteors.push(m);
      return info(m);
    }
  }
  function info(m) {
    const f=clamp(m.age/m.duration);
    return {start:project(m.a,true),head:project(arc(m.a,m.b,f),true),age:m.age,duration:m.duration,bright:m.bolide};
  }
  function drawMeteor(m) {
    const {start,head}=info(m);
    if(!start.visible || !head.visible) return;
    const t=m.age, bright=m.bolide, age=t-m.duration;
    const strength=smooth(0,.095,t)*smooth(.066,-.078,age);
    const alpha=smooth(0,.13,t)*smooth(m.linger,0,age);
    const r=unit*(bright?1.36:.96);
    if(alpha>0 && t>0) {
      const tail=g.createLinearGradient(start.x,start.y,head.x,head.y);
      tail.addColorStop(0,'rgba(141,174,215,0)');
      tail.addColorStop(.39,'rgba(166,198,235,.34)');
      tail.addColorStop(.83,'rgba(212,248,255,.87)');
      tail.addColorStop(1,'#e1fff4');
      const intensity=alpha*(age>0&&bright?.38+.62*smooth(.17,0,age):1);
      stroke(start,head,tail,r*4.7,intensity*.105);
      stroke(start,head,tail,r*1.16,intensity);
    }
    if(strength>0) {
      halo(head,16*r,'103,246,187',strength*.33);
      halo(head,6*r,'156,255,216',strength);
      halo(head,2.85*r,'240,255,249',strength);
    }
  }
  function catchAt(x,y,index) {
    if(index>=12) return false;
    let best=null, dist=48;
    for (const m of meteors) {
      if (m.age>m.duration+m.linger+.3) continue;
      const {start,head}=info(m);
      if(!start.visible || !head.visible) continue;
      const d=segmentDistance(x,y,start,head);
      if(d<=dist) {best=m;dist=d;}
    }
    if(!best) return false;
    const p=clamp(best.age/best.duration);
    drops.push({from:arc(best.a,best.b,p),trail:best.a,index,age:0});
    meteors.splice(meteors.indexOf(best),1);
    sound.note(index);
    ctx.haptic(9);
    return true;
  }
  function drawDrop(drop) {
    const a=drop.from, b=lamps[drop.index].clone().normalize();
    const f=smooth(.28,1.86,drop.age);
    const pos=t=>{
      const p=arc(a,b,t);
      p.y+=.115*Math.sin(t*Math.PI);
      p.x-=.046*Math.sin(t*Math.PI);
      return project(p);
    };
    const point=pos(f);
    const flash=smooth(.49,0,drop.age);
    if(flash>0) {
      stroke(project(drop.trail),point,'#dbfff8',unit,flash*.64);
      halo(point,unit*32,'128,255,231',flash*.33);
    }
    if(f>0 && f<1) {
      lightTrail(pos,f,16,'#ffdfaa',1.12,.72*Math.sin(f*Math.PI));
    }
    // Let the original white-green core cool to the colour of the tree lights.
    if(flash>0) halo(point,unit*7,'206,255,243',flash);
    ember(point,unit*(2.65+flash),1-.67*flash);
  }
  function twins(t) {
    const lines=sky.gem.map(line=>line.map(p=>p.clone().applyMatrix3(sky.matrix)));
    const A=lines[0][4],B=lines[0][5],mid=arc(A,B,.5);
    const fade=smooth(6.68,5.32,t);
    let i=0;
    for(const line of lines) for(let j=1;j<line.length;j++){
      if(line[j]===B) continue;
      const f=smooth(1.75+i*.195,2.17+i*.195,t);
      i++;
      if(!f) continue;
      const a=project(line[j-1]), b=project(arc(line[j-1],line[j],f));
      stroke(a,b,'#c3defb',.83*unit,fade*.58);
      halo(a,4*unit,'180,220,255',fade*.54);
      halo(b,5*unit,'180,220,255',fade*.54);
    }
    for(const star of [A,B]){
      const a=project(star),f=smooth(4.15,5.08,t);
      const k=fade*smooth(3.46,4.23,t);
      halo(a,23*unit,'177,215,255',k*.46);
      halo(a,6*unit,'255,242,208',k);
      if(f>0) {
        const b=project(arc(star,mid,f));
        stroke(a,b,'#afcffe',4*unit,k*.19);
        stroke(a,b,'#fff6e2',1.36*unit,k);
      }
    }
    if(t>4.8) {
      const f=smooth(5.22,8.34,t);
      const trail=smooth(8.8,8.21,t);
      const to=tip.clone().normalize();
      const pos=v=>{
        const d=arc(mid,to,v);
        d.x-=Math.sin(v*Math.PI)*.13;
        return project(d);
      };
      lightTrail(pos,f,36,'#e6efff',1.45,trail*.88);
      const head=pos(f);
      halo(head,27*unit,'158,202,255',trail*.62);
      halo(head,8*unit,'251,249,255',trail);
    }
  }
  function sparkle(t) {
    const p=project(tip);
    if(!p.visible) return;
    const age=t-8.34;
    if(age<0) return;
    const quiet=ctx.settings().reducedMotion;
    const settle=smooth(.96,1.64,age);
    const breath=quiet?1:1+.038*Math.sin(age*1.28);
    const peak=clamp(h*.046,22,54)*.5;
    const r=peak*(quiet?.83:1-.21*settle)*breath;
    const fade=smooth(.13,quiet?.73:.5,age);
    halo(p,5*unit,'231,247,255',1-fade);
    if(fade<=0) return;
    halo(p,r*2.35,'155,182,255',.52*fade);
    halo(p,r*1.23,'186,205,255',.44*fade);
    g.save();
    g.translate(p.x,p.y);
    const f=quiet?1:smooth(.21,1.04,age);
    const k=quiet?1:.48+.52*fade;
    g.scale(k,k);
    const gradient=g.createLinearGradient(-r*.85,r*.85,r*.85,-r*.85);
    gradient.addColorStop(0,'#4d82f4');
    gradient.addColorStop(.35,'#83baff');
    gradient.addColorStop(.72,'#ac8bed');
    gradient.addColorStop(1,'#ffc3dd');
    g.globalAlpha=fade;
    g.globalCompositeOperation='source-over';
    g.fillStyle=gradient;
    g.beginPath();
    g.moveTo(0,-r);
    for(let i=0;i<4;i++) {
      // Four equal circular cutouts meeting on the principal axes.
      g.arc(r,-r,r,Math.PI,Math.PI/2,true);
      g.rotate(Math.PI/2);
    }
    g.closePath();
    g.fill();
    g.clip();
    if(!quiet && f<1) {
      const x=(f*2.7-1.35)*r;
      const sweep=g.createLinearGradient(x-r*.57,-x+r*.57,x+r*.16,-x-r*.16);
      sweep.addColorStop(0,'#94abff00');
      sweep.addColorStop(.78,'#b5eaffdf');
      sweep.addColorStop(1,'#f7faff00');
      g.fillStyle=sweep;
      g.fillRect(-r,-r,2*r,2*r);
    }
    g.fillStyle='#e2edff';
    g.globalAlpha=.58*settle;
    g.fillRect(-r,-r,r*2,r*2);
    g.restore();
    halo(p,r*.43,'234,246,255',.61*fade);
  }
  function advance(dt) {
    for(let i=meteors.length-1;i>=0;i--) {
      const m=meteors[i];
      if(exposing && m.age<m.duration && !prints.includes(m)) {
        m.open=info(m).head;
        prints.push(m);
        if(prints.length>96) prints.shift();
      }
      m.age+=dt;
      if(m.age>m.duration+m.linger+.3) meteors.splice(i,1);
    }
    for(let i=drops.length-1;i>=0;i--) {
      drops[i].age+=dt;
      if(drops[i].age>1.86) drops.splice(i,1);
    }
  }
  let wasActive=true;
  function draw(count,finale,time,redraw) {
    const active=exposing || meteors.length || drops.length || (finale>=0 && finale<10);
    if(!active && !wasActive && (!redraw || !count)) return;
    wasActive=active;
    g.clearRect(0,0,w,h);
    for(const m of prints) {
      const a=m.open,b=info(m).head;
      const tail=g.createLinearGradient(a.x,a.y,b.x,b.y);
      tail.addColorStop(0,'#adcfff00');
      tail.addColorStop(.62,'#cffff4');
      tail.addColorStop(1,'#cbffef25');
      stroke(a,b,tail,unit*4,.11);
      stroke(a,b,tail,unit,m.bolide?.98:.78);
    }
    for(const m of meteors) drawMeteor(m);
    for(let i=0;i<count;i++) {
      if(drops.some(d=>d.index===i)) continue;
      ember(project(lamps[i]),unit*(2.66+.12*Math.sin(time*1.7+i*4)));
    }
    for(const d of drops) drawDrop(d);
    if(finale>1.7 && finale<8.8) twins(finale);
    if(finale>8.05) sparkle(finale);
  }
  return {
    canvas,resize,draw,spawn,advance,catchAt,
    expose(on){exposing=on; prints.length=0; wasActive=true;},
    pauseRain(land=false){meteors.length=0;if(land) drops.length=0;},
    inFrame(){
      return [tip,root].every(v=>{
        const p=project(v);
        return p.visible && p.x>0 && p.x<w && p.y>0 && p.y<h;
      });
    },
    get pending(){return drops.length;},
    status:()=>meteors.map(info)
  };
}
