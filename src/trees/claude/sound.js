// All envelopes use the shared clock and the three independently adjustable buses.
export function soundscape(audio) {
  const c=audio.context, live=new Set(), buses={};
  let started=false, key=0, next=1.8, car=14, asleep=false;
  const noise=c?.createBuffer(1,c.sampleRate*3,c.sampleRate);
  if(c){
    const a=noise.getChannelData(0);
    for(let j=0;j<a.length;j++)a[j]=Math.random()*2-1;
    for(const name of ['ambience','sfx','music']){
      buses[name]=c.createGain();
      buses[name].connect(audio.bus(name));
    }
  }
  function add(src,path,name,vol,attack,len,delay,pan) {
    const t=c.currentTime+delay, g=c.createGain();
    g.gain.setValueAtTime(.00001,t);
    g.gain.linearRampToValueAtTime(vol,t+attack);
    if(len)g.gain.exponentialRampToValueAtTime(.00001,t+len);
    if(path)src.connect(path);
    (path||src).connect(g);
    const dest=buses[name];
    if(pan && c.createStereoPanner){
      const p=c.createStereoPanner();p.pan.value=pan;
      g.connect(p).connect(dest);
    }else g.connect(dest);
    live.add(src);
    src.onended=()=>{live.delete(src);src.disconnect();g.disconnect();};
    src.start(t);
    if(len)src.stop(t+len+.1);
  }
  function air(freq,vol,len,attack=.015,delay=0,bus='sfx',pan=0){
    if(!c || asleep)return;
    const s=c.createBufferSource(),f=c.createBiquadFilter();
    s.buffer=noise;s.loop=true;
    f.type=bus==='ambience'?'lowpass':'bandpass';
    f.frequency.value=freq;f.Q.value=.74;
    s.playbackRate.value=.9+Math.random()*.2;
    add(s,f,bus,vol,attack,len,delay,pan);
  }
  function note(hz,vol,len,pan,metal=false) {
    const partials=metal?[1,2.71,4.18]:[1,2.003,3.009,4.022,6.049,1.003];
    partials.forEach((ratio,i)=>{
      const o=c.createOscillator();
      o.frequency.value=hz*ratio;
      add(o,null,metal?'sfx':'music',vol*[1,.42,.18,.095,.036,.29][i],.008+i*.003,
        len/(1+(i===5?.14:i*.38)),i===5?.032:0,pan);
    });
  }
  return {
    tick(dt,holdMusic=false) {
      if(asleep||!c||!audio.unlocked)return;
      if(!started){
        started=true;air(560,.033,0,2,0,'ambience',-.39);
        air(126,.057,0,3,0,'ambience');
      }
      if((car-=dt)<0){
        air(270,.114,8,2.7,0,'ambience',-.61);
        air(640,.044,6,2.1,1.7,'ambience',.13);
        car=31+Math.random()*28;
      }
      if(!holdMusic&&(next-=dt)<0){
        const sequence=[52,59,66,64,47,54,61,59,45,52,56,64,49,56,59];
        note(440*2**((sequence[key]-69)/12),.029,6+Math.random()*3,.18*Math.sin(key));
        next=[1.14,1.76,3.2,7.8,1.9,2.8,3.7,8.4,1.25,2.38,3.4,9.24,2.45,2.2,12][key];
        key=(key+1)%sequence.length;
      }
    },
    ink(){air(3100+Math.random()*1500,.018,.119,.022);air(1550,.011,.09,.022,.053);},
    paper(wide=false) {
      air(780,.068,.48,.065);
      for(let j=0;j<(wide?13:7);j++)air(1760+Math.random()*2000,.019+Math.random()*.017,.13,.012,.033*j);
    },
    bell(){if(c&&!asleep)note(1046.5,.027,3.3,-.54,true);},
    wax(){air(263,.26,.28,.006);air(900,.034,.13);},
    knock(pitch,pan){
      if(!c||asleep||!audio.unlocked)return;
      for(const ratio of [1,2.73]){
        const o=c.createOscillator(),hz=520*pitch*ratio;
        o.frequency.setValueAtTime(hz*1.23,c.currentTime);
        o.frequency.exponentialRampToValueAtTime(hz,c.currentTime+.037);
        add(o,null,'sfx',.048/ratio,.002,.145/ratio,0,pan);
      }
      air(1040,.026,.076,.002,0,'sfx',pan);
    },
    pause(v){asleep=v;for(const b of Object.values(buses))b.gain.setTargetAtTime(v?0:1,c.currentTime,.03);},
    dispose(){
      for(const s of live)s.stop();
      for(const b of Object.values(buses))b.disconnect();
      live.clear();
    }
  };
}
