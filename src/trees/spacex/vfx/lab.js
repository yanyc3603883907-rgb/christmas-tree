import * as T from 'three';
import { tierProfile } from '../../../core/quality.js';
import { release, step } from './common.js';
import { create as venting } from './venting.js';
import { create as plume } from './plume.js';
import { create as groundcloud } from './groundcloud.js';
import { create as heathaze } from './heathaze.js';
import { stage } from './stage.js';
import { preview } from './preview.js';
import { waitingForSmoke } from './smoke.js';

import { create as hotstaging, gapAt } from './hotstaging.js';
import { create as boostback } from './boostback.js';
import { create as debris } from './debris.js';
import { create as reentry } from './reentry.js';
import { create as splashdown } from './splashdown.js';

const names=['liftoff','groundcloud','venting','hotstaging','boostback','reentry','splashdown'];
export function mount(context) {
  const params=context.params, r=context.renderer;
  let daylight=0;
  const quality=params.get('quality');
  const ctx=Object.prototype.hasOwnProperty.call(tierProfile,quality)?{...context,quality,profile:tierProfile[quality]}:context;
  const exposure=r.toneMappingExposure, mapping=r.toneMapping;
  r.toneMapping=T.ACESFilmicToneMapping;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(40,1,.3,3200);
  camera.layers.enable(1);
  const haze=heathaze(ctx);
  const post=preview(ctx,scene,camera,haze);
  haze.setDepthTexture(post.depth);
  const s=stage(ctx,scene,haze);
  const parts=[];
  let name, paused=false, fixed=params.has('t'), clock=Number(params.get('t'))||0;
  let redraw=true;
  const aim=new T.Vector3();
  function attach(parent,create,opts={}) {
    const fx=create(ctx,opts);
    parent.add(fx.object3d);
    fx.object3d.traverse(o=>o.layers.set(1));
    fx.setDepthTexture(post.depth);
    parts.push(fx);
    return fx;
  }
  function select(key) {
    const lighting=params.get('lighting');
    daylight=lighting==='day' ? 1 : lighting==='dawn' ? .44 : 0;
    parts.splice(0).forEach(x=>x.dispose());
    name=names.includes(key)?key:'liftoff';
    s.stack.position.set(0,0,0);
    s.stack.rotation.set(0,0,0);
    s.ship.position.set(0,72,0);
    s.ship.visible=s.booster.visible=true;
    s.stack.visible=true;
    s.site.visible=true;
    s.surface.color.setHex(0x393639);
    s.surface.roughness=.48;
    s.site.children.forEach(o=>o.visible=true);
    haze.set('strength',0);
    if(name==='venting'){
      attach(scene,venting,{ports:[[4.4,50,1,9,1.2],[4,79,2,5,1.3],[-4.4,30,1,-15,.81],[28,19, -25,9,.94],[3,15,3,4,1.6]]});
    }else if(name==='hotstaging'){
      attach(s.stack,hotstaging).object3d.position.y=70;
    }else if(name==='reentry'){
      s.booster.visible=false;
      s.ship.position.y=0;
      attach(s.stack,reentry);
    }else if(name==='boostback'){
      s.ship.visible=false;
      attach(s.stack,boostback,{phase:params.get('phase')||'return'});
    }else if(name==='splashdown'){
      s.booster.visible=false;
      s.ship.position.y=0;
      s.site.children.forEach(o=>o.visible=o.material===s.surface);
      s.surface.color.setHex(0x25465d);
      s.surface.roughness=.23;
      attach(scene,splashdown);
      attach(s.stack,plume,{ship:true,count:3});
    }else{
      if(name==='liftoff') attach(s.stack,plume);
      attach(scene,groundcloud,{ambient:daylight===1?2.25:daylight?1.08:.55});
      if(name==='liftoff') attach(scene,debris);
    }
  }
  function frame(t,dt){
    const landing=name==='boostback' && (parts[0].parameters.phase==='landing'||t>=224);
    const high=(name==='liftoff' && (t>=24 || params.get('view')==='high')) ||
      name==='reentry' || name==='hotstaging' || (name==='boostback' && !landing);
    const port=camera.aspect<1;
    function cameraAt(from,to,fov,roll=0) {
      camera.fov=fov;
      camera.position.fromArray(from);
      aim.fromArray(to);
      if(port) {
        camera.position.sub(aim).multiplyScalar(1.5).add(aim);
        // Retain camera height when dollying away from an elevated target.
        if(!high) camera.position.y=from[1];
      }
      camera.lookAt(aim);
      camera.rotateZ(roll);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    }
    s.stack.rotation.z=0;
    s.sky.space.value=high?1:0;
    s.sky.aspect.value=camera.aspect;
    s.sky.glow.value=0;
    s.site.visible=!high;
    s.key.intensity=name==='reentry'? .85:high?2.3:.58;
    const skyLight=(!high && (name==='liftoff'||name==='groundcloud'))?daylight:0;
    s.sky.daylight.value=skyLight;
    s.key.intensity+=skyLight*3.1;
    s.key.color.setHex(skyLight===.44?0xffc397:0xffe9d8);
    s.fill.intensity=.46+skyLight*1.45;
    r.toneMappingExposure=1;
    if(name==='venting'){
      s.stack.position.y=15;
      cameraAt([16,17,74],[5,47,0],51);
    }else if(name==='hotstaging') {
      const gap=gapAt(t);
      s.ship.position.y=72+gap;
      s.stack.rotation.z=-.98;
      s.stack.position.set(-58.13,-39,0);
      cameraAt([3,1,73],[0,0,0],39,-.18);
    }else if(name==='reentry'){
      cameraAt([-63,33,34],[0,20,0],port?42:36,port? .41:1.205);
    }else if(name==='boostback'){
      if(landing){
        const d=t-(parts[0].parameters.phase==='landing'?0:224)-26;
        const h=16+.72*Math.max(0,-d)**2;
        s.stack.position.y=h;
        const lock=Math.max(h,50);
        cameraAt([49,lock+6,146],[0,lock+2,0],42);
        haze.object3d.position.copy(s.stack.position);
        haze.set('strength',step(-9,-4,d)*(1-step(0,1.8,d)));
      }else {
        s.stack.rotation.z=1.25;
        cameraAt([0,32,415],[43,0,0],32,-.18);
      }
    }else if(name==='splashdown'){
      s.stack.position.y=Math.max(-1,-t*6);
      parts[1].set('throttle',1-step(-.25,.19,t));
      cameraAt([31,3,75],[3,12,0],42,.03);
    }else if(name==='groundcloud'){
      s.stack.visible=false;
      cameraAt([42,24,161],[3,21,0],32);
    }else{
      s.stack.visible=true;
      const y=15+2.1*Math.max(0,t-.8)**2;
      s.stack.position.y=high?0:y;
      parts[0].set('altitude',high?Number(params.get('altitude')??62000):y);
      parts[1].object3d.visible=!high;
      s.sky.glow.value=step(0,.32,t)*(1-step(5,14,t));
      haze.set('strength',high?0:step(0,.3,t));
      haze.object3d.position.copy(s.stack.position);
      if(high) {
        s.stack.rotation.z=-1.07;
        cameraAt([0,15,400],[-29,-12,0],28);
      }else if(t<1.6) {
        cameraAt([5,2.1,23],[0,14.1,0],54,-.052);
      }else {
        cameraAt([46,14,241+Math.max(0,y-90)*.62],[1,Math.max(28,y*.83),0],32);
      }
    }
    // Repeatable framing for contact-sheet comparisons. Keep the usual inspection
    // cameras intact, including the portrait fallback.
    if(params.get('view')==='reference' && !port) {
      if(name==='liftoff' && !high) {
        if(t<5) cameraAt([80,203,480],[0,112,0],29);
        else cameraAt([40,168,490],[0,144,0],29);
      } else if(name==='hotstaging') {
        s.stack.rotation.z=0;
        s.stack.position.set(0,0,0);
        cameraAt([0,74+gapAt(t),6.4],[0,52,1.8],70,-1.07);
      } else if(name==='reentry'){
        cameraAt([-6.5,19,3.3],[-4,42,10],49,-.86);
      } else if(name==='splashdown'){
        cameraAt([32,82,83],[7,15,0],38,-.82);
      }
    }
    if(!high && name==='liftoff' && params.get('view')==='side')
      cameraAt([455,112,-110],[0,95,0],32);
    if(!high && name==='liftoff' && params.get('view')==='nozzle')
      cameraAt([9,s.stack.position.y-9,39],[0,s.stack.position.y-7,0],29);
    for(const x of parts){
      const offset=name==='splashdown'&&x===parts[1]?10:0;
      x.update(dt,t+offset,camera);
    }
    haze.update(dt,t,camera);
    post.render();
    redraw=waitingForSmoke();
  }
  select(params.get('fx'));
  ctx.progress(1);
  const api={
    get time(){return clock;}, get effects(){return parts;}, camera,scene,haze,
    goto(key,t=0){select(key);api.seek(t);},
    seek(t){clock=t;fixed=true;frame(t,0);},
    play(){fixed=false;},freeze(){fixed=true;},
    get ready(){return !redraw;},
    set(k,v){parts.forEach(x=>x.set(k,v));redraw=true;}
  };
  window.__debug=window.__debug||{};
  window.__debug.vfx=api;
  return {
    resize(w,h,dpr){camera.aspect=w/h;post.resize(w,h,dpr);redraw=true;},
    update(dt){
      if(paused || (fixed && !redraw)) return;
      if(!fixed) clock+=dt;
      frame(clock,dt);
    },
    pause(){paused=true;},resume(){paused=false;redraw=true;},
    dispose(){
      if(window.__debug.vfx===api) delete window.__debug.vfx;
      parts.forEach(x=>x.dispose());
      haze.dispose();post.dispose();release(scene);
      r.toneMappingExposure=exposure;
      r.toneMapping=mapping;
      ctx.ui.replaceChildren();
    }
  };
}
