import{V as Ze,Y as Je,y as eo,L as oo,Z as ke,_ as ho,$ as to,a as ne,b as xo,c as re,o as ao,r as ro,B as Ie,F as De,M as oe,d as Ae,ak as uo,w as so,e as go,O as vo,G as qe,C as ze,Q as bo,a0 as yo,P as fe,ah as no,k as Fe,aX as wo,av as Mo,J as zo,H as So,i as io,m as co,x as Po,R as To,aF as ko,t as Do,n as Ee,j as lo,aY as Co,T as Lo,h as Re,U as fo,S as jo,I as Ao,f as Ne,N as _o,l as Oe}from"./three-C4c8NXVH.js";function qo(j,z,M,l){let d;const f=new Ze(10,1.25,-119);return{prepare(g,m,r){if(d||!z.visible||Math.abs(m.position.z+119)>20)return;const t=j.profile.post&&j.renderer.extensions.has("EXT_color_buffer_float");d=new Je(t?256:128,{type:t?ke:ho,generateMipmaps:!0,minFilter:oo,magFilter:eo});const b=new to(.18,440,d);b.position.copy(f);const c=M.visible,v=r.value;r.value=0,z.visible=M.visible=!1;try{b.update(j.renderer,g),l.street.value=d.texture,l.hasStreet.value=1}finally{z.visible=!0,M.visible=c,r.value=v}},dispose(){d==null||d.dispose()}}}const Ro=`
  uniform samplerCube street;
  uniform float hasStreet;
  varying vec3 n,p,local;
  varying float surface;
  float sq(float x){return x*x;}
  float band(float x,float width){return exp(-sq(x/width));}
  float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  vec3 reflected(vec3 r,float blur){
    vec3 ambient=mix(vec3(.008,.009,.016),vec3(.042,.063,.108),smoothstep(-.22,.97,r.y));
    if(hasStreet<.5)return ambient;
    vec3 eye=vec3(10.,1.25,-119.);
    vec3 halfSpan=vec3(79.,26.,29.);
    vec3 shift=clamp(p-eye,-.96*halfSpan,.96*halfSpan);
    vec3 hit=(halfSpan-sign(r)*shift)/max(abs(r),vec3(.00001));
    float d=min(hit.x,min(hit.y,hit.z));
    vec3 dir=normalize(shift+r*d);
    vec3 c=textureLod(street,dir,blur).rgb;
    return ambient+min(vec3(3.),c);
  }
  // Finite soft sources above the service road. Spread and intensity vary
  // with distance. The two lobes describe a dark clear coat over satin paint.
  vec3 lamps(vec3 N,vec3 V,vec3 R,out vec3 diffuse){
    diffuse=vec3(0.);
    vec3 sheen=vec3(0.);
    for(int i=0;i<4;i++){
      float x=float(i)*17.-16.;
      vec3 to=vec3(x,6.08,-130.)-p;
      float d2=dot(to,to);
      vec3 L=to*inversesqrt(d2);
      float nL=max(0.,dot(N,L));
      float weight=159./(d2+18.);
      float alignment=max(0.,dot(R,L));
      vec3 hue=i==2?vec3(.73,.87,1.):vec3(1.,.834,.665);
      diffuse+=weight*nL*hue;
      sheen+=hue*weight*(.18*pow(alignment,11.)+.96*pow(alignment,88.));
    }
    return sheen;
  }
  void main(){
    vec3 V=normalize(cameraPosition-p),N=normalize(n);
    if(dot(N,V)<0.)N=-N;
    float f=surface;
    float wheelScale=local.x>0.?1.102981:1.;
    vec2 wheel=vec2(abs(local.x)-1.405,local.y-.369*wheelScale)/wheelScale;
    float eyeDist=length(cameraPosition-p);
    float close=1.-smoothstep(13.,37.,eyeDist);
    vec2 uv=vec2(local.x+.72*local.z,local.y-.81*local.z);
    vec2 bead=uv*104.;
    vec2 tile=floor(bead);
    float seed=hash(tile);
    vec2 q=fract(bead)-vec2(.24+.52*hash(tile+8.),.28+.42*hash(tile+3.));
    float wet=smoothstep(.933,.999,seed)*close;
    float drop=(1.-smoothstep(.043,.255,length(q)))*wet;
    if(f<1.5)N=normalize(N+vec3(q.x,q.y,q.x)*drop*.63);
    vec3 R=reflect(-V,N);
    float face=clamp(dot(N,V),0.,1.);
    float fres=pow(1.-face,5.);
    vec3 env=reflected(R,f<.5?1.65:.72);
    vec3 indirect;
    vec3 sheen=lamps(N,V,R,indirect);
    float up=max(0.,N.y);
    float key=max(0.,dot(N,normalize(vec3(-.56,.74,-.33))));
    float ground=smoothstep(.21,1.01,local.y);
    float fillet=smoothstep(.84,.99,abs(local.z));
    vec3 champagne=vec3(.587,.374,.222);
    vec3 color;
    if(f<.5){
      vec3 broad=reflected(R,4.17);
      float low=1.-ground;
      // A slightly cooler grazing tint belongs to the top coat, not the pigment.
      vec3 tone=mix(champagne,vec3(.51,.402,.352),.61*up+.27*fres);
      vec3 wash=vec3(.032,.034,.048)+.15*indirect+vec3(.14,.15,.172)*key;
      wash+=vec3(.086,.077,.066)*max(0.,N.x)*(.46+.54*ground);
      color=tone*wash;
      color+=tone*broad*.84;
      color+=sheen*(.78+.22*fres);
      float clear=.36+.54*fres;
      color+=env*clear;
      color+=vec3(.086,.084,.084)*smoothstep(.33,.98,R.y)*(.24+.76*up);
      // The wet, clear outer layer picks up the lit row of workshop windows
      // opposite the road. Project the reflected ray onto their actual wall.
      float wall=(-141.52-p.z)/min(-.01,R.z);
      vec2 spot=p.xy+wall*R.xy;
      float bay=round((spot.x-6.)/28.5);
      float panel=spot.x-6.-bay*28.5;
      float span=1.-smoothstep(8.5,11.25,abs(panel));
      float reflection=span*step(abs(bay),1.)*smoothstep(.07,.38,-R.z);
      float pane=.79+.21*cos(3.14159*(panel+1.));
      vec3 light=mix(vec3(1.,.76,.51),vec3(.62,.82,1.),.44+.42*cos(panel*1.0472));
      color+=light*reflection*pane*(.11*band(spot.y-2.63,1.84)+.19*band(spot.y-2.63,.66));
      float side=smoothstep(.63,.955,abs(N.z));
      float skyEdge=band(R.y-.046,.047+.067*up);
      color+=vec3(.153,.119,.089)*fillet*band(R.y-.108,.132);
      color+=vec3(.18,.164,.145)*skyEdge*side*(.32+.68*ground);
      float softbox=band(R.y-.86+.28*R.x,.134);
      color+=vec3(.204,.214,.238)*softbox*up;
      // Reflected street light running down the curved shoulder of the car.
      float rail=.96+.065*local.x-.2*pow(max(0.,-local.x-1.),1.64)-.07*pow(max(0.,local.x-1.),1.54);
      color+=vec3(.164,.139,.11)*band(local.y-rail,.018)*side*(.13+.87*ground)*(.21+.79*abs(R.x));
      color*=1.-.56*low;
      color+=vec3(.18,.214,.265)*band(abs(local.z)-.777,.13)*band(local.y-.61,.049)*smoothstep(1.97,2.17,-local.x);
    }else if(f<1.5){
      // Tinted glass. The sill, seat backs and headrests sit behind the
      // specular layer. Reflections follow the same probe as the paint.
      float side=smoothstep(.68,.777,abs(local.z));
      float rim=pow(1.-smoothstep(.89,1.38,local.y),2.);
      float seat=band(local.x-.16+.32*V.x,.19)*smoothstep(.0,.04,1.294-local.y);
      float through=side*(1.-seat)*smoothstep(.94,1.17,local.y);
      vec3 trans=mix(vec3(.0028,.004,.006),vec3(.008,.012,.018),through);
      color=trans*.64+env*(.245+.55*fres)+.35*sheen;
      color+=vec3(.07,.099,.155)*band(R.y-.56-.37*R.x,.13);
      color+=vec3(.009,.014,.024)*band(R.y-.7,.31);
      color*=1.-.45*rim;
    }else if(f<3.5){
      float rubber=step(2.5,f);
      color=mix(vec3(.009,.011,.014),vec3(.005,.006,.008),rubber);
      color+=min(vec3(.062),env*(.024+.073*fres))*(1.-.57*rubber);
      color+=(.005+.009*up)*indirect;
      color*=.47+.53*smoothstep(.075,.465,local.y);
      if(f>2.5){
        float r=length(wheel);
        color+=.005*band(r-.353,.004)*(.5+.5*cos(110.*atan(wheel.y,wheel.x)));
      }
    }else if(f<4.5){
      float r=length(wheel),a=atan(wheel.y,wheel.x);
      float dish=1.-smoothstep(.198,.213,r);
      float inner=.036+.165*(.49+.49*cos(a+1.19));
      float ring=.156+.131*(.5+.5*cos(a-1.25));
      color=champagne*(.083+mix(ring,inner,dish))*(vec3(.69)+.57*indirect);
      color+=vec3(.125,.098,.069)*band(r-.326,.008)+min(env,vec3(.4))*.125;
      color+=vec3(.104,.079,.056)*band(r-.314,.012)*(.5+.5*sin(a));
      color*=.57+.43*smoothstep(.005,.39,p.y);
      color*=1.-.73*band(r,.027);
      color+=vec3(.32,.25,.18)*band(r-.014,.008)*smoothstep(.24,.74,-sin(a+.54));
    }else if(f<5.5){
      float end=smoothstep(.56,.77,abs(local.z));
      color=vec3(.88,1.,1.21)*(1.64+end*4.7)*(.48+.52*max(0.,-V.x));
    }else if(f<6.5)color=vec3(1.8,.029,.005);
    else if(f<7.5)color=.067+env*.59;
    else if(f<8.5)color=vec3(.0016,.0017,.002);
    else if(f<9.5)color=vec3(1.82,.42,.029)*mix(.093,1.,step(.55,local.y));
    else if(f<10.5)color=vec3(.173,.177,.182)+.019*indirect;
    else color=vec3(.018,.017,.018)+.042*env;
    if(f<1.5)color+=vec3(.21,.25,.31)*drop*max(0.,q.y*5.1)+.0019*(seed-.5);
    gl_FragColor=vec4(max(color,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,F=oe.lerp,he=j=>oe.clamp(j,0,1),W=(j,z,M)=>oe.smoothstep(j,z,M),U=-2.015,H=2.094,Le=[{x:-1.405,r:.369,well:.407},{x:1.405,r:.407,well:.452}],Be=.089,pe=0,Ve=1,ee=2,te=3,Y=4,We=5,Xe=6,Io=7,ce=8,Ue=9,Fo=10,ve=11,be=[[U,.897,.665,.598,.67],[-1.962,.932,.701,.642,.68],[-1.75,.98,.805,.774,.718],[-1.44,.996,.882,.865,.751],[-1.17,.982,.906,.908,.766],[-1.055,.971,.915,.947,.767],[-.68,.945,.934,1.179,.724],[-.34,.94,.951,1.37,.678],[-.115,.942,.965,1.432,.665],[.2,.953,.985,1.45,.661],[.56,.976,1.009,1.41,.675],[.92,.997,1.029,1.338,.698],[1.26,1.009,1.041,1.245,.728],[1.58,1.008,1.041,1.155,.766],[1.916,.97,1.028,1.068,.816],[H,.925,1.013,1.018,.857]];function me(j,z){let M=1;for(;M<be.length-1&&j>be[M][0];)M++;const l=be[Math.max(0,M-2)],d=be[M-1],f=be[M],g=be[Math.min(be.length-1,M+1)],m=f[0]-d[0],r=he((j-d[0])/m),t=(f[z]-l[z])/(f[0]-l[0])*m,b=(g[z]-d[z])/(g[0]-d[0])*m;return F(d[z],f[z],r*r*(3-2*r))+r*(1-r)*((1-r)*t-r*b)}function Qe(j){const z=[],M=[],l=[],d=(o,i)=>Array.from({length:o+1},(e,s)=>i(s/o));function f(o,i,e,s){const x=Array.isArray(i)?i.length-1:i,p=Array.isArray(e)?e.length-1:e,D=z.length/3;for(let q=0;q<=x;q++)for(let E=0;E<=p;E++){const R=Array.isArray(i)?i[q]:q/x,B=Array.isArray(e)?e[E]:E/p;if(z.push(...s(R,B)),M.push(o),q&&E){const O=D+q*(p+1)+E,V=O-p-1;l.push(V-1,V,O,V-1,O,O-1)}}}const g=j?64:16,m=j?80:20,r=(o,i,e)=>f(o,i,1,(s,x)=>e(s)[x]),t=(o,i)=>o+(o===U?-.197:Be)*(1-Math.pow(Math.abs(i),4)),b=o=>me(o,2),c=o=>.301+.068*W(o,-1.05,1.17)+.107*W(o,1.04,H),v=o=>.141+.058*W(o,-.31,H)+.081*W(o,1.8,H),_=(o,i)=>(o<0?.061:-.045)*(1-W(i,v(o),c(o)+.14)),C=(o,i)=>{const e=1-W(Math.abs(Math.abs(o)-1.405),.08,.84),s=W(o,U,U+.21)*(1-W(o,H-.16,H)),x=-.041*(1-i)**2-.009*Math.sin(4.4*i)*(1-e)+.009*Math.sin(Math.PI*i);return me(o,1)+s*x-.016*(1-s)*(1-i)},S=(o,i)=>C(o,he((i-c(o))/(b(o)-c(o)))),k=(o,i,e,s=0)=>{const x=W(o,U,U+.16)*(1-W(o,H-.16,H)),p=1-he((i-v(o))/(c(o)-v(o)));return[o+(1-x)*_(o,i),i,e*(S(o,i)-(.022+.032*x)*p*p+s)]},h=-1.09,w=-.053,P=o=>F(.532,.72,he((o-U)/(h-U))),T=(o,i,e)=>{const s=i<.72?i/.72:(i-.72)/.28,x=me(o,1),p=b(o),D=me(o,3),q=me(o,4),E=W(o,-1.17,-.48)*(1-W(o,1.22,1.91)),R=D-.036*E+.006,B=i<.72?F(D,R,s*s):F(R,p,s)+(.009+.017*E)*Math.sin(s*Math.PI),O=i<.72?q*s:F(q,x,s),V=F(D,p,(O/x)**4),K=P(o),ie=W(o,U,-1.72)*(1-W(o,-1.41,h))*(.036*W(i,K-.04,K+.075)*(1-W(i,K+.075,1))-.012*W(i,.25,K)*(1-W(i,K,K+.06))),mo=-.197*(1-(O/me(U,1))**4)*(1-he((o-U)/.74))**4+Be*(1-(O/me(H,1))**4)*he((o-1.48)/(H-1.48))**4;return[o+mo,F(V,B,W(o,U,-1.36)*(1-W(o,1.6,H)))+ie,e*O]},[A,a]=Le,y=[[U,A.x-A.well],[A.x+A.well,a.x-a.well],[a.x+a.well,H]],n=[];for(const[o,[i,e]]of y.entries()){const s=j?o===1?32:11:o===1?9:3;if(n.push(...d(s,x=>[F(i,e,x),c(F(i,e,x))])),o<Le.length){const{x,r:p,well:D}=Le[o];n.push(...d(j?48:13,q=>{const E=Math.PI*q,R=x-D*Math.cos(E);return[R,Math.max(c(R),p+D*Math.sin(E))]}))}}for(const o of[-1,1]){f(pe,n,j?16:4,([e,s],x)=>k(e,F(s,b(e),x),o));for(const[e,s]of y){f(ee,j?20:5,6,(x,p)=>{const D=F(e,s,x);return k(D,F(v(D),c(D),p),o)});for(const x of[e,s])x!==U&&x!==H&&f(ee,1,6,(p,D)=>{const q=k(x,F(v(x),c(x),D),o);return q[2]=F(o*.659,q[2],p),q});j&&r(ce,30,x=>[0,1].map(p=>{const D=F(e,s,x);return k(D,c(D)+.006*p,o,.002)}))}for(const e of[!1,!0])f(pe,j?32:7,j?14:4,(s,x)=>{const p=F(U,h,s),D=P(p);return T(p,e?F(D,1,x):D*x,o)});for(const[e,s,x]of[[h,w,Ve],[w,H,pe]]){const p=(j?27:7)*(s===H?2:1);f(x,p,j?14:4,(D,q)=>T(F(e,s,D),.72*q,o)),f(pe,p,j?10:3,(D,q)=>T(F(e,s,D),.72+.28*q,o))}const i=(e,s,x=.007)=>{const p=F(-.965,1.19,e),D=he((p-.52)/.67),q=1-he((p+.965)/.235),E=.107+.14*D**2+.829*q**3,R=.951-.163*W(p,-.84,.67)-.54*(.5*D+.5*D**2),B=T(p,.72+.28*F(E,R,s),o);return B[1]+=x*.63,B[2]+=x*o,B};if(f(Ve,g,j?6:2,(e,s)=>i(e,s)),j){for(const e of[0,1])r(ce,g,s=>[0,1].map(x=>i(s,e+(e?1:-1)*x*.043,.01)));r(Io,g,e=>[0,1].map(s=>i(e,1.043+s*.016,.012))),r(ee,12,e=>[0,1].map(s=>i(.733-.045*e+s*.022,e,.012))),r(ce,30,e=>[0,1].map(s=>{const x=T(F(h,w,e),.72+.013*s,o);return x[1]+=.004,x}));for(const e of[h,w])r(ce,20,s=>[0,1].map(x=>{const p=T(e+(x-.5)*.017,s*.72,o);return p[1]+=.004,p}));for(const e of[-1,1])r(ve,36,s=>[0,1].map(x=>{const p=(e<0?-.93+.037*s:.342+.195*s+.016*Math.sin(s*Math.PI))+x*.014;return k(p,F(c(p),b(p)+.005,s),o,.005)})),r(ve,8,s=>[0,1].map(x=>{const p=(e<0?-.893:.537)+x*.014,D=T(p,.72+.28*F(e<0?.927:.756,1,s),o);return D[1]+=.003,D[2]+=.005*o,D}));r(Ue,8,e=>[0,1].map(s=>k(-1.881+.03*e+.011*s,.318+.185*e,o,.0035))),r(Xe,8,e=>[0,1].map(s=>{const x=F(2.002,H,e);return k(x,c(x)+.013+.013*s,o,.004)})),r(ee,8,e=>[0,1].map(s=>k(-1.031+.097*e,.808+.033*s+.009*e,o,.006))),r(ve,8,e=>[0,1].map(s=>k(-1.025+.077*e,.816+.014*s+.01*e,o,.007))),r(ve,32,e=>[0,1].map(s=>{const x=F(U,h,e),p=T(x,P(x)-s*.014,o);return p[1]+=.002+.006*s,p})),r(ve,10,e=>[0,1].map(s=>{const x=F(U,-1.596,e);return k(x,.653+.159*e+.009*s,o,.004)}))}for(const{x:e,r:s,well:x}of Le){const p=(R,B,O)=>[e+R*Math.cos(B),s+R*Math.sin(B),o*O],D=(R,B,O)=>{const V=R*Math.PI,K=e+B*Math.cos(V);return k(K,Math.max(c(K),s+B*Math.sin(V)),o,O)};r(pe,m,R=>[D(R,x-.001,-.003),D(R,x+.011,.001)]),r(ee,m,R=>[D(R,x-.011,-.012),D(R,x+.001,-.002)]),f(ce,m,1,(R,B)=>p(B*(x+.008),R*Math.PI,.715)),r(ce,m,R=>[p(x-.011,R*Math.PI,.71),D(R,x-.011,-.011)]);for(const R of[e-x,e+x])c(R)<s&&f(ce,1,1,(B,O)=>[R,F(c(R),s,O),o*F(.71,S(R,F(c(R),s,O)),B)]);const q=j?[[0,.727,ee],[.342,.727,te],[.362,.743,te],[.372,.768,te],[.375,.799,te],[.375,.904,te],[.371,.931,te],[.361,.948,te],[.349,.959,te],[.341,.958,te],[.338,.955,ee],[.337,.962,Y],[.332,.97,Y],[.327,.972,Y],[.321,.971,Y],[.316,.973,Y],[.207,.985,Y],[.204,.986,Y],[.201,.986,Y],[.035,.967,Y],[.01,.987,Y],[0,.988,Y]]:[[0,.728,ee],[.375,.728,te],[.375,.948,te],[.337,.961,te],[.332,.972,Y],[.204,.986,Y],[.035,.967,Y],[0,.987,Y]],E=(R,B,O)=>{const V=p(B*s/.369,R*2*Math.PI,O);return V[1]=Math.max(1e-4,V[1]),V};for(let R=1;R<q.length;R++){const[B,O]=q[R-1],[V,K,we]=q[R];r(we,m,ie=>[E(ie,B,O),E(ie,V,K)])}}}for(const o of[!0,!1]){const i=o?U:H,e=p=>o?.56+.076*Math.abs(p)**3:.91+.017*Math.abs(p)**2,s=(p,D,q=0)=>{const E=k(i,D,1);return[E[0]+t(i,p)-i+(o?-1:1)*q,D,E[2]*p]},x=(p,D,q,E,R,B=0,O=g,V=1)=>f(p,O,V,(K,we)=>{const ie=F(D,q,K);return s(ie,F(E(ie),R(ie),we),B)});if(x(ee,-1,1,()=>v(i),()=>c(i),0,g,6),x(pe,-1,1,()=>c(i),p=>e(p)-.022,0,g,j?9:3),x(pe,-1,1,p=>e(p)-.022,p=>e(p)+.022),x(pe,-1,1,p=>e(p)+.022,p=>F(me(i,3),b(i),Math.abs(p)**4)+.001),x(ce,-1,1,p=>e(p)-.022-.025*W(Math.abs(p),.69,.95),p=>e(p)+.021,.006),x(o?We:Xe,-.976,.976,p=>e(p)-.005,p=>e(p)+.008,.009),o){f(ee,g,6,(p,D)=>s((p*2-1)*F(.795,.712,D),F(.221,.345,D),.011)),x(ve,-.795,.795,()=>.213,()=>.222,.013);for(const p of[-1,1]){for(let D=0;D<5;D++)x(We,p*(.755+D*.04),p*(.789+D*.04),q=>e(q)-.032,q=>e(q)-.012,.011,4);x(Ue,p*.96,p*.98,D=>e(D)-.033,D=>e(D)+.005,.011,4)}if(j)for(let p=0;p<4;p++)x(ve,-.715,.715,()=>.247+p*.024,()=>.253+p*.024,.014)}if(j){let q=function(E,R,B){for(let O=0;O<E.length;O++)for(let V=0;V<15;V++)if(D[E[O]][V]==="1"){const K=O*4-2*E.length+.5;f(ce,1,1,(we,ie)=>s((o?1:-1)*(K+V%3+we)*R,p+B-(Math.floor(V/3)+ie)*R*1.52,.026))}};const p=o?.456:.62;f(ee,8,1,(E,R)=>s((E-.5)*.376,p+(R-.5)*.16,.015)),f(Fo,8,1,(E,R)=>s((E-.5)*.358,p+(R-.5)*.148,.022));const D={T:"111010010010010",X:"101101010101101","-":"000000111000000",2:"111001111100111",0:"111101101101111",6:"111100111101111",E:"111100110100111",A:"010101111101101",S:"111100111001111"};q("TX-2026",.011,.026),q("TEXAS",.004,.065)}f(ee,g,1,(p,D)=>{const q=s(2*p-1,v(i));return[F(i+_(i,v(i)),q[0],D),q[1],q[2]]})}f(ee,j?48:12,1,(o,i)=>{const e=F(U,H,o);return[k(e,v(e),1)[0],v(e),(i-.5)*1.366]});for(const[o,i]of y)for(const e of[-1,1])f(ee,j?20:5,1,(s,x)=>{const p=F(o,i,s),D=k(p,v(p),e);return[D[0],D[1],F(e*.683,D[2],x)]});const u=new Ie;return u.setAttribute("position",new De(z,3)),u.setAttribute("finish",new De(M,1)),u.setIndex(l),u.computeVertexNormals(),u}const Eo=`
  attribute float finish;
  varying vec3 n,p,local;
  varying float surface;
  void main(){
    surface=finish;
    local=position;
    mat4 m=modelMatrix;
    #ifdef USE_INSTANCING
      m=m*instanceMatrix;
    #endif
    n=mat3(m)*normal;
    p=(m*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`;function Go(j,z,M){const l={street:{value:null},hasStreet:{value:0}},d=new ne({side:xo,vertexShader:Eo,fragmentShader:Ro,uniforms:l}),f=new re(Qe(!0),d);f.name="Cybercab • service road",z.add(f);const g=new ao(Qe(!1),d,15);g.name="Cybercab • staff lot";const m=new ro;for(let r=0;r<15;r++)g.setMatrixAt(r,m.makeRotationY(r%4===1?Math.PI+.14:.14).setPosition(-207+14*r+3,0,-62));return j.add(g),qo(M,z,g,l)}const L=(j=0,z=0,M=0)=>new Ze(j,z,M),le=2*Math.PI,ye=oe.clamp;function de(j){return()=>(j=Math.imul(1664525,j)+1013904223>>>0)/4294967296}function J(j,z,M=0,l=0,d=0){const f=new qe;return f.name=z,f.position.set(M,l,d),j.add(f),f}function No(j,z){const M={box:new go,rod:new Ae(1,1,1,z?5:8,1,!0),drum:new Ae(1,1,1,z?16:36),cap:new so(1,z?12:28,z?6:12),scrub:new uo(1,0),cone:new Ae(.1,1,1,6)},l=[],d=[],f=new vo,g=L(0,1,0),m=L(),r=de(142);function t(v,_=0){const C=new Map;function S(a,y,n,u,o,i,e,s,x,p="steel"){const D=a+p;C.has(D)||C.set(D,{shape:a,mat:p,items:[]}),f.position.set(n,u,o),f.scale.set(i,e,s),x!=null&&x.isQuaternion?f.quaternion.copy(x):Array.isArray(x)?f.rotation.set(...x):f.rotation.set(0,x||0,0),f.updateMatrix(),C.get(D).items.push([f.matrix.clone(),new ze(y).multiplyScalar(.91+r()*.16)])}function k(...a){S("box",...a)}function h(a,y,n,u,o,i,e,s){S("drum",a,y,n,u,o,i,o,s,e)}function w(a,y,n,u=.1,o="rod",i){m.subVectors(n,y);const e=m.length();if(e<1e-4)return;const s=new bo().setFromUnitVectors(g,m.normalize());S(o,a,(y.x+n.x)/2,(y.y+n.y)/2,(y.z+n.z)/2,u,e,u,s,i)}function P(a,y,...n){for(let u=1;u<n.length;u++)w(a,L(...n[u-1]),L(...n[u]),y)}function T(a,y,n=1.05,u=12166007){const o=Math.ceil(a.distanceTo(y)/2.25);for(let i=0;i<=o;i++){const e=a.clone().lerp(y,i/o);k(u,e.x,e.y+n/2,e.z,.062,n,.062)}for(const i of[.51*n,n])w(u,a.clone().addScaledVector(g,i),y.clone().addScaledVector(g,i),.034)}function A(){for(const{shape:a,mat:y,items:n}of C.values()){const u=new ao(M[a],j[y],n.length);u.name=v.name+" / "+a+" "+y,n.forEach(([o,i],e)=>{u.setMatrixAt(e,o),u.setColorAt(e,i)}),u.castShadow=!_&&y!=="lamp",u.receiveShadow=y!=="lamp",v.add(u),_&&l.push({mesh:u,range:_})}C.clear()}return{box:k,rod:w,pipe:P,drum:h,part:S,rail:T,finish:A}}function b(v,_,C,S=1,k=0){d.push({x:v,y:_,z:C,size:S,kind:k})}function c(v,_=!1){for(const{mesh:C,range:S}of l){if(_){C.visible=!1;continue}let k=C.parent;for(m.set(0,0,0);k;)m.add(k.position),k=k.parent;C.visible=m.distanceTo(v.position)<S}}return{batch:t,lamp:b,lamps:d,low:z,lod:c,materials:j,dispose(){Object.values(M).forEach(v=>v.dispose())}}}function Oo(j){const z=j.renderer,M=new Je(j.quality==="low"?64:128,{type:ke}),l=new to(.1,175,M),d=new yo(z),f=new Map,g={a:{value:null},b:{value:null},phase:{value:0}},m=new re(new fe(2,2),new ne({uniforms:g,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D a,b; uniform float phase; void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),phase);}"}));m.frustumCulled=!1;const r=new no;let t;function b(v,_,C){if(!f.has(v)){C?l.position.copy(C):l.position.setScalar(0),l.update(z,_);const S=d.fromCubemap(M.texture);S.texture.name="Gulf / "+v,f.set(v,S)}return f.get(v).texture}function c(v,_,C){t||(t=new Fe(v.image.width,v.image.height,{type:ke,depthBuffer:!1}),t.texture.mapping=wo);const S=z.getRenderTarget();g.a.value=v,g.b.value=_,g.phase.value=C;try{z.setRenderTarget(t),z.render(m,r)}finally{z.setRenderTarget(S)}return t.texture}return{take:b,dissolve:c,has:v=>f.has(v),dispose(){for(const v of f.values())v.dispose();M.dispose(),d.dispose(),t==null||t.dispose(),m.geometry.dispose(),m.material.dispose()}}}function Bo(){const z=new Uint8Array(1048576),M=de(190871),l=Float32Array.from({length:512*512},M);function d(g,m,r){let t=g/r,b=m/r;const c=t|0,v=b|0,_=512/r-1;t-=c,b-=v,t=t*t*(3-2*t),b=b*b*(3-2*b);const C=v*512,S=(v+1&_)*512,k=c+1&_;return((1-t)*l[C+c]+t*l[C+k])*(1-b)+b*((1-t)*l[S+c]+t*l[S+k])}for(let g=0;g<512;g++)for(let m=0;m<512;m++){const r=(m+g*512)*4;z[r]=255*l[r/4],z[r+1]=255*d(m,g,8),z[r+2]=255*(.45*d(m,g,32)+.26*d(m,g,16)+.15*d(m,g,8)+.09*d(m,g,4)+.05*d(m,g,2)),z[r+3]=255*d(m,g,2)}const f=new Po(z,512,512);return f.wrapS=f.wrapT=To,f.generateMipmaps=!0,f.minFilter=oo,f.magFilter=eo,f.needsUpdate=!0,f}const He={blue:[[.86,-.095,.5],1850468,6848157,16758917,.29,.39,.83,4806512,.27],dawn:[[.86,.036,.5],4750248,16759436,16768187,2.85,.94,.22,8423321,1.19],day:[[.58,.79,-.35],3301783,12899546,16774108,3.55,.89,0,8427946,.41],dusk:[[-.91,.079,.41],3422560,16484450,16755828,1.98,.46,.87,6053492,1.7],night:[[.86,-.29,.5],527640,2500916,10205427,.14,.065,1,1911096,.004]},Ce=`
uniform sampler2D field;
uniform float clockTime, workLight, sunPower, haze, night;
uniform vec3 zenith, shore, airTint, sunlight, solar;
vec3 air(vec3 c,vec3 p){
  float d=distance(cameraPosition,p);
  float thickness=exp(-max(0.,min(cameraPosition.y,p.y))*.007);
  float optical=(.000065+.000108*thickness)*d;
  float lo=exp(-max(0.,p.y)*.027);
  float scatter=1.-exp(-optical*(.72+lo*.35));
  vec3 mist=mix(airTint*(.65+.3*lo),shore*.84,smoothstep(5300.,11500.,d)*.95);
  return mix(c,mist,scatter);
}
`,Vo=Ce+`
varying vec3 ray;
uniform float capture, cloudTime;
float clouds(vec2 a){
  vec4 n=texture2D(field,a);
  vec2 warped=a*2.84+vec2(n.b,n.g)*.018;
  vec4 m=texture2D(field,warped);
  return n.b*.63+n.g*.105+m.b*.215+m.a*.05;
}
void main(){
  vec3 d=normalize(ray);
  float h=max(d.y,0.);
  float mu=clamp(dot(d,solar),-1.,1.);
  // Approximate single scattering through a denser, low marine layer.
  float m=1./(h+.061);
  float rayleigh=.75*(1.+mu*mu);
  float mie=.019/pow(max(.015,1.92-1.91*mu),1.18);
  vec3 base=zenith*(.84+.24*rayleigh);
  vec3 c=mix(base,shore,1.-exp(-m*mix(.028,.116,1.-haze*.64)));
  c+=sunlight*(haze*mie+smoothstep(.999978,.999997,mu)*sunPower*5.);
  vec2 q=d.xz/(h+.039)*vec2(.033,.026)+vec2(cloudTime*.00078,.51);
  float cl=clouds(q);
  float mask=smoothstep(.491,.624,cl)*smoothstep(.003,.097,h);
  float edge=cl-clouds(q+solar.xz*.005);
  vec3 lit=mix(shore,vec3(.91,.94,.97),min(1.,sunPower*.23));
  vec3 cloud=mix(base*.77,lit,clamp(.37+edge*3.2+mu*.12,0.,1.));
  c=mix(c,cloud,mask*.78);
  // Thin banks of marine stratus below the main cloud deck. Angular scale
  // matters here: two degrees is the entire frame on the island camera.
  vec2 marine=vec2(d.x+d.z*.47+cloudTime*.00062,d.y*6.9);
  vec4 scud=texture2D(field,marine*.94+vec2(.66,.2));
  float strand=smoothstep(.394,.693,scud.b*.76+scud.g*.24);
  float fade=smoothstep(.002,.013,h)*(1.-smoothstep(.026,.087,h));
  vec3 layer=mix(shore*.86,zenith*.68,.68);
  c=mix(c,layer,strand*fade*.68);
  float twilight=(1.-night)*(1.-smoothstep(.09,.36,solar.y));
  c=mix(c,zenith*.72,twilight*.68*smoothstep(.008,.078,h));
  c=mix(c,shore*1.15,(1.-smoothstep(.0,.021,h))*.43*(1.-night));
  // A cold upper sky and a thin, warmer marine inversion.
  c+=vec3(.17,.045,.006)*twilight*exp(-abs(h-.009)*66.);
  float veil=texture2D(field,d.xz*.26+vec2(0.,h*2.4)+cloudTime*.00044).b;
  c*=.92+veil*.15;
  if(capture>.5){
    // Broad banks of floodlights, deck bounce and the service tower.
    float a=atan(d.x,d.z);
    vec3 floorLight=mix(vec3(.37,.31,.27),vec3(.029,.028,.032),night);
    c=mix(c,floorLight*(.56+.37*cl),smoothstep(.0,.29,-d.y));
    float rib=step(.62,fract(d.y*6.));
    if(d.x<0. && abs(d.z)<.32 && d.y>-.68 && d.y<.9)
      c=mix(c,vec3(.043)+workLight*vec3(.13,.15,.17)*rib,.87);
    float white=pow(abs(sin(a*2.+.32)),25.)+.41*pow(abs(cos(a*3.-.47)),68.);
    float amber=pow(abs(cos(a*1.5+.83)),24.);
    c+=workLight*(vec3(.022,.035,.054)+vec3(1.58,1.85,2.33)*white*exp(-abs(d.y+.11)*2.6)
       +vec3(2.22,.89,.21)*amber*exp(-abs(d.y+.3)*3.));
    c+=vec3(.66,.78,1.)*(1.-night)*(.082+.31*white)*exp(-abs(d.y)*1.8);
    if(capture>1.5){
      float earth=smoothstep(-.08,.36,-d.y);
      vec3 cloudSea=mix(vec3(.08,.21,.43),vec3(.82,.87,.95),smoothstep(.31,.68,cl));
      c=mix(vec3(.011,.022,.05),cloudSea,earth);
      c+=vec3(.41,.65,1.)*exp(-abs(d.y+.12)*6.);
      c+=vec3(5.,3.8,2.9)*pow(max(0.,mu),27.);
    }
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Wo(j,z){const M=Bo(),{renderer:l}=j,d={};for(const n of["solar","shore","zenith","sunlight","airTint","clockTime","cloudTime","sunPower","workLight","haze","night","capture","field"])d[n]={value:0};d.field.value=M;const f=new re(new so(1,32,16),new ne({side:Mo,depthWrite:!1,uniforms:d,vertexShader:`varying vec3 ray;
    void main(){ray=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;}`,fragmentShader:Vo}));f.name="Gulf sky",f.frustumCulled=!1,f.renderOrder=50,z.add(f);const g=new zo,m=new So(13097197,9012346);g.castShadow=j.profile.shadows,g.shadow.mapSize.setScalar(Math.min(2048,j.profile.shadowMap)),Object.assign(g.shadow.camera,{left:-130,right:130,bottom:-130,top:130,near:10,far:610}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.19,g.shadow.bias=-23e-5,g.shadow.autoUpdate=!1,g.target.position.set(-38,53,0),z.add(m,g,g.target);const r=[];function t(n,u,o,i,e,s){const x=new ko(14675455,0,175,s,.83,2);x.position.set(n,u,o),x.target.position.set(0,i,0),z.add(x,x.target),r.push({light:x,power:e})}t(29,23,-35,103,12600,.39),j.quality!=="low"&&t(-18.86,59,-7.26,42,1350,.56);let b=-2;const c=Oo(j),v=new io;v.add(f.clone());let _,C,S,k;function h(n){n!==C&&(C&&C.environment===_&&(C.environment=S),C=n,C&&(S=C.environment,C.environment=_))}const w=Object.fromEntries(Object.entries(He).map(([n,[u,o,i,e,s,x,p,D,q]])=>[n,{solar:L(...u).normalize(),shore:new ze(i),zenith:new ze(o),sunlight:new ze(e),airTint:new ze(D),sunPower:s,workLight:p,haze:q,night:n==="night"?1:n==="blue"?.55:0,ambient:x}]));for(const n of["solar","shore","zenith","sunlight","airTint"])d[n].value=w.night[n].clone();function P(n,u=n,o=0){for(const i of["solar","shore","zenith","sunlight","airTint"])d[i].value.copy(n[i]).lerp(u[i],o);d.solar.value.normalize();for(const i of["sunPower","workLight","haze","night"])d[i].value=oe.lerp(n[i],u[i],o);m.intensity=oe.lerp(n.ambient,u.ambient,o)}function T(n){c.has(n)||P(w[n]||w.dawn),d.capture.value=n==="space"?2:1;try{return c.take(n,v)}finally{d.capture.value=0}}function A(n){const u=oe.clamp(n,0,1),o=T("space");return u<=0?o:c.dissolve(o,T("dawn"),u)}function a(n){if(k===n)return!1;k=n;let u=n,o=n,i=0;if(typeof n=="number"){const x=oe.clamp(n,0,1);u=x<.6?"night":"blue",o=x<.6?"blue":"dawn",i=x<.6?x/.6:(x-.6)/.4}else!Object.hasOwnProperty.call(He,n)&&n!=="space"&&(u=o="dawn");const e=_;_=i<=0?T(u):i>=1?T(o):c.dissolve(T(u),T(o),i),P(w[u]||w.dawn,w[o]||w.dawn,i);for(const{light:x,power:p}of r)x.intensity=p*d.workLight.value**2;const s=d.solar.value;return(typeof n!="number"||i===1||s.y>0&&Math.abs(s.y-b)>.008)&&(g.shadow.needsUpdate=!0,b=s.y),g.position.copy(g.target.position).addScaledVector(s,310),g.color.copy(d.sunlight.value),g.intensity=d.sunPower.value,C&&C.environment===e&&(C.environment=_),!0}function y(n,u=n){d.clockTime.value=n,d.cloudTime.value=u;let o=z;for(;o.parent;)o=o.parent;o.isScene&&h(o)}return{u:d,sun:g,update:y,aloft:A,setTimeOfDay:a,attach:h,probes:c,get environment(){return _},dispose(){h(null),c.dispose(),M.dispose(),g.shadow.dispose()}}}function Xo(j){const z=`varying vec3 vSite;
`,M=`
    vec4 site=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      site=instanceMatrix*site;
    #endif
    vSite=(modelMatrix*site).xyz;`;function l(d,f,g){const m=new Do({roughness:d,metalness:f,fog:!1});return m.customProgramCacheKey=()=>g,m.onBeforeCompile=r=>{Object.assign(r.uniforms,j),r.vertexShader=z+r.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+M),r.fragmentShader=z+Ce+r.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec3 p=vSite;
          vec2 st=vec2(p.x*.87+p.z*.63,p.y);
          vec4 grit=texture2D(field,st*vec2(.047,.008));
          float marks=grit.g*.44+grit.b*.32+grit.r*.24;
          diffuseColor.rgb*=.71+marks*.57;
          roughnessFactor=clamp(roughnessFactor+(marks-.5)*.34,.09,.98);
          ${g==="frost"?`
            float level=19.+6.*sin(floor((p.x+184.)/16.)*4.1);
            float frostGrain=texture2D(field,st*vec2(.024,.032)).b;
            float rime=smoothstep(.24,.79,.68*frostGrain+.32*grit.b+.17*(grit.g-.5)+clamp((level-p.y)*.038,-.19,.21));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.855,.89),rime);
            roughnessFactor=mix(roughnessFactor,.78,rime);
            `:g==="steel"?`
            float oxide=smoothstep(.68,.83,marks)*smoothstep(.55,.84,grit.b);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.085,.038),oxide*.54);
            float pad=(1.-smoothstep(11.,15.,length(p.xz)))*(1.-smoothstep(13.,19.,p.y));
            vec4 grit2=texture2D(field,st*vec2(.173,.061));
            diffuseColor.rgb*=1.+pad*(grit2.b*.71+grit2.g*.28+grit2.r*.31-.79);
            diffuseColor.rgb+=pad*vec3(.054,.021,.009)*smoothstep(.52,.79,grit2.b);
            roughnessFactor+=pad*.14;
            float drips=texture2D(field,st*vec2(.091,.0023)).b;
            float bolts=smoothstep(.83,.98,grit2.g)*smoothstep(.69,.83,grit.r);
            float runs=smoothstep(.6,.94,drips)*smoothstep(.22,.76,marks);
            diffuseColor.rgb*=1.-runs*vec3(.19,.26,.31)-bolts*.31;
            diffuseColor.rgb+=vec3(.024,.017,.009)*smoothstep(.77,.94,grit2.r);
            roughnessFactor=clamp(roughnessFactor+.18*runs+.16*(grit2.r-.48),.17,.92);`:""}
        `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(g==="frost"?"metalnessFactor*=1.-.96*rime;":"")).replace("#include <opaque_fragment>",`
          float indoor=1.-step(-4700.,p.x);
          vec3 lum=vec3(.78,.88,1.);
          float facing=.22+.78*max(0.,dot(normal,normalize(mat3(viewMatrix)*vec3(.48,.74,-.47))));
          if(indoor<.5){
            outgoingLight*=1.-night*.57;
            vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
            float azimuth=max(0.,dot(worldNormal,normalize(vec3(-.95,.1,-.61))));
            float falloff=exp(-abs(p.y-38.)*.064)+.82*exp(-abs(p.y-112.)*.056);
            float cone=(.3+.7*azimuth)*falloff;
            float tower=1.-smoothstep(12.,34.,length(p.xz+vec2(13.,0.)));
            vec3 local=lum*(.12+cone*1.76)*tower+vec3(1.,.42,.113)*(.33+.3*sin(p.x*.26+p.z*.15))*exp(-max(p.y,0.)*.058);
            local+=lum*.22*exp(-max(p.y,0.)*.044);
            outgoingLight+=workLight*diffuseColor.rgb*local*(.1+.9*facing);
            if(tower>.1){
              float beam=pow(max(0.,dot(worldNormal,normalize(vec3(.32,.07,-1.)))),18.);
              outgoingLight+=workLight*lum*tower*beam*(.023+.47*falloff);
            }
          } else {
            float high=clamp(p.y/55.,0.,1.);
            vec3 bounce=mix(vec3(.91,.89,.84),vec3(.89,.94,1.),high);
            outgoingLight=outgoingLight*.13+diffuseColor.rgb*(.41+.64*facing)*bounce*(.66+high*.5);
            float distanceFog=smoothstep(12.,109.,distance(cameraPosition,p));
            outgoingLight=mix(outgoingLight,vec3(.55,.58,.62),.14*distanceFog);
            float exposed=max(smoothstep(-13.,-11.3,p.z),smoothstep(36.,49.,abs(p.x+4800.)));
            float pier=abs(p.x+4800.);
            vec3 spill=vec3(.12,.12,.12)*exp(-pier*.057);
            float lamp=mod(13.-p.y,24.);
            float cone=(1.-smoothstep(3.,14.,lamp))*exp(-abs(pier-33.8)*1.7/(1.+lamp*.2));
            spill+=vec3(.88,.64,.34)*cone;
            spill+=vec3(.24,.18,.11)*exp(-abs(p.y-4.)*.27)*smoothstep(56.,59.,pier);
            outgoingLight=mix(outgoingLight,diffuseColor.rgb*(vec3(.054,.071,.11)+spill),exposed*night);
          }
          outgoingLight*=.71+.29*smoothstep(.1,2.5,p.y);
          outgoingLight=air(outgoingLight,p);
          // Keep the far island in the same marine layer as the Gulf plane.
          if(p.z < -8000.) {
            vec3 rim=mix(zenith,shore,1.-exp(-mix(.028,.116,1.-haze*.64)/.061));
            rim=mix(rim,shore*1.15,.43*(1.-night));
            outgoingLight=mix(outgoingLight,rim,smoothstep(4100.,10500.,distance(cameraPosition,p))*.9);
          }
          #include <opaque_fragment>
        `)},m}return{steel:l(.57,.46,"steel"),frost:l(.31,.64,"frost"),bare:l(.265,.89,"bare"),lamp:new co({color:new ze(3.1,3.52,4.2)})}}const I=6448746,N=10067355,G=3159097,ue=2302760,Te=8736821,Me=14260808,ae=12040627,Ge=8946554,po=20,xe=-25,Uo=-17.35,$e=15.5,$=[-1,1];function Qo(j,z){const M=J(j,"OLIT",xe),l=z.batch(M),d=z.batch(M,580);l.box(Ge,0,6.3,0,15.4,12.6,15.4);for(const h of $){l.box(G,0,4,h*7.72,8,7,.16);for(let w=0;w<13;w++)d.box(I,0,.85+.51*w,h*7.83,7.85,.08,.12);for(let w=-3;w<=3;w++)d.box(7565161,w*2.18,10.25,h*7.71,.05,4.6,.06);d.box(N,0,7.65,h*8,8.9,.23,.88);for(const w of[-5.7,5.7])d.box(G,w,.54,h*7.78,.59,1.08,.57),d.box(Me,w,1.02,h*7.78,.62,.18,.59);for(const w of $){const P=h*6.45,T=w*6.45;l.box(I,P,76,T,1.25,128,1.25),l.box(N,P+h*.63,76,T,.12,128,1.42),l.box(I,P,13.2,T,1.9,2.1,1.9);for(let A=0;A<=8;A++)l.box(G,P,13+$e*A,T,1.53,.74,1.53)}l.box(G,7.3,76,h*5.94,.7,130,.88),l.box(N,7.72,76,h*5.94,.14,130,.33),l.pipe(N,.14,[8.08,9,h*6.28],[8.08,141,h*6.28]),l.pipe(G,.11,[7.97,9,h*5.54],[7.97,141,h*5.54])}l.box(G,-3.7,75,-2.4,3.2,125,4.55);for(let h=0;h<11;h++){const w=-4.7+h*.89,P=h%3===0?.38:.21;l.pipe(h%4===0?G:ae,P,[-9,3+h*.44,w],[-5.8,3+h*.44,w],[-5.8,135,w]);for(let T=0;T<16;T++)d.box(G,-5.8,14+T*7.75,w,.92,.21,.91)}for(let h=0;h<8;h++){const w=13+$e*h;for(let P=0;P<4;P++){const T=(A,a,y=6.46)=>[L(A,w+a,y),L(-y,w+a,A),L(-A,w+a,-y),L(y,w+a,-A)][P];l.rod(I,T(-6.45,0),T(6.45,0),.38),l.rod(N,T(-6.45,7.75),T(6.45,7.75),.21);for(const A of $)l.rod(I,T(A*6.45,.1),T(0,7.75),.36),l.rod(I,T(0,7.75),T(A*6.45,15.4),.36),d.rod(G,T(A*6.45,7.75),T(A*3.22,11.6),.105),d.rod(N,T(A*6.45,7.75),T(A*3.22,3.9),.105);for(const A of[0,7.75]){const a=T(0,A,5.32);l.box(h%3?I:G,a.x,a.y,a.z,12,.31,2.24,P*Math.PI/2),d.rail(T(-5.85,A+.18,6.67),T(5.85,A+.18,6.67),1,N)}}for(let P=0;P<4;P++){const T=w+P*3.875,A=P%2?1:-1;l.rod(G,L(-3,T,A*3),L(-3,T+3.875,-A*3),.61,"box"),d.rod(N,L(-2.5,T+1,A*3),L(-2.5,T+4.875,-A*3),.065)}for(const P of $){const T=w+(h%3===0?7.35:-.55);l.box(I,0,w+7.75,P*6.47,1.34,1.48,.81),l.box(I,6.47*P,w+7.75,0,.81,1.48,1.34),d.box(N,4.61,T+.42,P*7.39,4.08,.16,1.78),d.rail(L(2.6,T+.51,P*8.21),L(6.62,T+.51,P*8.21),1.1,I);for(const A of[2.72,6.54])d.rod(I,L(A,T-1.32,P*6.12),L(A,T+.34,P*8.1),.09);l.box(ue,6.12,T,P*6.99,1.28,.65,.48),h!==1&&h!==5&&z.lamp(xe+6.14,T,P*7.26,h%3===0?3.5:1.56,1),P===1&&h%2===0&&z.lamp(xe-4,w+2,P*4,1.46,0),P<0&&h!==3&&z.lamp(xe-7.3,w-.5,P*5.5,1.3,0)}}l.box(G,0,137.1,0,14.45,1,14.45);for(const h of $)l.box(I,2.5,139.2,h*5.6,11,2.9,2.7),l.drum(ue,7.48,139.55,h*5.84,1.37,1.96,void 0,[Math.PI/2,0,0]),d.rail(L(-7,137.6,h*7),L(7,137.6,h*7)),z.lamp(xe+7,141,h*6,1.94,2);l.box(I,-3,139.5,0,6.8,4.5,9),l.box(N,-3,141.9,0,7,.32,9.4),l.pipe(N,.16,[-5,142,3],[-5,146,3]),z.lamp(xe-5,146,3,2.35,2),l.box(Me,-5,143,-3,1,3.5,1),l.box(Me,-.2,144.2,-3,14,.54,.53),l.rod(G,L(-5,145.6,-3),L(6.4,144.4,-3),.07),l.rod(G,L(6.6,144,-3),L(6.6,141.7,-3),.046),l.finish(),d.finish();const f=J(M,"Carriage",Uo-xe),g=z.batch(f);for(const h of $){g.box(G,1.12,-3,h*6.05,2.14,12,1.82),g.box(I,2.15,-3,h*6.05,.31,11.4,2.15);for(const w of[-8,-6.6,.8,2])g.drum(N,.45,w,h*6.05,.6,2.2,void 0,[Math.PI/2,0,0]),g.drum(ue,.45,w,h*6.05,.35,2.44,void 0,[Math.PI/2,0,0]);g.rod(I,L(.98,-8,h*5.7),L(3.3,-1,h*5.7),.65)}for(const h of[-6.7,.25])g.box(I,1.6,h,0,2.54,1.24,12.4),g.box(G,1.6,h+.66,0,3.12,.24,12.9);for(const h of $){for(let w=0;w<3;w++)g.rod(N,L(.94,-6.16,h*(1.6+w*.53)),L(.94,.32,h*(1.6+w*.53)),.19);g.rod(G,L(2,-6.43,0),L(2,.14,h*5.56),.4),g.box(Me,2.4,-5.66,h*6.09,.22,.52,1.99)}g.finish();const m=J(f,"Slew",2.55),r=$.map(h=>{const w=J(m,h===1?"South arm":"North arm",0,0,h*4.85),P=z.batch(w),T=z.batch(w,490);P.drum(G,0,-1,0,1.29,5.8),P.drum(N,0,1.98,0,1.06,.26);const A=(a,y,n)=>L(a*4.15,n?-4.78+a*.47:-.5,h*(y?3.62-a*.41:0));for(let a=0;a<=7;a++)for(let y=0;y<2;y++)P.rod(I,A(a,y,0),A(a,y,1),.23),P.rod(I,A(a,0,y),A(a,1,y),.19),a!==7&&(P.rod(N,A(a,y,a%2),A(a+1,y,1-a%2),.21),P.rod(G,A(a,a%2,y),A(a+1,1-a%2,y),.14));for(let a=0;a<2;a++)for(let y=0;y<2;y++)P.rod(I,A(0,a,y),A(7,a,y),a?.32:.25);P.box(G,15,-.31,h*.21,28.5,.42,.89),P.box(ae,15,-.049,0,28.6,.098,.51);for(const a of[6,11,19,25])P.box(I,a,.1,h*.98,2.6,.7,1.18),P.box(Me,a,.47,h*.98,1.2,.12,.82),T.rod(N,L(a-.9,.18,h*.92),L(a+1,.18,h*.92),.17);P.box(G,28.9,-.61,h*.35,.48,1.33,1.72),P.box(Me,29.16,-.67,h*.35,.13,.72,1.68),T.pipe(N,.092,[2,-1.38,h*3.52],[22,-1.38,h*1.67],[28,-.85,h*.9]);for(let a=0;a<7;a++){const y=1.1+a*4.1;T.box(I,y,-.34,h*.51,.22,.49,1.54),T.box(ue,y,.09,h*.61,.47,.18,.49)}for(const a of[0,.47])T.pipe(ae,.1,[1.5,-2.88,h*(1.38+a)],[8.3,-2.14,h*(1.38+a)],[19,-1.7,h*(.89+a)]);return P.finish(),T.finish(),w}),t=J(M,"Ship QD hinge",6.75,po+75.3,7.9),b=z.batch(t),c=L(12.6,0,-7.9);b.drum(I,0,-1,0,1.58,7.55);for(const h of $){const w=(P,T)=>c.clone().multiplyScalar(P/5).add(L(h*.65,T,h*1.1));for(const P of[-2,.6])b.rod(I,w(0,P),w(5,P),.35);for(let P=0;P<5;P++)b.rod(N,w(P,P%2?-2:.6),w(P+1,P%2?.6:-2),.24);b.rod(ae,w(0,-.4),w(5,-.4),.34)}b.box(G,12.1,-.7,.58-7.9,2.35,3.3,3.96);for(const h of[-1,0,1]){const w=h*.6;b.pipe(ae,.14,[.4,-2.3,w],[3,-2.75,-1.84+w],[9,-2.75,-5.46+w],[12,-1.74,-7.4+w]),b.box(N,12.1,-.72,-7.24+w,2.42,3.35,.11)}b.finish();const v=J(t,"QD plate",12.65,0,-7.9),_=z.batch(v);_.box(N,0,0,0,1.45,2,2.48);for(const h of $)_.drum(G,.68,0,h*.56,.44,.18,void 0,[0,0,Math.PI/2]);_.finish();const C={height:57,open:.55,swing:0};function S({height:h=C.height,open:w=C.open,swing:P=C.swing}={}){C.height=f.position.y=ye(h,22,134),C.open=ye(w,0,1),C.swing=m.rotation.y=ye(P,-1.32,1.32),r.forEach((T,A)=>T.rotation.y=-$[A]*C.open*.82)}function k(h={}){const w=ye(typeof h=="number"?h:h.open??h.swing??(h.connected===!1?1:0),0,1);v.position.x=12.65-1.4*ye(w*5,0,1),t.rotation.y=-1.57*oe.smoothstep(w,.19,1)}return S(),k(),{tower:M,setChopsticks:S,setQDArm:k,arms:r,carriage:f,qdArm:t}}function Ho(j,z){const M=J(j,"OLM / Pad 1"),l=z.batch(M),d=z.batch(M,375),f=(m,r,t)=>L(Math.sin(m)*r,t,Math.cos(m)*r);function g(m,r,t,b,c,v=48,_=l){for(let C=0;C<v;C++){const S=le*C/v,k=f(S,m,r);_.box(c,k.x,r,k.z,2*m*Math.tan(Math.PI/v)*1.006,b,t,S)}}l.drum(ue,0,.19,0,13.2,.38),l.drum(I,0,.46,0,8,.3);for(let m=-12;m<=12;m++){const r=Math.sqrt(160-m*m);l.box(Math.abs(m)<6?3881271:5524807,m,.64,0,.96,.22,2*r);for(let t=-r+.4;t<r;t+=.76)d.box(ue,m,.76,t,.15,.03,.21)}for(let m=0;m<6;m++){const r=le*(m+.5)/6,t=f(r,10,1.18);l.box(Ge,t.x,1.18,t.z,5.8,2.36,6.1,r),l.rod(6182480,t,f(r,7.8,15.9),2.18,"drum"),l.rod(G,f(r,9.7,3.15),f(r,7.78,16.1),2.27,"drum"),l.rod(I,f(r,9.9,2.37),f(r,9.69,3.18),2.42,"drum");for(let c=0;c<6;c++){const v=3.52+c*1.87,_=9.7-(v-3.15)*.148;d.rod(c%2?4340790:3421495,f(r,_,v),f(r,_-.032,v+.19),2.315,"drum");for(const C of $){const S=r+C*.095;d.rod(I,f(S,_+2.28,v),f(S,_+2.25,v+.18),.284,"drum")}}const b=f(r,9.81,2.44);for(let c=0;c<16;c++){const v=f(c*le/16,2.61,0).add(b);d.box(G,v.x,2.43,v.z,.39,.13,.38,r),d.drum(Te,v.x,2.58,v.z,.118,.25)}for(let c=0;c<4;c++){const v=4.3+c*1.94;d.rod(c%2?N:I,f(r-.21,9.67,v),f(r-.28,9.2,v+.9),.135),d.rod(G,f(r-.28,9.2,v+.9),f(r-.21,9.67,v+1.94),.135)}for(const c of $){l.rod(ae,f(r+c*.095,12,1.95),f(r+c*.112,10,15.22),.19);const v=r+c*.112;for(const C of[3.4,6.5,9.6,12.7]){const S=12-.152*(C-1.95);d.rod(7760993,f(v,S,C),f(v,S-.08,C+.54),.276,"drum"),d.rod(G,f(v,S-.03,C+.21),f(v,S-.055,C+.36),.31,"drum")}d.rod(5327169,f(r+c*.155,11.84,3),f(r+c*.155,10,14),.075);for(let C=0;C<11;C++){const S=3.26+C*.94,k=9.69-(S-3.15)*.148,h=f(r+c*.172,k+1.56,S);d.box(8351841,h.x,S,h.z,.129,.106,.21,r)}const _=f(r+c*.28,10.2,.91);l.box(I,_.x,.93,_.z,1.88,.45,4,r+c*.28),d.rod(N,f(r+c*.28,12,1.35),f(r+c*.28,8.3,1.35),.23)}z.lamp(t.x,13.35,t.z,1.68,m%2)}g(7.15,16.91,4.34,4.7,4933959),g(7.2,14.3,5.09,.67,ue),g(7.2,19.47,4.18,.49,7433833);for(let m=0;m<24;m++){const r=le*m/24,t=(b,c,v,_,C,S,k=l)=>{const h=f(r,b,c);k.box(S,h.x,c,h.z,v,_,C,r)};t(5.95,19.88,1.06,.45,1.54,G),t(5.61,20.31,.83,.74,.72,I),t(6.41,20.18,.64,.47,1.74,N),t(9.56,16.88,1.76,3.64,.7,m%5===0?Te:I),t(9.97,17,.92,1.25,.18,G,d),t(10.13,14.87,.17,1.73,.18,ae,d),t(6.75,13.56,.42,1.06,4.4,I),t(10.98,14.78,.077,1.07,.082,N,d),t(7.31,12.99,.86,.14,4.84,4472377,d),t(5.12,15.96,.96,2.74,.39,4471349,d),d.rod(I,f(r,8,13.49),f(r,10.81,14.12),.139),d.rod(Te,f(r,5.2,13.8),f(r,9.5,13.1),.112),d.rod(N,f(r,10.1,15.14),f(r,10.1,18.84),.085)}for(let m=0;m<20;m++){const r=m*le/20,t=f(r,5.46,21.27),b=f(r,4.96,22.32);l.box(G,t.x,t.y,t.z,.36,2.16,.45,r),l.box(I,b.x,b.y,b.z,.31,.192,1.08,r)}g(10,18.91,.33,.29,ue),g(10.05,15.67,.22,.21,N),g(10.5,14.17,1.31,.16,I),g(8.66,13.14,.23,.23,Te,48,d),g(9.39,13.61,.29,.33,7761252,48,d);for(const m of[14.74,15.26])g(11,m,.085,.085,ae,48,d);for(const m of $)l.pipe(I,.43,[-29,2,m*10],[-12,2,m*10],[-9,2,m*7],[-6,14,m*7]);return l.box(I,-10.7,17,0,3.8,6.1,5.38),l.finish(),d.finish(),M}function $o(j,z){const M=J(j,"Tank farm",-133,0,16),l=z.batch(M),d=z.batch(M,700),f=[],g=de(456),m=(r,t,b)=>{f.push(L(r-133+.68,t,b+16)),l.pipe(N,.21,[r,t-5,b],[r,t,b],[r+.68,t,b]),l.box(G,r,t-1.25,b,.67,.45,.61)};l.box(Ge,0,.5,0,111,1,91);for(let r=0;r<6;r++){const t=-43+r*16,b=17+r%2*2,c=r<2?24:30;l.drum(G,t,2,b,6.68,2.3),l.drum(13883350,t,c/2+3,b,6.22,c,"frost"),l.part("cap",13553612,t,c+3,b,6.21,1.51,6.21,0,"frost"),l.drum(I,t,c+4.63,b,1.56,.31);for(let v=0;v<=4;v++)l.drum(v%2===0?N:ae,t,3.05+v*c/4,b,6.29,.17);for(let v=0;v<22;v++){const _=v*le/22;d.rod(N,L(t+5.8*Math.sin(_),c+3,b+5.8*Math.cos(_)),L(t+5.8*Math.sin(_),c+4.84,b+5.8*Math.cos(_)),.068),d.rod(N,L(t+5.8*Math.sin(_),c+4.84,b+5.8*Math.cos(_)),L(t+5.8*Math.sin(_+le/22),c+4.84,b+5.8*Math.cos(_+le/22)),.061)}for(let v=0;v<4;v++){const _=t+v*.59-1;l.pipe(v===0?I:ae,.13,[_,1,4],[_,c+3.48,10+r%2*2],[_,c+4.7,b])}for(const v of $){d.pipe(N,.12,[t+v*1.35,1,b+6.46],[t+v*1.35,c+3.55,b+6.46],[t+v*1.35,c+4.7,b+2]);for(let _=2;_<c+3;_+=3)d.box(I,t,_,b+6.36,3.23,.16,.59)}m(t+.3,c+6,b),z.lamp(t-133,c+4.8,b+10,1.48,1),z.lamp(t-133,6,21,2.29,0)}for(let r=0;r<12;r++){const t=-46+r*8,b=-24;l.drum(13553866,t,5,b,3.19,24,"frost",[Math.PI/2,0,0]);for(const c of $)l.part("cap",ae,t,5,b+c*12,3.19,3.19,1.65,0,"frost"),l.box(I,t,2,b+c*7,5,2.25,1.22),l.drum(N,t,5,b+c*7,3.24,.26,void 0,[Math.PI/2,0,0]);for(let c=0;c<3;c++){const v=t+c*.69;l.pipe(c===1?N:I,.193,[v,5,-11],[v,5,-7+c],[v,1,-7+c]),l.box(c===2?Te:G,v,3.3,-7+c,.61,.54,.56)}r%3===0&&m(t,11,-9),z.lamp(t-133,9.2,-22,1.5,r%2)}for(let r=0;r<14;r++){const t=r*.65-3,b=r%3*.94+2.45;l.pipe(r%4===0?G:ae,.24,[-54,b,t],[81,b,t],[85,b,t-5],[101,b,t-5]);for(let c=-50;c<=96;c+=7)d.box(I,c,b,t,.26,.63,.65)}for(let r=-54;r<100;r+=7){for(const t of[-3.68,5.91])l.box(I,r,2.5,t,.31,5,.4);l.box(N,r,4.99,1,.41,.36,10.17),l.box(G,r,1.72,1,.35,.36,10.17)}for(let r=0;r<45;r++){const t=-54+g()*109;l.box(r%4?N:G,t,2.85,29+g()*13,1+g()*4,1+g()*6,2+g()*5)}return l.finish(),d.finish(),{tankFarm:M,ventPoints:f}}function Ko(j,z){const M=document.createElement("canvas");M.width=M.height=z.low?512:1024;const l=M.getContext("2d"),d=M.width/512;l.scale(d,d),l.translate(320,192),l.fillStyle="#fff",l.fillRect(-320,-192,512,512);function f(S,k,h,w,P=.58){l.save(),l.translate(S,k),l.scale(h,w);const T=l.createRadialGradient(0,0,0,0,0,1);T.addColorStop(0,"rgba(0,0,0,"+P+")"),T.addColorStop(.47,"rgba(0,0,0,"+P*.75+")"),T.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=T,l.fillRect(-1,-1,2,2),l.restore()}f(0,0,24,24,.83),f(-25,0,20,20,.82);for(let S=-1;S<=8;S++)f(49-42*S,S%2?67:-56,14,8),f(49-42*S,-77,3,3);const g=J(j,"Pipe sleepers • yard equipment"),m=z.batch(g),r=z.batch(g,620),t=de(17421),b=9537919,c=10395545,v=3750713,_=11425839;for(const[S,k,h,w]of[[-52,40,27,14],[43,26,18,14],[-78,-34,13,21],[-213,12,20,55],[-116,73,63,9],[18,-53,24,8]]){m.box(b,S,.24,k,h,.48,w),f(S,k,h*.85,w*.89);const P=Math.ceil(h*w/23);for(let T=0;T<P;T++){const A=S+(t()-.5)*(h-3),a=k+(t()-.5)*(w-3),y=1.44+t()*3;if(T%5===1)m.drum(c,A,1.13+y*.5,a,1.05,y),m.drum(v,A,.8,a,1.12,.68),m.drum(v,A,y+1.18,a,.41,.38);else{const n=[6777189,13551287,8619394,10123354][T%4];m.box(n,A,.52+y*.38,a,2.02,y*.76,2.86),r.box(v,A,.55+y*.64,a+1.47,1.32,.42,.082),r.box(c,A,.57+y*.76,a,2.23,.14,3.01)}}for(const T of[-1,1]){for(let A=0;A<4;A++)m.box(A!==0?c:v,S,1.1+A*.47,k+T*w*.5,h+.7,.29,.31);for(let A=0;A<h;A+=5)m.box(v,S-h/2+A,1.58,k+T*w*.5,.31,3.16,.35)}z.lamp(S,4.2,k+w*.47,1.4+t(),S<0?1:0)}for(const[S,k,h,w]of[[-22,31,77,1.58],[-76,33,52,1.68],[-138,-43,103,1.26],[-98,58,100,1.26]]){for(let P=0;P<5;P++){const T=w+.46*(P%2),A=k+P*.64;m.pipe(P===1?v:c,.245,[S-h/2,T,A],[S-1,T,A],[S+1,T+1.35,A],[S+5,T+1.35,A],[S+7,T,A],[S+h/2,T,A])}for(let P=0;P<h;P+=4.75)m.box(b,S-h/2+P,w*.38,k+1.28,.48,w*.76,3.61),f(S-h/2+P,k+1.3,6,4,.35)}for(let S=0;S<6;S++){const k=-45+S*3.2;m.pipe(S%2?v:c,.34,[k,1,29],[k,5,19],[k,5,8],[-28,5,6])}for(const S of[-58,29,-216]){const k=S===29?-35:52;m.drum(b,S,1.5,k,1.02,3),m.rod(5462101,L(S,0,k),L(S,23,k),.27),m.box(v,S,23,k,3.1,1.37,1.12);for(const h of[-1.1,0,1.1])r.box(c,S+h,23,k-.65,.87,.94,.22),z.lamp(S+h,22.84,k-.84,1.94,1);f(S,k,4,4)}for(let S=0;S<15;S++){const k=-207+S*14+3,h=-62;f(k,h,3.32,1.56,.91),f(k,h,5.4,3,.33)}for(let S=0;S<3;S++){const k=-2+17*S;for(let h=0;h<5;h++)r.box(S%2?c:_,k+h*2.78,.69,51,.13,1.38,.18);m.box(b,k+6,.41,51,12.9,.82,.9),f(k+6,51,12,2.32)}for(let S=0;S<(z.low?105:314);S++){const k=t()*988-530,h=(S%2?1:-1)*(138+t()*47),w=.29+t()*.94;m.part("scrub",S%3?6316352:5986108,k,-.15,h,1.7+t()*6,w,1+t()*3);for(let P=0;P<5;P++)r.box(7498049,k+t()*4,w*.38,h+t()*2,.16,w*1.36,.19,[.11,0,.29])}m.finish(),r.finish();const C=new Ee(M);return C.flipY=!1,C}const Yo=Ce+`
uniform sampler2D mirror;
uniform sampler2D contactMask;
uniform mat4 projectMirror;
uniform float mirrored, roadLight, cabX;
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
  // SH 4: worn edge line, paired tire tracks, patch repairs and mica grain.
  if(tarmac>.01){
    vec2 local=vec2(p.x,p.y+117.);
    float grainRoad=texture2D(field,p*.19).r-.5;
    float scuff=smoothstep(.4,.8,mid.b+grainRoad*.2);
    float tire=1.-smoothstep(.12,.46,abs(abs(track-2.14)-.81));
    float asphaltPatch=yard(local-vec2(8.,-2.12),vec2(2.8,1.35),.12);
    land*=1.+tarmac*(.46*grainRoad-.22*tire-.18*asphaltPatch+.12*scuff);
    land+=vec3(.41,.45,.52)*stroke(track-4.48,.074)*tarmac*(.76+grainRoad)*(.86-.48*scuff);
    float studs=stroke(mod(p.x+2.,7.)-3.5,.051)*stroke(track-.41,.043);
    land+=vec3(.96,.65,.25)*studs*tarmac;
  }
  float ripple=texture2D(field,p*vec2(.008,.079)+clockTime*vec2(.001,-.003)).g-.5;
  ripple+=.83*(texture2D(field,p*vec2(.001,.008)+clockTime*.00056).g-.5);
  ripple+=.54*(texture2D(field,p*vec2(.027,.35)-clockTime*.008).r-.5);
  vec2 wind=world.xz*vec2(.004,.003)+vec2(.008,-.011)*clockTime;
  vec3 chop=texture2D(field,wind).rgb;
  ripple+=basin*(chop.b+chop.g-1.)*.83;
  // A film of rain pools in depressions of the tarmac. Unlike the inlet,
  // its normal map is anchored to the road and has no wind-driven motion.
  float road=tarmac*(1.-smoothstep(21.,63.,dist));
  vec4 grit=texture2D(field,p*vec2(.061,.098));
  float groove=abs(abs(track-2.03)-.86);
  float film=smoothstep(.387,.606,grit.b*.52+small.g*.24+grit.g*.16+grit.a*.08-.086*exp(-groove*6.));
  float fleck=grit.r-.5+.6*(grit.a-.5);
  float fres=pow(clamp(1.-v.y,0.,1.),4.);
  vec3 reflection=mix(zenith,shore,.11+.62*fres);
  if(mirrored>.5){
    vec4 projected=projectMirror*vec4(world,1.);
    vec2 coord=.5+.5*projected.xy/projected.w;
    float drag=mix(.095,.014,film);
    coord.y+=mix(ripple*(.012+.046*water+.13*basin),drag*(fleck+.16*(grit.g-.5)),road);
    coord.x+=mix((grain-.5)*.004+basin*(chop.b-.5)*.033,drag*.19*(grit.a-.5),road);
    vec2 border=min(coord,1.-coord);
    vec3 img=texture2D(mirror,coord).rgb;
    if(road>.01){
      vec2 k=vec2(.0012,.14*drag);
      img=.4*img+.18*(texture2D(mirror,coord+k).rgb+texture2D(mirror,coord-k).rgb)
                 +.12*(texture2D(mirror,coord+2.38*k).rgb+texture2D(mirror,coord-2.38*k).rgb);
      img=min(img,vec3(2.3));
    }
    reflection=mix(reflection,img,smoothstep(.0,.03,min(border.x,border.y)));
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
  if(tarmac>.01){
    float glancing=pow(max(0.,1.-v.y),5.);
    vec2 d=p-vec2(cabX,-119.);
    vec2 tire=(abs(d)-vec2(1.405,.86))/vec2(.325,.166);
    float shade=yard(d,vec2(1.96,.79),.51);
    float tireShadow=exp(-dot(tire,tire)*.82);
    float shineRoad=(.09+.68*glancing)*(.26+.72*film);
    soilLight=mix(soilLight,vec3(.008,.013,.021)*(.68+.65*fleck)+soilLight*.39,road);
    soilLight=mix(soilLight,reflection,road*shineRoad);
    if(roadLight>.5){
      // Cutoff happens at the bumper; the rear spill is separate.
      float laneD=abs(abs(d.y)-.68);
      float reach=max(0.,-d.x-2.18);
      float beam=smoothstep(.06,2.31,reach)*exp(-.093*reach-laneD*laneD/(.066+reach*.19));
      float tail=smoothstep(2.14,2.66,d.x)*exp(-.95*max(0.,d.x-2.28)-laneD*laneD*3.);
      float rim=exp(-length(vec2(max(0.,abs(d.x)-1.51),abs(d.y)-.95))*3.);
      soilLight+=road*(vec3(.168,.197,.24)*beam+vec3(.14,.007,.002)*tail+vec3(.015,.012,.008)*rim)*(.4+film*.64+.5*fleck);
      soilLight*=(1.-road*.92*shade)*(1.-road*.995*tireShadow);
    }
    float pool=exp(-abs(mod(p.x+21.,42.)-21.)*.29);
    soilLight+=tarmac*vec3(.083,.054,.032)*glancing*workLight*(.13+pool)*(.47+grain);
  }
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
}`;function Zo(j,z,M,l){const{renderer:d}=j,f=Ko(z,M),g=j.profile.post?new Fe(512,256,{type:ke}):null,m=new lo,r=new ro,t={value:0},b=new re(new fe(48e3,48e3),new ne({uniforms:{...l,contactMask:{value:f},mirror:{value:(g==null?void 0:g.texture)||null},projectMirror:{value:r},mirrored:t},vertexShader:`varying vec3 world; void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Yo}));b.name="Boca Chica tidal flats",b.rotation.x=-Math.PI/2,z.add(b);const c=new re(new fe(460,260),new Co({opacity:.49,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));c.position.set(-52,.035,0),c.rotation.x=-Math.PI/2,c.receiveShadow=!0,c.visible=j.profile.shadows,z.add(c);const v=J(z,"SH 4"),_=M.batch(v),C=M.batch(v,690),S=M.batch(v,218),k=de(881);for(let n=0;n<4;n++){const u=n*17-16;C.drum(5328459,u,3.08,-130,.081,6.16),C.box(4210498,u,6.19,-130,1.15,.21,.29),C.box(n===2?13098735:16764831,u,6.08,-129.87,1.05,.09,.16,0,"lamp"),C.box(7498338,u,.23,-130,.46,.46,.46)}for(const n of[-22,6,35]){C.box(5525061,n,2.1,-146,21,4.2,8.5),C.box(7629923,n,4.32,-146,21.2,.28,9);for(let u=0;u<10;u++){const o=n-9+u*2;C.box(3422264,o,2,-141.65,1.96,3.96,.2),(u+3*n)%4!==0&&C.box(u%3?7430992:4876410,o,2.63,-141.52,1.81,.48,.12,0,"lamp")}}for(let n=-85;n<=105;n+=13)C.box(12039336,n,.46,-110.83,.105,.92,.072),C.box(3422268,n,.756,-110.83,.109,.18,.08),C.box(10044692,n,.77,-110.88,.082,.062,.018,0,"lamp");for(let n=-1;n<=8;n++){const u=49-42*n;if(_.rod(6974309,L(u,0,-77),L(u,13,-77),.186),_.box(5591893,u,13,-77,2,.71,.54),M.lamp(u,12.68,-77,2.5+k()*1.9,0),n<6)for(let i=0;i<6;i++){const e=u-3-k()*32;M.lamp(e,1.7+k()*3.2,-67-k()*9,.72+k()*1.34,i%3===0?1:0)}const o=n%2?67:-56;_.box(9539464,u,2.56,o,11.8,5.12,6.78),_.box(4737867,u,5.21,o,12.3,.42,7.13),_.box(3553080,u+1,2.21,o-3.43,4.71,4.37,.14);for(let i=0;i<8;i++){const e=u-13+k()*31,s=o+k()*12-6;_.box(i%3?10986912:5724246,e,1.25,s,1+k()*3,2.4,1.7+k()*3)}M.lamp(u+3,5.38,o-3.64,2,1)}for(let n=-4915;n<335;n+=55)if(_.box(6181444,n,6,-103,.32,12,.33),_.box(6181444,n,11.25,-103,.22,.21,3.1),!(n<-400))for(const o of[-1,1])for(let i=0;i<8;i++){const e=s=>L(n+s*55,11.6-1.15*Math.sin(s*Math.PI),-103+o*1.35);S.rod(3486517,e(i/8),e((i+1)/8),.056)}for(let n=-250;n<=94;n+=4)C.box(5856088,n,1.39,-93,.091,2.78,.091);for(const n of[.39,2.2,2.55])C.rod(6777184,L(-250,n,-93),L(94,n,-93),.047);for(let n=-240;n<86;n+=.39)C.rod(6512472,L(n,.18,-93),L(n+1.69,2.22,-93),.012);_.box(7435627,1360,2,-9390,2260,5,1560);for(let n=0;n<56;n++){const u=560+k()*1700,o=-8700-k()*1320,i=9+Math.pow(k(),2)*91;_.box(8879216,u,i*.5,o,12+k()*27,i,22+k()*32)}const h=J(z,"Isla Blanca",1285,0,-4898),w=M.batch(h,1650);for(let n=0;n<29;n++){const u=(n-14)*9+k()*2,o=k()*17,i=n%3?3618099:8943975;w.box(i,u,.94,o,4.6,.87,1.88),w.box(2632233,u-.37,1.6,o,2.6,.52,1.76),w.box(i,u-.37,1.89,o,2.67,.11,1.79),w.box(i,u-.03,1.6,o-.91,.12,.52,.09);for(const e of[-1,1])w.drum(2499873,u+e*1.52,.58,o,.41,2.04,void 0,[Math.PI/2,0,0]),w.rod(i,L(u-.37+e*1.32,1.85,o-.88),L(u-.37+e*1.66,1.35,o-.88),.086,"box");if(n%3===1){w.part("cone",4936018,u+2.4,2.46,o+3,2.57,.92,2.59);for(const e of[-1,1])for(const s of[-1,1])w.box(3419430,u+2.4+e*1.46,1.13,o+3+s*1.46,.07,2,.07)}for(let e=0;e<4;e++){const s=u+k()*7-2,x=o+k()*4-6,p=1.43+k()*.38,D=e%3?3090726:4733488;w.part("scrub",D,s,p*.69+.17,x,.273,p*.31,.209);for(const q of[-1,1]){w.rod(2565666,L(s+q*.125,.16,x),L(s+q*.075,p*.53+.17,x),.087);const E=(n+e)%3===1;w.rod(D,L(s+q*.197,p*.81+.17,x),L(s+q*.269,p*(E?.74:.52)+.17,x+.05),.071),E&&w.rod(D,L(s+q*.269,p*.74+.17,x+.05),L(s+q*.12,p+.19,x+.26),.064)}w.part("scrub",4667699,s,p+.089,x,.142,.186,.153)}}w.box(7627587,0,-.12,-82,385,.57,224);const P=de(928);for(let n=0;n<(M.low?120:330);n++){const u=P()*156-53,o=-12-P()*55,i=.19+.24*Math.sin(u*.72+o*.09)+P()*.43;if(!(i<.12)){w.part("scrub",n%3?5590068:7496264,u,.08,o,1.6+P()*3,i,1.6);for(let e=0;e<6;e++){const s=u+P()*2-1;w.rod(6838073,L(s,.19,o),L(s+.27,i+.13+P()*.38,o),.045,"box")}}}w.finish(),_.finish(),C.finish(),S.finish();const T=L(),A=L();let a=-1;function y(n,u,o,i){if(!(g&&u.position.y<74&&u.position.y>.1&&u.position.x>-4500&&u.getWorldDirection(T).y<Math.sin(u.fov*Math.PI/360))){t.value=0;return}if(!(l.roadLight.value>.5&&Math.abs(u.position.z+119)<18)&&!i&&t.value&&o>=a&&o-a<.12&&u.position.distanceToSquared(A)<4&&Math.abs(u.fov-m.fov)<.5)return;a=o,m.copy(u,!1),m.layers.set(0),u.getWorldDirection(T),T.y*=-1,m.position.y*=-1,m.up.set(0,1,0).applyQuaternion(u.quaternion),m.up.y*=-1,m.lookAt(A.copy(m.position).add(T)),A.copy(u.position),m.updateMatrixWorld(),r.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);const x=d.getRenderTarget(),p=c.visible;b.visible=c.visible=!1;try{M.lod(u,!0),d.setRenderTarget(g),d.render(n,m),t.value=1}finally{M.lod(u),d.setRenderTarget(x),b.visible=!0,c.visible=p}}return{reflect:y,dispose(){f.dispose(),g==null||g.dispose()}}}const je=13816525,Q=11317680,X=5856608,Z=12830402,se=14985024,Se=-4800,Pe=-60;function Ke(j,z,M,l,d,f,g,m=!1){const r=document.createElement("canvas");r.width=512,r.height=256;const t=r.getContext("2d");t.fillStyle=m?"#d6aa5c":"#1c252b",t.font="bold 186px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText(z,256,139,490);const b=new Ee(r);b.colorSpace=jo,b.anisotropy=4;const c=new re(new fe(f,g),new co({map:b,transparent:!0,depthWrite:!1}));c.position.set(M,l,d),m&&(c.rotation.x=-Math.PI/2),j.add(c)}function Jo(j,z,M){const l=J(j,"Mega Bay 1",Se,0,Pe),d=z.batch(l);for(const a of[-1,1]){d.box(je,a*36,43,0,1.6,86,97),d.box(je,a*26,43,48,20,86,1),d.box(Q,a*16,38,48,.77,76,1.24),d.box(4409161,a*36.9,81,0,.42,6,97.3),d.box(Q,a*103,10,-25,94,20,163);for(let y=0;y<11;y++)d.box(Q,a*(65+y*7),4.9,56.8,4,9.8,.57),d.box(Z,a*(65+y*7),20.4,30,2.3,1.28,3.8)}d.box(je,0,81,48,33,10,1.24),d.box(je,0,43,-48,72,86,1.58),d.box(7041398,0,86,0,73,1.3,98),d.finish();const f=[-1,1].map(a=>{const y=J(l,"Sliding leaf",a*8,0,49.1),n=z.batch(y);n.box(7831170,0,37.99,0,15.98,75.98,.56);for(let u=0;u<35;u++)n.box(9278615,0,1.6+u*2.1,.33,16,.115,.12);n.box(Q,-a*7.85,38,.36,.3,76,.21);for(let u=0;u<6;u++)n.box(14005879,a*6.87,.65+1.12*u,.33,.14,.72,.14);return n.finish(),y});for(const a of[-1,1]){d.box(Z,a*24.9,43,48.83,1.02,86,.7);for(let y=0;y<19;y++)d.box(Q,a*(17.22+y*.97),43,48.54,.11,85.96,.14);d.box(16771789,a*12,76.43,49.34,3,.24,.52,0,"lamp"),z.lamp(Se+a*12,76.33,Pe+49.67,2.2,1),d.box(X,a*24,75.6,49.92,16,.7,1.85);for(const y of[13,37,62])d.box(X,a*33.8,y,49.3,2.1,.8,1.3),d.box(13022872,a*33.8,y-.44,49.62,1.98,.14,.74,0,"lamp"),z.lamp(Se+a*33.8,y-.54,Pe+50.1,3,3);for(let y=0;y<5;y++)d.drum(se,a*(16.92+y*2.65),.99,51.8,.32,1.85),d.drum(X,a*(16.92+y*2.65),1.29,51.8,.325,.32),d.box(Q,a*32.8,2.1,51.9+y*1.9,.22,4,.22)}d.finish();function g(a){f.forEach((y,n)=>y.position.x=(2*n-1)*(8+16*a))}g(1);const m=new re(new fe(320,195),new ne({uniforms:M,vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D field;
    void main(){
      float h=97.5-q.y;
      float x=abs(q.x);
      vec3 c=vec3(.026,.031,.038)+vec3(.39,.37,.32)*exp(-.059*h)*(1.-smoothstep(10.,25.,x));
      c+=vec3(.22,.135,.068)*exp(-length(vec2(x-33.8,h-2.))*.102);
      float line=abs(x-13.);
      c+=vec3(.21,.13,.038)*(1.-smoothstep(.09,.16+fwidth(line),line));
      c*=.64+.36*smoothstep(.0,.12,abs(mod(h,6.)-3.));
      c*=.56+.76*texture2D(field,q*.021).b;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));m.rotation.x=-Math.PI/2,m.position.set(0,.065,146.5),l.add(m);const r=J(l,"Assembly floor"),t=z.batch(r,260),b=document.createElement("canvas");b.width=b.height=z.low?512:1024;const c=b.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,b.width,b.height),c.scale(b.width/72,b.height/98),c.translate(36,49);function v(a,y,n,u){c.save(),c.translate(a,y),c.scale(n,u);const o=c.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,"rgba(0,0,0,.88)"),o.addColorStop(.44,"rgba(0,0,0,.62)"),o.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=o,c.fillRect(-1,-1,2,2),c.restore()}const _=new Ee(b),C=J(r,"Transport stands"),S=z.batch(C);for(const a of[-8,8]){const y=a<0?3.436:1.02,n=a<0?5.62:4.49;for(let u=0;u<24;u++){const o=Math.PI*u/12,i=L(a+n*Math.sin(o),y,-8+n*Math.cos(o));S.box(5526611,i.x,y-.125,i.z,n*.264,.25,.39,o),u%3===0&&(v(i.x,i.z,1.04,1.04),S.box(X,i.x,(y-.17)/2,i.z,.38,y-.33,.36,o),S.box(4409160,i.x,.15,i.z,.77,.14,.74,o),a<0&&S.box(Q,a+5.04*Math.sin(o),y-.086,-8+5.04*Math.cos(o),.31,.172,1.26,o))}}S.finish();const k=new re(new fe(72,98),new ne({uniforms:{...M,contactMap:{value:_}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D field,contactMap;
    void main(){
      vec4 grit=texture2D(field,p*vec2(.014,.009));
      vec2 edge=abs(mod(p,5.)-2.5);
      float joint=smoothstep(.0,.048,min(edge.x,edge.y));
      vec2 cursor=abs(p)-vec2(18.,19.);
      float pool=exp(-abs(cursor.x)*.17);
      float illum=.51+.49*cos(.59*p.y+grit.b*.38);
      float ao=1.-.64*smoothstep(20.,34.,abs(p.x));
      float base=length(vec2(max(abs(abs(p.x)-17.)-3.8,0.),max(abs(p.y-26.)-4.5,0.)));
      float fore=length(vec2(max(abs(abs(p.x)-21.)-3.8,0.),max(abs(p.y+3.)-4.5,0.)));
      ao*=.27+.73*smoothstep(0.,6.,min(fore,base));
      vec3 c=vec3(.221,.216,.203)*(.67+grit.r*.09+grit.b*.46)*ao*(.72+.28*joint);
      c*=1.-.24*smoothstep(.77,.92,texture2D(field,p*vec2(.071,.001)).g);
      c+=vec3(.115,.127,.134)*pool*(.42+.58*illum)*grit.g*ao;
      vec2 strips=abs(abs(p)-vec2(6.1,8.));
      float marking=min(strips.x,abs(strips.x-.42));
      float worn=.34+grit.r*.32+grit.g*.38;
      float stripe=1.-smoothstep(.07,.07+fwidth(p.x),marking);
      c=mix(c,vec3(.61,.37,.076),stripe*worn*.74);
      float pools=exp(-abs(abs(p.x)-9.-.63*(grit.g-.5))*1.46);
      c+=vec3(.164,.19,.22)*pools*grit.b*.89;
      // The overhead strips break into short reflections on polished lanes.
      vec2 lightGrid=vec2(abs(p.x)-14.,mod(p.y+1.6,10.)-5.);
      lightGrid+=.57*(grit.gb-.5);
      float strip=exp(-abs(lightGrid.x)*1.28-abs(lightGrid.y)*.48);
      c+=vec3(.22,.26,.29)*strip*ao;
      float scuff=texture2D(field,p*vec2(.012,.076)).g;
      float sweep=abs(length(p-vec2(-17.,4.))-14.7);
      c*=1.-.21*(1.-smoothstep(.035,.16,abs(sweep-.4)))*scuff;
      c*=texture2D(contactMap,p/vec2(72.,98.)+.5).r;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));k.rotation.x=-Math.PI/2,k.position.y=.08,r.add(k);for(const a of[-1,1]){for(let e=0;e<10;e++){const s=-45+e*10,x=a*33;if(t.box(Q,x,42,s,1.45,84,1.51),t.box(Z,x-a*.78,42,s,.18,84,1.93),t.box(se,x-a*.78,1.83,s,.21,3.66,1.96),e!==9){for(let p=0;p<8;p++){const D=p*10.2;for(const q of[0,5])t.box(Q,a*34,D+q,s+5,.56,.28,10);t.rod(Q,L(x,D,s),L(x,D+10.2,s+10),.26,"box"),t.rod(Z,L(x,D,s+10),L(x,D+10.2,s),.21,"box")}for(let p=14;p<80;p+=26)t.box(X,a*31.4,p,s+5,3,.67,10),t.rail(L(a*30,p+.37,s),L(a*30,p+.37,s+10),1.17,Z),(e+Math.floor(p/25))%3===1&&(t.box(10263705,a*30.61,p-.51,s+5,.46,.12,5,0,"lamp"),z.lamp(Se+a*30.23,p-.7,Pe+s+5,1.65,3));for(const p of[30,57,80])t.box(Q,a*29.5,p,s+5,1.23,1.63,10),t.rod(X,L(a*32,p-3,s),L(a*29.5,p,s),.38,"box");for(const p of[8,22]){t.box(14013385,a*p,84.7,s+5,7.8,.28,9.41,0,"lamp");for(const D of[-1.3,1.3])t.box(Z,a*p+D,84.5,s+5,.12,.15,9.6)}}}for(let e=0;e<13;e++){const s=a*(e*2.68+1.34);t.box(Z,s,43,-47.1,.24,86,.29)}for(let e=0;e<5;e++){t.box(Q,a*19,4.4+9*e,-46.6,29,.32,.55),t.box(X,a*18,5.88+e*9,-46.35,28,2,.6);for(let s=0;s<10;s++){const x=a*(6+2.65*s),p=5.88+e*9;t.box(s%4?6583163:Z,x,p,-45.97,2.32,1.6,.09),(s+2*e+(a>0?1:0))%7===0&&(t.box(8881268,x,p+.31,-45.9,2.22,.81,.06,0,"lamp"),t.box(X,x+.48,p,-45.82,.08,1.61,.12))}}t.box(X,a*15,4.52,-45.82,12.2,9,.49),t.box(Q,a*15,4.46,-45.44,11.4,8.9,.41);for(let e=0;e<19;e++)t.box(Z,a*15,.3+e*.45,-45.18,11.4,.042,.29);Ke(r,a===1?"02":"01",a*10.6,12.6,-44.9,9,4.7),Ke(r,a===1?"02":"01",a*3.23,.16,17,5.6,5.3,!0);for(const e of[-26,3]){const s=a*(e>0?21:17),x=e>0?4:6;for(const p of[-3.86,3.86])for(const D of[-4.4,4.4])t.box(Q,s+p,x*2.04,e+D,.31,x*4.08,.31),t.box(X,s+p,.51,e+D,.83,.86,.92),v(s+p,e+D,1.3,1.38);for(let p=0;p<x;p++){const D=4.02*(p+1);t.box(Q,s,D,e,8.18,.42,9.3),t.box(se,s,D,e+4.68,8.2,.23,.1),t.rail(L(s-4,D+.24,e+4.61),L(s+4,D+.24,e+4.61),1.14,se),t.rail(L(s-4*a,D+.24,e-4.5),L(s-4*a,D+.24,e+4.5),1.14,se),t.rod(Z,L(s+3.8*a,D,e-4.3),L(s-3.8*a,D-4,e-4.3),.14),t.rod(X,L(s-3*a,D,e-3),L(s+3*a,D-4,e-3),.45,"box"),p%3===0&&t.box(11446947,s,D-.29,e+3,.38,.1,1.7,0,"lamp")}}for(const e of[15.96,27.63])t.box(se,e*a,.113,0,.139,.043,92);for(let e=0;e<11;e++)t.box(14538950,11.9*a,.121,-38+e*8,7.94,.043,.127);for(let e=0;e<24;e++)t.box(se,a*21,.128,10+e*.65,.21,.05,1.72,.82);const y=a>0?[[14,11],[17,13],[25,-16],[23,21],[11,19],[13.7,-34]]:[[12,13],[23,16],[21,19],[24,-29],[26,-18],[13,27]];for(const[e,[s,x]]of y.entries()){const p=a*s;v(p,x,1.93,1.18),t.box(e%3?5068894:10438449,p,.92,x,1.86,1.21,1.03);for(let q=0;q<4;q++)t.box(Z,p,.64+q*.23,x+.54,1.52,.047,.061);for(const q of[-1,1])t.drum(X,p+q*.68,.264,x,.184,.98,void 0,[Math.PI/2,0,0]);t.box(X,p,1.56,x,1.94,.096,1.11),e%3===1&&(t.box(Z,p-.19,1.83,x,.82,.46,.6),t.box(X,p-.19,2.08,x,.89,.11,.67));const D=[];for(let q=0;q<=24;q++){const E=q/24;D.push([p+a*(.94+2.17*E+1.27*Math.sin(5.6*E)),.13,x+.2+2.52*E])}t.pipe(2698025,.046,...D)}const n=a*(a>0?18:15),u=a>0?22:-13;v(n,u,2.16,3.6);const o=12876343;for(const e of[-1,1])t.drum(2500649,n,.485,u+e*1.39,.405,2.35,void 0,[0,0,Math.PI/2]);t.box(o,n,.94,u,2.09,.81,3.93),t.box(X,n,1.39,u,1.95,.18,3.7);const i=a>0?4.35:8.4;for(let e=0;e<4;e++)for(const s of[-1,1])for(const x of[-1,1]){const p=D=>L(n+s*.75,1.54+(i-1.54)*(e+D)/4,u+x*(D?1.51:-1.51));t.rod(x>0?o:6581621,p(0),p(1),.19,"box")}t.box(o,n,i,u,2.32,.28,4.07);for(const e of[-1,1])t.rail(L(n+e*1.12,i+.14,u-2),L(n+e*1.12,i+.14,u+2),1.27,o),t.rail(L(n-1.12,i+.14,u+2*e),L(n+1.12,i+.14,u+2*e),1.27,o);for(let e=0;e<5;e++){const s=a*(2.61+.31*e);t.pipe(e===0?9061169:Z,e===0?.16:.098,[s,1,-45.82],[s,18+e*.37,-45.82],[s+a*1.2,19.2+e*.37,-45.82],[a*31.2,19.2+e*.37,-45.82])}for(const e of[1.53,4.9,8.27,11.64,15.01])t.box(X,3.25*a,e,-45.78,1.82,.18,.51);t.box(Z,3.22*a,1.4,-45.28,2.23,2.61,.85);for(let e=0;e<6;e++){const s=(9.25+e*2.3)*a;t.drum(se,s,.62,-43.65,.14,1.23),t.drum(X,s,.97,-43.65,.145,.19)}}for(let a=-4;a<=4;a++){const y=a*10;for(const n of[79.8,84.3])t.box(Q,0,n,y,68,.56,.62);for(let n=0;n<16;n++)t.rod(Z,L(-32+n*4,n%2?80:84,y),L(-28+n*4,n%2?84:80,y),.21)}for(const[a,y,n]of[[32,-19,-5],[59,5,13]]){for(const o of[-1.58,1.58]){t.box(11761961,0,a,y+o,61.3,2.58,1.16);for(let i=-10;i<=10;i++)t.box(8803888,i*2.84,a,y+o+.61,.12,2.51,.16);t.box(se,0,a+1.27,y+o,61.6,.16,1.4),t.box(X,0,a-1.34,y+o,61.6,.22,1.41),t.rail(L(-30,a+1.36,y+o),L(30,a+1.36,y+o),1.1,se)}t.box(Q,n,a+1.25,y,6.6,2.42,6.01);for(const o of[-1,1])t.rod(X,L(n+o*1.5,a,y),L(n+o*.72,a-12,y),.093),t.rod(X,L(n+o*.9,a,y),L(n+o*.31,a-12,y),.06);t.box(se,n,a-12,y,2.56,1.24,1.33);for(let o=-2;o<=2;o++)t.box(X,n+o*.44,a-12,y+.69,.21,1.08,.038,[0,0,-.49]);for(const o of[-1,1])t.drum(Q,n+o,a-11.66,y,.59,1.14,void 0,[Math.PI/2,0,0]);const u=new re(new Lo(.76,.17,8,22,5.02),z.materials.steel);u.position.set(n,a-13.33,y),u.rotation.z=1.4,r.add(u)}t.finish();const h=z.batch(r);for(const a of[-1,1])for(const y of[9,25,41,57])h.box(X,a*21,y,47,3.8,14,.74),h.box(a<0?15394521:12109006,a*21,y,46.53,3.4,13.6,.17,0,"lamp");if(h.finish(),!z.low){const a=new re(new fe(67,80),new ne({uniforms:M,transparent:!0,depthWrite:!1,blending:Re,vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform sampler2D field;uniform float clockTime;
      void main(){
        float a=q.x+.11*(1.-q.y);
        float grain=texture2D(field,vec2(a*.46,q.y*.027+clockTime*.0007)).b;
        float broad=exp(-abs(abs(a-.5)-.245)*16.);
        float flux=broad*(.03+.16*grain)*smoothstep(0.,.65,q.y)*(1.-smoothstep(.84,1.,q.y));
        gl_FragColor=vec4(.88,.95,1.,flux);
      }`}));a.position.set(0,40,2),r.add(a)}const w=new Ie,P=[],T=de(2626);for(let a=0;a<(z.low?170:860);a++)P.push(T()*60-30,T()*67+1,T()*79-37);w.setAttribute("position",new De(P,3));const A=new fo(w,new ne({uniforms:M,transparent:!0,depthWrite:!1,blending:Re,vertexShader:`uniform float clockTime; varying float strength;
    void main(){
      vec3 p=position;
      p.x+=.43*sin(clockTime*.35+p.y);
      p.y+=.64*sin(p.x+clockTime*.18);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      strength=.18*exp(-abs(abs(p.x)-11.)*.24);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(68./max(1.,-eye.z),1.,3.);
    }`,fragmentShader:`varying float strength;
    void main(){ gl_FragColor=vec4(.91,.94,1.,strength*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5)))); }`}));return r.add(A),{megaBay:l,interior:r,supports:C,openDoor:g,bayCenter:L(Se,.12,Pe),contactMap:_}}function et(j,z,M,l){const d=de(781);function f(m,r,t){const b=new Ao,c=new fe(1,1);b.index=c.index,b.setAttribute("position",c.attributes.position),b.setAttribute("uv",c.attributes.uv),b.instanceCount=r.length,b.setAttribute("anchor",new Ne(new Float32Array(r.flatMap(C=>[C.x,C.y,C.z])),3)),b.setAttribute("info",new Ne(new Float32Array(r.flatMap(C=>[C.size,C.kind,d()])),3));const v=new ne({uniforms:M,depthWrite:!1,transparent:!0,blending:t?_o:Re,vertexShader:Ce+`
        attribute vec3 anchor,info; uniform float cabX;
        varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec3 p=anchor;
          st=uv;meta=info;
          vec2 sz=vec2(info.x*5.);
          ${t?`
            float age=fract(clockTime*.149+info.z);
            meta.z=age;
            p+=vec3(18.*age,sqrt(age)*3.-age*age*4.5,age*(info.z-.5)*5.);
            sz=vec2(2.1+age*23.,1.4+age*12.)*info.x;
          `:`
            if(info.y>4.5){
                p.x+=cabX-134.;
                // Close shots use only the recessed LED geometry. A camera-
                // facing billboard at the bumper can shine through the hood.
                vec3 eye=cameraPosition-p;
                sz*=smoothstep(22.,50.,length(eye))*smoothstep(.15,.86,-normalize(eye).x);
            }else if(info.y>3.5){
              float drop=1.-uv.y;
              p+=vec3(9.,-19.,-sign(p.z)*2.4)*drop;
              sz=vec2(info.x*(.11+drop),0.);
            }
          `}
          vec4 mv=modelViewMatrix*vec4(p,1.);
          dist=length(mv.xyz);
          scale=max(1.,-mv.z/(projectionMatrix[1][1]*112.));
          mv.xy+=position.xy*sz*min(scale,3.);
          gl_Position=projectionMatrix*mv;
          if(anchor.x < -4500. && cameraPosition.x > -4500.)gl_Position=vec4(2.,2.,2.,1.);
        }`,fragmentShader:Ce+`
        uniform float roadLight; varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec2 d=st-.5;
          float r=length(d);
          ${t?`
            vec2 advect=vec2(meta.z*.19,clockTime*.005);
            vec4 n=texture2D(field,st*.128-advect+meta.z*.321);
            float w=(1.-smoothstep(.08,.51,r+(n.b-.5)*.44))*(n.g*.36+n.b*.91);
            w*=(1.-smoothstep(.03,1.,meta.z))*.51*smoothstep(0.,.07,meta.z);
            float pulse=.5+.5*sin(.36*clockTime+meta.y*2.4-1.9*meta.z+1.3);
            w*=smoothstep(.33,.86,pulse)*1.42;
            vec3 cold=mix(vec3(.86,.9,.92),vec3(.41,.42,.445),night);
            gl_FragColor=vec4(mix(cold,airTint,.56*smoothstep(800.,5600.,dist)),w);
          `:`
            float intensity=meta.y>2.5?1.:workLight;
            vec3 col=meta.y<.5?vec3(1.,.345,.078):vec3(.68,.835,1.);
            if(abs(meta.y-2.)<.4){
              col=vec3(1.,.043,.012);intensity*=.22+5.8*smoothstep(.74,.93,sin(clockTime*2.8+1.3));
            }
            float gain=6.1*exp(-r*r*1190.)+1.18*exp(-r*21.)+.15*exp(-r*6.3);
            gain+=.21*exp(-abs(d.y)*185.-abs(d.x)*9.);
            if(meta.y>4.5){
              gain*=.56*workLight*roadLight;
            }else if(meta.y>3.5){
              float h=1.-st.y;
              gain=.103*exp(-h*3.3)*(1.-smoothstep(.05,.5,abs(d.x)))*smoothstep(0.,.075,h);
              gain*=.45+texture2D(field,st*.14+clockTime*.007).b;
              r=abs(d.x);
              intensity=workLight;
            }
            gl_FragColor=vec4(col*gain*intensity*exp(-dist*.00015)*(1.-smoothstep(.38,.5,r)),1.);
          `}
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),_=new re(b,v);return _.frustumCulled=!1,_.name=m,_.renderOrder=t?4:5,j.add(_),_}for(const m of z.lamps.slice())m.kind===1&&m.y>18&&m.size>3&&z.lamp(m.x,m.y,m.z,11,4);for(const m of[-1,1])z.lamp(131.73,.66,-119+m*.65,.46,5);f("Luminaires",z.lamps,!1);const g=[];for(const m of l.filter((r,t)=>t%3===0))for(let r=0;r<(z.low?8:20);r++)g.push({...m,size:.85+d()*.4,kind:l.indexOf(m)});return f("Cold manifold bleed",g,!0)}function ot(j,z,M){const l=new Ie,d=de(5409),f=[],g=[];for(let b=-11;b<=11;b++){const c=Math.sqrt(160-b*b);for(let v=-c+.4;v<c;v+=.76)for(let _=0;_<(z.low?2:5);_++)f.push(b,.78,v),g.push(d(),d(),d())}l.setAttribute("position",new De(f,3)),l.setAttribute("phase",new De(g,3));const m={value:0},r=new ne({uniforms:{...M,flow:m},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 phase;
      uniform float flow,clockTime;
      varying float opacity;
      void main(){
        float t=fract(clockTime*(1.2+phase.z*.4)+phase.x);
        vec3 p=position;
        p.xz+=vec2(phase.y-.29,phase.z-.5)*t*2.;
        p.y+=flow*t*(5.2+phase.y*3.2-4.7*t);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((28.+t*128.)*projectionMatrix[1][1]/max(1.,-v.z),1.,24.);
        opacity=flow*(1.-t)*.65;
      }`,fragmentShader:`varying float opacity;
      void main(){
        gl_FragColor=vec4(.72,.81,.86,opacity*(1.-smoothstep(.06,.5,length(gl_PointCoord-.5))));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new fo(l,r);return t.name="Deluge spray",t.visible=!1,j.add(t),b=>{m.value=oe.clamp(b,0,1),t.visible=m.value>0}}const ge=(j,z,M,l=.23)=>({from:j,to:z,fov:M,near:l}),tt=()=>ge([1480,6.25,-5280],[-31,65,0],2.13,9),at=()=>ge([1414,5.55,-5315],[-31,63,0],3.06,8),rt=()=>ge([-15.66,135.88,-6.44],[-3,87,3],67,.18),st=()=>ge([2.55,1.82,-17.7],[-2.4,22.8,0],91,.17),nt=()=>ge([86,1.72,-124],[-19,61,0],53,.23),it=()=>ge([251,12,-443],[-65,52,0],25.7,.9),Ye=()=>ge([-4796.1,3.8,-28],[-4802,15,-79],59,.18),ct=(j=0)=>{const z=j*.019+3.66;return ge([-40+Math.sin(z)*397,140+Math.sin(j*.065)*5,-Math.cos(z)*397],[-40,57,0],30,.91)},_e={beachLongLens:tt,islaBlanca:at,towerCam:rt,padCam:st,roadside:nt,panorama:it,droneOrbit:ct,bayInterior:Ye,baynterior:Ye};function lt(j,z){const M=j.renderer,l=new io,d=new no(-1,1,1,-1,0,1),f=new Fe(1,1,{type:ke}),g={exposed:{value:f.texture},field:{value:z},pitch:{value:new Oe},time:{value:0},shakeAir:{value:0},guard:{value:0},aspect:{value:1},pixel:{value:new Oe}},m=new re(new fe(2,2),new ne({uniforms:g,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 st;
      uniform float time, shakeAir, guard, aspect;
      uniform sampler2D exposed,field;
      uniform vec2 pitch,pixel;
      void main(){
        vec2 p=st-.5;
        float radius=dot(p,p);
        vec2 coord=st+p*(radius-.5)*guard*.17;
        if(shakeAir>.0){
          vec2 wave=st/pixel/vec2(830.,580.);
          vec4 a=texture2D(field,wave+time*vec2(.013,-.046));
          vec4 b=texture2D(field,wave*2.92-time*vec2(.043,.112));
          vec2 wander=(a.gb-.5)*1.52+(b.bg-.5)*.48;
          float column=(.09+.91*exp(-abs(st.y-.205)*6.5))*(1.-smoothstep(.48,.82,st.y));
          coord+=wander*pixel*shakeAir*column;
        }
        vec3 col=texture2D(exposed,coord).rgb;
        vec3 l=texture2D(exposed,coord-vec2(pitch.x,0.)).rgb;
        vec3 r=texture2D(exposed,coord+vec2(pitch.x,0.)).rgb;
        vec3 t=texture2D(exposed,coord+vec2(0.,pitch.y)).rgb;
        vec3 b=texture2D(exposed,coord-vec2(0.,pitch.y)).rgb;
        vec3 avg=(l+r+t+b)*.25;
        float edge=smoothstep(.02,.23,length(col-avg));
        col=mix(col,avg,.22*edge);
        if(guard>.0){
          vec4 grit=texture2D(field,p*vec2(aspect,1.)*.72+.35);
          float smudge=smoothstep(.77,.87,grit.b)*.095+smoothstep(.91,1.,grit.g)*.07;
          col=mix(col,vec3(.55,.5,.41),guard*smudge*smoothstep(.04,.29,radius));
        }
        col*=1.-radius*(.42+guard*.62);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(time*22.),vec2(.06711,.00584))));
        gl_FragColor.rgb+=(grain-.5)*.011;
      }`}));m.frustumCulled=!1,l.add(m);function r(t,b,c,v,_){const C=M.getRenderTarget();if(!j.profile.post||C){M.render(t,b);return}const{width:S,height:k}=M.domElement,h=Math.min(1,2048/Math.max(S,k));f.setSize(Math.max(1,Math.round(S*h)),Math.max(1,Math.round(k*h))),g.pitch.value.set(1/f.width,1/f.height),g.pixel.value.set(M.getPixelRatio()/S,M.getPixelRatio()/k),g.time.value=c,g.shakeAir.value=v*(j.quality==="high"?1.4:.8),g.guard.value=_,g.aspect.value=b.aspect;try{M.setRenderTarget(f),M.render(t,b)}finally{M.setRenderTarget(C)}M.render(l,d)}return{render:r,uniforms:g,dispose(){f.dispose(),m.material.dispose(),m.geometry.dispose()}}}function ft(j,z){const M=new lo(36,j.size.width/j.size.height,.2,18e3),l=lt(j,z);let d="droneOrbit",f=0,g=null,m=0,r=0;const t=[],b=L(),c=L(),v=L(),_=L(0,20,0);function C(P){var u;const T=(u=j.settings)==null?void 0:u.call(j).reducedMotion;f+=P;const A=_e[d](T?0:f);v.fromArray(A.from),c.fromArray(A.to);const a=M.aspect<1;a&&(d==="droneOrbit"||d==="panorama")&&(c.x=-17),a&&(d==="beachLongLens"||d==="islaBlanca")&&(c.x=-15),a&&d==="roadside"&&(c.x=-10),!T&&d==="roadside"&&(v.x+=.042*Math.sin(f*1.67),c.y+=.23*Math.sin(f*1.98)+.05*Math.cos(f*7),c.x+=.17*Math.sin(f*1.3)+.047*Math.sin(f*5.3));let y=A.fov*(a&&A.fov>25?1.13:1),n=A.near;if(m=d==="beachLongLens"&&!T?1:0,r=d==="padCam"?1:0,g){const o=g,i=oe.smootherstep(f,o.start,o.start+o.sec);v.lerp(o.eye,1-i),c.lerp(o.aim,1-i),y=Math.exp(oe.lerp(Math.log(o.fov),Math.log(y),i)),n=Math.min(n,o.near),m=oe.lerp(o.air,m,i),r=oe.lerp(o.guard,r,i),i>=1&&(g=null)}M.position.copy(v),b.copy(c);for(let o=t.length-1;o>=0;o--){const i=t[o],e=f-i.start;if(e>3){t.splice(o,1);continue}if(e<0||T)continue;const s=e*i.freq*le,x=i.gain*v.distanceTo(c)*Math.tan(y*Math.PI/360)*.032*Math.exp(-e*1.94);c.x+=x*Math.sin(s*.741),c.y+=x*(Math.sin(s)+Math.sin(s*1.75)*.45),c.z+=x*Math.cos(s*1.26)}M.lookAt(c),M.near=n,M.fov=y,M.updateProjectionMatrix(),M.updateMatrixWorld()}function S(P,T=1){return Object.prototype.hasOwnProperty.call(_e,P)?(g=T>0?{sec:T,start:f,eye:M.position.clone(),aim:b.clone(),fov:M.fov,near:M.near,air:m,guard:r}:null,d=P,C(0),!0):!1}function k(P){return S(P,0)}function h(P=1,T=12){const A=M.position.distanceTo(_)/343;return t.push({start:f+A,gain:ye(P,0,6),freq:ye(T,1,55)}),A}function w(P,T){M.aspect=P/Math.max(1,T),C(0)}return C(0),{camera:M,presets:_e,cut:k,blend:S,shake:h,resize:w,update:C,post:l,get name(){return d},render(P){l.render(P,M,f,m,r)},dispose:l.dispose}}async function pt(j,{timeOfDay:z="dawn"}={}){const M=new qe;M.name="Starbase • Boca Chica";const l=Wo(j,M),d=Xo(l.u),f=No(d,j.quality==="low"),g=Qo(M,f),m=Ho(M,f),r=$o(M,f),t=Jo(M,f,l.u);l.u.roadLight={value:0},l.u.cabX={value:134};const b=Zo(j,M,f,l.u),c=new qe;c.name="SH 4 / night shift",c.position.set(134,0,-119);const v=Go(M,c,j);M.add(c),c.visible=!1;const _=et(M,f,l.u,r.ventPoints),C=ot(m,f,l.u),S=ft(j,l.u.field.value);let k=!0,h=!1,w=0,P=!1,T=-1;const A=i=>e=>{i(e),P=!0};function a(i){l.setTimeOfDay(i)&&typeof i!="number"&&(k=!0)}a(z);function y(i,e,s,x){h||(w=e??w+i,P&&(w-T>.095||w<T)&&(l.sun.shadow.needsUpdate=!0,T=w,P=!1),l.u.roadLight.value=c.visible?1:0,l.u.cabX.value=c.position.x,S.update(i),l.update(w,x),f.lod(s??S.camera))}function n(i,e=S.camera){l.attach(i),f.lod(e),v.prepare(i,e,l.u.roadLight),b.reflect(i,e,w,k),k=!1}function u(i){n(i),S.render(i)}function o(){if(h)return;h=!0,v.dispose(),b.dispose(),S.dispose(),l.dispose(),t.contactMap.dispose();const i=new Set(Object.values(d)),e=new Set;M.traverse(s=>{s.geometry&&e.add(s.geometry),s.material&&i.add(s.material),s.isInstancedMesh&&s.dispose()}),e.forEach(s=>s.dispose()),i.forEach(s=>{var x;(x=s.map)==null||x.dispose(),s.dispose()}),M.removeFromParent(),M.clear()}return{group:M,traffic:c,...g,olm:m,...r,...t,ventMist:_,setDeluge:C,setChopsticks:A(g.setChopsticks),setQDArm:A(g.setQDArm),setTimeOfDay:a,padCenter:L(0,po,0),towerTop:L(xe-5,146,3),cameras:S,update:y,prepare:n,render:u,dispose:o,get environment(){return l.environment},get fogColor(){return l.u.airTint.value},aloft:l.aloft,probes:l.probes,sun:l.sun,steel:d.bare}}export{tt as b,pt as c,st as p,nt as r,rt as t};
