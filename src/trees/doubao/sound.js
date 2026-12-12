import {random} from './studio.js'

// Small, dry transients here in the room, filtered music across the street.
export function soundscape(audio){
  const r=random(326),active=new Set()
  let c,noise,ambient,music,sfx,fire,wind,gust,hearth,box,nextPop=0,nextNote=0,n=0
  function source(src,target,gain,duration,delay=0,attack=.004){
    const t=c.currentTime+delay,g=c.createGain()
    src.connect(g);g.connect(target)
    g.gain.setValueAtTime(.00001,t)
    g.gain.exponentialRampToValueAtTime(gain,t+attack)
    g.gain.exponentialRampToValueAtTime(.00001,t+duration)
    src.start(t);src.stop(t+duration+.02)
    active.add(src);src.onended=()=>{active.delete(src);src.disconnect();g.disconnect()}
  }
  function tone(hz,gain,dur,bus=sfx,delay=0,end=hz){
    const o=c.createOscillator()
    o.frequency.setValueAtTime(hz,c.currentTime+delay)
    o.frequency.exponentialRampToValueAtTime(end,c.currentTime+delay+dur*.76)
    source(o,bus,gain,dur,delay,.008)
  }
  function rustle(freq,gain,dur,bus=sfx,delay=0,attack=.007){
    const src=c.createBufferSource(),filter=c.createBiquadFilter()
    src.buffer=noise;src.loop=true;src.playbackRate.value=r(.82,1.21)
    filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=.77
    filter.connect(bus);source(src,filter,gain,dur,delay,attack)
  }
  function loop(hz,bus=ambient){
    const src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain()
    src.buffer=noise;src.loop=true;src.playbackRate.value=r(.68,1.11)
    filter.type='lowpass';filter.frequency.value=hz;gain.gain.value=0
    src.connect(filter).connect(gain).connect(bus)
    src.start();active.add(src);return gain.gain
  }
  function init(outside){
    c=audio.context
    noise=c.createBuffer(1,c.sampleRate*4,c.sampleRate)
    const a=noise.getChannelData(0)
    for(let i=0;i<a.length;i++)a[i]=r(-1,1)
    const connect=name=>{const bus=c.createGain();bus.connect(audio.bus(name));return bus}
    sfx=connect('sfx');ambient=connect('ambience');music=connect('music')
    const throughGlass=(bus,hz)=>{
      const filter=c.createBiquadFilter()
      filter.type='lowpass';filter.Q.value=-2
      filter.frequency.value=outside?hz:15500
      filter.connect(bus)
      return filter
    }
    hearth=throughGlass(ambient,1040)
    box=throughGlass(music,910)
    music.gain.value=0
    fire=loop(476,hearth);wind=loop(1300);gust=loop(256)
  }
  function play(action){
    if(!c||!audio.unlocked)return
    switch(action){
      case 'paper':rustle(2132,.143,.407,sfx,0,.105);rustle(3766,.058,.28,sfx,.083,.09);break
      case 'clink':tone(852,.032,.196);tone(1449,.023,.182);break
      case 'spill':play('clink');rustle(821,.131,.62,sfx,.09,.124);tone(171,.044,.23,sfx,0,84);break
      case 'drink':tone(351,.037,.23,sfx,0,149);rustle(669,.09,.22);break
      case 'eat':for(let i=0;i<3;i++)rustle(1911-i*401,.152,.14,sfx,i*.185);break
      case 'wood':tone(r(91,105),.077,.127,sfx,0,51);rustle(562,.082,.151);break
      case 'rug':rustle(434,.069,.164);break
      case 'open':rustle(315,.124,.51);tone(123,.057,.163,sfx,.24,89);break
      case 'star':for(let i of [0,1,2])tone([523,659,988][i],.033,1.581,music,i*.183);break
    }
  }
  return {play,
    update(t,p,reading,outside=0){
      if(!audio.unlocked)return
      if(!c)init(outside)
      const inside=1-outside
      const f=inside/(1+Math.hypot(p.x+1.175,p.z+2.97)*.564)+outside*.24
      const w=1/(1+Math.hypot(p.x-1.51,p.z+3.49)*.47)
      const breeze=.71+.18*Math.sin(t*.56)+.11*Math.sin(t*1.34+2)
      hearth.frequency.setTargetAtTime(1040+14460*inside*inside,c.currentTime,.1)
      box.frequency.setTargetAtTime(910+14590*inside*inside,c.currentTime,.13)
      fire.setTargetAtTime(.166*f,c.currentTime,.28)
      wind.setTargetAtTime(inside*w*(.042+.011*Math.sin(t*.56))+outside*.087*breeze,c.currentTime,.24)
      gust.setTargetAtTime(outside*(.104+.16*breeze*breeze),c.currentTime,.38)
      music.gain.setTargetAtTime((reading?.35:1)*(inside*w+.128*outside),c.currentTime,.34)
      if(t>nextPop){
        rustle(r(1480,4800),r(.079,.188)*f,r(.04,.258),hearth)
        nextPop=t+r(.115,.725)
      }
      if(t>nextNote){
        const pitch=[64,71,69,0,66,0,62,0,59,66,64,0,62,59,0,0,0,0,0,0][n++%20]
        if(pitch){
          const hz=440*2**((pitch-69)/12)
          tone(hz,.054,2.83,box);tone(hz*2.002,.012,1.314,box)
        }
        nextNote=t+.882
      }
    },
    pause(mute){if(c)for(let b of [music,sfx,ambient])b.gain.setTargetAtTime(mute?0:1,c.currentTime,.03)},
    dispose(){
      for(const s of active){try{s.stop()}catch{}s.disconnect()}
      active.clear();for(const b of [music,sfx,ambient,hearth,box])b?.disconnect()
    }}
}
