import * as T from 'three';

export const V = (x=0,y=0,z=0) => new T.Vector3(x,y,z);
export const TAU = 2*Math.PI;
export const clamp = T.MathUtils.clamp;
export function random(seed) {
  return () => ((seed = Math.imul(1664525,seed)+1013904223 >>> 0) / 4294967296);
}
export function child(parent, name, x=0, y=0, z=0) {
  const group = new T.Group();
  group.name = name;
  group.position.set(x,y,z);
  parent.add(group);
  return group;
}

// One instance batch per primitive/material and moving parent. Keep fine steelwork
// separate so that long lenses retain the large braces without subpixel clutter.
export function kit(materials, low) {
  const unit = {
    box:new T.BoxGeometry(),
    rod:new T.CylinderGeometry(1,1,1,low?5:8,1,true),
    drum:new T.CylinderGeometry(1,1,1,low?16:36),
    cap:new T.SphereGeometry(1,low?12:28,low?6:12),
    scrub:new T.IcosahedronGeometry(1,0),
    cone:new T.CylinderGeometry(.1,1,1,6),
  };
  const farDetails = [];
  const lamps = [];
  const transform = new T.Object3D();
  const up=V(0,1,0), dir=V();
  const rnd = random(142);
  function batch(parent, range=0) {
    const sets = new Map();
    function part(shape,c,x,y,z,w,h,d,rotation,mat='steel') {
      const key=shape+mat;
      if(!sets.has(key)) sets.set(key,{shape,mat,items:[]});
      transform.position.set(x,y,z);
      transform.scale.set(w,h,d);
      if(rotation?.isQuaternion) transform.quaternion.copy(rotation);
      else if(Array.isArray(rotation)) transform.rotation.set(...rotation);
      else transform.rotation.set(0,rotation||0,0);
      transform.updateMatrix();
      sets.get(key).items.push([transform.matrix.clone(),new T.Color(c).multiplyScalar(.91+rnd()*.16)]);
    }
    function box(...args){ part('box',...args); }
    function drum(c,x,y,z,r,h,mat,rot){part('drum',c,x,y,z,r,h,r,rot,mat);}
    function rod(c,a,b,r=.1,shape='rod',mat){
      dir.subVectors(b,a);
      const len=dir.length();
      if(len<.0001) return;
      const rot=new T.Quaternion().setFromUnitVectors(up,dir.normalize());
      part(shape,c,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,r,len,r,rot,mat);
    }
    function pipe(c,r,...points){
      for(let i=1;i<points.length;i++) rod(c,V(...points[i-1]),V(...points[i]),r);
    }
    function rail(a,b,h=1.05,c=0xb9a377) {
      const n=Math.ceil(a.distanceTo(b)/2.25);
      for(let i=0;i<=n;i++){
        const p=a.clone().lerp(b,i/n);
        box(c,p.x,p.y+h/2,p.z,.062,h,.062);
      }
      for(const y of [.51*h,h]) rod(c,a.clone().addScaledVector(up,y),b.clone().addScaledVector(up,y),.034);
    }
    function finish(){
      for(const {shape,mat,items} of sets.values()){
        const mesh=new T.InstancedMesh(unit[shape],materials[mat],items.length);
        mesh.name=parent.name+' / '+shape+' '+mat;
        items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m); mesh.setColorAt(i,c);});
        mesh.castShadow=!range && mat!=='lamp';
        mesh.receiveShadow=mat!=='lamp';
        parent.add(mesh);
        if(range) farDetails.push({mesh,range});
      }
      sets.clear();
    }
    return {box,rod,pipe,drum,part,rail,finish};
  }
  function lamp(x,y,z,size=1,kind=0) { lamps.push({x,y,z,size,kind}); }
  function lod(camera,reflection=false){
    for(const {mesh,range} of farDetails){
      if(reflection){mesh.visible=false;continue;}
      let p=mesh.parent;
      dir.set(0,0,0);
      while(p){dir.add(p.position);p=p.parent;}
      mesh.visible=dir.distanceTo(camera.position)<range;
    }
  }
  return {batch, lamp, lamps, low, lod, materials, dispose(){Object.values(unit).forEach(g=>g.dispose());}};
}
