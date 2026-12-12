import {ease,soundArrival} from '../director/time.js'

// Everything is routed through the shell. Loops and one-shots share a single
// clock, so backgrounding or jumping never queues a delayed launch.
export function sound(ctx){
  const c=ctx.audio.context
  if(!c)return {update(){},dispose(){},pause(){}}
  const buses={},active=new Set()
  for(const name of ['sfx','ambience','music']){
    buses[name]=c.createGain()
    buses[name].connect(ctx.audio.bus(name))
  }
  const noise=c.createBuffer(1,Math.floor(c.sampleRate*3.73),c.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  function source(bus,hz,filter,rate=1){
    const node=hz?c.createOscillator():c.createBufferSource()
    if(hz)node.frequency.value=hz
    else {node.buffer=noise;node.loop=true;node.playbackRate.value=rate}
    const gain=c.createGain()
    gain.gain.value=0
    if(filter){
      const f=c.createBiquadFilter()
      f.type=filter<0?'bandpass':'lowpass'
      f.frequency.value=Math.abs(filter);f.Q.value=filter<0?1.4:.63
      node.connect(f).connect(gain)
    }else node.connect(gain)
    gain.connect(buses[bus])
    active.add(node)
    node.onended=()=>{active.delete(node);node.disconnect();gain.disconnect()}
    return {node,level:gain.gain}
  }
  function bed(bus,hz,filter,rate){
    const {node,level}=source(bus,hz,filter,rate)
    node.start()
    return (value,ramp=.19)=>level.setTargetAtTime(value,c.currentTime,ramp)
  }
  const surf=bed('ambience',0,840,.81),wind=bed('ambience',0,-244,1.1),motor=bed('ambience',59)
  const rumble=bed('sfx',0,136,.67),mid=bed('sfx',0,-244,1.4),thrust=bed('sfx',0,1220,.93)
  const vibration=bed('sfx',89),cabin=bed('sfx',0,-730,1.18)
  const hiss=bed('sfx',0,-2850,.78),sub=bed('sfx',38),hum=bed('ambience',119.2)
  const chord=[146.83,220,293.2,293.96,439.9,659.25].map(f=>bed('music',f))
  const tails=new Set()
  function strike(freq,gain,len,delay=0,filter=0,bus='sfx',attack=.005){
    const {node,level}=source(bus,freq,filter)
    const t=c.currentTime+delay
    level.setValueAtTime(0,t)
    level.linearRampToValueAtTime(gain,t+attack)
    level.exponentialRampToValueAtTime(.00001,t+len)
    node.start(t);node.stop(t+len+.02)
    tails.add(node)
    node.addEventListener('ended',()=>tails.delete(node))
  }
  function stopTails(){
    for(const n of tails)n.stop()
    tails.clear()
  }
  let prev='',last=-1,crackle=0
  function update(state){
    if(!ctx.audio.unlocked)return
    const {t,act,armed}=state
    if(prev!==act||t<last){
      if(act==='title'||act==='orbit'||t<last&&prev===act)stopTails()
      last=t>.25?t-.08:-1
      prev=act
      for(const bus of Object.values(buses))bus.gain.setTargetAtTime(1,c.currentTime,.09)
    }
    const crossed=at=>last<at&&t>=at
    const launch=act==='liftoff',count=act==='countdown',catching=act==='catch',entry=act==='reentry'
    const night=act==='decorate'||act==='rollout'||count
    const live=act==='preview'||act==='arrival'
    const inland=act==='arrival'?ease(t,.3,3.35):0
    const ocean=live||night||launch&&t<24||catching&&t>27||entry&&t>46||act==='end'
    const bay=act==='megabay'
    const music=act==='orbit'||act==='end'||act==='decorate'&&t>=44
    const dry=night||bay||live
    const board=state.lens===2
    surf(ocean&&!board?(.068+.025*Math.sin(t*.81)+.013*Math.sin(t*.37))*(1-inland):0)
    wind(ocean&&!board?(.135+.047*Math.sin(t*.41))*(1-.58*inland):bay?.06:0)
    motor(dry?.013:0);hum(dry?.004:0)
    if(night&&crossed(1.7+Math.floor(t/4)*4)){
      for(let i=0;i<3;i++)strike(3860+i*17,.0018,.118,i*.155,0,'ambience',.023)
    }
    let power=0,far=false
    if(launch){
      const feed=state.feed||{index:t>=9.2?2:1}
      far=feed.index===2
      const delay=far?soundArrival.beach:board?0:feed.index===3?.42:feed.extra?soundArrival.road:soundArrival.pad
      const road=delay===soundArrival.road
      const attack=ease(t-delay,0,road?.14:.37)
      power=(road?.13+.87*attack:attack)*(1-ease(t,far?20:6,far?33:26))*(far?.64:feed.index===3?.76:1)
      if(road&&crossed(delay))strike(0,.44,.82,0,195)
      if(crossed(delay))ctx.haptic(far?34:56)
    }
    if(board&&!count)power=act==='staging'&&t>5&&t<10?.12:.63
    vibration(board?power*(.057+.016*Math.sin(t*34)):0,.052)
    cabin(board?power*(.21+.25*ease(t,2,19)):0,.083)
    if(count&&t>=32&&Math.floor(last)<Math.floor(t))strike(t>=41?442:295,armed?.045:.027,.37)
    if(act==='staging'&&(!state.feed?.manual||board)&&crossed(10)){
      strike(0,.93,1.7,0,211)
      strike(86,.067,1.2)
    }
    if(catching){
      if(crossed(0))strike(0,.49,2.7,0,121)
      if(crossed(29)){strike(0,.68,.45,0,340);strike(0,.52,.74,.16,213)}
      if(t>=27&&t<59){
        const p=state.landing
        power=!p ? .59 : p.power>0?.21+p.power*.33:0
      }
    }
    if(entry){
      power=t>=50&&t<64?.35:ease(t,0,20)*(1-ease(t,32,47))*(.31+.34*(state.entry?.stress||0))
    }
    if(catching&&crossed(59)||entry&&crossed(64)){
      strike(0,.88,1.3,0,419)
      for(const f of [141,357,629,1282])strike(f,4.3/f,2.78,.05)
      if(state.landing?.result==='HARD CATCH'){
        strike(0,.6,.42,.11,1670)
        strike(97,.081,.85,.07)
        ctx.haptic(47)
      }else ctx.haptic(22)
    }
    rumble(power*1.43,.073);mid(power*(far?.135:.38),.092)
    sub(count&&state.held?.033*ease(t-state.pressTime,0,1.2):power*.068,.097)
    thrust(power*(far?.032:board?.086:.22),.088)
    if(power>.21&&c.currentTime>=crackle&&(!entry||t>=50)){
      crackle=c.currentTime+.04+.16*Math.random()
      for(let i=0;i<5;i++)strike(0,power*(.16+Math.random()*.34),.026+Math.random()*.083,i*.017,far?230:board?512:1130)
    }
    hiss(count?.026*ease(t,0,6):catching&&t>59||entry&&t>64?.048:0)
    chord.forEach((gain,i)=>gain(music?.009/(1+i*.47):0,music?1.52:.22))
    if(music){
      const at=t-(act==='decorate'?44:0)
      const motif=[440,659.25,587.33,369.99,293.66,493.88,440]
      if(at<36&&crossed(t-at+Math.floor(at/5)*5+.58)){
        const f=motif[Math.floor(at/5)%motif.length]
        for(const [mult,gain,len] of [[1,.035,5.5],[2.002,.014,3.1],[3.009,.009,1.32],[5.03,.003,.34]])
          strike(f*mult,gain,len,0,0,'music',.012)
      }
    }
    last=t
  }
  function pause(){
    stopTails()
    prev=''
    for(const bus of Object.values(buses))bus.gain.setTargetAtTime(0,c.currentTime,.018)
  }
  return {update,pause,dispose(){
    for(const n of active){n.stop();n.disconnect()}
    for(const b of Object.values(buses))b.disconnect()
    active.clear();tails.clear()
  }}
}
