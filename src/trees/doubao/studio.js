import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const {sin, cos, PI, sqrt} = Math
export const vec = (x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const clamp = T.MathUtils.clamp
export function random(seed) {
  return (min=0,max=1)=>min+(max-min)*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
export function place(parent,obj,x=0,y=0,z=0) {
  parent.add(obj)
  obj.position.set(x,y,z)
  return obj
}
export const group=(p,...pos)=>place(p,new T.Group(),...pos)
export function mapCanvas(w,h,paint) {
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  paint(c.getContext('2d'),w,h)
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  return tex
}
export function kit(){
  const cache=new Map(),geos=new Map(), all=new Set()
  const keep=o=>(all.add(o),o)
  function geo(key,fn){
    if(!geos.has(key))geos.set(key,keep(fn()))
    return geos.get(key)
  }
  function mat(color,roughness=.73,metalness=0){
    if(color.isMaterial)return color
    const key=[color,roughness,metalness].join(',')
    if(!cache.has(key)) cache.set(key,keep(new T.MeshStandardMaterial({color,roughness,metalness})))
    return cache.get(key)
  }
  const basic=(color,mul=1)=>keep(new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(mul)}))
  function mesh(p,g,m,x,y,z){
    return place(p,new T.Mesh(keep(g),keep(mat(m))),x,y,z)
  }
  function box(p,m,x,y,z,w,h,d,r=0){
    if(r)return mesh(p,geo([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,2,r)),m,x,y,z)
    const b=mesh(p,geo('box',()=>new T.BoxGeometry()),m,x,y,z)
    b.scale.set(w,h,d)
    return b
  }
  function ball(p,m,x,y,z,a,b=a,c=a){
    const o=mesh(p,geo(a<.045?'bead':'ball',()=>a<.045?new T.SphereGeometry(10/10,10,7):new T.SphereGeometry(1,24,16)),m,x,y,z)
    o.scale.set(a,b,c)
    return o
  }
  function cyl(p,m,x,y,z,r,h,top=r,n=24){
    const o=mesh(p,geo('c'+[n,top/r].join(),()=>new T.CylinderGeometry(top/r,1,1,n)),m,x,y,z)
    o.scale.set(r,h,r)
    return o
  }
  function tube(p,m,pts,r,n=12,sides=6){
    return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>vec(...a))),n,r,sides),m,0,0,0)
  }
  function plane(p,m,x,y,z,w,h,flat=false){
    const o=mesh(p,geo('plane',()=>new T.PlaneGeometry()),m,x,y,z)
    o.scale.set(w,h,1)
    if(flat)o.rotation.x=-PI/2
    return o
  }
  function decal(p,tex,x,y,z,w,h,flat=false,lit=true){
    const mat=lit?new T.MeshStandardMaterial({map:tex,roughness:.87}):new T.MeshBasicMaterial({map:tex})
    return plane(p,mat,x,y,z,w,h,flat)
  }
  // Bake transforms and vertex colours of a group of rigid decorations.
  function batch(root){
    root.updateWorldMatrix(true,true)
    const inv=root.matrixWorld.clone().invert(), buckets=new Map(), remove=[]
    root.traverse(o=>{
      const m=o.material
      if(!o.isMesh||!m.isMeshStandardMaterial||m.map||m.normalMap||m.isMeshPhysicalMaterial||m.transparent||m.vertexColors||m.emissive.getHex())return
      if(m.side===T.DoubleSide)return
      const key=m.metalness>.3?'metal':m.roughness<.4?'glaze':'matte'
      const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
      const a=new Float32Array(g.attributes.position.count*3)
      for(let i=0;i<a.length;i+=3)m.color.toArray(a,i)
      g.setAttribute('color',new T.BufferAttribute(a,3))
      if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
      if(!buckets.has(key))buckets.set(key,[])
      buckets.get(key).push(g)
      remove.push(o)
    })
    remove.forEach(o=>o.removeFromParent())
    for(const [key,arr] of buckets){
      const m=new T.MeshStandardMaterial({vertexColors:true,roughness:key==='matte'?.79:.31,metalness:key==='metal'?.67:0})
      mesh(root,mergeGeometries(arr),m,0,0,0)
      arr.forEach(g=>g.dispose())
    }
    return root
  }
  const glowMap=keep(mapCanvas(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    for(const [n,a] of [[0,1],[.08,.75],[.26,.29],[.57,.064],[1,0]])g.addColorStop(n,'rgba(255,255,255,'+a+')')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  }))
  function glow(p,x,y,z,size,color,intensity){
    const o=place(p,new T.Sprite(keep(new T.SpriteMaterial({map:glowMap,color,opacity:intensity,blending:T.AdditiveBlending,depthWrite:false}))),x,y,z)
    o.scale.setScalar(size)
    return o
  }
  const ao=keep(mapCanvas(96,96,c=>{
    const grad=c.createRadialGradient(48,48,0,48,48,48)
    for(const [v,a] of [[0,.92],[.32,.82],[.51,.36],[.72,.084],[1,0]])grad.addColorStop(v,'rgba(10,7,6,'+a+')')
    c.fillStyle=grad;c.fillRect(0,0,96,96)
  }))
  const shadowMat=keep(new T.MeshBasicMaterial({map:ao,color:0x504136,transparent:true,depthWrite:false,opacity:.86}))
  function contacts(scene,entries){
    const shadows=keep(new T.InstancedMesh(geo('ao',()=>new T.PlaneGeometry()),shadowMat,entries.length))
    scene.add(shadows);shadows.frustumCulled=false;shadows.renderOrder=-1
    const dummy=new T.Object3D()
    return ()=>{
      entries.forEach(([x,y,z,w,d,o],i)=>{
        const mesh=o?.shadow
        if(mesh)dummy.position.copy(mesh.position)
        else dummy.position.set(x,y,z)
        dummy.rotation.set(-PI/2,0,o?.node.rotation.y||0)
        dummy.scale.set(w,d,1)
        if(o?.finished||mesh?.visible===false||o?.node.visible===false)dummy.scale.setScalar(0)
        dummy.updateMatrix();shadows.setMatrixAt(i,dummy.matrix)
      })
      shadows.instanceMatrix.needsUpdate=true
    }
  }
  const shadow=(p,x,y,z,w,d)=>plane(p,shadowMat,x,y,z,w,d,true)
  function collect(scene){
    scene.traverse(o=>{
      if(o.geometry)keep(o.geometry)
      if(o.material)for(const m of [].concat(o.material))keep(m)
    })
    for(const o of all)if(o.isMaterial)for(const t of Object.values(o))if(t?.isTexture)keep(t)
  }
  return {geo,keep,mat,basic,mesh,box,ball,cyl,tube,plane,decal,batch,glow,contacts,shadow,glowMap,collect,
    dispose(){for(const o of all)o.dispose();all.clear()}}
}
