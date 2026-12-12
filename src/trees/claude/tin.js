import * as T from 'three';
import { paper, random, serif } from './ink.js';
import { texture, plane, flat } from './origami.js';

export const tinX=-.31, tinZ=.129;
const tau=2*Math.PI;

export function mesh(parent,geometry,material,x=0,y=0,z=0) {
  const o=new T.Mesh(geometry,material);
  o.position.set(x,y,z);parent.add(o);return o;
}

// Lithographed spruce branches and a winter rose. Worn through to bare tin near the lip.
function enamel(){
  const c=paper(512,512),rand=random(305);
  c.translate(256,256);
  function disk(x,y,r,color,width=0) {
    c.beginPath();c.arc(x,y,r,0,tau);
    if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
    else {c.fillStyle=color;c.fill();}
  }
  disk(0,0,260,'#254743');
  const gold='#e9bd79', ivory='#ffe2a9';
  for(const r of [247,232,222,138,129])disk(0,0,r,gold,r===232?8:2);
  for(let i=0;i<16;i++){
    c.rotate(tau/16);
    disk(0,178,6,gold);
    for(let j=0;j<4;j++){
      for(const d of [-1,1]){
        c.beginPath();c.moveTo(8+j*7,175);
        c.lineTo(4+j*7,175+d*6);c.lineTo(j*6-7,175+d*(18+j*3));
        c.fillStyle=j%2?gold:ivory;c.fill();
      }
    }
    for(const x of [-7,7])disk(x-28,171+rand()*11,8,'#ba4731');
  }
  disk(0,0,123,'#952f23');disk(0,0,113,gold,3);
  c.fillStyle=ivory;c.textAlign='center';c.font='italic 56px '+serif;
  c.fillText('Noël',0,16);
  for(const sign of [-1,1]){
    for(let i=0;i<8;i++){
      c.save();c.translate(0,sign*67);c.rotate(i*tau/8);
      c.fillRect(-2,0,4,i%2?14:28);c.restore();
    }
  }
  for(let j=0;j<1700;j++){
    const a=rand()*tau,r=256*(1-rand()**3);
    c.save();c.translate(r*Math.sin(a),r*Math.cos(a));c.rotate(-a+rand()*.4);
    c.fillStyle=rand()>.5?'#ffffdb85':'#27170888';
    c.fillRect(0,0,1+rand()**5*21,.5+rand()**4*3);c.restore();
  }
  return texture(c.canvas);
}

export function contact(parent,width,depth){
  const c=paper(128,128);
  const g=c.createRadialGradient(64,64,0,64,64,64);
  for(const [p,a] of [[0,.98],[.39,.87],[.58,.49],[.8,.09],[1,0]])
    g.addColorStop(p,'rgba(28,9,3,'+a+')');
  c.fillStyle=g;c.fillRect(0,0,128,128);
  const o=plane(parent,width,depth,flat({map:texture(c.canvas),transparent:true,depthWrite:false}));
  o.rotation.x=-Math.PI/2;
  return o;
}

export function candyTin(parent){
  const tin=new T.Group(),joint=new T.Group();
  parent.add(tin);tin.add(joint);
  tin.position.set(tinX,0,tinZ);tin.rotation.y=-.18;
  joint.position.set(0,.041,-.055);
  const rim=new T.MeshStandardMaterial({color:0xe7af68,metalness:.66,roughness:.32});
  const strip=paper(512,64),rand=random(208);
  strip.fillStyle='#345956';strip.fillRect(0,0,512,64);
  for(let i=0;i<32;i++){
    const x=i*16;
    strip.fillStyle='#c09858';strip.fillRect(x,30,2,3);
    strip.strokeStyle='#bd904a';strip.lineWidth=1.5;strip.beginPath();
    strip.moveTo(x,17);strip.quadraticCurveTo(x+8,29,x+16,17);
    strip.moveTo(x,46);strip.quadraticCurveTo(x+8,34,x+16,46);strip.stroke();
  }
  for(let i=0;i<1100;i++){
    strip.fillStyle=i%2?'#fdf2dc43':'#1c161355';
    strip.fillRect(rand()*512,rand()*64,rand()**5*14+1,.7);
  }
  const paint=new T.MeshStandardMaterial({map:texture(strip.canvas),metalness:.24,roughness:.42,side:T.DoubleSide});
  const dark=new T.MeshStandardMaterial({color:0x463327,roughness:.57});
  const lip=new T.TorusGeometry(.054,.0013,6,56);
  const ring=(p,y,z=0)=>mesh(p,lip,rim,0,y,z).rotation.x=Math.PI/2;
  mesh(tin,new T.CylinderGeometry(.054,.053,.041,56,1,true),paint,0,.0205);
  mesh(tin,new T.CylinderGeometry(.053,.053,.002,56),dark,0,.001);
  for(const y of [.0015,.006,.033,.04])ring(tin,y);
  mesh(joint,new T.CylinderGeometry(.055,.055,.006,56),paint,0,.002,.055);
  ring(joint,.005,.055);ring(joint,-.001,.055);
  const print=enamel();
  mesh(joint,new T.CircleGeometry(.0534,64),new T.MeshStandardMaterial({
    map:print,metalness:.17,roughness:.44,bumpMap:print,bumpScale:.00012,roughnessMap:print
  }),0,.0052,.055).rotation.x=-Math.PI/2;
  mesh(tin,new T.CylinderGeometry(.003,.003,.039,12),rim,0,.041,-.055).rotation.z=Math.PI/2;
  const sh=contact(parent,.19,.172);sh.position.set(tinX-.011,.00015,tinZ+.004);
  return {tin,pose(open,shake){
    joint.rotation.x=-1.81*open;
    tin.rotation.z=shake*.075;
    tin.position.y=.054*Math.abs(Math.sin(tin.rotation.z));
  }};
}
