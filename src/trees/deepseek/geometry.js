import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const V = (x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const TAU = Math.PI*2, {sin,cos,pow,sqrt,abs}=Math
export const clamp = x=>Math.min(1, Math.max(x,0))
export function smooth(a,b,x){ x=clamp((x-a)/(b-a)); return x*x*(3-2*x) }
export function random(seed) {
  return ()=> (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
}
export function group(parent,x=0,y=0,z=0) {
  const g=new T.Group()
  parent.add(g); g.position.set(x,y,z)
  return g
}
export function mesh(p,geo,mat){
  const o=new T.Mesh(geo,mat);p.add(o);return o
}
export function ball(x,y,z,a,b=a,c=a,n=16) {
  return new T.SphereGeometry(1,n,Math.max(5,n*0.65|0)).scale(a,b,c).translate(x,y,z)
}
export function rod(a,b,r,s=r,n=12){
  const d=b.clone().sub(a)
  return new T.CylinderGeometry(s,r,d.length(),n)
    .applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1),d.normalize()))
    .translate(...a.clone().lerp(b,.5).toArray())
}
export function tube(path,r,n=12,m=6){
  return new T.TubeGeometry(new T.CatmullRomCurve3(path),n,r,m)
}
export function grid(w,h,fn) {
  const g=new T.PlaneGeometry(1,1,w,h),p=g.attributes.position
  for(let j=0,i=0;j<=h;j++)for(let k=0;k<=w;k++,i++){
    const v=fn(k/w,j/h)
    p.setXYZ(i,v.x,v.y,v.z)
  }
  g.computeVertexNormals()
  return g
}
export function join(geos){
  return mergeGeometries(geos.map(g=>g.index?g.toNonIndexed():g))
}
export function batch(parent,geo,mat,items){
  const o=new T.InstancedMesh(geo,mat,items.length),dummy=new T.Object3D()
  for(let i=0;i<items.length;i++){
    const [v,scale,rot]=items[i]
    dummy.position.copy(v)
    if(typeof scale==='number')dummy.scale.setScalar(scale)
    else dummy.scale.copy(scale)
    dummy.rotation.set(...(rot||[0,0,0]))
    dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)
  }
  parent.add(o)
  return o
}
