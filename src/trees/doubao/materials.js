import * as T from 'three'
import {random,PI,mapCanvas,sin,cos} from './studio.js'

// Periodic height fields. Compute tangent normals once, let mipmaps remove
// threads that would be smaller than a screen pixel.
export function materials(S){
  const r=random(989),N=256
  function normal(repeats,fn){
    const data=new Uint8Array(N*N*4),h=new Float32Array(N*N)
    for(let i=0;i<h.length;i++)h[i]=fn(i%N,i>>8)
    for(let i=0;i<h.length;i++){
      const x=i%N,y=i>>8
      const dx=h[(x+255)%N+N*y]-h[(x+1)%N+N*y]
      const dy=h[x+N*((y+255)%N)]-h[x+N*((y+1)%N)]
      const k=126/Math.hypot(dx,dy,1)
      data.set([128+dx*k,128+dy*k,128+k,255],4*i)
    }
    const t=S.keep(new T.DataTexture(data,N,N))
    t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.setScalar(repeats)
    t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
    t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true
    return t
  }
  const weave=normal(4,(x,y)=>.28*cos(x*PI/2)*sin(y*PI/4)+.32*cos(y*PI/2)*cos(x*PI/4)+r(-.16,.16))
  const pile=normal(11,(x,y)=>.16*sin(x*PI/2+.53*sin(y*PI/4))+.49*r()+.13*sin(y*PI*.25))
  const paper=normal(1,(x,y)=>r(-.055,.055)+.19*Math.abs(sin(x*PI/32+1.2*sin(y*PI/32)))+
    .46*Math.exp(-Math.abs(4*sin((x+2*y)*PI/128)+sin(x*PI/64))))
  const yarn=mapCanvas(256,256,c=>{
    c.fillStyle='#ececea';c.fillRect(0,0,N,N)
    for(let i=0;i<16000;i++){
      c.fillStyle=i%2?'#332d242c':'#ffffff77'
      c.fillRect(r(0,N),r(0,N),i%2?1:3,i%2?4:1)
    }
  })
  yarn.wrapS=yarn.wrapT=T.RepeatWrapping;yarn.repeat.setScalar(4)
  const cloth=(color,rug=false)=>S.keep(new T.MeshPhysicalMaterial({
    color,map:rug?null:yarn,normalMap:rug?pile:weave,normalScale:new T.Vector2(.57,.57),
    roughness:.95,sheen:rug?.39:.24,sheenRoughness:.83,sheenColor:new T.Color(rug?0xc5aa91:0xaca998)
  }))
  const wrap=color=>S.keep(new T.MeshStandardMaterial({color,normalMap:paper,roughness:.46,normalScale:new T.Vector2(.6,.6)}))
  const glass=color=>S.keep(new T.MeshPhysicalMaterial({color,roughness:.115,metalness:.64,
    clearcoat:1,clearcoatRoughness:.058,ior:1.51,envMapIntensity:2.1}))
  return {cloth,wrap,glass,weave,paper}
}
