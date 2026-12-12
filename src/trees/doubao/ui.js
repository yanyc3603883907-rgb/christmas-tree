import {random,clamp} from './studio.js'
import {words} from './items.js'
import {caption} from '../../core/ui.js'

export function interfaceLayer(ctx,choose,sound){
  const el=(parent,tag,style)=>{
    const e=document.createElement(tag)
    e.style.cssText=style;parent.append(e)
    return e
  }
  const root=el(ctx.ui,'div','position:absolute;inset:0;pointer-events:none;overflow:hidden')
  const ring=el(root,'div','position:absolute;left:0;top:0;width:90px;height:90px;border-radius:50%;border:1px solid #ffffff4d;display:none')
  const dot=el(ring,'div','position:absolute;left:37px;top:37px;width:14px;height:14px;border-radius:50%;background:#ffffff4d')
  function stick(q){
    ring.style.display=q?'block':'none'
    if(!q)return
    const dx=q.x-q.x0,dy=q.y-q.y0,k=38/Math.max(38,Math.hypot(dx,dy))
    ring.style.transform='translate('+(q.x0-45)+'px,'+(q.y0-45)+'px)'
    dot.style.transform='translate('+dx*k+'px,'+dy*k+'px)'
  }
  let hints=0
  function welcome(){hints=.44}
  function tick(dt){
    if(hints<=0)return
    hints-=dt
    if(hints>0)return
    const key='trees2026.doubao.hands.v1'
    try{if(localStorage.getItem(key))return;localStorage.setItem(key,'1')}catch{}
    for(const right of [false,true]){
      const label=el(root,'div','position:absolute;color:var(--paper);text-shadow:0 1px 5px #110a04,0 0 10px #110a04;font:14px var(--serif);letter-spacing:.065em;opacity:0;'+
        (right?'right:calc(6% + var(--safe-right));bottom:30%':'left:calc(6% + var(--safe-left));bottom:calc(11% + var(--safe-bottom))'))
      label.textContent=right?'拖动右边，看看四周':'按住左边，走路'
      label.animate([{opacity:0},{opacity:.87,offset:.18},{opacity:.87,offset:.8},{opacity:0}],{delay:right?1200:550,duration:5100}).onfinish=()=>label.remove()
    }
  }
  const menu=el(root,'div','position:absolute;display:flex;white-space:nowrap;background:rgba(22,19,15,.52);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);pointer-events:auto;')
  let read,page=0,book,leaves,selected,win,line,began
  function clear(){
    selected=null
    menu.replaceChildren()
    root.querySelectorAll('.ui-caption').forEach(o=>o.remove())
  }
  function open(o,actions=o.actions,custom){
    clear();selected=o
    for(const a of actions){
      if(o.empty&&['drink','knock'].includes(a))continue
      const b=el(menu,'button','font:400 14px/1 "IBM Plex Mono",var(--mono);letter-spacing:.16em;color:var(--paper);background:none;border:0;min-width:48px;min-height:44px;padding:0 13px;cursor:pointer')
      b.textContent=a==='open'&&o.open?'关上':words[a]
      b.onclick=()=>{clear();if(custom)custom();else choose(o,a)}
    }
    if(!ctx.settings().reducedMotion)menu.animate([{opacity:0,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:180,easing:'ease-out'})
  }
  function place(x,y,w,h){
    const width=menu.offsetWidth
    menu.style.transform='translate('+clamp(x-width*.5,36,w-width-35)+'px,'+clamp(y-56,15,h-(x>w-195?123:58))+'px)'
  }
  function paint(){
    if(!book)return
    const portrait=innerWidth<innerHeight
    book.style.width=portrait?'82vw':'min(83vw,134vh,1000px)'
    book.style.height=portrait?'min(112vw,66vh)':'min(78vh,51vw,660px)'
    const w=book.offsetWidth*(portrait?1:.5),h=book.offsetHeight
    leaves[0].style.display=portrait?'none':'block'
    for(let i=0;i<2;i++){
      const cv=leaves[i],s=Math.min(2,1024/Math.max(w,h))
      cv.width=w*s;cv.height=h*s
      const c=cv.getContext('2d')
      c.scale(s,s)
      c.fillStyle='#ebe0c9';c.fillRect(0,0,w,h)
      const r=random(124)
      for(let n=0;n<w*h*.18;n++){
        c.fillStyle=r()>.5?'#5237170e':'#fffeee3c'
        c.fillRect(r()*w,r()*h,1.15,1.4)
      }
      const g=c.createLinearGradient(i?0:w,0,i?w:0,0)
      for(const [t,a] of [[0,.32],[.032,.153],[.148,0],[.84,.007],[1,.08]])g.addColorStop(t,'rgba(69,41,19,'+a+')')
      c.fillStyle=g;c.fillRect(0,0,w,h)
      c.fillStyle='#876642';c.textAlign='center'
      const font=' "Letter Serif","Songti SC","Noto Serif SC",SimSun,serif'
      c.font='italic '+Math.max(11,w*.038)+'px Georgia,serif'
      c.fillText(i?'December     ·     2026':'Notes from home',w*.5,h*.123)
      c.strokeStyle='#91755175';c.lineWidth=.65
      c.beginPath();c.moveTo(w*.14,h*.165);c.lineTo(w*.86,h*.165);c.stroke()
      c.fillStyle='#38291c'
      if(!i){
        c.font=w*.089+'px'+font;c.fillText(read.label,w*.5,h*.476)
        c.font='italic '+w*.046+'px Georgia';c.fillText('—   '+String(page+1).padStart(2,'0')+'   —',w*.5,h*.636)
      }else{
        const fs=clamp(Math.min(w*.057,h*.061),13,24)
        let text=read.read.pages[page],rows=[],chars=Math.max(7,Math.floor(.74*w/fs))
        while(text){
          let count=chars
          if('，。！？、；'.includes(text[chars]))count++
          rows.push(text.slice(0,count));text=text.slice(count)
        }
        c.font=fs+'px'+font;c.textAlign='left'
        rows.forEach((line,k)=>c.fillText(line,.133*w,h*.53+(k-(rows.length-1)*.5)*fs*1.84,w*.773))
      }
      c.textAlign='center';c.font='italic '+Math.max(12,w*.043)+'px Georgia'
      c.fillText(i?String(page*2+2):String(page*2+1),w*.5,h*.92)
    }
  }
  function turn(dir){
    if(!read)return
    const next=clamp(page+dir,0,read.read.pages.length-1)
    if(page===next)return
    page=next
    sound('paper');paint()
    if(!ctx.settings().reducedMotion)leaves[1].animate([{transform:'rotateY('+(-dir*48)+'deg)',filter:'brightness(.74)'},{transform:'rotateY(0deg)',filter:'brightness(1)'}],{duration:376,easing:'ease-out'})
  }
  function show(o){
    read=o;page=0
    win=el(root,'div','position:absolute;inset:0;display:grid;place-items:center;background:#090704a3;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);perspective:1100px;pointer-events:none')
    book=el(win,'div','display:flex;transform:rotateX(11deg) rotateZ(-1deg);transform-style:preserve-3d;box-shadow:0 2px #aa977b,0 4px #ded4bd,0 6px #a69580,0 9px 0 4px #5e3a26,0 21px 38px #08060496')
    leaves=[0,1].map(i=>el(book,'canvas','flex:1 1 0;min-width:0;width:0;height:100%;transform-origin:'+(i?'left':'right')+';transform:rotateY('+(i?-3:3)+'deg)'))
    paint()
    if(!ctx.settings().reducedMotion)win.animate([{opacity:0},{opacity:1}],{duration:360})
  }
  function close(){
    win?.remove();read=book=leaves=win=null
    clear()
  }
  const counter=el(root,'div','position:absolute;top:calc(15px + var(--safe-top));right:calc(21px + var(--safe-right));font:400 11px "IBM Plex Mono",var(--mono);letter-spacing:.16em;color:var(--paper);text-shadow:0 1px 3px #17110c;opacity:.25')
  return {welcome,tick,
    count(n){
      counter.textContent=String(n).padStart(2,'0')+' / 15'
      counter.getAnimations().forEach(a=>a.cancel())
      counter.animate([{opacity:.94},{opacity:.94,offset:2/2.8},{opacity:.25}],{duration:2800})
    },
    note(canvas){
      win=el(root,'div','position:absolute;inset:0;display:grid;place-items:center;background:#110d08a6;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)')
      canvas.style.cssText='width:min(89vw,84vh,510px);height:auto;transform:rotate(-1.4deg);box-shadow:0 18px 45px #10090585'
      win.append(canvas)
      if(!ctx.settings().reducedMotion)win.animate([{opacity:0},{opacity:1}],240)
    },
    whisper(text){
      const v=el(root,'div','position:absolute;bottom:calc(21px + var(--safe-bottom));left:calc(26px + var(--safe-left));font:13px var(--serif);color:var(--frost);text-shadow:0 1px 4px #1a0e08;letter-spacing:.07em')
      v.textContent=text
      v.animate([{opacity:0},{opacity:1,offset:.13},{opacity:1,offset:.71},{opacity:0}],{duration:2600}).onfinish=()=>v.remove()
    },stick,open,close,clear,show,turn,place,paint,
    inspect(o){
      if(!ctx.settings().subtitles)return
      caption(root,o.inspect.text,{duration:5})
      const line=root.lastElementChild
      line.style.cssText='bottom:calc(16px + var(--safe-bottom));width:min(72vw,580px);line-height:1.75;text-shadow:0 1px 3px #100b08,0 0 9px #100b08;pointer-events:none'
    },
    finale(t,text='到家了，就好。'){
      line?.remove()
      began=t
      line=el(root,'div','position:absolute;top:0;left:0;color:var(--paper);white-space:nowrap;letter-spacing:.17em;font:11px var(--serif);text-shadow:0 1px 4px #171625')
      line.textContent=text
    },
    get floating(){return !!line},
    drift(t,x,y,w,h){
      const u=(t-began)/3.8
      if(u>=1){line.remove();line=null;return}
      line.style.opacity=clamp(Math.min(6*u,3-3*u),0,.94)
      line.style.transform='translate('+clamp(x-line.offsetWidth/2,16,w-line.offsetWidth-16)+'px,'+clamp(y-7-13*u,18,h-90)+'px)'
    },
    get selected(){return selected},get reading(){return !!win},get page(){return page}
  }
}
