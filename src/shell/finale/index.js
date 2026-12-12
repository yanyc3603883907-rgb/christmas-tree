// 终章：六件纪念物集齐后，回到开篇那页信纸。
// 纪念物以墨线逐一画在纸上（只有「一个黄色圆圈」是彩色的），然后那句信里的话再次出现，落款是今天。
// playFinale({ root, audio, mementos, trees }) → Promise（播完 resolve）

const ART = {
  // 墨线小画，viewBox 0 0 100 100
  bell: `<path d="M50 14v6M50 20c-11 0-17 11-17 26l-2 15c0 4-4 6-7 8h52c-3-2-7-4-7-8l-2-15c0-15-6-26-17-26z"/><path d="M44 72a6 6 0 0 0 12 0"/><path d="M36 44c2-8 6-13 12-15" class="thin"/>`,
  'red-scarf': `<path d="M18 34c14-8 30 6 46-2s20-4 20-4"/><path d="M18 44c14-8 30 6 46-2s20-4 20-4"/><path d="M58 40l5 34M68 38l6 34"/><path d="M63 74l-2 9M65.5 74.5l-.5 9M68.5 73.5l1 9M71.5 72.5l2 8M74 72l3.5 7"/>`,
  'paper-crane': `<path d="M8 62l36-10 6-24 8 24 34-14-28 22-12 14-10-12z"/><path d="M50 28l0 46M44 52l14 0" class="thin"/><path d="M8 62l4-6 6 4" class="thin"/>`,
  phaethon: `<ellipse cx="50" cy="52" rx="34" ry="11" transform="rotate(-18 50 52)" class="thin"/><circle cx="50" cy="52" r="2.2" class="dot"/><circle cx="80" cy="42" r="1.2" class="dot"/><path d="M80 42l9-4M80 42l7 1" class="thin"/>`,
  'yellow-circle': `<circle cx="50" cy="50" r="15" class="yellow"/>`,
  'marine-snow': `<circle cx="50" cy="44" r="2.4" class="dot"/><circle cx="43" cy="52" r="1.4" class="dot"/><circle cx="57" cy="54" r="1.7" class="dot"/><circle cx="51" cy="61" r="1" class="dot"/><path d="M50 44l-7 8M50 44l7 10M43 52l8 9M57 54l-6 7" class="thin"/><path d="M50 18v10M50 72v10" class="thin faint"/>`
};

const ORDER = ['spacex', 'doubao', 'claude', 'gemini', 'gpt', 'deepseek'];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function paperTexture(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.min(1600, w);
  c.height = Math.round(c.width * h / w);
  const g = c.getContext('2d');
  const img = g.createImageData(c.width, c.height);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 7;
    img.data[i] = 239 + n; img.data[i + 1] = 233 + n; img.data[i + 2] = 223 + n; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  g.globalAlpha = 0.05;
  g.strokeStyle = '#8a7a63';
  for (let k = 0; k < c.width * c.height / 5000; k++) {
    const x = Math.random() * c.width, y = Math.random() * c.height, l = 2 + Math.random() * 6, a = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
    g.lineWidth = 0.3 + Math.random() * 0.4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  return c.toDataURL('image/jpeg', 0.86);
}

function note(audio, freq, t = 0, dur = 3.2, gain = 0.12) {
  const c = audio.context;
  if (!c || c.state !== 'running') return;
  const now = c.currentTime + t;
  const out = c.createGain();
  out.gain.setValueAtTime(0, now);
  out.gain.linearRampToValueAtTime(gain, now + 0.01);
  out.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  out.connect(audio.bus('music'));
  [1, 2, 3.01, 4.2].forEach((m, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.value = freq * m;
    g.gain.value = [1, 0.32, 0.12, 0.05][i];
    o.connect(g).connect(out);
    o.start(now);
    o.stop(now + dur);
  });
}

export async function playFinale({ root, audio, mementos, trees }) {
  const w = window.innerWidth, h = window.innerHeight;
  const el = document.createElement('div');
  el.className = 'finale';
  const items = ORDER.map((id, i) => {
    const m = mementos[id];
    const def = trees.find((t) => t.id === id);
    const key = m && ART[m.id] ? m.id : null;
    return `<figure class="fn-item" style="--i:${i}">
      <svg viewBox="0 0 100 100" aria-hidden="true">${key ? ART[key] : '<circle cx="50" cy="50" r="2" class="dot"/>'}</svg>
      <figcaption><b>${m ? m.name : ''}</b><small>${String(i + 1).padStart(2, '0')} — ${def ? def.en : ''}</small></figcaption>
    </figure>`;
  }).join('');
  el.innerHTML = `
    <div class="fn-paper"></div>
    <div class="fn-light"></div>
    <div class="fn-count">06 / 06</div>
    <div class="fn-row">${items}</div>
    <p class="fn-line">即将来到的一年会使你在这样的生活里更为坚定。</p>
    <p class="fn-date">二〇二六年，圣诞节后第二日</p>`;
  const style = document.createElement('style');
  style.textContent = `
    .finale{position:fixed;inset:0;z-index:60;background:#050507;opacity:0;transition:opacity 1.6s var(--ease-out);overflow:hidden;color:#302c28}
    .finale.on{opacity:1}
    .fn-paper{position:absolute;inset:0;background-size:cover;opacity:0;transition:opacity 2.4s var(--ease-out)}
    .fn-light{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 2.4s var(--ease-out);
      background:radial-gradient(ellipse 80% 70% at 28% 22%,rgba(255,246,228,.55),transparent 60%),radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(60,44,28,.16) 100%)}
    .finale.lit .fn-paper,.finale.lit .fn-light{opacity:1}
    .fn-count{position:absolute;left:50%;top:calc(15vh + var(--safe-top));transform:translateX(-50%);font:400 10px/1 var(--mono);letter-spacing:.42em;padding-left:.42em;color:#6d6257;opacity:0;transition:opacity 1.2s}
    .finale.lit .fn-count{opacity:.8}
    .fn-row{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);display:flex;gap:clamp(10px,2.4vw,34px);transition:opacity 1.8s var(--ease-out),transform 1.8s var(--ease-out)}
    .finale.dim .fn-row{opacity:.42;transform:translate(-50%,-58%)}
    .fn-item{margin:0;width:clamp(64px,11vw,112px);text-align:center;opacity:0;transform:translateY(6px);transition:opacity 1.1s var(--ease-out),transform 1.1s var(--ease-out)}
    .fn-item.on{opacity:1;transform:none}
    .fn-item svg{width:100%;height:auto;overflow:visible}
    .fn-item path,.fn-item ellipse,.fn-item circle{fill:none;stroke:#2f2a25;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;
      stroke-dasharray:400;stroke-dashoffset:400;transition:stroke-dashoffset 2.2s cubic-bezier(.45,.05,.3,1)}
    .fn-item .thin{stroke-width:1;opacity:.75}
    .fn-item .faint{opacity:.35}
    .fn-item .dot{fill:#2f2a25;stroke:none}
    .fn-item .yellow{fill:#f1cf55;stroke:none;opacity:0;transition:opacity 1.6s}
    .fn-item.on path,.fn-item.on ellipse,.fn-item.on circle{stroke-dashoffset:0}
    .fn-item.on .yellow{opacity:1}
    .fn-item figcaption{margin-top:10px}
    .fn-item b{display:block;font:400 13px/1.5 var(--serif);letter-spacing:.08em;color:#302c28;font-weight:400}
    .fn-item small{display:block;margin-top:4px;font:400 8.5px/1 var(--mono);letter-spacing:.22em;color:#8a7d70}
    .fn-line,.fn-date{position:absolute;left:0;right:0;text-align:center;margin:0;opacity:0;filter:blur(4px);
      transition:opacity 1.4s var(--ease-out),filter 1.4s var(--ease-out)}
    .fn-line{top:68%;font:400 clamp(15px,2.2vw,19px)/1.8 var(--serif);letter-spacing:.14em;color:#2b2622}
    .fn-date{top:78%;font:400 12px/1.6 var(--serif);letter-spacing:.3em;color:#6d6257}
    .fn-line.on,.fn-date.on{opacity:1;filter:none}
    .finale.out{opacity:0;transition:opacity 2.6s var(--ease-out)}
  `;
  document.head.appendChild(style);
  el.querySelector('.fn-paper').style.backgroundImage = `url(${paperTexture(w, h)})`;
  root.appendChild(el);

  const skip = new Promise((r) => el.addEventListener('pointerup', () => r('skip'), { once: true }));
  const run = (async () => {
    await wait(30);
    el.classList.add('on');
    await wait(1600);
    el.classList.add('lit');
    note(audio, 293.66, 0.2, 5, 0.08); // D4
    await wait(2600);
    const scale = [587.33, 659.25, 739.99, 880, 987.77, 1174.66]; // D 大调五声
    const figs = [...el.querySelectorAll('.fn-item')];
    for (let i = 0; i < figs.length; i++) {
      figs[i].classList.add('on');
      note(audio, scale[i] / 2, 0, 3.6, 0.1);
      await wait(1500);
    }
    await wait(1800);
    el.classList.add('dim');
    await wait(900);
    el.querySelector('.fn-line').classList.add('on');
    note(audio, 146.83, 0, 6, 0.1); note(audio, 220, 0.05, 6, 0.06); note(audio, 293.66, 0.1, 6, 0.05);
    await wait(4200);
    el.querySelector('.fn-date').classList.add('on');
    await wait(5200);
  })();
  await Promise.race([run, skip]);
  el.classList.add('out');
  await wait(2600);
  el.remove();
  style.remove();
}
