import {paper,loadType,layout,cardColors,clamp,rad,ease} from './paper.js'
import {frames} from './frames.js'
import {controls,parse} from './dialogue.js'
import {chart,connect} from './sky.js'
import {sound} from './sound.js'
import {createRoom} from './room.js'
import {createOutro} from './outro.js'
import './style.css'

const secrets=['axis','eclipse','earthshine','berry','star','sora','archive']
function discoveries(){
  try{
    const list=JSON.parse(localStorage.getItem('gpt.finds'))
    if(Array.isArray(list))return new Set(list.filter(k=>secrets.includes(k)))
  }catch{}
  return new Set()
}

export default {id:'gpt',supportsPreview:true,async mount(ctx){
  ctx.progress(.1)
  const [data]=await Promise.all([fetch(ctx.asset('gemini/stars.6.json')).then(r=>r.json()),loadType(ctx)])
  ctx.progress(.85)
  const p=paper(ctx),draw=frames(p),project=chart(data.features),found=discoveries(),audio=sound(ctx.audio)
  // 房间：开场从这里推进屏幕，结尾从屏幕退回这里
  const room=await createRoom(ctx,p.texture),outro=createOutro(ctx,room)
  ctx.progress(.95)
  const s={act:'preview',age:0,clock:0,tilt:23.4,angle:0,hint:true,lines:[],anchor:null,seed:7,
    temp:-15,wet:.9,drop:Infinity,start:0,berry:found.has('berry'),count:found.size,entering:false,enterT:0,outroT:null}
  const ui=controls(ctx,send,audio),seen=new Set()
  let l,held=false,paused=false,dirty=true,stamp=-1,grab=null,completed=false,after=null,tap=null
  let wipe=null,last=0,trigger=null
  const {canvas}=ctx
  function resize(w,h,d){
    p.resize(w,h,d);room.resize(w,h);outro.resize(w,h,d)
    const style=getComputedStyle(ui.root)
    l=layout(w,h,{top:parseFloat(style.paddingTop),side:parseFloat(style.paddingLeft),bottom:parseFloat(style.paddingBottom)})
    s.stars=project(l);s.anchor=null;grab=null;wipe=null
    ui.resize(l);dirty=true
  }
  function discover(key){
    if(found.has(key))return
    found.add(key);s.count=found.size
    try{localStorage.setItem('gpt.finds',JSON.stringify([...found]))}catch{}
    audio.ping(81);ctx.haptic(10)
  }
  function show(act,age=0){
    if(!held&&!ctx.settings().reducedMotion&&(act.endsWith('-card')||act==='end'||act==='2026')){
      wipe=document.createElement('canvas')
      wipe.width=p.canvas.width;wipe.height=p.canvas.height
      wipe.getContext('2d').drawImage(p.canvas,0,0)
    }else wipe=null
    s.act=act;s.age=age;dirty=true;grab=null;s.anchor=null;s.until=-1;s.hint=!seen.has(act)
    if(!held)seen.add(act)
    s.angle=act==='luna'?.94:0
    if(act==='terra'){s.start=.6;s.seed++;s.drop=Infinity}
    if(act==='astra')s.lines=[]
    if(!held&&act.endsWith('-card'))audio.ping(62)
    if(act==='sol'&&trigger==='zero'){s.tilt=0;discover('axis')}
    if(act==='luna'&&trigger==='eclipse'){s.angle=0;discover('eclipse')}
    if(act==='luna'&&trigger==='crescent'){s.angle=2.52;discover('earthshine')}
    if(!act.endsWith('-card'))trigger=null
  }
  function goto(which,age){
    held=true;after=null;trigger=null;s.tilt=23.4;s.berry=found.has('berry')
    const act=({zero:'sol',eclipse:'luna',crescent:'luna',constellation:'astra',star:'tree',triangle:'tree',
      archive:'1979',strawberry:'berry',thinking:'sol',snow:'terra',lights:'end',real:'end'})[which]||which
    show(act,age??({intro:2,circle:3.2,preview:0,berry:2.23,sora:1.58}[act]??3.55))
    if(which==='zero')s.tilt=0
    if(which==='preview')s.clock=0
    if(which==='eclipse')s.angle=0
    if(which==='crescent')s.angle=2.52
    if(which==='constellation')for(const [x,y] of [[.24,.44],[.32,.23],[.51,.53],[.64,.24],[.74,.5],[.61,.63]])connect(s,x*l.w,y*l.h,45)
    ui.update(s)
  }
  function startIntro(){held=false;show('intro')}
  // 待机是房间；轻触后镜头缓缓推进投影屏，推到一半屏幕里开始打字
  function enter(){
    if(s.act==='preview'&&!s.entering){s.entering=true;s.enterT=0;audio.ping(66)}
  }
  // 「把它变成真的」：镜头退出屏幕回到房间，圆点飞向真松树
  function startOutro(){
    if(s.outroT!=null)return
    s.outroT=0;held=false;audio.ping(70);ctx.haptic(8)
  }
  function send(q){
    if(!q||!q.trim())return
    const act=parse(q.trim()),base=after?.act||s.act
    held=false;dirty=true;audio.ping();ctx.haptic()
    if(act==='real'){startOutro();return}
    if(act==='unknown'){s.message='还没学会这句。试试「草莓」或「1908」？';s.until=s.clock+3;return}
    if(['archive','sora','berry','star'].includes(act)){
      discover(act)
      after={act:base,age:s.age,angle:s.angle,lines:s.lines}
      if(act==='berry')s.berry=true
      show(({archive:'1979',star:'1908'})[act]||act)
      if(act==='star')after=null
      return
    }
    after=null
    trigger=act
    const target=({zero:'sol',eclipse:'luna',crescent:'luna'})[act]||act
    if(target==='sol'&&act==='sol')s.tilt=23.4
    if(target in cardColors&&target!==base)show(target+'-card')
    else show(target,target===base?1.3:0)
  }
  function advance(prev){
    const {act,age}=s
    if(act==='intro'||act==='circle'){
      if(age<2.1&&Math.floor((age-.43)*7.34)>Math.floor((prev-.43)*7.34)&&age>.43)audio.type()
      if(prev<2.23&&age>=2.23)audio.ping(71)
      if(prev<2.59&&age>=2.59)audio.ping(78)
      if(age>=3.85)show('sol-card')
    }
    if(act.endsWith('-card')&&age>=1.32)show(act.split('-')[0])
    if(act==='terra'&&age>s.drop+2.65){s.drop=Infinity;s.start=age;s.seed++}
    if(act==='1908'&&age>1.6)show('tree')
    if(act==='1979'&&age>1.25)show('2026')
    if(act==='berry'&&age>2.8){show('tree',3);s.berry=true}
    if(after&&((act==='2026'&&age>1.25)||(act==='sora'&&age>3.45)||(act==='tree'&&age>5.2))){
      const saved=after
      after=null;show(saved.act,saved.age);s.angle=saved.angle;s.lines=saved.lines
    }
    // 结尾停留 8 秒仍未发送，自动「把它变成真的」
    if(act==='end'&&age>=8&&s.outroT==null)startOutro()
  }
  const listeners=[]
  function on(type,fn){canvas.addEventListener(type,fn);listeners.push(()=>canvas.removeEventListener(type,fn))}
  function reserved(x,y){return x>l.w-ctx.reserved.r&&y>l.h-ctx.reserved.r}
  function handle(x,y,down){
    const {rx,ry,cx,cy,u,top,bottom,w,margin}=l
    if(reserved(x,y))return
    if(s.act==='sol'&&grab.axis){
      s.tilt=clamp(Math.round((grab.tilt+(x-grab.x)*.32/u)*10)/10,0,45)
      if(!s.tilt)discover('axis')
    }else if(s.act==='sol'||s.act==='luna'){
      if(!down||Math.abs(Math.hypot((x-cx)/rx,(y-cy)/ry)-1)<.35){
        s.angle=Math.atan2((y-cy)/ry,(x-cx)/rx)
        if(s.act==='luna'){
          if(Math.abs(s.angle)<.115)discover('eclipse')
          if(Math.cos(s.angle)<-.64)discover('earthshine')
        }
      }
    }else if(s.act==='terra'){
      if(down){s.drop=Infinity;s.start=s.age-.16;s.seed++}
      s.temp=-Math.round(1+23*clamp((y-top)/(bottom-top)))
      s.wet=clamp((x-margin)/(w-2*margin))
    }else if(s.act==='astra'&&connect(s,x,y,(down?21:6)*u)){
      if(!down)audio.type()
    }
    dirty=true
  }
  on('pointerdown',e=>{
    const {clientX:x,clientY:y}=e
    if(!e.isPrimary||reserved(x,y)||grab||s.act==='preview')return
    held=false
    const {cx,cy,rx,ry}=l
    const dx=x-cx-rx*Math.cos(s.angle)-ry*.45*Math.sin(s.tilt*rad)
    const dy=y-cy-ry*Math.sin(s.angle)+ry*.45*Math.cos(s.tilt*rad)
    grab={x,y,tilt:s.tilt,axis:Math.hypot(dx,dy)<Math.min(23,ry*.34),id:e.pointerId}
    canvas.setPointerCapture(e.pointerId)
    handle(x,y,true)
  })
  on('pointermove',e=>{
    if(!grab||e.pointerId!==grab.id)return
    if(Math.hypot(e.clientX-grab.x,e.clientY-grab.y)>5)grab.move=true
    if(grab.move)handle(e.clientX,e.clientY,false)
  })
  on('pointercancel',()=>{grab=null})
  on('pointerup',e=>{
    if(!grab||e.pointerId!==grab.id)return
    const {clientX:x,clientY:y}=e
    if(s.act==='terra')s.drop=Math.max(s.age,s.start+.68)
    if(s.act==='astra'&&grab.move)s.anchor=null
    if(!grab.move&&!reserved(x,y)){
      if(tap&&e.timeStamp-tap.time<360&&Math.hypot(x-tap.x,y-tap.y)<32){
        draw.photo(l,s);ui.capture(p.canvas);dirty=true;tap=null
      }else tap={x,y,time:e.timeStamp}
    }else tap=null
    grab=null
  })
  function update(dt,now){
    if(paused)return
    const delta=last?clamp(now-last,0,.18):dt
    last=now
    if(!held&&ui.photo.hidden){
      const prev=s.age
      s.age+=delta;s.clock+=delta;advance(prev);audio.pulse(s.act)
    }
    if(s.entering){
      s.enterT+=delta
      room.zoom=ease(clamp(s.enterT/3.6))
      if(s.enterT>2.7&&s.act==='preview')startIntro()
      if(s.enterT>=3.6)s.entering=false
    }
    if(s.outroT!=null){
      if(!ctx.params.has('hold'))s.outroT+=delta
      room.zoom=1-ease(clamp(s.outroT/3.2))
      ui.root.style.opacity=String(1-clamp(s.outroT/1.1))
      if(s.outroT>10.6&&!completed){
        completed=true
        ctx.complete({id:'yellow-circle',name:'一个黄色圆圈',desc:'一切从它开始'})
        audio.ping(74)
      }
    }
    // 输入框等网页元素跟着屏幕一起缩放
    if(room.zoom<.999){
      const f=room.frame().game
      ui.root.style.transformOrigin='0 0'
      ui.root.style.transform=`translate(${f.x}px,${f.y}px) scale(${f.scale})`
    }else if(ui.root.style.transform)ui.root.style.transform=''
    s.still=ctx.settings().reducedMotion
    // After the cue fades the orbital plates change only on input.
    const idle=(s.act==='sol'||s.act==='luna')&&s.age>7.25
    const changed=dirty||(!held&&ui.photo.hidden&&!idle&&(s.act!=='preview'||s.clock-stamp>.04))
    if(!changed&&s.message&&s.clock>=s.until){s.message='';ui.update(s)}
    if(changed){
      draw(l,s)
      if(wipe){
        const k=ease(clamp(s.age/.36))
        p.g.drawImage(wipe,0,-l.h*k,l.w,l.h)
        if(k===1)wipe=null
      }
      ui.update(s);stamp=s.clock;dirty=false
    }
    if(changed)p.texture.needsUpdate=true
    room.present(p.canvas,now)
    if(s.outroT!=null){
      const share=outro.draw(s.outroT,now)
      // 屏幕慢慢暗下去，主角让给被点亮的松树
      room.gain=1-.6*clamp((s.outroT-3.4)/4.2)
      room.treeGlow=share
    }
  }
  const debug={goto,enter,send,outro:startOutro,room,state:s,freeze(v=true){held=v},get scene(){return s.act},get frame(){return stamp},get layout(){return l}}
  const prev=window.__debug
  debug.shell=prev?.shell
  window.__debug=debug
  resize(ctx.size.width,ctx.size.height,ctx.size.dpr)
  if(ctx.mode!=='preview'){
    room.zoom=1
    if(ctx.params.get('act')==='outro'){goto('end',3);startOutro();if(ctx.params.has('age'))s.outroT=Number(ctx.params.get('age'))}
    else if(ctx.params.has('act'))goto(ctx.params.get('act'),ctx.params.has('age')?Number(ctx.params.get('age')):undefined)
    else startIntro()
  }else if(ctx.params.has('zoom')){room.zoom=Number(ctx.params.get('zoom'))}
  ctx.progress(1)
  return {update,resize,enter,pause(){paused=true;audio.stop()},resume(){last=0;paused=false},dispose(){
    listeners.forEach(fn=>fn());audio.stop();ui.dispose();p.dispose();room.dispose();outro.dispose()
    if(window.__debug===debug)window.__debug=prev
  }}
}}