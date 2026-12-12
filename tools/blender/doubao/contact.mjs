import * as T from 'three'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {character} from '../../../src/trees/doubao/character.js'
const {scene:rig,animations}=await new GLTFLoader().parseAsync(new Uint8Array(readFileSync('public/assets/doubao-character/doubao.glb')).buffer,'')
const scene=new T.Scene(),mixer=new T.AnimationMixer(rig),v=new T.Vector3()
const actor=character(scene,{shadow:()=>new T.Group()},{object3d:rig})
for(const [a,name,w,h,scale] of [['drink','drink',.192,.207,.119/.192],['eat','eat',.216,.037,.094/.216],['read','read_sit',.22,.167,1]]){
  const clip=animations.find(c=>c.name===name)
  const clone=new T.Group()
  scene.add(clone)
  let min=[Infinity,Infinity,Infinity]
  for(let frame=33;frame<=122;frame++){
    const t=frame/60
    if(a==='eat'&&t>1.508)continue
    mixer.stopAllAction()
    mixer.clipAction(clip).play()
    mixer.update(t)
    clone.scale.setScalar(a==='eat'?scale*(t>1.0816?.61:.9):scale)
    scene.updateMatrixWorld(true)
    const q={a,first:t>1.0816,clone,o:{rigid:[w,h,w]},source:new T.Vector3(),sourceRotation:new T.Quaternion(),t,duration:2.6}
    actor.hold(q)
    const inv=clone.matrixWorld.clone()
    clone.updateMatrixWorld()
    inv.copy(clone.matrixWorld).invert()
    const gaps={palm:1,lips:1,face:1}
    for(const part of ['Skin','Lips']){
      const mesh=rig.getObjectByName(part)
      mesh.skeleton.update()
      for(let i=0;i<mesh.geometry.attributes.position.count;i++){
        mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld)
        const id=part==='Lips'?'lips':v.y>(a==='read'?.78:1.19)&&v.z<.19?'face':'palm'
        v.applyMatrix4(inv)
        const radius=a==='drink'?w*.5*(.93+.14*v.y/h):w*.5
        const d=a==='read'?Math.max(Math.abs(v.x)-.109,Math.abs(v.y)-.083,Math.abs(v.z-Math.abs(v.x)*.29)-.014):Math.max(Math.hypot(v.x,v.z)-radius,Math.abs(v.y)-h*.5)
        gaps[id]=Math.min(gaps[id],d*clone.scale.x)
      }
    }
    min=min.map((n,i)=>Math.min(n,Object.values(gaps)[i]))
  }
  console.log(name,'minimum mm (palm, lips, face)',min.map(n=>(n*1000).toFixed(2)))
}
