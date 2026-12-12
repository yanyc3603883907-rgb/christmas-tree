import {Vector3} from 'three'
import {padCam,beachLongLens,towerCam} from '../starbase/cameras.js'
import {ease,soundArrival} from './time.js'

const names=['PAD','LONG LENS','TOWER','ONBOARD']
const V=(...p)=>new Vector3(...p)
export function broadcast(s){
  return s.act==='countdown'&&s.t>=32 || s.act==='liftoff'||s.act==='staging'
}
// Continuous edit time across the three reels, independent of mission clock speed.
const stamp=s=>s.t+(s.act==='countdown'?-42:s.act==='liftoff'?0:68)
function program({act,t}){
  if(act==='countdown')return [t<39?2:1]
  if(act==='staging')return t<7||t>=13.6?[2]:[4,'STAGE SEP']
  if(t<1.9)return [1]
  if(t<5.8)return [1,'ROADSIDE']
  if(t<9.2)return [3,'AERIAL']
  if(t<36||t>=55)return [2]
  return [4,t<45?'TRACKING':'MAX-Q']
}
export function select(s,step){
  if(!broadcast(s))return
  const index=s.feed?.manual?s.feed.index:program(s)[0]
  s.override={index:1+(index-1+step+4)%4,at:stamp(s)}
  tune(s)
}
export function tune(s){
  if(!broadcast(s)){s.override=s.feed=null;return}
  const now=stamp(s)
  if(s.override&&now-s.override.at>=8)s.override=null
  const [index,extra]=s.override?[s.override.index]:program(s)
  const name=extra?'AUTO · '+extra:'CAM '+index+' · '+names[index-1]
  const manual=!!s.override
  const cut=s.feed?.name===name&&manual===s.feed.manual?s.feed.cut:now
  s.feed={index,manual,name,cut,flash:1-ease(now-cut,0,.55),extra}
}

// Preserve the original programme when the operator releases the switcher.
// Above the atmosphere use the same moving origin as the long tracking shots.
export function feedCamera(s,camera,v,look){
  const {index,manual,extra}=s.feed
  const {t,space,hud}=s
  const y=v.group.position.y
  const staging=s.act==='staging'
  const port=camera.aspect<1
  if(!manual&&extra)return
  if(index===4){
    const ship=staging&&t>=10
    const frame=ship?v.ship:v.booster
    frame.updateWorldMatrix(true,false)
    const local=(x,h,z)=>V(x,h,z).applyMatrix4(frame.matrixWorld)
    const h=ship?26:37
    // The optical axis and image vertical are bolted to the same stage.
    look(local(6.4,h,-1.4),local(port?7:14,0,-3),port?90:69,0,.09)
    camera.up.copy(V(0,0,1).transformDirection(frame.matrixWorld))
    camera.lookAt(local(port?7:14,0,-3))
    camera.updateMatrixWorld()
    s.lens=2
    if(space){s.downlink=true}
    return hud.met>=0?.0036:.00036
  }
  if(index===2){
    if(manual){
      const p=beachLongLens()
      if(space){
        look([124,-342,-1350],[0,0,0],(staging?8.8:7.7)*(port?1.72:1),0,48)
      }else{
        const rise=ease(y,24,230)
        look(p.from,[-14+rise*14,y+56-67*rise,0],2.08+rise*1.83,0,55)
      }
    }
    s.warp=space?V(0,0,0):V(0,y,0)
    return hud.met>soundArrival.beach?.000082:0
  }
  if(index===1)s.lens=1
  if(!manual)return
  const tower=index===3
  const p=tower?towerCam():padCam()
  if(space){
    look(tower?[-510,-398,231]:[85,-644,-218],[0,0,0],(tower?14:12)*(port?1.73:1),tower?-.12:.05,10)
  }else if(tower){
    const rise=ease(y,20,137)
    look([-9.8,p.from[1]+3,-15.75],[0,96+rise*(y-74),1],Math.max(1.1,58/(1+Math.max(0,y-120)/68)), -.17,.16)
  }else{
    look(p.from,[-2.4,y+6,0],Math.max(3,87/(1+(y-20)/46)),0,p.near)
  }
  return hud.met>(tower?.4:soundArrival.pad)?.0017:0
}
