const lines={
 200:'刚才还看得见红色。\n我回头找了两次。\n原来会先消失的，也有颜色。',
 1000:'把灯关掉以后，等了一会儿。\n有东西慢慢亮起来。\n它大概也在等我安静。',
 4000:'今年有几次，朋友问我好不好。\n我写了很长一段，又删了。\n现在想想，发个「不太好」就够了。',
 10909:'到底了。\n想了一路，也没想出明年会怎样。\n倒是有点想给那个人回个电话。'
}
export function overlay(ctx){
 const div=document.createElement('div')
 div.className='hide-in-immersive'
 div.style.cssText='position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000'
 div.innerHTML=`<div style="position:absolute;left:max(6vw,var(--safe-left));top:10%;font:400 12px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:#4D6BFE;transition:opacity .65s"></div>
 <div style="position:absolute;left:max(6vw,var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:84vw">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(6vw,var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`
 ctx.ui.append(div)
 const [gauge,panel,tribute,hint]=div.children,[toggle,body]=panel.children
 let remaining=0,hintTime=0,readTime=0,still=0,expanded=false,prev=-1,at=0
 function fold(){
   body.style.opacity=+expanded;body.style.transform=expanded?'none':'translateY(5px)'
   body.style.display=expanded?'block':'none'
 }
 toggle.onclick=()=>{
    expanded=!expanded;readTime=expanded?17:5;fold()
 }
 function think(depth,time){
   remaining=8;readTime=0;at=depth;expanded=false;fold()
   toggle.textContent='已深度思考（用时 '+Math.max(1,Math.round(time))+' 秒）'
   body.textContent=lines[depth]
   tribute.textContent=depth===10909?'奋斗者号　2020.11.10':''
 }
 function tell(text,duration=5){
   hint.textContent=text;hintTime=duration
 }
 return {think,tell,reset(){remaining=hintTime=readTime=still=0;at=0},
 update(dt,depth,shown){
   remaining-=dt;hintTime-=dt;readTime-=dt;still+=dt
   const n=Math.round(depth)
   if(n!==prev){
    prev=n;still=0
    gauge.textContent='−'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' m'
   }
   gauge.style.opacity=shown?(still>6&&n!==10909?.36:1):0
   const visible=shown&&(remaining>0||readTime>0)
   panel.style.opacity=+visible;toggle.style.pointerEvents=visible?'auto':'none'
   tribute.style.opacity=+(visible&&at===10909)
   hint.style.opacity=+(shown&&hintTime>0&&!(visible&&expanded))
 }}
}
export function controls(ctx,canPlay,onTap,onSwitch){
 const {canvas}=ctx,pointers=new Map()
 let pending=null,dual=false,drag=0,held=0
 function start(e){
   if(!canPlay()||e.button>0||e.clientX>innerWidth-ctx.reserved.r&&e.clientY>innerHeight-ctx.reserved.r)return
   pointers.set(e.pointerId,{x:e.clientX,start:e.clientX,y:e.clientY,time:e.timeStamp,moved:false})
   if(pointers.size===2){dual=true;pending=null;held=0}
   if(canvas.hasPointerCapture(e.pointerId)===false&&e.isTrusted)canvas.setPointerCapture(e.pointerId)
 }
 function move(e){
   const a=pointers.get(e.pointerId)
   if(!a||dual)return
   if(Math.hypot(e.clientX-a.start,e.clientY-a.y)>7)a.moved=true
   if(a.moved)drag+=(e.clientX-a.x)*13/innerWidth
   a.x=e.clientX
 }
 function cancel(){pointers.clear();dual=false;held=0;pending=null;drag=0}
 function up(e){
   const a=pointers.get(e.pointerId)
   if(!a)return
   pointers.delete(e.pointerId)
   if(dual){
     if(pointers.size===1&&e.timeStamp-a.time<370)onSwitch()
     if(!pointers.size)dual=false
   }else if(!a.moved&&e.timeStamp-a.time<300){
     if(pending&&e.timeStamp-pending.timeStamp<330){
       pending=null;onSwitch()
     }else pending=e
   }
   held=0
 }
 const events={pointerdown:start,pointermove:move,pointerup:up,pointercancel:cancel,lostpointercapture:e=>{if(pointers.has(e.pointerId))cancel()}}
 for(const [k,v] of Object.entries(events))canvas.addEventListener(k,v)
 return {cancel,dispose(){for(const [k,v] of Object.entries(events))canvas.removeEventListener(k,v)},
 read(dt){
   
   if(pending&&performance.now()-pending.timeStamp>335){
     onTap(pending.clientX,pending.clientY);pending=null
   }
   const pressing=pointers.size===1&&!dual&&![...pointers.values()][0].moved
   held=pressing?held+dt:0
   const change=drag;drag=0
   return {change,hold:Math.max(0,held-.21)}
 }}
}