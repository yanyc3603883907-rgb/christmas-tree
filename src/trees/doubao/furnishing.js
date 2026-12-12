import * as T from 'three'
import {group,mapCanvas,random,PI,sin,cos,vec} from './studio.js'

function rug(c,w,h){
  const r=random(895)
  c.fillStyle='#5d322c';c.fillRect(0,0,w,h)
  for(const [inset,col,l] of [[12,'#ddac75',3],[24,'#ad7350',8],[55,'#3d4640',47],[86,'#e3c28e',4],[96,'#a46e41',7],[112,'#9c5941',5]]){
    c.strokeStyle=col;c.lineWidth=l;c.strokeRect(inset,inset,w-2*inset,h-2*inset)
  }
  function petal(x,y,size,n,color){
    c.fillStyle=color;c.beginPath()
    for(let i=0;i<2*n;i++){
      const a=PI*i/n,r=size*(i%2?.55:1)
      c.lineTo(x+cos(a)*r,y+sin(a)*r)
    }
    c.fill()
  }
  for(let i=0;i<20;i++)for(let j of [55,h-55]){
    for(const [x,y] of [[j,55+i*48],[55+i*48,j]]){
      petal(x,y,22,6,'#b68255');petal(x,y,10,4,'#894638')
    }
  }
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
    const x=512+i*70,y=512+j*70
    petal(x,y,35,4,'#875343');petal(x,y,18,6,(i+j)%2?'#bc7e4a':'#586153')
    petal(x,y,7,4,'#efc782')
  }
  for(const [n,col] of [[294,'#bc895a'],[276,'#333f3e'],[178,'#925843'],[152,'#502c25'],[77,'#b3835f']])petal(512,512,n,8,col)
  for(let i=0;i<110000;i++){
    c.fillStyle=r()>.5?'#ffefa02a':'#190a0738'
    c.fillRect(r()*w,r()*h,r(1,4),r(1,5))
  }
}
export function furnishing(scene,S){
  const p=group(scene),r=random(729),brass=S.mat(0xb98d52,.3,.68)
  const carpet=S.decal(scene,mapCanvas(1024,1024,rug),-1.043,.009,.263,4.67,3.958,true)
  const design=carpet.material.map
  carpet.material.dispose()
  carpet.material=S.cloth(0xe6e1d8,true)
  carpet.material.map=design
  S.box(p,0x48362c,-1.043,.004,.263,4.67,.008,3.958)
  const seat=S.cloth(0x78867d),back=S.cloth(0x607163)
  for(let i=0;i<420;i++){
    const x=-3.355+i*.011
    for(const z of [-1.716,2.242])
      S.box(p,i%3?0x9f8d75:0x736554,x,.004,z,.006,.005,r(.04,.123)).rotation.y=r(-.14,.14)
  }
  S.shadow(p,-1.73,.013,.29,2.04,3.162)
  S.shadow(p,-3.5,.013,.32,2.24,4.217)
  for(const z of [-.608,.253,1.114]){
    S.box(p,seat,-3.681,.363,z,1.067,.28,.86,.129)
    S.box(p,back,-4.039,.722,z,.386,.76,.86,.161).rotation.z=.178
    S.box(p,0x47564d,-3.173,.36,z,.016,.021,.716,.007)
  }
  for(const z of [-1.095,1.612])S.box(p,back,-3.722,.473,z,1.185,.559,.259,.112)
  S.box(p,S.cloth(0xad9177),-3.53,.794,1.61,.694,.084,.258,.039)
  // Wool draped over the sofa, following the backrest, seat and front edge.
  const throwMap=mapCanvas(512,768,(c,w,h)=>{
    const rand=random(121)
    c.fillStyle='#aa8664';c.fillRect(0,0,w,h)
    for(const [y,n] of [[54,3],[64,18],[91,4],[683,3],[694,16],[719,3]]){
      c.fillStyle='#594c40';c.fillRect(0,y,w,n)
    }
    for(let i=0;i<65000;i++){
      c.fillStyle=rand()>.48?'#fff7d934':'#26140333'
      c.fillRect(rand()*w,rand()*h,rand(1,3),rand(2,6))
    }
  })
  const contour=new T.CatmullRomCurve3([
    [-4.21,1.012],[-4.06,1.126],[-3.932,1.056],[-3.84,.735],
    [-3.742,.556],[-3.36,.539],[-3.163,.463],[-3.105,.206]
  ].map(([x,y])=>vec(x,y,0)))
  const cloth=new T.PlaneGeometry(1,1,34,44),aPos=cloth.attributes.position
  for(let i=0;i<aPos.count;i++){
    const u=cloth.attributes.uv.getX(i),v=cloth.attributes.uv.getY(i)
    const q=contour.getPoint(v),t=contour.getTangent(v)
    const fold=.026+.019*sin(25*u+5*v)+.009*sin(41*u-3*v)
    aPos.setXYZ(i,q.x-t.y*fold,q.y+t.x*fold,.475+u*.535+.075*sin(v*4+u))
  }
  cloth.computeVertexNormals()
  S.mesh(scene,cloth,new T.MeshStandardMaterial({map:throwMap,normalMap:S.weave,side:T.DoubleSide,roughness:1}),0,0,0)
  // Pleated curtains
  for(let x of [.048,2.966])for(let j=0;j<8;j++){
    const a=x+(j-3.5)*.064
    S.cyl(p,j%2?0x81503c:0x734732,a,1.574,-3.192+.049*sin(j*3),.071,2.74,.048,12)
    S.cyl(p,brass,a,1.18,-3.188,.078,.054)
  }
  S.cyl(p,brass,1.51,2.98,-3.163,.029,3.722).rotation.z=PI/2
  const shade=S.basic(0xffcf92,1.52)
  for(let [x,y,z] of [[-3.71,1.266,-1.788],[2.92,2.12,1.827]]){
    const table=x<0
    S.cyl(p,brass,x,table?.991:2.68,z,.021,table?.618:1.15)
    if(table){
      S.cyl(p,brass,x,.695,z,.167,.046)
      S.ball(p,brass,x,.839,z,.107,.134,.107)
    }
    S.cyl(p,shade,x,y,z,.332,.317,.191,48)
    S.glow(p,x,y,z+.2,1.62,0xffbf74,.205)
    for(let a=0;a<48;a++){
      const t=a*PI/24
      S.tube(p,brass,[[x+.334*sin(t),y-.158,z+.334*cos(t)],[x+.193*sin(t),y+.158,z+.193*cos(t)]],.0022,1)
    }
  }
  for(let i=0;i<5;i++){
    const z=-2.23+i*.657
    for(let y of [.517,1.91])S.cyl(p,brass,y<1?3.744:3.934,y,z-.2,.012,.158)
  }
  for(let i=0;i<2;i++)S.ball(p,brass,-3.515+i*.331,.54,-2.784,.032)
  for(let i=0;i<4;i++)S.ball(p,brass,-2.515+i*.664,.353,2.881,.032)
  const fire=group(scene,-1.175,.12,-2.964)
  for(let j=0;j<7;j++){
    S.cyl(p,0x38231c,-1.175+r(-.21,.21),.192+.033*j,-2.945,.074,.586).rotation.set(.33,r(-.72,.72),1.5)
  }
  for(const x of [-1.921,-.47]){
    for(let j=0;j<3;j++){
      const h=r(.122,.252),a=x+r(-.056,.056),z=-2.987+j*.076
      S.cyl(p,0xffdaa8,a,1.355+h/2,z,.037,h)
      S.ball(p,S.basic(0xffda7a,4),a,1.395+h,z,.018,.049,.018)
    }
    S.glow(p,x,1.582,-2.725,.704,0xffb653,.4)
  }
  for(let i=0;i<3;i++){
    const x=-1.905+.471*i
    S.tube(p,brass,[[x,1.287,-2.844],[x,1.276,-2.71],[x,1.295,-2.681]],.012)
    const sock=group(p,x,1.264,-2.71)
    sock.rotation.z=-.23
    let col=[0x913c35,0x55624d,0x963c31][i]
    S.box(sock,col,0,-.194,0,.186,.374,.12,.053)
    S.ball(sock,col,-.063,-.361,0,.152,.087,.065)
    S.ball(sock,0xe6d8b8,-.159,-.365,0,.067,.081,.064)
    S.box(sock,0xf5e9d4,0,-.057,.005,.23,.117,.134,.04)
  }
  const flame=new T.ShaderMaterial({
    uniforms:{t:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;uniform float t;
      float n(vec2 p){return fract(sin(dot(p,vec2(12.7,59.1)))*4375.41);}
      float noise(vec2 p){vec2 q=floor(p),f=smoothstep(0.,1.,fract(p));return mix(mix(n(q),n(q+vec2(1,0)),f.x),mix(n(q+vec2(0,1)),n(q+1.),f.x),f.y);}
      void main(){
        vec2 p=v*vec2(6.,4.)-vec2(0.,t*3.1);
        float a=noise(p),b=noise(p*2.1+.47*t);
        float x=v.x-.5+.21*v.y*(a-.5);
        float f=(a+.5*b)*.55+.292-abs(x)*1.26-v.y*.946;
        float d=smoothstep(.0,.29,f)*smoothstep(.0,.16,v.y)*smoothstep(.0,.096,.5-abs(x));
        gl_FragColor=vec4(mix(vec3(1.94,.24,.021),vec3(3.,2.14,.58),smoothstep(.09,.44,f)),d);
      }`
  })
  S.plane(fire,flame,0,.398,.207,1.019,.788)
  S.glow(fire,0,.207,.323,1.718,0xff8028,.6)
  const sparks=new T.BufferGeometry()
  const a=new Float32Array(3*28)
  sparks.setAttribute('position',new T.BufferAttribute(a,3))
  fire.add(new T.Points(sparks,new T.PointsMaterial({color:0xffc981,size:.012})))
  S.batch(p)
  return t=>{
    flame.uniforms.t.value=t
    for(let i=0;i<28;i++){
      const u=(i*.1567+t*.51)%1
      a[i*3]=.33*cos(i*17)+u*.061*sin(i+t*4)
      a[i*3+1]=u*.733;a[i*3+2]=.18
    }
    sparks.attributes.position.needsUpdate=true
  }
}
