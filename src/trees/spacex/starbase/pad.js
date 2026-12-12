import * as T from 'three';
import {child, V, clamp, TAU, random} from './kit.js';

const steel=0x62666a, zinc=0x999d9b, dark=0x303439, soot=0x232328, rust=0x855035;
const ochre=0xd99a48, pipe=0xb7b9b3, cement=0x88837a;
export const deckHeight=20;
export const mastX=-25;
const faceX=-17.35;
const pitch=15.5;
const signs=[-1,1];

export function buildTower(parent,k){
  const tower=child(parent,'OLIT',mastX);
  const b=k.batch(tower), f=k.batch(tower,580);
  b.box(cement,0,6.3,0,15.4,12.6,15.4);
  for(const s of signs){
    b.box(dark,0,4,s*7.72,8,7,.16);
    for(let i=0;i<13;i++)f.box(steel,0,.85+.51*i,s*7.83,7.85,.08,.12);
    for(let i=-3;i<=3;i++)f.box(0x736f69,i*2.18,10.25,s*7.71,.05,4.6,.06);
    f.box(zinc,0,7.65,s*8,8.9,.23,.88);
    for(const x of [-5.7,5.7]){
      f.box(dark,x,.54,s*7.78,.59,1.08,.57);
      f.box(ochre,x,1.02,s*7.78,.62,.18,.59);
    }
    for(const t of signs){
      const x=s*6.45,z=t*6.45;
      b.box(steel,x,76,z,1.25,128,1.25);
      b.box(zinc,x+s*.63,76,z,.12,128,1.42);
      b.box(steel,x,13.2,z,1.9,2.1,1.9);
      for(let i=0;i<=8;i++) b.box(dark,x,13+pitch*i,z,1.53,.74,1.53);
    }
    b.box(dark,7.3,76,s*5.94,.7,130,.88);
    b.box(zinc,7.72,76,s*5.94,.14,130,.33);
    b.pipe(zinc,.14,[8.08,9,s*6.28],[8.08,141,s*6.28]);
    b.pipe(dark,.11,[7.97,9,s*5.54],[7.97,141,s*5.54]);
  }
  // Open stacked steel sections. A service core and risers shade the back face.
  b.box(dark,-3.7,75,-2.4,3.2,125,4.55);
  for(let j=0;j<11;j++){
    const z=-4.7+j*.89, r=j%3===0?.38:.21;
    b.pipe(j%4===0?dark:pipe,r,[-9,3+j*.44,z],[-5.8,3+j*.44,z],[-5.8,135,z]);
    for(let i=0;i<16;i++) f.box(dark,-5.8,14+i*7.75,z,.92,.21,.91);
  }
  for(let i=0;i<8;i++){
    const y=13+pitch*i;
    for(let side=0;side<4;side++){
      const p=(w,h,d=6.46)=>[V(w,y+h,d),V(-d,y+h,w),V(-w,y+h,-d),V(d,y+h,-w)][side];
      b.rod(steel,p(-6.45,0),p(6.45,0),.38);
      b.rod(zinc,p(-6.45,7.75),p(6.45,7.75),.21);
      for(const s of signs){
        b.rod(steel,p(s*6.45,.1),p(0,7.75),.36);
        b.rod(steel,p(0,7.75),p(s*6.45,15.4),.36);
        f.rod(dark,p(s*6.45,7.75),p(s*3.22,11.6),.105);
        f.rod(zinc,p(s*6.45,7.75),p(s*3.22,3.9),.105);
      }
      for(const level of [0,7.75]){
        const pos=p(0,level,5.32);
        b.box(i%3?steel:dark,pos.x,pos.y,pos.z,12,.31,2.24,side*Math.PI/2);
        f.rail(p(-5.85,level+.18,6.67),p(5.85,level+.18,6.67),1,zinc);
      }
    }
    for(let j=0;j<4;j++){
      const h=y+j*3.875;
      const sign=j%2?1:-1;
      b.rod(dark,V(-3,h,sign*3),V(-3,h+3.875,-sign*3),.61,'box');
      f.rod(zinc,V(-2.5,h+1,sign*3),V(-2.5,h+4.875,-sign*3),.065);
    }
    for(const s of signs){
      const ly=y+(i%3===0?7.35:-.55);
      // Gusset plates at the brace crossings and cantilevered service landings.
      b.box(steel,0,y+7.75,s*6.47,1.34,1.48,.81);
      b.box(steel,6.47*s,y+7.75,0,.81,1.48,1.34);
      f.box(zinc,4.61,ly+.42,s*7.39,4.08,.16,1.78);
      f.rail(V(2.6,ly+.51,s*8.21),V(6.62,ly+.51,s*8.21),1.1,steel);
      for(const x of [2.72,6.54])f.rod(steel,V(x,ly-1.32,s*6.12),V(x,ly+.34,s*8.1),.09);
      b.box(soot,6.12,ly,s*6.99,1.28,.65,.48);
      if(i!==1 && i!==5)k.lamp(mastX+6.14,ly,s*7.26,i%3===0?3.5:1.56,1);
      if(s===1 && i%2===0)k.lamp(mastX-4,y+2,s*4,1.46,0);
      if(s<0 && i!==3)k.lamp(mastX-7.3,y-.5,s*5.5,1.3,0);
    }
  }
  b.box(dark,0,137.1,0,14.45,1,14.45);
  for(const s of signs){
    b.box(steel,2.5,139.2,s*5.6,11,2.9,2.7);
    b.drum(soot,7.48,139.55,s*5.84,1.37,1.96,undefined,[Math.PI/2,0,0]);
    f.rail(V(-7,137.6,s*7),V(7,137.6,s*7));
    k.lamp(mastX+7,141,s*6,1.94,2);
  }
  b.box(steel,-3,139.5,0,6.8,4.5,9);
  b.box(zinc,-3,141.9,0,7,.32,9.4);
  b.pipe(zinc,.16,[-5,142,3],[-5,146,3]);
  k.lamp(mastX-5,146,3,2.35,2);
  b.box(ochre,-5,143,-3,1,3.5,1);
  b.box(ochre,-.2,144.2,-3,14,.54,.53);
  b.rod(dark,V(-5,145.6,-3),V(6.4,144.4,-3),.07);
  b.rod(dark,V(6.6,144,-3),V(6.6,141.7,-3),.046);
  b.finish(); f.finish();

  const lift=child(tower,'Carriage',faceX-mastX);
  const c=k.batch(lift);
  for(const s of signs){
    c.box(dark,1.12,-3,s*6.05,2.14,12,1.82);
    c.box(steel,2.15,-3,s*6.05,.31,11.4,2.15);
    for(const y of [-8,-6.6,.8,2]){
      c.drum(zinc,.45,y,s*6.05,.6,2.2,undefined,[Math.PI/2,0,0]);
      c.drum(soot,.45,y,s*6.05,.35,2.44,undefined,[Math.PI/2,0,0]);
    }
    c.rod(steel,V(.98,-8,s*5.7),V(3.3,-1,s*5.7),.65);
  }
  for(const y of [-6.7,.25]){
    c.box(steel,1.6,y,0,2.54,1.24,12.4);
    c.box(dark,1.6,y+.66,0,3.12,.24,12.9);
  }
  for(const s of signs){
    for(let j=0;j<3;j++)c.rod(zinc,V(.94,-6.16,s*(1.6+j*.53)),V(.94,.32,s*(1.6+j*.53)),.19);
    c.rod(dark,V(2,-6.43,0),V(2,.14,s*5.56),.4);
    c.box(ochre,2.4,-5.66,s*6.09,.22,.52,1.99);
  }
  c.finish();
  const shoulder=child(lift,'Slew',2.55);
  const arms=signs.map(s=>{
    const arm=child(shoulder,s===1?'South arm':'North arm',0,0,s*4.85);
    const a=k.batch(arm), detail=k.batch(arm,490);
    a.drum(dark,0,-1,0,1.29,5.8);
    a.drum(zinc,0,1.98,0,1.06,.26);
    // Inner rail is straight at closure. Truss tapers in depth and plan.
    const nodes=(i,out,bottom)=>V(i*4.15,bottom?-4.78+i*.47:-.5,s*(out?3.62-i*.41:0));
    for(let i=0;i<=7;i++){
      for(let j=0;j<2;j++){
        a.rod(steel,nodes(i,j,0),nodes(i,j,1),.23);
        a.rod(steel,nodes(i,0,j),nodes(i,1,j),.19);
        if(i===7)continue;
        a.rod(zinc,nodes(i,j,i%2),nodes(i+1,j,1-i%2),.21);
        a.rod(dark,nodes(i,i%2,j),nodes(i+1,1-i%2,j),.14);
      }
    }
    for(let j=0;j<2;j++) for(let l=0;l<2;l++) a.rod(steel,nodes(0,j,l),nodes(7,j,l),j?.32:.25);
    a.box(dark,15,-.31,s*.21,28.5,.42,.89);
    a.box(pipe,15,-.049,0,28.6,.098,.51);
    for(const x of [6,11,19,25]){
      a.box(steel,x,.1,s*.98,2.6,.7,1.18);
      a.box(ochre,x,.47,s*.98,1.2,.12,.82);
      detail.rod(zinc,V(x-.9,.18,s*.92),V(x+1,.18,s*.92),.17);
    }
    a.box(dark,28.9,-.61,s*.35,.48,1.33,1.72);
    a.box(ochre,29.16,-.67,s*.35,.13,.72,1.68);
    detail.pipe(zinc,.092,[2,-1.38,s*3.52],[22,-1.38,s*1.67],[28,-.85,s*.9]);
    for(let j=0;j<7;j++){
      const x=1.1+j*4.1;
      detail.box(steel,x,-.34,s*.51,.22,.49,1.54);
      detail.box(soot,x,.09,s*.61,.47,.18,.49);
    }
    for(const dx of [0,.47]){
      detail.pipe(pipe,.1,[1.5,-2.88,s*(1.38+dx)],[8.3,-2.14,s*(1.38+dx)],[19,-1.7,s*(.89+dx)]);
    }
    a.finish();detail.finish();
    return arm;
  });
  // Ship QD releases along its normal before the boom slews clear.
  const hinge=child(tower,'Ship QD hinge',6.75,deckHeight+75.3,7.9);
  const q=k.batch(hinge);
  const boom=V(12.6,0,-7.9);
  q.drum(steel,0,-1,0,1.58,7.55);
  for(const s of signs){
    const p=(i,h)=>boom.clone().multiplyScalar(i/5).add(V(s*.65,h,s*1.1));
    for(const y of [-2,.6]) q.rod(steel,p(0,y),p(5,y),.35);
    for(let i=0;i<5;i++) q.rod(zinc,p(i,i%2?-2:.6),p(i+1,i%2?.6:-2),.24);
    q.rod(pipe,p(0,-.4),p(5,-.4),.34);
  }
  q.box(dark,12.1,-.7,.58-7.9,2.35,3.3,3.96);
  for(const j of [-1,0,1]){
    const z=j*.6;
    q.pipe(pipe,.14,[.4,-2.3,z],[3,-2.75,-1.84+z],[9,-2.75,-5.46+z],[12,-1.74,-7.4+z]);
    q.box(zinc,12.1,-.72,-7.24+z,2.42,3.35,.11);
  }
  q.finish();
  const coupler=child(hinge,'QD plate',12.65,0,-7.9);
  const nose=k.batch(coupler);
  nose.box(zinc,0,0,0,1.45,2,2.48);
  for(const s of signs) nose.drum(dark,.68,0,s*.56,.44,.18,undefined,[0,0,Math.PI/2]);
  nose.finish();
  const state={height:57,open:.55,swing:0};
  function setChopsticks({height=state.height,open=state.open,swing=state.swing}={}){
    state.height=lift.position.y=clamp(height,22,134);
    state.open=clamp(open,0,1);
    state.swing=shoulder.rotation.y=clamp(swing,-1.32,1.32);
    arms.forEach((arm,i)=>arm.rotation.y=-signs[i]*state.open*.82);
  }
  function setQDArm(p={}){
    const release=clamp(typeof p==='number'?p:p.open??p.swing??(p.connected===false?1:0),0,1);
    coupler.position.x=12.65-1.4*clamp(release*5,0,1);
    hinge.rotation.y=-1.57*T.MathUtils.smoothstep(release,.19,1);
  }
  setChopsticks(); setQDArm();
  return {tower,setChopsticks,setQDArm,arms,carriage:lift,qdArm:hinge};
}

export function buildMount(parent,k){
  const olm=child(parent,'OLM / Pad 1');
  const b=k.batch(olm), f=k.batch(olm,375);
  const polar=(a,r,y)=>V(Math.sin(a)*r,y,Math.cos(a)*r);
  function ring(r,y,width,h,c,n=48,detail=b){
    for(let i=0;i<n;i++){
      const a=TAU*i/n, p=polar(a,r,y);
      detail.box(c,p.x,y,p.z,2*r*Math.tan(Math.PI/n)*1.006,h,width,a);
    }
  }
  b.drum(soot,0,.19,0,13.2,.38);
  b.drum(steel,0,.46,0,8,.3);
  for(let j=-12;j<=12;j++){
    const w=Math.sqrt(160-j*j);
    b.box(Math.abs(j)<6?0x3b3937:0x544d47,j,.64,0,.96,.22,2*w);
    for(let i=-w+.4;i<w;i+=.76) f.box(soot,j,.76,i,.15,.03,.21);
  }
  for(let i=0;i<6;i++){
    const a=TAU*(i+.5)/6, p=polar(a,10,1.18);
    b.box(cement,p.x,1.18,p.z,5.8,2.36,6.1,a);
    b.rod(0x5e5650,p,polar(a,7.8,15.9),2.18,'drum');
    b.rod(dark,polar(a,9.7,3.15),polar(a,7.78,16.1),2.27,'drum');
    b.rod(steel,polar(a,9.9,2.37),polar(a,9.69,3.18),2.42,'drum');
    // Ablative cladding laps, base anchors and two strapped downcomers.
    for(let j=0;j<6;j++){
      const h=3.52+j*1.87, r=9.7-(h-3.15)*.148;
      f.rod(j%2?0x423c36:0x343537,polar(a,r,h),polar(a,r-.032,h+.19),2.315,'drum');
      for(const s of signs){
        const angle=a+s*.095;
        f.rod(steel,polar(angle,r+2.28,h),polar(angle,r+2.25,h+.18),.284,'drum');
      }
    }
    const base=polar(a,9.81,2.44);
    for(let j=0;j<16;j++){
      const bolt=polar(j*TAU/16,2.61,0).add(base);
      f.box(dark,bolt.x,2.43,bolt.z,.39,.13,.38,a);
      f.drum(rust,bolt.x,2.58,bolt.z,.118,.25);
    }
    for(let j=0;j<4;j++){
      const h=4.3+j*1.94;
      f.rod(j%2?zinc:steel,polar(a-.21,9.67,h),polar(a-.28,9.2,h+.9),.135);
      f.rod(dark,polar(a-.28,9.2,h+.9),polar(a-.21,9.67,h+1.94),.135);
    }
    for(const s of signs){
      b.rod(pipe,polar(a+s*.095,12,1.95),polar(a+s*.112,10,15.22),.19);
      const clampAngle=a+s*.112;
      for(const y of [3.4,6.5,9.6,12.7]){
        const r=12.-.152*(y-1.95);
        f.rod(0x766c61,polar(clampAngle,r,y),polar(clampAngle,r-.08,y+.54),.276,'drum');
        f.rod(dark,polar(clampAngle,r-.03,y+.21),polar(clampAngle,r-.055,y+.36),.31,'drum');
      }
      f.rod(0x514941,polar(a+s*.155,11.84,3.),polar(a+s*.155,10.,14.),.075);
      for(let j=0;j<11;j++){
        const y=3.26+j*.94,r=9.69-(y-3.15)*.148;
        const bolt=polar(a+s*.172,r+1.56,y);
        f.box(0x7f7061,bolt.x,y,bolt.z,.129,.106,.21,a);
      }
      const tip=polar(a+s*.28,10.2,.91);
      b.box(steel,tip.x,.93,tip.z,1.88,.45,4,a+s*.28);
      f.rod(zinc,polar(a+s*.28,12,1.35),polar(a+s*.28,8.3,1.35),.23);
    }
    k.lamp(p.x,13.35,p.z,1.68,i%2);
  }
  ring(7.15,16.91,4.34,4.7,0x4b4947);
  ring(7.2,14.3,5.09,.67,soot);
  ring(7.2,19.47,4.18,.49,0x716e69);
  for(let i=0;i<24;i++){
    const a=TAU*i/24;
    const box=(r,y,w,h,d,c,batch=b)=>{
      const p=polar(a,r,y);
      batch.box(c,p.x,y,p.z,w,h,d,a);
    };
    box(5.95,19.88,1.06,.45,1.54,dark);
    box(5.61,20.31,.83,.74,.72,steel);
    box(6.41,20.18,.64,.47,1.74,zinc);
    box(9.56,16.88,1.76,3.64,.7,i%5===0?rust:steel);
    box(9.97,17,.92,1.25,.18,dark,f);
    box(10.13,14.87,.17,1.73,.18,pipe,f);
    box(6.75,13.56,.42,1.06,4.4,steel);
    box(10.98,14.78,.077,1.07,.082,zinc,f);
    box(7.31,12.99,.86,.14,4.84,0x443e39,f);
    box(5.12,15.96,.96,2.74,.39,0x443a35,f);
    f.rod(steel,polar(a,8,13.49),polar(a,10.81,14.12),.139);
    f.rod(rust,polar(a,5.2,13.8),polar(a,9.5,13.1),.112);
    f.rod(zinc,polar(a,10.1,15.14),polar(a,10.1,18.84),.085);
  }
  // Narrow saddles between the outer bells meet the shield, above
  // the deck. The long lens sees the gap under the skirt against the sky.
  for(let i=0;i<20;i++){
    const a=i*TAU/20,p=polar(a,5.46,21.27),q=polar(a,4.96,22.32);
    b.box(dark,p.x,p.y,p.z,.36,2.16,.45,a);
    b.box(steel,q.x,q.y,q.z,.31,.192,1.08,a);
  }
  ring(10,18.91,.33,.29,soot);
  ring(10.05,15.67,.22,.21,zinc);
  ring(10.5,14.17,1.31,.16,steel);
  ring(8.66,13.14,.23,.23,rust,48,f);
  ring(9.39,13.61,.29,.33,0x766d64,48,f);
  for(const h of [14.74,15.26])ring(11,h,.085,.085,pipe,48,f);
  for(const s of signs) b.pipe(steel,.43,[-29,2,s*10],[-12,2,s*10],[-9,2,s*7],[-6,14,s*7]);
  b.box(steel,-10.7,17,0,3.8,6.1,5.38);
  b.finish();f.finish();
  return olm;
}

export function buildFarm(parent,k){
  const tankFarm=child(parent,'Tank farm',-133,0,16);
  const b=k.batch(tankFarm), f=k.batch(tankFarm,700);
  const ventPoints=[], rng=random(456);
  const vent=(x,y,z)=>{
    ventPoints.push(V(x-133+.68,y,z+16));
    b.pipe(zinc,.21,[x,y-5,z],[x,y,z],[x+.68,y,z]);
    b.box(dark,x,y-1.25,z,.67,.45,.61);
  };
  b.box(cement,0,.5,0,111,1,91);
  for(let j=0;j<6;j++){
    const x=-43+j*16,z=17+(j%2)*2,h=j<2?24:30;
    b.drum(dark,x,2,z,6.68,2.3);
    b.drum(0xd3d7d6,x,h/2+3,z,6.22,h,'frost');
    b.part('cap',0xcecfcc,x,h+3,z,6.21,1.51,6.21,0,'frost');
    b.drum(steel,x,h+4.63,z,1.56,.31);
    for(let l=0;l<=4;l++) b.drum(l%2===0?zinc:pipe,x,3.05+l*h/4,z,6.29,.17);
    for(let l=0;l<22;l++){
      const a=l*TAU/22;
      f.rod(zinc,V(x+5.8*Math.sin(a),h+3,z+5.8*Math.cos(a)),V(x+5.8*Math.sin(a),h+4.84,z+5.8*Math.cos(a)),.068);
      f.rod(zinc,V(x+5.8*Math.sin(a),h+4.84,z+5.8*Math.cos(a)),V(x+5.8*Math.sin(a+TAU/22),h+4.84,z+5.8*Math.cos(a+TAU/22)),.061);
    }
    for(let l=0;l<4;l++){
      const dx=x+l*.59-1;
      b.pipe(l===0?steel:pipe,.13,[dx,1,4],[dx,h+3.48,10+j%2*2],[dx,h+4.7,z]);
    }
    for(const s of signs){
      f.pipe(zinc,.12,[x+s*1.35,1,z+6.46],[x+s*1.35,h+3.55,z+6.46],[x+s*1.35,h+4.7,z+2]);
      for(let y=2;y<h+3;y+=3)f.box(steel,x,y,z+6.36,3.23,.16,.59);
    }
    vent(x+.3,h+6,z);
    k.lamp(x-133,h+4.8,z+10,1.48,1);
    k.lamp(x-133,6,21,2.29,0);
  }
  for(let j=0;j<12;j++){
    const x=-46+j*8,z=-24;
    b.drum(0xced0ca,x,5,z,3.19,24,'frost',[Math.PI/2,0,0]);
    for(const s of signs){
      b.part('cap',pipe,x,5,z+s*12,3.19,3.19,1.65,0,'frost');
      b.box(steel,x,2,z+s*7,5,2.25,1.22);
      b.drum(zinc,x,5,z+s*7,3.24,.26,undefined,[Math.PI/2,0,0]);
    }
    for(let l=0;l<3;l++){
      const dx=x+l*.69;
      b.pipe(l===1?zinc:steel,.193,[dx,5,-11],[dx,5,-7+l],[dx,1,-7+l]);
      b.box(l===2?rust:dark,dx,3.3,-7+l,.61,.54,.56);
    }
    if(j%3===0)vent(x,11,-9);
    k.lamp(x-133,9.2,-22,1.5,j%2);
  }
  for(let i=0;i<14;i++){
    const z=i*.65-3, h=i%3*.94+2.45;
    b.pipe(i%4===0?dark:pipe,.24,[-54,h,z],[81,h,z],[85,h,z-5],[101,h,z-5]);
    for(let x=-50;x<=96;x+=7) f.box(steel,x,h,z,.26,.63,.65);
  }
  for(let x=-54;x<100;x+=7){
    for(const z of [-3.68,5.91])b.box(steel,x,2.5,z,.31,5,.4);
    b.box(zinc,x,4.99,1,.41,.36,10.17);
    b.box(dark,x,1.72,1,.35,.36,10.17);
  }
  for(let i=0;i<45;i++){
    const x=-54+rng()*109;
    b.box(i%4?zinc:dark,x,2.85,29+rng()*13,1+rng()*4,1+rng()*6,2+rng()*5);
  }
  b.finish();f.finish();
  return {tankFarm,ventPoints};
}
