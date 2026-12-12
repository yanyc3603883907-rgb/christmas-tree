import {darkroom,lessons} from './print.js';
import {telescope} from './scope.js';
import * as T from 'three';
import { clamp, smooth } from './math.js';
import { catalogues, skyDome, epoch } from './sky.js';
import { landscape } from './land.js';
import { cedar } from './cedar.js';
import { lookout } from './look.js';
import { mountainSound } from './sound.js';
import { shower } from './shower.js';

const memento = {
  id:'phaethon', name:'一粒法厄同',
  desc:'来自小行星 3200 Phaethon 的尘埃，每年十二月落向地球'
};
const approachSeconds=2.5;

// Match the shell title typography. Run these fades on scene time so pause and
// disposal never leave behind a title timeout, or a hit target above the sky.
function introduction(ctx) {
  const intro=document.createElement('div');
  intro.style.cssText='position:absolute;inset:0;pointer-events:none;display:grid;place-items:center;text-align:center;color:var(--frost);background:linear-gradient(transparent,#04081362,transparent);text-shadow:0 1px 12px #050910';
  intro.innerHTML=`<div>
    <div style="font:500 11px/1 var(--mono);letter-spacing:.42em;margin-bottom:15px">GEMINI</div>
    <div style="font:400 28px/1.42 var(--serif);letter-spacing:.08em">双子座流星雨</div>
    <div style="font:400 13px/1.6 var(--serif);letter-spacing:.16em;margin-top:12px">冬夜的山顶</div>
  </div>`;
  ctx.ui.appendChild(intro);
  return t=>{
    if(intro.isConnected) {
      const fade=smooth(4.6,3,t);
      intro.style.opacity=fade*smooth(0,.65,t);
      for(const [i,line] of Array.from(intro.firstElementChild.children).entries()) {
        const k=smooth(.1+i*.34,1.48+i*.34,t);
        line.style.opacity=k*(i===1?1:.73);
        line.style.transform='translateY('+(1-k)*5+'px)';
      }
      if(!fade) intro.remove();
    }

  };
}

async function mount(ctx) {
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(54,1,.04,50);
  const low=ctx.quality==='low', size=low?1024:2048;
  const u={
    zoom:{value:1},time:{value:0}, pixel:{value:1}, detail:{value:low?0:1},
    warmth:{value:0}, magic:{value:0}
  };
  const sky=skyDome(scene,u,await catalogues(ctx),size);
  ctx.progress(.65);
  landscape(scene,u,size);
  ctx.progress(.88);
  const lamps=cedar(scene,u,low);
  const sound=mountainSound(ctx.audio);
  const rain=shower(ctx,camera,sky,lamps,sound);
  const p=ctx.params;
  const preview=ctx.mode==='preview';
  let phase=preview?'preview':'play', approach=0;
  const jump=!preview && ['caught','final','view','meteor','ending','expose','scope'].some(key=>p.has(key));
  let intro=preview || jump?null:introduction(ctx);
  let count=preview?0:clamp(Math.floor(Number(p.get('caught'))||0),0,12);
  let finale=-1, elapsed=0, slow=0, next=jump?3.65:5.3;
  let paused=false, completed=false, pair=false;
  let skyTime=epoch;
  // The stars scintillate below 2 Hz. Between changes of viewpoint or lighting,
  // keep the last WebGL frame and composite meteors on every animation frame.
  let dirty=true, age=0, lastLight=-1, lastMagic=-1;
  const lastPose=new T.Quaternion();
  let frozen=p.get('still')==='1';
  const rate=clamp(Number(p.get('rate')||1)||0,0,60);
  function setTime(value) {
    const ms=Number.isFinite(Number(value))?epoch+Number(value)*1000:Date.parse(value);
    if(!Number.isFinite(ms)) return false;
    dirty=true;
    skyTime=ms;
    sky.update(ms);
    return new Date(ms).toISOString();
  }
  setTime(p.get('t')||0);
  const scope=telescope(ctx,camera,sky,u);
  const room=darkroom(ctx,rain), lesson=lessons(ctx);
  let exposure=-1,started=0;
  const shutter={
    assist(a,b){
      if(view.zoom>1.1 || count<6 || !ctx.ui.querySelector('.g-pinch-out.on')) return;
      const dx=(a.x+b.x)/2-innerWidth*.62,dy=(a.y+b.y)/2-innerHeight*.4;
      const v=scope.target('Jupiter',skyTime);
      return Math.hypot(dx,dy)<125 && v.y>.14?v:null;
    },
    get active(){return exposure>=0;},
    start(seconds=0){
      if(locked() || view.busy || this.active) return;
      lesson.cancel();
      intro?.(6);
      started=performance.now()-seconds*1000;
      exposure=seconds;
      room.show(seconds);
      rain.expose(true);
      dirty=true;
    },
    abort(){
      if(!this.active) return;
      room.hide();
      rain.expose(false);
      sky.trace(0,ctx.canvas);
      exposure=-1;
      dirty=true;
    },
    finish(){
      if(!this.active) return;
      ctx.audio.unlock();
      sound.shutter();
      dirty=true;
      update(0);
      room.print();
      this.abort();
      lesson.done('exposure');
    }
  };
  const locked=()=>paused || room.open || (count===12 && finale<0) || phase!=='play' || (finale>=0 && finale<8.6);
  const view=lookout(ctx,camera,(x,y)=>{
    if(!rain.catchAt(x,y,count)) return false;
    count++;
    if(count===1) lesson.done("catch");
    if(!rain.inFrame()) view.followDrop();
    slow=.3;
    frozen=false;
    if(count===12) rain.pauseRain();
    return true;
  },locked,shutter);
  if(!preview) view.enableControls();
  let idleNext=7+Math.random()*5;
  // Zero velocity and acceleration at both ends of the dolly.
  function wide() {
    if(phase==='play') return 0;
    const t=approach/approachSeconds;
    return 1-t*t*t*(10+t*(6*t-15));
  }
  function enter() {
    if(phase!=='preview') return;
    phase='enter';
    frozen=false;
  }
  function catchAll(time=0) {
    if(phase!=='play') return;
    rain.pauseRain(true);
    count=12;
    finale=Math.max(0,Number(time)||0);
    if(finale>=8.6) view.settle();
    next=2.8;
  }
  if(p.get('final')==='1' || p.has('ending')) catchAll(p.has('ending')?p.get('ending'):10);
  else if(count===12) catchAll();
  let demo=preview?null:p.get('meteor');
  let first=!preview;
  function resize(w,h,dpr) {
    u.pixel.value=dpr*clamp(Math.min(w,h)/390,1,1.65);
    dirty=true;
    scope.resize(w,h,dpr);
    rain.resize(w,h,dpr);
    view.resize(w,h,dpr);
    if(finale>=8.6) view.settle();
    view.update(0,finale,wide());
    if(first && p.has('scope')) aim(p.get('scope'),Number(p.get('zoom'))||60);
    if(first && p.has('expose')) shutter.start(Number(p.get('expose'))||0);
    first=false;
  }
  function aim(name,z=60){
    if(locked() || !['Jupiter','Moon','M42','M45'].includes(name)) return;
    sky.update(skyTime);
    view.aim(scope.target(name,skyTime),z);
    view.update(0,finale);
    dirty=true;
  }
  function play(dt,scaled) {
    elapsed+=scaled;
    if(finale>=0) finale+=dt;
    else if(count===12 && !rain.pending) catchAll();
    view.update(scaled,finale);
    if(!completed && finale>=8.34) {
      completed=true;
      sound.chord();
      ctx.complete({...memento});
    }
    if(demo && !locked()) {
      const m=rain.spawn({x:camera.aspect>1?ctx.size.width*.34:ctx.size.width*.31,
        y:ctx.size.height*.095,bright:true,progress:.82});
      if(demo==='catch' && count<12 && rain.catchAt(m.head.x,m.head.y,count)) {
        count++;
        rain.advance(.62);
      }
      demo=null;
    }
    rain.advance(scaled);
    if(!view.busy && (count<12 || finale>9.75)) {
      next-=scaled;
      if(next<=0) {
        rain.spawn();
        pair=!pair && Math.random()<.115;
        next=pair?.37+Math.random()*.42:3.28+Math.random()*1.73;
      }
    }
    u.magic.value=smooth(8.52,9.44,finale);
    u.warmth.value=(count-rain.pending)/12;
    if(!shutter.active && !room.open && !view.busy && count<12){
      intro?.(elapsed);
      lesson.guide(count,count?null:rain.status()[0]);
    } else {
      if(view.busy) intro?.(6);
      lesson.cancel();
    }
  }
  function update(dt) {
    if(paused) return;
    if(shutter.active){
      if(!frozen) exposure=(performance.now()-started)/1000;
      sky.trace(exposure,ctx.canvas);
      room.show(exposure);
    }
    if(frozen) dt=0;
    const scaled=dt*(slow>0?.16:1);
    slow=Math.max(0,slow-dt);
    skyTime+=scaled*rate*1000;
    u.time.value+=scaled;
    if(phase==='play') play(dt,scaled);
    else {
      rain.advance(dt);
      if(phase==='preview') {
        idleNext-=dt;
        if(idleNext<=0) {
          rain.spawn({bright:false,duration:.42+Math.random()*.2});
          idleNext=9+Math.random()*14;
        }
      } else {
        approach+=dt;
        if(approachSeconds-approach<1e-7) approach=approachSeconds;
        view.update(0,finale,wide());
        dirty=true;
        if(approach>=approachSeconds) {
          phase='play';
          rain.pauseRain();
          view.enableControls();
          intro=introduction(ctx);
          intro(0,0);
        }
      }
    }
    age+=scaled;
    if(view.zoom>4 && u.zoom.value<=4) lesson.done('zoom');
    if(view.zoom!==u.zoom.value) dirty=true;
    u.zoom.value=view.zoom;
    const cameraMoved=1-Math.abs(lastPose.dot(camera.quaternion))>1e-9;
    const changed=lastLight!==u.warmth.value || lastMagic!==u.magic.value;
    const hz=phase==='preview'?(low?4:6):(low?8:12);
    const redraw=dirty || changed || cameraMoved || age>=1/hz;
    if(redraw) {
      sky.update(skyTime+Math.max(0,exposure)*240000);
      ctx.renderer.render(scene,camera);
      lastPose.copy(camera.quaternion);
      lastLight=u.warmth.value;
      lastMagic=u.magic.value;
      dirty=false;
      age=0;
    }
    rain.draw(count,finale,elapsed,redraw);
    scope.draw(view.zoom,skyTime,dt);
    sound.update(slow>0,finale>7.94 && finale<8.54,phase!=='play');
  }
  const debug={
    aim,setTime,catchAll,
    expose:seconds=>shutter.start(seconds),print:()=>shutter.finish(),close:room.close,
    spawnMeteor:opts=>!locked() && rain.spawn(opts),
    freeze(value=true){frozen=value;},
    status:()=>({focus:scope.center,exposure,photo:room.open,zoom:view.zoom,phase,approach,elapsed,fov:camera.fov,pitch:camera.rotation.x*180/Math.PI,
      count,finale,pending:rain.pending,meteors:rain.status(),
      time:new Date(skyTime).toISOString(),moon:Math.asin(u.moon.value.y)*180/Math.PI,
      render:{...ctx.renderer.info.render}, quality:ctx.quality})
  };
  window.__debug??={};
  window.__debug.gemini=debug;
  function dispose() {
    paused=true;
    lesson.cancel();room.close();
    view.dispose();
    sound.dispose();
    scene.traverse(obj=>{
      obj.geometry?.dispose();
      obj.material?.dispose();
    });
    for(const {value} of Object.values(u)) if(value?.isTexture) value.dispose();
    ctx.ui.replaceChildren();
    if(window.__debug?.gemini===debug) delete window.__debug.gemini;
  }
  ctx.progress(1);
  return {enter,update,resize,pause(){paused=true;view.cancel();lesson.cancel();},resume(){paused=false;dirty=true;},dispose};
}

export default {id:'gemini',supportsPreview:true,mount};
