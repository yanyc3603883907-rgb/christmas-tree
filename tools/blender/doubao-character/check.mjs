import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as T from 'three'
const bytes=readFileSync('public/assets/doubao-character/doubao.glb')
const {scene,animations}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
const mixer=new T.AnimationMixer(scene)
const vec=new T.Vector3()
function mm(p){return p.toArray().map(n=>Math.round(n*1000))}
for(const clip of animations){
  const action=mixer.clipAction(clip).play()
  action.time=clip.duration*.45
  mixer.update(0)
  const pos=(key,...xyz)=>mm(scene.getObjectByName(key).localToWorld(vec.set(...xyz)))
  const l=clip.name==='adjust_scarf'
  console.log(clip.name, 'mouth',pos('Head',0,.044,.171),'palm',pos(l?'WristL':'WristR',0,-.063,.012),'boot',pos('BootL',0,-.078,0),'tail',pos('Tassels',0,-.07,0))
  action.stop()
}
