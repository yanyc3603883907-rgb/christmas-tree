import { randomSource } from './paper.js';
import { cues, fade } from './typeset.js';

// 一次读出字形图集，避免逐字 getImageData 让 GPU 等待 CPU。
// DOM 中每个字的中心决定起点，取样位置限定在笔画内。
function readInk(lines, rng) {
  const glyphs = lines.filter(l => l.part !== 'then' && l.part !== 'forever')
    .flatMap(l => l.chars.map(node => ({ node, em: l.em })));
  const atlas = document.createElement('canvas');
  const side = 48, cols = 10;
  atlas.width = side * cols;
  atlas.height = side * Math.ceil(glyphs.length / cols);
  const ink = atlas.getContext('2d', { willReadFrequently: true });
  ink.font = '300 40px "Letter Serif", "Songti SC", "SimSun", serif';
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  glyphs.forEach((g, i) => {
    const rect = g.node.getBoundingClientRect();
    g.x = rect.left + rect.width / 2;
    g.y = rect.top + rect.height / 2;
    g.start = 4.3 * i / glyphs.length + rng() * .32;
    g.u = i % cols * side;
    g.v = Math.floor(i / cols) * side;
    const char = g.node.textContent;
    ink.fillText(char, g.u + 24, g.v + 23);
  });
  const { data } = ink.getImageData(0, 0, atlas.width, atlas.height);
  for (const g of glyphs) {
    const points = [];
    for (let y = 0; y < side; y++) {
      for (let x = 0; x < side; x++) {
        if (data[((g.v + y) * atlas.width + g.u + x) * 4 + 3] < 70 || rng() > .084) continue;
        let dx = (x - 24) / 40, dy = (y - 24) / 40;
        if ('，。'.includes(g.node.textContent)) { dx += .61; dy -= .61; }
        points.push({
          x: g.x + dx * g.em, y: g.y + dy * g.em, offset: rng() * .5,
          size: (.38 + rng() ** 2 * 1.04) * Math.sqrt(g.em / 18), sway: rng() * 6.28,
          vx: rng() * 28 - 18, vy: 16 + rng() * 32, life: 1.15 + rng() * 3.2
        });
      }
    }
    g.points = points;
  }
  atlas.width = atlas.height = 0;
  return glyphs;
}

export function snowfall(canvas, lines) {
  const rng = randomSource(261226);
  const glyphs = readInk(lines, rng);
  const scale = Math.min(1.5, window.devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const flakes = Array.from({ length: Math.round(w * h / 11000) }, () => ({
    x: rng() * w, y: rng() * h, scale: .55 + rng() ** 2 * 1.2, phase: rng() * Math.PI * 2
  }));

  return function draw(t) {
    const time = t - cues.scatter;
    ctx.clearRect(0, 0, w, h);
    const tint = Math.round(198 * fade(time, 5, 2.2));
    ctx.fillStyle = 'rgb(' + (31 + tint) + ',' + (27 + tint) + ',' + (23 + tint) + ')';
    for (const g of glyphs) {
      const age = time - g.start;
      const alpha = 1 - fade(age, .02, .82);
      if (alpha !== g.alpha) g.node.style.opacity = g.alpha = alpha;
      if (age < 0 || age > 4.9) continue;
      for (const p of g.points) {
        const a = age - p.offset;
        if (a <= 0 || a >= p.life) continue;
        const drift = a * a / (a + .83);
        const x = p.x + drift * (p.vx + 7 * Math.sin(p.sway + a * 1.75));
        const y = p.y + drift * p.vy + 3 * a * a;
        ctx.globalAlpha = .78 * fade(a, 0, .35) * (1 - fade(a, .38, p.life - .38));
        ctx.fillRect(x, y, p.size, p.size);
      }
    }
    if (t > cues.end - .85) {
      const a = t - cues.end + .85;
      for (const p of flakes) {
        ctx.globalAlpha = (.31 + .18 * Math.sin(p.phase)) * fade(a, 0, .4) * (1 - fade(a, .55, .3));
        ctx.beginPath();
        ctx.arc(p.x + 7 * Math.sin(a + p.phase), p.y + 18 * p.scale * a, p.scale * .7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
}
