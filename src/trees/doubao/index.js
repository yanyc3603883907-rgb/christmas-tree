import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {kit,vec,sin,cos,PI,clamp} from './studio.js'
import {materials} from './materials.js'
import {room,outdoors,probe} from './room.js'
import {furnishing} from './furnishing.js'
import {pine} from './pine.js'
import {createDoubao} from '../doubao-character/index.js'
import {seatMark,treeMark} from './layout.js'
import {character,openBook} from './character.js'

import {dress} from './props.js'
import {physics} from './physics.js'
import {routePlanner,clipCamera,spawns} from './layout.js'
import {handling} from './carry.js'
import {controls} from './controls.js'
import {soundscape} from './sound.js'
import {interfaceLayer} from './ui.js'
import {lens} from './lens.js'
import {winterWindow} from './window.js'
import {evening} from './idle.js'

export default {id:'doubao',supportsPreview:true,async mount(ctx){
  if(ctx.params.get('lab')==='character')return (await import('../doubao-character/lab.js')).mount(ctx)
  const S=kit(),scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.028,32)
  const {renderer,profile,params}=ctx
  const load=new GLTFLoader(), asset=s=>ctx.asset('doubao/'+s)
  const [home,doll,map]=await Promise.all([
    load.loadAsync(asset('home.glb')),createDoubao(ctx),
    new T.TextureLoader().loadAsync(asset(profile.post?'hearth.jpg':'hearth-small.jpg'))
  ])
  ctx.progress(.44)
  map.flipY=false
  Object.assign(S,materials(S))
  const {fire,bounce}=room(scene,S,home.scene,map)
  const snow=outdoors(scene,S,profile)
  const furniture=furnishing(scene,S),tree=pine(scene,S,profile)
  probe(scene,S,renderer)
  const props=dress(scene,S,tree),{items}=props
  const actor=character(scene,S,doll),bookModel=openBook(S,scene)
  bookModel.removeFromParent()
  const post=lens(ctx,scene,camera),audio=soundscape(ctx.audio)
  const ui=interfaceLayer(ctx,act,audio.play),plan=routePlanner()
  const pos=actor.root.position,look=vec(),view=vec()
  const state={yaw:.11,pitch:.153,zoom:1,manual:false,locked:false}
  const progress={ate:false,read:false,spilled:false,scarf:false}
  let shot=null,path=[],pending=null,action=null,clock=0,paused=false,mode=params.get('cam')||'wide'
  let W=ctx.size.width,H=ctx.size.height,reset=true,disposed=false,stats={}
  const wrap=x=>Math.atan2(sin(x),cos(x))
  const center=o=>o.node.localToWorld(vec(...(o.offset||[0,0,0])))
  const point=o=>{const v=center(o).project(camera);return [(v.x+1)*W/2,(1-v.y)*H/2]}
  const face=p=>{actor.root.rotation.y=Math.atan2(p.x-pos.x,p.z-pos.z)}
  ctx.progress(.79)
  const phys=await physics(ctx,S,scene,items,actor,audio.play,o=>{
    progress.spilled=true
    if(!state.held&&!action&&center(o).distanceTo(pos)<1.7)act(o,'knock',true)
    ctx.haptic(19)
  })
  const quests=props.eve
  quests.init(ui,phys,audio.play)
  const hands=handling({items,state,actor,phys,walk,face,ui,ctx,quests})
  function release(){
    if(!action)return
    const {o,clone,rot,attached,at}=action
    o.turn?.(0)
    action.carry?.removeFromParent()
    if(clone)clone.removeFromParent()
    if(rot){o.node.quaternion.copy(rot);o.node.position.copy(action.original);o.body.setEnabled(true)}
    if(attached){
      o.node.visible=!o.finished
      if(o.shadow)o.shadow.visible=!o.finished
      if(!o.finished)o.body.setEnabled(true)
    }
    if(o.archived){o.extract(false);phys.returnVolume(o)}
    if(action.a==='scarf'&&!progress.scarf)tree.scarf.visible=true
    if(at){pos.copy(at);phys.move(pos)}
    if(action.travel)path=[]
    action=null;state.locked=false
    ui.close()
  }
  function teleport(where,z){
    shot=null;release();path=[];pending=null;ui.close()
    const [x,b]=typeof where==='number'?[where,z]:spawns[where]||spawns.sofa
    pos.copy(plan.nearest(vec(x,0,b)));phys.move(pos)
    actor.root.rotation.y=where==='tree'?-1.14:-.452
    state.yaw=where==='kitchen'?-1.351:where==='tree'?-.454:.118
    state.pitch=where==='kitchen'?.287:.109
    state.manual=false;state.zoom=1;reset=true
  }
  function act(o,a,auto=false){
    if(typeof o==='string')o=items[o]
    if(state.held||!o||o.finished||(a==='scarf'&&progress.scarf)||(!o.actions.includes(a)&&a!=='scarf'))return false
    if((state.locked&&a!=='scarf')||(o.empty&&['drink','knock'].includes(a)&&!auto))return false
    release();path=[];pending=null;ui.clear();quests.clear()
    face(center(o))
    if(a==='pickup'){hands.pickup(o);return true}
    const duration={heat:6.1,eat:2.6,read:4,drink:2.6,knock:1.53,warm:4.16,sit:5.54,inspect:7.6,open:1.21,switch:.65,scarf:4.24}[a]
    action={o,a,t:0,duration}
    if(a==='heat')quests.heat()
    if(a==='inspect'&&(o===items.under||o===items.sofa)&&!items.sky.node.visible&&!items.sky.finished){
      action.o=o=items.under;action.crouch=true
    }
    if(a==='read'||a==='sit'){
      path=plan(pos,vec(seatMark[0],0,seatMark[1]))
      action.travel=true
    }
    if(o.archived){o.extract(true);phys.borrowVolume(o)}
    ctx.haptic(7)
    if(['read','eat','drink'].includes(a)){
      const clone=a==='read'?bookModel:o.node.clone()
      clone.position.set(0,0,0);clone.rotation.set(0,0,0)
      scene.add(clone)
      clone.scale.setScalar(a==='read'?1:a==='eat'?.0846/o.region[0]:a==='drink'?Math.min(.84,.119/o.region[0],.146/o.region[1]):Math.min(1,.227/Math.max(...o.region)))
      clone.visible=!action.travel
      if(a==='read'){
        const carry=action.carry=o.node.clone()
        carry.scale.setScalar(Math.min(.68,.169/o.region[1]))
        scene.add(carry)
      }
      action.clone=clone
      action.source=o.node.getWorldPosition(vec())
      action.sourceRotation=o.node.getWorldQuaternion(new T.Quaternion())
      action.attached=true
      o.node.visible=false;o.body.setEnabled(false)
      if(o.shadow)o.shadow.visible=false
    }
    if(a==='knock'&&!auto)phys.knock(o)
    if(a==='inspect'){
      state.manual=false
      if(o.rigid&&!o.hook){action.rotY=o.node.rotation.y;action.rot=o.node.quaternion.clone();action.original=o.node.position.clone();o.body.setEnabled(false)
        if(o.read)o.node.position.z+=.341}
      quests.inspect(o)
    }
    if(a==='open'){o.open=!o.open;audio.play('open')}
    if(a==='switch')props.switchTV()
    if(a==='read')audio.play('paper')
    if(a==='scarf'){action.startYaw=actor.root.rotation.y;state.locked=true;state.manual=false}
    return true
  }
  function stepAction(dt){
    if(!action)return 0
    const q=action,{a,o}=q
    if(q.travel){
      if(path.length)return 0
      q.travel=false
      q.at=pos.clone()
      actor.root.rotation.y=PI/2
      q.carry?.removeFromParent()
      if(q.clone)q.clone.visible=true
    }
    if(!ui.reading)q.t+=dt
    const u=clamp(q.t/q.duration,0,1)
    if(a==='inspect'){
      if(q.crouch&&q.t>.58){release();if(!items.sky.finished)ui.open(items.sky);return 0}
      if(q.rot&&!o.culture&&o.read)o.node.rotation.y=q.rotY+.24*sin(q.t*1.1)
      o.turn?.(q.t)
    }
    if(a==='sit'||a==='read'){
      const k=clamp(Math.min(q.t/.46,(q.duration-q.t)/.46),0,1)
      pos.copy(q.at).lerp(vec(-3.057,.259,.054),k)
      pos.y+=.045*sin(PI*k)
    }
    if(a==='read'&&u>.55&&!ui.reading){
      progress.read=true;ui.show(o);audio.play('paper')
    }
    if(a==='eat'||a==='drink'){
      if(!q.first&&u>.416){
        q.first=true;audio.play(a)
        if(a==='eat'){
          o.bites--;q.clone.scale.multiplyScalar(.61/.9);o.node.scale.multiplyScalar(.71)
          phys.scatter(o);progress.ate=true
        }
      }
      if(!q.second&&u>.58){
        q.second=true
        if(a==='eat'){
          audio.play(a);o.bites=0;q.clone.visible=false;o.finished=true;phys.scatter(o)
        }else{o.empty=true;if(o.fill){o.fill.visible=false;q.clone.children[o.node.children.indexOf(o.fill)].visible=false}}
      }
    }
    if(a==='scarf'){
      const k=T.MathUtils.smoothstep(u,.05,.77)
      tree.scarf.visible=false
      actor.root.rotation.y=q.startYaw+wrap(-.604-q.startYaw)*T.MathUtils.smoothstep(u,.69,.93)
      if(!progress.scarf&&k>.953){
        progress.scarf=true
        ui.finale(clock);audio.play('star')
        ctx.complete({id:'red-scarf',name:'红围巾',desc:'圣诞树上的那条'})
      }
    }
    if(u>=1)release()
    return u
  }
  function walk(x,z,o,stop=0){
    if(state.locked)return
    release();ui.close()
    path=plan(pos,vec(x,0,z));pending=o||null
    if(stop){
      const target=vec(x,0,z)
      if(pos.distanceTo(target)<=stop)path=[]
      else if(path.length&&path[path.length-1].distanceTo(target)<stop){
        while(path.length>1&&path[path.length-2].distanceTo(target)<stop)path.pop()
        const end=path[path.length-1],start=path[path.length-2]||pos
        let a=0,b=1
        for(let i=0;i<10;i++){
          const t=(a+b)/2
          if(start.clone().lerp(end,t).distanceTo(target)<stop)b=t
          else a=t
        }
        path[path.length-1]=start.clone().lerp(end,b)
      }
    }
    if(mode!=='follow'&&!params.has('cam'))mode='follow'
  }
  function tap(hit){
    if(state.locked)return
    quests.clear()
    if(state.held){
      ui.clear()
      if(hit?.pour){ui.open(items.pot,['pour'],()=>hands.send(hit));return}
      hands.send(hit);return
    }
    if(action){
      const dismiss=ui.reading||action.a==='inspect'
      release()
      if(dismiss)return
    }
    ui.clear()
    if(!hit){path=[];pending=null;return}
    if(hit.item){
      state.manual=false
      const o=hit.item,p=center(o)
      const [x,z]=o.stand||[p.x,p.z]
      walk(x,z,o)
      if(!o.stand){
        // Stop at the near edge of the object, even when it is on a table.
        while(path.length>1&&path[path.length-2].distanceTo(vec(x,0,z))<.72)path.pop()
      }
    }else walk(hit.point.x,hit.point.z)
  }
  let input,windowSet,idle,entry=-1,previewTick=-1
  const bind=()=>{input=controls(ctx,items,camera,state,ui,tap,hands.flick);ui.welcome()}
  function enter(){
    if(!windowSet||entry>=0||disposed)return
    entry=0
    idle.enter()
    state.yaw=pos.x<-2.25?.9:.35
    state.pitch=.17
    reset=true
  }
  function stepWalk(dt){
    const drive=!hands.busy&&input?.velocity()
    let walking=!!path.length
    if(drive){
      hands.cancel();quests.clear()
      if(action)release()
      if(path.length)path=[]
      pending=null
      if(ui.selected)ui.clear()
      if(!params.has('cam'))mode='follow'
      const x=pos.x,z=pos.z,dx=drive.x*dt,dz=drive.z*dt
      // Use continuous grid clearance so a glancing contact retains its tangential component.
      if(plan.free(x+dx,z+dz))pos.set(x+dx,0,z+dz)
      else if(plan.free(x+dx,z))pos.x+=dx
      else if(plan.free(x,z+dz))pos.z+=dz
      walking=Math.hypot(pos.x-x,pos.z-z)/Math.max(dt,1e-6)
      const turn=Math.atan2(drive.x,drive.z)
      actor.root.rotation.y+=wrap(turn-actor.root.rotation.y)*(1-Math.exp(-15*dt))
    }else if(walking){
      const delta=path[0].clone().sub(pos),len=delta.length()
      const turn=Math.atan2(delta.x,delta.z)
      actor.root.rotation.y+=wrap(turn-actor.root.rotation.y)*(1-Math.exp(-12*dt))
      if(len<1.04*dt){pos.copy(path.shift())}
      else pos.addScaledVector(delta,dt*1.04/len)
    }
    if(pending&&(!path.length||(!pending.stand&&Math.hypot(pos.x-center(pending).x,pos.z-center(pending).z)<.618))){
      path=[];face(center(pending));ui.open(pending);pending=null
    }
    if(!drive&&!state.held&&!action&&!path.length&&(quests.ready||progress.ate&&progress.read&&progress.spilled)&&!progress.scarf&&pos.x<2.42&&pos.z>-1.56&&Math.hypot(pos.x-1.33,pos.z+2.025)<2.15){
      const mark=plan.nearest(vec(treeMark[0],0,treeMark[1]))
      if(pos.distanceTo(mark)>.04)walk(mark.x,mark.z,items.tree)
      else act(items.tree,'scarf')
    }
    return walking
  }
  function updateCamera(dt){
    const a=action?.travel?null:action?.a,subject=action?.travel?null:action?.o||ui.selected||quests.focus
    const portrait=W<H,wide=mode==='wide',close=a==='inspect'||!!quests.focus,final=a==='scarf'
    const easing=reset||ctx.settings().reducedMotion?1:1-Math.exp(-dt*(close?5:6.78))
    const focus=pos.clone().add(vec(0,wide&&!state.manual?1.058:.878,0))
    let pitch=state.pitch,yaw=state.yaw
    let distance=state.zoom*(wide?3.218:3.093),fov=portrait?57:wide?46.7:39.5
    if(!state.manual&&wide&&portrait)yaw-=.173
    if(state.manual)pitch=state.pitch
    else if(!wide)pitch=.281
    if(subject&&(!state.manual||quests.focus||ui.selected)){
      const to=center(subject)
      if(final){
        focus.copy(pos).lerp(to,.15);focus.y=1.13
        distance=2.36;pitch=.091;yaw=-2.04+1.59*T.MathUtils.smoothstep(action.t,2.84,3.91);fov=portrait?62:37
      }else if(close){
        focus.copy(to)
        const size=Math.max(...subject.region)
        distance=clamp(size*2.5,.53,3.3)
        pitch=subject.rigid?.466:.146
        yaw=Math.atan2(pos.x-to.x,pos.z-to.z)
        if(subject.node.parent!==scene)yaw=-PI/2
        if(subject.read){yaw=.13;pitch=.16}
        if(subject.id==='tree'){yaw=-.12;pitch=.06}
        if(subject.id==='frame'||subject.id==='album'){yaw=0;pitch=.03}
        if(subject.id==='window'){yaw=0;pitch=.05;distance=1.21;focus.x=2.59;focus.y=1.845;fov=55}
        if(['receipt','postcard','phone','puzzle','remote','cookie','ginger'].includes(subject.id))pitch=1.16
        fov=portrait?64:34
        if(subject.lens){
          ;[yaw,pitch,distance]=subject.lens
          if(subject.id==='recipe'||subject.id==='note')yaw+=items.fridge.node.rotation.y
          if(subject.id==='album')focus.x-=.129
          if(portrait)distance*=1.34
        }
      }else{
        const local=['knock','eat','pickup','drink','read'].includes(a)
        focus.lerp(to,local?.347:.42)
        focus.y=local?.665:clamp(focus.y,.688,1.354)
        distance=(local?2.016:2.521)*state.zoom
        pitch=local?.421:.308
        yaw=Math.atan2(pos.x-to.x,pos.z-to.z)+(local?2.108:1.16)
        if(subject.id==='cookie'||subject.id==='cocoa'||subject.id==='cola'){
          yaw=local?-.593:.32
          if(a==='knock'){pitch=.49;focus.y=.723;distance=2.33}
        }
        if(subject.id==='sofa'||a==='sit')yaw=1.96
        if(subject.read){yaw=.344;focus.y=clamp(to.y,1.1,1.57)}
        if(a==='warm')yaw=-.87
        if(subject.id==='lemon'||subject.id==='pie'||subject.id==='bread'||subject.id==='wine'||subject.id==='potato'){
          yaw=-1.95;pitch=.48;focus.y=.824
        }
        if(['eat','drink','pickup'].includes(a)){
          focus.copy(pos);focus.y=a==='pickup'? .922:1.11
          yaw=actor.root.rotation.y-.78
          distance=1.96;pitch=.149;fov=portrait?52:37
        }
        if(a==='read'||a==='sit'){
          focus.set(-3.28,.892,.055)
          yaw=.97;pitch=.196;distance=2.56;fov=portrait?56:39
        }
        if(a==='warm'){
          focus.copy(pos).lerp(to,.34);focus.y=.92;yaw=-1.434;pitch=.172;distance=2.31;focus.y=1.002;fov=portrait?60:43
        }
        if(subject.lens){
          focus.copy(to)
          ;[yaw,pitch]=subject.lens
          if(subject.id==='recipe'||subject.id==='note')yaw+=items.fridge.node.rotation.y
          distance=subject.lens[2]*1.43
          fov=portrait?68:43
        }
        if(subject.id==='drawer'){pitch=.561;yaw=-.794}
        if(subject.id==='fridge'){pitch=.23;yaw=-.943}
      }
    }
    if((state.held?.name&&state.frameGifts||subject?.name&&!close)&&!final){
      focus.set(1.292,.213,-.868);yaw=-.044;pitch=1.29;distance=2.17*state.zoom;fov=portrait?72:45
      if(portrait)distance=3.46*state.zoom
    }
    if(!subject&&!state.manual&&pos.z>.994){
      yaw=pos.x>0?-2.77:2.737
    }
    if(!state.manual&&!subject&&pos.x>2.206&&pos.z<.993){
      yaw=-1.083
      pitch=.396
      focus.y=.936
      focus.x+=.285
    }
    if(shot){focus.copy(pos).add(vec(...shot.target));yaw=shot.yaw;pitch=shot.pitch;distance=shot.d;fov=shot.fov}
    const orbit=(y,p,d)=>vec(sin(y)*cos(p),sin(p),cos(y)*cos(p)).multiplyScalar(d)
    let eye=clipCamera(focus,orbit(yaw,pitch,distance))
    if(!shot&&!subject?.lens&&!close&&!state.manual&&eye.distanceTo(focus)<distance*.65){
      for(const da of [-.59,.63,-1.14,1.17,-1.65,1.73,PI]){
        const candidate=clipCamera(focus,orbit(yaw+da,pitch,distance))
        if(candidate.distanceTo(focus)>eye.distanceTo(focus))eye=candidate
        if(eye.distanceTo(focus)>distance*.88)break
      }
    }
    if(state.manual&&!shot&&!subject&&eye.distanceTo(focus)<1.52){
      // At a wall keep the thumb's horizontal bearing. Lift the eye over
      // the shoulder instead of letting it dive inside the head.
      const reach=eye.distanceTo(focus)
      const high=clipCamera(focus,orbit(yaw,Math.max(pitch,Math.acos(Math.min(1,reach/1.91)*cos(pitch))),1.91))
      if(high.distanceTo(focus)>reach)eye=high
      fov=portrait?72:58
    }
    look.lerp(focus,easing)
    view.lerp(eye,easing)
    // On a long automatic turn the chord between orbits may cut through
    // the face. Switch sides once the old angle loses its line of sight.
    if(!close&&!state.manual&&view.distanceTo(look)<.62)view.copy(eye)
    camera.position.copy(clipCamera(look,view.clone().sub(look)))
    camera.lookAt(look)
    const offset=camera.position.clone().sub(look)
    state.heading=Math.atan2(offset.x,offset.z)
    state.tilt=Math.atan2(offset.y,Math.hypot(offset.x,offset.z))
    camera.fov+=(fov-camera.fov)*easing
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
    reset=false
    if(ui.floating){
      const v=vec(.527,1.96,-3.43).project(camera)
      ui.drift(clock,(v.x+1)*W/2,(1-v.y)*H/2,W,H)
    }
    if(ui.selected)ui.place(...point(ui.selected),W,H)
    return [camera.position.distanceTo(look),close||a==='eat'||a==='drink']
  }
  function animateRoom(dt,u){
    if(!windowSet||entry>=0)props.update(clock,dt)
    snow(clock,dt);furniture(clock)
    const flash=action?.a==='scarf'?Math.exp(-(((u-.54)*11)**2)):0
    const outside=windowSet?1-T.MathUtils.smoothstep(entry,.38,2.17):0
    tree.update(clock,Math.max(flash,quests.flash),1-.51*outside)
    fire.intensity=(1.12+.182*sin(clock*11)+.123*sin(clock*17.3))*(1+outside*.85)
  }
  function simulate(dt){
    clock+=dt
    if(windowSet){
      idle.update(dt)
      if(entry>=0)entry=Math.min(3,entry+dt)
      animateRoom(dt,0)
      audio.update(clock,pos,false,1-T.MathUtils.smoothstep(entry,1.58,2.64))
      return
    }
    const walking=stepWalk(dt)
    const u=stepAction(dt)
    if(actor.pose(dt,walking,action|| (ui.selected===items.sky?{crouch:true,t:.65}:null),progress.scarf,ui.selected?center(ui.selected):null))audio.play(Math.abs(pos.x+1.043)<2.32&&Math.abs(pos.z-.263)<1.968?'rug':'wood')
    if(action)actor.hold(action)
    hands.update(dt,!path.length)
    phys.update(dt)
    animateRoom(dt,u)
    audio.update(clock,pos,ui.reading)
  }
  function update(dt){
    if(disposed||(paused&&!reset))return
    // Keep drawing the final pass for shell snapshots, but only shade the
    // stationary view at 30 Hz. Camera motion always runs at display rate.
    const force=reset||paused||!windowSet||entry>=0||!profile.post
    if(!paused)simulate(dt)
    const tick=Math.floor(clock*30)
    const refresh=force||tick!==previewTick
    previewTick=tick
    const [dist,close]=updateCamera(dt)
    if(input)ui.tick(dt)
    if(windowSet){
      windowSet.frame(camera,clock,T.MathUtils.smootherstep(entry,0,3),renderer.domElement.height)
      if(entry>=3){
        windowSet.dispose();windowSet=null;idle=null
        phys.move(pos);bind()
      }
    }
    const info=renderer.info,auto=info.autoReset
    info.autoReset=false;info.reset()
    try{post.draw(dist,close,clock,refresh)}finally{info.autoReset=auto}
    if(refresh)stats={draws:info.render.calls,triangles:info.render.triangles,textures:info.memory.textures}
  }
  if(ctx.mode==='preview'){
    windowSet=winterWindow(scene,profile,items,home.scene,bounce)
    idle=evening(scene,actor,openBook(S,scene),plan)
    props.update(0,0)
    animateRoom(0,0)
    if(params.has('idle')){
      for(let i=0;i<60*Math.min(60,+params.get('idle'));i++)simulate(1/60)
      paused=true
    }
  }else{
    teleport(params.get('spawn')||'sofa')
    bind()
  }
  if(!windowSet&&params.has('item')&&items[params.get('item')]){
    const id=params.get('item')
    tap({item:items[id]})
    for(let i=0;i<900&&pending;i++)simulate(1/60)
    if(params.has('act'))act(id,params.get('act'))
    if(params.has('time')){
      for(let i=0;i<60*Math.min(20,+params.get('time'));i++)simulate(1/60)
      paused=true
    }
  }
  const dev=window.__debug||(window.__debug={})
  dev.doubao={
    enter,preview:()=>({phase:idle?.phase||'play',entry,eye:camera.position.toArray(),fov:camera.fov}),
    teleport,act,spill:id=>act(id,'knock'),walk,close:release,
    turn:n=>ui.reading&&ui.turn(n),
    select:id=>tap({item:items[id]}),
    point:id=>point(items[id]),
    location:id=>center(items[id]).toArray(),
    project:(x,y,z)=>{const p=vec(x,y,z).project(camera);return [(p.x+1)*W/2,(1-p.y)*H/2,p.z]},
    inspectHit:(x,y)=>{const hit=input?.targetAt(x,y);return [hit?.item?.id,hit?.point?.toArray(),hit?.base?.id,hit?.hook?.toArray(),hit?.self,hit?.surface?.[4]]},
    pick:(x,y)=>input?.targetAt(x,y)?.item?.id,
    status:()=>({...stats,empty:Object.values(items).filter(o=>o.liquid&&o.empty).map(o=>o.id),finished:Object.values(items).filter(o=>o.finished).map(o=>o.id),...progress,...quests.status(),held:state.held?.id,busy:hands.busy,position:pos.toArray(),action:action?.a,selected:ui.selected?.id,reading:ui.reading,page:ui.page,heading:state.heading,zoom:state.zoom,walking:!!input?.velocity()||path.length>0,items:Object.keys(items).length,bodies:phys.count,quality:ctx.quality}),
    audit(){
      const blocked=[],unreachable=[],culture=[]
      for(const o of Object.values(items)){
        const p=center(o),end=o.stand?vec(o.stand[0],0,o.stand[1]):p
        if(o.culture)culture.push(o.id)
        let prev=pos.clone()
        for(const next of plan(pos,end)){
          for(let j=0;j<=100;j++){
            const mark=prev.clone().lerp(next,j/100)
            if(!plan.free(mark.x,mark.z))blocked.push(o.id)
          }
          prev=next
        }
        if(prev.distanceTo(plan.nearest(end))>.12)unreachable.push(o.id)
      }
      return {blocked,unreachable,culture}
    },
    follow(){shot=null;reset=true},
    angle(yaw,pitch,d,target,fov=33){shot={yaw,pitch,d,target,fov};reset=true},
    view(yaw,pitch,zoom=1){shot=null;Object.assign(state,{yaw,pitch,zoom,manual:true});reset=true},
    settle(){
      for(let i=0;i<480&&(pending||path.length||hands.busy);i++)simulate(1/30)
      reset=true
    },
    advance(seconds){for(let i=0;i<Math.round(seconds*60);i++)simulate(1/60);reset=true},
    freeze(value=true){paused=value}
  }
  ctx.progress(1)
  return {update,enter,
    resize(w,h,dpr){
      input?.reset();W=w;H=h;camera.aspect=w/h;post.resize(w,h,dpr)
      reset=true;ui.paint()
    },
    pause(){input?.reset();paused=true;audio.pause(true)},
    resume(){paused=false;audio.pause(false)},
    dispose(){
      disposed=true;release()
      input?.dispose();windowSet?.dispose();audio.dispose();phys.dispose();post.dispose()
      actor.dispose();S.collect(scene);S.dispose()
      ctx.ui.replaceChildren();delete dev.doubao
    }}
}}
