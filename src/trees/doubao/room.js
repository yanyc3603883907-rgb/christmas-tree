import * as T from 'three'
import {group,place,vec,random,mapCanvas,sin,cos,PI} from './studio.js'

function wood(){
  const rand=random(77)
  const tex=mapCanvas(1024,1024,(c,w,h)=>{
    c.fillStyle='#bcbcbc';c.fillRect(0,0,w,h)
    for(let i=0;i<5100;i++){
      let y=rand(0,h),x=rand(-w/2,w),length=rand(20,790)
      c.strokeStyle=rand()>.5?'#42260d':'#fff7d6'
      c.globalAlpha=rand(.06,.34)
      c.lineWidth=rand(.3,2)
      c.beginPath()
      for(let j=0;j<24;j++){
        const a=x+j*length/24
        c.lineTo(a,y+3*sin(a*.015+y*.045)+9*sin(a*.01+y*.019)+rand(-.7,.7))
      }
      c.stroke()
    }
    for(let i=0;i<9;i++){
      c.save();c.translate(rand(0,w),rand(0,h));c.scale(3,1)
      for(let j=0;j<12;j++){
        c.globalAlpha=.38-j*.024;c.strokeStyle='#382716';c.lineWidth=rand(.25,2)
        c.beginPath();c.ellipse(0,0,2+j*1.81,1+j*.92,0,0,PI*2);c.stroke()
      }
      c.restore()
    }
    c.globalAlpha=.18
    for(let i=0;i<48000;i++)c.fillRect(rand(0,w),rand(0,h),rand(1,6),1)
  })
  tex.colorSpace=T.NoColorSpace
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  return tex
}

export function room(scene,S,home,lightmap){
  const grain=S.keep(wood())
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.67,lightMap:lightmap,envMapIntensity:.29})
  m.onBeforeCompile=shader=>{
    shader.uniforms.grain={value:grain}
    shader.vertexShader='varying vec3 P,N; varying float kind;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nP=position;N=normal; kind=uv1.x*3.;')
    shader.fragmentShader='uniform sampler2D grain; varying vec3 P,N; varying float kind;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec2 p=abs(N.x)>.85?P.zy:abs(N.y)>.85?P.xz:P.xy;
        bool floorOak=kind>.5&&kind<1.5;
        bool slab=kind>3.5;
        bool brick=kind>2.5&&kind<3.5;
        vec2 board=vec2(P.x*.51,P.z*6.1);
        float row=floor(board.y);
        board.x+=fract(sin(row*39.27)*43.3);
        float f=fract(sin(dot(floor(board),vec2(14.1,82.3)))*317.9);
        vec2 grainUV=floorOak?P.xz*vec2(.42,.88)+vec2(f,row*.47):
          slab&&abs(N.y)>.8&&P.x<0.?p.yx*vec2(.54,1.32):
          kind>1.5&&kind<2.5&&abs(N.y)<.2?p.yx*vec2(.83,1.4):p*vec2(.69,1.41);
        float fibre=texture2D(grain,grainUV).r;
        float pore=texture2D(grain,p.yx*vec2(8.,3.8)).r;
        vec2 seam=min(fract(board),1.-fract(board))/max(fwidth(board),vec2(.0001));
        float bevel=smoothstep(.0,1.07,min(seam.x,seam.y));
        float wear=smoothstep(.63,.89,texture2D(grain,P.xz*.25).r);
        if(floorOak)diffuseColor.rgb*=.68;
        if(brick){
          float soot=1.-smoothstep(.42,.96,length(vec2(P.x+1.175,(P.y-.61)*1.29)));
          diffuseColor.rgb*=(.53+.62*pore)*mix(1.,.29,soot);
        }else if(kind>.5){
          diffuseColor.rgb*=max(.19,1.+(fibre-.71)*(slab?1.65:1.29));
          if(floorOak)diffuseColor.rgb*=(.74+.53*f)*(.31+.69*bevel);
        }else diffuseColor.rgb*=.78+.3*pore;
        diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.28,.56,.16))),diffuseColor.rgb,.81);`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=brick?.96:floorOak?.429+.17*wear+.12*(1.-bevel):slab?.345+.18*(1.-fibre):.81;`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        float relief=brick?pore*.0026:floorOak?fibre*.00076+bevel*.0009:slab?fibre*.00065:pore*.0003;
        vec3 a=dFdx(-vViewPosition), b=dFdy(-vViewPosition);
        vec3 u=cross(b,normal),v=cross(normal,a);
        float det=dot(a,u);
        normal=normalize(max(abs(det),1.e-10)*normal-sign(det)*(u*dFdx(relief)+v*dFdy(relief)));`)
      .replace('#include <lights_fragment_maps>',T.ShaderChunk.lights_fragment_maps.replace('lightMapTexel.rgb * lightMapIntensity','lightMapTexel.rgb * lightMapTexel.rgb * lightMapIntensity'))
  }
  m.defines={USE_UV1:''}
  m.lightMapIntensity=2.43
  home.traverse(o=>{if(o.isMesh){o.material.dispose();o.material=m}})
  scene.add(home)
  const warm=0xffbd84
  scene.add(new T.HemisphereLight(0xc3d5ff,0xbd987c,.245))
  place(scene,new T.DirectionalLight(0xffdfc7,.54),-4,3,2)
  // Broad return from the pale wall opposite the window.
  const bounce=place(scene,new T.PointLight(0xffe0bd,3.9,4.6),-1.35,2.18,1.68)
  place(scene,new T.DirectionalLight(0x9fc2ff,.34),2,2,-4)
  const fire=place(scene,new T.PointLight(0xff8932,2,3.92),-1.17,.49,-2.59)
  place(scene,new T.PointLight(0x82b8ff,7.26,6.4),1.17,2.21,-3.03)
  place(scene,new T.PointLight(warm,1.98,4.71),-3.71,1.26,-1.788)
  place(scene,new T.PointLight(warm,3.13,4.97),2.92,2.04,1.83)
  return {fire,bounce}
}
export function probe(scene,S,renderer){
  const target=new T.WebGLCubeRenderTarget(128,{type:renderer.extensions.has("EXT_color_buffer_float")?T.HalfFloatType:T.UnsignedByteType})
  
  const cube=new T.CubeCamera(.08,20,target)
  cube.position.set(.14,1.2,-.47)
  cube.update(renderer,scene)
  const pm=new T.PMREMGenerator(renderer)
  const env=S.keep(pm.fromCubemap(target.texture))
  scene.environment=env.texture;scene.environmentIntensity=.55
  target.dispose();pm.dispose()
}
function street(c,w,h){
  const rand=random(823)
  let g=c.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#091327');g.addColorStop(.53,'#24416b');g.addColorStop(1,'#8aafd1')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  function tree(x,y,s,color){
    c.fillStyle=color;c.fillRect(x-s*.017,y-s,.034*s,s)
    for(let j=0;j<95;j++){
      let t=rand(.03,.96),l=rand(.08,.36)*t*s*(j%2?1:-1)
      c.beginPath();c.moveTo(x,y-s+s*t)
      c.lineTo(x+l,y-s+s*t+.08*s);c.lineTo(x,y-s+s*t+s*rand(.08,.22));c.fill()
    }
  }
  for(let i=0;i<92;i++)tree(rand(0,w),h*.72,rand(60,322),'#162d4b')
  c.fillStyle='#6082ab';c.fillRect(0,h*.694,w,h)
  for(const [x,y] of [[88,314],[332,342],[518,302],[726,331],[943,313]]){
    c.fillStyle='#243854';c.fillRect(x-77,y-67,154,118)
    c.beginPath();c.moveTo(x-95,y-65);c.lineTo(x,y-136);c.lineTo(x+95,y-65);c.fill()
    c.lineWidth=11;c.strokeStyle='#7997b6';c.stroke()
    for(let a=0;a<4;a++)for(let b=0;b<2;b++){
      let X=x-61+35*a,Y=y-49+51*b
      c.fillStyle=rand()<.58?'#102842':'#ffcf8e'
      c.fillRect(X,Y,19,29);c.fillStyle='#353746';c.fillRect(X+8,Y,2,30)
    }
    for(let i=-88;i<89;i+=6){
      c.fillStyle='#ffdc9c';c.fillRect(x+i,y-124+Math.abs(i)*.73,2,2)
    }
  }
  for(let x of [176,281,485,618,821,884])tree(x,388,rand(180,352),'#0f253a')
}
export function outdoors(scene,S,profile){
  const sky=S.decal(scene,mapCanvas(1024,512,street),1.52,1.78,-6.7,12,6,false,false)
  sky.material.color.setScalar(1.12)
  const s=group(scene)
  S.cyl(s,0x1a2639,2.95,.78,-4.59,.034,2.86)
  S.cyl(s,0x1a2639,2.95,2.56,-4.59,.224,.18,.058,6)
  S.cyl(s,S.basic(0xffe1aa,3),2.95,2.316,-4.59,.113,.3,.163,6)
  S.glow(s,2.95,2.31,-4.38,1.81,0xffbd79,.56)
  const glass=mapCanvas(512,512,(c,w,h)=>{
    const r=random(274)
    for(let i=0;i<8200;i++){
      const x=r()*w,y=r()*h
      const a=(Math.abs(x/w-.5)*2)**6+(Math.abs(y/h-.5)*2)**8
      c.fillStyle='rgba(196,224,248,'+(r(.04,.36)*a)+')'
      c.fillRect(x,y,r(1,3),r(1,11))
    }
  })
  glass.wrapS=T.RepeatWrapping;glass.repeat.x=3
  S.plane(s,new T.MeshBasicMaterial({map:glass,transparent:true,opacity:.63,depthWrite:false}),1.5,1.69,-3.53,3.12,2.31)
  const r=random(454),a=[]
  for(let i=0;i<profile.particles*1650;i++)a.push(r(-2.6,5),r(-1,4),r(-6.55,-3.61))
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(a,3))
  const snow=new T.Points(g,new T.PointsMaterial({color:0xcae6ff,transparent:true,map:S.glowMap,opacity:.95,depthWrite:false,size:.071}))
  s.add(snow)
  const pos=g.attributes.position
  return (t,dt)=>{
    for(let i=0;i<pos.count;i++){
      const y=pos.getY(i)-dt*(.25+i%6*.07)
      pos.setXYZ(i,pos.getX(i)+.13*dt*sin(t+i),y<-1?4:y,pos.getZ(i))
    }
    pos.needsUpdate=true
  }
}
