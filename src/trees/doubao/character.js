import * as T from 'three'
import {group,vec,PI} from './studio.js'

const clip={eat:'eat',drink:'drink',pickup:'pickup',knock:'startle',read:'read_sit',sit:'sit_sofa',warm:'warm_hands',scarf:'take_scarf'}
const smooth=T.MathUtils.smoothstep
export function character(scene,S,model){
  const root=group(scene),rig=model.object3d
  root.add(rig)
  const joint=n=>rig.getObjectByName(n)
  const scarf=['Scarf','Fringe'].map(joint)
  const palms=['R','L'].map(side=>group(joint('Wrist'+side),0,-.063,0))
  const floor=S.shadow(scene,0,.012,0,.87,.52)
  const seat=S.shadow(scene,-3.34,.505,0,.65,.66)
  seat.visible=false
  const feet=['R','L'].map(s=>[joint('Foot'+s)||joint('Ankle'+s),S.shadow(scene,0,0,0,.237,.339)])
  let active='',phase=0
  const palm=i=>root.worldToLocal(palms[i].getWorldPosition(vec()))
  // Three skips unchanged tracks. Undo our procedural offsets before the
  // mixer samples again, even if the next clip has no wrist or boot keys.
  const previous=new Map()
  function save(bone){
    if(!previous.has(bone))previous.set(bone,{base:new T.Quaternion(),dirty:false})
    const saved=previous.get(bone)
    saved.base.copy(bone.quaternion);saved.dirty=true
    return bone
  }
  function pose(dt,walking,q,won,target){
    for(const [bone,saved] of previous){
      if(saved.dirty){bone.quaternion.copy(saved.base);saved.dirty=false}
    }
    const a=q?.a,seated=(a==='read'||a==='sit')&&!walking
    const key=walking?'walk':seated&&q.t>q.duration-.48?'idle':clip[a]||'idle'
    if(key!==active){
      if(key==='walk')model.setWalkSpeed(1.04)
      else {
        if(active==='walk')model.setWalkSpeed(0)
        model.play(key,{fade:seated?.46:a==='scarf'?0:.18})
      }
      active=key
    }
    if(walking)model.setWalkSpeed(walking===true?1.04:walking)
    for(const mesh of scarf)mesh.visible=won||a==='scarf'&&!walking
    model.lookAt(walking||key==='idle'&&!won&&!target?root.localToWorld(vec(0,1.31,1.75)):key==='idle'?target:null)
    model.update(dt)
    if(q?.crouch){
      const k=smooth(q.t,0,.49)
      for(const s of ['R','L']){
        save(joint('Leg'+s)).rotateX(-1.04*k)
        save(joint('Knee'+s)).rotateX(2.08*k)
        save(joint('Boot'+s)).rotateX(-1.04*k)
      }
      save(joint('Chest')).rotateX(.54*k)
    }
    const {x,z}=root.position
    const rug=Math.abs(x+1.043)<2.335&&Math.abs(z-.263)<1.979
    floor.position.set(x,rug?.012:.002,z)
    floor.rotation.z=root.rotation.y
    seat.visible=seated
    seat.position.z=z
    rig.position.y=seated?0:rug?.009:0
    if(q?.crouch)rig.position.y-=.24*smooth(q.t,0,.49)
    for(const [foot,shadow] of feet){
      shadow.visible=!!foot&&!seated
      if(!shadow.visible)continue
      foot.localToWorld(shadow.position.set(0,0,.04))
      shadow.position.y=floor.position.y+.0005
      shadow.rotation.z=root.rotation.y
    }
    phase=walking?phase+dt*(walking===true?1.04:walking):0
    if(phase>.38){phase-=.38;return true}
    return false
  }
  // Aim the forearms after sampling the walk clip. The mixer restores the
  // underlying animation on the next frame, including its stride and breathing.
  const arms=['R','L'].map(side=>[joint('Arm'+side),joint('Elbow'+side),joint('Wrist'+side)])
  function carry(o,k){
    const [w,h,d]=o.rigid
    const large=Math.max(w,d)>.215||h>.28
    const scale=Math.min(1,.332/Math.max(w,h,d))
    const side=large?w*scale*.5+.046:.211
    for(let i=0;i<(large?2:1);i++){
      const [arm,elbow,wrist]=arms[i],s=i?1:-1
      const aim=(bone,axis,dir)=>{
        const q=bone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(root.quaternion)
        save(bone).quaternion.slerp(new T.Quaternion().setFromUnitVectors(axis.clone().normalize(),dir.normalize().applyQuaternion(q)),k)
      }
      aim(arm,elbow.position,vec(s*.08,-.18,.03))
      aim(elbow,wrist.position,vec(s*(side-.22)*.74,.043,.193))
      aim(wrist,vec(0,-1,0),vec(0,.02,.14))
    }
    const p=palm(0)
    if(large)p.lerp(palm(1),.5)
    else p.x+=w*scale/2+.045
    p.y+=.016
    p.z+=large?.024:.013
    return {position:root.localToWorld(p),scale}
  }
  function hold(q){
    const {clone,o,a}=q
    if(q.travel&&q.carry){
      const p=palm(0)
      p.x-=.069
      p.y-=.027
      q.carry.position.copy(root.localToWorld(p))
      q.carry.quaternion.copy(root.quaternion)
      return
    }
    if(!clone?.visible)return
    const p=palm(0)
    const k=smooth(q.t,.05,.53)*(1-smooth(q.t,q.duration-.56,q.duration-.06))
    let tilt=0,angle=0
    if(a==='read'){
      p.lerp(palm(1),.5)
      p.y+=.067;p.z+=.006
      tilt=-.55
    }else if(a==='drink'){
      const size=clone.scale.x
      const sip=smooth(q.t,.68,1.16)*(1-smooth(q.t,1.52,1.97))
      p.x+=o.rigid[0]*size*.5+.063-.0025*sip
      p.z+=.014-.048*sip
      p.y+=.015+.014*sip
      tilt=-.42*sip
      angle=PI
    }else if(a==='eat'){
      p.x+=q.first?.069:.079
      p.y+=.031
      p.z-=q.first?.0565:.052
      tilt=1.65
    }else{
      p.z+=.049+o.region[2]*clone.scale.x*.5
    }
    root.localToWorld(p)
    const src=q.source.clone()
    if(o.read)src.z+=.29*smooth(q.t,0,.23)
    if(a==='read')src.copy(p).add(vec(0,-.085,0))
    clone.position.copy(src).lerp(p,k)
    if(a!=='read')clone.position.y+=.105*Math.sin(PI*k)
    clone.quaternion.copy(q.sourceRotation).slerp(root.quaternion.clone().multiply(
      new T.Quaternion().setFromEuler(new T.Euler(tilt,angle,0))),k)
  }
  return {root,pose,carry,hold,dispose:()=>model.dispose()}
}

export function openBook(S,scene){
  const book=group(scene)
  for(const s of [-1,1]){
    const leaf=group(book)
    leaf.rotation.y=-s*.29
    S.box(leaf,0x534638,s*.056,0,.009,.112,.167,.009,.003)
    S.box(leaf,0xe6d8bb,s*.055,0,-.004,.108,.159,.018,.003)
    for(let i=0;i<12;i++)S.box(leaf,0x8e826a,s*.055,.05-i*.009,-.0135,i%4?.078:.052,.001,.001)
  }
  return S.batch(book)
}
