import * as T from 'three';
import { paper, random } from './ink.js';
import { texture } from './origami.js';
import { contact, mesh } from './tin.js';
import { unit, depth, clayColor, feet, hands, eyes, solid, socket } from './voxels.js';
import { wardrobe, glass } from './wardrobe.js';

function grain(){
  const c=paper(384,384),rand=random(120);
  c.fillStyle='#f9f7f3';c.fillRect(0,0,384,384);
  // Thin, overlapping washes of slip below the speckled glaze.
  for(let j=0;j<65;j++){
    const x=384*rand(),y=384*rand(),r=16+rand()*60;
    const wash=c.createRadialGradient(x,y,0,x,y,r);
    wash.addColorStop(0,rand()>.5?'#a0523515':'#fffde97d');
    wash.addColorStop(1,'#efc8a400');
    c.fillStyle=wash;c.fillRect(x-r,y-r,2*r,2*r);
  }
  for(let j=0;j<56000;j++){
    c.fillStyle=rand()>.53?'#79462d21':'#fffaff87';
    c.fillRect(384*rand(),384*rand(),1,rand()*2);
  }
  for(let j=0;j<440;j++){
    c.fillStyle='#7146254d';c.fillRect(384*rand(),384*rand(),rand()*2.1,1.45);
  }
  const map=texture(c.canvas);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  return map;
}

function origami(parent){
  const slip=new T.Group();parent.add(slip);
  const sheets=[];
  for(let j=0;j<5;j++){
    const g=new T.PlaneGeometry(2.33,5.1);
    g.translate(1.165,0,0);
    const m=new T.MeshStandardMaterial({color:[0xc59b64,0xffefd1,0xfedfa5,0xfff1db,0xe4bb82][j],
      roughness:.89,side:T.DoubleSide});
    const hinge=new T.Group();(sheets[j-1]||slip).add(hinge);
    hinge.position.x=j?2.33:0;
    mesh(hinge,g,m);sheets.push(hinge);
  }
  return (t,k)=>{
    slip.visible=k>=0;
    if(!slip.visible)return;
    slip.position.set(-5.67+k*.9,3.67+.44*Math.sin(t*4),7.4);
    slip.rotation.set(-.55-.18*Math.sin(t*4),0,-.1+.11*k);
    sheets.forEach((h,j)=>h.rotation.y=(j%2?1:-1)*(.29+k*(j?.68:.27)));
  };
}

// Keep the upper plane on the rotating belly and the sole level on the desk.
// Only the short shank shears, so the leading edge never digs into the wood.
function leg(parent,x,material){
  const foot=mesh(parent,solid(1,2,depth,.086),material,x);
  const pad=contact(parent,2.42,9.1);
  const anchor=new T.Vector3(),q=new T.Vector3();
  let source,normals,lastDy,lastDz,lastHeight,lastTilt,lastRoll;
  function change(sharp){
    if(source){
      foot.geometry.dispose();
      foot.geometry=solid(1,2,depth,sharp?0:.086);
    }
    source=foot.geometry.attributes.position.array.slice();
    normals=foot.geometry.attributes.normal.array.slice();
    lastHeight=null;
    foot.frustumCulled=false;
  }
  change(false);
  return {change,step(body,dy,dz,lift){
    const {position:p,normal:n}=foot.geometry.attributes;
    pad.visible=lift<.4;pad.material.opacity=.9*Math.exp(-dy*2.1);
    pad.position.y=.039-lift;
    const {x:tilt,z:roll}=body.rotation;
    if(dy===lastDy&&dz===lastDz&&lastHeight===body.position.y&&lastTilt===tilt&&lastRoll===roll)return;
    lastDy=dy;lastDz=dz;lastHeight=body.position.y;lastTilt=tilt;lastRoll=roll;
    anchor.set(x,-4,0).applyQuaternion(body.quaternion).add(body.position);
    foot.position.set(anchor.x,0,anchor.z);
    for(let i=0;i<p.count;i++){
      const a=source[3*i],b=source[3*i+1],c=source[3*i+2],k=(b+1)*.5;
      q.set(a,0,c).applyQuaternion(body.quaternion);
      p.setXYZ(i,a+k*(q.x-a),dy+k*(anchor.y+q.y-dy),c+dz+k*(q.z-c-dz));
      // Inverse transpose of the stride shear, including the shank compression.
      const nx=normals[3*i],ny=normals[3*i+1],nz=normals[3*i+2];
      q.set(nx,(2*ny+dz*nz)/Math.max(.42,anchor.y-dy),nz).normalize();
      n.setXYZ(i,q.x,q.y,q.z);
    }
    p.needsUpdate=n.needsUpdate=true;
    pad.position.x=anchor.x;pad.position.z=anchor.z+dz;
  }};
}

export function miniature(){
  const group=new T.Group(),turn=new T.Group(),body=new T.Group();
  group.add(turn);turn.scale.setScalar(unit);turn.add(body);
  const map=grain(),crystal=glass();
  const clay=new T.MeshPhysicalMaterial({map,bumpMap:map,roughnessMap:map,vertexColors:true,
    clearcoat:.27,clearcoatRoughness:.36,roughness:.59});
  const liner=new T.MeshStandardMaterial({color:0x9f4931,vertexColors:true,roughness:.95});
  const torso=mesh(body,solid(12,8,depth,.105,true),clay);
  const arms=hands.map(({x,width})=>mesh(body,solid(width,2,depth,.09),clay,x,-1));
  const legs=feet.map(x=>leg(turn,x,clay));
  const lids=[];
  for(const x of eyes){
    mesh(body,socket(),liner,x,1);
    for(const side of [-1,1]){
      const lid=mesh(body,solid(1,1,.088,.018),clay,x,1,depth/2-.042);
      lids.push({side,lid});
    }
  }
  const outfits=wardrobe(body,map),fold=origami(turn);
  const shade=contact(group,.081,.05),cast=contact(group,.097,.062);
  // The launch point stays fixed to the raised pose as the palm lowers after release.
  const support=new T.Object3D();body.add(support);
  const raised={y:3.79,z:2.11};
  support.position.set(hands[0].x-.48,raised.y+1,raised.z+1.26);
  let style=-1;
  function wear(id){
    if(style===id)return;
    const pixel=id===6;
    if((style===6)!==pixel){
      torso.geometry.dispose();
      torso.geometry=solid(12,8,depth,pixel?0:.105,true);
      arms.forEach((o,j)=>{
        o.geometry.dispose();o.geometry=solid(hands[j].width,2,depth,pixel?0:.09);
      });
      legs.forEach(l=>l.change(pixel));
    }
    style=id;
    outfits.wear(id);
    torso.material=id===5?crystal:clay;
    clay.color.set(id===3?0xfffaf0:id===4?0xb5622b:id===5?0x90c7d6:clayColor);
    clay.roughness=id===4?.94:id===3?.85:.59;
    clay.clearcoat=id===4||id===3?.026:.27;
    clay.bumpScale=id===4?.13:pixel?0:.018;
    clay.emissive.setHex(pixel?0x8b371c:0);
  }
  function pose({t=0,angle=0,stride=0,phase=0,lift=0,tilt=0,roll=0,sit=0,held=false,
    folding=-1,ortho=false,blink=0,breath=0,sleep=0,carry=0}={}){
    const beat=Math.sin(phase)*stride;
    turn.rotation.y=angle;turn.position.y=lift;
    body.rotation.set(tilt,0,roll);
    body.position.y=6+.32*beat*beat+.16*breath-.75*sit;
    for(const [j,foot] of legs.entries()){
      const cycle=phase+([0,3].includes(j)?0:Math.PI);
      const wave=held?Math.sin(t*21+j*1.8):Math.sin(cycle)*stride;
      const dy=held?.42+.48*wave:1.21*Math.max(0,wave)**1.45;
      // Run the stance almost linearly against travel, soften the two reversals.
      const travel=Math.asin(.987*Math.cos(cycle))/1.409;
      foot.step(body,dy,held?1.38*wave:-1.95*travel*stride,lift/unit);
    }
    for(const [j,o] of arms.entries()){
      const raise=j===0?carry:0;
      const swing=hands[j].side*beat*(1-raise)*(style===3?.42:1);
      o.position.y=-1+.44*swing+(raised.y+1)*raise;
      o.position.z=.91*swing+raised.z*raise+(folding>=0?2.76:0);
      o.rotation.x=.13*swing;
    }
    const shut=Math.min(1,Math.max(blink,sleep*.86));
    for(const {side,lid} of lids){
      lid.visible=shut>.001;
      lid.scale.y=Math.max(.001,shut);lid.position.y=1+side*(1-shut*.5);
    }
    fold(t,folding);
    if(style===5)outfits.snow(t);
    shade.position.y=.00013;shade.material.opacity=.83*Math.exp(-lift*75);
    // Cast away from the desk lamp. The tight occlusion follows the feet.
    const x=group.position.x-.152,z=group.position.z-.018;
    cast.position.set(ortho?-.002:x*.043,.00009,ortho?.005:z*.043);
    cast.material.opacity=(ortho?.24:.54)*Math.exp(-lift*17);
    shade.rotation.z=angle;
    cast.scale.setScalar(ortho?.59:1+lift*3);
    shade.scale.setScalar(ortho?.73:1);
  }
  return {group,wear,pose,support,dispose(){
    if(style===5)clay.dispose();else crystal.dispose();
    outfits.dispose();
  }};
}
