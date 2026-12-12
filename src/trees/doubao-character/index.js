import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { dress } from './surfaces.js'

const {clamp,damp}=T.MathUtils
const loops=new Set(['idle','walk','warm_hands','read_sit','sit_sofa'])
function spring(){
  let x=0,v=0
  return (goal,dt)=>{
    const steps=Math.ceil(dt*120)
    for(let i=0;i<steps;i++){
      v+=((goal-x)*156-v*16)*dt/steps
      x+=v*dt/steps
    }
    return clamp(x,-.34,.34)
  }
}

export async function createDoubao(ctx) {
  const {scene:object3d,animations}=await new GLTFLoader().loadAsync(ctx.asset('doubao-character/doubao.glb'))
  const outfit=await dress(object3d,ctx)
  const mixer=new T.AnimationMixer(object3d)
  const actions=new Map(animations.map(clip=>[clip.name,mixer.clipAction(clip)]))
  const bone=name=>object3d.getObjectByName(name)
  const head=bone('Head'),chest=bone('Chest')
  const chain=['End','End2','Tassels','TipL','TipR'].map(name=>({
    joint:bone(name),base:new T.Quaternion(),swing:spring(),lift:spring()
  }))
  const turn=new T.Quaternion(),headBase=new T.Quaternion(),local=new T.Vector3(),pose=new T.Euler()
  let active,focus=null,time=0,blinkAt=3.84,fidget=12
  let yaw=0,pitch=0,gazeX=0,gazeY=0,speed=0,disposed=false
  function play(name,{loop=loops.has(name),fade=.22}={}){
    const next=actions.get(name)
    if(!next||disposed)return false
    if(active!==next&&active){
      if(fade>0)active.fadeOut(fade)
      else active.stop()
    }
    next.reset().setLoop(loop?T.LoopRepeat:T.LoopOnce,loop?Infinity:1)
    next.clampWhenFinished=!loop
    next.setEffectiveTimeScale(1).setEffectiveWeight(1).play()
    if(active&&active!==next&&fade>0)next.fadeIn(fade)
    active=next
    speed=name==='walk'?.95:0
    return true
  }
  function setWalkSpeed(mps){
    if(mps>0){
      if(active!==actions.get('walk'))play('walk',{fade:.18})
      speed=mps
      active.setEffectiveTimeScale(clamp(mps/.95,.15,2))
    }else if(active===actions.get('walk'))play('idle',{fade:.18})
  }
  let finished=false
  function onEnd({action}){if(action===active)finished=true}
  mixer.addEventListener('finished',onEnd)
  play('idle')
  function update(dt){
    if(disposed)return
    dt=clamp(dt,0,.05);time+=dt
    const reduced=ctx.settings?.().reducedMotion
    const idle=active===actions.get('idle')
    if(idle&&time>fidget&&!reduced&&!focus){
      play('adjust_scarf')
      fidget=time+16+Math.random()*10
    }
    head.quaternion.copy(headBase)
    for(const c of chain)c.joint.quaternion.copy(c.base)
    mixer.update(dt)
    if(finished){finished=false;play('idle')}
    headBase.copy(head.quaternion)
    let x=0,y=0
    if(focus){
      local.copy(focus)
      chest.worldToLocal(local).sub(head.position)
      local.y-=.142
      x=clamp(Math.atan2(local.x,local.z),-.91,.91)
      y=clamp(Math.atan2(-local.y,Math.hypot(local.x,local.z)),-.46,.51)
    }else if(idle&&!reduced){
      const phase=time%11.6
      x=phase<2.5?0:phase<4.8?.36:phase<7.4?-.09:phase<9.5?-.47:0
      y=phase<2.5?0:phase<4.8?-.1:phase<7.4?.02:phase<9.5?.13:0
    }
    gazeX=damp(gazeX,x,28,dt);gazeY=damp(gazeY,y,28,dt)
    const last=yaw
    yaw=damp(yaw,x*.73,5,dt);pitch=damp(pitch,clamp(y*.69,-.22,.14),5,dt)
    head.quaternion.multiply(turn.setFromEuler(pose.set(pitch,yaw,0,'YXZ')))
    const blink=1-T.MathUtils.smoothstep(Math.abs(time-blinkAt),.012,.095)
    if(time>blinkAt+.1)blinkAt=time+3.4+Math.random()*2.45
    outfit.face(blink,clamp(gazeX-yaw,-.31,.31),clamp(gazeY-pitch,-.24,.24))
    const stride=Math.sin(active.time*Math.PI*2/.8)*Math.min(speed,1.55)*.128
    let sweep=stride
    let lift=Math.abs(sweep)*.66+Math.max(0,chest.rotation.x)*.48
    for(let i=0;i<chain.length;i++){
      const c=chain[i]
      c.base.copy(c.joint.quaternion)
      const hair=i>2
      const sway=c.swing(hair?((i===3?.23:.29)*stride-.048*(yaw-last)/Math.max(dt,.001)):sweep,dt)
      const rise=c.lift(hair?-.19*stride:-lift,dt)
      c.joint.rotateX(rise);c.joint.rotateZ(sway)
      if(!hair){sweep=sway*.77;lift=-rise*.53}
    }
  }
  return {object3d,play,setWalkSpeed,lookAt(pos){focus=pos},update,
    dispose(){
      if(disposed)return
      disposed=true
      mixer.removeEventListener('finished',onEnd)
      mixer.stopAllAction();mixer.uncacheRoot(object3d)
      object3d.removeFromParent();outfit.dispose()
    }}
}
