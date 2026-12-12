import {canvas2d} from './math.js';
import {teach} from '../../core/teach.js';

export function darkroom(ctx,rain) {
  const font=document.createElement('style');
  font.textContent='@font-face{font-family:GeminiInter;src:url("'+new URL('../../assets/fonts/inter.woff2',import.meta.url).href+'") format("woff2");font-display:swap}';
  const frame=document.createElement('div');
  frame.style.cssText='position:absolute;inset:calc(14px + var(--safe-top)) calc(18px + var(--safe-right,0px)) calc(15px + var(--safe-bottom)) calc(18px + var(--safe-left,0px));pointer-events:none;color:#fffC;font:500 9px GeminiInter,var(--sans);letter-spacing:.14em;font-variant-numeric:tabular-nums';
  for(const x of ['left','right']) for(const y of ['top','bottom']){
    const edge=document.createElement('i');
    edge.style.cssText='position:absolute;width:16px;height:16px;'+x+':0;'+y+':0;border-'+x+':1px solid;border-'+y+':1px solid';
    frame.append(edge);
  }
  const clock=document.createElement('span');
  clock.style.cssText='position:absolute;bottom:14px;left:13px;text-shadow:0 1px 4px #000';
  frame.append(clock,font);
  let photo,save;
  function close(){
    save?.cancel();
    photo?.remove();
    photo=null;
  }
  function print(){
    const {width:w,height:h}=ctx.canvas;
    const unit=Math.min(w,h)/390,b=Math.round(10*unit);
    const g=canvas2d(w+b*2,h+5*b);
    g.fillStyle='#f5f2ea';
    g.fillRect(0,0,g.canvas.width,g.canvas.height);
    for(const layer of [ctx.canvas,rain.canvas]) g.drawImage(layer,b,b,w,h);
    g.fillStyle='#59554e';
    g.textAlign='center';
    g.font=11*unit+'px "Noto Serif SC",serif';
    g.fillText('2026-12-14  ·  双子座流星雨  ·  北纬 30°',w/2+b,h+3.35*b);
    const img=new Image();
    img.alt='双子座流星雨星轨照片';
    img.src=g.canvas.toDataURL('image/png');
    img.style.cssText='max-width:87%;max-height:75%;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto;pointer-events:auto;touch-action:auto';
    photo=document.createElement('div');
    photo.style.cssText='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#020307cb;pointer-events:auto;z-index:3';
    photo.append(img);
    photo.addEventListener('click',e=>{if(e.target!==img) close();});
    ctx.ui.append(photo);
    if(!ctx.settings().reducedMotion) img.animate([{opacity:0,transform:'translateY(14px) scale(.92)'},{opacity:1,transform:'none'}],{duration:720,easing:'cubic-bezier(.22,1,.36,1)'});
    save=teach(photo,{id:'gemini.save',gesture:'hold',tone:'light',at:{x:.5,y:.62},text:'长按保存',idle:0});
    img.addEventListener('contextmenu',()=>save.done());
  }
  return {
    get open(){return !!photo;},
    show(seconds){
      if(!frame.isConnected) ctx.ui.append(frame);
      const pad=n=>String(Math.floor(n)).padStart(2,'0');
      clock.textContent='EXPOSURE '+pad(seconds/60)+':'+pad(seconds%60);
    },
    print,hide:()=>frame.remove(),close
  };
}

export function lessons(ctx){
  const actions={
    catch:['tap',{x:.31,y:.2},'流星划过，点它'],
    exposure:['hold',{x:.5,y:.38},'按住，拍星轨'],
    zoom:['pinch-out',{x:.62,y:.4},'张开双指，看木星']
  };
  let current,key;
  const cancel=()=>{current?.cancel();current=key=null;};
  function create(name,at,delay){
    const [gesture,pos,text]=actions[name];
    const t=teach(ctx.ui,{id:'gemini.'+name,gesture,at:at||pos,text,tone:'light',textBelow:name!=='zoom',delay});
    // The shell enables pointer events on every direct child of #tree-ui.
    if(!t.learned){
      const hand=ctx.ui.lastElementChild;
      hand.style.pointerEvents='none';
      if(name==='zoom') hand.querySelector('.tch-text').style.marginTop='-27px';
    }
    return t;
  }
  return {
    cancel,
    done(name){
      if(teach.isLearned('gemini.'+name)) return;
      (name===key?current:create(name,null,10)).done();
      if(name===key) key=current=null;
    },
    guide(count,meteor){
      const name=count>=6?'zoom':count>=3?'exposure':!count?'catch':null;
      if(name===key || (name==='catch' && !meteor)) return;
      cancel();
      if(!name) return;
      key=name;
      const at=name==='catch'?{x:Math.max(.18,Math.min(.82,(meteor.start.x-28)/innerWidth)),y:Math.max(.09,Math.min(.55,meteor.start.y/innerHeight))}:null;
      current=create(name,at,at?0:.7);
    }
  };
}
