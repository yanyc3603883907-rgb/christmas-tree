import{G as se,l as ie,Y as oe,_ as ne,Z as re,f as B,I as le,o as ce,p as de,M as K,a as W,q as fe,v as J,n as V,N as he,K as pe,a9 as ue,a0 as X,d as me,bc as ve,am as ge,B as ye,F as H,aI as xe,c as $,V as be,b as ee,aL as we,Q as ze}from"./three--j-7zjwx.js";const I=2*Math.PI,x=(o,s,e)=>B.smoothstep(e,o,s),Y=o=>o-Math.floor(o);function P(o){let s=Math.imul(o^1234567,73244475);return s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296}const N=o=>Object.fromEntries(Object.entries(o).map(([s,e])=>[s,{value:e}])),U=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function Me(o){const s=new Set;o.traverse(e=>{e.geometry&&s.add(e.geometry),e.material&&s.add(e.material),(e.isInstancedMesh||e.isLight)&&s.add(e)});for(const e of s)e.dispose();o.removeFromParent(),o.clear()}function _(o,s,e){const l=new se;l.name="vfx/"+o;const f=[],c=[];let r=!0,n=0;const i={object3d:l,parameters:s,add(a){return f.push(a),l.add(a.object3d),a},onDispose(a){c.push(a)},start(){return n=0,l.visible=!0,i},stop(){return l.visible=!1,i.pass&&(i.pass.enabled=!1),i},set(a,m){return s[a]=m,i},setDepthTexture(a){return s.depth=a,f.forEach(m=>m.setDepthTexture(a)),i},update(a=0,m,h){!r||!l.visible||(n=Number.isFinite(m)?m:n+a,e(n,h,a))},dispose(){r&&(r=!1,f.forEach(a=>a.dispose()),c.forEach(a=>a()),Me(l))}};return i}let A,Q=0;function O(o){if(!A){const e=new Uint8Array(262144);for(let l=0;l<e.length;l++)e[l]=P(l)*256;A=new ie(e,256,256),A.wrapS=A.wrapT=oe,A.magFilter=ne,A.minFilter=re,A.generateMipmaps=!0,A.needsUpdate=!0}return Q++,o.onDispose(()=>{--Q||(A.dispose(),A=null)}),A}const T=`
  uniform sampler2D field;
  vec3 rnd(vec2 p) { return texture2D(field, (p+.5)/256.).rgb; }
  float fbm(vec2 p) {
    return dot(vec3(rnd(p).r, rnd(2.17*p).g, rnd(5.41*p).b),vec3(.56,.29,.15));
  }
`;function L(o,s,e,l,f,c=1){const r=new le;r.index=s.index;for(const[i,a]of Object.entries(s.attributes))r.setAttribute(i,a);for(const[i,a]of Object.entries(l)){const m=new ce(new Float32Array(e*a),a);m.setUsage(de),r.setAttribute(i,m)}r.instanceCount=e;const n=new K(r,new W({transparent:!0,depthWrite:!1,blending:fe,...f}));return n.frustumCulled=!1,n.renderOrder=c,o.add(n),n}function ke(o=!1){return(o?[[3,1.05,.65,.32],[3,3.08,1.2,.04]]:[[3,1.1,.65,-.5],[10,2.5,.65,-.2],[20,4.4,.65,0]]).flatMap(([e,l,f,c],r)=>Array.from({length:e},(n,i)=>{const a=!o&&!r?[0,.3,-.3][i]*I:(i+(r?.5:0))*I/e;return{x:Math.sin(a)*l,z:Math.cos(a)*l,y:c,radius:f,ring:r}}))}const R=new Map;function je(o,s){const e=o.asset("spacex/vfx/scatter.webp");if(!R.has(e)){const f=new ue().load(e);f.flipY=!1,R.set(e,{texture:f,refs:0})}const l=R.get(e);return l.refs++,s.onDispose(()=>{--l.refs||(l.texture.dispose(),R.delete(e))}),l.texture}function Ie(){return Array.from(R.values()).some(o=>!o.texture.image)}const Se=`
  attribute vec4 centerSize, shape, light;
  varying vec4 vShape, vLight;
  varying vec2 vUv;
  varying vec3 vView;
  varying float groundFade;
  #ifdef ON_GROUND
    varying vec3 toFire;
    varying vec2 radial;
    varying vec3 jetRay;
    #ifdef CHEAP
      varying vec3 padLocal;
    #endif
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
      #ifdef CHEAP
        padLocal=((p.xyz-axis)*mat3(modelViewMatrix))/max(.0001,scale*scale);
      #endif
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
  }`,qe=`
  ${T}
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
    #ifdef CHEAP
      varying vec3 padLocal;
    #endif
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
      #ifdef CHEAP
        // Low has no depth prepass. Fold onto the nearest of the six sloping
        // OLM legs (starbase/pad.js) and soften the card where it meets steel.
        if(time<2. && padLocal.y<16.){
          vec2 q=abs(padLocal.xz);
          vec2 dir=q.x>1.73205*q.y ? vec2(1.,0.) : vec2(.5,.8660254);
          vec2 gap=q-dir*(10.-.14946*clamp(padLocal.y-1.18,0.,14.72));
          float nearLeg=1.-smoothstep(5.06,12.25,dot(gap,gap));
          alpha*=1.-.94*nearLeg*(1.-smoothstep(14.,16.,padLocal.y))*(1.-smoothstep(1.,2.,time));
        }
      #endif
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
  }`;function Z(o,s,e,l=5){const f=o.quality==="low",c=Math.ceil(e*o.profile.particles),r=N({field:O(s),atlas:je(o,s),time:0,ambient:1,radius:1,jet:0,sceneDepth:null,clipPlanes:new J}),n=s.parameters.ground?new V(1,1,3,8):new V(1,1),i=L(s.object3d,n,c,{centerSize:4,shape:4,light:4},{vertexShader:Se,fragmentShader:qe,uniforms:r,defines:{...f?{CHEAP:1}:{},...s.parameters.ground?{ON_GROUND:1}:{}},blending:he},l),a=i.geometry,m=a.attributes,h=Array.from({length:c},(y,d)=>({i:d,r:P(d+101),s:P(d+411),q:P(d+756),k:P(d+981),tile:Math.floor(P(d+511)*16),x:0,y:0,z:0,angle:0,size:1,aspect:1,alpha:0,dust:0,fire:0,lamp:0,mirror:null})),v=new pe,p=[];return(y,d,w,u=1)=>{i.updateWorldMatrix(!0,!1),d&&(d.updateWorldMatrix(!0,!1),v.multiplyMatrices(d.matrixWorldInverse,i.matrixWorld));const g=v.elements;r.time.value=y,r.ambient.value=u,r.radius.value=s.parameters.radius??1,r.jet.value=s.parameters.jet??0,r.sceneDepth.value=s.parameters.depth??null,d!=null&&d.isPerspectiveCamera&&r.sceneDepth.value?r.clipPlanes.value.set(d.near,d.far):r.clipPlanes.value.set(0,0),p.length=0;for(const t of h)if(t.alpha=0,w(t,c),!(t.alpha<.002||t.size<=.01)){if(t.depth=g[2]*t.x+g[6]*t.y+g[10]*t.z+g[14],s.parameters.ground){if(t.depth>=0)continue;t.alpha*=B.smoothstep(-t.depth,.04*t.size,.38*t.size)}p.push(t)}p.sort((t,M)=>t.depth-M.depth),p.forEach((t,M)=>{m.centerSize.setXYZW(M,t.x,t.y,t.z,t.size),m.shape.setXYZW(M,t.aspect,t.angle,t.alpha,t.tile),m.light.setXYZW(M,t.dust,t.fire,t.lamp,t.mirror??g[0]*t.x+g[8]*t.z)}),m.centerSize.needsUpdate=m.shape.needsUpdate=m.light.needsUpdate=!0,a.instanceCount=p.length,i.visible=p.length>0}}function Ye(o,s={}){const e={ports:[[0,0,0,7,1]],wind:2.1,ambient:.72,warm:.72,rate:1,...s},l=[0,0,0],f=_("venting",e,(r,n)=>{c(r,n,(i,a)=>{const m=i.i%e.ports.length,h=e.ports[m],v=h[3]??7,p=h[4]??1;i.mirror=-v;const y=Y((i.i-m)/a+r/6+i.r*.017),d=y*y*6,w=r-d,u=(.86+.14*Math.sin(w*2+m))*(1-Math.exp(-2.8*d)),g=Math.sin(w*3),t=e.sample?(e.sample(w,m,l),l):h;i.x=t[0]+p*(v*.68*u+e.wind*d+(i.s-.5)*d*.68),i.y=t[1]+p*(g*d*.24-d*(.58+d*.44)+(i.k-.5)*d*.75),i.z=t[2]+p*(i.q-.5)*(.13+d*1.37),i.size=p*(.56+d*(1.28+1.32*i.q)),i.aspect=.65+.34*i.r,i.angle=-.17*Math.sign(v)+y*(i.s-.5),i.alpha=x(0,.018,d)*(1-x(.23,1,y))*(.55+.37*u)*e.rate,i.lamp=e.warm*(.45+i.r*.62)*(1-.48*y)},e.ambient)}),c=Z(o,f,e.ports.length*73);return f}const Pe=`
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
    float width=radius*(.98+h*(.85+vacuum*1.6));
    if(merged>.5){
      width=radius*(1.12+h*1.73)+vacuum*lengthM*(.30*h+.121*sin(3.14159*h));
      width+=cluster*radius*(.42+.73*h)*smoothstep(0.,15.,h*lengthM);
      width*=1.+(1.-vacuum)*(.048*sin(6.28318*h*lengthM/(10.+h*4.))+.091*h*sin(39.*h+state.w));
    }
    vec3 p=vec3(nozzle.x+width*position.x,-h*lengthM,nozzle.y+width*position.z);
    if(merged>.5) p.xz+=(1.-vacuum)*radius*h*h*vec2(.26*sin(28.*h-state.w)+.31*sin(15.*h-state.w*.62),.47*cos(22.*h-state.w));
    else p.y+=state.w;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    view=-mv.xyz;
    engineAxis=normalMatrix[1];
    n=normalMatrix*vec3(position.x,0.,position.z);
    ray=vec3(position.x,h,position.z);
    data=vec4(state.x,state.z,merged,lengthM);
    gl_Position=projectionMatrix*mv;
  }`,Fe=`
  ${T}
  varying vec4 data;
  varying vec3 n, view, ray, engineAxis;
  uniform float time, vacuum, cluster, ignition;
  void main(){
    float h=ray.y;
    vec3 sight=normalize(view);
    vec3 axis=normalize(engineAxis);
    float axialAngle=abs(dot(sight,axis));
    // Project onto the cross-section before computing optical path. An
    // oblique camera must not turn the central plume into two empty rails.
    float mu=dot(sight,normalize(n));
    float edge=sqrt(max(.0,1.-mu*mu/max(.025,1.-axialAngle*axialAngle)));
    float seed=data.y;
    vec2 p=vec2((ray.x+ray.z*.61)*5.+seed,h*26.-time*21.);
    float f=fbm(p);
    float jitter=f-.5;
    float r=edge+jitter*(.1+h*.59);
    float mask=(1.-smoothstep(.49,.99,r))*(1.-smoothstep(.43,1.,h+jitter*.36));
    mask*=1.-smoothstep(.78,1.,edge);
    vec3 col;
    float coverage=1.;
    if(data.z<.5){
      float phase=(h*data.w*2.86/(1.+h*.25)+seed*.1);
      float wave=cos(phase-abs(r)*2.8);
      float diamonds=pow(max(0.,wave),4.)*(1.-.94*vacuum);
      float core=1.-smoothstep(.34,.69,r+.18*h-.09*wave);
      vec3 hot=mix(vec3(.29,.28,1.),vec3(1.6,1.85,2.1),core);
      col=mix(vec3(1.,.19,.035),hot,1.-smoothstep(.61,.86,r));
      col*= (.28+1.36*exp(-h*9.)+.85*diamonds)*(.59+.66*f)*mask;
      col*=1.-smoothstep(.23,.91,h+.25*jitter);
      col*=mix(1.,.155*exp(-h*4.4),vacuum);
      float join=smoothstep(.5,8.8,h*data.w);
      col*=mix(1.,.60-.31*join,cluster);
      col+=cluster*vec3(.83,.68,1.19)*mask*(.45+f)*(.24+join)*(1.-smoothstep(6.,12.,h*data.w));
      col+=vec3(3.9,3.15,2.65)*ignition*mask*exp(-h*4.2)*(.65+f);
      #ifdef TONE_MAPPING
        // On the direct path, each bell gets display mapped *before*
        // additive blending. Limit exposure where several bells overlap.
        col*=mix(.35+.08*vacuum,.103,cluster);
        coverage=mix(1.,.72-.59*join,cluster);
      #endif
    }else{
      float v=h+jitter*.2;
      vec3 column=vec3(0.);
      // Landing and throttle-down. The individual jets stay visible at
      // the roots, then break into pockets where they entrain air.
      if(cluster<1. && vacuum<1.){
        float axial=smoothstep(.0,.14,h);
        float core=1.-smoothstep(.05,.63,r+.47*h);
        vec3 inner=mix(vec3(1.15,.39,.15),vec3(.61,.73,1.),1.-smoothstep(.08,.38,v));
        column=mix(vec3(.92,.21,.052),inner,core)*(.34+2.75*core);
        column*=exp(-max(0.,v)*3.55)*(.036+2.4*f*f)*mask*axial;
      }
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
        float thickness=1.-smoothstep(.52,.985,edge+.13*shear);
        float core=1.-smoothstep(.19-.2*h,.65-.4*h,radial);
        float fringe=1.-smoothstep(.12,.95,radial);
        float burn=smoothstep(2.6,9.,y)*(1.-smoothstep(.28,.99,h+.41*shear+.24*jitter));
        float shock=cell*(1.-smoothstep(.16,.83,h));
        vec3 shell=mix(vec3(.64,.20,.66),vec3(1.08,.38,.16),smoothstep(.19,.71,h));
        vec3 flame=shell*fringe*(.72+shock);
        flame+=vec3(1.95,1.23,1.65)*core*(1.+1.97*shock);
        flame+=vec3(.97,.78,1.34)*fringe*exp(-y*.08);
        flame*=thickness*burn*max(.03,.84+.92*jitter+1.52*shear)*exp(-1.7*h);
        column=mix(column,flame,cluster);
      }
      #ifdef TONE_MAPPING
        column*=mix(.7,.46,cluster);
      #endif
      col=column;
      // The high-altitude fan costs three texture reads. Skip it entirely
      // while on the pad, lifting off, or braking near the ground.
      if(vacuum>0.){
        float veil=exp(-abs(r-.68+.29*h)*16.)*.37;
        float cell=exp(-abs(v*.86+.33*r*r-.36)*18.);
        float strands=fbm(vec2(p.x*4.5+1.8*jitter,p.y*.46));
        float shell=pow(1.-min(1.,abs(r)),1.55)+veil*.26;
        vec3 fan=mix(vec3(.36,.39,.78),vec3(.94,.60,.49),clamp(.87-r+v*.32,0.,1.));
        fan*=(shell+.1*cell)*(.105+strands*strands*.32)*exp(-h*4.5)*smoothstep(0.,.018,h)*mask;
        fan*=(.92+.69*jitter)*(1.-smoothstep(.66,.99,edge));
        col=mix(col,fan,vacuum);
      }
      // Near-axial views see the optical depth down the exhaust column.
      // The usual silhouette mask tends to zero in this direction.
      float axialView=smoothstep(.82,.995,axialAngle)*(1.-smoothstep(.44,1.,edge+.16*jitter));
      col+=axialView*mix(vec3(3.,1.13,.29),vec3(.83,.49,.42),vacuum)
        *(.4+f)*exp(-h*5.3)*smoothstep(.01,.09,h)*(1.-smoothstep(.36,.89,h));
    }
    gl_FragColor=vec4(max(col*data.x,vec3(0.)),1.);
    ${U}
    gl_FragColor.rgb*=coverage;
  }`;function te(o,s={}){const e={altitude:0,throttle:1,brightness:1,light:1,flash:1,ship:!1,maxLength:1/0,...s},f=(e.nozzles??ke(e.ship)).map((h,v)=>({...h,delay:h.delay??.083*(h.ring??0)+.117*P(v),seed:P(v+27),rim:Math.hypot(h.x,h.z)+h.radius})),c=[];let r=0;for(const h of[...f].sort((v,p)=>v.rim-p.rim))(!c.length||h.rim-r>1e-5)&&(c.push({width:h.rim-r,level:0}),r=h.rim),h.band=c[c.length-1];const n=new X(16757362,0,160,2),i=_("plume",e,h=>{var S;const v=x(2200,38e3,e.altitude),p=1+.056*Math.sin(h*64)+.035*Math.sin(h*142),{nozzle:y,state:d}=m.geometry.attributes,w=Math.max(0,e.maxLength??1/0);for(const z of c)z.level=0;let u=0,g=0;for(let z=0;z<f.length;z++){const b=f[z],q=x(b.delay,b.delay+.13,h)*e.throttle*(((S=e.levels)==null?void 0:S[z])??1)*(z<(e.count??f.length)?1:0);if(q<=0)continue;g+=q,b.band.level=Math.max(b.band.level,q),y.setXYZW(u,b.x,b.z,b.radius,0);const k=q*e.brightness*(1+.09*Math.sin(h*81+z));d.setXYZW(u,k,Math.min(w,(13+9*b.seed)*(1+.36*v)*Math.sqrt(q)),b.seed*50,b.y??0),u++}const t=e.ship?0:1-v,M=t*x(13,26,g),j=t*e.flash*(1-x(.24,.86,h));if(u&&w>0){let z=0,b=0;for(let k=c.length-1;k>=0;k--)b=Math.min(1,Math.max(b,c[k].level)),z+=c[k].width*b*(2-b);const q=Math.min(w,(34+Math.sqrt(g)*13+v*91+51*M)*x(0,.42,h));y.setXYZW(u,0,0,z,1),d.setXYZW(u,Math.min(1,g*.27)*p*e.brightness,q,9,h*8.3),u++}m.geometry.instanceCount=u,m.visible=u>0&&w>0,d.needsUpdate=y.needsUpdate=!0,a.vacuum.value=v,a.cluster.value=M,a.ignition.value=j,a.time.value=h,n.position.set(.28*Math.cos(h*11),-4.5,.3*Math.sin(h*8)),n.color.setRGB(1,.34+.15*p,.19+.12*p),n.intensity=e.light*g*(185+260*M+550*j)*p}),a=N({field:O(i),vacuum:0,time:0,cluster:0,ignition:0}),m=L(i.object3d,new me(1,1,1,16,32,!0),f.length+1,{nozzle:4,state:4},{vertexShader:Pe,fragmentShader:Fe,uniforms:a,side:ve});return i.object3d.add(n),i.light=n,i}function Ae(o,s={}){const e={ground:!0,radius:1,wind:2.2,power:1,ambient:.55,duration:10,water:1,...s},l=_("groundcloud",e,(c,r)=>{const n=e.power*x(0,.37,c)*(1-x(6.4,12,c)),i=e.radius;f(c,r,(a,m)=>{const{i:h,r:v,s:p,q:y,k:d}=a,w=h*2.39996,u=Math.sin(w),g=Math.cos(w);if(a.mirror=-u,h%7===0&&c<2){const F=Y(c*.72+p);a.size=(3+F*12)*e.radius,a.x=u*(3+F*14)*e.radius,a.z=g*(3+F*14)*e.radius,a.y=(1.1+2.4*Math.sin(F*Math.PI))*i,a.aspect=.55,a.angle=a.dust=0,a.alpha=x(-4,-2,c)*(1-x(.3,2,c))*Math.sin(F*Math.PI)*e.water,a.fire=n;return}if(h%7===0||h%11===2){const F=Y(.48*c+p),C=(8+F*(56+40*y))*i;a.size=(27+F*80)*i,a.x=u*C+e.wind*F,a.z=g*C*.74;const G=x(.1,.78,Math.abs(u));a.y=a.size*(.074+.07*y+.09*G),a.aspect=.44+.22*d+.18*G,a.angle=(d-.5)*.36-u*F*.16,a.alpha=(e.opacity??1)*x(h%7===0?2:.14,h%7===0?2.7:.94,c)*(1-x(e.duration-2,e.duration+2,c))*Math.sin(F*Math.PI),a.fire=n,a.dust=.09;return}const t=h%4===1,M=(h/m)**2*e.duration+(t?.46:0)+.28*d,j=c-M;if(j<=0)return;const S=x(.14,.84,Math.abs(u)),b=(4+(.72+.49*y)*(.67+.33*S)*(t?1.22:1)*(99*Math.log1p(.74*j)+j*3.8))*i,q=j*.88+d*I,k=(9+38*Math.sqrt(j)+j*1.6)*(.73+.53*v)*i;a.size=k,a.x=u*b+e.wind*j,a.z=g*b*(.52+.18*S);const E=.31+.69*S;a.x+=u*k*.085*Math.sin(q),a.y=k*(t?.055:(.121+.196*p+.075*Math.sin(q))*E),a.angle=(p-.5)*.28+Math.cos(q)*(t?.04:.27)*u,a.aspect=t?.31:(.83+.39*y)*E,a.size*=.93+.09*Math.cos(q*.55),o.quality==="low"&&(a.size*=1.29,a.aspect/=1.29),a.alpha=(e.opacity??1)*x(0,.57,j)*(1-x(14+p*7,39+d*10,j))*(t?.66:.92)*(.76+.47*d)*(.61+.39*S),a.fire=n*(t?.44:1)*(.65+.62*d),a.dust=t?.85:.08*v},e.ambient)}),f=Z(o,l,224);return l}class _e{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const De=new ge(-1,1,1,-1,0,1);class Le extends ye{constructor(){super(),this.setAttribute("position",new H([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new H([0,2,0,0,2,0],2))}}const Ne=new Le;class Ue{constructor(s){this._mesh=new K(Ne,s)}dispose(){this._mesh.geometry.dispose()}render(s){s.render(this._mesh,De)}get material(){return this._mesh.material}set material(s){this._mesh.material=s}}class Ce extends _e{constructor(s,e){super(),this.textureID=e!==void 0?e:"tDiffuse",s instanceof W?(this.uniforms=s.uniforms,this.material=s):s&&(this.uniforms=xe.clone(s.uniforms),this.material=new W({name:s.name!==void 0?s.name:"unspecified",defines:Object.assign({},s.defines),uniforms:this.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader})),this.fsQuad=new Ue(this.material)}render(s,e,l){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=l.texture),this.fsQuad.material=this.material,this.renderToScreen?(s.setRenderTarget(null),this.fsQuad.render(s)):(s.setRenderTarget(e),this.clear&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),this.fsQuad.render(s))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ge(o,s={}){const e={strength:1,length:46,radius:9,...s},l=new $,f=l.clone();let c=!0;const r=_("heathaze",e,(h,v)=>{var d,w,u;if(n.lens.value=e.lens||0,e.lens){n.strength.value=0,i.enabled=!0;return}if(i.enabled=c&&e.strength>0&&o.quality!=="low"&&!((d=o.settings)!=null&&d.call(o).reducedMotion),!i.enabled||!v)return;v.updateWorldMatrix(!0,!1),r.object3d.updateWorldMatrix(!0,!1),e.center?l.copy(e.center):l.setFromMatrixPosition(r.object3d.matrixWorld),e.end?f.copy(e.end):f.set(0,-e.length,0).applyMatrix4(r.object3d.matrixWorld);const p=-l.applyMatrix4(v.matrixWorldInverse).z;if(p<v.near){i.enabled=!1;return}l.applyMatrix4(v.projectionMatrix),f.project(v),n.segment.value.set(l.x,l.y,f.x,f.y).multiplyScalar(.5).addScalar(.5),n.radius.value=e.radius*v.projectionMatrix.elements[5]*.5/p;const y=((w=o.renderer)==null?void 0:w.domElement.clientHeight)||((u=o.size)==null?void 0:u.height)||390;n.strength.value=e.strength*(o.quality==="mid"?.8:1.4)/y,n.opaque.value=e.depth||null,n.depthGate.value.set(v.near,v.far,e.depth?p-e.radius:0),n.time.value=h}),n=N({field:O(r),tDiffuse:null,time:0,segment:new be,radius:0,strength:0,lens:0,opaque:null,depthGate:new $}),i=new Ce(new W({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      ${T}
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
      }`})),a=r.start,m=r.stop;return r.start=()=>(c=!0,a()),r.stop=()=>(c=i.enabled=!1,m()),r.pass=i,r.onDispose(()=>i.dispose()),r}const Re=o=>4.1*Math.max(0,o-.29)**2;function Ze(o,s={}){const e={height:4,intensity:1,...s},l=new X(16768441,0,58),f=_("hotstaging",e,(a,m,h)=>{const v=e.gap??Re(a),p=x(0,.135,a)*(1-x(.36,1.46,a))*e.intensity;n.energy.value=p,n.clock.value=a,i.visible=p>.001,l.intensity=p*(1850+74*Math.sin(63*a));const y=Math.cos(e.tip??0),d=Math.abs(Math.sin(e.tip??0)),w=Math.max(0,36.3*y+4.65*d-36.3,-36.55*y+5.3*d-36.3),u=Math.max(0,v-w-.025);c.object3d.position.y=e.height/2+v,c.set("maxLength",u),c.set("throttle",x(.14,1.14,a)*e.intensity).set("light",.26+.74*x(1.22,3.4,a)),c.set("brightness",x(.36,1.69,a)*x(.025,2.8,u)*.7),c.update(h,a,m),c.light.position.y=-Math.min(4.5,.46+.55*u),r(a,m,g=>{const t=a-.53*g.k;if(t<=0)return;const M=g.i*2.39996,j=4.4+t*(9+g.s*17);g.x=j*Math.cos(M),g.y=t*(g.q-.82)*9-2.1*t*t,g.z=j*Math.sin(M),g.size=4.2+t*(10+g.k*16),g.angle=(g.s-.5)*.54,g.aspect=.48+g.r*.37,g.alpha=x(0,.24,t)*(1-x(.15,2.54,t))*.052*(1-.78*x(.65,1.53,a)),g.lamp=p*1.67,g.fire=p*1.66},1.37)});f.object3d.add(l);const c=f.add(te(o,{ship:!0,altitude:67e3})),r=Z(o,f,52),n=N({field:O(f),energy:0,clock:0}),i=L(f.object3d,new V(1,1),32,{spray:4},{uniforms:n,side:ee,forceSinglePass:!0,vertexShader:`
      attribute vec4 spray;
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        v=uv;
        seed=spray.w;
        float h=uv.y;
        float dist=h*spray.y*sqrt(energy)*(.95+.04*sin(53.*clock+seed));
        vec3 dir=vec3(cos(spray.x),0.,sin(spray.x));
        vec3 p=dir*(4.13+dist);
        p.y=dist*spray.z;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec3 sideways=cross(normalize(mv.xyz),normalMatrix*dir);
        // A thin mouth keeps each exit inside the open band. Gradually
        // collapse end-on cards instead of flipping a full-width quad.
        mv.xyz+=sideways*inversesqrt(.012+dot(sideways,sideways))*position.x*(1.45+1.46*dist);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      ${T}
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        float f=fbm(vec2(v.x*4.+seed,v.y*11.-clock*13.));
        float x=abs(v.x-.5)*2.;
        float a=(1.-smoothstep(.08,.97,x+(f-.5)*.58))*(1.-smoothstep(.66,1.,x));
        float falloff=exp(-v.y*5.4)*(1.-smoothstep(.15,.85,v.y+.24*(.5-f)));
        falloff*=.37+1.24*f;
        vec3 color=mix(vec3(.91,.36,.28),vec3(1.32,1.02,.82),exp(-v.y*7.));
        #ifdef TONE_MAPPING
          color*=.27;
        #endif
        gl_FragColor=vec4(color*energy*falloff*a*f*1.4,1.);
        ${U}
      }`},2);for(let a=0;a<32;a++)i.geometry.attributes.spray.setXYZW(a,I*(a+.5)/32,10+P(a)*13,(P(a+59)-.63)*.47,P(a+26)*100);return f}function Xe(o,s={}){const e={phase:"return",landingAt:224,cutoff:26,engineCount:13,...s},l=new Float32Array(33).fill(1);let f=!0;const c=_("boostback",e,(m,h,v)=>{const p=e.phase==="landing"||m>=e.landingAt,y=e.phase==="landing"?m:p?m-e.landingAt:m,d=p?e.cutoff:56,w=y-d,u=(e.throttle??1)*(1-x(-.14,.13,w)),g=y<(p?8:46)?e.engineCount:3,t=!p&&y>=0,M=x(0,.84,y);t&&l.fill(M*(1-x(45.24,46,y)),3),r.set("count",e.count??g).set("throttle",u).set("levels",t?l:null).set("light",t?.28+.72*M:1).set("altitude",e.altitude??(p?120:72e3+4e3*M)).set("brightness",p?1.18:1-.32*M),r.update(v,t?171+y:y,h);const j=e.height??16+.72*Math.max(0,-w)**2,S=y-d+8;n.object3d.visible=p&&S>=-1&&w<30,n.object3d.visible&&(n.object3d.position.y=-j,n.set("power",u*.26),n.update(v,S,h)),i.set("strength",p?x(-9,-4,w)*(1-x(0,3.3,w)):.1*u),i.update(v,y,h);const z=w>-.12&&w<3.1+4;!z&&!f||(f=z,a(y,h,b=>{const q=Y(b.s+y/4),k=q*4;b.x=(b.q-.5)*4+k*1.5,b.y=-.46-3.8*(1-Math.exp(-k))+.55*k*k,b.z=(b.r-.5)*5,b.size=1.45+k*4,b.alpha=x(-.12,.18,w-k)*(1-x(.5,3.1,w-k))*(1-q)*.42,b.lamp=p?.4:.08},.74))}),r=c.add(te()),n=c.add(Ae(o,{duration:7,opacity:.48,radius:.15,water:0,ambient:.46})),i=c.add(Ge(o,{length:33,radius:6})),a=Z(o,c,53);return c.pass=i.pass,c}function Ve(o,s={}){const e={mode:"launch",intensity:1,...s},l=Math.ceil((e.mode==="contact"?230:e.mode==="reentry"?198:550)*o.profile.particles),f=N({clock:0,intensity:1,stress:0}),c=_("debris",e,n=>{f.clock.value=n,f.stress.value=e.stress??0,f.intensity.value=e.intensity,r.visible=e.intensity>0&&n>=0&&(e.mode==="reentry"||n<7)}),r=L(c.object3d,new V(1,1),l,{seed:4},{uniforms:f,defines:{[e.mode.toUpperCase()]:1},vertexShader:`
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
      }`},4);for(let n=0;n<l;n++)r.geometry.attributes.seed.setXYZW(n,P(n),P(n+981),P(n+2027),P(n+12));return c}const ae=`
  ${T}
  uniform float clock, heat, metal, stress;
  vec3 plasma(float h, float distanceFromEdge) {
    vec3 near=mix(vec3(3.35,1.51,.61),vec3(1.86,.31,.15),smoothstep(.02,.41,distanceFromEdge));
    vec3 tint=mix(near,vec3(.67,.085,.37),smoothstep(.29,1.,distanceFromEdge));
    return mix(tint,vec3(2.76,1.64,1.24),stress*.74)*h;
  }
`,Oe=`
  attribute float layer;
  varying vec3 axisView;
  varying vec3 local, N, V;
  varying float offset;
  uniform float clock,heat,metal;
  void main(){
    if(layer<.1 && metal<=0.){
      gl_Position=vec4(0.,0.,-2.,1.);
      return;
    }
    local=position;
    offset=layer;
    float wave=.083*sin(local.y*1.17+clock*18.)+.15*sin(local.x*2.+local.y*.63+clock*11.);
    vec3 outward=local.y>51.99?vec3(0.,1.,0.):normal;
    vec3 p=position+outward*(.055+layer*(.41+.52*heat+wave));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    V=-mv.xyz;
    N=normalMatrix*outward;
    axisView=normalize(normalMatrix[1]);
    gl_Position=projectionMatrix*mv;
  }`,Te=`
  varying vec3 axisView;
  ${ae}
  varying vec3 local, N, V;
  varying float offset;
  void main(){
    float a=atan(local.x,local.z);
    vec3 view=normalize(V);
    float mu=abs(dot(normalize(N),view));
    // A camera looking along the hull sees grazing angles even on the
    // centreline. Evaluate the rim in the transverse plane on the barrel.
    float axial=dot(view,axisView);
    mu/=mix(sqrt(max(.012,1.-axial*axial)),1.,smoothstep(34.,45.,local.y));
    float flow=fbm(vec2(a*12.,local.y*.42+clock*13.));
    float incidence=smoothstep(.2,3.9,local.z+.74*max(local.y-45.,0.));
    // A tangent ray traverses a varying thickness of gas. Let density
    // fall to zero at the outer boundary instead of outlining the mesh.
    float path=mu+.18*(flow-.5);
    float edge;
    vec3 gas;
    if(offset<.1){
      edge=1.-smoothstep(.05,.57,path);
      gas=mix(vec3(2.13,.61,.17),vec3(3.26,2.23,1.81),stress)*metal;
    }else{
      edge=smoothstep(.02,.46,path)*(1.-smoothstep(.32,.84,path));
      gas=plasma(heat,.09+.31*offset-.12*path)*(.53+flow*.48);
      gas*=mix(.57,.18,smoothstep(.52,.93,offset));
      gas*=.58+.68*fbm(vec2(a*6.,local.y*.22+clock*6.));
    }
    float glow=incidence*edge*(.11+1.61*flow*flow)*smoothstep(0.,3.,local.y);
    #ifdef TONE_MAPPING
      glow*=.48;
    #endif
    gl_FragColor=vec4(glow*gas,1.);
    ${U}
  }`,Ee=`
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
    vec4 mv=modelViewMatrix*vec4(p,1.);
    eyeRay=mv.xyz*mat3(modelViewMatrix);
    info=vec3(from.w,k,len);
    gl_Position=projectionMatrix*mv;
  }`,We=`
  ${ae}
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
    float edge=smoothstep(0.,.24,st.x)*(1.-smoothstep(.76,1.,st.x));
    float d=st.y;
    float fall=(1.-smoothstep(.02,.81,d+(f-.5)*.32));
    float streak=(.045+f*f*1.16+filament*.16)*(.72+.55*rnd(q*vec2(4.,2.1)).b);
    // Project in model space. The normalisation of the eye ray cancels
    // between numerator and denominator. Scale the grazing limit as well.
    float den=max(.001*dot(eyeRay,eyeRay),dot(eyeRay.xz,eyeRay.xz));
    vec3 foot=point-eyeRay*(dot(point.xz,eyeRay.xz)/max(1.e-10,den));
    float taper=max(foot.y-35.,0.);
    float radius=max(.1,4.5-.014*taper*taper);
    float body=smoothstep(-1.,.5,foot.y)*(1.-smoothstep(51.,52.,foot.y));
    float clear=mix(1.,smoothstep(radius-.32,radius+.32,length(foot.xz)),body);
    // After the derivative-dependent texture reads, skip the plasma and
    // tone mapping where the sheet is fully masked. Additive black is inert.
    if(clear*fall<=0.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
    float skin=exp(-len*1.45)*flap;
    float veil=exp(-d*2.6)*max(.01,.32+warp*(.34+.43*stress));
    vec3 color=plasma(heat,min(1.,.27+d*1.7+warp*.3))*veil*streak;
    #ifdef TONE_MAPPING
      color*=.42;
    #endif
    color+=vec3(2.9,.88,.3)*metal*skin;
    gl_FragColor=vec4(color*info.x*edge*fall*clear,1.);
    ${U}
  }`;function He(o,s={}){const e={duration:15,intensity:1,...s},l=_("reentry",e,(t,M,j)=>{const S=(e.heat??x(0,4,t)*(1-x(.59*e.duration,e.duration,t)))*e.intensity,z=(e.metal??e.heat??x(.76,5,t)*(1-x(.76*e.duration,e.duration+2,t)))*e.intensity;if(f.heat.value=S,f.metal.value=z,f.clock.value=t,f.stress.value=e.stress??0,g.set("intensity",z*S*(.16+.83*f.stress.value)).set("stress",f.stress.value).update(j,t,M),h.visible=y.visible=S>0||z>0,h.geometry.instanceCount=S>0?3:1,e.parts&&y.visible){let b=!1;for(const{i:q,flap:k,a:E,b:F,rotation:C,pivot:G}of w){const D=k.position;C.equals(k.quaternion)&&G.equals(D)||(C.copy(k.quaternion),G.copy(D),b=!0,u.fromArray(E).sub(D).applyQuaternion(k.quaternion).add(D),d.from.setXYZ(q,u.x,u.y,u.z),u.fromArray(F).sub(D).applyQuaternion(k.quaternion).add(D),d.to.setXYZ(q,u.x,u.y,u.z))}b&&(d.from.needsUpdate=d.to.needsUpdate=!0)}for(const b of v)b.intensity=(z*3+S*4)*(1+.08*Math.sin(46*t))}),f=N({clock:0,heat:0,metal:0,stress:0,field:O(l)}),c=[[4.5,0],[4.5,2],[4.5,16],[4.5,34],[4.42,37],[4.15,40],[3.72,43],[3,46],[2.02,49],[.72,51.52],[.26,51.94],[0,52]],r=new we(c.map(t=>new J(...t)),64),n=r.attributes.position,i=r.index.array,a=[],m=t=>n.getZ(t)+.74*Math.max(n.getY(t)-45,0)>.19;for(let t=0;t<i.length;t+=3)(m(i[t])||m(i[t+1])||m(i[t+2]))&&a.push(i[t],i[t+1],i[t+2]);r.setIndex(a);const h=L(l.object3d,r,3,{layer:1},{uniforms:f,vertexShader:Oe,fragmentShader:Te},2);h.geometry.attributes.layer.set([0,.42,.94]);const v=[],p=[[[0,-3,5.5],[0,39,5.55],[-1,-134,-17],.82],[[0,31,5.03],[0,49,2.81],[.1,-84,-32],.73],[[0,46,3.58],[0,52.6,-.3],[0,-68,-42],.94],[[-1,41,4.2],[-1,52.2,-.42],[1,-78,-22],.66],[[-3.6,4,2.8],[-3.6,41,2.6],[-6,-117,-29],.31],[[3.6,4,2.8],[3.6,41,2.6],[6,-117,-29],.31],[[0,-1,4.73],[0,-1,-4.7],[0,-124,-60],.91],[[-2,0,4.5],[-2,0,-3.94],[0,-91,-25],.56]];for(const t of[-1,1]){p.push([[4*t,15.45,.48],[8.58*t,8.54,.47],[t*6,-49,-26],1.53],[[8.48*t,9.56,.42],[8.48*t,-.64,.45],[t*8,-66,-19],1.66],[[2*t,49,.31],[7.71*t,43.36,.42],[t*4,-41,-17],1.81],[[7.58*t,43.79,.46],[7.58*t,40.91,.46],[t*5,-47,-30],1.42]);const M=new X(16739133,0,17);M.position.set(t*6,44,3),l.object3d.add(M),v.push(M)}const y=L(l.object3d,new V(1,1,6,32),p.length,{from:4,to:4,velocity:3},{uniforms:f,vertexShader:Ee,fragmentShader:We,forceSinglePass:!0,side:ee},3),d=y.geometry.attributes,w=[],u=new $;p.forEach(([t,M,j,S],z)=>{if(e.parts&&z>=8){const b=e.parts["ship/flap_"+(z%4<2?"aft":"fwd")+"_"+(z<12?"L":"R")];w.push({i:z,flap:b,a:t,b:M,rotation:new ze,pivot:new $})}d.from.setXYZW(z,...t,S),d.to.setXYZW(z,...M,13.5*z),d.velocity.setXYZ(z,...j)});const g=l.add(Ve(o,{mode:"reentry"}));return l}export{Ue as F,_e as P,Ce as S,T as a,ke as b,Ve as c,Z as d,_ as e,Ge as f,Me as g,Xe as h,Re as i,Ye as j,Ze as k,He as l,te as m,O as n,U as o,Ae as p,P as r,x as s,I as t,N as u,Ie as w};
