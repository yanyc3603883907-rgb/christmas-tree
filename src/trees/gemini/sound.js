// All envelopes live on the shared audio clock. Nothing starts until the shell unlocks audio.
export function mountainSound(audio) {
  let a, wind, nextSlide, barkAt, pending = -1, chordPending = false;
  const nodes = new Set(), sources = new Set();
  const pitches = [55,57,60,62,64,67,69,72,74,76,79,84];
  function gain(bus, level=0) {
    const g = a.createGain();
    nodes.add(g);
    g.gain.value = level;
    g.connect(audio.bus(bus));
    return g;
  }
  function filter(type,frequency,q) {
    const node = a.createBiquadFilter();
    node.type=type;
    node.frequency.value=frequency;
    node.Q.value=q;
    nodes.add(node);
    return node;
  }
  function play(source,chain,t,duration) {
    sources.add(source);
    chain.reduce((from,to)=>from.connect(to),source);
    source.onended=()=>{
      sources.delete(source);
      source.disconnect();
      for (const node of chain) {
        node.disconnect();
        nodes.delete(node);
      }
    };
    source.start(t);
    if (duration) source.stop(t+duration);
  }
  function noise() {
    const src = a.createBufferSource();
    src.buffer = wind.buffer;
    src.loop=true;
    return src;
  }
  function envelope(g,t,duration,amp,attack) {
    g.gain.setValueAtTime(.00001,t);
    g.gain.linearRampToValueAtTime(amp,t+attack);
    g.gain.exponentialRampToValueAtTime(.00001,t+duration);
  }
  function pan(x) {
    const node = a.createStereoPanner ? a.createStereoPanner() : a.createGain();
    if(node.pan) node.pan.value=x;
    nodes.add(node);
    return node;
  }
  function init() {
    a=audio.context;
    const buffer=a.createBuffer(1,a.sampleRate*6,a.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
    wind={buffer, level:gain('ambience'), tone:filter('bandpass',195,.76)};
    play(noise(),[wind.tone,wind.level],a.currentTime);
    const high=noise();
    high.playbackRate.value=.83;
    play(high,[filter('bandpass',840,.51),pan(-.25),gain('ambience',.009)],a.currentTime);
  }
  function dog(t) {
    // A low, short vocal onset. The second, filtered copy is the echo across the valley.
    for(const delay of [0,.39]) {
      const src=a.createOscillator();
      src.type='sawtooth';
      const start=t+delay, g=gain('ambience');
      src.frequency.setValueAtTime(194,start);
      src.frequency.exponentialRampToValueAtTime(346,start+.066);
      src.frequency.exponentialRampToValueAtTime(153,start+.26);
      envelope(g,start,.47,delay?.002:.008,.047);
      play(src,[filter('lowpass',delay?440:920,.68),pan(delay?.19:-.61),g],start,.5);
    }
  }
  function slide(t) {
    for(const [offset,amp,hz] of [[0,.028,2700],[.32,.053,1320],[.68,.095,290]]) {
      const g=gain('ambience');
      const f=filter('bandpass',hz,.72);
      f.frequency.exponentialRampToValueAtTime(hz*.46,t+offset+.53);
      envelope(g,t+offset,.83,amp,.095);
      play(noise(),[f,pan(.46),g],t+offset,.85);
    }
  }
  function tone(midi,t,len,amp,attack,side,harmonic=1) {
    const src=a.createOscillator(), g=gain('music');
    src.frequency.value=440*2**((midi-69)/12)*harmonic;
    envelope(g,t,len,amp,attack);
    play(src,[pan(side),g],t,len+.03);
  }
  function note(i) {
    if(!a || !audio.unlocked) { pending=i; return; }
    const t=a.currentTime, p=pitches[i];
    tone(p,t,2.75,.096,.019,.19);
    tone(p,t,1.25,.034,.012,.27,2.003);
    tone(p,t,.51,.012,.006,.11,3.014);
    tone(p,t+.215,3.65,.019,.115,-.42,.999);
  }
  function chord() {
    if(!a || !audio.unlocked) { chordPending=true; return; }
    tone(84,a.currentTime+.52,1.8,.041,.055,.19,2.002);
    [48,55,60,64,69,74].forEach((m,i)=>{
      for(const side of [-1,1])
        tone(m,a.currentTime+i*.075,9,.026,1.1,.5*side,1+side*.0019);
    });
  }
  return {
    note,chord,
    shutter(){
      if(!audio.context) return;
      if(!a) init();
      for(const [delay,hz,amp] of [[0,3200,.23],[.018,980,.15],[.088,1850,.28],[.1,480,.21]]){
        const g=gain('sfx'), t=a.currentTime+delay;
        envelope(g,t,.078,amp,.001);
        play(noise(),[filter('bandpass',hz,1),g],t,.08);
      }
    },
    update(slow,hush,windOnly=false) {
      if(!audio.unlocked) return;
      if(!a) init();
      if(pending>=0) {note(pending);pending=-1;}
      if(chordPending) {chord();chordPending=false;}
      const t=a.currentTime;
      const gust=.5+.32*Math.sin(t*.76)+.18*Math.sin(t*1.39);
      wind.level.gain.setTargetAtTime((.098+.165*gust)*(hush?.7:slow?.26:1),t,.18);
      wind.tone.frequency.setTargetAtTime(164+152*gust,t,.42);
      if(windOnly) return;
      if(nextSlide==null) {nextSlide=t+6;barkAt=t+13;}
      if(t>barkAt) {dog(t);barkAt=Infinity;}
      if(t>nextSlide) {slide(t);nextSlide=t+17+Math.random()*24;}
    },
    dispose(){
      for (const src of sources) {
        src.onended=null;
        src.stop();
        src.disconnect();
      }
      for (const node of nodes) node.disconnect();
      sources.clear();
      nodes.clear();
    }
  };
}
