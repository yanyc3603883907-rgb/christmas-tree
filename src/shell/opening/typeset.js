import { letter } from './letter.js';

export const cues = {
  first: 3.3, second: 12.5, forever: 21, yours: 25.6, name: 27.2,
  then: 31.4, wash: 38.6, now: 42, scatter: 50, end: 59.6
};

export function fade(t, start, duration) {
  const x = Math.max(0, Math.min(1, (t - start) / duration));
  return x * x * (3 - 2 * x);
}

export function typeset(print) {
  const { width, height } = print.getBoundingClientRect();
  const tall = width / height < .92;
  const size = Math.min(34, tall ? Math.min(width / 18.6, height / 32) :
    Math.min(width / 26.5, height / 20.75));
  const step = Math.min(size * (tall ? 2.02 : 2.82), width * (tall ? .106 : .073));
  const rows = tall ? 25 : 15;
  const length = rows * size * 1.058;
  const top = (height - length) * .47;
  const foot = top + length;
  const lines = [];
  print.replaceChildren();

  function column(part, content, x, y, em, delay = 0, duration = 2.6) {
    const el = document.createElement('span');
    el.className = 'opening-line';
    el.dataset.part = part;
    el.style.left = Math.round(width * .485 + step * x - em / 2) + 'px';
    el.style.top = Math.round(y) + 'px';
    el.style.fontSize = em.toFixed(2) + 'px';
    const chars = Array.from(content, value => {
      const char = document.createElement('span');
      char.textContent = value;
      if (value === '·') char.className = 'opening-dot';
      el.appendChild(char);
      return char;
    });
    print.appendChild(el);
    lines.push({ part, el, chars, start: cues[part] + delay, duration, em });
  }

  // 先按句，再按版心折行。两种版心都不让逗号、句号落在列首。
  if (tall) {
    column('first', letter.first.slice(0, 25), 3.8, top, size, 0, 3.8);
    column('first', letter.first.slice(25), 2.8, top, size, 3.7, 3.7);
    column('second', letter.second, 1.8, top, size, 0, 4.7);
  } else {
    for (let n = 0; n < 3; n++) {
      column('first', letter.first.slice(n * rows, (n + 1) * rows), 5.1 - n, top, size, n * 2.35, 2.8);
    }
    column('second', letter.second.slice(0, rows), 2.1, top, size, 0, 2.8);
    column('second', letter.second.slice(rows), 1.1, top, size, 2.3, 2.4);
  }
  const sign = size * .87;
  const date = size * .755;
  column('forever', letter.forever, tall ? .36 : -.7, top + length * .26, size * 1.06, 0, 2.9);
  column('yours', letter.yours, tall ? -1.04 : -2.36, foot - sign * 11.6, sign, 0, 2);
  column('name', letter.name, tall ? -1.95 : -3.17, foot - sign * 10.6, sign);
  for (const part of ['then', 'now']) {
    column(part, letter[part], tall ? -3.65 : -5.1, foot - letter[part].length * date * 1.1, date, 0, 3.1);
  }
  return lines;
}

export function develop(lines, t, reduced) {
  for (const line of lines) {
    const { el, part, start, duration } = line;
    const ink = fade(t, start, duration);
    const wash = part === 'then' ? fade(t, cues.wash, 3.1) : 0;
    const night = part === 'forever' ? fade(t, 54.5, 2.1) : 0;
    const out = part === 'forever' ? fade(t, 57, 2.25) : reduced ? fade(t, 51, 2.25) : 0;
    const opacity = ink * (1 - wash ** 1.6) * (1 - out);
    if (opacity === line.opacity && night === line.night) continue;
    line.opacity = opacity;
    line.night = night;
    el.style.opacity = opacity;
    if (!opacity) continue;
    // 先让旧日的墨线在毛细纤维里变粗，再让轮廓散掉。
    if (part === 'then' && !reduced) {
      const bleed = Math.sin(wash * Math.PI);
      el.style.textShadow = wash === 0 ? 'none' :
        '0 0 .08em rgba(50,36,21,' + bleed * .84 + '), .05em .06em .21em rgba(67,41,22,' + bleed * .6 + ')';
    }
    const blur = 4 * (1 - ink) ** 2 + 5.6 * wash ** 1.5;
    el.style.filter = reduced || blur < .04 ? 'none' : 'blur(' + blur.toFixed(2) + 'px)';
    el.style.transform = reduced || ink === 1 ? 'none' : 'translateY(' + (4 * (1 - ink)) + 'px)';
    const value = Math.round(69 * (1 - ink) + 196 * night);
    el.style.color = 'rgb(' + (22 + value) + ',' + (19 + value) + ',' + (15 + value) + ')';
  }
}
