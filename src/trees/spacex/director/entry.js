import {clamp,ease} from './time.js'

export const start=8,end=38
export function newEntry(seed){
  return {time:0,seed,pitch:0,roll:0,dx:0,dy:0,drag:false,stickX:0,stickY:0,
    tiltX:0,tiltY:0,stress:0,sum:0,grade:'',sensor:false}
}
export function fly(p,until){
  const target=clamp(until-start,0,end-start)
  while(p.time<target-1e-8){
    const dt=Math.min(target-p.time,1/60)
    const t=p.time+=dt
    const a=p.seed
    const x=p.drag?p.dx:p.tiltX,y=p.drag?p.dy:p.tiltY
    const response=1-Math.exp(-dt*6)
    p.stickX+=(x-p.stickX)*response
    p.stickY+=(y-p.stickY)*response
    // Two coloured gust signals. Slow rotations and shorter pressure pulses.
    const gustX=5.2*Math.sin(t*1.03+a)+3.3*Math.cos(t*1.71-a)+1.5*Math.sin(t*3.9)
    const gustY=4.5*Math.sin(t*.86-a)+2.5*Math.cos(t*1.9+a)+1.4*Math.sin(t*3.1)
    p.roll=clamp(p.roll+(gustX+15*p.stickX-.79*p.roll)*dt,-21,21)
    p.pitch=clamp(p.pitch+(gustY+12*p.stickY-.82*p.pitch)*dt,-16,16)
    const error=Math.hypot(p.roll/16,p.pitch/12)
    p.stress=ease(error,.09,1)
    p.sum+=error*error*dt
  }
  if(target===end-start){
    const rms=Math.sqrt(p.sum/30)
    p.grade=rms<.215?'SMOOTH':rms<.58?'BUMPY':'ROUGH'
  }
}
export function attitudeControls(ctx,s){
  let attached=false,permission='',zero=null,last=-Infinity
  const enabled=()=>s.entry&&s.t<end&&ctx.settings().gyro&&window.DeviceOrientationEvent
  function reset(){
    if(attached)window.removeEventListener('deviceorientation',sample)
    attached=false
    zero=null
    if(s.entry)Object.assign(s.entry,{tiltX:0,tiltY:0,drag:false,sensor:false})
  }
  function sample({beta,gamma}){
    if(!Number.isFinite(beta)||!Number.isFinite(gamma)||!enabled())return
    const rad=Math.PI/180
    const angle=window.screen.orientation?.angle??window.orientation??0
    const a=angle*rad,b=beta*rad,g=gamma*rad
    // Gravity in screen coordinates, also continuous across the ±90° gamma wrap.
    const u=Math.sin(g)*Math.cos(b),v=Math.sin(b)
    const x=u*Math.cos(a)+v*Math.sin(a),y=v*Math.cos(a)-u*Math.sin(a)
    const pitch=Math.atan2(y,Math.cos(b)*Math.cos(g))
    if(!zero||zero.angle!==angle)zero={x,pitch,angle}
    const delta=pitch-zero.pitch
    const axis=value=>Math.sign(value)*clamp((Math.abs(value)-.018)*3.8,0,1)
    s.entry.tiltX=axis(x-zero.x)
    s.entry.tiltY=axis(-Math.atan2(Math.sin(delta),Math.cos(delta)))
    s.entry.sensor=true
    last=s.t
  }
  function sync(){
    const api=enabled()
    if(!api||permission==='denied'){
      if(attached)reset()
      return
    }
    if(api.requestPermission&&permission!=='granted')return
    if(!attached){
      attached=true
      window.addEventListener('deviceorientation',sample)
    }
    if(s.t-last>1.6&&s.entry.sensor){
      zero=null
      Object.assign(s.entry,{sensor:false,tiltX:0,tiltY:0})
    }
  }
  async function request(){
    const api=enabled()
    if(!api?.requestPermission||permission)return
    permission='pending'
    try{permission=await api.requestPermission()}catch{permission='denied'}
    // The next active update attaches the listener, even after an iOS interruption.
  }
  return {sync,reset,request,get needsTap(){
    return !!enabled()?.requestPermission&&!permission
  }}
}
