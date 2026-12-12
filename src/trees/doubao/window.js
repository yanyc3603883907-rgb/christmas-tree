import * as T from 'three'
import {group,vec,sin,cos,random,mapCanvas,PI,kit} from './studio.js'

// Foreground set on the fourth wall. All measurements are in metres.
const cx=-.22,cy=1.46,z=3.60,half=1.51,rise=.76
const vertexShader=`
  varying vec2 v;
  varying vec3 world;
  void main(){
    v=uv;
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`
const noiseGLSL=`
  uniform sampler2D grain;
  float n(vec2 p){return texture2D(grain,p).r;}
  float fb(vec2 p){return .56*n(p)+.27*n(p*2.83)+.17*n(p*8.1);}
`
const finish=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

function timber(root,S,grain){
  const wood=new T.ShaderMaterial({
    uniforms:{grain:{value:grain}},
    vertexShader:`
      varying vec3 p,norm,tint;
      attribute vec3 color;
      void main(){
        p=position;norm=normal;tint=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:noiseGLSL+`
      varying vec3 p,norm,tint;
      void main(){
        vec2 edge=abs(p.xy)-vec2(1.51,.76);
        float d=max(edge.x,edge.y);
        vec2 uv=abs(norm.z)>.7?p.xy:vec2(p.x+p.y,p.z);
        if(edge.x>edge.y&&d<.17)uv=uv.yx;
        float fibre=fb(uv*vec2(.027,.69));
        float age=n(uv*vec2(.4,2.1));
        float key=max(0.,dot(norm,normalize(vec3(-.5,.87,.38))));
        float sky=.22+key*.91+.095*p.y;
        float rim=exp(-max(.0,d)*10.)*max(.0,1.-p.z*6.);
        vec3 col=tint*vec3(.45,.67,1.0)*sky;
        col+=vec3(.205,.077,.019)*rim*(.63-.32*norm.z);
        col*=.35+1.05*fibre+.28*age;
        gl_FragColor=vec4(col,1.);
      `+finish
  })
  const frame=group(root)
  const rail=(...a)=>S.box(frame,...a)
  for(let j=-28;j<=28;j++){
    const y=j*.166
    if(Math.abs(y)<.84){
      for(const s of [-1,1])rail(0x37506d,s*3.51,y,-.046,4,.167,.09,.005)
    }else rail(0x37506d,0,y,-.046,11.02,.167,.09,.005)
  }
  for(const side of [-1,1]){
    for(const [inset,w,depth,color] of [[.096,.164,.105,0x7390a5],[.172,.026,.148,0x4a6785],[.024,.057,.134,0x374965],[-.012,.021,.042,0xa99e85]]){
      rail(color,side*(half+inset),0,.005,w,1.52+2*inset+w,depth,.005)
      rail(color,0,side*(rise+inset),.005,3.02+2*inset-w,w,depth,.005)
    }
    rail(0x3b526b,side*1.273,0,.02,.044,1.51,.062,.006)
  }
  rail(0x394967,0,.60,.014,3.02,.033,.054,.004)
  rail(0x5c788e,0,-.844,.11,3.54,.119,.376,.013)
  rail(0x334867,0,-.932,.096,3.49,.068,.287,.009)
  S.batch(frame)
  frame.traverse(o=>{if(o.isMesh)o.material=S.keep(wood)})
}

function bank(root,S,grain){
  const shape=new T.PlaneGeometry(1,1,192,22),{position,uv}=shape.attributes
  for(let i=0;i<position.count;i++){
    const x=(uv.getX(i)-.5)*3.55,t=uv.getY(i)
    const h=.104+.021*sin(x*6)+.009*sin(x*15+t*5)+.005*sin(39*x-t*3)+.003*cos(105*x)
    position.setXYZ(i,x,-.796+h*Math.pow(sin(PI*t),.49)-.03*t**7,.33-t*.278)
  }
  shape.computeVertexNormals()
  const mat=new T.ShaderMaterial({
    uniforms:{grain:{value:grain}},
    vertexShader:vertexShader.replace('varying vec2 v;', 'varying vec2 v; varying vec3 N;').replace('v=uv;', 'v=uv;N=normal;'),
    fragmentShader:noiseGLSL+`
      varying vec2 v;varying vec3 world,N;
      void main(){
        float f=fb(world.xz*vec2(.53,.73));
        float light=.35+.65*max(0.,dot(N,normalize(vec3(-.3,.86,-.3))));
        vec3 snow=vec3(.15,.31,.58)*light;
        snow+=vec3(.82,.31,.082)*smoothstep(.15,.77,v.y)*smoothstep(.0,.17,min(v.x,1.-v.x));
        snow*=.76+.46*f;
        snow+=.6*smoothstep(.82,.98,n(world.xz*1.9))*light;
        gl_FragColor=vec4(snow,1.);
      `+finish
  })
  S.mesh(root,shape,mat,0,0,0)
}

function pane(root,S,grain){
  const strength={value:1}
  const glass=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{grain:{value:grain},strength},vertexShader,
    fragmentShader:noiseGLSL+`
      varying vec2 v;varying vec3 world;uniform float strength;
      void main(){
        vec2 p=(v-.5)*vec2(3.02,1.52);
        float d=min(min(1.51-abs(p.x),.76-abs(p.y)),min(abs(abs(p.x)-1.273),abs(p.y-.60)));
        float cloud=fb(p*.036);
        float frost=exp(-d*13.)*(.05+1.08*cloud);
        float beads=smoothstep(.7,.9,n(p*vec2(.92,.41)));
        vec3 view=normalize(cameraPosition-world);
        float fresnel=.035+.965*pow(1.-abs(view.z),5.);
        float haze=.003+.62*frost+.037*cloud*cloud+.54*beads*(.022+frost);
        vec3 tint=mix(vec3(.017,.057,.147),vec3(.4,.61,.9),beads*.66+cloud*.19);
        // Cold sky above the dark, reflected tree line. Shift with the eye.
        vec2 r=vec2(-view.x,view.y)/max(view.z,.1);
        float horizon=fb(vec2(r.x*1.7,r.y*.18))*.16;
        float sky=smoothstep(.035,.08,r.y+horizon);
        tint+=sky*vec3(.021,.046,.103);
        haze+=sky*.048+fresnel*.28;
        gl_FragColor=vec4(tint,min(.88,haze+fresnel)*strength);
      `+finish
  })
  S.plane(root,glass,0,0,-.001,3.02,1.52).renderOrder=3
  return strength
}

function snowfall(root,S,profile){
  const r=random(981),a=[]
  for(let i=0;i<profile.particles*1340;i++)a.push(r(-3.6,3.6),r(0,1),r(.125,3.01))
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(a,3))
  const uniforms={time:{value:0},height:{value:780}}
  const flakes=new T.Points(g,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      uniform float time,height;
      varying float blur,alpha;
      void main(){
        vec3 p=position;
        float seed=fract(p.x*133.7);
        float fall=time*(.058+.092*seed);
        p.y=fract(p.y-fall)*5.6-2.8;
        p.x+=.23*sin(.72*time+p.z+seed*17.)+.086*sin(time*1.7+seed*34.)-.12*p.y;
        vec4 eye=modelViewMatrix*vec4(p,1.);
        float d=max(.08,-eye.z);
        blur=1.-smoothstep(.42,2.6,d);
        alpha=(.43+.51*seed)*(1.-.8*blur)*smoothstep(.14,.53,d)*(1.-smoothstep(2.55,2.8,abs(p.y)));
        if(p.z<.33)alpha*=smoothstep(-.72,-.66,p.y);
        gl_PointSize=clamp(height*(.007+.011*seed+.027*blur)/d,1.5,106.);
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      varying float blur,alpha;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float a=1.-smoothstep(.07,.5,length(q));
        gl_FragColor=vec4(.58,.78,1.,alpha*a*mix(1.,a,blur));
      `+finish
  }))
  flakes.frustumCulled=false;flakes.renderOrder=4;root.add(flakes)
  S.keep(g);S.keep(flakes.material)
  return uniforms
}

// The baked room includes a wainscot and a TV cabinet against the camera
// wall. Cull those triangles until the lens is on the room side of both.
function openWall(home){
  const restore=[]
  home.traverse(o=>{
    if(!o.isMesh)return
    const full=o.geometry,cut=full.clone(),p=full.attributes.position,indices=[]
    for(let i=0;i<(full.index?.count??p.count);i+=3){
      const a=full.index?full.index.getX(i):i
      const b=full.index?full.index.getX(i+1):i+1
      const c=full.index?full.index.getX(i+2):i+2
      if(Math.min(p.getZ(a),p.getZ(b),p.getZ(c))<2.85)indices.push(a,b,c)
    }
    o.geometry=cut.setIndex(indices)
    restore.push(()=>{o.geometry=full;cut.dispose()})
  })
  return ()=>restore.splice(0).forEach(fn=>fn())
}

export function winterWindow(scene,profile,items,home,bounce){
  const S=kit()
  const root=group(scene,cx,cy,z)
  const rand=random(712)
  const grain=S.keep(mapCanvas(512,512,(c,w,h)=>{
    const img=c.createImageData(w,h)
    for(let i=0;i<img.data.length;i+=4){
      img.data[i]=img.data[i+1]=img.data[i+2]=rand()*255
      img.data[i+3]=255
    }
    c.putImageData(img,0,0)
  }))
  grain.colorSpace=T.NoColorSpace;grain.wrapS=grain.wrapT=T.RepeatWrapping
  timber(root,S,grain);bank(root,S,grain)
  const glass=pane(root,S,grain),snow=snowfall(root,S,profile)
  const reverse=[items.tv,items.caps,items.laundry]
  const closeWall=openWall(home)
  const eye=vec(.43,1.46,6.65),aim=vec(-1.02,1.34,0)
  // Keep the room's light count and shader programs constant during entry.
  const normal=bounce.color.clone(),power=bounce.intensity,amber=new T.Color(0xffc287)
  const distant=Object.values(items).filter(o=>o.node.visible&&o.node.position.x>3.57)
  function restore(){
    closeWall()
    bounce.color.copy(normal);bounce.intensity=power
    for(const o of [...distant,...reverse])o.node.visible=true
  }
  return {
    frame(camera,t,u,height){
      snow.time.value=t;snow.height.value=height
      const narrow=T.MathUtils.smoothstep(1/camera.aspect,.78,2.15)
      const fov=2*Math.atan(Math.max(.358,Math.min(1.255,(.652-.08*narrow)/camera.aspect)))*180/PI
      aim.x=-1.02+.16*narrow
      const warmth=1-T.MathUtils.smoothstep(u,.36,.92)
      bounce.color.lerpColors(normal,amber,warmth)
      bounce.intensity=power+warmth*3.2
      camera.fov=T.MathUtils.lerp(fov,camera.fov,u)
      const look=aim.clone().lerp(camera.getWorldDirection(vec()).multiplyScalar(3.2).add(camera.position),u)
      camera.position.lerpVectors(eye,camera.position,u)
      camera.lookAt(look)
      camera.updateProjectionMatrix();camera.updateMatrixWorld()
      const dz=camera.position.z-z
      glass.value=T.MathUtils.smoothstep(dz,.12,1.21)
      root.visible=dz>0
      for(const o of distant)o.node.visible=u>0
      for(const o of reverse)o.node.visible=dz<-.81
      if(dz<-.81)closeWall()
    },
    dispose(){
      restore()
      root.removeFromParent()
      S.collect(root);S.dispose()
    }
  }
}
