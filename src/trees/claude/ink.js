import { letters, finalLetter } from './content.js';

export const serif = '"UI Serif","Letter Serif","Songti SC","STSong","SimSun",serif';
export const clamp = x => Math.max(0, Math.min(1, x));
export function smooth(x) { x = clamp(x); return x * x * (3 - 2 * x); }
export function random(seed) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
}
export function paper(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  return c.getContext('2d');
}

let fibres;
export function stock(c, light = '#fff9e9', dark = '#d7bea0') {
  const { width:w, height:h } = c.canvas;
  const wash = c.createLinearGradient(.88*w, 0, .16*w, h);
  wash.addColorStop(0, light);
  wash.addColorStop(.65, light);
  wash.addColorStop(1, dark);
  c.fillStyle = wash;
  c.fillRect(0,0,w,h);
  if (!fibres) {
    const f = paper(384,384), rand = random(18), px = f.createImageData(384,384);
    for (let n=0; n<px.data.length; n+=4) {
      px.data[n]=64; px.data[n+1]=44; px.data[n+2]=19; px.data[n+3]=rand()**3*26;
    }
    f.putImageData(px,0,0);
    for (let i=0;i<1250;i++) {
      f.fillStyle=rand()>.4?'rgba(106,59,29,.09)':'rgba(255,255,255,.4)';
      f.save(); f.translate(rand()*384,rand()*384); f.rotate(rand()*3.14);
      f.fillRect(0,0,rand()*9,.75); f.restore();
    }
    fibres=f.canvas;
  }
  c.fillStyle=c.createPattern(fibres,'repeat');
  c.fillRect(0,0,w,h);
}

export function envelope(i) {
  const c = paper(1024,590), rand = random(315+i);
  const ink=['#9b3f29','#456b73','#5b7057','#294a65','#aa6135','#704c50'][i];
  const card=['#ffeac5','#eed1ae','#ffeacf','#e8ddd0','#fff1d6','#f1ccac'][i];
  stock(c,card,'#c7a67c');
  c.strokeStyle='#85593475'; c.lineWidth=2; c.strokeRect(2,2,1020,586);
  c.save(); c.translate(852,112); c.rotate(rand()*.16-.08);
  c.fillStyle='#fff3db'; c.fillRect(-76,-86,152,172);
  c.strokeStyle=card; c.lineWidth=6; c.setLineDash([5,5]); c.strokeRect(-76,-86,152,172);
  c.setLineDash([]); c.fillStyle=ink; c.fillRect(-67,-77,134,154);
  c.save(); c.beginPath(); c.rect(-65,-75,130,150); c.clip();
  c.fillStyle=card; c.beginPath(); c.arc(22-i*6,-40,20,0,Math.PI*2); c.fill();
  for (let k=0;k<4;k++) {
    c.fillStyle=[card,ink,card,ink][k]; c.beginPath(); c.moveTo(-70,80);
    for(let x=-70;x<=70;x+=3)c.lineTo(x,Math.sin(x/27+i+k*2)*18+k*18-17+rand()*7);
    c.lineTo(72,80); c.fill();
  }
  c.restore(); c.fillStyle=card; c.font='24px '+serif; c.fillText('80',-58,67);
  c.restore();
  c.save(); c.translate(748,157); c.rotate(-.2+rand()*.4);
  c.strokeStyle=c.fillStyle='#322619bf'; c.lineWidth=3;
  for(const r of [73,65]) {c.beginPath(); c.arc(0,0,r,0,Math.PI*2); c.stroke();}
  c.font='20px '+serif; c.textAlign='center';
  c.fillText(letters[i].place,0,-24);
  c.font='20px "Mono",monospace'; c.fillText('26.12.'+(18+i),0,7);
  c.font='20px '+serif; c.fillText('冬',0,45);
  for(const y of [-15,15]){c.beginPath();c.moveTo(-63,y);c.lineTo(63,y);c.stroke();}
  for(let j=0;j<4;j++){
    c.beginPath();
    for(let x=62;x<257;x++)c.lineTo(x,17*j-23+7*Math.sin(x*.052));
    c.stroke();
  }
  c.restore();
  c.strokeStyle='#aa523f'; c.lineWidth=3;
  for(let j=0;j<6;j++)c.strokeRect(53+49*j,52,37,47);
  c.save(); c.translate(182,305); c.rotate(-.052);
  c.transform(1,0,-.14,1,0,0);
  c.fillStyle='#473025'; c.font='49px "STKaiti","KaiTi",'+serif;
  [...'致　窗边读信的人'].forEach((ch,k)=>c.fillText(ch,72*k,rand()*7));
  c.lineWidth=1.4; c.strokeStyle='#68473199';
  c.beginPath(); c.moveTo(0,28); c.quadraticCurveTo(320,31,648,23); c.stroke();
  c.restore();
  c.fillStyle='#604330'; c.font='30px "KaiTi",'+serif;
  c.fillText(letters[i].place+'　寄',684,487);
  // A small slip of the brush at the close.
  c.beginPath(); c.moveTo(674,509); c.quadraticCurveTo(797,499,900,504); c.stroke();
  return c.canvas;
}

// Irregular tapered rays, ordered like the strokes of a pen.
export function spark(c,x,y,r,k=1,color='#d97757') {
  const rays=[.89,.72,.99,.82,.93,.8,1,.86,.95,.74,.91,.96,.75];
  c.save(); c.translate(x,y); c.fillStyle=color;
  for(let j=0;j<rays.length;j++){
    const t=smooth(k*rays.length-j);
    if(!t)break;
    c.save(); c.rotate(j*2*Math.PI/rays.length-.13+.053*Math.sin(j*16));
    const len=r*rays[j]*t;
    c.beginPath(); c.moveTo(-.096*r,-.046*r);
    c.lineTo(len*.91,-r*.093); c.lineTo(len,-.063*r);
    c.lineTo(len*.99,r*.064); c.lineTo(len*.87,r*.086);
    c.lineTo(0,r*.092); c.closePath(); c.fill(); c.restore();
  }
  c.restore();
}
export function seal(c,x,y,r) {
  c.save(); c.translate(x,y); c.scale(r/100,r/100);
  c.shadowColor='#46190773'; c.shadowOffsetY=r*.1; c.shadowBlur=r*.18;
  const g=c.createLinearGradient(-57,-90,52,95);
  ['#ffbc8c','#b74728','#df7050','#8a301a'].forEach((col,i)=>g.addColorStop(i/3,col));
  c.fillStyle=g;
  c.beginPath();
  for(let j=0;j<200;j++){
    const a=j*Math.PI/100, d=94+6*Math.sin(a*3)+3*Math.cos(a*7)+2*Math.cos(13*a);
    c.lineTo(Math.cos(a)*d,Math.sin(a)*d);
  }
  c.closePath(); c.fill();
  c.shadowColor='transparent';
  c.beginPath();c.arc(0,0,79,0,2*Math.PI);
  c.lineWidth=6;c.strokeStyle='#f29368';c.stroke();c.fillStyle='#d97757';c.fill();
  c.lineWidth=3;c.strokeStyle='#98391c';c.stroke();
  spark(c,0,3,61,1,'#ffac7e');spark(c,0,-1,61,1,'#8f361f');
  c.restore();
}

export function lines(c,text,width,tracking=0) {
  const rows=[''];
  for (const ch of text) {
    const n=rows.length-1, s=rows[n];
    if (ch==='\n') rows.push('');
    else if(s && c.measureText(s+ch).width+s.length*tracking>width && !'。，！？、；：”》…'.includes(ch)) rows.push(ch);
    else rows[n]+=ch;
  }
  return rows;
}

export function keepsake(text,miniature) {
  const c=paper(1080,1440);
  stock(c,'#faf9f5','#e7dfce');
  c.font='43px '+serif; c.fillStyle='#41382f';
  c.fillText(finalLetter.prompt,110,202);
  c.fillStyle='#141413';
  let size=49, rows;
  do {
    c.font=size+'px '+serif;
    rows=lines(c,text,830);
    size--;
  } while (rows.length*(size+1)*1.85>674 && size>14);
  rows.forEach((row,i)=>c.fillText(row,111,380+i*(size+1)*1.85,862));
  c.textAlign='right'; c.font='34px '+serif;
  c.fillStyle='#534438'; c.fillText(finalLetter.signoff,968,1166);
  seal(c,893,1294,70);
  if(miniature)c.drawImage(miniature,86,1150,220,220);
  return c.canvas.toDataURL('image/png');
}
