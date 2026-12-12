import * as T from 'three';
import {V,child,random} from './kit.js';

// World-space contact attenuation, independent of the shadow-map resolution.
// Bounds: (-320,-192) → (192,320). Alpha does not encode colour.
export function yard(group,k){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=k.low?512:1024;
  const ctx=canvas.getContext('2d'),scale=canvas.width/512;
  ctx.scale(scale,scale);ctx.translate(320,192);
  ctx.fillStyle='#fff';ctx.fillRect(-320,-192,512,512);
  function contact(x,z,w,d,deep=.58){
    ctx.save();ctx.translate(x,z);ctx.scale(w,d);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba(0,0,0,'+deep+')');
    g.addColorStop(.47,'rgba(0,0,0,'+deep*.75+')');
    g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  contact(0,0,24,24,.83);contact(-25,0,20,20,.82);
  for(let i=-1;i<=8;i++){
    contact(49-42*i,i%2?67:-56,14,8);
    contact(49-42*i,-77,3,3);
  }
  const props=child(group,'Pipe sleepers • yard equipment'),b=k.batch(props),f=k.batch(props,620);
  const rng=random(17421),stone=0x91897f, zinc=0x9e9f99,coal=0x393b39,orange=0xae582f;
  // A hydraulic pack, a few cable drums, separators and wind screens.
  for(const [x,z,w,d] of [[-52,40,27,14],[43,26,18,14],[-78,-34,13,21],[-213,12,20,55],[-116,73,63,9],[18,-53,24,8]]){
    b.box(stone,x,.24,z,w,.48,d);
    contact(x,z,w*.85,d*.89);
    const n=Math.ceil(w*d/23);
    for(let j=0;j<n;j++){
      const px=x+(rng()-.5)*(w-3),pz=z+(rng()-.5)*(d-3);
      const height=1.44+rng()*3;
      if(j%5===1){
        b.drum(zinc,px,1.13+height*.5,pz,1.05,height);
        b.drum(coal,px,.8,pz,1.12,.68);
        b.drum(coal,px,height+1.18,pz,.41,.38);
      }else {
        const c=[0x676965,0xcec6b7,0x838582,0x9a785a][j%4];
        b.box(c,px,.52+height*.38,pz,2.02,height*.76,2.86);
        f.box(coal,px,.55+height*.64,pz+1.47,1.32,.42,.082);
        f.box(zinc,px,.57+height*.76,pz,2.23,.14,3.01);
      }
    }
    for(const s of [-1,1]){
      for(let j=0;j<4;j++)b.box(j!==0?zinc:coal,x,1.1+j*.47,z+s*d*.5,w+.7,.29,.31);
      for(let j=0;j<w;j+=5)b.box(coal,x-w/2+j,1.58,z+s*d*.5,.31,3.16,.35);
    }
    k.lamp(x,4.2,z+d*.47,1.4+rng(),x<0?1:0);
  }

  for(const [x,z,len,h] of [[-22,31,77,1.58],[-76,33,52,1.68],[-138,-43,103,1.26],[-98,58,100,1.26]]){
    for(let j=0;j<5;j++){
      const y=h+.46*(j%2),dz=z+j*.64;
      b.pipe(j===1?coal:zinc,.245,[x-len/2,y,dz],[x-1,y,dz],[x+1,y+1.35,dz],[x+5,y+1.35,dz],[x+7,y,dz],[x+len/2,y,dz]);
    }
    for(let j=0;j<len;j+=4.75){
      b.box(stone,x-len/2+j,h*.38,z+1.28,.48,h*.76,3.61);
      contact(x-len/2+j,z+1.3,6,4,.35);
    }
  }
  for(let j=0;j<6;j++){
    const x=-45+j*3.2;
    b.pipe(j%2?coal:zinc,.34,[x,1,29],[x,5,19],[x,5,8],[-28,5,6]);
  }
  for(const x of [-58,29,-216]){
    const z=x===29?-35:52;
    b.drum(stone,x,1.5,z,1.02,3);
    b.rod(0x535855,V(x,0,z),V(x,23,z),.27);
    b.box(coal,x,23,z,3.1,1.37,1.12);
    for(const dx of [-1.1,0,1.1]){
      f.box(zinc,x+dx,23,z-.65,.87,.94,.22);
      k.lamp(x+dx,22.84,z-.84,1.94,1);
    }
    contact(x,z,4,4);
  }
  // Dust and a few scale references behind the exclusion line.
  for(let i=0;i<15;i++){
    const x=-207+i*14+rng()*7,z=-64+rng()*4;
    b.box(i%4?0xd6d3c9:orange,x,1.01,z,4.66,1.05,1.89);
    b.box(coal,x+.56,1.78,z,2.34,.73,1.79);
    b.box(zinc,x+.56,2.21,z,2.5,.13,1.91);
    for(const s of [-1,1]) f.box(coal,x+s*1.55,.53,z,.94,.87,2.12);
    contact(x,z,5.83,3.71);
  }
  for(let i=0;i<3;i++){
    const x=-2+17*i;
    for(let j=0;j<5;j++)f.box(i%2?zinc:orange,x+j*2.78,.69,51,.13,1.38,.18);
    b.box(stone,x+6,.41,51,12.9,.82,.9);contact(x+6,51,12,2.32);
  }
  // Sparse wind-blown cordgrass. Keep the shore broken against long lenses.
  for(let i=0;i<(k.low?105:314);i++){
    const x=rng()*988-530,z=(i%2?1:-1)*(138+rng()*47);
    const h=.29+rng()*.94;
    b.part('scrub',i%3?0x606140:0x5b573c,x,-.15,z,1.7+rng()*6,h,1+rng()*3);
    for(let j=0;j<5;j++) f.box(0x726941,x+rng()*4,h*.38,z+rng()*2,.16,h*1.36,.19,[.11,0,.29]);
  }
  b.finish();f.finish();
  const ao=new T.CanvasTexture(canvas);
  ao.flipY=false;
  return ao;
}
