import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {ease} from './time.js'

// Keep original meshes for picking, decals and isolated parts. Combine
// courses in stage coordinates. Carry their seam and alloy tint as vertex
// data instead of a separate uniform and draw call per course.
export function assemblyBatches(v){
  const groups=new Map(), batches=[]
  for(const o of Object.values(v.parts)){
    if(!['barrel','engine'].includes(o.userData.kind))continue
    const id=o.parent.name+'-'+(o.userData.kind==='engine'?o.geometry.uuid:'shell')
    if(!groups.has(id))groups.set(id,[])
    groups.get(id).push(o)
  }
  for(const parts of groups.values()){
    if(parts.length<2)continue
    const first=parts[0]
    let batch
    if(first.userData.kind==='engine'){
      batch=new T.InstancedMesh(first.geometry,first.material,parts.length)
      parts.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix)})
    }else{
      const geo=parts.map(o=>{
        o.updateMatrix()
        const item=o.geometry.clone().applyMatrix4(o.matrix)
        const course=new T.BufferAttribute(new Float32Array(4*item.attributes.position.count),4)
        for(let i=0;i<course.count;i++)course.setXYZW(i,...o.userData.albedo,o.userData.seam/360)
        item.setAttribute('course',course)
        return item
      })
      const mat=first.material.clone()
      mat.defines={...first.material.defines}
      mat.customProgramCacheKey=()=> 'flight26-courses'
      mat.onBeforeCompile=(shader,renderer)=>{
        first.material.onBeforeCompile(shader,renderer)
        shader.vertexShader='attribute vec4 course; varying vec4 plate;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplate=course;')
        shader.fragmentShader='varying vec4 plate;\n'+shader.fragmentShader
          .replace('uniform vec3 tint;','').replace('heat, azimuth, start','heat, start')
          .replace(/\bazimuth\b/g,'plate.w').replace(/\btint\b/g,'plate.rgb')
      }
      batch=new T.Mesh(mergeGeometries(geo),mat)
      geo.forEach(g=>g.dispose())
    }
    parts[0].parent.add(batch)
    batches.push({parts,batch})
  }
  return {
    set(enabled,preview=false){
      for(const {parts,batch} of batches){
        // The launch table masks the engine cluster on the fixed long lens.
        batch.visible=enabled&&!(preview&&batch.isInstancedMesh)
        for(const p of parts)p.layers.set(enabled?3:0)
      }
    },
    dispose(){
      for(const {batch} of batches){
        batch.removeFromParent()
        if(batch.isInstancedMesh)batch.dispose()
        else {batch.material.dispose();batch.geometry.dispose()}
      }
    }
  }
}

// The single-turn place() API is for local editing. Reveal the two continuous
// helices made by dress() using their real vertex/instance order instead.
export function ornaments(v){
  const decor=v.decorations
  let parts=[],stage=0
  function clear(){decor.clear();parts=[];stage=0}
  function init(){
    const existing=new Set()
    v.group.traverse(o=>existing.add(o))
    decor.dress()
    decor.setTwinkle(.27)
    v.group.traverse(o=>{
      if(existing.has(o)||!existing.has(o.parent))return
      const strand=o.children.some(m=>m.isPoints)
      const star=!strand&&o.parent===v.ship
      const step=strand?1:star?4:3
      if(star){
        o.rotation.y=-1.47
        o.children[0].material.emissiveIntensity=3.4
      }
      const members=o.children.map(m=>{
        const count=m.isInstancedMesh?m.count:m.geometry.attributes.position.count
        return {m,count,bulb:m.isPoints||m.material.isMeshBasicMaterial}
      })
      parts.push({o,step,members})
    })
  }
  function show(state,dt,seek){
    const {act,t,step,mark}=state
    if(['title','preview','arrival','megabay','rollout'].includes(act))return
    if(act==='decorate'&&!step){v.update(dt);return}
    if(!parts.length)init()
    if(state.bare){
      for(const {o} of parts)o.visible=false
      decor.setIllumination(0)
      v.update(dt)
      return
    }
    if(act==='decorate'||act==='countdown'||act==='liftoff'&&t<40){
      const k=act==='decorate'?step:4
      decor.setIllumination(k<2?0:k===2?ease(t-mark,.08,1.54):1)
      for(const {o,step:n,members} of parts){
        o.visible=k>=n
        if(n!==1)continue
        for(const {m,count,bulb} of members){
          const layer=bulb?2:1
          const f=k<layer?0:k>layer||act!=='decorate'?1:ease(t-mark,0,1.54)
          const start=o.parent===v.ship?.57:0
          const end=o.parent===v.ship?1:.57
          const progress=ease(f,start,end)
          if(m.isInstancedMesh)m.count=Math.floor(count*progress)
          else m.geometry.setDrawRange(0,Math.floor(count*progress))
          if(m.material.uniforms?.pixels)m.material.uniforms.pixels.value=state.pixels
        }
      }
    }
    const top=parts.find(p=>p.step===4)
    if(top&&act==='orbit')top.o.rotation.y=Math.PI+state.yaw
    const flights=['liftoff','staging','catch','orbit','reentry','end']
    const i=flights.indexOf(act)
    for(const [j,key,start,at] of [[1,'maxq',0,40],[2,'staging',1,10],[3,'reentry',4,12]]){
      if(stage>=j||i<start||i===start&&t<at)continue
      decor.detach(key)
      stage=j
      if(seek){
        const elapsed=i>start?7:Math.min(7,t-at)
        for(let a=0;a<elapsed;a+=.05)decor.update(Math.min(.05,elapsed-a))
      }
    }
    v.update(dt)
  }
  return {clear,show}
}
