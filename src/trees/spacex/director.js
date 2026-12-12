import * as T from 'three'
import {tierProfile} from '../../core/quality.js'
import {createStarship} from './vehicle/index.js'
import {createStarbase} from './starbase/index.js'
import {makeHUD} from './hud/index.js'
import {assembly} from './director/bay.js'
import {assemblyBatches,ornaments} from './director/rig.js'
import {stage} from './director/shots.js'
import {output,effects} from './director/render.js'
import {makeHorizon} from './director/horizon.js'
import {span,order,telemetry,clamp} from './director/time.js'
import {advanceLanding,handover} from './director/landing.js'
import {newEntry,fly,attitudeControls} from './director/entry.js'
import {tune} from './director/feeds.js'
import {gestures} from './director/touch.js'
import {waitingForSmoke} from './vfx/smoke.js'
import {sound} from './audio/index.js'

export async function mount(context){
  const {params}=context
  const tier=params.get('quality')
  const ctx=Object.hasOwnProperty.call(tierProfile,tier)?{...context,quality:tier,profile:tierProfile[tier]}:context
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.24,18000)
  ctx.progress(.08)
  const v=await createStarship(ctx,{lod:ctx.quality==='low'?'low':'high'})
  ctx.progress(.52)
  const base=await createStarbase(ctx,{timeOfDay:'night'})
  scene.add(base.group,v.group)
  const hud=makeHUD(ctx),bay=assembly(ctx,base,v,camera),rig=assemblyBatches(v),decor=ornaments(v)
  const fx=effects(ctx,scene,v),sky=makeHorizon(scene,base.group.getObjectByName('Gulf sky').material.uniforms.field.value)
  const shot=stage(ctx,scene,camera,base,v,fx,bay,sky)
  const post=output(ctx,scene,camera),mix=sound(ctx)
  ctx.progress(.88)
  const state={bare:false,bareAt:-9}
  try{state.bare=localStorage.getItem('trees2026.spacex.bare')==='1'}catch(_){}
  if(params.has('bare'))state.bare=params.get('bare')==='1'
  let plate=null,elapsed=0
  let paused=false,disposed=false,fixed=params.has('t'),dirty=true,seek=true,frames=0
  const attitude=attitudeControls(ctx,state)
  const hand=gestures(ctx,state,v,camera,hud,bay,goto,attitude)
  function goto(act,seconds=0,continuous=false){
    if(!continuous)state.override=state.feed=null
    if(!order.includes(act)&&act!=='preview'&&act!=='arrival')act='title'
    if(act!=='arrival'){plate?.remove();plate=null}
    elapsed=0
    hand.clear();attitude.reset();bay.reset(state)
    state.entry=act==='reentry'?newEntry(params.has('seed')?Number(params.get('seed'))||0:Math.random()*6.28):null
    v.explode(0)
    decor.clear()
    Object.assign(state,{act,walkedIn:false,depart:false,t:clamp(Number(seconds)||0,0,span[act]??Infinity),yaw:0,tilt:0,focus:null,spread:0,
      targetSpread:0,step:0,mark:0,landing:null,retry:false,held:false,armed:false,ack:false,pressTime:null,completed:false,ink:null})
    rig.set(act!=='megabay'&&act!=='arrival',act==='preview')
    dirty=seek=true
    return act
  }
  hud.retry(()=>{
    if(state.landing?.result==='HARD CATCH'){
      goto('catch',handover)
      state.retry=true
    }
  })
  function resize(width,height,dpr){
    camera.aspect=width/height
    Object.assign(state,{width,height,pixels:height*dpr})
    post.resize(width,height)
    dirty=true
  }
  function enter(){
    if(disposed||state.act!=='preview')return
    fixed=false
    state.depart=true
    dirty=true
  }
  // One still of the outgoing lens, captured while the drawing buffer is
  // valid. No second WebGL context, second live scene or readback per frame.
  function dissolve(){
    const canvas=document.createElement('canvas')
    canvas.width=ctx.canvas.width;canvas.height=ctx.canvas.height
    canvas.getContext('2d').drawImage(ctx.canvas,0,0)
    canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform-origin:40% 55%'
    ctx.ui.append(canvas)
    plate=canvas
    state.depart=false
    goto('arrival')
  }
  function update(dt,skip=0){
    if(disposed||paused||fixed&&!dirty)return
    if(fixed)dt=0
    if(state.act==='preview'&&!fixed){
      elapsed+=dt
      if(!dirty&&elapsed<1/24)return
      dt=elapsed;elapsed=0
    }
    state.t+=dt+skip
    advanceLanding(state,dt+skip,seek)
    if(state.act==='arrival'&&state.t>=3.8){
      goto('megabay')
      state.walkedIn=true
    }
    if(!fixed&&state.t>=span[state.act])goto(order[order.indexOf(state.act)+1],0,true)
    const {act,t}=state
    if(act==='countdown'&&t>=32){
      state.held=hand.holding
      if(!state.held)state.pressTime=null
      if(state.held&&state.pressTime==null){
        state.pressTime=t
      }
      if(state.held&&t-state.pressTime>.42&&!state.armed){
        state.ack=state.armed=true;ctx.haptic(22)
      }
    }
    state.hud=telemetry(act,t)
    const p=state.landing
    if(p){
      state.hud.b=[3.6*p.v,(45.12+p.h)*.001]
      state.hud.bn=p.power>0?3:0
      state.hud.event=p.result|| (p.auto?'AUTO LAND':p.power?'LANDING BURN':'DESCENT')
    }
    if(state.entry){
      attitude.sync()
      state.entry.needsTap=attitude.needsTap
      fly(state.entry,t)
    }
    tune(state)
    state.spread=T.MathUtils.damp(state.spread,state.targetSpread,7,dt)
    if(act!=='title'){
      post.begin()
      shot(state,dt)
      decor.show(state,dt,seek)
      post.render(state,fx,dt)
    }
    hud.draw(state)
    if(!fixed)mix.update(state)
    if(act==='end'&&t>=4&&!state.completed){
      state.completed=true
      ctx.complete({id:'bell',name:'一枚铃铛',desc:'热分离时从栅格舵上甩落的那枚'})
    }
    if(plate){
      const k=T.MathUtils.smoothstep(t,.12,1.3)
      plate.style.opacity=1-k
      if(!ctx.settings().reducedMotion)plate.style.transform='translateX('+7*k+'%) scale('+(1+.16*k)+')'
      if(k>=1){plate.remove();plate=null}
    }
    if(act==='preview'&&state.depart)dissolve()
    frames++
    seek=false;dirty=waitingForSmoke()
  }
  function dispose(){
    if(disposed)return
    disposed=true;plate?.remove();plate=null
    attitude.reset();hand.dispose();mix.dispose();hud.dispose();bay.reset(state);bay.dispose();shot.dispose()
    fx.dispose();sky.dispose();rig.dispose();post.dispose();v.dispose();base.dispose()
    if(window.__debug?.spacex===debug)delete window.__debug.spacex
    scene.clear()
  }
  const debug={enter,state,scene,camera,vehicle:v,base,
    goto(act,t){fixed=t!=null;return goto(act,t)},
    seek(t){fixed=true;goto(state.act,t)},freeze(){fixed=true},play(){fixed=false},
    step(seconds=0){
      fixed=true
      dirty=true
      update(0,Math.max(0,seconds))
    },
    get ready(){return frames>0&&!dirty},
    stats:()=>({...post.stats,frames,quality:ctx.quality,act:state.act,t:state.t})}
  window.__debug??={}
  window.__debug.spacex=debug
  goto(ctx.mode==='preview'?'preview':params.get('act'),params.get('t'))
  ctx.progress(1)
  return {enter,update:dt=>update(dt),resize,dispose,pause(){paused=true;attitude.reset();hand.clear();mix.pause()},resume(){paused=false;dirty=true}}
}
