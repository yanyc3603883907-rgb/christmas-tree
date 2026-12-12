import * as T from 'three'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const {scene,animations}=await new GLTFLoader().parseAsync(new Uint8Array(readFileSync('public/assets/doubao-character/doubao.glb')).buffer,'')
const mixer=new T.AnimationMixer(scene),v=new T.Vector3()
const mm=p=>p.toArray().map(x=>Math.round(x*1000)).join(',')
for(const clip of animations){
 if(!['drink','read_sit','sit_sofa','eat','pickup','idle'].includes(clip.name))continue
 mixer.stopAllAction()
 mixer.clipAction(clip).play()
 mixer.update(clip.duration*.46)
 scene.updateMatrixWorld(true)
 const w=scene.getObjectByName('WristR')
 console.log(clip.name,mm(w.localToWorld(v.set(0,-.063,0))))
 scene.traverse(o=>{
   if(!o.isSkinnedMesh)return
   o.skeleton.update()
   const b=new T.Box3()
   for(let i=0;i<o.geometry.attributes.position.count;i++){
     o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld)
     if(v.x<0&&(o.name==="Skin"?v.y<1.19&&v.z>.06:o.name==="Twill"?v.z<-.15:true))b.expandByPoint(v)
   }
   if(clip.name==='read_sit'||/skin|twill|lip|mouth|trouser/i.test(o.name))console.log(o.name,mm(b.min),mm(b.max))
 })
}
