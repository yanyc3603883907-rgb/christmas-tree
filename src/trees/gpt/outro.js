// 结尾：圆点从屏幕里飘出来，落到窗边的真松树上，一盏盏亮起，最后树顶的星。
// 画在一张覆盖全屏的 2D 画布上（在 WebGL 之上、外壳界面之下），坐标随房间的变换走。

import { colors, clamp, ease, sans, mono } from './paper.js'

const warm = [255, 214, 150]

export function createOutro(ctx, room) {
  const cv = document.createElement('canvas')
  cv.className = 'gpt-outro'
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
  ctx.ui.prepend(cv)
  const g = cv.getContext('2d')
  let W = 1, H = 1, dpr = 1
  const { bulbs, star, screen } = room.data
  // 每颗灯对应一粒从屏幕出发的圆点
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) }
  const seeds = bulbs.map((b, i) => ({
    from: [screen[0] + (screen[2] - screen[0]) * (.42 + .36 * rnd(i, 1)), screen[1] + (screen[3] - screen[1]) * (.18 + .62 * rnd(i, 2))],
    to: b,
    color: colors[i % colors.length],
    start: 3.2 + (i / bulbs.length) * 3.8 + rnd(i, 3) * .35,
    phase: rnd(i, 4) * 6.28
  }))
  const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]

  function resize(w, h, d) {
    W = w; H = h; dpr = Math.min(d, 2)
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
  }

  function glow(x, y, r, rgb, a) {
    const grd = g.createRadialGradient(x, y, 0, x, y, r)
    grd.addColorStop(0, `rgba(${rgb},${a})`)
    grd.addColorStop(.25, `rgba(${rgb},${a * .45})`)
    grd.addColorStop(1, `rgba(${rgb},0)`)
    g.fillStyle = grd
    g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill()
  }

  // t：结尾开始后的秒数（null = 不画）
  function draw(t, clock) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, W, H)
    if (t == null) return 0
    const f = room.frame()
    const unit = f.scale * 2.2
    g.globalCompositeOperation = 'lighter'
    let lit = 0
    for (const sd of seeds) {
      const k = clamp((t - sd.start) / 1.6)
      if (k <= 0) continue
      const e = ease(k)
      const a = f.map(...sd.from), b = f.map(...sd.to)
      // 弧线：先向上飘，再落下
      const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - H * .18
      const x = (1 - e) * (1 - e) * a[0] + 2 * (1 - e) * e * mx + e * e * b[0]
      const y = (1 - e) * (1 - e) * a[1] + 2 * (1 - e) * e * my + e * e * b[1]
      const c1 = hex(sd.color)
      const mixc = c1.map((v, i) => Math.round(v + (warm[i] - v) * clamp((k - .55) / .45)))
      if (k < 1) {
        glow(x, y, unit * (5 - 2 * e), mixc.join(','), .9)
        g.fillStyle = `rgb(${mixc.join(',')})`
        g.beginPath(); g.arc(x, y, unit * .9, 0, 6.2832); g.fill()
      } else {
        lit++
        const tw = .78 + .22 * Math.sin(clock * 2.1 + sd.phase)
        glow(b[0], b[1], unit * 5.5, warm.join(','), .55 * tw)
        g.fillStyle = `rgba(255,236,200,${.95 * tw})`
        g.beginPath(); g.arc(b[0], b[1], unit * .55, 0, 6.2832); g.fill()
      }
    }
    // 树的整体暖光（灯越多越亮）
    const share = lit / seeds.length
    if (share > 0) {
      const top = f.map(...star), base = f.map(star[0], .66)
      const cx = top[0], cy = (top[1] + base[1]) / 2
      glow(cx, cy, (base[1] - top[1]) * .9, '255,190,120', .16 * share)
    }
    // 树顶的星
    const sk = clamp((t - 7.6) / 1.2)
    if (sk > 0) {
      const [sx, sy] = f.map(...star)
      const r = unit * 3.2 * (1 + .15 * Math.sin(clock * 1.7)) * ease(sk)
      glow(sx, sy, r * 4, '255,228,160', .8 * sk)
      g.fillStyle = `rgba(255,242,205,${sk})`
      g.beginPath()
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? r * .42 : r, ang = -Math.PI / 2 + i * Math.PI / 5
        g.lineTo(sx + Math.cos(ang) * rr, sy + Math.sin(ang) * rr)
      }
      g.closePath(); g.fill()
    }
    g.globalCompositeOperation = 'source-over'
    // 字卡
    const ck = clamp((t - 9.2) / 1.4)
    if (ck > 0) {
      g.fillStyle = `rgba(255,246,228,${.9 * ck})`
      g.font = `600 ${Math.max(10, H * .025)}px ${sans}`
      g.textAlign = 'center'
      g.letterSpacing = '0.04em'
      g.fillText('MERRY CHRISTMAS, FROM 1908 TO 2026', W / 2, H * .925)
      g.font = `500 ${Math.max(8, H * .019)}px ${mono}`
      g.fillStyle = `rgba(255,246,228,${.5 * ck})`
      g.fillText('An unofficial fan tribute. Not affiliated with OpenAI.', W / 2, H * .925 + Math.max(14, H * .038))
    }
    return lit / seeds.length
  }

  return {
    resize,
    draw,
    dispose() { cv.remove() }
  }
}
