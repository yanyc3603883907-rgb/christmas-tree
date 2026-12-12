import * as T from 'three'
import { random, V, mesh } from './geometry.js'

const common=`
uniform sampler2D noiseMap;
uniform float t, depthM, surface, wet, lamp, pulse, drift, ending, scalePx;
uniform vec3 source, axis, origin, vent;
uniform vec2 viewport;
float sat(float x){return clamp(x,0.,1.);}
float n(vec2 p){return texture2D(noiseMap,p/256.).x;}
float fb(vec2 p){
 return n(p)*.52+n(p*2.13)*.26+n(p*4.27)*.14+n(p*8.7)*.08;
}
vec3 sun(){
 return exp(-depthM*vec3(.26,.013,.0052))*(1.-smoothstep(600.,1000.,depthM));
}
float beam(vec3 p){
 vec3 v=p-source;
 float d=length(v),c=dot(v,axis)/max(.001,d);
 return lamp*smoothstep(.885,.98,c)*exp(-d*.115)*smoothstep(.03,.22,d);
}
vec3 sea(vec3 rd){
 float a=sat(.52+rd.y*.86);
 vec3 L=sun();
 vec3 haze=mix(vec3(.012,.048,.115),vec3(.12,.55,.77),a*a);
 haze.g*=.56+.55*L.g;
 haze.b*=1.-.31*L.g;
 vec3 daylight=haze*sqrt(L.b)*vec3(.45+.55*L.r,.6+.4*L.g,1.);
 vec3 twilight=vec3(.016,.078,.19)*(.51+1.08*a*a)*sqrt(sat(L.b*3.1));
 return vec3(.003,.009,.022)+mix(daylight,twilight,smoothstep(82.,390.,depthM));
}
float cell(vec2 p){
 vec2 q=texture2D(noiseMap,p*.012).rg;
 p+=.51*q;
 return abs(n(p*2.)-.5);
}
float caustic(vec3 p){
 vec2 q=p.xz*.61+p.y*vec2(.28,.35);
 q+=vec2(n(q*1.2+t*.21),n(q*1.5-t*.26))*.73;
 return .65*exp(-32.*cell(q+t*.07))+.48*exp(-38.*cell(q*1.14-t*.13));
}
vec3 film(vec3 c){
 // ACES fitted curve on linear radiance
 vec3 x=max(vec3(0.),c*c*.77);
 vec3 f=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 return mix(c,sqrt(max(vec3(0.),f)),smoothstep(.08,.6,max(c.r,max(c.g,c.b)))*.56);
}
float sonar(vec3 p){
 float r=distance(p,origin);
 float lag=pulse-r;
 return smoothstep(-.12,.05,lag)*exp(-max(0.,lag)*.183)*(1.-smoothstep(10.,17.,lag))*(1.-smoothstep(13.,18.,r));
}
`
const sky=`
vec3 moon=normalize(vec3(-.295,.175,-1.));
vec3 air(vec3 ray){
 float y=max(ray.y,.001), r=distance(ray,moon);
 vec3 c=mix(vec3(.305,.45,.57),vec3(.018,.046,.12),1.-exp(-y*7.2));
 vec2 u=ray.xy*460.;
 float star=n(floor(u)+.5);
 c+=smoothstep(.986,1.,star)*exp(-17.*dot(fract(u)-.5,fract(u)-.5))*smoothstep(.04,.26,y);
 c+=vec3(.53,.76,.96)*(.20*exp(-r*6.)+.42*exp(-r*42.));
 vec2 p=ray.xz/(y+.047)*vec2(1.4,3.3);
 p.x+=.05*t;
 float cloud=smoothstep(.47,.77,fb(p+.32*fb(p*3.)));
 c=mix(c,vec3(.04,.085,.15)+.14*exp(-r*5.),cloud*.82*smoothstep(.01,.086,y));
 c+=smoothstep(.023,.0215,r)*vec3(1.25,1.38,1.4)*(.83+.34*fb(ray.xy*490.));
 return c;
}
`
const backdrop=`
varying vec3 ray;
void main(){
 vec3 rd=normalize(ray);
 vec3 c=sea(rd);
 if(depthM<810.){
   float s=rd.x/(1.44-rd.y);
   float a=fb(vec2(s*50.+t*.25,2.1+t*.13));
   float b=n(vec2(s*257.-t*.34,t*.26));
   float rayLight=pow(.62*a+.38*b,3.)*(.63+rd.y)*exp(-abs(rd.x+.22)*1.37);
   c+=(1.-smoothstep(100.,810.,depthM))*sqrt(sun().b)*vec3(.28,.54,.72)*max(0.,rayLight);
 }
 if(wet<1.) c=mix(air(rd),c,wet);
 gl_FragColor=vec4(film(c),1.);
}
`
const surfVert=`
varying vec3 wp;
void main(){
 vec3 p=position;
 p.y=surface+.13*sin(p.x*.85+p.z*.53+t*1.22)+.054*sin(p.z*2.1-p.x*.62-t*1.7)
  +.085*sin(p.x*.42-p.z*1.31+t*.91)+.15*(n(p.xz*1.5+t*.4)-.5);
 wp=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`
const water=`
uniform sampler2D behind;
varying vec3 wp;
float ripple(vec2 p){
 float a=fb(p+vec2(-t*.42,t*.67));
 return a+.35*fb(p*3.1+vec2(t*.68,a*2.))+.1*n(p*18.+t);
}
void main(){
 vec3 rd=normalize(wp-cameraPosition);
 float d=length(wp-cameraPosition);
 vec2 p=wp.xz*vec2(1.35,2.6);
 float w=ripple(p);
 vec2 slope=(w-vec2(ripple(p+vec2(.043,0)),ripple(p+vec2(0,.043))))*2.7;
 vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
 if(N.y<0.)N=-N;
 N=normalize(vec3(N.x*.67+slope.x,1.,N.z*.67+slope.y));
 vec3 refl=reflect(rd,N);
 float cosI=abs(dot(rd,N));
 float F=.021+.979*pow(1.-cosI,5.);
 vec2 uv=gl_FragCoord.xy/viewport;
 vec3 trans=texture2D(behind,clamp(uv+N.xz*vec2(.032,.064),.001,.999)).rgb;
 vec3 c;
 if(cameraPosition.y>surface){
  vec3 skyCol=air(refl);
  float h=length((refl-moon).xy*vec2(1.,.62));
  float lobe=1./(1.+h*h*500.);
  vec3 deep=mix(vec3(.005,.043,.067),trans*vec3(.5,.78,.9),.32);
  c=mix(deep,skyCol,F);
  c+=vec3(.67,.87,1.)*(lobe*lobe*2.4+.16*lobe);
  vec2 delta=wp.xz-source.xz;
  c+=vec3(1.,.46,.12)*exp(-abs(delta.x)*2.3-abs(delta.y)*.73)*(.13+w*.52);
  c=mix(c,vec3(.30,.446,.564),smoothstep(28.,152.,d));
 }else{
  vec3 refr=refract(rd,-N,1.333);
  float tir=1.-smoothstep(.65,.682,cosI);
  vec3 bounce=sea(refl)*(.53+w*1.05)+vec3(.01,.08,.10)*w;
  vec3 windowLight=vec3(.19,.54,.72)+.53*air(refr)+1.85*pow(max(dot(refr,normalize(vec3(-.44,.66,-.53))),0.),22.);
  c=mix(windowLight,bounce,max(F,tir));
  c+=vec3(.38,.61,.64)*exp(-abs(cosI-.66)*60.);
  c=mix(c,sea(rd),1.-exp(-.039*d));
  c=mix(c,texture2D(behind,uv).rgb,smoothstep(17.,68.,d));
 }
 gl_FragColor=vec4(film(c),1.);
}
`
const vertex=`
varying vec3 wp,wn,local;
varying vec2 tex;
uniform float flex;
void main(){
 vec3 p=position, norm=normal;
 tex=uv;
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;
 mat3 m=mat3(instanceMatrix);
 norm=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
 #endif
 local=p;
 #ifdef WHALE
 float x=p.x+flex;
 float k=smoothstep(-3.,8.,x);
 float phase=t*1.34-x*.42;
 float bend=.18+k*k*1.53;
 p.y+=bend*sin(phase);
 p.z+=.42*k*sin(.73*t-.42*x);
 norm.x+=.38*bend*cos(phase)*norm.y;
 #endif
 #ifdef JELLY
 float bell=sin(t*2.8+flex+1.7*p.y);
 p.xz*=1.+.075*bell;
 p.y+=.065*bell;
 p.x+=.115*sin(t*1.38+p.y*3.)*max(0.,-p.y);
 #endif
 #ifdef COLONY
 float swing=t*.87+p.x*1.67;
 p.y+=.087*sin(swing);
 p.z+=.152*cos(swing*.79)+.066*sin(t+p.y*3.+p.x);
 p.x+=.117*sin(t*1.14+p.y*2.+p.x*.75);
 #endif
 #ifdef WORM
 p.x+=.029*sin(t*1.28+p.y*2.1+p.z*4.)*tex.y;
 #endif
 wp=(modelMatrix*vec4(p,1.)).xyz;
 wn=normalize(mat3(modelMatrix)*norm);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`
const shade=`
varying vec3 wp,wn,local;
varying vec2 tex;
uniform float gloss,emit,opacity,flex;
uniform vec3 dye;
void main(){
 vec3 V=normalize(cameraPosition-wp);
 vec3 N=normalize(wn);
 if(dot(N,V)<0.) N=-N;
 float d=length(wp-cameraPosition);
 vec2 p=local.xy+local.z*vec2(.33,.58);
 float grain=n(p*280.);
 float mottled=fb(p*8.);
 float fine=n(p*88.);
 vec3 base=dye, light=vec3(0.);
 float spec=gloss,a=opacity;
 #ifdef FIN
 base*=.64+.54*mottled+.16*grain;
 base+=.18*smoothstep(.57,.78,mottled)+.067*(fine-.5);
 #endif
 #ifdef SKIN
 float belly=smoothstep(.07,.43,-wn.y+.32*(mottled-.5)+.07*fine);
 float scar=smoothstep(.85,.98,n((p*mat2(.91,-.41,.41,.91))*vec2(3.,140.)));
 float freckle=smoothstep(.65,.83,fb(p*25.));
 base=mix(base,vec3(.68,.72,.69),belly)*(.64+.55*mottled+.09*grain);
 base+=.052*(fine-.5)+.16*(mottled-.51)+.23*freckle+.17*scar;
 float phase=tex.y*TAU*40.;
 float throat=(1.-smoothstep(.4,.68,tex.x))*smoothstep(.01,.17,-wn.y);
 float groove=pow(.5+.5*sin(phase),5.)*throat;
 float abrasion=fb(p*vec2(6.,26.));
 base*=1.-.54*groove;
 vec3 pores=texture2D(noiseMap,p*.26).rgb-.5;
 N=normalize(N+pores*.116+vec3(fine-.5,abrasion-.5,mottled-.5)*.14+
   normalize(vec3(.001,-sin(tex.y*TAU),cos(tex.y*TAU)))*cos(phase)*throat*.148);
 spec*=.58+.62*abrasion;
 #elif defined(ROCK)
 float crust=fb(p*3.+mottled);
 base*=.08+1.67*crust+.32*(fine-.5)+.35*(grain-.5);
 base+=vec3(.44,.355,.18)*smoothstep(.52,.78,mottled);
 N=normalize(N+vec3(fine-.5,mottled-.5,grain-.5)*.83);
 #elif defined(PAINT)
 vec2 paintUV=local.xy+local.z*vec2(.53,-.67);
 float salt=fb(paintUV*4.+.29*grain);
 float streak=n(paintUV*vec2(33.,1.6));
 float rust=smoothstep(.58,.83,salt*.56+.44*streak)*(.14+.74*sat(.4-local.y));
 float scratch=smoothstep(.87,.985,n((paintUV+sin(paintUV.yx*5.)*.015)*vec2(2.4,265.)));
 base=mix(base,vec3(.41,.211,.107),rust);
 base=mix(base,vec3(.21,.265,.27),scratch*.56+.05*grain+.135*salt);
 spec*=.56+.58*mottled-.36*rust;
 #endif
 vec3 L=normalize(vec3(-.39,.84,.39));
 float key=max(0.,dot(N,L)), rim=pow(1.-sat(dot(N,V)),3.);
 vec3 env=mix(vec3(.46,.59,.79),sun()*vec3(.88,1.04,1.23),wet);
 float ca=depthM<72.?caustic(wp)*exp(-depthM*.052)*wet:0.;
 vec3 c=base*env*(.084+.14*max(N.y,0.)+key*(.68+ca*1.6));
 #ifdef WHALE
 c+=base*env*vec3(.17,.32,.37)*sat(-N.y+.23);
 c+=base*sqrt(sun().b)*wet*.082;
 c+=sun().b*wet*vec3(.05,.26,.43)*rim*(.26+key);
 #endif
 #ifdef SKIN
 c+=env*base*throat*(.08+.09*mottled);
 #endif
 #ifdef ANIMAL
 float speck=fb(p*51.);
 N=normalize(N+.17*(texture2D(noiseMap,p*.41).rgb-.5));
 base*=.59+.34*speck+.27*mottled+.16*grain;
 base+=vec3(.126,.144,.141)*smoothstep(.62,.84,speck);
 c+=base*vec3(.46,.63,.75)*lamp*(.09+.24*key+.09*rim);
 #endif
 #ifdef WEBBING
 float stria=pow(.5+.5*sin(91.*tex.x+.78*tex.y),7.);
 base*=.59+.58*stria+.24*mottled;
 a*=.68+.25*stria;
 #endif
 float coat=pow(sat(dot(normalize(V+L),N)),54.);
 c+=env*spec*(coat*(.9+ca)+rim*.39+pow(key,7.)*.32);
 vec3 dir=normalize(source-wp);
 float cone=beam(wp);
 c+=vec3(.75,.9,1.)*cone*(base*(.26+1.67*sat(dot(N,dir)))+spec*pow(sat(dot(normalize(dir+V),N)),30.));
 #ifdef WHALE
 float scatter=sqrt(sun().b)*wet*smoothstep(23.,185.,depthM);
 float sheen=pow(sat(dot(normalize(dir+V),N)),92.);
 c+=vec3(.22,.49,.79)*scatter*(base*(.24+.36*key)+.096*key+.143*rim);
 c+=vec3(.66,.83,.91)*cone*(.28*base+spec*(sheen*.91+.26*rim));
 #endif
 #ifdef SKIN
 float socket=length((abs(local.yz)-vec2(.23,1.51))*vec2(1.,1.5));
 float occlusion=.29*exp(-3.*length((local.xy-vec2(-2.22,-.41))*vec2(.69,1.5)))+
 .42*exp(-6.*socket-2.*abs(local.x+3.9));
 c*=1.-occlusion-.17*groove;
 #endif
 #if defined(PAINT) || defined(METAL)
 // Cool work lights reflect in the upper facets. The keel and equipment recesses get little sky.
 vec3 R=reflect(-V,N);
 float up=sat(.44+.56*N.y);
 float ao=.45+.55*smoothstep(-1.71,-.71,local.y);
 ao*=1.-.27*exp(-3.*abs(local.x+2.6)-4.*abs(local.y+.9));
 float spill=lamp*exp(-.38*length(local-vec3(-3.,.6,0.)));
 float strip=pow(sat(dot(R,normalize(vec3(-.54,.41,.74)))),34.);
 vec3 reflection=vec3(.57,.77,.92)*(.035+.35*pow(sat(R.y),4.)+strip+.23*rim);
 float work=sat(dot(N,normalize(vec3(-.66,.58,.44))));
 vec3 fill=vec3(.66,.8,.94)*(.063+.13*up+lamp*(.114+.336*work)+spill*.27);
 #ifdef PAINT
 c=(c*.41+base*fill+reflection*spec*.53)*ao;
 if(base.r>base.b*1.48)c.r+=base.r*lamp*(.15+.12*up);
 #else
 c=(c*.28+base*fill*.64+reflection*spec*(.48+lamp)+vec3(.85,.88,.85)*spec*coat)*ao;
 #endif
 #endif
 #ifdef ROCK
 c*=smoothstep(-4.7,-3.34,wp.y);
 #endif
 if(ending>0.){
   vec3 v=vent-wp;
   c+=vec3(.24,.69,.94)*ending*(base+.18)*(.42+.55*sat(dot(normalize(v),N)))*exp(-length(v)*.23);
 }
 #ifdef GLASS
 float glassEdge=smoothstep(.29,.86,1.-dot(N,V));
 light=vec3(1.,.51,.21)*(.087+.22*smoothstep(.18,.27,local.y+.17*sin(local.z*18.)+.3))*(1.-glassEdge);
 c=reflection*.4+.09*rim;
 #elif defined(GEL)
 // Transmission through the bell uses destination colour in the alpha blend.
 float fres=pow(1.-sat(dot(N,V)),2.35);
 float lip=smoothstep(.865,.996,1.-tex.y);
 float cloud=fb(local.xz*11.+local.y*6.);
 float tissue=.19+.81*fres+.19*cloud+.46*lip;
 a*=sat(tissue);
 #ifdef COLONY
 a*=.64;
 #endif
 c=c*.33+base*(.037+cone*.63+fres*.39)*(.58+.42*abs(dot(N,dir)));
 light=base*emit*tissue*1.48;
 #ifdef CTENO
 a*=.019+sat(cone*4.5);
 light=vec3(0.);
 #endif
 #elif defined(COMB)
 // Reflected, angle dependent comb rows. No emissive term.
 float band=local.y*9.-t*3.7+dot(dir,N)*3.+dot(V,N)*3.;
 vec3 spectrum=.55+.45*cos(band+vec3(.0,2.1,4.18));
 float plate=.5+.5*cos(local.y*119.+dot(N,V)*3.);
 c=cone*(.12+spectrum*1.82)*(.72+.28*plate);
 a*=.23+.51*pow(abs(dot(N,V)),1.6);
 light=vec3(0.);
 a*=sat(cone*5.);
 #elif defined(FILAMENT)
 c*=.57;
 light=base*emit*(.61+.39*fine);
 a*=.48+.44*sat(mottled+.38*rim);
 #elif defined(PHOTOPHORE)
 float burst=pow(.5+.5*cos(local.x*4.4-t*3.3+1.3*sin(local.x*13.)),4.);
 light=base*emit*(.16+2.12*burst);
 #elif defined(ORGAN)
 light=base*emit*(.58+.33*rim+.23*mottled);
 a*=.56+.35*rim;
 #else
 light=base*emit;
 #endif
 float echo=sonar(wp);
 if(echo>0.){
  // Travel time is measured in world space. The return depends on incidence
  // and elevation, independent of mesh UVs, instance orientation or topology.
  float front=exp(-8.*abs(pulse-distance(wp,origin)));
  float silhouette=pow(1.-sat(abs(dot(normalize(wn),V))),3.);
  float signal=.102+1.16*silhouette+.34*front;
  #ifdef ROCK
    float h=wp.y*2.72;
    float contour=abs(fract(h+.5)-.5)/max(.001,fwidth(h));
    float ridge=sat(length(fwidth(normalize(wn)))*1.85);
    signal=.029+.54*silhouette+.77*exp(-contour*contour*2.)+.19*ridge+.22*front;
  #endif
  #if !defined(PAINT) && !defined(METAL)
    c+=vec3(.23,.78,.91)*signal*echo;
    a=max(a,echo*(.3+.54*silhouette));
  #endif
 }
 vec3 fog=exp(-max(d-6.,.0)*vec3(.117,.055,.043)*wet);
 c=mix(sea(-V),c,fog)+light*(.55+.45*fog);
 gl_FragColor=vec4(film(c),a);
}
`

export function ocean(ctx,scene){
 const rng=random(123), data=Uint8Array.from({length:256*256*4},()=>rng()*256)
 const noise=new T.DataTexture(data,256,256)
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.magFilter=noise.minFilter=T.LinearFilter;noise.needsUpdate=true
 const low=ctx.quality==='low'
 const u={}
 for(const [k,value] of Object.entries({t:0,depthM:0,wet:0,lamp:0,pulse:-10,surface:0,drift:0,ending:0,source:V(),axis:V(),origin:V(),vent:V(),noiseMap:noise,scalePx:1,viewport:new T.Vector2(),behind:null}))u[k]={value}
 function shader(v,f,props={}){
   return new T.ShaderMaterial({uniforms:{...u},vertexShader:common+v,fragmentShader:common+f,side:T.DoubleSide,...props})
 }
 function material(color,flags='',gloss=.26,emit=0,opacity=1){
   const defines={TAU:'6.2831853'}
   flags.split(' ').filter(Boolean).forEach(k=>defines[k]=1)
   const mat=shader(vertex,shade,{defines,transparent:opacity<1,depthWrite:opacity>=1})
   for(const [k,value] of Object.entries({dye:new T.Color(color).convertLinearToSRGB(),gloss,emit,opacity,flex:0}))mat.uniforms[k]={value}
   mat.forceSinglePass=true
   return mat
 }
 const skyMesh=mesh(scene,new T.PlaneGeometry(2,2),shader(`
 varying vec3 ray;
 void main(){
 vec2 p=position.xy;
 ray=vec3(p.x/projectionMatrix[0][0],p.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
 gl_Position=vec4(p,1.,1.);
 }`,sky+backdrop,{depthWrite:false}))
 skyMesh.frustumCulled=false;skyMesh.renderOrder=-100
 const oceanScene=new T.Scene()
 const geo=new T.PlaneGeometry(2,2,low?124:200,low?116:178)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getY(i)
   pos.setXYZ(i,x*(17+120*x**4),0,12-z*(19+162*z**4))
 }
 const waterMesh=mesh(oceanScene,geo,shader(surfVert,sky+water))
 waterMesh.frustumCulled=false
 const post=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const quad=mesh(post,new T.PlaneGeometry(2,2),shader(`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,`
 varying vec2 st;
 uniform sampler2D frame,zBuffer;
 uniform mat4 eyeToWorld,invProj;
 // Integrate between the two ray/cone intersections, clipping at the first
 // solid fragment. No proxy wall can cut through the flank of the whale.
 float scatter(vec2 uv){
   vec4 view=invProj*vec4(uv*2.-1.,1.,1.);
   vec3 ray=normalize(mat3(eyeToWorld)*view.xyz);
   vec3 v=eyeToWorld[3].xyz-source;
   float m=dot(ray,axis),b=dot(v,axis);
   float A=.783225-m*m,B=.783225*dot(ray,v)-m*b,C=.783225*dot(v,v)-b*b;
   float disc=B*B-A*C;
   if(disc<=0.)return 0.;
   float s=sqrt(disc),k=abs(A)<.0001?.0001:A;
   // The illuminated segment also ends at a finite range. This bounds
   // quadrature spacing when a viewing ray becomes parallel to the cone.
   float nearT=0.,farT=length(v)+14.;
   if(A>=0.){
     nearT=max(0.,(-B-s)/k);
     farT=min(farT,(-B+s)/k);
   }else if(m>0.)nearT=max(0.,(-B-s)/k);
   else farT=min(farT,(-B+s)/k);
   if(farT<=nearT||b+m*(.5*(nearT+farT))<0.)return 0.;
   vec4 hit=invProj*vec4(uv*2.-1.,texture2D(zBuffer,uv).r*2.-1.,1.);
   farT=min(farT,length(hit.xyz)/hit.w);
   if(farT<=nearT)return 0.;
   #ifdef LOW
    const int count=3;
   #else
    const int count=7;
   #endif
   float stepLen=(farT-nearT)/float(count);
   float fog=0.;
   for(int i=0;i<count;i++){
     vec3 p=v+ray*(nearT+(float(i)+.5)*stepLen);
     float range=length(p);
     fog+=beam(source+p)*(1.-smoothstep(9.,14.,range))*exp(-range*.087)/(.63+range*.6);
   }
   return fog*stepLen;
 }
 void main(){
 vec3 c=texture2D(frame,st).rgb;
 if(lamp>.01)c+=vec3(.42,.72,1.)*scatter(st)*(.34-.14*sun().b);
 #ifndef LOW
 vec3 bloom=vec3(0.);
 for(int i=0;i<8;i++){
 float a=float(i)*2.4;
 vec2 offset=vec2(cos(a),sin(a))*(1.+float(i))*scalePx/viewport;
 bloom+=max(texture2D(frame,st+offset).rgb-.77,0.);
 }
 c+=bloom*.05;
 c*=1.-.56*dot(st-.5,st-.5);
 c+=.018*(n(gl_FragCoord.xy+floor(t*12.))-.5);
 #endif
 gl_FragColor=vec4(c,1.);
 }`,{defines:low?{LOW:1}:{}}))
 const target=new T.WebGLRenderTarget(1,1,{samples:0})
 target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 Object.assign(quad.material.uniforms,{frame:{value:target.texture},zBuffer:{value:target.depthTexture},
   eyeToWorld:{value:null},invProj:{value:null}})
 const r=ctx.renderer,metrics={calls:0,triangles:0}
 function resize(){
   const {width:w,height:h}=r.domElement
   target.setSize(w,h)
   u.viewport.value.set(w,h);u.scalePx.value=r.getPixelRatio()
   u.behind.value?.dispose()
   u.behind.value=new T.FramebufferTexture(w,h)
   u.behind.value.magFilter=u.behind.value.minFilter=T.LinearFilter
 }
 function draw(camera){
   const old=r.getRenderTarget(),auto=r.autoClear
   r.setRenderTarget(target)
   r.render(scene,camera)
   metrics.calls=r.info.render.calls+1;metrics.triangles=r.info.render.triangles+2
   if(u.surface.value<27){
     r.copyFramebufferToTexture(u.behind.value)
     r.autoClear=false
     r.render(oceanScene,camera)
     metrics.calls+=r.info.render.calls;metrics.triangles+=r.info.render.triangles
     r.autoClear=auto
   }
   quad.material.uniforms.eyeToWorld.value=camera.matrixWorld
   quad.material.uniforms.invProj.value=camera.projectionMatrixInverse
   r.setRenderTarget(old)
   r.render(post,cam)
 }
 return {u,material,shader,draw,resize,metrics,dispose(){
  const resources=new Set([target,noise,u.behind.value])
  for(const root of [scene,oceanScene,post])root.traverse(o=>{
    if(o.isInstancedMesh)resources.add(o)
    if(o.geometry)resources.add(o.geometry)
    if(o.material)resources.add(o.material)
  })
  resources.forEach(o=>o?.dispose())
 }}
}
