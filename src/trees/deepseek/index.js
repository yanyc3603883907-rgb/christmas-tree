import {particles,lights} from './particles.js'
import {trench} from './trench.js'
import {fauna} from './life.js'
import {overlay,controls} from './interface.js'
import {hydrophone} from './audio.js'
import * as T from 'three'
import {V,clamp,smooth,sin,cos} from './geometry.js'
import {ocean} from './ocean.js'
import {humpback} from './vessels.js'
import {submarine} from './submersible.js'

const bottom=10909
const jumps={seabed:bottom,chain:1590,prism:107,prismOff:107,angler:2140,lantern:1070,squid:3130,sounding:5250,echo:270,backlit:270,bow:42,aft:42,skin:270,comb:107,sub:12,cloud:3130,thought:4000,landing:bottom,reverse:bottom,surface:0,entry:0,water:2,sun:9,whale:14,twilight:270,midnight:1280,dark:1280,jelly:1280,sonar:1280,trail:2960,fall:5250,vent:bottom,tree:bottom}
export default {id:'deepseek',supportsPreview:true,async mount(ctx){
  ctx.progress(.1)
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(43,1,.04,260)
  const sea=ocean(ctx,scene), {u}=sea, whale=humpback(scene,sea), sub=submarine(scene,sea)
  const params=ctx.params
  let idleClock=0,rendered=false,preview=ctx.mode==='preview',act=params.get('act')||'',depth=0
  let t=0,elapsed=0,entry=preview?0:1,paused=false,freeze=false
  let lamp=1,lit=true,move=0,drift=0,speed=0,reply=0,pulse=-10
  const target=V(), dir=V()
  const fx=particles(scene,sea,ctx.quality),glows=lights(scene,sea,640)
  const sound=hydrophone(ctx.audio),ui=overlay(ctx)
  ctx.progress(.48)
  const floor=trench(scene,sea,glows,fx.smoke,ctx.quality==='low')
  const life=fauna(scene,sea,glows,sound)
  let finish=-1,complete=false,steer=0,started=false,advised=false,farSong=27
  const pingRing=new T.Mesh(new T.RingGeometry(.985,1.015,240),sea.shader(
    'varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    `varying float r;void main(){
     float delta=abs(r-1.)/max(fwidth(r),.0001);
     gl_FragColor=vec4(.36,.79,.92,(.38*exp(-delta*delta*1.8)+.048*exp(-delta*.42))*(1.-smoothstep(4.,15.,pulse)));
    }`,{transparent:true,depthWrite:false,side:T.FrontSide}))
  scene.add(pingRing)
  const input=controls(ctx,()=>!preview&&!paused,tap,toggle)
  function toggle(){
    lit=!lit;sound.note(lit?523:392);ctx.haptic(7)
  }
  function tap(x,y){
    pulse=0;u.origin.value.copy(sub.root.position);sound.ping()
    const ray=new T.Raycaster()
    ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera)
    if(whale.root.visible&&ray.intersectObject(whale.root,true).length)reply=1
    for(const a of life.animals){
       if(a.root.visible&&ray.intersectObject(a.root,true).length)life.trigger(a)
    }
  }
  function go(name){
    act=name;rendered=false
    depth=T.MathUtils.clamp(jumps[act]??(Number(act)||0),0,bottom)
    entry=preview?0:act==='entry'?.49:1
    lit=!['seabed','prismOff','chain','backlit','echo','sounding','dark','jelly','trail','tree'].includes(act)
    if(params.has('lamp'))lit=params.get('lamp')!=='0'
    if(act==='cloud')lit=false
    lamp=+lit;speed=0;move=0;steer=0;ui.reset()
    finish=depth===bottom?(act==='tree'?11:act==='vent'||act==='reverse'?0:1):-1
    elapsed=0;drift=depth*.008
    pulse=({sonar:9.12,seabed:8.8,sounding:9.1,echo:10.5})[act]??-10
    life.reset(Number(params.get('lights'))||(act==='trail'?11:act==='tree'?15:0))
    if(act==='thought'||act==='landing'||act==='10909'||[4000,1000,200].includes(depth))ui.think(depth,Math.round(depth/144))
    if(pulse>=0)u.origin.value.set(3.3,act==='seabed'?-3.045:-.78,act==='seabed'?2.1:1.9)
    if(params.has('time')){t=Number(params.get('time'));freeze=true}
    
  }
  go(preview?'surface':params.get('depth')||act)
  function resize(w,h){
    rendered=false;camera.aspect=w/h
    sea.resize()
  }
  function render(dt=0,draw=true){
    const e=entry, under=smooth(.34,.52,e), cut=sin(Math.PI*e)
    const portrait=clamp((1.54-camera.aspect)/1.12)
    const far=12+portrait*7
    const heave=.059*sin(t*1.25)
    const tide=-1.71+e*4.5+Math.min(35,depth*.83)
    const sign=smooth(550,760,depth)
    camera.fov=43+portrait*24+cut*15
    camera.position.set(0,heave,far)
    target.set(0,-1.2+e*1.42+cut*4.0,0)
    const s=sub.root, w=whale.root
    const sx=(3.3+move)*(1-.48*portrait)
    s.position.set(sx,-1.76+.98*e+.087*sin(t*1.3),1.9)
    s.rotation.set(.067*cos(t),.21+.035*sin(t*.47),.052*sin(t*1.25)+.06*speed)
    s.scale.setScalar(.37+.025*e)
    const dock=smooth(10740,bottom,depth)
    if(dock>0){
      target.y-=.71*dock
      camera.position.y+=.63*dock
      s.position.lerp(dir.set(3.3*(1-.33*portrait),-3.75+1.785*.395,2.1),dock)
      s.rotation.x*=1-dock;s.rotation.z*=1-dock
    }
    const phase=t%32
    const breath=(1-smooth(2.3,8,phase))+smooth(26,32,phase)
    w.visible=depth<850
    w.position.set(-4.75+2.23*e+.71*cos(t*.31)-sign*4,
      (-6.2+4.07*breath)*(1-e)+e*(.83+.39*sin(.66*t))+sign*10,-15+8.9*e-sign*9)
    w.rotation.set(-.16*e+.064*sin(.64*t),-.29*e+.11*sin(.44*t),e*(.045+.078*sin(t*.65)-sign*.61)-(1-e)*.14)
    whale.animate(t,sin(reply*Math.PI))
    u.source.value.copy(s.localToWorld(V(-3.37,.57,0)))
    const scan=smooth(75,225,depth)*(1-smooth(505,720,depth))
    u.axis.value.set(-1,-.18+.14*sin(.67*t),-.62).normalize()
    u.axis.value.lerp(dir.set(Math.min(u.source.value.x-5.5,-6.75+2.45*sin(.74*t)),.3+.76*sin(.88*t),-4.2).sub(u.source.value).normalize(),scan).normalize()
    const combAim=smooth(70,95,depth)*(1-smooth(126,159,depth))
    u.axis.value.lerp(dir.set(Math.min(-4.03,u.source.value.x-3.4),(depth-107)/24,-.24).sub(u.source.value).normalize(),combAim).normalize()
    if(act==='whale'){
      camera.position.set(-5,.5,2.3);target.set(-6.6,.53,-5);camera.fov=38
    }
    if(act==='water'){
      camera.position.set(0,0,12);target.set(-3,10,5);camera.fov=74
    }
    if(['sub','bow','aft'].includes(act)){
      const eye={sub:[-3.8,1.28,4.3],bow:[-5.55,.21,1.21],aft:[4.75,1.56,3.42]}[act]
      camera.position.copy(s.localToWorld(V(...eye).divideScalar(s.scale.x)))
      target.copy(s.position);camera.fov=30
    }
    if(act==='seabed'){camera.position.set(3,6.4,10);target.set(.08,-1.46,-.23);camera.fov=51}
    if(act==='sounding'){camera.position.set(1.8,2.3,11);target.set(-.68,-1.05,-1.2)}
    if(act==='skin'){camera.position.set(-5.4,-.16,2.93);target.set(-5.9,.58,-4.2);camera.fov=37}
    if(act==='vent'){
      camera.position.set(.4,2.35,4.84);target.set(-1.65,2.01,-1.5);camera.fov=43
      u.axis.value.set(-1,.56,-.64).normalize()
    }
    if(act==='reverse'){camera.position.set(-7,1,8);target.set(-1,0,0)}
    if(act==='jelly'){camera.position.set(-2,1.25,3.4);target.set(-2.12,.42,-.72);camera.fov=37}
    u.axis.value.lerp(dir.set(-1,-.26,-.54).normalize(),smooth(4800,5100,depth)*(1-smooth(5500,5910,depth))).normalize()
    if(depth>10200&&act!=='vent')u.axis.value.lerp(dir.set(-1,.55,-.8).normalize(),smooth(10200,10800,depth)).normalize()
    if(camera.aspect<1&&['skin','jelly','sub','aft','bow','whale'].includes(act))camera.fov=82
    camera.lookAt(target);camera.updateProjectionMatrix()
    for(const [k,v] of Object.entries({t,depthM:depth,surface:tide,wet:under,lamp:lamp*e,drift,pulse}))u[k].value=v
    fx.update(w,e)
    floor.update(depth,finish,drift,t)
    if(!preview){
      life.encounter(dt,t,depth,speed,steer,lamp,s)
      const focus={chain:[2,5.42],prism:[1,2.95],prismOff:[1,2.95],angler:[4,2.89],lantern:[3,1.63],squid:[5,4.89]}[act]
      if(Array.isArray(focus)){
        const [i,range]=focus
        target.copy(life.animals[i].root.position)
        camera.position.copy(target).add(V(-range*(i===4?.62:.24),range*.1,range))
        camera.fov=portrait>.5?87:40
        camera.lookAt(target);camera.updateProjectionMatrix()
        if(i>=3)u.axis.value.subVectors(target,u.source.value).normalize()
      }
      life.trail(dt,t,s.position,finish,floor.targets)
    }
    sub.animate(t,lamp*e,u.axis.value,glows)
    pingRing.visible=pulse>0&&pulse<16
    if(pingRing.visible){
      pingRing.position.copy(u.origin.value);pingRing.scale.setScalar(pulse)
      pingRing.quaternion.copy(camera.quaternion)
    }
    glows.commit()
    ui.update(dt,depth,!preview&&entry>.81&&!['water','whale','jelly','vent','sub','reverse','bow','aft','skin','chain','prism','prismOff','angler','lantern','squid'].includes(act))
    if(draw)sea.draw(camera)
  }

  function advance(dt){
    const {change,hold}=input.read(dt)
    const prev=depth
    if(finish<0){
      steer=Math.max(Math.abs(change)/Math.max(dt,.016),steer*Math.exp(-dt*5))
      move=T.MathUtils.clamp(move+change,-9.35+8.47*smooth(10220,10650,depth),2.8)
      speed=hold>0?(.19+.81*smooth(.07,1.8,hold)):0
      // Use a slow start for the photic zone, then compress long empty stretches.
      const rate=17+smooth(0,175,depth)*63+smooth(220,1250,depth)*134
      depth=Math.min(bottom,depth+speed*rate*dt)
      drift+=speed*dt*1.79
      for(const d of [200,1000,4000,bottom]){
        if(prev<d&&depth>=d)ui.think(d,elapsed)
      }
      if(prev<550&&depth>=550)sound.whale()
      if(depth>=1000&&!advised&&elapsed>0&&depth<1140&&lit){
        advised=true;ui.tell('双击关灯，停一停，等它们靠近。',5)
      }
      if(depth>1500&&(farSong-=dt)<0){sound.whale(.21);farSong=34}
      if(depth>=bottom)finish=0
    }
    if(finish>=0){
      speed=0;move*=Math.exp(-dt*1.6)
      if(act!=='vent'&&act!=='reverse')finish+=dt
      if(finish>2&&finish-dt<=2)sound.whale(.7)
      if(finish>3&&finish-dt<=3)lit=false
      if(finish>=8.8&&!complete&&act!=='tree'){
        complete=true;sound.note(880)
        ctx.complete({id:'marine-snow',name:'一粒海雪',desc:'从海面落了很多年，才到达这里'})
      }
    }
    if(pulse>=0&&pulse<32)pulse+=dt*5.9
    reply=Math.max(0,reply-dt/.85)
    lamp+=(+lit-lamp)*(1-Math.exp(-dt*4))
  }
  function update(dt){
    if(paused)return
    if(freeze&&rendered)return
    if(preview&&!freeze){
      idleClock+=dt
      if(idleClock<1/32)return
      dt=idleClock;idleClock=0
    }
    if(freeze){dt=0;rendered=true}
    t+=dt
    sound.update(t,smooth(.29,.62,entry),speed)
    if(!preview&&act!=='entry'){
      const before=entry
      entry=Math.min(1,entry+dt/4.3)
      if(before<.4&&entry>=.4)sound.dip()
      if(entry>=.96){
        elapsed+=dt;advance(dt)
        if(!started&&depth===0&&elapsed>.7){started=true;ui.tell('按住下潜，左右拖动。轻点发出声呐。')}
      }
    }
    render(dt)
  }
  window.__debug={goto:go,frame(time){freeze=true;t=time;render()},resume(){freeze=false},toggle,tap,
   stats(){return {depth,entry,lamp,elapsed,finish,collected:life.glints.length,complete,move,pulse,quality:ctx.quality,...sea.metrics}},
   step(seconds){for(let j=0;j<seconds*30;j++){t+=1/30;elapsed+=1/30;advance(1/30);render(1/30,false)}render()}}
  ctx.progress(1)
  return {update,resize,enter(){preview=false;act=''},pause(){paused=true;input.cancel();sound.pause(true)},resume(){paused=false;sound.pause(false)},dispose(){
    delete window.__debug;input.dispose();sound.dispose();sea.dispose();ctx.ui.replaceChildren()
  }}
}}