import * as T from 'three'
import {bounds} from './layout.js'
import {vec,clamp,sin,cos,PI} from './studio.js'

const floor=[0,0,8.66,6.61,0]
const sofa=[-3.485,.25,.635,2.36,.503]
const shelves=Array.from({length:4},(_,i)=>[-3.346,-3.15,1.882,.536,.8715+.377*i])
const surfaces=[sofa,bounds[4],bounds[7],bounds[6],bounds[2],...shelves,floor]
const height=(x,z)=>Math.abs(x+1.043)<2.335&&Math.abs(z-.263)<1.979?.009:0
const quat=y=>new T.Quaternion().setFromAxisAngle(vec(0,1,0),y)
const horizontal=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const gift=o=>o?.id.startsWith('gift')
const ball=o=>o?.rigid?.[3]==='ball'

export function handling({items,state,actor,phys,walk,face,ui,ctx,quests}){
  const pos=actor.root.position
  let lift,move,request
  const hooks=[[-.96,.75],[-.08,.712],[.79,.89],[-1.42,1.47],[1.55,1.54]]
    .map(([a,y])=>vec(1.33+sin(a)*(1.19-y*.37),y,-2.025+cos(a)*(1.19-y*.37)))
  function pickup(o){
    if(o.archived){
      o.extract(true);phys.borrowVolume(o);o.archived=false
    }
    if(o.support){o.support.bow.visible=true;o.support.above=null;o.support=null}
    if(o.above){o.above.support=null;o.above.body.wakeUp();o.above=null;o.bow.visible=true}
    if(o.hook){o.hook.busy=false;o.hook=null;o.thread.visible=false}
    o.stand=null
    o.body.setEnabled(false)
    if(o.shadow)o.shadow.visible=false
    state.held=o;state.frameGifts=!!o.name&&horizontal(pos,vec(1.33,0,-1.18))<2.72
    lift={t:0,from:o.node.position.clone(),q:o.node.quaternion.clone()}
    state.manual=true;state.yaw=state.heading??state.yaw;state.pitch=Math.max(.38,state.tilt??state.pitch)
    ctx.haptic(8)
  }
  function release(o){
    state.frameGifts=false;state.held=null;lift=move=request=null
    o.node.scale.setScalar(1)
  }
  function flick(x,z,speed,yaw){
    const o=state.held
    if(!o||move)return
    const dir=vec(x*cos(yaw)+z*sin(yaw),0,z*cos(yaw)-x*sin(yaw))
    const impulse=dir.clone().multiplyScalar(clamp(speed*2.5,1.75,5.6))
    impulse.y=1.23+Math.min(1.54,speed*.82)
    const p=pos.clone().addScaledVector(dir,.265+Math.hypot(o.rigid[0],o.rigid[2])*.5)
    p.y=Math.max(.89,o.node.position.y)
    // Start the flight outside the kinematic capsule, even for a backward swipe.
    if(bounds.some(([x,z,w,d,h,base=0])=>base<p.y&&h>p.y-o.rigid[1]/2&&Math.abs(p.x-x)<w/2+.12&&Math.abs(p.z-z)<d/2+.12)){
      p.copy(o.node.position);p.y+=.23
    }
    p.x=clamp(p.x,-4.11,4.11);p.z=clamp(p.z,-3.13,3.13)
    walk(pos.x,pos.z)
    release(o);phys.place(o,p,actor.root.quaternion,impulse)
    ctx.haptic(9)
  }
  function placeHit(ray,item,hit){
    const o=state.held
    const self=ray.intersectBox(new T.Box3().setFromCenterAndSize(pos.clone().add(vec(0,.78,0)),vec(.39,1.54,.39)),vec())
    if(self&&(!hit||ray.origin.distanceTo(self)<ray.origin.distanceTo(hit)))return {self:true}
    const special=quests?.target(o,item,hit)
    if(special)return special
    if(ball(o)&&item===items.tree){
      const hook=hooks.filter(h=>!h.busy).sort((a,b)=>a.distanceTo(hit)-b.distanceTo(hit))[0]
      if(hook)return {point:hook,hook}
    }
    if(gift(o)&&gift(item)){
      while(item.above)item=item.above
      const p=item.node.position.clone()
      p.y+=item.rigid[1]/2+o.rigid[1]/2
      return {point:p,base:item}
    }
    let best=Infinity,result
    for(const surface of surfaces){
      const [x,z,w,d,y]=surface
      const p=ray.intersectPlane(new T.Plane(vec(0,1,0),-y),vec())
      if(!p||Math.abs(p.x-x)>w/2||Math.abs(p.z-z)>d/2)continue
      const dist=ray.origin.distanceTo(p)
      if(dist<best){best=dist;result={point:p,surface}}
    }
    if(item===items.sofa&&result?.surface!==sofa)return {surface:sofa,point:hit}
    if(item?.read&&item.node.position.z< -2.8)return {surface:[...shelves].reverse().find(s=>s[4]<hit.y)||shelves[0],point:hit}
    return result
  }
  function vacant(o,point,surface){
    const [cx,cz,w,d,y]=surface,[a,b,c]=o.rigid
    if(a>w||c>d||shelves.includes(surface)&&b>.319)return
    const blocks=[]
    for(const item of Object.values(items)){
      if(item===o||item.finished||!item.node.visible||item.marker)continue
      if(!item.rigid&&!item.archived&&!item.culture&&!['puzzle','pot','sink','bowl','cat'].includes(item.id))continue
      const p=item.node.localToWorld(vec(...item.offset||[0,0,0]))
      const [iw,ih,id]=item.rigid||item.region
      if(p.y+ih/2<y+.002||p.y-ih/2>y+b+.012)continue
      blocks.push([p.x,p.z,(a+iw)/2+.014,(c+id)/2+.014])
    }
    if(surface===floor){
      for(const [x,z,w,d,,bottom] of bounds)if(!bottom)blocks.push([x,z,(a+w)/2+.01,(c+d)/2+.01])
    }
    if(surface===sofa)blocks.push([-3.5,.738,1,.3+c/2])
    if(surface===bounds[2])blocks.push([cx,cz,.17+a/2,.17+c/2])
    if(surface===bounds[6])blocks.push([4,.39,.28+a/2,.26+c/2])
    if(surface===bounds[7])blocks.push([2.966,1.815,.29+a/2,.2+c/2])
    for(let i=0;i<=18;i++)for(let j=0;j<=i*6;j++){
      const angle=j*2.4
      const x=clamp(point.x+.05*i*sin(angle),cx-(w-a)/2,cx+(w-a)/2)
      const z=clamp(point.z+.05*i*cos(angle),cz-(d-c)/2,cz+(d-c)/2)
      if(blocks.some(([X,Z,A,C])=>Math.abs(x-X)<A&&Math.abs(z-Z)<C))continue
      if(surface===floor&&Math.hypot(x-pos.x,z-pos.z)<.26+Math.max(a,c)/2)continue
      return vec(x,(y||height(x,z))+b/2,z)
    }
  }
  function send(hit){
    if(!hit||hit.wait||move)return
    if(hit.self){
      const p=pos.clone().addScaledVector(vec(0,0,1).applyQuaternion(actor.root.quaternion),.58)
      hit={point:p,surface:floor,here:true}
    }
    const {point:p}=hit
    walk(p.x,p.z,null,hit.here?Infinity:.68)
    request=hit
  }
  function update(dt,arrived){
    const o=state.held
    if(!o)return
    if(arrived&&request&&!move){
      const r=request;request=null
      const dest=r.surface?vacant(o,r.point,r.surface):r.point
      if(!dest){ui.whisper('这里放不下。');return}
      face(dest)
      move={...r,dest,t:0,from:o.node.position.clone(),q:o.node.quaternion.clone(),scale:o.node.scale.x}
    }
    if(move){
      const q=move
      const k=T.MathUtils.smootherstep(q.t+=dt,0,.55)
      const end=q.rotation||quat(q.base?.node.rotation.y||0)
      actor.carry(o,1-k)
      o.node.position.lerpVectors(q.from,q.dest,k)
      o.node.position.y+=sin(PI*k)*.142
      o.node.quaternion.copy(q.q).slerp(end,k)
      o.node.scale.setScalar(q.scale+(1-q.scale)*k)
      if(k>=1){
        release(o)
        if(q.base){o.support=q.base;q.base.above=o;q.base.bow.visible=false}
        if(q.hook){
          o.hook=q.hook;q.hook.busy=true
          o.thread.rotation.y=Math.atan2(q.dest.x-1.33,q.dest.z+2.025)
          o.thread.visible=true
        }
        else if(!q.finish?.())phys.place(o,q.dest,end)
        ctx.haptic(6)
      }
      return
    }
    const k=T.MathUtils.smootherstep(lift.t+=dt,0,.51)
    const hand=actor.carry(o,k)
    o.node.position.lerpVectors(lift.from,hand.position,k)
    o.node.position.y+=.102*sin(PI*k)
    o.node.quaternion.copy(lift.q).slerp(actor.root.quaternion,k)
    o.node.scale.setScalar(1+(hand.scale-1)*k)
  }
  state.placeHit=placeHit
  return {pickup,send,flick,update,cancel(){request=null},get busy(){return !!move}}
}
