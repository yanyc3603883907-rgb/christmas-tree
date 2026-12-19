import{G as ae,x as se,R as ie,y as oe,L as ne,M as Q,I as re,f as le,g as ce,c as H,a as G,h as de,l as K,P as V,N as fe,r as he,a4 as pe,K as $,d as ue,aA as me,ah as ve,B as ge,F as I,aZ as ye,V as L,aw as xe,b as J,aI as be}from"./three-C4c8NXVH.js";const E=2*Math.PI,g=(l,a,e)=>Q.smoothstep(e,l,a),O=l=>l-Math.floor(l);function k(l){let a=Math.imul(l^1234567,73244475);return a=Math.imul(a^a>>>16,73244475),((a^a>>>16)>>>0)/4294967296}const P=l=>Object.fromEntries(Object.entries(l).map(([a,e])=>[a,{value:e}])),U=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function we(l){const a=new Set;l.traverse(e=>{e.geometry&&a.add(e.geometry),e.material&&a.add(e.material),(e.isInstancedMesh||e.isLight)&&a.add(e)});for(const e of a)e.dispose();l.removeFromParent(),l.clear()}function q(l,a,e){const r=new ae;r.name="vfx/"+l;const f=[],h=[];let d=!0,c=0;const i={object3d:r,parameters:a,add(t){return f.push(t),r.add(t.object3d),t},onDispose(t){h.push(t)},start(){return c=0,r.visible=!0,i},stop(){return r.visible=!1,i.pass&&(i.pass.enabled=!1),i},set(t,p){return a[t]=p,i},setDepthTexture(t){return a.depth=t,f.forEach(p=>p.setDepthTexture(t)),i},update(t=0,p,m){!d||!r.visible||(c=Number.isFinite(p)?p:c+t,e(c,m,t))},dispose(){d&&(d=!1,f.forEach(t=>t.dispose()),h.forEach(t=>t()),we(r))}};return i}let S,B=0;function A(l){if(!S){const e=new Uint8Array(262144);for(let r=0;r<e.length;r++)e[r]=k(r)*256;S=new se(e,256,256),S.wrapS=S.wrapT=ie,S.magFilter=oe,S.minFilter=ne,S.generateMipmaps=!0,S.needsUpdate=!0}return B++,l.onDispose(()=>{--B||(S.dispose(),S=null)}),S}const C=`
  uniform sampler2D field;
  vec3 rnd(vec2 p) { return texture2D(field, (p+.5)/256.).rgb; }
  float fbm(vec2 p) {
    return dot(vec3(rnd(p).r, rnd(2.17*p).g, rnd(5.41*p).b),vec3(.56,.29,.15));
  }
`;function D(l,a,e,r,f,h=1){const d=new re;d.index=a.index;for(const[i,t]of Object.entries(a.attributes))d.setAttribute(i,t);for(const[i,t]of Object.entries(r)){const p=new le(new Float32Array(e*t),t);p.setUsage(ce),d.setAttribute(i,p)}d.instanceCount=e;const c=new H(d,new G({transparent:!0,depthWrite:!1,blending:de,...f}));return c.frustumCulled=!1,c.renderOrder=h,l.add(c),c}function ze(l=!1){return(l?[[3,.88,.57],[3,2.85,1.16]]:[[3,.88,.61],[10,2.47,.62],[20,4.32,.61]]).flatMap(([e,r,f],h)=>Array.from({length:e},(d,c)=>{const i=(c+(h===1?.5:0))*E/e;return{x:Math.sin(i)*r,z:Math.cos(i)*r,radius:f,ring:h}}))}const _=new Map;function Me(l,a){const e=l.asset("spacex/vfx/scatter.webp");if(!_.has(e)){const f=new pe().load(e);f.flipY=!1,_.set(e,{texture:f,refs:0})}const r=_.get(e);return r.refs++,a.onDispose(()=>{--r.refs||(r.texture.dispose(),_.delete(e))}),r.texture}function $e(){return Array.from(_.values()).some(l=>!l.texture.image)}const ke=`
  attribute vec4 centerSize, shape, light;
  varying vec4 vShape, vLight;
  varying vec2 vUv;
  varying vec3 vView;
  varying float groundFade;
  #ifdef ON_GROUND
    varying vec3 toFire;
    varying vec2 radial;
    varying vec3 jetRay;
    uniform float radius, time, jet;
  #endif
  void main(){
    vec4 p = modelViewMatrix * vec4(centerSize.xyz,1.);
    vec3 up=normalize(modelViewMatrix[1].xyz);
    vec2 q = position.xy * vec2(1.,mix(shape.x,.95,smoothstep(.74,.99,abs(up.z))));
    float c=cos(shape.y),s=sin(shape.y);
    vec2 delta=mat2(c,s,-s,c) * q * centerSize.w;
    float scale=length(modelMatrix[0].xyz);
    p.xy += delta*scale;
    groundFade=(centerSize.y+dot(delta,up.xy))/centerSize.w;
    #ifdef ON_GROUND
      // Curl the lower part of the card onto the pad. Preserve its original
      // height for extinction. This also works without a scene depth texture.
      float foot=.5*(sqrt(groundFade*groundFade+.0036)-groundFade);
      vec3 outward=vec3(0.,0.,1.)-up*up.z;
      p.xyz+=(up+outward*1.34)*foot*centerSize.w*scale;
      // Nearest bright section of the vertical exhaust, in camera space.
      float y=clamp(centerSize.y,5.*radius,(15.+min(100.,2.1*pow(max(time-.8,0.),2.)))*radius);
      toFire=((modelViewMatrix*vec4(0.,y,0.,1.)).xyz-p.xyz)/
             max(.001,scale*radius);
      // Closest point on the projected exhaust axis, in view metres.
      vec3 axis=modelViewMatrix[3].xyz;
      vec3 tip=axis+up*max(jet,.1);
      vec2 start=axis.xy/max(.1,abs(axis.z)),to=tip.xy/max(.1,abs(tip.z));
      vec2 ray=p.xy/max(.1,-p.z);
      vec2 line=to-start;
      float along=clamp(dot(ray-start,line)/max(dot(line,line),1e-8),0.,1.);
      jetRay=vec3((ray-mix(start,to,along))*abs(axis.z),along*jet);
      radial=delta*2./centerSize.w;
    #endif
    vView = p.xyz;
    vUv = vec2(uv.x,1.-uv.y);
    vShape = vec4(shape.zw,centerSize.w,shape.x);
    vLight = light;
    gl_Position = projectionMatrix * p;
  }`,je=`
  ${C}
  uniform sampler2D atlas, sceneDepth;
  uniform float time, ambient;
  uniform vec2 clipPlanes;
  varying vec4 vShape, vLight;
  varying vec2 vUv;
  varying vec3 vView;
  varying float groundFade;
  #ifdef ON_GROUND
    varying vec3 toFire;
    varying vec2 radial;
    varying vec3 jetRay;
  #endif
  void main(){
    #ifdef ON_GROUND
      if(groundFade<-.33) discard;
    #endif
    vec2 uv = vUv;
    if(vLight.w<0.) uv.x=1.-uv.x;
    float tile=floor(vShape.y+.5);
    #ifndef CHEAP
      vec2 drift = vec2(.29,.65)*time + tile*8.;
      uv += (rnd(uv*7.+drift).rg-.5)*.047+(rnd(uv*25.-drift).rg-.5)*.013;
    #endif
    vec2 coord = (clamp(uv,.021,.979)+vec2(mod(tile,4.),floor(tile/4.)))*.25;
    vec3 d = texture2D(atlas,coord).rgb;
    if(d.r<.003) discard;
    float alpha=clamp(vShape.x*d.r,0.,.997);
    vec2 border=smoothstep(vec2(.0),vec2(.074),min(vUv,1.-vUv));
    alpha*=border.x*border.y;
    #ifdef ON_GROUND
      alpha*=smoothstep(-.33,.028,groundFade);
    #endif
    if(clipPlanes.y>0.){
      float z=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).x;
      float distanceToScene = clipPlanes.x*clipPlanes.y / (clipPlanes.y-z*(clipPlanes.y-clipPlanes.x));
      float softness=max(.24,vShape.z*.14);
      #ifdef ON_GROUND
        softness*=mix(.07,1.,smoothstep(-.08,.16,groundFade));
      #endif
      alpha *= smoothstep(0.,softness,distanceToScene+vView.z);
    }
    float sky = clamp(d.g/d.r,0.,1.);
    float side = clamp(d.b/d.r,0.,1.);
    vec3 tint = mix(vec3(.76,.84,1.),vec3(.62,.394,.215),vLight.x);
    vec3 sun = tint * (.055+.66*sky+.09*side) * ambient;
    float scatter = (.13+.68*side+.12*sky)*exp(-1.75*uv.x);
    vec3 lamp = vec3(1.,.61,.32)*vLight.z*(.08+sky*.47+side*.43);
    vec3 glow = vec3(1.,.255,.061)*vLight.y*scatter*(1.+.076*sin(53.*time));
    #ifdef ON_GROUND
      // Approximate the facing hemisphere of each puff, breaking up the
      // terminator with the baked lateral transmittance and top shadow.
      float d2=dot(toFire,toFire);
      vec3 N=normalize(vec3(radial+(vec2(.48-side,sky-.48))*.43,
                            sqrt(max(.06,1.-dot(radial,radial)))));
      float facing=max(0.,dot(N,toFire)*inversesqrt(1.+d2));
      // A cylindrical source in a scattering medium. The atlas stores
      // transmission, so dense interiors still receive indirect orange light.
      float falloff=1./(1.+d2*.00047);
      // Let the plume show through smoke behind it. Only apply this inside
      // the projected shaft, and fade it out as the source recedes.
      float behind=smoothstep(-8.,12.,toFire.z);
      float shaft=1.-smoothstep(4.,12.,length(toFire.xy));
      alpha*=1.-behind*shaft*smoothstep(.0,.55,vLight.y);
      float hot=(1.-smoothstep(3.,10.,length(jetRay.xy)))*smoothstep(21.,42.,jetRay.z);
      alpha*=1.-.96*hot*smoothstep(.045,.41,vLight.y);
      float eddy=0.;
      #ifndef CHEAP
        vec2 curl=uv*13.+vec2(tile,time*.47);
        eddy=rnd(curl+1.7*rnd(curl*.45).rg).b-.5;
      #endif
      float interior=.08+.26*d.r+.35*side*side;
      float diffuse=interior+1.1*facing*(.18+.82*side);
      diffuse*=max(.26,1.+.57*eddy+.44*(sky-.46));
      float energy=6.8*vLight.y*falloff*falloff*diffuse*(1.+.032*sin(time*53.));
      energy*=1.-.95*smoothstep(135.,235.,sqrt(d2));
      energy*=.49+.51*smoothstep(-.12,.17,groundFade);
      glow=vec3(1.,.235+.192*smoothstep(1.,6.,energy),.048+.113*smoothstep(2.,7.,energy))*energy;
      // Forward scattering where the visible white core disappears into steam.
      float spill=exp(-length(jetRay.xy)*.066)*smoothstep(.03,.5,vLight.y);
      glow+=vec3(2.8,1.29,.19)*spill*smoothstep(6.,23.,jetRay.z);
      float skylight=ambient*mix(.24,1.,smoothstep(.55,1.8,ambient));
      sun=mix(vec3(.82,.91,1.),vec3(.57,.35,.17),vLight.x)*
          (.049+1.05*sky+.116*side)*skylight*(1.+.58*eddy)/(1.+energy*1.52);
    #endif
    gl_FragColor = vec4(sun+glow+lamp,alpha);
    ${U}
  }`;function T(l,a,e,r=5){const f=l.quality==="low",h=Math.ceil(e*l.profile.particles),d=P({field:A(a),atlas:Me(l,a),time:0,ambient:1,radius:1,jet:0,sceneDepth:null,clipPlanes:new K}),c=a.parameters.ground?new V(1,1,3,8):new V(1,1),i=D(a.object3d,c,h,{centerSize:4,shape:4,light:4},{vertexShader:ke,fragmentShader:je,uniforms:d,defines:{...f?{CHEAP:1}:{},...a.parameters.ground?{ON_GROUND:1}:{}},blending:fe},r),t=i.geometry,p=t.attributes,m=Array.from({length:h},(s,o)=>({i:o,r:k(o+101),s:k(o+411),q:k(o+756),k:k(o+981),tile:Math.floor(k(o+511)*16),x:0,y:0,z:0,angle:0,size:1,aspect:1,alpha:0,dust:0,fire:0,lamp:0})),u=new he,v=[];return(s,o,w,x=1)=>{i.updateWorldMatrix(!0,!1),o&&(o.updateWorldMatrix(!0,!1),u.multiplyMatrices(o.matrixWorldInverse,i.matrixWorld));const y=u.elements;d.time.value=s,d.ambient.value=x,d.radius.value=a.parameters.radius??1,d.jet.value=a.parameters.jet??0,d.sceneDepth.value=a.parameters.depth??null,o!=null&&o.isPerspectiveCamera&&d.sceneDepth.value?d.clipPlanes.value.set(o.near,o.far):d.clipPlanes.value.set(0,0),v.length=0;for(const n of m)if(n.alpha=0,w(n,h),!(n.alpha<.002||n.size<=.01)){if(n.depth=y[2]*n.x+y[6]*n.y+y[10]*n.z+y[14],a.parameters.ground){if(n.depth>=0)continue;n.alpha*=Q.smoothstep(-n.depth,.04*n.size,.38*n.size)}v.push(n)}v.sort((n,z)=>n.depth-z.depth),v.forEach((n,z)=>{p.centerSize.setXYZW(z,n.x,n.y,n.z,n.size),p.shape.setXYZW(z,n.aspect,n.angle,n.alpha,n.tile),p.light.setXYZW(z,n.dust,n.fire,n.lamp,y[0]*n.x+y[8]*n.z)}),p.centerSize.needsUpdate=p.shape.needsUpdate=p.light.needsUpdate=!0,t.instanceCount=v.length,i.visible=v.length>0}}function Ee(l,a={}){const e={ports:[[0,0,0,7,1]],wind:2.1,ambient:.72,warm:.72,rate:1,...a},r=[0,0,0],f=q("venting",e,(d,c)=>{h(d,c,(i,t)=>{const p=i.i%e.ports.length,m=e.ports[p],u=m[3]??7,v=m[4]??1,s=O((i.i-p)/t+d/6+i.r*.017),o=s*s*6,w=d-o,x=(.86+.14*Math.sin(w*2+p))*(1-Math.exp(-2.8*o)),y=Math.sin(w*3),n=e.sample?(e.sample(w,p,r),r):m;i.x=n[0]+v*(u*.68*x+e.wind*o+(i.s-.5)*o*.68),i.y=n[1]+v*(y*o*.24-o*(.58+o*.44)+(i.k-.5)*o*.75),i.z=n[2]+v*(i.q-.5)*(.13+o*1.37),i.size=v*(.56+o*(1.28+1.32*i.q)),i.aspect=.65+.34*i.r,i.angle=-.17*Math.sign(u)+s*(i.s-.5),i.alpha=g(0,.018,o)*(1-g(.23,1,s))*(.55+.37*x)*e.rate,i.lamp=e.warm*(.45+i.r*.62)*(1-.48*s)},e.ambient)}),h=T(l,f,e.ports.length*73);return f}const Se=`
  attribute vec4 nozzle;
  attribute vec4 state;
  uniform float vacuum, cluster;
  varying vec4 data;
  varying vec3 n, view, ray, engineAxis;
  void main(){
    float h=.5-position.y;
    float merged=nozzle.w;
    float radius=nozzle.z;
    float lengthM=state.y;
    float width=radius*(1.+h*(.85+vacuum*1.6));
    width*=mix(1.,.74+.26*smoothstep(.5,8.,h*lengthM),cluster);
    if(merged>.5){
      width=radius*(1.12+h*1.73)+vacuum*lengthM*(.30*h+.121*sin(3.14159*h));
      width+=cluster*radius*(.42+.73*h)*smoothstep(0.,15.,h*lengthM);
      width*=1.+cluster*(.049*sin(6.28318*h*lengthM/(10.+h*4.))+.076*h*sin(39.*h+state.w));
    }
    vec3 p=vec3(nozzle.x+width*position.x,-h*lengthM,nozzle.y+width*position.z);
    if(merged>.5) p.xz+=cluster*radius*h*h*vec2(.26*sin(28.*h-state.w)+.31*sin(15.*h-state.w*.62),.47*cos(22.*h-state.w));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    view=-mv.xyz;
    engineAxis=normalMatrix[1];
    n=normalMatrix*vec3(position.x,0.,position.z);
    ray=vec3(position.x,h,position.z);
    data=vec4(state.x,state.z,merged,lengthM);
    gl_Position=projectionMatrix*mv;
  }`,Fe=`
  ${C}
  varying vec4 data;
  varying vec3 n, view, ray, engineAxis;
  uniform float time, vacuum, cluster, ignition;
  void main(){
    float h=ray.y;
    float edge=sqrt(max(.0,1.-pow(min(1.,abs(dot(normalize(view),normalize(n)))),2.)));
    float seed=data.y;
    vec2 p=vec2((ray.x+ray.z*.61)*5.+seed,h*26.-time*21.);
    float f=fbm(p);
    float jitter=f-.5;
    float r=edge+jitter*(.1+h*.59);
    float mask=(1.-smoothstep(.56,1.,r))*(1.-smoothstep(.43,1.,h+jitter*.36));
    vec3 col;
    if(data.z<.5){
      float phase=(h*data.w*2.86/(1.+h*.25)+seed*.1);
      float diamonds=pow(max(0.,cos(phase-abs(r)*2.8)),4.)*(1.-.94*vacuum);
      float core=1.-smoothstep(.34,.69,r+.18*h-.09*sin(phase));
      vec3 hot=mix(vec3(.29,.28,1.),vec3(1.6,1.85,2.1),core);
      col=mix(vec3(1.,.19,.035),hot,1.-smoothstep(.61,.86,r));
      col*= (.28+1.36*exp(-h*9.)+.85*diamonds)*(.59+.66*f)*mask;
      col*=1.-smoothstep(.23,.91,h+.25*jitter);
      col*=mix(1.,.155*exp(-h*4.4),vacuum);
      float join=smoothstep(.5,8.8,h*data.w);
      col*=mix(1.,.53+.32*join,cluster);
      col+=cluster*vec3(.83,.68,1.19)*mask*(.45+f)*(.24+join)*(1.-smoothstep(6.,12.,h*data.w));
      col+=vec3(4.8,4.15,3.65)*ignition*mask*exp(-h*4.2)*(.65+f);
    }else{
      float v=h+jitter*.2;
      float axial=smoothstep(.0,.135,h);
      float core=1.-smoothstep(.12,.68,r+.34*h);
      vec3 inner=mix(vec3(1.15,.32,.08),vec3(.61,.68,1.),1.-smoothstep(.08,.38,v));
      vec3 column=mix(vec3(1.,.23,.029),inner,core)*(.7+4.2*core)*2.5;
      column*=exp(-max(0.,v)*3.6)*(.12+f*1.66)*mask*axial;
      // Dense launch exhaust. Keep the shock cells nearly stationary in metres
      // while the hotter gas streams through them. Vary the width at the edge
      // so the compression bands still read when the centre clips to white.
      if(cluster>0.){
        float y=h*data.w;
        float phase=6.28318*y/(9.6+.029*y)+.11*sin(36.*time);
        float ripple=cos(phase+2.4*edge*edge);
        float cell=pow(max(0.,ripple),3.);
        // The separate bells feed a translucent mixing layer. The short
        // white-pink shock train gives way to convected, broken wisps.
        float shear=fbm(p*vec2(1.36,.36)+vec2(1.6*jitter,time*-2.4))-.5;
        float turbulent=(.72*jitter+shear)*(.16+1.37*h);
        float radial=max(0.,edge+turbulent+.046*ripple*(1.-h));
        float thickness=1.-smoothstep(.67,1.,edge);
        float core=1.-smoothstep(.19-.2*h,.69-.37*h,radial);
        float fringe=1.-smoothstep(.12,.95,radial);
        float burn=smoothstep(2.6,9.,y)*(1.-smoothstep(.38,1.,h+.46*shear+.23*jitter));
        float shock=cell*(1.-smoothstep(.16,.83,h));
        vec3 shell=mix(vec3(.77,.23,.57),vec3(1.08,.38,.16),smoothstep(.23,.71,h));
        vec3 flame=shell*fringe*(1.2+shock);
        flame+=vec3(1.95,1.23,1.65)*core*(1.+1.97*shock);
        flame+=vec3(.97,.78,1.34)*fringe*exp(-y*.08);
        flame*=thickness*burn*max(.05,.84+.78*jitter+1.05*shear)*exp(-1.3*h);
        column=mix(column,flame,cluster);
      }
      float veil=exp(-abs(r-.68+.29*h)*16.)*.37;
      float cell=exp(-abs(v*.86+.33*r*r-.36)*18.);
      float strands=fbm(vec2(p.x*6.,p.y*.51));
      float shell=pow(1.-min(1.,abs(r)),1.55)+veil*.26;
      vec3 fan=mix(vec3(.39,.55,.92),vec3(.88,.73,.72),clamp(.9-r+v*.32,0.,1.));
      fan*=(shell+.1*cell)*(.105+strands*strands*.32)*exp(-h*4.5)*smoothstep(0.,.018,h)*mask;
      fan*=.83+.53*jitter;
      col=mix(column,fan,vacuum);
      // Near-axial views see the optical depth down the exhaust column.
      // The usual silhouette mask tends to zero in this direction.
      float axialView=smoothstep(.91,.998,edge)*smoothstep(.36,.98,abs(dot(normalize(view),normalize(engineAxis))));
      col+=axialView*mix(vec3(3.,1.13,.29),vec3(.83,.49,.42),vacuum)
        *(.4+f)*exp(-h*5.3)*smoothstep(.01,.09,h)*(1.-smoothstep(.36,.89,h));
    }
    gl_FragColor=vec4(max(col*data.x,vec3(0.)),1.);
    ${U}
  }`;function ee(l,a={}){const e={altitude:0,throttle:1,brightness:1,light:1,flash:1,ship:!1,...a},f=(e.nozzles??ze(e.ship)).map((t,p)=>({...t,delay:t.delay??.083*t.ring+.117*k(p),seed:k(p+27)})),h=new $(16757362,0,160,2),d=q("plume",e,t=>{var z;const p=g(2200,38e3,e.altitude),m=1+.056*Math.sin(t*64)+.035*Math.sin(t*142),{nozzle:u,state:v}=i.geometry.attributes;let s=0,o=0,w=0;for(let b=0;b<f.length;b++){const M=f[b],F=g(M.delay,M.delay+.13,t)*e.throttle*(((z=e.levels)==null?void 0:z[b])??1)*(b<(e.count??f.length)?1:0);if(F<=0)continue;o+=F,w=Math.max(w,Math.hypot(M.x,M.z)+M.radius),u.setXYZW(s,M.x,M.z,M.radius*1.15,0);const N=F*e.brightness*(1+.09*Math.sin(t*81+b));v.setXYZW(s,N,(13+9*M.seed)*(1+.36*p)*Math.sqrt(F),M.seed*50,0),s++}const x=e.ship?0:1-p,y=x*g(13,26,o),n=x*e.flash*(1-g(.24,.86,t));if(s){const b=(34+Math.sqrt(o)*13+p*91+51*y)*g(0,.42,t);u.setXYZW(s,0,0,w,1),v.setXYZW(s,Math.min(1,o*.27)*m*e.brightness,b,9,t*8.3),s++}i.geometry.instanceCount=s,i.visible=s>0,v.needsUpdate=u.needsUpdate=!0,c.vacuum.value=p,c.cluster.value=y,c.ignition.value=n,c.time.value=t,h.position.set(.28*Math.cos(t*11),-4.5,.3*Math.sin(t*8)),h.color.setRGB(1,.34+.15*m,.19+.12*m),h.intensity=e.light*o*(185+260*y+550*n)*m}),c=P({field:A(d),vacuum:0,time:0,cluster:0,ignition:0}),i=D(d.object3d,new ue(1,1,1,16,32,!0),f.length+1,{nozzle:4,state:4},{vertexShader:Se,fragmentShader:Fe,uniforms:c,side:me});return d.object3d.add(h),d.light=h,d}function qe(l,a={}){const e={ground:!0,radius:1,wind:2.2,power:1,ambient:.55,duration:10,water:1,...a},r=q("groundcloud",e,(h,d)=>{const c=e.power*g(0,.37,h)*(1-g(6.4,12,h)),i=e.radius;f(h,d,(t,p)=>{const{i:m,r:u,s:v,q:s,k:o}=t,w=m*2.39996,x=Math.sin(w),y=Math.cos(w);if(m%7===0&&h<2){const j=O(h*.72+v);t.size=(3+j*12)*e.radius,t.x=x*(3+j*14)*e.radius,t.z=y*(3+j*14)*e.radius,t.y=(1.1+2.4*Math.sin(j*Math.PI))*i,t.aspect=.55,t.angle=t.dust=0,t.alpha=g(-4,-2,h)*(1-g(.3,2,h))*Math.sin(j*Math.PI)*e.water,t.fire=c;return}if(m%7===0||m%11===2){const j=O(.48*h+v),Z=(8+j*(56+40*s))*i;t.size=(27+j*80)*i,t.x=x*Z+e.wind*j,t.z=y*Z*.74;const X=g(.1,.78,Math.abs(x));t.y=t.size*(.074+.07*s+.09*X),t.aspect=.44+.22*o+.18*X,t.angle=(o-.5)*.36-x*j*.16,t.alpha=(e.opacity??1)*g(m%7===0?2:.14,m%7===0?2.7:.94,h)*(1-g(e.duration-2,e.duration+2,h))*Math.sin(j*Math.PI),t.fire=c,t.dust=.09;return}const n=m%4===1,z=(m/p)**2*e.duration+(n?.46:0)+.28*o,b=h-z;if(b<=0)return;const M=g(.14,.84,Math.abs(x)),N=(4+(.72+.49*s)*(.67+.33*M)*(n?1.22:1)*(99*Math.log1p(.74*b)+b*3.8))*i,R=b*.88+o*E,W=(9+38*Math.sqrt(b)+b*1.6)*(.73+.53*u)*i;t.size=W,t.x=x*N+e.wind*b,t.z=y*N*(.52+.18*M);const Y=.31+.69*M;t.x+=x*W*.085*Math.sin(R),t.y=W*(n?.055:(.121+.196*v+.075*Math.sin(R))*Y),t.angle=(v-.5)*.28+Math.cos(R)*(n?.04:.27)*x,t.aspect=n?.31:(.83+.39*s)*Y,t.size*=.93+.09*Math.cos(R*.55),l.quality==="low"&&(t.size*=1.29,t.aspect/=1.29),t.alpha=(e.opacity??1)*g(0,.57,b)*(1-g(14+v*7,39+o*10,b))*(n?.66:.92)*(.76+.47*o)*(.61+.39*M),t.fire=c*(n?.44:1)*(.65+.62*o),t.dust=n?.85:.08*u},e.ambient)}),f=T(l,r,224);return r}class De{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Pe=new ve(-1,1,1,-1,0,1);class Ue extends ge{constructor(){super(),this.setAttribute("position",new I([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new I([0,2,0,0,2,0],2))}}const _e=new Ue;class Ve{constructor(a){this._mesh=new H(_e,a)}dispose(){this._mesh.geometry.dispose()}render(a){a.render(this._mesh,Pe)}get material(){return this._mesh.material}set material(a){this._mesh.material=a}}class Ae extends De{constructor(a,e){super(),this.textureID=e!==void 0?e:"tDiffuse",a instanceof G?(this.uniforms=a.uniforms,this.material=a):a&&(this.uniforms=ye.clone(a.uniforms),this.material=new G({name:a.name!==void 0?a.name:"unspecified",defines:Object.assign({},a.defines),uniforms:this.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader})),this.fsQuad=new Ve(this.material)}render(a,e,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(a.setRenderTarget(null),this.fsQuad.render(a)):(a.setRenderTarget(e),this.clear&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil),this.fsQuad.render(a))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ce(l,a={}){const e={strength:1,length:46,radius:9,...a},r=new L,f=r.clone();let h=!0;const d=q("heathaze",e,(m,u)=>{var o,w,x;if(c.lens.value=e.lens||0,e.lens){c.strength.value=0,i.enabled=!0;return}if(i.enabled=h&&e.strength>0&&l.quality!=="low"&&!((o=l.settings)!=null&&o.call(l).reducedMotion),!i.enabled||!u)return;u.updateWorldMatrix(!0,!1),d.object3d.updateWorldMatrix(!0,!1),e.center?r.copy(e.center):r.setFromMatrixPosition(d.object3d.matrixWorld),e.end?f.copy(e.end):f.set(0,-e.length,0).applyMatrix4(d.object3d.matrixWorld);const v=-r.applyMatrix4(u.matrixWorldInverse).z;if(v<u.near){i.enabled=!1;return}r.applyMatrix4(u.projectionMatrix),f.project(u),c.segment.value.set(r.x,r.y,f.x,f.y).multiplyScalar(.5).addScalar(.5),c.radius.value=e.radius*u.projectionMatrix.elements[5]*.5/v;const s=((w=l.renderer)==null?void 0:w.domElement.clientHeight)||((x=l.size)==null?void 0:x.height)||390;c.strength.value=e.strength*(l.quality==="mid"?.8:1.4)/s,c.opaque.value=e.depth||null,c.depthGate.value.set(u.near,u.far,e.depth?v-e.radius:0),c.time.value=m}),c=P({field:A(d),tDiffuse:null,time:0,segment:new xe,radius:0,strength:0,lens:0,opaque:null,depthGate:new L}),i=new Ae(new G({depthTest:!1,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      ${C}
      varying vec2 vUv;
      uniform vec4 segment;
      uniform float radius, strength, time,lens;
      uniform sampler2D tDiffuse, opaque;
      uniform vec3 depthGate;
      void main(){
        vec2 size=vec2(textureSize(tDiffuse,0));
        vec2 aspect=vec2(size.x/size.y,1.);
        if(lens>.5){
          vec2 p=vUv-.5;
          float r=dot(p,p);
          bool frost=lens>1.5;
          vec2 uv=vUv+p*(r-.5)*(frost?.61:.10);
          vec3 c=texture2D(tDiffuse,uv).rgb;
          vec2 g=p*aspect*219.;
          vec3 dirt=rnd(g);
          float edge=smoothstep(.1,.44,r+.07*dirt.r);
          float fog=smoothstep(.45,.91,fbm(g*.18)+.16*dirt.r);
          float fleck=smoothstep(.79,.94,dirt.g);
          float film=frost?edge*(fog*.29+fleck*.18):(.07+edge)*(.22*fog+.51*fleck);
          c=mix(c,frost?vec3(.68,.81,.93):vec3(.17,.11,.074),film);
          gl_FragColor=vec4(c*(1.-r*.68),1.);
          return;
        }
        vec2 ab=(segment.zw-segment.xy)*aspect, ap=(vUv-segment.xy)*aspect;
        float h=clamp(dot(ap,ab)/max(dot(ab,ab),.00001),0.,1.);
        float d=length(ap-ab*h);
        float mask=(1.-smoothstep(.0,radius*(1.+1.3*h),d));
        vec2 q=vUv*aspect*vec2(42.,67.)-vec2(1.4,time*7.);
        vec2 offset=(rnd(q).rg-.5)+.41*(rnd(q*2.64).gb-.5);
        if(depthGate.z>0.){
          float z=texture2D(opaque,vUv).r;
          float dist=depthGate.x*depthGate.y/(depthGate.y-z*(depthGate.y-depthGate.x));
          mask*=smoothstep(depthGate.z,depthGate.z+1.,dist);
        }
        gl_FragColor=texture2D(tDiffuse,vUv+offset*mask*strength/aspect);
      }`})),t=d.start,p=d.stop;return d.start=()=>(h=!0,t()),d.stop=()=>(h=i.enabled=!1,p()),d.pass=i,d.onDispose(()=>i.dispose()),d}const Ne=l=>4.1*Math.max(0,l-.29)**2;function Ye(l,a={}){const e={height:4,intensity:1,...a},r=new $(16768441,0,58),f=q("hotstaging",e,(t,p,m)=>{const u=e.gap??Ne(t),v=g(0,.135,t)*(1-g(.36,1.46,t))*e.intensity;c.energy.value=v,c.clock.value=t,i.visible=v>.001,r.intensity=v*(1850+170*Math.sin(81*t)),h.object3d.position.y=e.height/2+u,h.set("throttle",g(.14,1.14,t)*e.intensity).set("light",.26),h.set("brightness",g(.36,1.69,t)*.7),h.update(m,t,p),d(t,p,s=>{const o=t-.53*s.k;if(o<=0)return;const w=s.i*2.39996,x=4.4+o*(9+s.s*17);s.x=x*Math.cos(w),s.y=o*(s.q-.82)*9-2.1*o*o,s.z=x*Math.sin(w),s.size=4.2+o*(10+s.k*16),s.angle=(s.s-.5)*.54,s.aspect=.48+s.r*.37,s.alpha=g(0,.24,o)*(1-g(.15,2.54,o))*.097*(1-.76*g(.65,1.53,t)),s.lamp=v*1.67,s.fire=v*1.66},1.37)});f.object3d.add(r);const h=f.add(ee(l,{ship:!0,altitude:67e3})),d=T(l,f,52),c=P({field:A(f),energy:0,clock:0}),i=D(f.object3d,new V(1,1),32,{spray:4},{uniforms:c,side:J,forceSinglePass:!0,vertexShader:`
      attribute vec4 spray;
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        v=uv;
        seed=spray.w;
        float h=uv.y;
        float dist=h*spray.y*sqrt(energy)*(.95+.06*sin(71.*clock+seed));
        vec3 dir=vec3(cos(spray.x),0.,sin(spray.x));
        vec3 p=dir*(3.24+dist);
        p.y=dist*spray.z;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec3 sideways=cross(normalize(mv.xyz),normalMatrix*dir);
        mv.xyz+=normalize(sideways)*position.x*(2.7+1.32*dist);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      ${C}
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        float f=fbm(vec2(v.x*4.+seed,v.y*11.-clock*13.));
        float x=abs(v.x-.5)*2.;
        float a=(1.-smoothstep(.08,.97,x+(f-.5)*.58))*(1.-smoothstep(.66,1.,x));
        float falloff=exp(-v.y*6.8)*(1.-smoothstep(.26,.87,v.y));
        falloff*=.45+1.1*f;
        vec3 color=mix(vec3(.64,.63,1.),vec3(1.,.88,.81),exp(-v.y*8.));
        gl_FragColor=vec4(color*energy*falloff*a*f*1.58,1.);
        ${U}
      }`},2);for(let t=0;t<32;t++)i.geometry.attributes.spray.setXYZW(t,E*(t+.5)/32,10+k(t)*13,(k(t+59)-.63)*.47,k(t+26)*100);return f}function Ze(l,a={}){const e={phase:"return",landingAt:224,cutoff:26,engineCount:13,...a},r=q("boostback",e,(i,t,p)=>{const m=e.phase==="landing"||i>=e.landingAt,u=e.phase==="landing"?i:m?i-e.landingAt:i,v=m?e.cutoff:56,s=u-v,o=(e.throttle??1)*(1-g(-.14,.13,s)),w=u<(m?8:46)?e.engineCount:3;f.set("count",e.count??w).set("throttle",o).set("altitude",e.altitude??(m?120:76e3)).set("brightness",m?1.18:.68),f.update(p,u,t);const x=e.height??16+.72*Math.max(0,-s)**2,y=u-v+8;h.object3d.visible=m&&y>=-1&&s<30,h.object3d.visible&&(h.object3d.position.y=-x,h.set("power",o*.26),h.update(p,y,t)),d.set("strength",m?g(-9,-4,s)*(1-g(0,3.3,s)):.1*o),d.update(p,u,t),c(u,t,n=>{const z=O(n.s+u/4),b=z*4;n.x=(n.q-.5)*4+b*1.5,n.y=-.46-3.8*(1-Math.exp(-b))+.55*b*b,n.z=(n.r-.5)*5,n.size=1.45+b*4,n.alpha=g(-.12,.18,s-b)*(1-g(.5,3.1,s-b))*(1-z)*.42,n.lamp=m?.4:.08},.74)}),f=r.add(ee()),h=r.add(qe(l,{duration:7,opacity:.48,radius:.15,water:0,ambient:.46})),d=r.add(Ce(l,{length:33,radius:6})),c=T(l,r,53);return r.pass=d.pass,r}function Re(l,a={}){const e={mode:"launch",intensity:1,...a},r=Math.ceil((e.mode==="contact"?230:e.mode==="reentry"?198:550)*l.profile.particles),f=P({clock:0,intensity:1,stress:0}),h=q("debris",e,c=>{f.clock.value=c,f.stress.value=e.stress??0,f.intensity.value=e.intensity,d.visible=e.intensity>0&&c>=0&&(e.mode==="reentry"||c<7)}),d=D(h.object3d,new V(1,1),r,{seed:4},{uniforms:f,defines:{[e.mode.toUpperCase()]:1},vertexShader:`
      attribute vec4 seed;
      uniform float clock,intensity,stress;
      varying vec2 v;
      varying vec3 rgb;
      void main(){
        v=uv*2.-1.;
        float a=seed.x*6.283185, r=seed.y, s=seed.z, q=seed.w;
        vec3 radial=vec3(cos(a),0.,sin(a));
        float age=clock-2.8*q*q;
        vec3 start=radial*(3.+r*2.);
        vec3 velocity=radial*(9.+32.*s)+vec3(0.,3.+r*r*16.,0.);
        float width=.012+.046*s;
        float life=.48+r*2.;
        float shutter=.011;
        rgb=mix(vec3(.13,.087,.042),vec3(5.,1.3,.19),step(.79,s));
        #ifdef CONTACT
          age=clock-.16*q;
          life=.49+.46*s;
          start=vec3(sign(r-.5)*5.1,65.19,.13);
          velocity=vec3(sign(r-.5)*(1.5+6.*s),7.*s-1.,cos(a)*10.);
          rgb=vec3(6.,2.7,.5);
          width=.052+.059*q;
          shutter=.041;
        #endif
        #ifdef WATER
          velocity=radial*(4.+s*16.)+vec3(0.,6.+r*15.,0.);
          width*=2.;
          rgb=vec3(.32,.42,.48);
          age=clock-q*.74;
          life=3.;
        #endif
        #ifdef REENTRY
          age=mod(clock+q*1.8,1.8);
          if(q>.12+.88*stress)age=-1.;
          float tile=sign(r-.5);
          start=vec3(tile*4.42,4.+s*36.,1.15);
          if(s>.68)start=vec3(tile*5.3,42.+q*3.,.2);
          velocity=vec3(tile*(4.+s*12.),-46.-s*56.,1.8-r*11.);
          width=.044+.071*r;
          life=.12+.31*s;
          shutter=.024;
          rgb=vec3(6.,1.4,.38);
        #endif
        if(age<0. || age>life) {gl_Position=vec4(-2.,-2.,-2.,1.);return;}
        vec3 p=start+age*(velocity-vec3(0.,4.905*age,0.));
        vec4 head=modelViewMatrix*vec4(p,1.);
        vec2 delta=(modelViewMatrix*vec4(velocity-vec3(0.,9.81*age,0.),0.)).xy*shutter;
        vec2 n=normalize(delta+vec2(.0001));
        head.xy+=vec2(n.y,-n.x)*width*v.x+v.y*(delta+n*width);
        rgb*=intensity*(1.-smoothstep(.16,1.,age/life));
        gl_Position=projectionMatrix*head;
      }`,fragmentShader:`
      varying vec2 v;
      varying vec3 rgb;
      void main(){
        gl_FragColor=vec4(rgb*max(0.,1.-dot(v,v)),1.);
        ${U}
      }`},4);for(let c=0;c<r;c++)d.geometry.attributes.seed.setXYZW(c,k(c),k(c+981),k(c+2027),k(c+12));return h}const te=`
  ${C}
  uniform float clock, heat, metal, stress;
  vec3 plasma(float h, float distanceFromEdge) {
    vec3 color=mix(vec3(3.6,1.25,.54),vec3(1.6,.09,.39),smoothstep(.02,.32,distanceFromEdge));
    vec3 tint=mix(vec3(1.98,.18,.73),vec3(.54,.105,.84),smoothstep(.23,.95,distanceFromEdge));
    tint=mix(tint,color, .18);
    return mix(tint,vec3(2.76,1.64,2.25),stress*.85)*h;
  }
`,Ge=`
  attribute float layer;
  varying vec3 axisView;
  varying vec3 local, N, V;
  varying float offset;
  uniform float clock,heat;
  void main(){
    local=position;
    offset=layer;
    float wave=.045*sin(local.y*1.17+clock*18.)+.055*sin(local.x*2.+local.y*.63+clock*11.);
    vec3 outward=local.y>51.99?vec3(0.,1.,0.):normal;
    vec3 p=position+outward*(.09+layer*(.5+.59*heat+wave));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    V=-mv.xyz;
    N=normalMatrix*outward;
    axisView=normalMatrix[1];
    gl_Position=projectionMatrix*mv;
  }`,Oe=`
  varying vec3 axisView;
  ${te}
  varying vec3 local, N, V;
  varying float offset;
  void main(){
    float a=atan(local.x,local.z);
    float mu=abs(dot(normalize(N),normalize(V)));
    // A camera looking along the hull sees grazing angles even on the
    // centreline. Evaluate the rim in the transverse plane on the barrel.
    vec3 axis=normalize(axisView);
    float axial=dot(normalize(V),axis);
    mu/=mix(sqrt(max(.012,1.-axial*axial)),1.,smoothstep(34.,45.,local.y));
    float flow=fbm(vec2(a*12.,local.y*.42+clock*13.));
    float incidence=smoothstep(.2,3.9,local.z+.74*max(local.y-45.,0.));
    // A tangent ray traverses a varying thickness of gas. Let density
    // fall to zero at the outer boundary instead of outlining the mesh.
    float path=mu+.08*(flow-.5);
    float edge=smoothstep(.0,.35,path)*(1.-smoothstep(.31,.81,path));
    vec3 gas=plasma(heat,.51-.38*path)*(.55+flow*.46);
    if(offset>.1){
      gas*=mix(.39,.78,smoothstep(.85,1.44,offset));
      gas*=.58+.68*fbm(vec2(a*6.,local.y*.22+clock*6.));
    }
    if(offset<.1){
      edge=1.-smoothstep(.09,.45,mu);
      gas=mix(vec3(1.78,.45,.72),vec3(3.26,2.23,2.41),stress)*metal;
    }
    float glow=incidence*edge*(.26+1.23*flow)*smoothstep(0.,2.,local.y);
    gl_FragColor=vec4(glow*gas,1.);
    ${U}
  }`,Te=`
  attribute vec4 from, to;
  attribute vec3 velocity;
  varying vec2 st;
  varying vec3 info;
  varying vec3 point, eyeRay;
  uniform float clock;
  void main(){
    st=uv;
    float f=uv.y;
    vec3 p=mix(from.xyz,to.xyz,uv.x);
    float k=to.w;
    float len=length(velocity)*f;
    p+=velocity*f;
    p.x+=sin(k+f*7.)*f*3.9;
    p.z+=f*(1.8*sin(k+uv.x*4.+f*14.-clock*3.)+.85*sin(f*31.-clock*6.));
    point=p;
    eyeRay=(modelViewMatrix*vec4(p,1.)).xyz*mat3(modelViewMatrix);
    info=vec3(from.w,k,len);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,We=`
  ${te}
  varying vec2 st;
  varying vec3 info;
  varying vec3 point, eyeRay;
  void main(){
    float flap=step(1.1,info.x);
    float len=info.z;
    vec2 q=vec2(st.x*(22.-flap*15.)+info.y,len*.116-clock*7.6);
    float warp=fbm(q*.51)-.5;
    float f=fbm(q+vec2(1.8*warp,0.));
    float filament=rnd(vec2(q.x*2.7+warp,q.y*.8)).g;
    float edge=smoothstep(0.,.12,st.x)*(1.-smoothstep(.85,1.,st.x));
    float d=st.y;
    float fall=(1.-smoothstep(.02,.9,d+(f-.5)*.27));
    float streak=(.045+f*f*1.16+filament*.16)*(.72+.55*rnd(q*vec2(4.,2.1)).b);
    float skin=exp(-len*1.45)*flap;
    float veil=exp(-d*2.6)*max(.01,.32+warp*(.34+.43*stress));
    vec3 color=plasma(heat,min(1.,.26+d*1.6))*veil*streak;
    color+=vec3(2.9,.88,.3)*metal*skin;
    // Fade near-side streamlines over the tile silhouette. Evaluate the
    // distance of the view ray to the local axis, independent of depth inputs.
    vec3 ray=normalize(eyeRay);
    vec3 foot=point-ray*dot(point.xz,ray.xz)/max(.001,dot(ray.xz,ray.xz));
    float taper=max(foot.y-35.,0.);
    float radius=max(.1,4.5-.014*taper*taper);
    float body=smoothstep(-1.,.5,foot.y)*(1.-smoothstep(51.,52.,foot.y));
    float clear=mix(1.,smoothstep(radius-.32,radius+.32,length(foot.xz)),body);
    gl_FragColor=vec4(color*info.x*edge*fall*clear,1.);
    ${U}
  }`;function Xe(l,a={}){const e={duration:15,intensity:1,...a},r=q("reentry",e,(s,o,w)=>{const x=(e.heat??g(0,4,s)*(1-g(.59*e.duration,e.duration,s)))*e.intensity,y=(e.metal??e.heat??g(.76,5,s)*(1-g(.76*e.duration,e.duration+2,s)))*e.intensity;if(f.heat.value=x,f.metal.value=y,f.clock.value=s,f.stress.value=e.stress??0,v.set("intensity",y*x*(.16+.83*f.stress.value)).set("stress",f.stress.value).update(w,s,o),e.parts){for(const{i:n,flap:z,a:b,b:M}of m){const F=z.position;u.fromArray(b).sub(F).applyQuaternion(z.quaternion).add(F),p.from.setXYZ(n,u.x,u.y,u.z),u.fromArray(M).sub(F).applyQuaternion(z.quaternion).add(F),p.to.setXYZ(n,u.x,u.y,u.z)}p.from.needsUpdate=p.to.needsUpdate=!0}for(const n of c)n.intensity=(y*3+x*4)*(1+.08*Math.sin(46*s))}),f=P({clock:0,heat:0,metal:0,stress:0,field:A(r)}),h=[[4.5,0],[4.5,2],[4.5,16],[4.5,34],[4.42,37],[4.15,40],[3.72,43],[3,46],[2.02,49],[.72,51.52],[.26,51.94],[0,52]];D(r.object3d,new be(h.map(s=>new K(...s)),64),3,{layer:1},{uniforms:f,vertexShader:Ge,fragmentShader:Oe},2).geometry.attributes.layer.set([0,.79,1.32]);const c=[],i=[[[0,-3,5.5],[0,39,5.55],[-1,-134,-17],.82],[[0,31,5.03],[0,49,2.81],[.1,-84,-32],.73],[[0,46,3.58],[0,52.6,-.3],[0,-68,-42],.94],[[-1,41,4.2],[-1,52.2,-.42],[1,-78,-22],.66],[[-3.6,4,2.8],[-3.6,41,2.6],[-6,-117,-29],.31],[[3.6,4,2.8],[3.6,41,2.6],[6,-117,-29],.31],[[0,-1,4.73],[0,-1,-4.7],[0,-124,-60],.91],[[-2,0,4.5],[-2,0,-3.94],[0,-91,-25],.56]];for(const s of[-1,1]){i.push([[4*s,15.45,.48],[8.58*s,8.54,.47],[s*6,-49,-26],1.53],[[8.48*s,9.56,.42],[8.48*s,-.64,.45],[s*8,-66,-19],1.66],[[2*s,49,.31],[7.71*s,43.36,.42],[s*4,-41,-17],1.81],[[7.58*s,43.79,.46],[7.58*s,40.91,.46],[s*5,-47,-30],1.42]);const o=new $(16739133,0,17);o.position.set(s*6,44,3),r.object3d.add(o),c.push(o)}const p=D(r.object3d,new V(1,1,6,32),i.length,{from:4,to:4,velocity:3},{uniforms:f,vertexShader:Te,fragmentShader:We,forceSinglePass:!0,side:J},3).geometry.attributes,m=[],u=new L;i.forEach(([s,o,w,x],y)=>{if(e.parts&&y>=8){const n=e.parts["ship/flap_"+(y%4<2?"aft":"fwd")+"_"+(y<12?"L":"R")];m.push({i:y,flap:n,a:s,b:o})}p.from.setXYZW(y,...s,x),p.to.setXYZW(y,...o,13.5*y),p.velocity.setXYZ(y,...w)});const v=r.add(Re(l,{mode:"reentry"}));return r}export{Ve as F,C as a,ze as b,Re as c,T as d,q as e,Ce as f,we as g,Ze as h,Ne as i,Ee as j,Ye as k,Xe as l,ee as m,A as n,U as o,qe as p,k as r,g as s,E as t,P as u,$e as w};
