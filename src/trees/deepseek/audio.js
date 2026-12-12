// All nodes terminate on the shell's buses. The delay line is local to this dive.
export function hydrophone(audio){
 let ac,wind,filter,engine,prop,echo,send,sfx,song,ambient
 const nodes=[],sources=new Set()
 function gain(to,value=1){
   const n=ac.createGain();n.gain.value=value;n.connect(to);nodes.push(n);return n
 }
 function source(s){
   sources.add(s);s.onended=()=>{sources.delete(s);s.disconnect()};return s
 }
 function init(){
   if(ac||!audio.unlocked)return
   ac=audio.context
   ambient=gain(audio.bus('ambience'));song=gain(audio.bus('music'));sfx=gain(audio.bus('sfx'))
   echo=ac.createDelay(3);echo.delayTime.value=1.32;nodes.push(echo)
   send=gain(echo,.49);echo.connect(song)
   const damp=ac.createBiquadFilter();damp.frequency.value=640;nodes.push(damp)
   echo.connect(damp);damp.connect(gain(echo,.56))
   const a=ac.createBuffer(1,ac.sampleRate*7,ac.sampleRate),d=a.getChannelData(0)
   let last=0
   for(let j=0;j<d.length;j++){last=.67*last+.33*(Math.random()-.5);d[j]=last}
   const waves=source(ac.createBufferSource());waves.buffer=a;waves.loop=true
   filter=ac.createBiquadFilter();filter.frequency.value=1540;nodes.push(filter)
   wind=gain(ambient,0);waves.connect(filter).connect(wind);waves.start()
   engine=gain(ambient,0);prop=source(ac.createOscillator())
   prop.type='triangle';prop.connect(engine);prop.start()
 }
 function tone(hz,end,seconds,v,delay=0,attack=.016,music=false){
   if(!ac)return
   const s=source(ac.createOscillator()),g=ac.createGain(),start=ac.currentTime+delay
   s.frequency.setValueAtTime(hz,start);s.frequency.exponentialRampToValueAtTime(end,start+seconds*.82)
   g.gain.setValueAtTime(.00001,start);g.gain.linearRampToValueAtTime(v,start+attack)
   g.gain.exponentialRampToValueAtTime(.00001,start+seconds)
   s.connect(g);g.connect(music?song:sfx);g.connect(send)
   s.start(start);s.stop(start+seconds+.03)
 }
 function whale(v=1){
   for(const [start,hz,to,dur] of [[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]]){
     for(const [harmonic,amp] of [[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]]){
       tone(hz*harmonic,to*harmonic,dur,amp*v,start,.68+harmonic*.09,true)
     }
   }
 }
 function update(t,wet,speed){
   init();if(!ac)return
   const now=ac.currentTime
   filter.frequency.setTargetAtTime(2120-1940*wet,now,.14)
   wind.gain.setTargetAtTime((.28-.12*wet)*(.78+.2*Math.sin(t*1.22)+.13*Math.cos(t*.61)),now,.23)
   engine.gain.setTargetAtTime((.004+.026*speed)*wet,now,.15)
   prop.frequency.setTargetAtTime(48+speed*34+1.2*Math.sin(t*11),now,.13)
 }
 return {update,whale,note(hz){tone(hz,hz*1.001,1.2,.024);tone(hz*2.01,hz*2,1.5,.006)},
  ping(){tone(1060,822,2.33,.072);tone(533,412,1.84,.03)},
  dip(){tone(147,36,2.2,.18,0,.09)},
  pause(mute){if(ac)for(const bus of [ambient,sfx,song])bus.gain.setTargetAtTime(+!mute,ac.currentTime,.05)},
  dispose(){for(const s of sources){s.stop();s.disconnect()}for(const n of nodes)n.disconnect()}
 }
}