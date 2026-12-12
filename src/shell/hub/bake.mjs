// 用 node src/shell/hub/bake.mjs 离线烘焙。以画高作单位，原点在穹顶轴线上方。
// 运行时只采样这张底片，风雪、雾里的灯和纪念物另在 GPU 上计算。
import { deflateSync, crc32 } from 'node:zlib';
import { writeFileSync } from 'node:fs';

let seed = 12081226;
const random = () => ((seed = Math.imul(seed,1664525) + 1013904223 >>> 0) / 4294967296);
const tile = Float32Array.from({length: 512 ** 2}, () => random()*2-1);
const mix = (a,b,t) => a + t*(b-a);
const sat = t => Math.max(0, Math.min(1,t));
const ease = t => t*t*(3-2*t);
const smooth = (a,b,v) => ease(sat((v-a)/(b-a)));
const gauss = x => Math.exp(-x*x);
function noise(x,y) {
  const a = Math.floor(x), b = Math.floor(y);
  const i = a&511, j = (a+1)&511, k = (b&511)*512, l = ((b+1)&511)*512;
  const u = ease(x-a);
  return mix(mix(tile[k+i],tile[k+j],u),mix(tile[l+i],tile[l+j],u),ease(y-b));
}
function fractal(x,y,n=6,r=.53) {
  let h=0, f=1;
  while (n--) {
    h += f*noise(x,y);
    x = x*2.04 + 31;
    y = y*2.01 + 155;
    f *= r;
  }
  return h;
}
const blend = (a,b,t) => a.map((v,i) => mix(v,b[i],t));
const add = (a,d) => a.map(v => v+d);
const horizon = .655;
const sky = [
  [0,[118,133,151]], [.24,[177,185,190]], [.46,[224,213,199]],
  [.57,[243,213,186]], [.65,[243,217,193]], [.71,[243,221,205]]
];
const mountains = [
  [.577,.039,4,[179,161,156]], [.607,.026,9,[164,150,146]], [.633,.016,15,[155,147,146]]
];
function air(x,y) {
  const i = sky.findIndex(([v]) => v>y);
  const [a,p] = sky[i-1], [b,q] = sky[i];
  let col = blend(p,q,(y-a)/(b-a));
  const bank = fractal(3*x+7, y*14 + .26*noise(x*4,6*y),7,.57);
  const streak = fractal(5*x,36*y + .62*bank,5);
  col = add(col, (bank*6 + streak*3)*(.4+.8*gauss((y-.43)*5)));
  col = blend(col,[255,241,214],.48*gauss((x+.56)*1.85)*gauss((y-.566)*6));
  for (const [base,h,f,rock] of mountains) {
    const ridge = base + h*fractal(x*f, 12*f, 8,.57) + .013*Math.cos(6*x);
    if (y<ridge) continue;
    const slope = fractal(x*41+y*23, y*31,5);
    const fog = .22+.72*smooth(ridge-.005,horizon+.003,y)+.09*streak;
    col = blend(col,add(rock,9*slope),sat(1-fog));
  }
  return col;
}
function plain(x,y) {
  const t = (y-horizon)/.345;
  const z = 1/(.085 + t);
  const dunes = fractal((x+.22)*z*2,z*3,5);
  const warp = .18*fractal(x*4,z*7,4);
  const drift = fractal((x+.1)*z*8, z*34 + warp*3 + dunes, 6,.63);
  const powder = fractal(x*68*z,z*250 + drift,4,.67);
  const scree = smooth(.45,1.42, drift+.52*dunes + .44*powder + (random()-.5)*.65);
  const sun = smooth(-1.1,1.1, dunes+.38*drift);
  const snow = blend([159,161,168],[232,224,211],sun*.74+.18);
  let col = blend(snow,[133,113,98],scree*(.17+.78*t));
  col = add(col,(3*drift+powder*6+(random()-.5)*19)*(t+.21) - t*15);
  col = blend(col, [228,208,190],.7*Math.exp(-t*6));
  // 投影与一层贴地吹雪
  const shadow = smooth(.247,.204,Math.abs(x-.014-t*1.98)) * smooth(.25,.025,t);
  col = blend(col,[98,98,107],shadow*.67);
  return col;
}
function shelter(x,y,col) {
  const u = x/.217;
  const v = (.692-y)/.215;
  if (Math.abs(u)>1.018 || v>1.1 || v<-.06) return col;
  const ground = .683-.009*u*u+.0018*fractal(24*x,4,5);
  const strata = fractal(23*x,y*117,4,.62);
  const rim = 1-u*u-v*v + strata*.0025;
  if (rim<0 || y>ground) return col;
  const normal = Math.sqrt(rim);
  const light = -.86*u + .38*v - .32*normal;
  const reflected = .32*gauss(v*5);
  const shade = blend([104,91,85],[237,203,165],sat(.18+light*.93+reflected*.45));
  const joint = y*76+.072*strata+.06*u*u;
  const bands = noise(Math.floor(joint),8)*3 - 8*gauss((joint-Math.round(joint))*10);
  const pores = (random()-.5)*18 + 4*fractal(414*x,461*y,3);
  let wall = add(shade, pores + bands + strata*4 + 5*fractal(31*x,28*y,4));
  if (v>.35) wall = blend(wall,[244,224,202],smooth(.031,.0,rim)*.65);
  // 厚墙切出窄长的门洞。内侧一面收一点天光。
  const portal = (x+.038)/.021;
  const arch = .558+.019*(1-Math.sqrt(Math.max(0,1-portal*portal)));
  if (Math.abs(portal)<1 && y>arch) {
    const inner = (x+.042)/.016;
    const head = .567+.016*(1-Math.sqrt(Math.max(0,1-inner*inner)));
    wall = Math.abs(inner)<1 && y>head ? [42,34,29] :
      add([78,59,47],32*portal + pores*.35 - 23*smooth(.596,.56,y));
  }
  const blowing = .06+.27*smooth(.631,ground,y)+.04*noise(18*x,140*y);
  return blend(wall,[222,203,186],blowing);
}
// 前景几组人影。脚边、裙摆、肩线和头颈按高度分开。
const figures = [
  [-.34,.705,.027,0],[-.31,.702,.025,1],[-.295,.702,.024,2],
  [-.242,.714,.030,0],[-.21,.717,.031,1],[-.194,.714,.029,2],
  [-.152,.704,.023,0],[.091,.703,.026,2],[.109,.705,.027,0]
];
function people(x,y,col) {
  for (const [cx,foot,height,k] of figures) {
    const a = (x-cx)/height, h = (foot-y)/height;
    if (h>1 || h<-.27 || a<-.18 || a>1.17) continue;
    if (h<0) col=add(col,-43*gauss((h+.17*a)*26)*(1-a*.84));
    if (Math.abs(a)>.18 || h<0) continue;
    const hood = (a+.016)**2 + (h-.92)**2*.59 < .004;
    const width = .149 - .041*h - .061*smooth(.78,.86,h);
    if (hood || (h<.86 && (h>.1 ? Math.abs(a-.022*h)<width : Math.abs(Math.abs(a)-.053)<.031))) {
      col = add([[62,52,48],[143,111,87],[93,82,74]][k], (a<-.056?33:0)+7*Math.sin(a*54));
    }
  }
  return col;
}

const width=2048, height=960, stride=width*3+1;
const pixels = Buffer.alloc(height*stride);
for(let j=0;j<height;j++) {
  for(let i=0;i<width;i++) {
    const pixel=[0,0,0];
    // 边缘超采样
    const n = j>height*.45 && j<height*.74 ? 2 : 1;
    for(let a=0;a<n;a++) for(let b=0;b<n;b++) {
      const x=(i+(a+.5)/n)/width*2.96 - 1.63;
      const y=(j+(b+.5)/n)/height;
      const ground=horizon + .003*fractal(11*x,11,4);
      let col = y<ground ? air(x,y) : plain(x,y);
      col = shelter(x,y,col);
      if (y>.67 && y<.73) col=people(x,y,col);
      for(let k=0;k<3;k++) pixel[k]+=col[k]/(n*n);
    }
    const grain = (random()-.5)*4;
    for(let k=0;k<3;k++) pixels[j*stride+i*3+k+1]=Math.round(255*sat((pixel[k]+grain)/255));
  }
}
function uint(n) {
  const b=Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(tag,bytes=Buffer.alloc(0)) {
  const part=Buffer.concat([Buffer.from(tag),bytes]);
  return Buffer.concat([uint(bytes.length),part,uint(crc32(part))]);
}
writeFileSync(new URL('field.png',import.meta.url),Buffer.concat([
  Buffer.from('89504e470d0a1a0a','hex'),
  chunk('IHDR',Buffer.concat([uint(width),uint(height),Buffer.from([8,2,0,0,0])])),
  chunk('IDAT',deflateSync(pixels,{level:9})),chunk('IEND')
]));
