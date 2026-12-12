import * as T from 'three'
import {ease,mix,clamp,curve,soundArrival} from './time.js'
import {feedCamera} from './feeds.js'
import {gapAt} from '../vfx/hotstaging.js'
import {padCam,roadside,beachLongLens} from '../starbase/cameras.js'

const V=(...xyz)=>new T.Vector3(...xyz)
const vector=p=>p.isVector3?p:V(...p)
const half=Math.PI/2
const shipPin=38.955,boosterPin=64.88
const shipRail=112,boosterRail=110

export function stage(ctx,scene,camera,base,v,fx,bay,sky){
  const {booster:b,ship:s,group:g}=v
  const fill=new T.HemisphereLight(0xc2dbff,0x776453)
  const key=new T.DirectionalLight(0xffecd7)
  const warm=new T.PointLight(0xff9e4e,0,120)
  scene.add(fill,key,warm,camera)
  // A silhouette is enough for the rough wet-soil reflection.
  const reflection=new T.Mesh(new T.CylinderGeometry(4.5,4.5,1,12),new T.MeshBasicMaterial({color:0x737981}))
  reflection.visible=false
  scene.add(reflection)
  function mirror(){
    const h=b.visible?s.visible?124.4:72.3:52.1
    reflection.scale.y=h
    reflection.position.copy(g.position);reflection.position.y+=h/2
    reflection.visible=true
    g.visible=false
    try{base.prepare(scene,camera)}
    finally{g.visible=true;reflection.visible=false}
  }
  const ground=base.group.getObjectByName('Boca Chica tidal flats')
  let calm=false,port=false,shake=0,lastArm=''
  function look(eye,target,fov,roll=0,near=.24){
    camera.position.copy(vector(eye))
    camera.up.set(0,1,0)
    camera.lookAt(vector(target))
    camera.rotateZ(roll)
    camera.near=near;camera.fov=fov
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  function shot(state,dt){
    const {act,t,hud}=state
    port=camera.aspect<1
    calm=ctx.settings().reducedMotion
    const time=calm?0:t
    const met=hud?.met
    state.lens=0;state.downlink=false;state.guide=null;state.warp=null;state.bloom=.24;state.exposure=1
    const live=act==='preview'
    const hangar=act==='megabay'||act==='arrival'
    state.space=act==='orbit'||act==='staging'||act==='liftoff'&&t>=24||
      act==='catch'&&t<27||act==='reentry'&&t<46
    const site=!hangar&&!state.space
    const dawn=act==='countdown'?ease(t,0,32):['catch','reentry','end','liftoff'].includes(act)?1:0
    base.setTimeOfDay(state.space?'space':dawn)
    base.group.visible=site||hangar
    ground.visible=!hangar
    base.megaBay.visible=hangar
    base.sun.visible=!hangar
    scene.environment=hangar?bay.env:base.environment
    scene.environmentIntensity=hangar?1.18:state.space?.93:mix(.36,.66,dawn)
    key.position.set(-52,31,-35)
    if(hangar)key.position.set(-60,65,16)
    key.color.setHex(hangar?0xe1efff:0xffebd2)
    key.intensity=hangar?.92:state.space?3:mix(.19,.54,dawn)
    fill.intensity=hangar?1.15:state.space?.54:mix(.27,.46,dawn)
    warm.position.set(13,25,-12);warm.color.setHex(0xff9e4e)
    warm.intensity=site?1350*(1-dawn):0
    shake=0
    let rail=61,open=.83,swing=0,qd=1,water=0,air=0,limb=.08,roll=.11,day=0
    let frost=0,heat=0,flap=0,fin=0,angles=null
    g.scale.setScalar(1)
    g.position.set(0,site?20:0,0)
    g.rotation.set(0,site?half:0,0)
    b.position.set(0,0,0);b.rotation.set(0,0,0)
    s.position.set(0,72.3,0);s.rotation.set(0,0,0)
    b.visible=s.visible=true
    v.openPayloadDoor(0)
    fx.start()
    if(live){
      s.visible=false
      rail=108
      open=.38
      look([-850,13,-2810],port?[-16,58,0]:[-58,56,0],port?4.5:4.12,0,38)
      state.warp=V(-31,71,0)
      state.bloom=.47
      state.exposure=1.01
    }else if(hangar){
      bay.show(state,look)
    }else if(act==='rollout'){
      if(t<8){
        s.visible=false
        look([71-time*2.1,2.3,-92],[-10,39,0],port?57:47)
      }else{
        const lift=ease(t,8,16), stack=ease(t,21,27.7)
        swing=1.29*(1-ease(t,16,20.96))
        rail=mix(76,133.95,lift)-stack*(133.95-92.3-shipPin)
        open=ease(t,27.8,30)*.67
        const x=14.8*(Math.cos(swing)-1),z=-14.8*Math.sin(swing)
        s.position.set(-z,rail-shipPin-20,x)
        s.rotation.y=swing
        warm.position.set(34,111,12);warm.color.setHex(0xffddb6);warm.intensity=1780
        fill.intensity=.36
        if(t<20.8)look([140+time*.81,146,52],[-6,76+lift*22,-10],port?49:41)
        else look([-9.8,139,-15.75],[0,98,1],47,-.17,.12)
      }
    }else if(act==='decorate'){
      qd=0
      const n=[0,9,21,32,44].filter(a=>a<=t).length-1
      if(n>state.step){state.step=n;state.mark=[0,9,21,32,44][n]}
      const k=state.step,lag=ease(t-state.mark,.3,2.6)
      const targets=[50,66,85,138,138]
      const height=k<1?50:mix(targets[k-1],targets[k],lag)
      const pull=ease(t,44.6,50)
      const rise=height+2*Math.sin(time*.26)
      const eye=V(-9,rise+4,-28).lerp(V(-84,7,-316),pull)
      const aim=V(0,rise,0).lerp(V(-12,69,0),pull)
      look(eye,aim,mix(43,31,pull))
      warm.position.set(6,rise+3,-10)
      warm.intensity=mix(31,660,pull)
      state.bloom=.22
      state.exposure=1.04
    }else if(act==='countdown'){
      frost=ease(t,0,28)
      qd=ease(t,38,41.8)
      water=ease(t,32,35)
      fx.use('mist',t,{rate:ease(t,0,6)})
      if(water)fx.use('steam',met,{water,ambient:1})
      if(t<8){
        const cut=calm?1:ease(t,0,5.4)
        look(V(-84,7,-316).lerp(V(-34,56+time*2,-108),cut),
          V(-12,69,0).lerp(V(0,68+time*2,0),cut),mix(31,36,cut))
      }
      else if(t<27.5)look([-112,5,-342],[-12,67,0],29)
      else if(t<32)look([-259,172,316],[-2,64,0],30)
      else if(t<39)look([1480,6.25,-5280],[-17,70,0],2.18,0,40)
      else look([14,4,-51],[0,26,0],49)
      state.exposure=mix(1.04,.94,dawn)
      state.bloom=mix(.22,.145,dawn)
    }else if(act==='liftoff'){
      frost=1-ease(met,6,115)
      const alt=hud.b[1]*1000
      const y=site?alt+20:0
      g.position.y=y
      water=1-ease(t,9,19)
      fx.use('main',met,{altitude:alt,count:33,light:1,brightness:mix(1,1.14,ease(t,5,10))})
      if(site){
        fx.use('steam',met,{water:1,power:1.12,ambient:1.26,jet:y})
        if(t<3)fx.use('sparks',t)
        if(t<1.9)fx.use('mist',t,{rate:1-ease(t,0,1.9)})
        state.exposure=.84-.26*(1-ease(t,0,1.3))
        state.bloom=t<2?.065:.15
        if(t<1.9){
          const p=padCam()
          look(p.from,p.to,p.fov,0,p.near)
          shake=t>soundArrival.pad?.0018:0
        }else if(t<5.8){
          const p=roadside()
          look(p.from,[-12+.18*Math.sin(time*2),68+alt*.51+.24*Math.sin(time*2.6),0],60)
          shake=t>soundArrival.road?.0015:0
        }else if(t<9.2){
          look([-227,191,381],[-8,63+alt*.67,0],35)
        }else{
          const p=beachLongLens()
          const widen=ease(t,11,21)
          look(p.from,[-9,y+12-113*widen,0],3.75+3.03*widen,0,120)
          state.warp=V(0,y,0)
          shake=t>soundArrival.beach?.000094:0
        }
      }else{
        const pitch=ease(t,24,68)
        air=mix(.97,.11,pitch)
        g.rotation.z=-.13-.93*pitch
        g.position.copy(V(0,-68,0).applyQuaternion(g.quaternion))
        if(t<36)look([47,0,544],[0,-4,0],24,-.02)
        else if(t<45)look([47,16,-70],[-3,1,0],port?56:32,.07)
        else if(t<55)look([11,-64,44],[-33,-52,0],55,.32)
        else look([5,0,530],[0,0,0],19,port?.83:0)
      }
    }else if(act==='staging'){
      const age=t-10, gap=gapAt(age*.64)
      const a=1.03,tip=ease(t,13.6,20)*2.84
      air=.084
      g.rotation.z=-a
      g.rotateY(Math.PI-.35)
      g.position.copy(V(0,-70,0).applyQuaternion(g.quaternion))
      s.position.y+=gap
      b.rotation.z=tip
      b.position.copy(V(0,-36,0).applyQuaternion(b.quaternion)).add(V(0,36,0))
      fx.use('main',t+151,{altitude:71000,count:t<5?33:3,light:.28})
      if(age>=0&&age<3.6)fx.use('sep',age*.64,{gap})
      if(age>=3.6)fx.use('upper',age,{altitude:71000,count:6,throttle:1,brightness:.78})
      if(t<7)look([0,1,563],[0,0,0],17,port?.87:0)
      else if(t<13.6)look([4,2,98],[0,0,0],port?52:32,-.08)
      else look([0,0,587],[14,8,0],mix(17,22,ease(t,14,20)),port?.89:0)
    }else if(act==='catch'){
      s.visible=false
      const p=state.landing
      fin= .23*ease(t,11,17)*(1-ease(t,37,46))
      if(t<27){
        air=.09+.82*ease(t,13,27)
        g.rotation.z=1.81*(1-ease(t,8,21))+.09
        g.position.copy(V(0,-36,0).applyQuaternion(g.quaternion))
        if(t<12.8)fx.use('return',met-165)
        if(t<13)look([18,30,-415],[0,0,0],17)
        else if(t<22)look([15,37,36],[0,10,0],56,.25)
        else look([60,-344,530],[0,0,0],20)
      }else{
        const hit=boosterRail-boosterPin
        rail=boosterRail
        if(!p){
          const decel=curve(t,[[27,1940],[31,610],[33,249],[34,184]])
          g.position.set(mix(16,-4.4,ease(t,27,34)),hit+decel,0)
          fx.use('land',met-389,{height:g.position.y})
          look([-89,15,-788],[0,g.position.y+20,0],mix(17,10,ease(t,28,34)),0,12)
        }else{
          const hard=p.result==='HARD CATCH'
          const bump=hard?1.04:p.result==='CATCH OFFSET'?.29:.056
          const wave=calm?0:bump*Math.exp(-p.after*4)*Math.sin(p.after*19)
          rail-=wave
          g.position.set(-p.x,hit+p.h-wave,0)
          open=.68*ease(p.h,0,17)
          if(p.power>0){
            fx.use('main',p.age+1,{count:3,altitude:g.position.y,throttle:.56+.44*p.power,brightness:1.16,light:1})
            state.warp=g.position.clone()
          }
          if(p.result){
            fx.use('vent',p.after,{rate:ease(p.after,0,.61)*(1-ease(p.after,2.6,5))})
            if(hard&&p.after<1)fx.use('contact',p.after)
            shake=calm?0:bump*.009*Math.exp(-p.after*5)
          }
          // Track both pins and the exhaust until the very last metres.
          // Tighten on the rail, then hold the horizon through the impact.
          const close=1-ease(p.h,4,32)
          const dist=119+.95*p.h-50*close
          const aim=V(-5,84+p.h*.62+22*close,0)
          look(aim.clone().add(V(-.38*dist,.36*dist,-dist)),aim,
            (port?56:46)-close*(port?0:14),0,1)
        }
      }
    }else if(act==='orbit'){
      b.visible=false;s.position.y=0
      v.openPayloadDoor(ease(t,.6,4)*(1-ease(t,22,28)))
      const drift=calm?1:ease(t,3,21)
      const az=state.yaw+.54-.37*drift
      const reach=port?Math.max(104,49/camera.aspect):mix(38,87,drift)
      const aim=V(port?-15:mix(-3,-12,drift),mix(35.6,26,drift),-6)
      look(aim.clone().add(V(reach*Math.sin(az),-4+state.tilt*32,-reach*Math.cos(az))),aim,port?69:42,-.07)
      limb=.15+.07*drift;roll=-.14
      state.bloom=.32
      state.exposure=1
      key.intensity=1.52
      key.position.set(-86,59,-21)
      scene.environmentIntensity=.91
      fill.intensity=.35
    }else if(act==='reentry'&&t<46){
      b.visible=false;s.position.y=0
      const e=state.entry,k=1-ease(t,38,41)
      const stress=e.stress*k
      const pitch=e.pitch*k*Math.PI/180,bank=e.roll*k*Math.PI/180
      const dx=e.stickX*k*.31,dy=e.stickY*k*.29
      const angle=x=>clamp(.36+x,.035,.88)
      angles={fwdL:angle(dy+dx),fwdR:angle(dy-dx),aftL:angle(-dy+dx),aftR:angle(-dy-dx)}
      heat=ease(t,1,13)*(1-ease(t,32,45))
      shake=.00035+.009*stress
      fx.use('heat',t,{heat:heat*(1.67+stress*.96),stress,metal:ease(t,4,19)*(1-ease(t,30,49))*(.54+.48*stress)})
      heat*=.33+.48*ease(t,23,34)
      key.intensity=1.16;state.exposure=.82;state.bloom=.27
      day=ease(t,18,42)
      limb=-.42+.76*day;roll=.27*Math.sin(time*.079)
      // Exterior cameras see the pitch and bank about the centre of mass.
      // In a fixed hull camera only the limb and the control surfaces move.
      if(t<15||t>=29){
        g.rotation.set(pitch,bank,0,'YXZ')
        g.position.copy(V(0,-26,0).applyQuaternion(g.quaternion)).y+=26
      }else{
        roll+=bank
        limb-=pitch*.9
      }
      if(t<15)look([-47,39,38],[0,27,0],port?62:34,port?.12:1.33)
      else if(t<24){
        look([-6.5,19,3.3],[-4,42,10],49,-.86,.06)
        if(port){
          // Keep the tile-to-plasma boundary just left of centre on a narrow gate.
          camera.rotateY(.177)
          camera.updateMatrixWorld()
        }
      }
      else if(t<29)look([13,48,10],[2,13,1],61,-.74)
      else if(t<38)look([25,36,54],[0,25,0],port?60:33,port?.09:1.32)
      else look([-69,26,40],[0,23,0],40,port?.34:1.36)
    }else{
      const age=act==='end'?8+t:t-64
      const x=act==='end'?72:t
      const flip=1-ease(x,52,56.7)
      const height=curve(x,[[46,2600],[50,940],[54,600],[59,210],[63,77],[64,shipRail-shipPin]])
      b.visible=false;s.position.y=0
      g.rotation.set(flip*1.41,half,0,'YXZ')
      g.position.set(70*flip,height,0)
      rail=shipRail;open=.85*(1-ease(x,60.3,63.94))
      heat=.24*(1-ease(x,46,59))
      flap=flip*.48
      if(x>=50&&x<64)fx.use('upper',x-50,{count:hud.sn,throttle:1,altitude:height,brightness:.99})
      if(age>=0&&age<14)fx.use('residual',age,{rate:ease(age,0,1)*(1-ease(age,6,14))},height+5)
      if(x<57)look([14,height-55,-262],[35*flip,height+12,0],port?37:26)
      else if(act==='reentry')look([-108,83,-202],[-8,94+Math.max(0,height-82)*.85,0],26)
      else{
        const dolly=ease(time,0,14)
        look([-258-47*dolly,99,-228],port?[-12,74,0]:[38,75,-39],mix(25,27,dolly))
      }
    }
    if(state.feed){
      shake=feedCamera(state,camera,v,look)??shake
      if(state.downlink){air=0;day=.94;limb=1.21;roll=.32}
      if(state.feed.manual&&state.feed.index!==2)state.warp=null
    }
    if(shake&&!calm){
      camera.rotateX(shake*(Math.sin(t*66)+.6*Math.sin(t*113)))
      camera.rotateY(shake*Math.sin(t*49))
      camera.updateMatrixWorld()
    }
    if(site){
      const pose=[rail,open,swing,qd].join('/')
      if(pose!==lastArm){
        base.setChopsticks({height:rail,open,swing})
        base.setQDArm(qd)
        lastArm=pose
      }
      base.setDeluge(water)
    }
    v.setFlaps(angles||{fwdL:flap,fwdR:flap*.94,aftL:flap*.76,aftR:flap*.8})
    const a=state.landing?state.landing.fin*ease(state.landing.h,1.4,5):null
    v.setGridFins(a!=null?[a,-a,a*.6]:[fin*Math.sin(t),fin*Math.sin(t+.7),fin*Math.cos(t)])
    v.setFrost(frost,frost*.96);v.setHeat(heat)
    sky.update(state,camera,state.pixels,air,limb,roll,day)
    if(state.space){
      // The low-altitude rising and returning shots still see dawn below.
      const atmosphere=ease(air,.17,.98)
      if(atmosphere>0)scene.environment=base.aloft(atmosphere*.78)
    }else{
      base.traffic.visible=live
      if(live)base.traffic.position.x=134-(t%54)*11.4
      const clouds=act==='countdown'?54+t+dawn*175:act==='liftoff'?271+t:
        act==='catch'?590+t:act==='reentry'?850+t:act==='end'?922+t:t
      base.update(dt,t,camera,clouds)
      if(site)mirror()
      if(hangar)scene.environment=bay.env
    }
    g.updateMatrixWorld(true)
  }
  shot.dispose=()=>{reflection.material.dispose();reflection.geometry.dispose()}
  return shot
}
