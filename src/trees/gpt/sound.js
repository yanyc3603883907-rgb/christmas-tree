// Eight eighth notes to a bar, with a small lookahead on the shared audio clock.
export function sound(audio){
  const active=new Set(),harmony=[[38,62,66,69,76],[33,61,64,69,71],[35,59,62,66,73],[31,59,62,67,69]]
  let next=0,i=0
  function pluck(note,gain,duration,when,bus='music',shape='sine',slide=0){
    if(!audio.unlocked)return
    const c=audio.context,t=when??c.currentTime
    const osc=c.createOscillator(),amp=c.createGain()
    osc.type=shape
    const hz=440*2**((note-69)/12)
    osc.frequency.setValueAtTime(hz,t)
    if(slide)osc.frequency.exponentialRampToValueAtTime(hz*slide,t+duration*.6)
    amp.gain.setValueAtTime(.00001,t)
    amp.gain.linearRampToValueAtTime(gain,t+.005)
    amp.gain.exponentialRampToValueAtTime(.00001,t+duration)
    osc.connect(amp).connect(audio.bus(bus))
    active.add(osc)
    osc.onended=()=>{osc.disconnect();amp.disconnect();active.delete(osc)}
    osc.start(t);osc.stop(t+duration+.01)
  }
  return {
    type(){pluck(94,.026,.048,null,'sfx','triangle',.38)},
    ping(n=74){pluck(n,.076,.61,null,'sfx');pluck(n+12,.022,.28,null,'sfx')},
    pulse(act){
      if(!audio.unlocked||act==='preview')return
      const now=audio.context.currentTime
      if(next<now-.05)next=now+.01
      while(next<now+.11){
        const row=harmony[(i>>3)%4],beat=i%8,quiet=act==='astra'||act==='tree'||act==='end'
        if(!beat){
          pluck(row[0]+12,.049,1.55,next)
          pluck(row[2],.021,2.45,next)
        }
        if(!quiet&&beat%2===0)pluck(47,.042,.215,next,'music','sine',.33)
        const j=(i%64<32?[1,0,3,0,4,2,0,3]:[3,2,0,4,0,1,0,0])[beat]
        if(j&&(!quiet||beat%3===0))pluck(row[j]+(beat===3?12:0),quiet?.021:.034,.86,next,'music','triangle')
        next+=.25;i++
      }
    },
    stop(){for(const osc of active){osc.stop();osc.disconnect()}active.clear();next=0}
  }
}