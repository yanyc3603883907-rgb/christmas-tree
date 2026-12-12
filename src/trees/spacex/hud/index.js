import './type.css'
import {start,end as exit} from '../director/entry.js'
import {tank} from '../director/landing.js'
import {ease,span} from '../director/time.js'

const pad=n=>String(n).padStart(2,'0')
function time(seconds){
  const t=Math.abs(Math.floor(seconds))
  return 'T'+(seconds<0?'-':'+')+pad(Math.floor(t/3600))+':'+pad(Math.floor(t/60)%60)+':'+pad(t%60)
}
const stamps={
  snowflake:'<path d="M12 1v22M2.5 6.5l19 11m0-11l-19 11M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-1-1-5M21 13l-5 1 1 5M17 5l-1 5 5 1M7 19l1-5-5-1"/>',
  gift:'<path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C-1 6 9-4 12 8c13-2 3-12 0 0" stroke="#efab88"/>',
  holly:'<path d="M11 14Q3 13 2 4q9 0 9 10m1 0Q14 5 22 6q-2 9-10 8" fill="#77987f"/><circle cx="10" cy="17" r="3" fill="#c25244"/><circle cx="16" cy="16" r="2.5" fill="#ad4539"/>',
  date:'<text x="1" y="18" font-size="17" fill="currentColor" stroke="none">26</text>'
}
function dots(rows){
  let html=''
  rows.forEach((n,i)=>{for(let j=0;j<n;j++){
    const a=2*Math.PI*j/n+i*.16
    html+='<circle cx="'+(15+Math.sin(a)*[3,7.6,12][i])+'" cy="'+(15+Math.cos(a)*[3,7.6,12][i])+'" r="'+(rows.length===2?1.85:1.35)+'"/>'
  }})
  return '<svg viewBox="0 0 30 30">'+html+'</svg>'
}
export function makeHUD(ctx){
  const root=document.createElement('div')
  root.className='flight26'
  ctx.ui.append(root)
  function put(cls,html='',parent=root){
    const d=document.createElement('div')
    d.className=cls; d.innerHTML=html; parent.append(d)
    return d
  }
  const curtain=put('curtain')
  const title=put('slug','<b>STARSHIP</b><small>FLIGHT 26 · 26 DEC 2026</small>')
  const tape=put('tape hide-in-immersive')
  function side(name,rings){
    const el=put('side '+name,dots(rings)+'<section>SPEED <b></b> km/h<br>ALTITUDE <b></b> km</section>',tape)
    const [speed,alt]=el.querySelectorAll('b'), lamps=el.querySelectorAll('circle')
    let count=-1
    return (data,n)=>{
      speed.textContent=Math.round(data[0])
      alt.textContent=data[1]<1?data[1].toFixed(1):Math.round(data[1])
      if(count!==n){
        count=n
        lamps.forEach((d,i)=>d.style.opacity=i<n?'1':'.25')
      }
    }
  }
  const left=side('heavy',[3,10,20]),right=side('ship',[3,3])
  const clock=put('met','<div></div><small></small>',tape)
  const cue=put('cue'), label=put('tag'),end=put('return','它回来了。')
  const camera=put('station','',tape)
  const trim=put('trim','<div><i></i></div><b></b>')
  const pointer=trim.querySelector('i')
  const land=put('approach','<span>ALT <b></b> m</span><span>DESC <b></b> m/s</span><span>OFFSET <b></b> m</span><span>FUEL <i></i></span>')
  const values=land.querySelectorAll('b'),fuel=land.querySelector('i')
  const retry=document.createElement('button')
  retry.className='again'
  retry.textContent='再来一次'
  retry.hidden=true
  root.append(retry)
  const strip=put('stamps'),ghost=put('ghost')
  for(const [id,svg] of Object.entries(stamps)){
    const stamp=put('stamp','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.4" fill="none">'+svg+'</svg>',strip)
    stamp.dataset.id=id
  }
  const fade=(node,value)=>node.style.opacity=value
  let tick
  return {
    retry(fn){retry.onclick=fn},
    pick(x,y){
      if(strip.hidden)return
      return [...strip.children].find(o=>{
        const r=o.getBoundingClientRect()
        return x>=r.left&&x<=r.right&&y>=r.top-7&&y<=r.bottom+7
      })?.dataset.id
    },
    drag(id,x,y){
      ghost.hidden=!id
      if(!id)return
      if(ghost.dataset.id!==id){
        ghost.dataset.id=id;ghost.innerHTML=strip.querySelector('[data-id="'+id+'"]').innerHTML
      }
      ghost.style.transform='translate('+(x-16)+'px,'+(y-32)+'px)'
    },
    draw(state){
      const {act,t,hud,focus,landing:p,step}=state
      root.hidden=act==='preview'||act==='arrival'
      if(root.hidden)return
      const bay=act==='megabay'
      strip.hidden=!bay||!!focus
      title.hidden=act!=='title'
      const a=ease(t,.1,.94)*(1-ease(t,2.5,3.4))
      fade(title,a);title.style.transform='translateY('+(1-a)*5+'px)'
      const cut=['megabay','rollout','decorate','orbit','reentry'].includes(act)
      fade(curtain,act==='title'?1:Math.max(cut&&!state.walkedIn?1-ease(t,0,.65):0,['rollout','orbit','catch','megabay'].includes(act)?ease(t,span[act]-.55,span[act]):0))
      fade(end,act==='end'?ease(t,2,4):0)
      label.textContent=focus?.text||''
      land.hidden=!p||!!p.result
      retry.hidden=p?.result!=='HARD CATCH'
      if(p){
        if(!land.hidden){
          values[0].textContent=p.h.toFixed(1)
          values[1].textContent=p.v.toFixed(1)
          values[2].textContent=Math.abs(p.x)<.05?'0.0':(p.x>0?'+':'')+p.x.toFixed(1)
          fuel.style.transform='scaleX('+p.fuel/tank+')'
          land.classList.toggle('burn',p.power>0)
          label.textContent=p.auto?'AUTO LAND':''
        }else label.textContent=p.result+(p.result==='CATCH OFFSET'?' '+Math.abs(p.x).toFixed(1)+' m':'')
      }
      const e=state.entry
      trim.hidden=!e||t<start||t>=exit
      if(!trim.hidden){
        pointer.style.transform='translate('+e.roll*1.84+'px,'+(-e.pitch*.89)+'px)'
        trim.lastChild.textContent='AOA '+Math.round(60+e.pitch)+'°'
      }
      if(e?.grade&&t<43){
        label.textContent=e.grade
        fade(label,ease(t,38,38.55)*(1-ease(t,42,43)))
      }else fade(label,1)
      let hint='',visible=0
      function say(text,start,stop){
        hint=text; visible=ease(t,start,start+.7)*(1-ease(t,stop-1,stop))
      }
      if(bay&&!focus)say('轻点看零件，拖动贴花，向上滑出库。',1,8)
      if(act==='decorate'&&!step&&!state.bare)say('轻点箭身挂上灯，最后把星放在鼻尖。向下滑，保持原样。',.6,8)
      if(act==='decorate'&&state.bare)say('保持原样。轻点箭身，重新挂上。',state.bareAt,state.bareAt+4.5)
      if(act==='countdown'&&!state.ack)say('按住画面',36.8,41)
      if(act==='countdown'&&t<36.8)say('点两侧，切换机位',32,36.8)
      camera.hidden=!state.feed
      if(state.feed){
        if(camera.textContent!==state.feed.name)camera.textContent=state.feed.name
        fade(camera,.67+.33*state.feed.flash)
        camera.style.color=state.feed.flash>.42?'#ffdfb2':'#fff'
      }
      if(e)say(e.needsTap?'轻点启用倾斜，也可拖动修正姿态。':e.sensor?'倾斜手机，让三角回到线中央。':'上下左右拖动，让三角回到线中央。',6,13)
      if(p&&!state.retry)say('左右拖，修正位置；按住点火减速。',34,40)
      cue.classList.toggle('landing',!!p)
      cue.classList.toggle('hold',act==='countdown')
      if(cue.textContent!==hint)cue.textContent=hint
      fade(cue,visible*.78)
      tape.hidden=!hud||!!p||!!e&&t>=start&&t<43
      if(tape.hidden)return
      const key=act+Math.floor(t*(act==='liftoff'&&t<1?30:6))
      if(key!==tick){
        tick=key
        clock.firstChild.textContent=time(hud.met)
        clock.lastChild.textContent=hud.event
        left(hud.b,hud.bn);right(hud.s,hud.sn)
      }
      fade(tape,['countdown','reentry'].includes(act)?ease(t,0,.6):1)
      tape.classList.toggle('single',act==='reentry')
    },
    dispose(){root.remove()}
  }
}
