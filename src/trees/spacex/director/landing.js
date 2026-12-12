import {clamp} from './time.js'

export const handover=34
export const tank=3.28
export function newLanding(){
  return {age:0,idle:0,h:184,v:16,x:4.4,vx:0,target:4.4,fin:0,held:false,
    auto:false,fuel:tank,power:0,result:'',impact:0,after:0}
}
export function steer(p,held,dx=0){
  if(!p||p.result)return
  p.idle=0
  p.auto=false
  p.held=held
  p.target=clamp(p.target+dx*.06,-8,8)
}
export function grade(v,x){
  return v>=5||Math.abs(x)>=6?'HARD CATCH':Math.abs(x)>=2?'CATCH OFFSET':'CATCH'
}

// Positive x is screen right along the rails. Fixed maximum integration
// step even on a long debug seek. The approach is filmed in slow motion.
export function descend(p,seconds){
  while(seconds>1e-8){
    if(p.result){p.after+=seconds;break}
    const dt=Math.min(1/90,seconds)
    seconds-=dt
    p.age+=dt
    if(!p.held)p.idle+=dt
    if(p.idle>=15){p.auto=true;p.target=0}
    const d=dt*.45
    const gap=p.target-p.x
    const force=clamp(13*gap-4*p.vx,-14,14)
    p.fin+=(clamp(force*.065,-.56,.56)-p.fin)*(1-Math.exp(-dt*9))
    p.vx+=(force-2.5*p.vx)*d
    p.x=clamp(p.x+p.vx*d,-8,8)
    // A lit engine throttles down near the descent envelope. It cannot
    // lift back out of the arms. Releasing cuts all thrust immediately.
    const gravity=9.81*(1-p.v*Math.abs(p.v)/441)
    const limit=Math.min(15,2.35+1.91*Math.sqrt(p.h))
    const demand=(gravity+6*(p.v-limit))/26
    p.power=(p.auto||p.held)&&p.fuel>0?clamp(demand,.06,1):0
    p.fuel=Math.max(0,p.fuel-p.power*d)
    p.v+=(gravity-26*p.power)*d
    p.h-=p.v*d
    if(p.h<=0){
      p.result=grade(p.v,p.x)
      p.impact=p.v
      p.power=p.v=p.h=p.fin=0
      p.held=false
    }
  }
}

// Reserve the last five seconds for mechanical settling and the retry window.
export function advanceLanding(state,dt,seek){
  if(state.act!=='catch'||state.t<handover)return
  let p=state.landing
  if(!p){
    state.landing=p=newLanding()
    if(seek&&state.t>=59){
      descend(p,40)
      p.after=state.t-59
    }else descend(p,state.t-handover)
  }else descend(p,dt)
  state.t=p.result?59+p.after:handover+Math.min(24.99,p.age)
}
