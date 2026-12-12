import * as T from 'three'
import {vec,clamp} from './studio.js'

const keys={KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}
export function controls(ctx,items,camera,state,ui,tap,flick){
  const events=[],pointers=new Map(),pressed=new Set(),caster=new T.Raycaster()
  const on=(el,name,f,opts)=>{el.addEventListener(name,f,opts);events.push(()=>el.removeEventListener(name,f,opts))}
  function reserved(x,y){
    const {r}=ctx.reserved
    return x>=innerWidth-r&&y>=innerHeight-r
  }
  function targetAt(x,y){
    if(reserved(x,y))return null
    caster.setFromCamera({x:x/innerWidth*2-1,y:1-2*y/innerHeight},camera)
    let d=Infinity,pick=null,point
    for(const item of Object.values(items)){
      if(!item.node.visible||item.finished||item===state.held)continue
      const matrix=item.node.matrixWorld
      const ray=caster.ray.clone().applyMatrix4(matrix.clone().invert())
      const center=vec(...(item.offset||[0,0,0]))
      const size=vec(...item.region)
      size.addScalar(Math.min(.09,camera.position.distanceTo(center.clone().applyMatrix4(matrix))*.019))
      const hit=ray.intersectBox(new T.Box3().setFromCenterAndSize(center,size),vec())
      if(hit){
        const range=camera.position.distanceTo(hit.applyMatrix4(matrix))+(item.id==='sofa'||item.id==='tree'?.72:item.region[0]>.9?.19:0)-(item.priority||0)
        if(range<d){pick=item;d=range;point=hit}
      }
    }
    if(state.held)return state.placeHit(caster.ray,pick,point)
    if(pick)return {item:pick,point}
    const p=caster.ray.intersectPlane(new T.Plane(vec(0,1,0),0),vec())
    return p?{point:p}:null
  }
  const canvas=ctx.canvas
  let stick=null,gap=0
  const distance=()=>{
    const [a,b]=pointers.values()
    return Math.hypot(a.x-b.x,a.y-b.y)
  }
  function stopStick(){
    stick=null;ui.stick()
  }
  function cancel(e){
    if(pointers.get(e.pointerId)===stick)stopStick()
    pointers.delete(e.pointerId)
    gap=0
  }
  function reset(){
    stopStick();pointers.clear();pressed.clear();gap=0
  }
  function manual(){
    state.frameGifts=false
    if(!state.manual){
      state.yaw=state.heading??state.yaw
      state.pitch=state.tilt??state.pitch
      state.manual=true
    }
  }
  on(canvas,'pointerdown',e=>{
    const {clientX:x,clientY:y}=e
    if(reserved(x,y)||state.locked||pointers.size>=2||e.button!==0)return
    if(canvas.hasPointerCapture(e.pointerId)===false&&e.isTrusted)canvas.setPointerCapture(e.pointerId)
    const q={x,y,x0:x,y0:y,t:e.timeStamp,left:x<innerWidth/2&&e.pointerType==='touch'}
    pointers.set(e.pointerId,q)
    if(ui.reading)return
    if(pointers.size===2){
      const first=pointers.values().next().value
      // A travelling thumb owns the stick. Two resting fingers may start a pinch from either side.
      if(first.left===q.left||(!first.moved&&q.t-first.t<110)){
        gap=Math.max(1,distance());stopStick()
        for(const p of pointers.values())p.pinch=true
        return
      }
    }
    if(q.left){stick=q;ui.stick(q)}
  })
  on(canvas,'pointermove',e=>{
    const q=pointers.get(e.pointerId)
    if(!q)return
    if(reserved(e.clientX,e.clientY))return cancel(e)
    const dx=e.clientX-q.x,dy=e.clientY-q.y
    q.x=e.clientX;q.y=e.clientY
    if(ui.reading||state.locked)return
    if(q.pinch){
      if(!gap)return
      const next=Math.max(1,distance())
      state.zoom=clamp(state.zoom*gap/next,.48,1.53);gap=next
    }else if(q.moved||Math.hypot(q.x-q.x0,q.y-q.y0)>6){
      if(!q.moved){ui.clear();manual();q.yaw=state.yaw;q.pitch=state.pitch}
      q.moved=true
      if(q===stick)ui.stick(q)
      else{
        state.yaw-=dx*.008
        state.pitch=clamp(state.pitch+dy*.005,.018,1.125)
      }
    }
  })
  on(canvas,'pointerup',e=>{
    const q=pointers.get(e.pointerId)
    cancel(e)
    if(!q||q.pinch||state.locked||reserved(e.clientX,e.clientY))return
    const dx=e.clientX-q.x0,dy=e.clientY-q.y0,len=Math.hypot(dx,dy),ms=e.timeStamp-q.t
    if(ui.reading&&Math.abs(dx)>28){ui.turn(dx<0?1:-1);return}
    if(!ui.reading&&state.held&&!q.left&&len>53&&ms<265&&len>ms*.63){
      if(q.moved){state.yaw=q.yaw;state.pitch=q.pitch}
      flick(dx/len,dy/len,len/Math.max(16,ms),state.yaw)
    }else if(!q.moved&&len<12)tap(targetAt(e.clientX,e.clientY))
  })
  for(const name of ['pointercancel','lostpointercapture'])on(canvas,name,cancel)
  on(window,'blur',reset)
  on(canvas,'wheel',e=>{
    if(!reserved(e.clientX,e.clientY)&&!ui.reading&&!state.locked)state.zoom=clamp(state.zoom*Math.exp(e.deltaY*.0008),.48,1.53)
  },{passive:true})
  on(window,'keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||state.locked)return
    if(e.key==='Escape')tap(null)
    if(ui.reading){
      if(['ArrowLeft','ArrowRight'].includes(e.key))ui.turn(e.key==='ArrowLeft'?-1:1)
    }else if(keys[e.code]){manual();pressed.add(e.code);e.preventDefault()}
  })
  on(window,'keyup',e=>pressed.delete(e.code))
  function velocity(){
    if(state.locked||ui.reading)return
    let x=0,z=0
    if(stick?.moved){
      x=stick.x-stick.x0;z=stick.y-stick.y0
      const len=Math.hypot(x,z)||1,k=clamp((len-5)/40,0,1)/len
      x*=k;z*=k
    }
    for(const code of pressed){x+=keys[code][0];z+=keys[code][1]}
    if(x||z)return vec(x,0,z).clampLength(0,1).multiplyScalar(1.6).applyAxisAngle(vec(0,1,0),state.heading??state.yaw)
  }
  return {targetAt,velocity,reset,dispose(){events.forEach(fn=>fn());reset()}}
}
