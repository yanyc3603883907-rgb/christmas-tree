import * as T from 'three';
import {medium} from './air.js';
import {V,random,child} from './kit.js';
import {yard} from './yard.js';

const terrain=medium+`
uniform sampler2D mirror;
uniform sampler2D contactMask;
uniform mat4 projectMirror;
uniform float mirrored;
varying vec3 world;
float stroke(float d,float w){return 1.-smoothstep(w,w+max(.015,fwidth(d)*.74),abs(d));}
float yard(vec2 p,vec2 r,float f){
  vec2 d=abs(p)-r;
  return 1.-smoothstep(-f,f,max(d.x,d.y));
}
void main(){
  vec2 p=world.xz;
  vec3 eye=cameraPosition-world;
  float dist=length(eye);
  vec3 v=eye/dist;
  vec4 small=texture2D(field,p*.0127);
  vec4 mid=texture2D(field,p*.0013);
  vec4 large=texture2D(field,p*.00021);
  vec2 channel=p*vec2(.000085,.00017)+.021*vec2(large.b,large.g);
  float inlet=texture2D(field,channel).b;
  float relief=.36*large.b+.21*mid.b+.11*large.g+.07*mid.g+.05*small.b+.20*inlet;
  float beach=402.+p.y*.042+(large.b-.5)*125.+(mid.b-.5)*13.-p.x;
  float surf=sin(beach*.38+mid.b*4.+small.b*1.9-clockTime*1.46);
  float sea=1.-smoothstep(-1.,1.,beach+surf*2.);
  float dune=smoothstep(24.,100.,beach+mid.b*14.);
  float inland=1.-smoothstep(-3350.,-2450.,p.y);
  // Tidal creeks wind around higher patches of cordgrass. Dry margins
  // follow the water, while the road embankment stops at the beach.
  float grade=relief+smoothstep(-70.,260.,p.y)*.042+.044*(small.g-.5);
  float pond=(1.-smoothstep(.452,.471,grade))*dune;
  pond=max(pond, (1.-smoothstep(42.,126.,abs(p.y+287.)+(relief-.5)*242.))*dune);
  float water=max(max(sea,pond),inland);
  vec2 berm=p+vec2(mid.b-.5,small.b-.5)*7.;
  float fieldPad=max(yard(berm+vec2(8.,0.),vec2(76.,76.),1.4),yard(berm+vec2(142.,-11.),vec2(91.,69.),1.4));
  fieldPad=max(fieldPad,yard(berm+vec2(87.,3.),vec2(112.,85.),1.2));
  float track=abs(p.y+117.);
  float roadEnd=1.-smoothstep(327.,366.,p.x);
  float tarmac=(1.-smoothstep(5.2,5.6,track))*roadEnd;
  float access=yard(p+vec2(50.,70.),vec2(10.,54.),.5);
  fieldPad=max(fieldPad,access);
  float fill=yard(berm+vec2(93.,6.),vec2(206.,96.),4.);
  fill=max(fill,yard(berm+vec2(4800.,60.),vec2(207.,115.),8.));
  float bank=roadEnd*(1.-smoothstep(8.,16.,track));
  water*= (1.-max(max(fieldPad,fill),bank));
  // The live camera looks across a long tidal pool. Suppress the distant
  // sub-pixel banks that would otherwise alias to straight horizontal bars.
  float lens=smoothstep(1800.,2500.,-cameraPosition.z)*(1.-smoothstep(3300.,4200.,-cameraPosition.z));
  float basin=lens*smoothstep(145.,246.,-p.y+77.*(large.b-.5));
  water=mix(water,1.,basin);
  float grass=smoothstep(.502,.545,relief+(small.g-.5)*.049)*dune;
  float grain=small.b*.49+small.g*.28+small.r*.23;
  vec3 land=mix(vec3(.51,.438,.338),vec3(.164,.148,.093),smoothstep(.3,.55,relief)*dune);
  land=mix(land,mix(vec3(.074,.092,.058),vec3(.153,.137,.064),mid.g),grass);
  land=mix(land,vec3(.39,.325,.235),max(fill*.74,bank*.97));
  land*=.39+1.13*grain+(mid.g-.5)*.4+(small.a-.5)*.32;
  land+=vec3(.11,.091,.065)*dune*(1.-smoothstep(.002,.03,abs(grade-.474)));
  vec2 joint=abs(mod(p+vec2(4.,6.),vec2(8.,12.))-vec2(4.,6.));
  float sooty=1.-smoothstep(6.,26.,length(p)+(mid.g-.5)*12.);
  float dirt=texture2D(field,p*vec2(.006,.029)).b;
  vec3 apron=mix(vec3(.155,.154,.15),vec3(.373,.341,.283),dirt);
  float slab=texture2D(field,(floor((p+vec2(4.,6.))/vec2(8.,12.))+.5)/512.).r;
  apron*=.39+grain*.83+.21*slab-.14*stroke(min(joint.x,joint.y),.015);
  float path=abs(length(p+vec2(25.,0.))-43.);
  float lane=min(path,abs(p.x+50.)+max(0.,p.y+26.));
  apron*=.81+.19*smoothstep(1.,7.,lane)+.11*mid.g;
  apron*=1.-.23*stroke(abs(lane-1.24)-.25,.13)*smoothstep(.29,.62,dirt);
  apron+=vec3(.31,.186,.042)*stroke(lane-5.,.101)*(1.-smoothstep(180.,610.,dist));
  apron*=texture2D(contactMask,(p+vec2(320.,192.))/512.).r;
  apron*=1.-sooty*.77;
  apron*=1.-.53*yard(p+vec2(25.,0.),vec2(9.,9.),6.);
  apron*=1.-.56*yard(p+vec2(133.,-16.),vec2(57.,48.),6.);
  land=mix(land,apron,fieldPad);
  float stripes=(stroke(track-.18,.075)+stroke(track-4.43,.1))*(1.-smoothstep(.23,1.42,fwidth(track)));
  land=mix(land,vec3(.06,.058,.054)*(.57+grain)+vec3(.68,.54,.26)*stripes,tarmac);
  float ripple=texture2D(field,p*vec2(.008,.079)+clockTime*vec2(.001,-.003)).g-.5;
  ripple+=.83*(texture2D(field,p*vec2(.001,.008)+clockTime*.00056).g-.5);
  ripple+=.54*(texture2D(field,p*vec2(.027,.35)-clockTime*.008).r-.5);
  vec2 wind=world.xz*vec2(.004,.003)+vec2(.008,-.011)*clockTime;
  vec3 chop=texture2D(field,wind).rgb;
  ripple+=basin*(chop.b+chop.g-1.)*.83;
  float fres=pow(clamp(1.-v.y,0.,1.),4.);
  vec3 reflection=mix(zenith,shore,.11+.62*fres);
  if(mirrored>.5){
    vec4 projected=projectMirror*vec4(world,1.);
    vec2 coord=.5+.5*projected.xy/projected.w;
    coord.y+=ripple*(.012+.046*water+.13*basin);
    coord.x+=(grain-.5)*.004+basin*(chop.b-.5)*.033;
    vec2 border=min(coord,1.-coord);
    reflection=mix(reflection,texture2D(mirror,coord).rgb,smoothstep(.0,.03,min(border.x,border.y)));
  }
  vec3 sunR=reflect(-solar,normalize(vec3(.04*(small.g-.5),1.,.095*ripple)));
  float flash=pow(max(0.,dot(v,sunR)),145.);
  float light=.26+sunPower*solar.y*.36;
  vec3 lit=mix(vec3(.57,.68,.78),sunlight,.65);
  vec3 soilLight=land*lit*light*mix(1.,.075,night);
  float spot=exp(-length(p+vec2(5.,0.))*.025);
  float pump=exp(-length(p+vec2(133.,-13.))*.017);
  float edge=length(vec2(p.x-clamp(7.+42.*floor((p.x+14.)/42.),-287.,91.),p.y+77.));
  float amber=exp(-edge*.103);
  soilLight+=workLight*land*(vec3(1.,.39,.111)*(amber*2.23+pump*.9)+vec3(.78,.88,1.)*spot*1.6);
  float wet=smoothstep(.42,.68,dirt+grain*.22);
  soilLight=mix(soilLight,reflection,.35*wet*(fieldPad+.53*tarmac)*(.15+fres*.82));
  vec3 shallows=mix(vec3(.035,.067,.043),vec3(.081,.136,.119),smoothstep(.33,.62,mid.b));
  vec3 lagoon=mix(mix(shallows,vec3(.018,.116,.148),sea)*light*(1.-night*.95),reflection,.16+fres*.53);
  // Far-bank lights break into narrow, wind-stretched highlights. This
  // term also supplies a low tier reflection without a second scene pass.
  float horizonX=cameraPosition.x+(p.x-cameraPosition.x)*(-77.-cameraPosition.z)/(p.y-cameraPosition.z+.001);
  float dx=horizonX+3.6*ripple;
  float lamp=abs(dx-clamp(7.+42.*floor((dx+14.)/42.),-329.,91.));
  float waveGlint=smoothstep(.45,.83,chop.g+chop.b*.27)*exp(-abs(p.y+680.)*.001);
  lagoon+=basin*waveGlint*vec3(.26,.102,.025)*exp(-lamp*.27);
  lagoon+=basin*waveGlint*vec3(.14,.17,.21)*exp(-abs(dx+24.)*.055);
  lagoon+=sunlight*sunPower*flash*.35;
  lagoon*=.84+.42*ripple+.17*mid.g;
  float breaker=smoothstep(.21,.87,surf+mid.g*.38)*(.15+.85*small.b);
  lagoon+=sea*light*(.07+.67*breaker)*exp(-abs(beach)*.049);
  vec3 rgb=mix(soilLight,lagoon,water);
  rgb=air(rgb,world);
  float farMist=smoothstep(940.,9700.,dist);
  vec3 horizon=mix(zenith,shore,1.-exp(-mix(.028,.116,1.-haze*.64)/.061));
  horizon=mix(horizon,shore*1.15,.43*(1.-night));
  gl_FragColor=vec4(mix(rgb,horizon,farMist*.96),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function coast(ctx,group,k,u){
  const {renderer}=ctx,contacts=yard(group,k);
  const rt=ctx.profile.post?new T.WebGLRenderTarget(512,256,{type:T.HalfFloatType}):null;
  const reflectCam=new T.PerspectiveCamera(), projection=new T.Matrix4(), use={value:0};
  const plane=new T.Mesh(new T.PlaneGeometry(48000,48000),new T.ShaderMaterial({
    uniforms:{...u,contactMask:{value:contacts},mirror:{value:rt?.texture||null},projectMirror:{value:projection},mirrored:use},
    vertexShader:`varying vec3 world; void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:terrain
  }));
  plane.name='Boca Chica tidal flats';
  plane.rotation.x=-Math.PI/2;
  group.add(plane);
  const shade=new T.Mesh(new T.PlaneGeometry(460,260),new T.ShadowMaterial({
    opacity:.49,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
  }));
  shade.position.set(-52,.035,0);shade.rotation.x=-Math.PI/2;
  shade.receiveShadow=true;shade.visible=ctx.profile.shadows;
  group.add(shade);
  const horizon=child(group,'SH 4');
  const b=k.batch(horizon),detail=k.batch(horizon,690);
  const wires=k.batch(horizon,218);
  const rng=random(881);
  for(let i=-1;i<=8;i++){
    const x=49-42*i;
    b.rod(0x6a6b65,V(x,0,-77),V(x,13,-77),.186);
    b.box(0x555355,x,13,-77,2,.71,.54);
    k.lamp(x,12.68,-77,2.5+rng()*1.9,0);
    if(i<6)for(let j=0;j<6;j++){
      const px=x-3-rng()*32;
      k.lamp(px,1.7+rng()*3.2,-67-rng()*9,.72+rng()*1.34,j%3===0?1:0);
    }
    const z=i%2?67:-56;
    b.box(0x918f88,x,2.56,z,11.8,5.12,6.78);
    b.box(0x484b4b,x,5.21,z,12.3,.42,7.13);
    b.box(0x363738,x+1,2.21,z-3.43,4.71,4.37,.14);
    for(let l=0;l<8;l++){
      const xx=x-13+rng()*31, zz=z+rng()*12-6;
      b.box(l%3?0xa7a5a0:0x575856,xx,1.25,zz,1+rng()*3,2.4,1.7+rng()*3);
    }
    k.lamp(x+3,5.38,z-3.64,2,1);
  }
  for(let x=-4915;x<335;x+=55){
    const a=0x5e5244;
    b.box(a,x,6,-103,.32,12,.33);
    b.box(a,x,11.25,-103,.22,.21,3.1);
    if(x< -400)continue;
    for(const s of [-1,1])for(let j=0;j<8;j++){
      const p=t=>V(x+t*55,11.6-1.15*Math.sin(t*Math.PI),-103+s*1.35);
      wires.rod(0x353335,p(j/8),p((j+1)/8),.056);
    }
  }
  for(let x=-250;x<=94;x+=4)detail.box(0x595b58,x,1.39,-93,.091,2.78,.091);
  for(const y of [.39,2.2,2.55]) detail.rod(0x676960,V(-250,y,-93),V(94,y,-93),.047);
  for(let x=-240;x<86;x+=.39) detail.rod(0x635f58,V(x,.18,-93),V(x+1.69,2.22,-93),.012);
  // Barrier island under the hotels, fading into the same marine layer.
  b.box(0x71756b,1360,2,-9390,2260,5,1560);
  for(let j=0;j<56;j++){
    const x=560+rng()*1700,z=-8700-rng()*1320,h=9+Math.pow(rng(),2)*91;
    b.box(0x877c70,x,h*.5,z,12+rng()*27,h,22+rng()*32);
  }
  const crowd=child(group,'Isla Blanca',1285,0,-4898);
  const beach=k.batch(crowd,1650);
  for(let j=0;j<29;j++){
    const x=(j-14)*9+rng()*2, z=rng()*17;
    const paint=j%3?0x373533:0x887967;
    beach.box(paint,x,.94,z,4.6,.87,1.88);
    beach.box(0x282a29,x-.37,1.6,z,2.6,.52,1.76);
    beach.box(paint,x-.37,1.89,z,2.67,.11,1.79);
    beach.box(paint,x-.03,1.6,z-.91,.12,.52,.09);
    for(const s of [-1,1]){
      beach.drum(0x262521,x+s*1.52,.58,z,.41,2.04,undefined,[Math.PI/2,0,0]);
      beach.rod(paint,V(x-.37+s*1.32,1.85,z-.88),V(x-.37+s*1.66,1.35,z-.88),.086,'box');
    }
    if(j%3===1){
      beach.part('cone',0x4b5152,x+2.4,2.46,z+3,2.57,.92,2.59);
      for(const a of [-1,1])for(const b of [-1,1])beach.box(0x342d26,x+2.4+a*1.46,1.13,z+3+b*1.46,.07,2,.07);
    }
    for(let i=0;i<4;i++){
      const dx=x+rng()*7-2,dz=z+rng()*4-6;
      const h=1.43+rng()*.38,coat=i%3?0x2f2926:0x483a30;
      beach.part('scrub',coat,dx,h*.69+.17,dz,.273,h*.31,.209);
      for(const s of [-1,1]){
        beach.rod(0x272622,V(dx+s*.125,.16,dz),V(dx+s*.075,h*.53+.17,dz),.087);
        const raised=(j+i)%3===1;
        beach.rod(coat,V(dx+s*.197,h*.81+.17,dz),V(dx+s*.269,h*(raised?.74:.52)+.17,dz+.05),.071);
        if(raised)beach.rod(coat,V(dx+s*.269,h*.74+.17,dz+.05),V(dx+s*.12,h+.19,dz+.26),.064);
      }
      beach.part('scrub',0x473933,dx,h+.089,dz,.142,.186,.153);
    }
  }
  beach.box(0x746343,0,-.12,-82,385,.57,224);
  const dunes=random(928);
  for(let i=0;i<(k.low?120:330);i++){
    const x=dunes()*156-53, z=-12-dunes()*55;
    const h=.19+.24*Math.sin(x*.72+z*.09)+dunes()*.43;
    if(h<.12)continue;
    beach.part('scrub',i%3?0x554c34:0x726248,x,.08,z,1.6+dunes()*3,h,1.6);
    for(let j=0;j<6;j++){
      const kx=x+dunes()*2-1;
      beach.rod(0x685739,V(kx,.19,z),V(kx+.27,h+.13+dunes()*.38,z),.045,'box');
    }
  }
  beach.finish();b.finish();detail.finish();wires.finish();

  const dir=V(), aim=V();
  let last=-1;
  function reflect(scene,cam,t,force){
    const allowed=rt&&cam.position.y<74&&cam.position.y>.1&&cam.position.x>-4500
      &&cam.getWorldDirection(dir).y<Math.sin(cam.fov*Math.PI/360);
    if(!allowed){use.value=0;return;}
    if(!force&&use.value&&t>=last&&t-last<.12&&cam.position.distanceToSquared(aim)<4
        &&Math.abs(cam.fov-reflectCam.fov)<.5)return;
    last=t;
    reflectCam.copy(cam,false);
    reflectCam.layers.set(0);
    cam.getWorldDirection(dir); dir.y*=-1;
    reflectCam.position.y*=-1;
    reflectCam.up.set(0,1,0).applyQuaternion(cam.quaternion);
    reflectCam.up.y*=-1;
    reflectCam.lookAt(aim.copy(reflectCam.position).add(dir));
    aim.copy(cam.position);
    reflectCam.updateMatrixWorld();
    projection.multiplyMatrices(reflectCam.projectionMatrix,reflectCam.matrixWorldInverse);
    const target=renderer.getRenderTarget(),old=shade.visible;
    plane.visible=shade.visible=false;
    try{
      k.lod(cam,true);
      renderer.setRenderTarget(rt);
      renderer.render(scene,reflectCam);
      use.value=1;
    }finally{
      k.lod(cam);
      renderer.setRenderTarget(target);
      plane.visible=true;shade.visible=old;
    }
  }
  return {reflect,dispose(){contacts.dispose();rt?.dispose();}};
}
