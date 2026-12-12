import * as T from 'three';
import { hint, titleCard } from '../../core/ui.js';
import { study, release } from './study.js';
import { stationery } from './sheet.js';
import { clamp, smooth, keepsake } from './ink.js';
import { letters, finalLetter } from './content.js';
import { soundscape } from './sound.js';
import { companion } from './companion.js';
import './claude.css';

const memento={id:'paper-crane',name:'纸鹤',desc:'六封回信折成的纸鹤之一'};
const folds=[.52,.44,.62];
const pushSeconds=2.5;
const carrySeconds=1.84,flightSeconds=1.56;
const bounded=(x,max)=>Math.max(0,Math.min(Math.floor(Number(x)||0),max));
const v=(x,y,z)=>new T.Vector3(x,y,z);

export default {
  id:'claude',
  supportsPreview:true,
  async mount(ctx) {
    ctx.progress(.06);
    await Promise.all(['UI Serif','Mono'].map(font=>document.fonts.load('16px "'+font+'"').catch(()=>{})));
    const room=await study(ctx), page=stationery(ctx), sound=soundscape(ctx.audio);
    const friend=await companion(ctx,room,sound);
    ctx.progress(.82);
    const root=document.createElement('div');
    root.className='claude-study';
    ctx.ui.appendChild(root);
    function child(tag) {
      const node=document.createElement(tag);
      root.appendChild(node); node.hidden=true;return node;
    }
    const input=child('input'), close=child('button'), img=child('img');
    input.type='text';input.maxLength=100;input.placeholder=finalLetter.placeholder;
    input.autocomplete='off';input.enterKeyHint='done';input.setAttribute('aria-label',finalLetter.prompt);
    close.type='button';close.textContent='封上';img.alt='写给明年的自己';
    const handlers=[];
    function on(el,event,fn) {
      el.addEventListener(event,fn);
      handlers.push(()=>el.removeEventListener(event,fn));
    }
    let w=ctx.size.width,h=ctx.size.height,dpr=ctx.size.dpr,paused=false,clock=0,age=0;
    let stage='',i=0,choice=0,fold=0,press=null,freeze=false,tip,tipEnd=0;
    let fromPreview=false,lastTime;
    let writing=[],lastChar=-1,bell=false,stamped=false,done=false,composing=false;
    const taught=new Set(), vv=window.visualViewport;
    const endStages=new Set(['star','final','blank','seal','share']);
    function quiet() {tip?.hide();tip=null;}
    function teach(key,text,seconds=3.7) {
      if(taught.has(key))return;
      taught.add(key);quiet();tip=hint(root,text);
      root.lastElementChild.classList.add(key);
      tipEnd=clock+seconds;
    }
    function layout() {
      const edit=stage==='final' && document.activeElement===input;
      const viewport=edit && vv ? {width:vv.width,height:vv.height,left:vv.offsetLeft,top:vv.offsetTop}:null;
      page.resize(w,h,viewport);
      const {x,y,W,H,font}=page.box;
      Object.assign(input.style,{left:x+.091*W+'px',top:y+.365*H+'px',width:W*.818+'px',
        fontSize:Math.max(16,font)+'px',height:Math.max(H*.142,34)+'px'});
      Object.assign(close.style,{left:x+W*.5+'px',top:y+H*.916+'px'});
    }
    function resize(W,H,D) {
      if(press?.kind)friend.up(press.kind,clock,true);
      w=W;h=H;dpr=D;press=null;
      room.resize(w,h,dpr);layout();
    }
    function scheduleWriting() {
      let sum=0;
      writing=Array.from(letters[i].replies[choice],(ch,j)=>{
        sum+=('，。、？！'.includes(ch)?.22:.144+.015*Math.sin(j*3.4));
        return sum;
      });
      lastChar=-1;
    }
    function enter(next,time=0) {
      stage=next;age=time;freeze=false;press=null;quiet();
      if(next!=='intro')root.querySelector('.ui-title')?.remove();
      close.hidden=input.hidden=next!=='final';
      img.hidden=next!=='share';
      if(next==='intro'){
        titleCard(root,{en:'CLAUDE',zh:'回信',sub:'深夜的书桌'},{duration:2.35});
      }else if(next==='desk')teach('read-mail','点一封信');
      else if(next==='open'||next==='letter'||next==='write'||next==='fold'||next==='folding') {
        page.set(i,choice);
        if(next==='write')scheduleWriting();
        if(next==='open'||next==='write'||next==='folding')sound.paper(next!=='folding');
      }else if(next==='land'){bell=false;}
      else if(next==='final'||next==='blank'||next==='seal'){
        stamped=false;
        page.set(6,0,input.value);
        input.style.color=input.value?'transparent':'';
        layout();
        if(next!=='final')sound.paper(true);
      }else if(next==='share'){
        img.src=keepsake(input.value,friend.portrait());
        teach('save-letter','长按保存',5);
        if(!done){done=true;ctx.complete({...memento});}
      }
    }
    function startPlay() {
      if(stage==='preview')enter('entering');
    }
    function goto(step,opts={}) {
      const valid=['preview','entering','intro','desk','open','letter','write','fold','folding','fly','land','tree','star','blank','final','seal','share'];
      if(!valid.includes(step))step='desk';
      fromPreview=step==='preview'||step==='entering';
      if(fromPreview){
        i=choice=fold=clock=0;
        friend.reset(opts,i);
        enter(step,Math.max(0,Number(opts.at)||0));
        freeze=Number.isFinite(Number(opts.at));
        return;
      }
      i=bounded(opts.i??opts.n??(step==='tree'?4:0),step==='tree'?6:5);
      if(endStages.has(step))i=6;
      friend.reset(opts,i);
      choice=bounded(opts.reply,2);fold=bounded(opts.fold,2);
      input.value=String(opts.text??'').slice(0,100);
      const seconds=Number(opts.at);
      enter(step,Number.isFinite(seconds)?Math.max(0,seconds):({letter:3.5,star:4,tree:2}[step]||0));
      freeze=Number.isFinite(seconds)||step==='star';
    }
    const inReserved=(x,y)=>{
      const r=ctx.reserved.r;
      return x>=w-r && y>=h-r;
    };
    function point(e) {
      return {x:e.clientX,y:e.clientY,id:e.pointerId};
    }
    on(ctx.canvas,'pointerdown',e=>{
      if(stage==='preview'||stage==='entering'||stage==='intro')return;
      if(paused||!e.isPrimary||e.button!==0||inReserved(e.clientX,e.clientY))return;
      press=point(e);
      if(stage==='desk'||stage==='tree'){
        press.kind=friend.hit(press.x,press.y);
        if(press.kind)friend.down();
      }
      ctx.canvas.setPointerCapture?.(e.pointerId);
    });
    on(ctx.canvas,'pointermove',e=>{
      if(!press||press.id!==e.pointerId||press.kind!=='toy'||paused||inReserved(e.clientX,e.clientY))return;
      if(friend.dragging||Math.hypot(e.clientX-press.x,e.clientY-press.y)>6)friend.move(e.clientX,e.clientY,i);
    });
    on(ctx.canvas,'pointercancel',()=>{
      if(press?.kind)friend.up(press.kind,clock,true);
      press=null;
    });
    on(ctx.canvas,'pointerup',e=>{
      if(!press||press.id!==e.pointerId||paused)return;
      const {x,y}=point(e), dx=x-press.x,dy=y-press.y;
      const kind=press.kind;
      press=null;
      if(kind){
        friend.up(kind,clock,inReserved(x,y)||(kind==='tin'&&Math.hypot(dx,dy)>17));
        return;
      }
      if(inReserved(x,y))return;
      if(stage==='fold' && dy<-Math.min(32,h*.08) && -dy>Math.abs(dx)*.94){
        ctx.haptic(6);enter('folding');return;
      }
      if(Math.hypot(dx,dy)>17)return;
      const {x:L,y:top,W,H}=page.box;
      const a=(x-L)/W,b=(y-top)/H;
      if((stage==='desk'||stage==='tree')&&i<6&&room.hit(x,y))enter('open');
      else if(stage==='letter'&&age>1.32&&a>.045&&a<.956&&b>.57&&b<.98) {
        choice=bounded((b-.573)/.134,2);enter('write');
      }else if(stage==='final'&&a>0&&a<1&&b>0&&b<1)input.focus({preventScroll:true});
    });
    if(vv)for(const name of ['resize','scroll'])on(vv,name,()=>{if(stage==='final')layout();});
    on(input,'focus',()=>{page.set(6,0,'');input.style.color='';layout();});
    on(input,'blur',()=>{
      if(stage!=='final')return;
      page.set(6,0,input.value);
      input.style.color=input.value?'transparent':'';
      layout();
    });
    on(input,'compositionstart',()=>{composing=true;});
    on(input,'compositionend',()=>{composing=false;});
    on(input,'input',()=>{if(!composing)sound.ink();});
    on(input,'keydown',e=>{if(!composing&&!e.isComposing&&e.key==='Enter')input.blur();});
    // Keep the visual viewport from moving the target between press and release.
    on(close,'pointerdown',e=>e.preventDefault());
    on(close,'click',()=>{
      if(stage!=='final')return;
      input.blur();enter('seal');
    });
    function advance() {
      if(tip&&clock>tipEnd)quiet();
      switch(stage) {
        case 'entering': if(age>=pushSeconds)enter('intro'); break;
        case 'intro': if(age>=3.94)enter('desk'); break;
        case 'open': if(age>=1.56)enter('letter'); break;
        case 'write': if(age>=1.47+writing[writing.length-1])enter('fold'); break;
        case 'fold': if(age>.08)teach('fold-paper','向上滑，折起来',4.4);break;
        case 'folding':
          if(age>=folds[fold]+(fold===2?.26:0)){
            if(++fold===3)enter('fly');else enter('fold');
          }
          break;
        case 'fly': if(age>=carrySeconds+flightSeconds)enter('land');break;
        case 'land':
          if(age>.12&&!bell){sound.bell();bell=true;ctx.haptic(7);}
          if(age>1.27){fold=0;choice=0;enter(++i===6?'star':'desk');}
          break;
        case 'star': if(age>=4.25)enter('blank');break;
        case 'blank': if(age>=1.2)enter('final');break;
        case 'seal':
          if(age>1.32&&!stamped){sound.wax();stamped=true;ctx.haptic(9);}
          if(age>=2.47)enter('share');break;
      }
    }
    const flight=new T.CubicBezierCurve3();
    function birdAt(s,emerging=1,anchor=null,receive=0) {
      const {cam,tree}=room;
      const {site:end,yaw}=tree.branches[i];
      const start=v(0,0,.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(.95).add(cam.position);
      // Seat the crane's lowest fold on the palm. Keep the near wing above the eyes.
      const heldAngle=-.34,heldScale=.062;
      if(anchor){
        const keel=v(.04,-.18,0).multiplyScalar(heldScale).applyEuler(new T.Euler(.06,heldAngle,0));
        start.lerp(anchor.clone().sub(keel),receive);
      }
      flight.v0.copy(start);
      flight.v1.copy(start).add(v(.035,.082,-.066));
      flight.v2.copy(end).add(v(.095,.079,.097));
      flight.v3.copy(end);
      const {body,pose}=tree.flying;
      body.visible=true;
      const u=smooth(s),move=ctx.settings().reducedMotion?1:0;
      flight.getPoint(move?Math.round(u):u,body.position);
      const carry=receive*(1-smooth(s/.3));
      const flap=.36+.49*carry+.28*Math.sin(s*4*Math.PI)*(1-.69*s)*(1-carry);
      const fade=move?Math.abs(2*u-1):1;
      body.scale.setScalar(T.MathUtils.lerp(T.MathUtils.lerp(.178,heldScale,receive),tree.branches[i].bird.body.scale.x,u)*emerging*fade);
      body.rotation.set(.11-.05*carry,T.MathUtils.lerp(.37,heldAngle,carry)+.15*Math.sin(u*Math.PI)+(yaw-.37)*smooth((u-.55)/.45),-.14*Math.sin(s*6));
      pose(flap,0);
    }
    function update(dt,now) {
      if(paused)return;
      // Match the CSS title's clock even if the shell clamps dt on a slow frame.
      const elapsed=Number.isFinite(now-lastTime)?Math.min(.25,Math.max(0,now-lastTime)):dt;
      lastTime=now;
      const ambient=stage==='preview'||stage==='entering';
      if(!freeze){
        const delta=ambient||stage==='intro'?elapsed:dt;
        clock+=delta;age+=delta;advance();
      }
      sound.tick(ambient?elapsed:dt,ambient||stage==='blank'||(stage==='star'&&age>2.65));
      const k=age,ending=endStages.has(stage),land=stage==='land';
      const opening=stage==='open'?clamp(k/1.56):0;
      const reading=['letter','write','fold','folding','final','seal','share'].includes(stage);
      const intro=stage==='intro'&&!fromPreview?1-smooth((k-1.85)/2.1):0;
      const wide=stage==='preview'?1:stage==='entering'?1-smooth(k/pushSeconds):0;
      const zoom=stage==='fly'?.48*smooth(k/(carrySeconds+flightSeconds)):land?.48+(i===5?.52:-.48)*smooth(k/1.27):
        ending?1:stage==='tree'? .68:0;
      const dusk=stage==='star'?smooth(k/2.4):ending?1:0;
      const star=stage==='star'?smooth((k-1.75)/1.2):ending?1:0;
      const focus=stage==='open'?smooth((k-.48)/1.08):stage==='blank'?smooth(k/1.2):
        stage==='fly'?.3*(1-smooth(k/.48)):stage==='folding'&&fold===2?1-.7*smooth((k-.54)/.34):reading?1:0;
      room.frame({t:clock,i:reading||stage==='fly'||land?i+1:i,n:i+(land?1:0),opening,
        star,dusk,lit:land?smooth((k-.45)/.57):1,focus,zoom,intro,wide});
      const sf=folds[fold];
      const anchor=friend.frame({stage,k,i,t:clock,dt:freeze?0:ambient?elapsed:dt,width:w,height:h,box:page.box,
        folding:stage==='fold'?fold:stage==='folding'?fold+smooth(k/sf):-1});
      if(ambient){room.render();return;}
      const transform=stage==='folding'&&fold===2?smooth((k-sf+.09)/.35):0;
      if(stage==='fly')birdAt(clamp((k-carrySeconds)/flightSeconds),1,anchor,smooth(k/.57));
      if(transform)birdAt(0,transform);
      const moving=stage==='open'||stage==='blank'||stage==='folding'||stage==='seal'||(stage==='write'&&k<.81);
      if(moving)room.render(()=>drawSheet(k,sf,transform));
      else {
        room.render();
        drawSheet(k,sf,transform);
      }
      friend.draw();
    }
    function drawSheet(k,sf,transform){
      if(stage==='open' && k>=.57) {
        const u=smooth((k-.57)/.99);
        const p=room.mail.items[i].letter.getWorldPosition(new T.Vector3()).project(room.cam);
        const source=v(p.x*w*.5,p.y*h*.5-18+Math.sin(u*Math.PI)*h*.22,0);
        const width=Math.min(.53,Math.min(w,h*2.18)*.18/page.box.W);
        const lift=smooth((u-.18)/.82);
        page.draw({unfold:lift,source,scale:(width+(1-width)*lift)*smooth((k-.57)/.15),choices:0});
      }
      if(stage==='letter')page.draw({choices:smooth((k-1.03)/.77)});
      if(stage==='write') {
        const t=k-.81;
        let j=writing.findIndex(end=>end>t);
        if(j<0)j=writing.length;
        const from=writing[j-1]||0;
        const written=j+(j===writing.length?0:clamp((t-from)/(writing[j]-from)));
        if(j!==lastChar&&j<writing.length&&t>=0){sound.ink();lastChar=j;}
        page.draw({choices:1-smooth(k/.24),turn:smooth((k-.16)/.65),write:written/writing.length,showPen:t>=0&&j<writing.length});
      }
      if(stage==='fold'||stage==='folding') {
        const u=stage==='folding'?smooth(k/sf):0;
        page.draw({turn:1,write:1,folds:folds.map((_,j)=>j<fold?1:j===fold?u:0),
          scale:(1-.1*(fold+u))*(1-transform)});
      }
      if(stage==='blank'||stage==='final'||stage==='seal') {
        const u=stage==='blank'?smooth(k/1.2):1;
        page.draw({unfold:u,scale:(.1+.9*u)*(stage==='seal'?1-.23*smooth(k/1.5):1),closing:stage==='seal'?clamp(k/1.62):0});
      }
    }
    resize(w,h,dpr);
    const debug={
      goto,enter:startPlay,portrait:friend.portrait,wear:friend.wear,
      state:()=>({stage,i,fold,age,choice,box:page.box,done,quality:ctx.quality,
        toy:friend.state(),camera:room.cam.position.toArray(),view:{...room.cam.view}}),
      play(){freeze=false;},
      pause(){freeze=true;}
    };
    (window.__debug??={}).claude=debug;
    if(ctx.mode==='preview')goto('preview');
    else goto(ctx.params.get('step')||'intro',Object.fromEntries(ctx.params));
    ctx.progress(1);
    return {
      update,resize,enter:startPlay,
      pause(){if(press?.kind)friend.up(press.kind,clock,true);paused=true;press=null;lastTime=undefined;sound.pause(true);},
      resume(){paused=false;sound.pause(false);},
      dispose(){
        paused=true;
        handlers.forEach(off=>off());
        quiet();sound.dispose();
        release(room.scene,room.screen,page.scene,friend.overlay);
        friend.dispose();
        room.dispose();root.remove();
        if(window.__debug?.claude===debug)delete window.__debug.claude;
      }
    };
  }
};
