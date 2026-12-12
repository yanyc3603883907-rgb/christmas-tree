import * as T from 'three'
import {vec,PI,sin,cos} from './studio.js'
import {seatMark} from './layout.js'

const smooth=T.MathUtils.smoothstep
const seat=vec(-3.057,.259,.054)
const rest=vec(-3.39,.535,-.337)
const flat=new T.Quaternion().setFromEuler(new T.Euler(PI/2,0,-.24))

// Run only the skeleton and room animation in preview. No gameplay triggers,
// simulated spills, haptics, reading overlay or progress changes.
export function evening(scene,actor,book,plan){
  const root=actor.root,p=root.position
  const chair=plan.nearest(vec(seatMark[0],0,seatMark[1]))
  const hearth=plan.nearest(vec(-1.65,0,-1.95))
  const read={a:'read',t:1,duration:Infinity,clone:book,o:{read:true},source:vec(),sourceRotation:new T.Quaternion()}
  const sit={a:'sit',t:1,duration:Infinity},warm={a:'warm'}
  let phase='read',time=0,path=[],leaving=false,weight=1,raised=1
  p.copy(seat);root.rotation.y=PI/2
  scene.add(book)
  for(let i=0;i<32;i++)actor.pose(1/60,false,read,false)
  actor.hold(read)
  function turn(yaw,dt){
    const d=yaw-root.rotation.y
    root.rotation.y+=Math.atan2(sin(d),cos(d))*(1-Math.exp(-dt*8))
  }
  function start(next){
    phase=next;time=0
    if(next==='out'||next==='back')path=plan(p,next==='out'?hearth:chair)
  }
  function update(dt){
    time+=dt
    let q=null,walking=false
    if(phase==='read'){
      q=read
      raised=Math.min(1,raised+dt/.62)
      if((leaving||time>8)&&raised>0)start('lower')
    }else if(phase==='lower'){
      raised=Math.max(0,raised-dt/.61)
      q=raised>.44?read:sit
      if(!raised)start('sit')
    }else if(phase==='sit'){
      q=sit
      if(leaving||time>4.6)start('rise')
    }else if(phase==='rise'){
      weight=Math.max(0,weight-dt/.5)
      q=weight?{a:'sit',t:1,duration:1.1}:null
      if(!weight)start(leaving?'ready':'out')
    }else if(phase==='out'||phase==='back'){
      const delta=path[0].clone().sub(p),dist=delta.length()
      turn(Math.atan2(delta.x,delta.z),dt)
      if(time>.29){
        walking=true
        if(dist<=dt*1.04)p.copy(path.shift())
        else p.addScaledVector(delta,dt*1.04/dist)
      }
      if(!path.length)start(phase==='out'?'warm':'settle')
    }else if(phase==='warm'){
      turn(2.69,dt)
      if(time>.38)q=warm
      if(time>7.5)start('back')
    }else if(phase==='settle'){
      turn(PI/2,dt)
      if(time>.44){
        q=sit
        weight=Math.min(1,weight+dt/.48)
        if(weight===1&&(leaving||time>3.5))start(leaving?'rise':'read')
      }
    }
    if(weight||phase==='rise'||q?.a==='sit'){
      p.lerpVectors(chair,seat,weight)
      p.y+=.045*sin(PI*weight)
    }
    if(phase==='ready')turn(.68,dt)
    actor.pose(dt,walking,q,false)
    if(raised){
      actor.hold(read)
      const f=1-smooth(raised,0,1)
      book.position.lerp(rest,f)
      book.position.y+=.067*sin(PI*f)
      book.position.z-=.137*sin(PI*f)
      book.quaternion.slerp(flat,f)
    }else{
      book.position.copy(rest);book.quaternion.copy(flat)
    }
  }
  return {update,get phase(){return phase},
    enter(){
      leaving=true
      if(!weight)start('ready')
    }
  }
}
