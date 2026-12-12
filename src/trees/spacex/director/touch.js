import * as T from 'three'
import {start,end} from './entry.js'
import {steer} from './landing.js'
import {broadcast,select} from './feeds.js'
import {clamp} from './time.js'

export function gestures(ctx,state,v,camera,hud,bay,goto,attitude){
  const canvas=ctx.canvas
  const touches=new Map(),ray=new T.Raycaster(),parts=Object.values(v.parts)
  ray.layers.enable(3)
  let distance=0
  function reserved(x,y){
    const r=ctx.reserved.r
    return (x>=innerWidth-r&&y>=innerHeight-r)||Math.hypot(x-innerWidth+r,y-innerHeight+r)<=r
  }
  // 去灯带：保持原样的不锈钢箭体。选择记在本机，下次进入沿用。
  function setBare(on){
    state.bare=!!on
    try{localStorage.setItem('trees2026.spacex.bare',on?'1':'0')}catch(_){}
    state.bareAt=state.t
    ctx.haptic(on?10:7)
  }
  function pick(x,y){
    const bounds=canvas.getBoundingClientRect()
    ray.setFromCamera({x:(x-bounds.left)/bounds.width*2-1,y:1-(y-bounds.top)/bounds.height*2},camera)
    return ray.intersectObjects(parts,false)[0]
  }
  function pinch(){
    const [a,b]=touches.values()
    return Math.hypot(a.x-b.x,a.y-b.y)
  }
  function down(e){
    if(state.act==='preview'||state.act==='arrival')return
    const {clientX:x,clientY:y,pointerId:id}=e
    if(reserved(x,y)||touches.size>=(state.act==='megabay'?2:1))return
    const stamp=state.act==='megabay'?hud.pick(x,y):null
    touches.set(id,{x,y,x0:x,y0:y,stamp,start:e.timeStamp,live:broadcast(state)})
    try{canvas.setPointerCapture(id)}catch{}
    if(state.landing)steer(state.landing,true)
    if(stamp)hud.drag(stamp,x,y)
    if(touches.size===2){
      distance=pinch()
      for(const p of touches.values())p.multi=true
      if(state.focus)bay.reset(state)
      hud.drag(null)
    }
    if(state.act==='countdown'&&state.t>=32){
      state.held=true;ctx.haptic(12)
    }
  }
  function move(e){
    const p=touches.get(e.pointerId)
    if(!p)return
    const x=e.clientX,y=e.clientY,dx=x-p.x,dy=y-p.y
    if(Math.hypot(x-p.x0,y-p.y0)>=12||reserved(x,y))p.moved=true
    p.x=x;p.y=y
    const act=state.act
    if(touches.size===2){
      const d=pinch()
      if(act==='megabay'){
        state.targetSpread=clamp(state.targetSpread+(d-distance)/113,0,1)
        distance=d
      }
      return
    }
    if(p.multi)return
    if(state.entry&&state.t>=start&&state.t<end&&!reserved(x,y)){
      const a=state.entry
      a.drag=true
      a.dx=clamp((x-p.x0)/79,-1,1)
      a.dy=clamp((p.y0-y)/63,-1,1)
    }
    else if(p.stamp)hud.drag(p.stamp,x,y)
    else if(state.landing&&!reserved(x,y))steer(state.landing,true,dx)
    else if(state.focus)state.focus.turn+=dx*.012
    else if(act==='megabay'||act==='orbit'){
      state.yaw+=dx*.008
      if(act==='orbit')state.yaw=clamp(state.yaw,-1.15,.99)
      state.tilt=clamp(state.tilt+dy*.004,-.74,.84)
    }
  }
  function up(e){
    const p=touches.get(e.pointerId)
    if(!p)return
    if(state.entry)state.entry.drag=false
    if(state.landing)steer(state.landing,false)
    touches.delete(e.pointerId);hud.drag(null)
    state.held=state.held&&touches.size>0
    if(p.multi||e.type!=='pointerup')return
    const x=e.clientX,y=e.clientY,dx=x-p.x0,dy=y-p.y0
    const tap=Math.hypot(dx,dy)<12
    const {act,t}=state
    if(state.entry&&tap&&!p.moved&&!reserved(x,y))attitude.request()
    if(p.live&&tap&&!p.moved&&!reserved(x,y)&&e.timeStamp-p.start<320){
      select(state,x<innerWidth/2?-1:1)
    }else if(act==='megabay'){
      if(p.stamp){
        const hit=pick(x,y)
        if(!hit)return
        const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
        const ids=v.decals.list()
        if(ids.length>=8)v.decals.remove(ids[0].id)
        if(v.decals.apply(p.stamp,hit.object,hit.point,n,3.55)){
          ctx.haptic(6)
          state.ink={at:t,point:hit.point}
        }
      }else if(dy< -58&&-dy>1.6*Math.abs(dx))goto('rollout')
      else if(tap){
        if(state.focus)bay.reset(state)
        else{
          const hit=pick(x,y)
          if(hit)bay.select(state,hit.object)
        }
      }
    }else if(act==='decorate'&&dy>58&&dy>1.6*Math.abs(dx)){
      setBare(!state.bare)
    }else if(act==='decorate'&&tap&&state.bare){
      if(pick(x,y))setBare(false)
    }else if(act==='decorate'&&tap&&state.step<4){
      const hit=pick(x,y)
      if(!hit)return
      if(state.step===3&&hit.object.userData.kind!=='nose')return
      state.step++
      state.mark=t
      if(state.step===4)state.t=44
      ctx.haptic(7)
    }else if(act==='orbit'&&tap&&t>1)goto('reentry')
    else if(act==='end'&&tap&&state.completed)goto('title')
  }
  const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up}
  for(const name in events)canvas.addEventListener(name,events[name])
  return {get holding(){return touches.size>0},
    clear(){if(state.landing)state.landing.held=false;touches.clear();hud.drag(null);state.held=false},
    dispose(){for(const name in events)canvas.removeEventListener(name,events[name])}}
}
