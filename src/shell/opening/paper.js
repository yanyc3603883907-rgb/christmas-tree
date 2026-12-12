// 纸面只在换方向时重绘。固定纸浆分布，避免颗粒在读信时闪动。
export function randomSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function pulp(random, step, width, height) {
  const nx = Math.ceil(width / step) + 1;
  const field = Float32Array.from({ length: nx * (Math.ceil(height / step) + 1) }, () => random() - .5);
  return (x, y) => {
    const u = x / step, v = y / step;
    const a = Math.floor(u), b = Math.floor(v), i = b * nx + a;
    const upper = field[i] + (field[i + 1] - field[i]) * (u - a);
    const lower = field[i + nx] + (field[i + nx + 1] - field[i + nx]) * (u - a);
    return upper + (lower - upper) * (v - b);
  };
}

export function illuminate(canvas, w, h) {
  const scale = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(1450000 / (w * h)));
  const width = canvas.width = Math.round(w * scale);
  const height = canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d', { alpha: false });
  const sheet = ctx.createImageData(width, height);
  const rng = randomSource(19081226);
  const fine = pulp(rng, 3, width, height);
  const coarse = pulp(rng, 13, width, height);
  const cloud = pulp(rng, 65, width, height);
  const { sin, exp } = Math;
  // 书脊的反光极窄。两边随纸面曲率变化，页脚略向光源卷起。
  for (let j = 0, i = 0; j < height; j++) {
    const y = j / height;
    const spine = .976 + .008 * y - .003 * sin(y * 3.8);
    const bend = sin(y * 7) * .12;
    for (let k = 0; k < width; k++) {
      const x = k / width;
      const d = (spine - x) * Math.min(1.4, w / h);
      const gutter = 52 * exp(-Math.abs(d) * 37) + 31 * exp(-Math.abs(d) * 540);
      const lamp = 39 * (x - .24) ** 2 + 26 * (y - .19) ** 2 + 16 * x * y;
      const corner = 8 * ((x * 2 - 1) ** 4 + (y * 2 - 1) ** 4);
      const curl = 2.3 * sin(x * 20 + y * 2 + bend) + .9 * sin(x * 49 - y * 5 + 4 * bend);
      const fiber = (rng() + rng() - 1) * 8 + 6 * fine(k, j) + 4 * coarse(k, j) + 4 * cloud(k, j);
      const loss = lamp + corner + gutter - curl;
      sheet.data[i++] = 244 - .93 * loss + fiber;
      sheet.data[i++] = 238 - 1.05 * loss + fiber;
      sheet.data[i++] = 227 - 1.16 * loss + fiber;
      sheet.data[i++] = 255;
    }
  }
  ctx.putImageData(sheet, 0, 0);
  ctx.lineCap = 'round';
  for (let i = 0; i < width * height / 65; i++) {
    const x = rng() * width, y = rng() * height;
    const angle = rng() * Math.PI;
    const l = (1 + rng() ** 3 * 7) * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + l * .6 * Math.cos(angle + .34), y + l * .6 * sin(angle + .34),
      x + l * Math.cos(angle), y + l * sin(angle));
    ctx.lineWidth = (.18 + rng() * .44) * scale;
    ctx.strokeStyle = rng() < .57 ? 'rgba(255,254,238,.13)' : 'rgba(96,68,39,.056)';
    ctx.stroke();
  }
}
