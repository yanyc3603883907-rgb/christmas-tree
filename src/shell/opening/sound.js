import { cues } from './typeset.js';
import { randomSource } from './paper.js';

function makeNoise(ctx, seconds, channels, impulse = false) {
  const buffer = ctx.createBuffer(channels, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const rng = randomSource(261208);
  for (let channel = 0; channel < channels; channel++) {
    const data = buffer.getChannelData(channel);
    let a = 0, b = 0, c = 0;
    for (let i = 0; i < data.length; i++) {
      const white = rng() * 2 - 1;
      if (impulse) {
        const t = i / ctx.sampleRate - .023;
        data[i] = t < 0 ? 0 : white * Math.min(1, t * 38) * Math.exp(-2.9 * t);
      } else {
        // 三段递归低通叠成近似粉噪，循环接缝各收 5 ms。
        a = .99765 * a + .099046 * white;
        b = .963 * b + .2965164 * white;
        c = .57 * c + 1.0526913 * white;
        data[i] = (a + b + c + .1848 * white) * .16 *
          Math.min(1, i / 240, (data.length - i) / 240);
      }
    }
  }
  return buffer;
}

export function score(audio) {
  const ctx = audio.context;
  if (!ctx) return null;
  const live = new Set();
  function start(source, at, until) {
    live.add(source);
    source.onended = () => {
      live.delete(source);
      source.disconnect();
    };
    source.start(at);
    if (until) source.stop(until);
  }
  function gain(value, target) {
    const node = ctx.createGain();
    node.gain.value = value;
    node.connect(target);
    return node;
  }

  const music = gain(1, audio.bus('music'));
  const sfx = gain(1, audio.bus('sfx'));
  const air = ctx.createConvolver();
  air.buffer = makeNoise(ctx, 2.7, 2, true);
  air.connect(gain(.26, music));
  const strings = gain(1, music);
  strings.connect(air);
  const noise = makeNoise(ctx, 5.7, 1);

  function filteredNoise(type, hz, q, target, time, duration) {
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = hz;
    filter.Q.value = q;
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = !duration;
    const envelope = gain(0, target);
    source.connect(filter).connect(envelope);
    start(source, time, duration && time + duration);
    return envelope.gain;
  }

  const room = filteredNoise('lowpass', 520, -.5, sfx, ctx.currentTime);
  room.setTargetAtTime(.010, ctx.currentTime, .84);
  function paper() {
    const t = ctx.currentTime;
    const g = filteredNoise('bandpass', 1720, .69, sfx, t, 1.3);
    g.setValueAtTime(0, t);
    g.linearRampToValueAtTime(.016, t + .18);
    g.exponentialRampToValueAtTime(.002, t + .41);
    g.linearRampToValueAtTime(.006, t + .52);
    g.exponentialRampToValueAtTime(.00001, t + 1.26);
  }

  function partial(freq, velocity, t, attack, tail, target) {
    const o = ctx.createOscillator();
    const env = gain(0, target);
    o.frequency.value = freq;
    o.connect(env);
    const peak = t + attack;
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(velocity, peak);
    env.gain.exponentialRampToValueAtTime(velocity * .42, peak + tail * .075);
    env.gain.exponentialRampToValueAtTime(.000001, peak + tail);
    start(o, t, peak + tail + .02);
  }

  function piano(midi, level, offset = 0) {
    const t = ctx.currentTime + offset;
    const hz = 440 * 2 ** ((midi - 69) / 12);
    // 高阶分音略偏尖、衰减更快。双弦的微小音差留下缓慢的拍频。
    const tail = 10 * (293.66 / hz) ** .35;
    [.66, .41, .22, .11, .062, .032, .019, .009].forEach((amplitude, i) => {
      const n = i + 1;
      const freq = hz * n * Math.sqrt(1 + .00024 * (n * n - 1));
      partial(freq, level * amplitude, t, .009 / Math.sqrt(n), tail / n ** 1.17, strings);
    });
    partial(hz * 1.00135, level * .29, t + .003, .018, tail * .93, strings);
    partial(114, level * .2, t, .004, .29, strings);
    const felt = filteredNoise('bandpass', hz * 2.9, .8, strings, t, .093);
    felt.setValueAtTime(0, t);
    felt.linearRampToValueAtTime(level * .8, t + .005);
    felt.exponentialRampToValueAtTime(.00001, t + .089);
  }

  function bell() {
    const t = ctx.currentTime;
    for (const [multiple, amplitude, tail] of [
      [.501, .010, 12], [1, .017, 13], [1.003, .006, 10], [1.202, .007, 8],
      [1.508, .004, 7], [2.008, .004, 6], [2.65, .002, 4], [3.21, .001, 3]
    ]) {
      partial(440 * multiple, amplitude, t, .15, tail, strings);
    }
  }

  const events = [
    [.68, paper],
    [cues.first, () => piano(66, .085)],
    [cues.second, () => piano(64, .078)],
    [cues.forever, () => { piano(50, .069); piano(57, .043, .047); piano(54, .026, .091); }],
    [cues.yours, paper],
    [cues.name, () => piano(59, .058)],
    [cues.then, () => piano(62, .056)],
    [cues.wash + 1.42, bell],
    [cues.scatter - .6, paper]
  ];
  let next = 0, fading = false;
  function fade(seconds) {
    if (fading) return;
    fading = true;
    for (const node of [music, sfx]) {
      node.gain.setValueAtTime(1, ctx.currentTime);
      node.gain.linearRampToValueAtTime(0, ctx.currentTime + seconds);
    }
  }
  return {
    update(t) {
      while (next < events.length && events[next][0] <= t) {
        const [time, play] = events[next++];
        if (t - time < .45) play();
      }
      if (t >= cues.end - 4) fade(3.8);
    },
    seek(t) {
      next = 0;
      while (next < events.length && events[next][0] < t) next++;
    },
    fade,
    dispose() {
      for (const source of live) {
        source.stop();
        source.disconnect();
        source.onended = null;
      }
      live.clear();
      air.disconnect();
      strings.disconnect();
      music.disconnect();
      sfx.disconnect();
    }
  };
}
