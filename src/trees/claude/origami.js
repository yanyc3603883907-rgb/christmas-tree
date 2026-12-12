import * as T from 'three';
import { paper, spark, smooth, random } from './ink.js';

export function texture(canvas) {
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export function flat(opts) {
  return new T.MeshBasicMaterial({toneMapped:false, side:T.DoubleSide, ...opts});
}
export function plane(parent,w,h,material) {
  const o = new T.Mesh(new T.PlaneGeometry(w,h),material);
  parent.add(o);
  return o;
}
export function falloff(sharp=false) {
  const c=paper(128,128),g=c.createRadialGradient(64,64,0,64,64,64);
  for(const [x,a] of (sharp?[[0,1],[.49,.98],[.74,.39],[1,0]]:[[0,1],[.1,.76],[.22,.36],[.36,.13],[.5,.048],[.68,.012],[.88,0],[1,0]]))g.addColorStop(x,'rgba(255,255,255,'+a+')');
  c.fillStyle=g;c.fillRect(0,0,128,128);
  return texture(c.canvas);
}
export function halo(parent,map,color,r,position) {
  const o=new T.Sprite(new T.SpriteMaterial({ map,color,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false }));
  o.scale.set(r,r,1);o.position.copy(position);parent.add(o);
  return o;
}
const V = (x,y,z=0)=>new T.Vector3(x,y,z);

// Triangle fans with a separate crease colour per facet. No smoothing across folds.
function facets(parent) {
  const pos=[],colors=[];
  return {
    face(a,b,c,v) {
      for(const p of [a,b,c]){pos.push(...p);colors.push(v,v,v);}
    },
    build() {
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      const o=new T.Mesh(geo,flat({vertexColors:true}));
      parent.add(o);return o;
    }
  };
}

function crane(parent,glow) {
  const body=new T.Group();
  parent.add(body);
  const shell=facets(body);
  const a=[-.33,-.08,0], b=[.31,-.06,0], keel=[.04,-.18,0],peak=[0,.21,0];
  for(const sign of [-1,1]){
    const mid=[0,-.035,.145*sign], neck=[-.57,.48,0],nape=[-.41,.42,0],tail=[.69,.39,0];
    shell.face(a,mid,keel,.62); shell.face(b,mid,keel,.45);
    shell.face(a,mid,peak,.95); shell.face(b,mid,peak,.71);
    shell.face(a,neck,[-.198,.005,.04*sign],.87);
    shell.face([-.198,.005,.04*sign],neck,nape,.65);
    shell.face(neck,nape,[-.68,.287,.008*sign],.95);
    shell.face(b,tail,[.115,.032,.047*sign],.79);
    shell.face([.23,.012,.02*sign],tail,[.115,.032,.047*sign],.98);
  }
  const parts=[shell.build()];
  const wings=[];
  for(const s of [-1,1]){
    const wing=facets(body), root=[-.26,0,0],end=[.29,.016,0],tip=[.24,0,s*.91];
    const ridge=[-.043,.074,s*.32];
    wing.face(root,end,ridge,s>0?.66:.85);wing.face(root,ridge,tip,s>0?.87:.72);
    wing.face(end,ridge,tip,s>0?.55:.99);
    const o=wing.build();o.position.set(0,-.047,s*.05);
    parts.push(o);wings.push(o);
  }
  const light=halo(body,glow,0xff923e,2.65,V(0,.024,0));
  const heart=halo(body,glow,0xffdc8a,.84,V(0,.045,0));
  light.material.depthTest=heart.material.depthTest=false;
  return {body,pose(flap,power) {
    wings[0].rotation.x=flap;wings[1].rotation.x=-flap;
    for(const [j,o] of parts.entries()){
      const tilt=j?1-.21*flap-.13*(j-1):1;
      o.material.color.setRGB(.85+.15*power,.74-.23*power,.56-.39*power).multiplyScalar(tilt);
    }
    light.material.opacity=power*.29;heart.material.opacity=power*.88;
  }};
}

export function paperTree(parent,glow) {
  const tree=new T.Group();parent.add(tree);
  tree.position.set(-.355,.025,-.079);
  const rand=random(608), trunk=facets(tree);
  const branches=[];
  function pleat(A,B,w,d) {
    const l=V().subVectors(B,A);
    const right=V(l.y,-l.x,0).normalize();
    const front=V().crossVectors(right,l).normalize();
    const corner=(p,k,side)=>p.clone().addScaledVector(right,k*Math.cos(side)).addScaledVector(front,k*Math.sin(side)).toArray();
    const n=6;
    for(let j=0;j<n;j++) {
      const a=j*Math.PI*2/n,b=(j+1)*Math.PI*2/n;
      const p=corner(A,w,a),q=corner(A,w,b),r=corner(B,d,a),s=corner(B,d,b);
      const shade=(.6+Math.cos(a+.31)*.29)*(.81+rand()*.19);
      trunk.face(p,q,s,shade);trunk.face(p,s,r,shade*(.68+.44*rand()));
    }
  }
  const spine=[V(0,0),V(.008,.079,.002),V(-.004,.152),V(.006,.233),V(.004,.29),V(.026,.352)];
  spine.slice(1).forEach((p,j)=>pleat(spine[j],p,.018-j*.0034,.0148-j*.0034));
  for(let j=0;j<8;j++){
    const a=Math.PI*j/4;
    pleat(V(.035*Math.cos(a),.002,.032*Math.sin(a)),V(.004,.056),.009,.001);
  }
  // Six load-bearing tips, with alternating valley folds and narrow offshoots.
  for(let n=0;n<3;n++) for(const s of [-1,1]){
    const root=spine[n+1],dx=(.154-.034*n)*s,y=.158+n*.074+(s<0?.012:0);
    const bend=V(dx*(.47+.09*rand()),y-.041-.02*rand(),-.01+rand()*.035);
    const end=V(dx,y,.02+rand()*.025);
    pleat(root,bend,.0115-.001*n,.007);
    pleat(bend,end,.007,.0023);
    const u=bend.clone().lerp(end,.49);
    pleat(u,V(u.x+(.011+.029*rand())*s,u.y+.021+rand()*.018,.003),.005,0);
    pleat(u,V(end.x+.016*s,end.y+.008,.008),.004,0);
    pleat(bend,V(dx*(.47+.28*rand()),y+.009,-.024),.006,0);
    const start=root.clone().lerp(bend,.37);
    const tip=V(dx*(.4+rand()*.26),y-.047,-.062);
    pleat(start,tip,.007,.001);
    if(n<2)pleat(tip.clone().lerp(start,.31),V(dx*.67,y-.009,-.058),.004,0);
    // The top-view camera sees the near folds in front of the far twigs.
    const cranePos=end.clone().add(V(s*(.015-.005*n),-.051+.006*n,.031));
    const thread=plane(tree,.0008,end.distanceTo(cranePos),flat({color:0xc99e6b,transparent:true,opacity:.82}));
    thread.position.copy(end).lerp(cranePos,.5);
    thread.quaternion.setFromUnitVectors(V(0,1),end.clone().sub(cranePos).normalize());
    const bird=crane(tree,glow);
    bird.body.position.copy(cranePos);bird.body.scale.setScalar(.069-.003*n);
    const reflection=cranePos.clone();
    reflection.x=-.145+cranePos.x*.39;
    reflection.z=-.081-.28*cranePos.x;
    const ghost=halo(tree,glow,0xfba85b,.126,reflection);
    ghost.scale.y=.176;
    const yaw=s===1?.39+branches.length*.061:2.54+branches.length*.06;
    branches.push({bird,thread,ghost,yaw,site:tree.localToWorld(cranePos.clone())});
  }
  const branchesMesh=trunk.build();
  // The paper catches cool skylight on its left folds and warm spill on its right.
  // Precompute lantern attenuation in tree space so resting frames need no lights.
  const {position,color}=branchesMesh.geometry.attributes;
  const bounce=Array.from({length:position.count},(_,j)=>{
    const p=V().fromBufferAttribute(position,j);
    const ao=.4+.6*smooth(p.y/.075);
    const key=.28+1.65*(p.x+.15);
    return {value:color.getX(j)*ao,key,
      light:branches.map(({bird})=>Math.exp(-p.distanceTo(bird.body.position)*24)),
      crown:Math.exp(-p.distanceTo(spine[5])*34)};
  });
  let previousLight='';
  function illuminate(n,lit,dusk,star){
    const key=[n,lit,dusk,star].join('/');
    if(previousLight===key)return;
    previousLight=key;
    bounce.forEach(({value,key,light,crown},j)=>{
      let warm=key*(1-dusk)*.53+crown*star*.85;
      for(let k=0;k<n;k++)warm+=light[k]*(k===n-1?lit:1)*1.6;
      const cool=.21-.14*key;
      color.setXYZ(j,value*(warm+cool*.6),value*(warm*.63+cool*.84),value*(warm*.35+cool*1.27));
    });
    color.needsUpdate=true;
  }
  const starInk=paper(256,256), starTexture=texture(starInk.canvas);
  const star=plane(tree,.066,.066,flat({map:starTexture,transparent:true,depthWrite:false}));
  star.position.set(.026,.35,.004);star.rotation.x=-.5;
  const sun=halo(tree,glow,0xff873d,.235,star.position.clone().add(V(0,0,-.012)));
  const foot=plane(tree,.126,.113,flat({color:0x060303,map:falloff(true),transparent:true,depthWrite:false,opacity:.91}));
  foot.rotation.x=-Math.PI/2;foot.position.y=.001;
  const spill=plane(tree,.41,.23,flat({map:glow,color:0xff9d4a,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  spill.rotation.x=-Math.PI/2;spill.position.set(.019,0,.015);
  let last=-1;
  const flying=crane(parent,glow);
  return {
    branches,flying,
    tick(t,n,lit,starProgress,dusk) {
      const k=Math.round(starProgress*100);
      if(k!==last){
        starInk.clearRect(0,0,256,256);
        spark(starInk,128,128,124,k/100);
        starTexture.needsUpdate=true;last=k;
      }
      star.visible=sun.visible=k>0;
      illuminate(n,lit,dusk,starProgress);
      spill.material.opacity=.009*Math.max(0,n-1+lit);
      sun.material.opacity=.41*starProgress;
      branches.forEach(({bird,thread,yaw,ghost},i)=>{
        const power=i===n-1?lit:1;
        bird.body.visible=thread.visible=ghost.visible=i<n;
        if(i>=n)return;
        const sway=Math.sin(t*1.42+i*7);
        bird.body.rotation.set(.11+.035*sway,yaw,.065*sway*(1+3*(1-power)));
        bird.pose(.33+.075*sway,power*(.96+.04*Math.cos(t*1.4+i)));
        ghost.material.opacity=power*(.034+dusk*.046);
      });
      flying.body.visible=false;
    }
  };
}
