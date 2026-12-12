import * as T from 'three';
import { envelope, paper, random, smooth } from './ink.js';
import { flat, plane, falloff, texture, paperTree, halo } from './origami.js';
import { letters } from './content.js';
import { candyTin } from './tin.js';

const lerp=T.MathUtils.lerp;
const v3=(...p)=>new T.Vector3(...p);
function polygon(points) {
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
  g.computeVertexNormals();
  return g;
}

function stack(scene) {
  const o=new T.Group();scene.add(o);
  o.position.set(-.034,0,.025);
  o.rotation.y=.145;
  const items=letters.map((_,i)=>{
    const letter=new T.Group();o.add(letter);
    letter.position.set([0,-.022,.028,-.018,.007,.003][i],.002+.0035*(5-i),[0,-.02,-.01,.015,.006,-.024][i]);
    letter.rotation.set(-Math.PI/2,0,[0,.19,-.26,-.31,.03,.31][i]);
    const print=texture(envelope(i));
    print.anisotropy=4;
    const card=plane(letter,.272,.157,flat({map:print}));
    card.position.z=.0014;
    const edge=new T.Mesh(new T.BoxGeometry(.272,.157,.0026),flat({color:0x916e49}));
    letter.add(edge);
    const back=plane(letter,.272,.157,flat({color:0xb9976d}));back.position.z=-.0015;
    const front=new T.Mesh(polygon([[-.136,-.078,0],[.136,-.078,0],[0,.018,0]]),flat({color:0xead1a5}));
    front.position.z=-.0018;letter.add(front);
    for(const s of [-1,1]){
      const side=new T.Mesh(polygon([[.136*s,-.078,0],[.136*s,.078,0],[0,0,0]]),flat({color:0xd9bc90}));
      side.position.z=-.0017;letter.add(side);
    }
    const flap=new T.Mesh(polygon([[-.136,0,0],[.136,0,0],[0,-.099,0]]),flat({color:0xffe8bd}));
    flap.position.set(0,.078,-.002);letter.add(flap);
    return {letter,card,flap,base:letter.position.clone()};
  });
  const c=paper(512,360);
  c.shadowBlur=13;c.shadowColor='#000';c.fillRect(32,44,448,272);
  const contact=texture(c.canvas);
  const shadows=items.map(({base,letter})=>{
    const sh=plane(o,.315,.209,flat({map:contact,transparent:true,depthWrite:false}));
    sh.position.copy(base); sh.position.x-=.003; sh.position.y=base.y-.00195;
    sh.position.z+=.001;
    sh.rotation.copy(letter.rotation);
    return sh;
  });
  return {items,tick(i,opening,dusk){
    items.forEach(({letter,card,flap,base},j)=>{
      const open=j===i?opening:0;
      letter.visible=shadows[j].visible=j>=i && open<1;
      if(!letter.visible)return;
      // Only the face and the edge can be seen until the envelope lifts.
      for(let k=2;k<letter.children.length;k++)letter.children[k].visible=open>0;
      const flip=smooth(open*2), lift=Math.sin(Math.PI*flip);
      letter.position.copy(base);
      letter.position.y+=lift*.155+.037*flip;
      letter.position.z-=.038*flip;
      letter.rotation.y=Math.PI*flip;
      letter.rotation.x=-Math.PI/2+.6*flip;
      letter.scale.setScalar(1-.94*smooth((open-.65)/.35));
      flap.rotation.x=2.82*smooth((open-.34)/.23);
      card.material.color.setRGB(1,.94,.81).multiplyScalar((j===i?.94:.55)*(1-.88*dusk));
      shadows[j].material.opacity=(j===i?.42:.33)*(1-open);
    });
  }};
}

function glass() {
  const c=paper(768,1024),rand=random(12);
  c.scale(2.4,2.4); c.beginPath();
  c.moveTo(0,0);c.lineTo(230,0);c.lineTo(260,211);c.lineTo(68,352);c.closePath();c.clip();
  const g=c.createLinearGradient(0,240,70,352);
  g.addColorStop(0,'#bac7e000');g.addColorStop(1,'#bac7e02d');c.fillStyle=g;c.fillRect(0,0,310,400);
  for(let i=0;i<2100;i++) {
    const x=rand()*270,y=rand()*370,r=rand()**4*1.18+.14;
    c.fillStyle='rgba(201,222,248,'+rand()*.22+')';
    c.beginPath();c.arc(x,y,r,0,6.29);c.fill();
    if(i%34===0)c.fillRect(x,y,r*.8,rand()*12);
  }
  for(const [x,y,r] of [[142,188,13],[159,185,10],[198,156,10],[232,191,12],[155,109,14],[205,91,14],[227,79,10]]) {
    const g=c.createRadialGradient(x,y,0,x,y,r*2);
    g.addColorStop(0,'#ffc1842a');g.addColorStop(.36,'#ffd19e0f');g.addColorStop(1,'#ffb57000');
    c.fillStyle=g;c.fillRect(x-2*r,y-2*r,4*r,4*r);
  }
  c.globalCompositeOperation='destination-in';
  for(const [x,y,a,b] of [[0,0,0,34],[0,0,70,0],[66,356,38,317],[262,216,219,222]]){
    const mask=c.createLinearGradient(x,y,a,b);
    mask.addColorStop(0,'transparent');mask.addColorStop(1,'#fff');
    c.fillStyle=mask;c.fillRect(0,0,320,420);
  }
  return texture(c.canvas);
}

// Three translucent currents rise from the tea surface. The camera sees them
// against the lamp base, so the upper, wider curls should be barely visible.
function teaSteam(scene) {
  const steam=plane(scene,.284,.192,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{t:{value:0}},
    vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 st;uniform float t;
      float plume(float x,float h,float phase,float spread){
        float p=h*7.-t*1.4+phase;
        float bend=(.035+.105*h)*sin(p)+.044*sin(1.7*p+.86*t);
        float d=(x-bend)/(.03+spread*h);
        return exp(-d*d)*(.83+.17*cos(2.*p));
      }
      void main(){
        float h=st.y,x=(st.x-.5)*1.97+.51*h*(1.+.45*sin(.63*t));
        float a=plume(x,h,0.,.105)+.53*plume(x+.088,h,1.6,.14)+.42*plume(x-.09,h,3.9,.12);
        a*=smoothstep(0.,.11,h)*(1.-smoothstep(.19,1.,h));
        gl_FragColor=vec4(1.,.83,.72,.14*a);
        #include <colorspace_fragment>
      }`
  }));
  steam.position.set(.361,.068+.096,.064);
  return steam.material.uniforms.t;
}

function weather(scene,cam,ctx) {
  const rand=random(3);
  const glassLayer=plane(cam,320,1024/2.4,flat({map:glass(),transparent:true,depthWrite:false}));
  glassLayer.scale.setScalar(3*.9/1024);
  glassLayer.position.set(-352*glassLayer.scale.x,(320-512/2.4)*glassLayer.scale.y,-3);
  const count=Math.round(410*ctx.profile.particles);
  const geom=new T.BufferGeometry(),data=new Float32Array(count*3);
  for(let i=0;i<data.length;i++)data[i]=rand();
  geom.setAttribute('position',new T.BufferAttribute(data,3));
  const snow=new T.Points(geom,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{t:{value:0},px:{value:1},pull:{value:0}},
    vertexShader:`
      uniform float t,px,pull;
      varying float alpha;
      void main() {
        float y=mod(position.y*532.+t*(14.+position.z*33.),532.)-90.;
        float x=mod(position.x*410.+t*8.+6.*sin(t*.87+position.y*66.),410.)-110.;
        float bar=max(x-y*.256+24.,.29*y-111.-x);
        float edge=min(234.+.123*y-x,min(bar,396.-.68*x-y));
        alpha = smoothstep(0.,9.,edge)*(.2+.42*position.z);
        float z=1.31+.0024*x+.00032*(320.-y);
        gl_Position=projectionMatrix*vec4((vec2(x,y)-vec2(512.,320.))*vec2(1.,-1.)*(2.92*.9/1024.)*z/(z+pull),-2.92,1.);
        gl_PointSize=max(1.,px*(1.4+position.z*position.z*4.));
      }`,
    fragmentShader:`varying float alpha;
    void main(){
      gl_FragColor=vec4(.62,.78,.95,alpha*(1.-smoothstep(.03,.49,length(gl_PointCoord-.5))));
      #include <colorspace_fragment>
    }`
  }));
  snow.frustumCulled=false;cam.add(snow);
  const steamTime=teaSteam(scene);
  const origin=glassLayer.position.clone(),scale=glassLayer.scale.x;
  return (t,px,pull)=>{
    const k=1.62/(1.62+pull);
    glassLayer.scale.setScalar(scale*k);
    glassLayer.position.set(origin.x*k,origin.y*k,-3);
    snow.material.uniforms.pull.value=pull;
    snow.material.uniforms.t.value=t;snow.material.uniforms.px.value=px;
    steamTime.value=t;
  };
}

// Cycles' wider frame uses the same optical centre. Displace its sampled surface
// along camera rays, keeping the rendered depth behind the interactive objects.
function backdrop(cam,maps,depth,low) {
  const stride=low?4:2,cols=384/stride+1;
  const grid=new T.PlaneGeometry(4.5,2.8125,384/stride,240/stride);
  const pos=grid.attributes.position;
  for(let j=0;j<pos.count;j++){
    const index=(Math.floor(j/cols)*385+j%cols)*stride;
    pos.setZ(j,1+depth[index]/200);
  }
  const wall=new T.Mesh(grid,new T.ShaderMaterial({
    uniforms:{day:{value:maps[0]},night:{value:maps[1]},wide:{value:maps[2]},
      dusk:{value:0},pull:{value:0},dip:{value:0}},
    vertexShader:`
      varying vec2 st;
      uniform float pull;
      void main(){
        st=uv;
        float k=position.z/(position.z+pull);
        gl_Position=projectionMatrix*vec4(position.xy*k,-4.,1.);
      }`,
    fragmentShader:`varying vec2 st;uniform sampler2D day,night,wide;uniform float dusk,pull,dip;
    void main(){
      vec2 q=(st-.5)*1.25+.5;
      float edge=max(abs(q.x-.5),abs(q.y-.5));
      float u=max(smoothstep(.485,.5,edge),smoothstep(.0,.085,pull));
      vec3 col=texture2D(wide,st).rgb;
      if(u<1.)col=mix(mix(texture2D(day,q).rgb,texture2D(night,q).rgb,dusk),col,u);
      col*=1.-dip*smoothstep(.21,.48,q.x);
      col=mix(col,vec3(.00152,.00152,.00212),smoothstep(.38,.5,abs(st.y-.5)));
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`
  }));
  wall.frustumCulled=false;
  cam.add(wall);
  return wall.material.uniforms;
}

export async function study(ctx) {
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(2*Math.atan(.45/1.6)*180/Math.PI,1.6,.012,6);
  scene.add(cam);
  const angle=32*Math.PI/180;
  cam.position.set(0,.169+1.43*Math.sin(angle),1.43*Math.cos(angle));
  cam.lookAt(0,.169,0);
  const home=cam.position.clone(),axis=v3(0,0,1).applyQuaternion(cam.quaternion);
  const loader=new T.TextureLoader();
  const loadMap=async name=>{
    const t=await loader.loadAsync(ctx.asset('claude/'+name+'.webp'));
    if(ctx.profile.maxTex<2048){
      const c=paper(1024,640);
      c.drawImage(t.image,0,0,1024,640);t.image=c.canvas;
    }
    t.colorSpace=T.SRGBColorSpace;
    return t;
  };
  const [depth,...maps]=await Promise.all([
    new T.FileLoader().setResponseType('arraybuffer').loadAsync(ctx.asset('claude/study-depth.bin')),
    ...['day','night','wide'].map(loadMap)
  ]);
  ctx.progress(.48);
  const wall=backdrop(cam,maps,new Uint8Array(depth),!ctx.profile.post);
  const glow=falloff(), weatherTick=weather(scene,cam,ctx);
  const lamp=halo(scene,glow,0xff8d37,.58,v3(.158,.209,-.045));
  const mail=stack(scene),tree=paperTree(scene,glow);
  const tin=candyTin(scene);
  const key=new T.PointLight(0xffdeb3,.36,1.08,2);
  key.position.set(.152,.317,.018);
  const windowLight=new T.DirectionalLight(0xb0c9ef,.74);
  windowLight.position.set(-.75,.51,-.62);
  const fill=new T.HemisphereLight(0xffefdb,0xe7a974,1.14);
  const bounce=new T.DirectionalLight(0xffdfbb,.88);
  bounce.position.set(.67,.21,1);
  scene.add(key,windowLight,fill,bounce);
  const ray=new T.Raycaster();
  let w,h,dpr;
  const {renderer:r}=ctx;
  const post=ctx.profile.post;
  const buffer=post?new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace,samples:ctx.quality==='high'?2:0,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}):null;
  // Multisample the moving silhouette only. Resolve before compositing in linear light.
  const movingPage=post?new T.WebGLRenderTarget(1,1,{samples:4}):null;
  const clearColor=new T.Color();
  const screen=new T.Scene(),screenCam=new T.OrthographicCamera(-1,1,1,-1,.01,3);
  const out=post?plane(screen,2,2,new T.ShaderMaterial({
    uniforms:{image:{value:buffer.texture},sheet:{value:movingPage.texture},moving:{value:false},
      stepUV:{value:new T.Vector2()},focus:{value:0},t:{value:0}},
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
    varying vec2 st; uniform sampler2D image,sheet;uniform bool moving;uniform vec2 stepUV;uniform float focus,t;
    void main(){
      vec3 c=texture2D(image,st,focus*2.65).rgb;
      if(focus>0.){
        vec2 d=stepUV*(1.25+focus*1.35);
        vec3 b=.25*(texture2D(image,st+d,2.).rgb + texture2D(image,st-d,2.).rgb
                   +texture2D(image,st+vec2(d.x,-d.y),2.).rgb + texture2D(image,st+vec2(-d.x,d.y),2.).rgb);
        c=mix(c+b*max(0.,b.r-.86)*.32,mix(c,b,.55),focus);
      }else{
        vec2 d=stepUV*.36;
        vec3 a=texture2D(image,st-d).rgb,b=texture2D(image,st+d).rgb;
        vec3 l=texture2D(image,st+vec2(-d.x,d.y)).rgb,r=texture2D(image,st+vec2(d.x,-d.y)).rgb;
        vec3 edge=abs(a-b)+abs(l-r);
        c=mix(c,(a+b+l+r)*.25,.52*smoothstep(.075,.32,edge.g));
      }
      c*=1.-.64*dot(st-.5,st-.5);
      c*=1.-.77*focus;
      if(moving){
        vec4 ink=texture2D(sheet,st);
        c=ink.rgb+(1.-ink.a)*c;
      }
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+t))-.5)*.023;
    }`
  })):null;
  if(out)out.frustumCulled=false;
  const shade=plane(cam,.1,.12,flat({color:0x030407,transparent:true,depthWrite:false}));
  shade.position.z=-.08;shade.renderOrder=99;
  return {
    scene,screen,cam,mail,tree,tin,
    resize(W,H,D) {
      w=W;h=H;dpr=D;
      const density=Math.min(dpr,Math.sqrt(1440000/(w*h)),2048/Math.max(w,h));
      buffer?.setSize(Math.round(w*density),Math.round(h*density));
      movingPage?.setSize(buffer.width,buffer.height);
      out?.material.uniforms.stepUV.value.set(1/w,1/h);
    },
    hit(x,y) {
      ray.setFromCamera(new T.Vector2(2*x/w-1,1-2*y/h),cam);
      return ray.intersectObjects(mail.items.filter(m=>m.letter.visible).map(m=>m.card),false).length>0;
    },
    frame({t,i,n,opening=0,lit=1,dusk=0,star=0,zoom=0,intro=0,focus=0,wide=0}){
      const ar=w/h, portrait=ar<1, motion=ctx.settings().reducedMotion?0:1;
      const height=portrait?Math.max(620,(712-78*wide)/ar):Math.min(606,994/ar);
      const H=lerp(height,portrait?Math.max(410,417/ar):Math.min(432,851/ar),zoom)*(1-.082*intro*motion);
      const W=ar*H;
      const drift=motion*(1-focus),pull=wide*(.225+.004*drift*Math.sin(t*.26));
      const x=lerp(portrait?486:512,Math.max(W/2+4,216),zoom)+3.5*drift*Math.sin(.26*t);
      const y=lerp(320,256,zoom)-intro*motion*40-22*wide+drift*Math.sin(.38*t)*2.4;
      cam.position.copy(home).addScaledVector(axis,pull);
      cam.setViewOffset(1024,640,x-W*.5,y-H*.5,W,H);
      cam.updateMatrixWorld();
      weatherTick(t,w*dpr/W,pull);
      const phase=t%29.7;
      const dip=motion*wide*(.038*Math.exp(-(((phase-10.2)/.089)**2))+.014*Math.exp(-(((phase-10.47)/.13)**2)));
      lamp.material.opacity=.15*(1-dusk-dip);
      key.intensity=.36*(1-.91*dusk-dip);
      bounce.intensity=.88-.72*dusk;
      fill.intensity=1.14-.89*dusk;
      windowLight.intensity=.74-.34*dusk;
      wall.dusk.value=dusk;wall.pull.value=pull;wall.dip.value=dip;
      mail.tick(i,opening,dusk+dip);
      tree.tick(t,n,lit,star,dusk);
      shade.visible=!post && focus>.001;shade.material.opacity=.61*focus;
      if(post) {
        out.material.uniforms.focus.value=focus;
        out.material.uniforms.t.value=t*.72;
      }
    },
    render(drawMovingPage){
      if(post)r.setRenderTarget(buffer);
      r.render(scene,cam);
      if(post){
        out.material.uniforms.moving.value=!!drawMovingPage;
        if(drawMovingPage){
          const alpha=r.getClearAlpha();
          r.getClearColor(clearColor);
          try{
            r.setRenderTarget(movingPage);
            r.setClearColor(0,0);
            r.clear();
            drawMovingPage();
          }finally{
            r.setClearColor(clearColor,alpha);
            r.setRenderTarget(null);
          }
        }else r.setRenderTarget(null);
        r.render(screen,screenCam);
      }else drawMovingPage?.();
    },
    dispose(){buffer?.dispose();movingPage?.dispose();}
  };
}

export function release(...roots) {
  const all=new Set();
  for(const root of roots)root.traverse(o=>{
    if(o.geometry)all.add(o.geometry);
    if(!o.material)return;
    all.add(o.material);
    if(o.material.map)all.add(o.material.map);
    for(const u of Object.values(o.material.uniforms||{}))if(u.value?.isTexture&&!u.value.isRenderTargetTexture)all.add(u.value);
  });
  for(const o of all)o.dispose();
}
