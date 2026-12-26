import{c as eo,a3 as oo,_ as to,Z as ao,u as ke,a4 as mo,a5 as ro,a as se,b as xo,M as ne,y as qe,K as Fe,B as Ie,F as Ce,f as Y,d as je,ap as uo,X as so,e as go,O as bo,G as Ge,C as ze,Q as vo,P as wo,n as ge,am as no,t as Ne,aP as yo,ay as Mo,g as zo,H as So,r as io,w as co,l as Po,Y as Do,h as ko,L as Co,x as Ee,s as lo,aI as Lo,ax as To,ae as Ao,q as Re,a1 as fo,S as jo,I as _o,o as Be,N as Ro,v as Ue}from"./three--j-7zjwx.js";import{G as qo}from"./GLTFLoader-DRcrD4cr.js";import{M as Fo}from"./meshopt_decoder.module-BsKuVjbj.js";function Io(L,P,S,l){let d,n,b=0;const p=new eo(10,1.25,-119);return{prepare(a,t,w){if(b>=6||!P.visible)return;const i=Math.abs(t.position.z+119)<=20;if(!i&&t.position.z>-2e3)return;const y=L.renderer;if(!d){const z=L.profile.post&&y.extensions.has("EXT_color_buffer_float");d=new oo(z?256:128,{type:z?ke:mo,generateMipmaps:!0,minFilter:ao,magFilter:to}),n=new ro(.18,440,d),n.position.copy(p),n.updateMatrixWorld(),n.coordinateSystem=y.coordinateSystem,n.updateCoordinateSystem()}const _=S.visible,T=w.value,h=y.getRenderTarget(),C=y.getActiveCubeFace(),s=y.getActiveMipmapLevel(),D=y.shadowMap.autoUpdate,M=y.shadowMap.needsUpdate;y.shadowMap.autoUpdate=y.shadowMap.needsUpdate=!1,w.value=0,P.visible=S.visible=!1;try{do d.texture.generateMipmaps=b===5,y.setRenderTarget(d,b),y.render(a,n.children[b]),b++;while((i||!L.profile.post)&&b<6);b===6&&(l.street.value=d.texture,l.hasStreet.value=1)}finally{y.setRenderTarget(h,C,s),y.shadowMap.autoUpdate=D,y.shadowMap.needsUpdate=M,P.visible=!0,S.visible=_,w.value=T}},dispose(){d==null||d.dispose()}}}const Go=`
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
      float spec=pow(alignment,96.);
      sheen+=hue*weight*(.105*pow(alignment,11.)+.55*spec+1.45*sq(sq(spec)));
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
    // Filter water beads by the pixel footprint. An unresolved droplet must
    // blend into the clear coat, not wink on and off on a moving panel.
    vec2 bead=uv*66.;
    float detail=close*(1.-smoothstep(.21,.75,length(fwidth(bead))));
    vec2 tile=floor(bead);
    float seed=hash(tile);
    vec2 q=fract(bead)-vec2(.24+.52*hash(tile+8.),.28+.42*hash(tile+3.));
    float wet=smoothstep(.933,.999,seed)*detail;
    float drop=(1.-smoothstep(.043,.255,length(q)))*wet;
    if(f<1.5)N=normalize(N+vec3(q.x,q.y,q.x)*drop*.63);
    vec3 R=reflect(-V,N);
    float face=clamp(dot(N,V),0.,1.);
    float fres=pow(1.-face,5.);
    vec3 env=reflected(R,f<.5?1.05:.6);
    vec3 indirect;
    vec3 sheen=lamps(N,V,R,indirect);
    float up=max(0.,N.y);
    float key=max(0.,dot(N,normalize(vec3(-.56,.74,-.33))));
    float ground=smoothstep(.21,1.01,local.y);
    float fillet=smoothstep(.84,.99,abs(local.z));
    vec3 champagne=vec3(.606,.414,.184);
    vec3 color;
    if(f<.5){
      vec3 broad=reflected(R,4.17);
      float low=1.-ground;
      // A slightly cooler grazing tint belongs to the top coat, not the pigment.
      vec3 tone=mix(champagne,vec3(.56,.449,.329),.33*up+.27*fres);
      vec3 wash=vec3(.022,.026,.04)+.112*indirect+vec3(.097,.102,.122)*key;
      wash+=vec3(.086,.077,.066)*max(0.,N.x)*(.46+.54*ground);
      color=tone*wash;
      color+=tone*broad*.61;
      color+=sheen*mix(vec3(.97,.82,.61),vec3(1.),fres);
      color+=env*(tone*.41+vec3(.22+.46*fres));
      color+=vec3(.057,.056,.052)*smoothstep(.33,.98,R.y)*(.24+.76*up);
      // The wet, clear outer layer picks up the lit row of workshop windows
      // opposite the road. Project the reflected ray onto their actual wall.
      float wall=(-141.52-p.z)/min(-.01,R.z);
      vec2 spot=p.xy+wall*R.xy;
      float bay=round((spot.x-6.)/28.5);
      float panel=spot.x-6.-bay*28.5-.5*abs(bay);
      float span=1.-smoothstep(8.5,11.25,abs(panel));
      float reflection=span*step(abs(bay),1.)*smoothstep(.07,.38,-R.z);
      float pane=.65+.35*cos(3.14159*(panel+1.));
      vec3 light=mix(vec3(1.,.76,.51),vec3(.62,.82,1.),.44+.42*cos(panel*1.0472));
      float blur=clamp(length(fwidth(spot)),.02,2.);
      color+=light*reflection*mix(pane,.65,smoothstep(.4,1.95,blur))
        *(.057*band(spot.y-2.63,1.6)+.21*band(spot.y-2.63,.48+.43*blur)/(.83+blur));
      float side=smoothstep(.63,.955,abs(N.z));
      float skyEdge=band(R.y-.046,.047+.067*up);
      color+=vec3(.081,.06,.033)*fillet*band(R.y-.108,.132);
      color+=vec3(.128,.108,.078)*skyEdge*side*(.32+.68*ground);
      float softbox=band(R.y-.86+.28*R.x,.134);
      color+=vec3(.15,.15,.134)*softbox*up;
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
      color=trans*.54+env*(.156+.61*fres)+.26*sheen;
      color+=vec3(.037,.056,.092)*band(R.y-.56-.37*R.x,.057);
      color+=vec3(.006,.008,.016)*band(R.y-.7,.28);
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
      // Almost flush aero disc inside a narrow brushed annulus. Reflections
      // sweep with the observer and streetlights, independent of wheel spin.
      float disc=1.-smoothstep(.249,.26,r);
      float sweep=cos(a+1.62*V.x+.52*R.y);
      float inner=.082+.066*sq(sweep);
      float ring=.17+.069*sin(a-1.24*V.x);
      color=champagne*mix(ring,inner,disc)*(vec3(.68)+.53*indirect);
      color+=min(env,vec3(.46))*(.16+.23*disc)+.17*sheen;
      color+=vec3(.108,.086,.05)*band(r-.327,.006);
      color+=vec3(.081,.066,.037)*band(r-.257,.005)*sq(sweep);
      color*=.51+.49*smoothstep(.005,.39,p.y);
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
  }`,N=Y.lerp,xe=L=>Y.clamp(L,0,1),V=(L,P,S)=>Y.smoothstep(L,P,S),X=-2.015,Q=2.094,Te=[{x:-1.405,r:.369,well:.407},{x:1.405,r:.407,well:.452}],Ve=.089,pe=0,We=1,oe=2,ae=3,J=4,Xe=5,He=6,No=7,ce=8,Qe=9,Eo=10,ve=11,we=[[X,.897,.665,.598,.67],[-1.962,.932,.701,.642,.68],[-1.75,.98,.805,.774,.718],[-1.44,.996,.882,.865,.751],[-1.17,.982,.906,.908,.766],[-1.055,.971,.915,.947,.767],[-.68,.945,.934,1.179,.724],[-.34,.94,.951,1.37,.678],[-.115,.942,.965,1.432,.665],[.2,.953,.985,1.45,.661],[.56,.976,1.009,1.41,.675],[.92,.997,1.029,1.338,.698],[1.26,1.009,1.041,1.245,.728],[1.58,1.008,1.041,1.155,.766],[1.916,.97,1.028,1.068,.816],[Q,.925,1.013,1.018,.857]];function he(L,P){let S=1;for(;S<we.length-1&&L>we[S][0];)S++;const l=we[Math.max(0,S-2)],d=we[S-1],n=we[S],b=we[Math.min(we.length-1,S+1)],p=n[0]-d[0],a=xe((L-d[0])/p),t=(n[P]-l[P])/(n[0]-l[0])*p,w=(b[P]-d[P])/(b[0]-d[0])*p;return N(d[P],n[P],a*a*(3-2*a))+a*(1-a)*((1-a)*t-a*w)}function Ke(L){const P=[],S=[],l=[],d=(e,f)=>Array.from({length:e+1},(o,r)=>f(r/e));function n(e,f,o,r){const x=Array.isArray(f)?f.length-1:f,c=Array.isArray(o)?o.length-1:o,k=P.length/3;for(let R=0;R<=x;R++)for(let I=0;I<=c;I++){const q=Array.isArray(f)?f[R]:R/x,B=Array.isArray(o)?o[I]:I/c;if(P.push(...r(q,B)),S.push(e),R&&I){const O=k+R*(c+1)+I,U=O-c-1;l.push(U-1,U,O,U-1,O,O-1)}}}const b=L?64:16,p=L?80:20,a=(e,f,o)=>n(e,f,1,(r,x)=>o(r)[x]),t=(e,f)=>e+(e===X?-.197:Ve)*(1-Math.pow(Math.abs(f),4)),w=e=>he(e,2),i=e=>.301-.055*(1-V(e,X,-1.83))+.068*V(e,-1.05,1.17)+.107*V(e,1.04,Q),y=e=>.141+.058*V(e,-.31,Q)+.081*V(e,1.8,Q),_=(e,f)=>(e<0?.061:-.045)*(1-V(f,y(e),i(e)+.14)),T=(e,f)=>{const o=1-V(Math.abs(Math.abs(e)-1.405),.08,.84),r=V(e,X,X+.21)*(1-V(e,Q-.16,Q)),x=-.046*(1-f)**2+(.022-.009*o)*Math.sin(Math.PI*f)+.0135*Math.sin(2*Math.PI*f)*(1-.8*o);return he(e,1)+r*x-.016*(1-r)*(1-f)},h=(e,f)=>T(e,xe((f-i(e))/(w(e)-i(e)))),C=(e,f,o,r=0)=>{const x=V(e,X,X+.16)*(1-V(e,Q-.16,Q)),c=1-xe((f-y(e))/(i(e)-y(e)));return[e+(1-x)*_(e,f),f,o*(h(e,f)-(.022+.032*x)*c*c+r)]},s=-1.09,D=-.053,M=e=>N(.532,.72,xe((e-X)/(s-X))),z=(e,f,o)=>{const r=f<.72?f/.72:(f-.72)/.28,x=he(e,1),c=w(e),k=he(e,3),R=he(e,4),I=V(e,-1.17,-.48)*(1-V(e,1.22,1.91)),q=k-.036*I+.006,B=f<.72?N(k,q,r*r):N(q,c,r)+(.009+.017*I)*Math.sin(r*Math.PI),O=f<.72?R*r:N(R,x,r),U=N(k,c,(O/x)**4),Z=M(e),ie=V(e,X,-1.72)*(1-V(e,-1.41,s))*(.036*V(f,Z-.04,Z+.075)*(1-V(f,Z+.075,1))-.012*V(f,.25,Z)*(1-V(f,Z,Z+.06))),ho=-.197*(1-(O/he(X,1))**4)*(1-xe((e-X)/.74))**4+Ve*(1-(O/he(Q,1))**4)*xe((e-1.48)/(Q-1.48))**4;return[e+ho,N(U,B,V(e,X,-1.36)*(1-V(e,1.6,Q)))+ie,o*O]},[j,m]=Te,u=[[X,j.x-j.well],[j.x+j.well,m.x-m.well],[m.x+m.well,Q]],g=[];for(const[e,[f,o]]of u.entries()){const r=L?e===1?32:11:e===1?9:3;if(g.push(...d(r,x=>[N(f,o,x),i(N(f,o,x))])),e<Te.length){const{x,r:c,well:k}=Te[e];g.push(...d(L?48:13,R=>{const I=Math.PI*R,q=x-k*Math.cos(I);return[q,Math.max(i(q),c+k*Math.sin(I))]}))}}for(const e of[-1,1]){n(pe,g,L?16:4,([o,r],x)=>C(o,N(r,w(o),x),e));for(const[o,r]of u){n(oe,L?20:5,6,(x,c)=>{const k=N(o,r,x);return C(k,N(y(k),i(k),c),e)});for(const x of[o,r])x!==X&&x!==Q&&n(oe,1,6,(c,k)=>{const R=C(x,N(y(x),i(x),k),e);return R[2]=N(e*.659,R[2],c),R});L&&a(ce,30,x=>[0,1].map(c=>{const k=N(o,r,x);return C(k,i(k)+.006*c,e,.002)}))}for(const o of[!1,!0])n(pe,L?32:7,L?14:4,(r,x)=>{const c=N(X,s,r),k=M(c);return z(c,o?N(k,1,x):k*x,e)});for(const[o,r,x]of[[s,D,We],[D,Q,pe]]){const c=(L?27:7)*(r===Q?2:1);n(x,c,L?14:4,(k,R)=>z(N(o,r,k),.72*R,e)),n(pe,c,L?10:3,(k,R)=>z(N(o,r,k),.72+.28*R,e))}const f=(o,r,x=.007)=>{const c=N(-.965,1.19,o),k=xe((c-.52)/.67),R=1-xe((c+.965)/.235),I=.107+.14*k**2+.829*R**3,q=.951-.163*V(c,-.84,.67)-.54*(.5*k+.5*k**2),B=z(c,.72+.28*N(I,q,r),e);return B[1]+=x*.63,B[2]+=x*e,B};if(n(We,b,L?6:2,(o,r)=>f(o,r)),L){for(const o of[0,1])a(ce,b,r=>[0,1].map(x=>f(r,o+(o?1:-1)*x*.043,.01)));a(No,b,o=>[0,1].map(r=>f(o,1.043+r*.016,.012))),a(oe,12,o=>[0,1].map(r=>f(.733-.045*o+r*.022,o,.012))),a(ce,30,o=>[0,1].map(r=>{const x=z(N(s,D,o),.72+.013*r,e);return x[1]+=.004,x}));for(const o of[s,D])a(ce,20,r=>[0,1].map(x=>{const c=z(o+(x-.5)*.017,r*.72,e);return c[1]+=.004,c}));for(const o of[-1,1])a(ve,36,r=>[0,1].map(x=>{const c=(o<0?-.93+.037*r:.342+.195*r+.016*Math.sin(r*Math.PI))+x*.014;return C(c,N(i(c),w(c)+.005,r),e,.005)})),a(ve,8,r=>[0,1].map(x=>{const c=(o<0?-.893:.537)+x*.014,k=z(c,.72+.28*N(o<0?.927:.756,1,r),e);return k[1]+=.003,k[2]+=.005*e,k}));a(Qe,8,o=>[0,1].map(r=>C(-1.881+.03*o+.011*r,.318+.185*o,e,.0035))),a(He,8,o=>[0,1].map(r=>{const x=N(2.002,Q,o);return C(x,i(x)+.013+.013*r,e,.004)})),a(oe,8,o=>[0,1].map(r=>C(-1.031+.097*o,.808+.033*r+.009*o,e,.006))),a(ve,8,o=>[0,1].map(r=>C(-1.025+.077*o,.816+.014*r+.01*o,e,.007))),a(ve,32,o=>[0,1].map(r=>{const x=N(X,s,o),c=z(x,M(x)-r*.014,e);return c[1]+=.002+.006*r,c})),a(ve,10,o=>[0,1].map(r=>{const x=N(X,-1.596,o);return C(x,.653+.159*o+.009*r,e,.004)}))}for(const{x:o,r,well:x}of Te){const c=(q,B,O)=>[o+q*Math.cos(B),r+q*Math.sin(B),e*O],k=(q,B,O)=>{const U=q*Math.PI,Z=o+B*Math.cos(U);return C(Z,Math.max(i(Z),r+B*Math.sin(U)),e,O)};a(pe,p,q=>[k(q,x-.001,-.003),k(q,x+.011,.001)]),a(oe,p,q=>[k(q,x-.011,-.012),k(q,x+.001,-.002)]),n(ce,p,1,(q,B)=>c(B*(x+.008),q*Math.PI,.715)),a(ce,p,q=>[c(x-.011,q*Math.PI,.71),k(q,x-.011,-.011)]);for(const q of[o-x,o+x])i(q)<r&&n(ce,1,1,(B,O)=>[q,N(i(q),r,O),e*N(.71,h(q,N(i(q),r,O)),B)]);const R=L?[[0,.727,oe],[.342,.727,ae],[.362,.743,ae],[.372,.768,ae],[.375,.799,ae],[.375,.904,ae],[.371,.931,ae],[.361,.948,ae],[.349,.959,ae],[.341,.958,ae],[.338,.955,oe],[.337,.962,J],[.332,.97,J],[.327,.972,J],[.321,.971,J],[.316,.973,J],[.258,.977,J],[.254,.976,J],[.251,.974,J],[.035,.983,J],[.01,.984,J],[0,.984,J]]:[[0,.728,oe],[.375,.728,ae],[.375,.948,ae],[.337,.961,ae],[.332,.972,J],[.254,.976,J],[.035,.983,J],[0,.984,J]],I=(q,B,O)=>{const U=c(B*r/.369,q*2*Math.PI,O);return U[1]=Math.max(1e-4,U[1]),U};for(let q=1;q<R.length;q++){const[B,O]=R[q-1],[U,Z,Me]=R[q];a(Me,p,ie=>[I(ie,B,O),I(ie,U,Z)])}}}for(const e of[!0,!1]){const f=e?X:Q,o=c=>e?.56+.076*Math.abs(c)**3:.91+.017*Math.abs(c)**2,r=(c,k,R=0)=>{const I=C(f,k,1);return[I[0]+t(f,c)-f+(e?-1:1)*R,k,I[2]*c]},x=(c,k,R,I,q,B=0,O=b,U=1)=>n(c,O,U,(Z,Me)=>{const ie=N(k,R,Z);return r(ie,N(I(ie),q(ie),Me),B)});if(x(oe,-1,1,()=>y(f),()=>i(f),0,b,6),x(pe,-1,1,()=>i(f),c=>o(c)-.022,0,b,L?9:3),x(pe,-1,1,c=>o(c)-.022,c=>o(c)+.022),x(pe,-1,1,c=>o(c)+.022,c=>N(he(f,3),w(f),Math.abs(c)**4)+.001),x(ce,-1,1,c=>o(c)-.022-.025*V(Math.abs(c),.69,.95),c=>o(c)+.021,.006),x(e?Xe:He,-.976,.976,c=>o(c)-.006,c=>o(c)+.01,.009),e){n(oe,b,6,(c,k)=>r((c*2-1)*N(.756,.666,k),N(.202,.303,k),.011)),x(ve,-.756,.756,()=>.194,()=>.203,.013);for(const c of[-1,1]){for(let k=0;k<5;k++)x(Xe,c*(.755+k*.04),c*(.789+k*.04),R=>o(R)-.032,R=>o(R)-.012,.011,4);x(Qe,c*.96,c*.98,k=>o(k)-.033,k=>o(k)+.005,.011,4)}if(L)for(let c=0;c<4;c++)x(ve,-.659,.659,()=>.218+c*.022,()=>.223+c*.022,.014)}if(L){let R=function(I,q,B){for(let O=0;O<I.length;O++)for(let U=0;U<15;U++)if(k[I[O]][U]==="1"){const Z=O*4-2*I.length+.5;n(ce,1,1,(Me,ie)=>r((e?1:-1)*(Z+U%3+Me)*q,c+B-(Math.floor(U/3)+ie)*q*1.52,.026))}};const c=e?.456:.62;n(oe,8,1,(I,q)=>r((I-.5)*.376,c+(q-.5)*.16,.015)),n(Eo,8,1,(I,q)=>r((I-.5)*.358,c+(q-.5)*.148,.022));const k={T:"111010010010010",X:"101101010101101","-":"000000111000000",2:"111001111100111",0:"111101101101111",6:"111100111101111",E:"111100110100111",A:"010101111101101",S:"111100111001111"};R("TX-2026",.011,.026),R("TEXAS",.004,.065)}n(oe,b,1,(c,k)=>{const R=r(2*c-1,y(f));return[N(f+_(f,y(f)),R[0],k),R[1],R[2]]})}n(oe,L?48:12,1,(e,f)=>{const o=N(X,Q,e);return[C(o,y(o),1)[0],y(o),(f-.5)*1.366]});for(const[e,f]of u)for(const o of[-1,1])n(oe,L?20:5,1,(r,x)=>{const c=N(e,f,r),k=C(c,y(c),o);return[k[0],k[1],N(o*.683,k[2],x)]});const v=new Ie;return v.setAttribute("position",new Ce(P,3)),v.setAttribute("finish",new Ce(S,1)),v.setIndex(l),v.computeVertexNormals(),v}const Oo=`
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
  }`;function Bo(L,P,S){const l={street:{value:null},hasStreet:{value:0}},d=new se({side:xo,vertexShader:Oo,fragmentShader:Go,uniforms:l}),n=new ne(Ke(!0),d);n.name="Cybercab • service road",P.add(n);const b=new qe(Ke(!1),d,15);b.name="Cybercab • staff lot";const p=new Fe;for(let a=0;a<15;a++)b.setMatrixAt(a,p.makeRotationY(a%4===1?Math.PI+.14:.14).setPosition(-207+14*a+3,0,-62));return L.add(b),Io(S,P,b,l)}const A=(L=0,P=0,S=0)=>new eo(L,P,S),le=2*Math.PI,ye=Y.clamp;function de(L){return()=>(L=Math.imul(1664525,L)+1013904223>>>0)/4294967296}function $(L,P,S=0,l=0,d=0){const n=new Ge;return n.name=P,n.position.set(S,l,d),L.add(n),n}function Uo(L,P){const S={box:new go,rod:new je(1,1,1,P?5:8,1,!0),drum:new je(1,1,1,P?16:36),cap:new so(1,P?12:28,P?6:12),scrub:new uo(1,0),cone:new je(.1,1,1,6)},l=[],d=[],n=new bo,b=A(0,1,0),p=A(),a=de(142);function t(_,T=0){const h=new Map;function C(u,g,v,e,f,o,r,x,c,k="steel"){const R=u+k;h.has(R)||h.set(R,{shape:u,mat:k,items:[]}),n.position.set(v,e,f),n.scale.set(o,r,x),c!=null&&c.isQuaternion?n.quaternion.copy(c):Array.isArray(c)?n.rotation.set(...c):n.rotation.set(0,c||0,0),n.updateMatrix(),h.get(R).items.push([n.matrix.clone(),new ze(g).multiplyScalar(.91+a()*.16)])}function s(...u){C("box",...u)}function D(u,g,v,e,f,o,r,x){C("drum",u,g,v,e,f,o,f,x,r)}function M(u,g,v,e=.1,f="rod",o){p.subVectors(v,g);const r=p.length();if(r<1e-4)return;const x=new vo().setFromUnitVectors(b,p.normalize());C(f,u,(g.x+v.x)/2,(g.y+v.y)/2,(g.z+v.z)/2,e,r,e,x,o)}function z(u,g,...v){for(let e=1;e<v.length;e++)M(u,A(...v[e-1]),A(...v[e]),g)}function j(u,g,v=1.05,e=12166007){const f=Math.ceil(u.distanceTo(g)/2.25);for(let o=0;o<=f;o++){const r=u.clone().lerp(g,o/f);s(e,r.x,r.y+v/2,r.z,.062,v,.062)}for(const o of[.51*v,v])M(e,u.clone().addScaledVector(b,o),g.clone().addScaledVector(b,o),.034)}function m(){for(const{shape:u,mat:g,items:v}of h.values()){const e=new qe(S[u],L[g],v.length);e.name=_.name+" / "+u+" "+g,v.forEach(([f,o],r)=>{e.setMatrixAt(r,f),e.setColorAt(r,o)}),e.castShadow=!T&&g!=="lamp",e.receiveShadow=g!=="lamp",_.add(e),T&&l.push({mesh:e,range:T})}h.clear()}return{box:s,rod:M,pipe:z,drum:D,part:C,rail:j,finish:m}}function w(_,T,h,C=1,s=0){d.push({x:_,y:T,z:h,size:C,kind:s})}function i(_,T=!1){for(const{mesh:h,range:C}of l){if(T){h.visible=!1;continue}let s=h.parent;for(p.set(0,0,0);s;)p.add(s.position),s=s.parent;h.visible=p.distanceTo(_.position)<C}}return{batch:t,lamp:w,lamps:d,low:P,lod:i,detail:(_,T)=>l.push({mesh:_,range:T}),materials:L,dispose(){Object.values(S).forEach(_=>_.dispose())}}}function Vo(L){const P=L.renderer,S=new oo(L.quality==="low"?64:128,{type:ke}),l=new ro(.1,175,S),d=new wo(P),n=new Map,b={a:{value:null},b:{value:null},phase:{value:0}},p=new ne(new ge(2,2),new se({uniforms:b,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D a,b; uniform float phase; void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),phase);}"}));p.frustumCulled=!1;const a=new no;let t;function w(y,_,T){if(!n.has(y)){T?l.position.copy(T):l.position.setScalar(0),l.update(P,_);const h=d.fromCubemap(S.texture);h.texture.name="Gulf / "+y,n.set(y,h)}return n.get(y).texture}function i(y,_,T){if(t&&b.a.value===y&&b.b.value===_&&b.phase.value===T)return t.texture;t||(t=new Ne(y.image.width,y.image.height,{type:ke,depthBuffer:!1}),t.texture.mapping=yo);const h=P.getRenderTarget();b.a.value=y,b.b.value=_,b.phase.value=T;try{P.setRenderTarget(t),P.render(p,a)}finally{P.setRenderTarget(h)}return t.texture}return{take:w,dissolve:i,has:y=>n.has(y),dispose(){for(const y of n.values())y.dispose();S.dispose(),d.dispose(),t==null||t.dispose(),p.geometry.dispose(),p.material.dispose()}}}function Wo(){const P=new Uint8Array(1048576),S=de(190871),l=Float32Array.from({length:512*512},S);function d(b,p,a){let t=b/a,w=p/a;const i=t|0,y=w|0,_=512/a-1;t-=i,w-=y,t=t*t*(3-2*t),w=w*w*(3-2*w);const T=y*512,h=(y+1&_)*512,C=i+1&_;return((1-t)*l[T+i]+t*l[T+C])*(1-w)+w*((1-t)*l[h+i]+t*l[h+C])}for(let b=0;b<512;b++)for(let p=0;p<512;p++){const a=(p+b*512)*4;P[a]=255*l[a/4],P[a+1]=255*d(p,b,8),P[a+2]=255*(.45*d(p,b,32)+.26*d(p,b,16)+.15*d(p,b,8)+.09*d(p,b,4)+.05*d(p,b,2)),P[a+3]=255*d(p,b,2)}const n=new Po(P,512,512);return n.wrapS=n.wrapT=Do,n.generateMipmaps=!0,n.minFilter=ao,n.magFilter=to,n.needsUpdate=!0,n}const Ze={blue:[[.86,-.095,.5],1850468,6848157,16758917,.29,.39,.83,4806512,.27],dawn:[[.86,.036,.5],4750248,16759436,16768187,2.85,.94,.22,8423321,1.19],day:[[.58,.79,-.35],3301783,12899546,16774108,3.55,.89,0,8427946,.41],dusk:[[-.91,.079,.41],3422560,16484450,16755828,1.98,.46,.87,6053492,1.7],night:[[.86,-.29,.5],527640,2500916,10205427,.14,.065,1,1911096,.004]},Le=`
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
`,Xo=Le+`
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
    c+=workLight*(vec3(.012,.018,.032)+vec3(1.27,1.54,1.87)*white*exp(-abs(d.y+.11)*2.6)
       +vec3(.8,.46,.24)*amber*exp(-abs(d.y+.3)*3.));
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
}`;function Ho(L,P){const S=Wo(),{renderer:l}=L,d={};for(const g of["solar","shore","zenith","sunlight","airTint","clockTime","cloudTime","sunPower","workLight","haze","night","capture","field"])d[g]={value:0};d.field.value=S;const n=new ne(new so(1,32,16),new se({side:Mo,depthWrite:!1,uniforms:d,vertexShader:`varying vec3 ray;
    void main(){ray=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;}`,fragmentShader:Xo}));n.name="Gulf sky",n.frustumCulled=!1,n.renderOrder=50,P.add(n);const b=new zo,p=new So(13097197,9012346);b.castShadow=L.profile.shadows,b.shadow.mapSize.setScalar(Math.min(2048,L.profile.shadowMap)),Object.assign(b.shadow.camera,{left:-130,right:130,bottom:-130,top:130,near:10,far:610}),b.shadow.camera.updateProjectionMatrix(),b.shadow.normalBias=.19,b.shadow.bias=-23e-5,b.shadow.autoUpdate=!1,b.target.position.set(-38,53,0),P.add(p,b,b.target);const a=[];function t(g,v,e,f,o,r){const x=new ko(14675455,0,175,r,.83,2);x.position.set(g,v,e),x.target.position.set(0,f,0),P.add(x,x.target),a.push({light:x,power:o})}t(29,23,-35,103,12600,.39),L.quality!=="low"&&t(-18.86,59,-7.26,42,1350,.56);const w=A(),i=Vo(L),y=new io;y.add(n.clone());let _,T,h,C;function s(g){g!==T&&(T&&T.environment===_&&(T.environment=h),T=g,T&&(h=T.environment,T.environment=_))}const D=Object.fromEntries(Object.entries(Ze).map(([g,[v,e,f,o,r,x,c,k,R]])=>[g,{solar:A(...v).normalize(),shore:new ze(f),zenith:new ze(e),sunlight:new ze(o),airTint:new ze(k),sunPower:r,workLight:c,haze:R,night:g==="night"?1:g==="blue"?.55:0,ambient:x}]));for(const g of["solar","shore","zenith","sunlight","airTint"])d[g].value=D.night[g].clone();function M(g,v=g,e=0){for(const f of["solar","shore","zenith","sunlight","airTint"])d[f].value.copy(g[f]).lerp(v[f],e);d.solar.value.normalize();for(const f of["sunPower","workLight","haze","night"])d[f].value=Y.lerp(g[f],v[f],e);p.intensity=Y.lerp(g.ambient,v.ambient,e)}function z(g){i.has(g)||M(D[g]||D.dawn),d.capture.value=g==="space"?2:1;try{return i.take(g,y)}finally{d.capture.value=0}}function j(g){const v=Y.clamp(g,0,1),e=z("space");return v<=0?e:i.dissolve(e,z("dawn"),v)}function m(g){if(C===g)return!1;C=g;let v=g,e=g,f=0;if(typeof g=="number"){const c=Y.clamp(g,0,1);v=c<.6?"night":"blue",e=c<.6?"blue":"dawn",f=c<.6?c/.6:(c-.6)/.4}else!Object.hasOwnProperty.call(Ze,g)&&g!=="space"&&(v=e="dawn");const o=_;_=f<=0?z(v):f>=1?z(e):i.dissolve(z(v),z(e),f),M(D[v]||D.dawn,D[e]||D.dawn,f);for(const{light:c,power:k}of a)c.intensity=k*d.workLight.value**2;const r=d.solar.value,x=typeof g=="number"||g==="night"||g==="blue"?D.dawn.solar:r;return b.shadow.intensity=.84*Y.smoothstep(r.y,.001,.036),w.equals(x)||(w.copy(x),b.shadow.needsUpdate=!0),b.position.copy(b.target.position).addScaledVector(x,310),b.color.copy(d.sunlight.value),b.intensity=d.sunPower.value,T&&T.environment===o&&(T.environment=_),!0}function u(g,v=g){d.clockTime.value=g,d.cloudTime.value=v;let e=P;for(;e.parent;)e=e.parent;e.isScene&&s(e)}return{u:d,sun:b,update:u,aloft:j,setTimeOfDay:m,attach:s,probes:i,get environment(){return _},dispose(){s(null),i.dispose(),S.dispose(),b.shadow.dispose()}}}function Qo(L){const P=`varying vec3 vSite; varying vec2 vRolled;
`,S=`
    vec4 site=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      site=instanceMatrix*site;
    #endif
    // Keep galvanizing, oxide trails and worn edges fixed to the local
    // steelwork when the traveller lifts or either catch arm turns.
    vRolled=vec2(site.x*.87+site.z*.63,site.y);
    vSite=(modelMatrix*site).xyz;`;function l(d,n,b){const p=new Co({roughness:d,metalness:n,fog:!1});return p.customProgramCacheKey=()=>b,p.onBeforeCompile=a=>{Object.assign(a.uniforms,L),a.vertexShader=P+a.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+S),a.fragmentShader=P+Le+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec3 p=vSite;
          vec2 st=vRolled;
          vec4 grit=texture2D(field,st*vec2(.047,.008));
          float marks=grit.g*.44+grit.b*.32+grit.r*.24;
          diffuseColor.rgb*=.71+marks*.57;
          roughnessFactor=clamp(roughnessFactor+(marks-.5)*.34,.09,.98);
          ${b==="frost"?`
            float level=19.+6.*sin(floor((p.x+184.)/16.)*4.1);
            float frostGrain=texture2D(field,st*vec2(.024,.032)).b;
            float rime=smoothstep(.24,.79,.68*frostGrain+.32*grit.b+.17*(grit.g-.5)+clamp((level-p.y)*.038,-.19,.21));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.855,.89),rime);
            roughnessFactor=mix(roughnessFactor,.78,rime);
            `:b==="steel"?`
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
`+(b==="frost"?"metalnessFactor*=1.-.96*rime;":"")).replace("#include <opaque_fragment>",`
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
            // Work lamps at the service decks rake the webs rather than
            // flattening every vertical object to the same grey silhouette.
            float mast=1.-smoothstep(7.9,15.,length(p.xz+vec2(25.,0.)));
            float deck=mod(p.y-13.,7.75);
            float spill=exp(-abs(deck-1.04)*.95);
            float inner=1.-smoothstep(4.1,7.32,max(abs(p.x+25.),abs(p.z)));
            // The web under each landing is shaded by the deck above it.
            float occlusion=mast*(.4*inner+.36*smoothstep(6.,7.75,deck));
            outgoingLight*=1.-occlusion;
            vec3 maintenance=mix(vec3(1.,.55,.19),vec3(.49,.73,1.),step(.0,p.x+25.));
            local+=mast*maintenance*(.13+spill*1.75);
            outgoingLight+=workLight*diffuseColor.rgb*local*(.18+.82*facing)*(1.-occlusion);
            // Narrow specular reflections from lamps facing the tower.
            // Preserve contrast in the steel rather than bleaching the webs.
            vec3 reflectDir=reflect(normalize(p-cameraPosition),worldNormal);
            float keyGlint=pow(max(0.,dot(reflectDir,normalize(vec3(.61,.44,-.67)))),16.);
            float returnGlint=pow(max(0.,dot(reflectDir,normalize(vec3(-.35,-.23,.92)))),22.);
            vec3 streak=vec3(.53,.72,1.)*keyGlint+vec3(.84,.59,.34)*returnGlint;
            outgoingLight+=workLight*streak*tower*metalnessFactor*(1.-roughnessFactor)*1.54;
            if(tower>.1){
              float beam=pow(max(0.,dot(worldNormal,normalize(vec3(.32,.07,-1.)))),18.);
              outgoingLight+=workLight*lum*tower*beam*(.023+.47*falloff);
            }
          } else {
            float high=clamp(p.y/55.,0.,1.);
            vec3 bounce=mix(vec3(.87,.826,.78),vec3(.77,.873,1.),high);
            outgoingLight=outgoingLight*.17+diffuseColor.rgb*(.29+.62*facing)*bounce*(.54+high*.61);
            // Cold light from the roof slots and a weaker amber floor return.
            float bayX=abs(p.x+4800.);
            float bayZ=abs(p.z+60.);
            float panel=smoothstep(34.8,35.18,bayX)+smoothstep(46.79,47.16,bayZ);
            panel=min(1.,panel);
            float span=bayX>34.8?p.z+60.:p.x+4800.;
            float corrugation=cos(span*6.2831853);
            float ribs=abs(mod(span,10.)-5.);
            float slot=1.-smoothstep(.06,.58,fwidth(span));
            float pool=exp(-abs(mod(p.y-12.68,26.)-1.)*.53);
            float apron=smoothstep(.4,17.,p.y);
            outgoingLight*=1.-panel*(.32*(1.-smoothstep(.25,2.4,ribs))+.064*slot*corrugation+.26*(1.-apron));
            outgoingLight+=diffuseColor.rgb*vec3(.46,.56,.7)*pool*smoothstep(28.,35.,bayX)*(.65-.35*cos(span*.62832));
            outgoingLight+=diffuseColor.rgb*vec3(.125,.066,.026)*(1.-apron)*(1.-panel);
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
        `)},p}return{steel:l(.57,.46,"steel"),frost:l(.31,.64,"frost"),bare:l(.265,.89,"bare"),lamp:new co({color:new ze(3.1,3.52,4.2)})}}const F=6448746,E=10067355,G=3159097,fe=2302760,De=8736821,me=14260808,te=12040627,Oe=8946554,po=20,ue=-25,Ko=-17.35,$e=15.5,K=[-1,1];function Zo(L,P){const S=$(L,"OLIT",ue),l=P.batch(S),d=P.batch(S,580);l.box(Oe,0,6.3,0,15.4,12.6,15.4);for(const s of K){l.box(G,0,4,s*7.72,8,7,.16);for(let D=0;D<13;D++)d.box(F,0,.85+.51*D,s*7.83,7.85,.08,.12);for(let D=-3;D<=3;D++)d.box(7565161,D*2.18,10.25,s*7.71,.05,4.6,.06);d.box(E,0,7.65,s*8,8.9,.23,.88);for(const D of[-5.7,5.7])d.box(G,D,.54,s*7.78,.59,1.08,.57),d.box(me,D,1.02,s*7.78,.62,.18,.59);for(const D of K){const M=s*6.45,z=D*6.45;l.box(F,M,76,z,1.25,128,1.25),l.box(E,M+s*.63,76,z,.12,128,1.42),l.box(F,M,13.2,z,1.9,2.1,1.9);for(let j=0;j<=8;j++)l.box(G,M,13+$e*j,z,1.53,.74,1.53)}l.box(G,7.3,76,s*5.94,.7,130,.88),l.box(E,7.72,76,s*5.94,.14,130,.33),l.pipe(E,.14,[8.08,9,s*6.28],[8.08,141,s*6.28]),l.pipe(G,.11,[7.97,9,s*5.54],[7.97,141,s*5.54])}l.box(G,-3.7,75,-2.4,3.2,125,4.55);for(let s=0;s<11;s++){const D=-4.7+s*.89,M=s%3===0?.38:.21;l.pipe(s%4===0?G:te,M,[-9,3+s*.44,D],[-5.8,3+s*.44,D],[-5.8,135,D]);for(let z=0;z<16;z++)d.box(G,-5.8,14+z*7.75,D,.92,.21,.91)}for(let s=0;s<8;s++){const D=13+$e*s;for(let M=0;M<4;M++){const z=(j,m,u=6.46)=>[A(j,D+m,u),A(-u,D+m,j),A(-j,D+m,-u),A(u,D+m,-j)][M];l.rod(F,z(-6.45,0),z(6.45,0),.38),l.rod(E,z(-6.45,7.75),z(6.45,7.75),.21);for(const j of K)l.rod(F,z(j*6.45,.1),z(0,7.75),.36),l.rod(F,z(0,7.75),z(j*6.45,15.4),.36),d.rod(G,z(j*6.45,7.75),z(j*3.22,11.6),.105),d.rod(E,z(j*6.45,7.75),z(j*3.22,3.9),.105);for(const j of[0,7.75]){const m=z(0,j,5.32);l.box(s%3?F:G,m.x,m.y,m.z,12,.31,2.24,M*Math.PI/2),d.rail(z(-5.85,j+.18,6.67),z(5.85,j+.18,6.67),1,E)}}for(let M=0;M<4;M++){const z=D+M*3.875,j=M%2?1:-1;l.rod(G,A(-3,z,j*3),A(-3,z+3.875,-j*3),.61,"box"),d.rod(E,A(-2.5,z+1,j*3),A(-2.5,z+4.875,-j*3),.065)}for(const M of K){const z=D+(s%3===0?7.35:-.55);l.box(F,0,D+7.75,M*6.47,1.34,1.48,.81),l.box(F,6.47*M,D+7.75,0,.81,1.48,1.34),d.box(E,4.61,z+.42,M*7.39,4.08,.16,1.78),d.rail(A(2.6,z+.51,M*8.21),A(6.62,z+.51,M*8.21),1.1,F);for(const j of[2.72,6.54])d.rod(F,A(j,z-1.32,M*6.12),A(j,z+.34,M*8.1),.09);l.box(fe,6.12,z,M*6.99,1.28,.65,.48),s!==1&&s!==5&&P.lamp(ue+6.14,z,M*7.26,s%3===0?3.5:1.56,1),M===1&&s%2===0&&P.lamp(ue-4,D+2,M*4,1.46,0),M<0&&s!==3&&P.lamp(ue-7.3,D-.5,M*5.5,1.3,0)}}l.box(G,0,137.1,0,14.45,1,14.45);for(const s of K)l.box(F,2.5,139.2,s*5.6,11,2.9,2.7),l.drum(fe,7.48,139.55,s*5.84,1.37,1.96,void 0,[Math.PI/2,0,0]),d.rail(A(-7,137.6,s*7),A(7,137.6,s*7)),P.lamp(ue+7,141,s*6,1.94,2);l.box(F,-3,139.5,0,6.8,4.5,9),l.box(E,-3,141.9,0,7,.32,9.4),l.pipe(E,.16,[-5,142,3],[-5,146,3]),P.lamp(ue-5,146,3,2.35,2),l.box(me,-5,143,-3,1,3.5,1),l.box(me,-.2,144.2,-3,14,.54,.53),l.rod(G,A(-5,145.6,-3),A(6.4,144.4,-3),.07),l.rod(G,A(6.6,144,-3),A(6.6,141.7,-3),.046),l.finish(),d.finish();const n=$(S,"Carriage",Ko-ue),b=P.batch(n);for(const s of K){b.box(G,1.12,-3,s*6.05,2.14,12,1.82),b.box(F,2.15,-3,s*6.05,.31,11.4,2.15);for(const D of[-8,-6.6,.8,2])b.drum(E,.45,D,s*6.05,.6,2.2,void 0,[Math.PI/2,0,0]),b.drum(fe,.45,D,s*6.05,.35,2.44,void 0,[Math.PI/2,0,0]);b.rod(F,A(.98,-8,s*5.7),A(3.3,-1,s*5.7),.65)}for(const s of[-6.7,.25])b.box(F,1.6,s,0,2.54,1.24,12.4),b.box(G,1.6,s+.66,0,3.12,.24,12.9);for(const s of K){for(let D=0;D<3;D++)b.rod(E,A(.94,-6.16,s*(1.6+D*.53)),A(.94,.32,s*(1.6+D*.53)),.19);b.rod(G,A(2,-6.43,0),A(2,.14,s*5.56),.4),b.box(me,2.4,-5.66,s*6.09,.22,.52,1.99)}b.finish();const p=$(n,"Slew",2.55),a=K.map(s=>{const D=$(p,s===1?"South arm":"North arm",0,0,s*4.85),M=P.batch(D),z=P.batch(D,490);M.drum(G,0,-1,0,1.29,5.8),M.drum(E,0,1.98,0,1.06,.26);const j=(u,g,v)=>A(u*4.15,v?-4.78+u*.47:-.5,s*(g?3.62-u*.41:0));for(let u=0;u<=7;u++)for(let g=0;g<2;g++)M.rod(F,j(u,g,0),j(u,g,1),.295,"box","bare"),M.rod(F,j(u,0,g),j(u,1,g),.244,"box","bare"),u!==7&&(M.rod(E,j(u,g,u%2),j(u+1,g,1-u%2),.154,"rod","bare"),M.rod(G,j(u,u%2,g),j(u+1,1-u%2,g),.103));const m=P.batch($(D,"Stand-in chords"));for(let u=0;u<2;u++)for(let g=0;g<2;g++)m.rod(F,j(0,u,g),j(7,u,g),u?.46:.37,"box");m.finish(),M.box(G,15,-.31,s*.21,28.5,.42,.89),M.box(te,15,-.049,0,28.6,.098,.51);for(const u of[6,11,19,25]){M.box(F,u,.1,s*.98,2.6,.7,1.18),M.box(me,u,.47,s*.98,1.2,.12,.82),z.rod(E,A(u-.9,.18,s*.92),A(u+1,.18,s*.92),.17),z.box(G,u,.126,s*1.586,2.36,.48,.088),z.box(te,u,.119,s*1.651,1.69,.201,.061);for(const g of K)z.box(F,u+g*.96,.118,s*1.662,.174,.391,.103),z.box(G,u+g*.444,.539,s*.98,.097,.045,.73)}M.box(G,28.9,-.61,s*.35,.48,1.33,1.72),M.box(me,29.16,-.67,s*.35,.13,.72,1.68),z.pipe(E,.092,[2,-1.38,s*3.52],[22,-1.38,s*1.67],[28,-.85,s*.9]);for(let u=0;u<7;u++){const g=1.1+u*4.1;z.box(F,g,-.34,s*.51,.22,.49,1.54),z.box(fe,g,.09,s*.61,.47,.18,.49);const v=3.62-g*.41/4.15;z.box(G,g,-.91,s*(v+.055),.176,.97,.258),z.box(u%3===0?me:E,g,-1.152,s*(v+.176),.19,.334,.086)}for(const u of[0,.47])z.pipe(te,.1,[1.5,-2.88,s*(1.38+u)],[8.3,-2.14,s*(1.38+u)],[19,-1.7,s*(.89+u)]);return M.finish(),z.finish(),D}),t=$(S,"Ship QD hinge",6.75,po+75.3,7.9),w=P.batch(t),i=A(12.6,0,-7.9);w.drum(F,0,-1,0,1.58,7.55);for(const s of K){const D=(M,z)=>i.clone().multiplyScalar(M/5).add(A(s*.65,z,s*1.1));for(const M of[-2,.6])w.rod(F,D(0,M),D(5,M),.35);for(let M=0;M<5;M++)w.rod(E,D(M,M%2?-2:.6),D(M+1,M%2?.6:-2),.24);w.rod(te,D(0,-.4),D(5,-.4),.34)}w.box(G,12.1,-.7,.58-7.9,2.35,3.3,3.96);for(const s of K){const D=-7.32+s*2.019;w.box(F,12.1,-.7,D,2.13,3.1,.09),w.box(fe,12.1,-.7,D+s*.08,1.71,2.74,.076);for(let M=0;M<6;M++)w.box(M===0?me:E,12.1,-1.81+M*.447,D+s*.145,1.64,.115,.144);for(const M of[11.17,13.03])for(let z=-1.99;z<.85;z+=.696)w.box(G,M,z,D+s*.06,.112,.097,.1)}for(const s of[-1,0,1]){const D=s*.6;w.pipe(te,.14,[.4,-2.3,D],[3,-2.75,-1.84+D],[9,-2.75,-5.46+D],[12,-1.74,-7.4+D]),w.box(E,12.1,-.72,-7.24+D,2.42,3.35,.11)}w.finish();const y=$(t,"QD plate",12.65,0,-7.9),_=P.batch(y);_.box(E,0,0,0,1.45,2,2.48);for(const s of K)_.drum(G,.68,0,s*.56,.44,.18,void 0,[0,0,Math.PI/2]);_.finish();const T={height:57,open:.55,swing:0};function h({height:s=T.height,open:D=T.open,swing:M=T.swing}={}){T.height=n.position.y=ye(s,22,134),T.open=ye(D,0,1),T.swing=p.rotation.y=ye(M,-1.32,1.32),a.forEach((z,j)=>z.rotation.y=-K[j]*T.open*.82)}function C(s={}){const D=ye(typeof s=="number"?s:s.open??s.swing??(s.connected===!1?1:0),0,1);y.position.x=12.65-1.4*ye(D*5,0,1),t.rotation.y=-1.57*Y.smoothstep(D,.19,1)}return h(),C(),{tower:S,setChopsticks:h,setQDArm:C,arms:a,carriage:n,qdArm:t}}function $o(L,P){const S=$(L,"OLM / Pad 1"),l=P.batch(S),d=P.batch(S,375),n=(p,a,t)=>A(Math.sin(p)*a,t,Math.cos(p)*a);function b(p,a,t,w,i,y=48,_=l){for(let T=0;T<y;T++){const h=le*T/y,C=n(h,p,a);_.box(i,C.x,a,C.z,2*p*Math.tan(Math.PI/y)*1.006,w,t,h)}}l.drum(fe,0,.19,0,13.2,.38),l.drum(F,0,.46,0,8,.3);for(let p=-12;p<=12;p++){const a=Math.sqrt(160-p*p);l.box(Math.abs(p)<6?3881271:5524807,p,.64,0,.96,.22,2*a);for(let t=-a+.4;t<a;t+=.76)d.box(fe,p,.76,t,.15,.03,.21)}for(let p=0;p<6;p++){const a=le*(p+.5)/6,t=n(a,10,1.18);l.box(Oe,t.x,1.18,t.z,5.8,2.36,6.1,a),l.rod(6182480,t,n(a,7.8,15.9),2.18,"drum"),l.rod(G,n(a,9.7,3.15),n(a,7.78,16.1),2.27,"drum"),l.rod(F,n(a,9.9,2.37),n(a,9.69,3.18),2.42,"drum");for(let i=0;i<6;i++){const y=3.52+i*1.87,_=9.7-(y-3.15)*.148;d.rod(i%2?4340790:3421495,n(a,_,y),n(a,_-.032,y+.19),2.315,"drum");for(const T of K){const h=a+T*.095;d.rod(F,n(h,_+2.28,y),n(h,_+2.25,y+.18),.284,"drum")}}const w=n(a,9.81,2.44);for(let i=0;i<16;i++){const y=n(i*le/16,2.61,0).add(w);d.box(G,y.x,2.43,y.z,.39,.13,.38,a),d.drum(De,y.x,2.58,y.z,.118,.25)}for(let i=0;i<4;i++){const y=4.3+i*1.94;d.rod(i%2?E:F,n(a-.21,9.67,y),n(a-.28,9.2,y+.9),.135),d.rod(G,n(a-.28,9.2,y+.9),n(a-.21,9.67,y+1.94),.135)}for(const i of K){l.rod(te,n(a+i*.095,12,1.95),n(a+i*.112,10,15.22),.19);const y=a+i*.112;for(const T of[3.4,6.5,9.6,12.7]){const h=12-.152*(T-1.95);d.rod(7760993,n(y,h,T),n(y,h-.08,T+.54),.276,"drum"),d.rod(G,n(y,h-.03,T+.21),n(y,h-.055,T+.36),.31,"drum")}d.rod(5327169,n(a+i*.155,11.84,3),n(a+i*.155,10,14),.075);for(let T=0;T<11;T++){const h=3.26+T*.94,C=9.69-(h-3.15)*.148,s=n(a+i*.172,C+1.56,h);d.box(8351841,s.x,h,s.z,.129,.106,.21,a)}const _=n(a+i*.28,10.2,.91);l.box(F,_.x,.93,_.z,1.88,.45,4,a+i*.28),d.rod(E,n(a+i*.28,12,1.35),n(a+i*.28,8.3,1.35),.23)}P.lamp(t.x,13.35,t.z,1.68,p%2)}b(7.15,16.91,4.34,4.7,4933959),b(7.2,14.3,5.09,.67,fe),b(7.2,19.47,4.18,.49,7433833);for(let p=0;p<24;p++){const a=le*p/24,t=(w,i,y,_,T,h,C=l)=>{const s=n(a,w,i);C.box(h,s.x,i,s.z,y,_,T,a)};t(5.95,19.88,1.06,.45,1.54,G),t(5.61,20.31,.83,.74,.72,F),t(6.41,20.18,.64,.47,1.74,E),t(9.56,16.88,1.76,3.64,.7,p%5===0?De:F),t(9.97,17,.92,1.25,.18,G,d),t(10.13,14.87,.17,1.73,.18,te,d),t(6.75,13.56,.42,1.06,4.4,F),t(10.98,14.78,.077,1.07,.082,E,d),t(7.31,12.99,.86,.14,4.84,4472377,d),t(5.12,15.96,.96,2.74,.39,4471349,d),d.rod(F,n(a,8,13.49),n(a,10.81,14.12),.139),d.rod(De,n(a,5.2,13.8),n(a,9.5,13.1),.112),d.rod(E,n(a,10.1,15.14),n(a,10.1,18.84),.085)}for(let p=0;p<20;p++){const a=p*le/20,t=n(a,5.46,21.27),w=n(a,4.96,22.32);l.box(G,t.x,t.y,t.z,.36,2.16,.45,a),l.box(F,w.x,w.y,w.z,.31,.192,1.08,a)}b(10,18.91,.33,.29,fe),b(10.05,15.67,.22,.21,E),b(10.5,14.17,1.31,.16,F),b(8.66,13.14,.23,.23,De,48,d),b(9.39,13.61,.29,.33,7761252,48,d);for(const p of[14.74,15.26])b(11,p,.085,.085,te,48,d);for(const p of K)l.pipe(F,.43,[-29,2,p*10],[-12,2,p*10],[-9,2,p*7],[-6,14,p*7]);return l.box(F,-10.7,17,0,3.8,6.1,5.38),l.finish(),d.finish(),S}function Yo(L,P){const S=$(L,"Tank farm",-133,0,16),l=P.batch(S),d=P.batch(S,700),n=[],b=de(456),p=(a,t,w)=>{n.push(A(a-133+.68,t,w+16)),l.pipe(E,.21,[a,t-5,w],[a,t,w],[a+.68,t,w]),l.box(G,a,t-1.25,w,.67,.45,.61)};l.box(Oe,0,.5,0,111,1,91);for(let a=0;a<6;a++){const t=-43+a*16,w=17+a%2*2,i=a<2?24:30;l.drum(G,t,2,w,6.68,2.3),l.drum(13883350,t,i/2+3,w,6.22,i,"frost"),l.part("cap",13553612,t,i+3,w,6.21,1.51,6.21,0,"frost"),l.drum(F,t,i+4.63,w,1.56,.31);for(let y=0;y<=4;y++)l.drum(y%2===0?E:te,t,3.05+y*i/4,w,6.29,.17);for(let y=0;y<22;y++){const _=y*le/22;d.rod(E,A(t+5.8*Math.sin(_),i+3,w+5.8*Math.cos(_)),A(t+5.8*Math.sin(_),i+4.84,w+5.8*Math.cos(_)),.068),d.rod(E,A(t+5.8*Math.sin(_),i+4.84,w+5.8*Math.cos(_)),A(t+5.8*Math.sin(_+le/22),i+4.84,w+5.8*Math.cos(_+le/22)),.061)}for(let y=0;y<4;y++){const _=t+y*.59-1,T=t+[-1.3,-.45,.403,1.28][y];l.pipe(y===0?F:te,.154,[_,1,4],[_,2.3,5.9],[T,2.3,w-7.7],[T,3.62,w-6.38],[T,i-1.58,w-6.38]);for(let h=5;h<i-2;h+=4)d.box(F,T,h,w-6.38,.365,.17,.38),y||d.box(F,t,h,w-6.66,3.85,.149,.095)}for(const y of K){d.pipe(E,.12,[t+y*1.35,1,w+6.46],[t+y*1.35,i+3.55,w+6.46],[t+y*1.35,i+4.7,w+2]);for(let _=2;_<i+3;_+=3)d.box(F,t,_,w+6.36,3.23,.16,.59)}p(t+.3,i+6,w),P.lamp(t-133,i+4.8,w+10,1.48,1),P.lamp(t-133,6,21,2.29,0)}for(let a=0;a<12;a++){const t=-46+a*8,w=-24;l.drum(13553866,t,5,w,3.19,24,"frost",[Math.PI/2,0,0]);for(const i of K)l.part("cap",te,t,5,w+i*12,3.19,3.19,1.65,0,"frost"),l.box(F,t,2,w+i*7,5,2.25,1.22),l.drum(E,t,5,w+i*7,3.24,.26,void 0,[Math.PI/2,0,0]);for(let i=0;i<3;i++){const y=t+i*.69;l.pipe(i===1?E:F,.193,[y,5,-11],[y,5,-7+i],[y,1,-7+i]),l.box(i===2?De:G,y,3.3,-7+i,.61,.54,.56)}a%3===0&&p(t,11,-9),P.lamp(t-133,9.2,-22,1.5,a%2)}for(let a=0;a<14;a++){const t=a*.65-3,w=a%3*.94+2.45;l.pipe(a%4===0?G:te,.24,[-54,w,t],[81,w,t],[85,w,t-5],[101,w,t-5]);for(let i=-50;i<=96;i+=7)d.box(F,i,w,t,.26,.63,.65)}for(let a=-54;a<100;a+=7){for(const t of[-3.68,5.91])l.box(F,a,2.5,t,.31,5,.4);l.box(E,a,4.99,1,.41,.36,10.17),l.box(G,a,1.72,1,.35,.36,10.17)}for(let a=0;a<45;a++){const t=-54+b()*109;l.box(a%4?E:G,t,2.85,29+b()*13,1+b()*4,1+b()*6,2+b()*5)}return l.finish(),d.finish(),{tankFarm:S,ventPoints:n}}function Jo(L,P){const S=document.createElement("canvas");S.width=S.height=P.low?512:1024;const l=S.getContext("2d"),d=S.width/512;l.scale(d,d),l.translate(320,192),l.fillStyle="#fff",l.fillRect(-320,-192,512,512);function n(h,C,s,D,M=.58){l.save(),l.translate(h,C),l.scale(s,D);const z=l.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,"rgba(0,0,0,"+M+")"),z.addColorStop(.47,"rgba(0,0,0,"+M*.75+")"),z.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=z,l.fillRect(-1,-1,2,2),l.restore()}n(0,0,24,24,.83),n(-25,0,20,20,.82);for(let h=-1;h<=8;h++)n(49-42*h,h%2?67:-56,14,8),n(49-42*h,-77,3,3);const b=$(L,"Pipe sleepers • yard equipment"),p=P.batch(b),a=P.batch(b,620),t=de(17421),w=9537919,i=10395545,y=3750713,_=11425839;for(const[h,C,s,D]of[[-52,40,27,14],[43,26,18,14],[-78,-34,13,21],[-213,12,20,55],[-116,73,63,9],[18,-53,24,8]]){p.box(w,h,.24,C,s,.48,D),n(h,C,s*.85,D*.89);const M=Math.ceil(s*D/23);for(let z=0;z<M;z++){const j=h+(t()-.5)*(s-3),m=C+(t()-.5)*(D-3),u=1.44+t()*3;if(z%5===1)p.drum(i,j,1.13+u*.5,m,1.05,u),p.drum(y,j,.8,m,1.12,.68),p.drum(y,j,u+1.18,m,.41,.38);else{const g=[6777189,13551287,8619394,10123354][z%4];p.box(g,j,.52+u*.38,m,2.02,u*.76,2.86),a.box(y,j,.55+u*.64,m+1.47,1.32,.42,.082),a.box(i,j,.57+u*.76,m,2.23,.14,3.01)}}for(const z of[-1,1]){for(let j=0;j<4;j++)p.box(j!==0?i:y,h,1.1+j*.47,C+z*D*.5,s+.7,.29,.31);for(let j=0;j<s;j+=5)p.box(y,h-s/2+j,1.58,C+z*D*.5,.31,3.16,.35)}P.lamp(h,4.2,C+D*.47,1.4+t(),h<0?1:0)}for(const[h,C,s,D]of[[-22,31,77,1.58],[-76,33,52,1.68],[-138,-43,103,1.26],[-98,58,100,1.26]]){for(let M=0;M<5;M++){const z=D+.46*(M%2),j=C+M*.64;p.pipe(M===1?y:i,.245,[h-s/2,z,j],[h-1,z,j],[h+1,z+1.35,j],[h+5,z+1.35,j],[h+7,z,j],[h+s/2,z,j])}for(let M=0;M<s;M+=4.75)p.box(w,h-s/2+M,D*.38,C+1.28,.48,D*.76,3.61),n(h-s/2+M,C+1.3,6,4,.35)}for(let h=0;h<6;h++){const C=-45+h*3.2;p.pipe(h%2?y:i,.34,[C,1,29],[C,5,19],[C,5,8],[-28,5,6])}for(const h of[-58,29,-216]){const C=h===29?-35:52;p.drum(w,h,1.5,C,1.02,3),p.rod(5462101,A(h,0,C),A(h,23,C),.27),p.box(y,h,23,C,3.1,1.37,1.12);for(const s of[-1.1,0,1.1])a.box(i,h+s,23,C-.65,.87,.94,.22),P.lamp(h+s,22.84,C-.84,1.94,1);n(h,C,4,4)}for(let h=0;h<15;h++){const C=-207+h*14+3,s=-62;n(C,s,3.32,1.56,.91),n(C,s,5.4,3,.33)}for(let h=0;h<3;h++){const C=-2+17*h;for(let s=0;s<5;s++)a.box(h%2?i:_,C+s*2.78,.69,51,.13,1.38,.18);p.box(w,C+6,.41,51,12.9,.82,.9),n(C+6,51,12,2.32)}for(let h=0;h<(P.low?105:314);h++){const C=t()*988-530,s=(h%2?1:-1)*(138+t()*47),D=.29+t()*.94;p.part("scrub",h%3?6316352:5986108,C,-.15,s,1.7+t()*6,D,1+t()*3);for(let M=0;M<5;M++)a.box(7498049,C+t()*4,D*.38,s+t()*2,.16,D*1.36,.19,[.11,0,.29])}p.finish(),a.finish();const T=new Ee(S);return T.flipY=!1,T}const et=Le+`
#include <common>
#include <packing>
#include <shadowmap_pars_fragment>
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
  if(mirrored>.001){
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
    reflection=mix(reflection,img,mirrored*smoothstep(.0,.03,min(border.x,border.y)));
  }
  vec3 sunR=reflect(-solar,normalize(vec3(.04*(small.g-.5),1.,.095*ripple)));
  float flash=pow(max(0.,dot(v,sunR)),145.);
  float light=.26+sunPower*solar.y*.36;
  vec3 lit=mix(vec3(.57,.68,.78),sunlight,.65);
  vec3 soilLight=land*lit*light*mix(1.,.075,night);
  // Apply shade to direct light, before adding lamps, reflections and
  // mist. A second plane a few centimetres over the yard fights the
  // ground for depth in the telephoto shots. Fade the map at its border.
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec4 shadowPoint=vDirectionalShadowCoord[0];
    vec3 unitShadow=shadowPoint.xyz/shadowPoint.w;
    vec3 edgeFade=smoothstep(vec3(.0),vec3(.08,.10,.08),min(unitShadow,1.-unitShadow));
    float coverage=edgeFade.x*edgeFade.y*edgeFade.z;
    DirectionalLightShadow ds=directionalLightShadows[0];
    if(coverage*ds.shadowIntensity>.0001){
      float visibility=getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,
        ds.shadowBias,ds.shadowRadius,shadowPoint);
      soilLight*=1.-.57*coverage*(1.-visibility);
    }
  #endif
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
}`;function ot(L,P,S,l){const{renderer:d}=L,n=Jo(P,S),b=L.profile.post?new Ne(512,256,{type:ke}):null,p=new lo,a=new Fe,t={value:0},w=new ne(new ge(48e3,48e3),new se({lights:L.profile.shadows,uniforms:{...Lo.clone(To.lights),...l,contactMask:{value:n},mirror:{value:(b==null?void 0:b.texture)||null},projectMirror:{value:a},mirrored:t},vertexShader:`
      #include <shadowmap_pars_vertex>
      varying vec3 world; void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(world,1.);
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:et}));w.name="Boca Chica tidal flats",w.rotation.x=-Math.PI/2,P.add(w),w.receiveShadow=L.profile.shadows;const i=$(P,"SH 4"),y=[],_=[],T=S.batch(i),h=S.batch(i,690),C=S.batch(i,218),s=de(881);for(let v=0;v<4;v++){const e=v*17-16;h.drum(5328459,e,3.08,-130,.081,6.16),h.box(4210498,e,6.19,-130,1.15,.21,.29),h.box(v===2?13098735:16764831,e,6.08,-129.87,1.05,.09,.16,0,"lamp"),h.box(7498338,e,.23,-130,.46,.46,.46)}for(const v of[-22,6,35]){h.box(5525061,v,2.1,-146,21,4.2,8.5),h.box(7629923,v,4.32,-146,21.2,.28,9);for(let e=0;e<10;e++){const f=v-9+e*2;h.box(3422264,f,2,-141.65,1.96,3.96,.2),(e+3*v)%4!==0&&h.box(e%3?7430992:4876410,f,2.63,-141.52,1.81,.48,.12,0,"lamp")}}for(let v=-85;v<=105;v+=13)h.box(12039336,v,.46,-110.83,.105,.92,.072),h.box(3422268,v,.756,-110.83,.109,.18,.08),h.box(10044692,v,.77,-110.88,.082,.062,.018,0,"lamp");for(let v=-1;v<=8;v++){const e=49-42*v,f=v===0?62:e;if(T.box(6446937,f,6.5,-77,.44,13,.44),T.box(5591893,f,13,-77,1.27,.47,.43),h.box(3684665,f,.43,-77,.53,.86,.56),h.box(11114621,f,12.74,-77,1.18,.055,.4,0,"lamp"),S.lamp(f,12.67,-77,1.7+s()*1.3,0),v<6)for(let r=0;r<6;r++){const x=e-3-s()*32;S.lamp(x,1.7+s()*3.2,-67-s()*9,.72+s()*1.34,r%3===0?1:0)}const o=v%2?67:-56;y.push([e,0,o]),T.box(9539464,e,2.56,o,11.8,5.12,6.78),T.box(4737867,e,5.21,o,12.3,.42,7.13),T.box(3553080,e+1,2.21,o-3.43,4.71,4.37,.14);for(let r=0;r<4;r++){const x=e+(r<2?-1:1)*(8.3+3.82*(r%2)),c=o+(s()-.5)*4,k=2.81,R=4.12+s()*1.25;T.box(r%3?8751500:5200221,x,1.22,c,k,2.4,R),_.push([x,1.22,c,k,2.4,R])}S.lamp(e+3,5.38,o-3.64,2,1)}for(let v=-4915;v<335;v+=55)if(T.box(6181444,v,6,-103,.32,12,.33),T.box(6181444,v,11.25,-103,.22,.21,3.1),!(v<-400))for(const f of[-1,1])for(let o=0;o<8;o++){const r=x=>A(v+x*55,11.6-1.15*Math.sin(x*Math.PI),-103+f*1.35);C.rod(3486517,r(o/8),r((o+1)/8),.056)}for(let v=-250;v<=94;v+=4)h.box(5856088,v,1.39,-93,.091,2.78,.091);for(const v of[.39,2.2,2.55])h.rod(6777184,A(-250,v,-93),A(94,v,-93),.047);for(let v=-240;v<86;v+=.39)h.rod(6512472,A(v,.18,-93),A(v+1.69,2.22,-93),.012);T.box(7435627,1360,2,-9390,2260,5,1560);for(let v=0;v<56;v++){const e=560+s()*1700,f=-8700-s()*1320,o=9+Math.pow(s(),2)*91;T.box(8879216,e,o*.5,f,12+s()*27,o,22+s()*32)}const D=$(P,"Isla Blanca",1285,0,-4898),M=S.batch(D,1650);for(let v=0;v<29;v++){const e=(v-14)*9+s()*2,f=s()*17,o=v%3?3618099:8943975;M.box(o,e,.94,f,4.6,.87,1.88),M.box(2632233,e-.37,1.6,f,2.6,.52,1.76),M.box(o,e-.37,1.89,f,2.67,.11,1.79),M.box(o,e-.03,1.6,f-.91,.12,.52,.09);for(const r of[-1,1])M.drum(2499873,e+r*1.52,.58,f,.41,2.04,void 0,[Math.PI/2,0,0]),M.rod(o,A(e-.37+r*1.32,1.85,f-.88),A(e-.37+r*1.66,1.35,f-.88),.086,"box");if(v%3===1){M.part("cone",4936018,e+2.4,2.46,f+3,2.57,.92,2.59);for(const r of[-1,1])for(const x of[-1,1])M.box(3419430,e+2.4+r*1.46,1.13,f+3+x*1.46,.07,2,.07)}for(let r=0;r<4;r++){const x=e+s()*7-2,c=f+s()*4-6,k=1.43+s()*.38,R=r%3?3090726:4733488;M.part("scrub",R,x,k*.69+.17,c,.273,k*.31,.209);for(const I of[-1,1]){M.rod(2565666,A(x+I*.125,.16,c),A(x+I*.075,k*.53+.17,c),.087);const q=(v+r)%3===1;M.rod(R,A(x+I*.197,k*.81+.17,c),A(x+I*.269,k*(q?.74:.52)+.17,c+.05),.071),q&&M.rod(R,A(x+I*.269,k*.74+.17,c+.05),A(x+I*.12,k+.19,c+.26),.064)}M.part("scrub",4667699,x,k+.089,c,.142,.186,.153)}}M.box(7627587,0,-.12,-82,385,.57,224);const z=de(928);for(let v=0;v<(S.low?120:330);v++){const e=z()*156-53,f=-12-z()*55,o=.19+.24*Math.sin(e*.72+f*.09)+z()*.43;if(!(o<.12)){M.part("scrub",v%3?5590068:7496264,e,.08,f,1.6+z()*3,o,1.6);for(let r=0;r<6;r++){const x=e+z()*2-1;M.rod(6838073,A(x,.19,f),A(x+.27,o+.13+z()*.38,f),.045,"box")}}}M.finish(),T.finish(),h.finish(),C.finish();const j=A(),m=A();let u=-1;function g(v,e,f,o){const r=e.position.y,x=Math.sin(e.fov*Math.PI/360),c=Y.smoothstep,k=b&&e.position.x>-4500?c(r,.1,.68)*(1-c(r,48,74))*(1-c(e.getWorldDirection(j).y,x-.09,x)):0,R=t.value>0;if(t.value=k,!k)return;const I=l.roadLight.value>.5&&Math.abs(e.position.z+119)<18,q=e.position.distanceToSquared(m);if(!I&&!o&&R&&f>=u&&f-u<(q>4e-4?.05:.12)&&q<4&&Math.abs(e.fov-p.fov)<.5)return;u=f,p.copy(e,!1),p.layers.set(0),e.getWorldDirection(j),j.y*=-1,p.position.y*=-1,p.up.set(0,1,0).applyQuaternion(e.quaternion),p.up.y*=-1,p.lookAt(m.copy(p.position).add(j)),m.copy(e.position),p.updateMatrixWorld(),a.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);const B=d.getRenderTarget(),O=d.shadowMap,U=O.autoUpdate,Z=O.needsUpdate;O.autoUpdate=O.needsUpdate=!1,w.visible=!1;try{S.lod(e,!0),d.setRenderTarget(b),d.render(v,p)}finally{S.lod(e),d.setRenderTarget(B),w.visible=!0,O.autoUpdate=U,O.needsUpdate=Z}}return{reflect:g,horizon:i,services:y,cabinets:_,dispose(){n.dispose(),b==null||b.dispose()}}}const Ae=13816525,H=11317680,W=5856608,ee=12830402,re=14985024,Se=-4800,Pe=-60;function Ye(L,P,S,l,d,n,b,p=!1){const a=document.createElement("canvas");a.width=512,a.height=256;const t=a.getContext("2d");t.fillStyle=p?"#d6aa5c":"#1c252b",t.font="bold 186px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText(P,256,139,490);const w=new Ee(a);w.colorSpace=jo,w.anisotropy=4;const i=new ne(new ge(n,b),new co({map:w,transparent:!0,depthWrite:!1}));i.position.set(S,l,d),p&&(i.rotation.x=-Math.PI/2),L.add(i)}function tt(L,P,S){const l=$(L,"Mega Bay 1",Se,0,Pe),d=P.batch(l);for(const m of[-1,1]){d.box(Ae,m*36,43,0,1.6,86,97),d.box(Ae,m*26,43,48,20,86,1),d.box(H,m*16,38,48,.77,76,1.24),d.box(4409161,m*36.9,81,0,.42,6,97.3),d.box(H,m*103,10,-25,94,20,163);for(let u=0;u<11;u++)d.box(H,m*(65+u*7),4.9,56.8,4,9.8,.57),d.box(ee,m*(65+u*7),20.4,30,2.3,1.28,3.8)}d.box(Ae,0,81,48,33,10,1.24),d.box(Ae,0,43,-48,72,86,1.58),d.box(7041398,0,86,0,73,1.3,98),d.finish();const n=[-1,1].map(m=>{const u=$(l,"Sliding leaf",m*8,0,49.1),g=P.batch(u);g.box(7831170,0,37.99,0,15.98,75.98,.56);for(let v=0;v<35;v++)g.box(9278615,0,1.6+v*2.1,.33,16,.115,.12);g.box(H,-m*7.85,38,.36,.3,76,.21);for(let v=0;v<6;v++)g.box(14005879,m*6.87,.65+1.12*v,.33,.14,.72,.14);return g.finish(),u});for(const m of[-1,1]){d.box(ee,m*24.9,43,48.83,1.02,86,.7);for(let u=0;u<19;u++)d.box(H,m*(17.22+u*.97),43,48.54,.11,85.96,.14);d.box(16771789,m*12,76.43,49.34,3,.24,.52,0,"lamp"),P.lamp(Se+m*12,76.33,Pe+49.67,2.2,1),d.box(W,m*24,75.6,49.92,16,.7,1.85);for(const u of[13,37,62])d.box(W,m*33.8,u,49.3,2.1,.8,1.3),d.box(13022872,m*33.8,u-.44,49.62,1.98,.14,.74,0,"lamp"),P.lamp(Se+m*33.8,u-.54,Pe+50.1,3,3);for(let u=0;u<5;u++)d.drum(re,m*(16.92+u*2.65),.99,51.8,.32,1.85),d.drum(W,m*(16.92+u*2.65),1.29,51.8,.325,.32),d.box(H,m*32.8,2.1,51.9+u*1.9,.22,4,.22)}d.finish();function b(m){n.forEach((u,g)=>u.position.x=(2*g-1)*(8+16*m))}b(1);const p=new ne(new ge(320,195),new se({uniforms:S,vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D field;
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
    }`}));p.rotation.x=-Math.PI/2,p.position.set(0,.065,146.5),l.add(p);const a=$(l,"Assembly floor"),t=P.batch(a,260),w=document.createElement("canvas");w.width=w.height=P.low?512:1024;const i=w.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,w.width,w.height),i.scale(w.width/72,w.height/98),i.translate(36,49);function y(m,u,g,v){i.save(),i.translate(m,u),i.scale(g,v);const e=i.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,"rgba(0,0,0,.88)"),e.addColorStop(.44,"rgba(0,0,0,.62)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(-1,-1,2,2),i.restore()}const _=new Ee(w),T=$(a,"Transport stands"),h=P.batch(T);for(const m of[-8,8]){const u=m<0?3.436:1.02,g=m<0?5.62:4.49;for(let v=0;v<24;v++){const e=Math.PI*v/12,f=A(m+g*Math.sin(e),u,-8+g*Math.cos(e));h.box(5526611,f.x,u-.125,f.z,g*.264,.25,.39,e),v%3===0&&(y(f.x,f.z,1.04,1.04),h.box(W,f.x,(u-.17)/2,f.z,.38,u-.33,.36,e),h.box(4409160,f.x,.15,f.z,.77,.14,.74,e),m<0&&h.box(H,m+5.04*Math.sin(e),u-.086,-8+5.04*Math.cos(e),.31,.172,1.26,e))}}h.finish();const C=new ne(new ge(72,98),new se({uniforms:{...S,contactMap:{value:_}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D field,contactMap;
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
    }`}));C.rotation.x=-Math.PI/2,C.position.y=.08,a.add(C);for(const m of[-1,1]){for(let o=0;o<10;o++){const r=-45+o*10,x=m*33;if(t.box(H,x,42,r,1.45,84,1.51),t.box(ee,x-m*.78,42,r,.18,84,1.93),t.box(re,x-m*.78,1.83,r,.21,3.66,1.96),o!==9){for(let c=0;c<8;c++){const k=c*10.2;for(const R of[0,5])t.box(H,m*34,k+R,r+5,.56,.28,10);t.rod(H,A(x,k,r),A(x,k+10.2,r+10),.26,"box"),t.rod(ee,A(x,k,r+10),A(x,k+10.2,r),.21,"box")}for(let c=14;c<80;c+=26)t.box(W,m*31.4,c,r+5,3,.67,10),t.rail(A(m*30,c+.37,r),A(m*30,c+.37,r+10),1.17,ee),(o+Math.floor(c/25))%3===1&&(t.box(10263705,m*30.61,c-.51,r+5,.46,.12,5,0,"lamp"),P.lamp(Se+m*30.23,c-.7,Pe+r+5,1.65,3));for(const c of[30,57,80])t.box(H,m*29.5,c,r+5,1.23,1.63,10),t.rod(W,A(m*32,c-3,r),A(m*29.5,c,r),.38,"box");for(const c of[8,22]){t.box(14013385,m*c,84.7,r+5,7.8,.28,9.41,0,"lamp");for(const k of[-1.3,1.3])t.box(ee,m*c+k,84.5,r+5,.12,.15,9.6)}}}for(let o=0;o<13;o++){const r=m*(o*2.68+1.34);t.box(ee,r,43,-47.1,.24,86,.29)}for(let o=0;o<5;o++){t.box(H,m*19,4.4+9*o,-46.6,29,.32,.55),t.box(W,m*18,5.88+o*9,-46.35,28,2,.6);for(let r=0;r<10;r++){const x=m*(6+2.65*r),c=5.88+o*9;t.box(r%4?6583163:ee,x,c,-45.97,2.32,1.6,.09),(r+2*o+(m>0?1:0))%7===0&&(t.box(8881268,x,c+.31,-45.9,2.22,.81,.06,0,"lamp"),t.box(W,x+.48,c,-45.82,.08,1.61,.12))}}t.box(W,m*15,4.52,-45.82,12.2,9,.49),t.box(H,m*15,4.46,-45.44,11.4,8.9,.41);for(let o=0;o<19;o++)t.box(ee,m*15,.3+o*.45,-45.18,11.4,.042,.29);Ye(a,m===1?"02":"01",m*10.6,12.6,-44.9,9,4.7),Ye(a,m===1?"02":"01",m*3.23,.16,17,5.6,5.3,!0);for(const o of[-26,3]){const r=m*(o>0?21:17),x=o>0?4:6;for(const c of[-3.86,3.86])for(const k of[-4.4,4.4])t.box(H,r+c,x*2.04,o+k,.31,x*4.08,.31),t.box(W,r+c,.51,o+k,.83,.86,.92),y(r+c,o+k,1.3,1.38);for(let c=0;c<x;c++){const k=4.02*(c+1);t.box(H,r,k,o,8.18,.42,9.3),t.box(re,r,k,o+4.68,8.2,.23,.1),t.rail(A(r-4,k+.24,o+4.61),A(r+4,k+.24,o+4.61),1.14,re),t.rail(A(r-4*m,k+.24,o-4.5),A(r-4*m,k+.24,o+4.5),1.14,re),t.rod(ee,A(r+3.8*m,k,o-4.3),A(r-3.8*m,k-4,o-4.3),.14),t.rod(W,A(r-3*m,k,o-3),A(r+3*m,k-4,o-3),.45,"box"),c%3===0&&t.box(11446947,r,k-.29,o+3,.38,.1,1.7,0,"lamp")}}for(const o of[15.96,27.63])t.box(re,o*m,.113,0,.139,.043,92);for(let o=0;o<11;o++)t.box(14538950,11.9*m,.121,-38+o*8,7.94,.043,.127);for(let o=0;o<24;o++)t.box(re,m*21,.128,10+o*.65,.21,.05,1.72,.82);const u=m>0?[[14,11],[17,13],[25,-16],[23,21],[11,19],[13.7,-34]]:[[12,13],[23,16],[21,19],[24,-29],[26,-18],[13,27]];for(const[o,[r,x]]of u.entries()){const c=m*r;y(c,x,1.93,1.18),t.box(o%3?5068894:10438449,c,.92,x,1.86,1.21,1.03);for(let R=0;R<4;R++)t.box(ee,c,.64+R*.23,x+.54,1.52,.047,.061);for(const R of[-1,1])t.drum(W,c+R*.68,.264,x,.184,.98,void 0,[Math.PI/2,0,0]);t.box(W,c,1.56,x,1.94,.096,1.11),o%3===1&&(t.box(ee,c-.19,1.83,x,.82,.46,.6),t.box(W,c-.19,2.08,x,.89,.11,.67));const k=[];for(let R=0;R<=24;R++){const I=R/24;k.push([c+m*(.94+2.17*I+1.27*Math.sin(5.6*I)),.13,x+.2+2.52*I])}t.pipe(2698025,.046,...k)}const g=m*(m>0?18:15),v=m>0?22:-13;y(g,v,2.16,3.6);const e=12876343;for(const o of[-1,1])t.drum(2500649,g,.485,v+o*1.39,.405,2.35,void 0,[0,0,Math.PI/2]);t.box(e,g,.94,v,2.09,.81,3.93),t.box(W,g,1.39,v,1.95,.18,3.7);const f=m>0?4.35:8.4;for(let o=0;o<4;o++)for(const r of[-1,1])for(const x of[-1,1]){const c=k=>A(g+r*.75,1.54+(f-1.54)*(o+k)/4,v+x*(k?1.51:-1.51));t.rod(x>0?e:6581621,c(0),c(1),.19,"box")}t.box(e,g,f,v,2.32,.28,4.07);for(const o of[-1,1])t.rail(A(g+o*1.12,f+.14,v-2),A(g+o*1.12,f+.14,v+2),1.27,e),t.rail(A(g-1.12,f+.14,v+2*o),A(g+1.12,f+.14,v+2*o),1.27,e);for(let o=0;o<5;o++){const r=m*(2.61+.31*o);t.pipe(o===0?9061169:ee,o===0?.16:.098,[r,1,-45.82],[r,18+o*.37,-45.82],[r+m*1.2,19.2+o*.37,-45.82],[m*31.2,19.2+o*.37,-45.82])}for(const o of[1.53,4.9,8.27,11.64,15.01])t.box(W,3.25*m,o,-45.78,1.82,.18,.51);t.box(ee,3.22*m,1.4,-45.28,2.23,2.61,.85);for(let o=0;o<6;o++){const r=(9.25+o*2.3)*m;t.drum(re,r,.62,-43.65,.14,1.23),t.drum(W,r,.97,-43.65,.145,.19)}}for(let m=-4;m<=4;m++){const u=m*10;for(const g of[79.8,84.3])t.box(H,0,g,u,68,.56,.62);for(let g=0;g<16;g++)t.rod(ee,A(-32+g*4,g%2?80:84,u),A(-28+g*4,g%2?84:80,u),.21)}for(const[m,u,g]of[[32,-19,-5],[59,5,13]]){for(const e of[-1.58,1.58]){t.box(11761961,0,m,u+e,61.3,2.58,1.16);for(let f=-10;f<=10;f++)t.box(8803888,f*2.84,m,u+e+.61,.12,2.51,.16);t.box(re,0,m+1.27,u+e,61.6,.16,1.4),t.box(W,0,m-1.34,u+e,61.6,.22,1.41),t.rail(A(-30,m+1.36,u+e),A(30,m+1.36,u+e),1.1,re)}t.box(H,g,m+1.25,u,6.6,2.42,6.01);for(const e of[-1,1])t.rod(W,A(g+e*1.5,m,u),A(g+e*.72,m-12,u),.093),t.rod(W,A(g+e*.9,m,u),A(g+e*.31,m-12,u),.06);t.box(re,g,m-12,u,2.56,1.24,1.33);for(let e=-2;e<=2;e++)t.box(W,g+e*.44,m-12,u+.69,.21,1.08,.038,[0,0,-.49]);for(const e of[-1,1])t.drum(H,g+e,m-11.66,u,.59,1.14,void 0,[Math.PI/2,0,0]);const v=new ne(new Ao(.76,.17,8,22,5.02),P.materials.steel);v.position.set(g,m-13.33,u),v.rotation.z=1.4,a.add(v)}t.finish();const s=P.batch(a);for(const m of[-1,1])for(const u of[9,25,41,57])s.box(W,m*21,u,47,3.8,14,.74),s.box(m<0?15394521:12109006,m*21,u,46.53,3.4,13.6,.17,0,"lamp");if(s.finish(),!P.low){const m=new ne(new ge(67,80),new se({uniforms:S,transparent:!0,depthWrite:!1,blending:Re,vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform sampler2D field;uniform float clockTime;
      void main(){
        float a=q.x+.11*(1.-q.y);
        float grain=texture2D(field,vec2(a*.46,q.y*.027+clockTime*.0007)).b;
        float broad=exp(-abs(abs(a-.5)-.245)*16.);
        float flux=broad*(.03+.16*grain)*smoothstep(0.,.65,q.y)*(1.-smoothstep(.84,1.,q.y));
        gl_FragColor=vec4(.88,.95,1.,flux);
      }`}));m.position.set(0,40,2),a.add(m)}const D=new Ie,M=[],z=de(2626);for(let m=0;m<(P.low?170:860);m++)M.push(z()*60-30,z()*67+1,z()*79-37);D.setAttribute("position",new Ce(M,3));const j=new fo(D,new se({uniforms:S,transparent:!0,depthWrite:!1,blending:Re,vertexShader:`uniform float clockTime; varying float strength;
    void main(){
      vec3 p=position;
      p.x+=.43*sin(clockTime*.35+p.y);
      p.y+=.64*sin(p.x+clockTime*.18);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      strength=.18*exp(-abs(abs(p.x)-11.)*.24);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(68./max(1.,-eye.z),1.,3.);
    }`,fragmentShader:`varying float strength;
    void main(){ gl_FragColor=vec4(.91,.94,1.,strength*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5)))); }`}));return a.add(j),{megaBay:l,interior:a,supports:T,openDoor:b,bayCenter:A(Se,.12,Pe),contactMap:_}}function at(L,P,S,l){const d=de(781);function n(p,a,t){const w=new _o,i=new ge(1,1);w.index=i.index,w.setAttribute("position",i.attributes.position),w.setAttribute("uv",i.attributes.uv),w.instanceCount=a.length,w.setAttribute("anchor",new Be(new Float32Array(a.flatMap(T=>[T.x,T.y,T.z])),3)),w.setAttribute("info",new Be(new Float32Array(a.flatMap(T=>[T.size,T.kind,d()])),3));const y=new se({uniforms:S,depthWrite:!1,transparent:!0,blending:t?Ro:Re,vertexShader:Le+`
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
        }`,fragmentShader:Le+`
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
        }`}),_=new ne(w,y);return _.frustumCulled=!1,_.name=p,_.renderOrder=t?4:5,L.add(_),_}for(const p of P.lamps.slice())p.kind===1&&p.y>18&&p.size>3&&P.lamp(p.x,p.y,p.z,11,4);for(const p of[-1,1])P.lamp(131.73,.66,-119+p*.65,.46,5);n("Luminaires",P.lamps,!1);const b=[];for(const p of l.filter((a,t)=>t%3===0))for(let a=0;a<(P.low?8:20);a++)b.push({...p,size:.85+d()*.4,kind:l.indexOf(p)});return n("Cold manifold bleed",b,!0)}function rt(L,P,S){const l=new Ie,d=de(5409),n=[],b=[];for(let w=-11;w<=11;w++){const i=Math.sqrt(160-w*w);for(let y=-i+.4;y<i;y+=.76)for(let _=0;_<(P.low?2:5);_++)n.push(w,.78,y),b.push(d(),d(),d())}l.setAttribute("position",new Ce(n,3)),l.setAttribute("phase",new Ce(b,3));const p={value:0},a=new se({uniforms:{...S,flow:p},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 phase;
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
      }`}),t=new fo(l,a);return t.name="Deluge spray",t.visible=!1,L.add(t),w=>{p.value=Y.clamp(w,0,1),t.visible=p.value>0}}const be=(L,P,S,l=.23)=>({from:L,to:P,fov:S,near:l}),st=()=>be([1480,6.25,-5280],[-31,65,0],2.13,9),nt=()=>be([1414,5.55,-5315],[-31,63,0],3.06,8),it=()=>be([-15.66,135.88,-6.44],[-3,87,3],67,.18),ct=()=>be([2.55,1.82,-17.7],[-2.4,22.8,0],91,.17),lt=()=>be([86,1.72,-124],[-19,61,0],53,.23),ft=()=>be([251,12,-443],[-65,52,0],25.7,.9),Je=()=>be([-4796.1,3.8,-28],[-4802,15,-79],59,.18),dt=(L=0)=>{const P=L*.019+3.66;return be([-40+Math.sin(P)*397,140+Math.sin(L*.065)*5,-Math.cos(P)*397],[-40,57,0],30,.91)},_e={beachLongLens:st,islaBlanca:nt,towerCam:it,padCam:ct,roadside:lt,panorama:ft,droneOrbit:dt,bayInterior:Je,baynterior:Je};function pt(L,P){const S=L.renderer,l=new io,d=new no(-1,1,1,-1,0,1),n=new Ne(1,1,{type:ke}),b={exposed:{value:n.texture},field:{value:P},pitch:{value:new Ue},time:{value:0},shakeAir:{value:0},guard:{value:0},aspect:{value:1},pixel:{value:new Ue}},p=new ne(new ge(2,2),new se({uniforms:b,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`}));p.frustumCulled=!1,l.add(p);function a(t,w,i,y,_){const T=S.getRenderTarget();if(!L.profile.post||T){S.render(t,w);return}const{width:h,height:C}=S.domElement,s=Math.min(1,2048/Math.max(h,C));n.setSize(Math.max(1,Math.round(h*s)),Math.max(1,Math.round(C*s))),b.pitch.value.set(1/n.width,1/n.height),b.pixel.value.set(S.getPixelRatio()/h,S.getPixelRatio()/C),b.time.value=i,b.shakeAir.value=y*(L.quality==="high"?1.4:.8),b.guard.value=_,b.aspect.value=w.aspect;try{S.setRenderTarget(n),S.render(t,w)}finally{S.setRenderTarget(T)}S.render(l,d)}return{render:a,uniforms:b,dispose(){n.dispose(),p.material.dispose(),p.geometry.dispose()}}}function ht(L,P){const S=new lo(36,L.size.width/L.size.height,.2,18e3),l=pt(L,P);let d="droneOrbit",n=0,b=null,p=0,a=0;const t=[],w=A(),i=A(),y=A(),_=A(0,20,0);function T(M){var v;const z=(v=L.settings)==null?void 0:v.call(L).reducedMotion;n+=M;const j=_e[d](z?0:n);y.fromArray(j.from),i.fromArray(j.to);const m=S.aspect<1;m&&(d==="droneOrbit"||d==="panorama")&&(i.x=-17),m&&(d==="beachLongLens"||d==="islaBlanca")&&(i.x=-15),m&&d==="roadside"&&(i.x=-10),!z&&d==="roadside"&&(y.x+=.042*Math.sin(n*1.67),i.y+=.23*Math.sin(n*1.98)+.05*Math.cos(n*7),i.x+=.17*Math.sin(n*1.3)+.047*Math.sin(n*5.3));let u=j.fov*(m&&j.fov>25?1.13:1),g=j.near;if(p=d==="beachLongLens"&&!z?1:0,a=d==="padCam"?1:0,b){const e=b,f=Y.smootherstep(n,e.start,e.start+e.sec);y.lerp(e.eye,1-f),i.lerp(e.aim,1-f),u=Math.exp(Y.lerp(Math.log(e.fov),Math.log(u),f)),g=Math.min(g,e.near),p=Y.lerp(e.air,p,f),a=Y.lerp(e.guard,a,f),f>=1&&(b=null)}S.position.copy(y),w.copy(i);for(let e=t.length-1;e>=0;e--){const f=t[e],o=n-f.start;if(o>3){t.splice(e,1);continue}if(o<0||z)continue;const r=o*f.freq*le,x=f.gain*y.distanceTo(i)*Math.tan(u*Math.PI/360)*.032*Math.exp(-o*1.94);i.x+=x*Math.sin(r*.741),i.y+=x*(Math.sin(r)+Math.sin(r*1.75)*.45),i.z+=x*Math.cos(r*1.26)}S.lookAt(i),S.near=g,S.fov=u,S.updateProjectionMatrix(),S.updateMatrixWorld()}function h(M,z=1){return Object.prototype.hasOwnProperty.call(_e,M)?(b=z>0?{sec:z,start:n,eye:S.position.clone(),aim:w.clone(),fov:S.fov,near:S.near,air:p,guard:a}:null,d=M,T(0),!0):!1}function C(M){return h(M,0)}function s(M=1,z=12){const j=S.position.distanceTo(_)/343;return t.push({start:n+j,gain:ye(M,0,6),freq:ye(z,1,55)}),j}function D(M,z){S.aspect=M/Math.max(1,z),T(0)}return T(0),{camera:S,presets:_e,cut:C,blend:h,shake:s,resize:D,update:T,post:l,get name(){return d},render(M){l.render(M,S,n,p,a)},dispose:l.dispose}}async function mt(L,P,S,l,d,n){const b=L.asset("spacex/gantry.glb"),{scene:p}=await new qo().setMeshoptDecoder(Fo).loadAsync(b),a=new Set,t=P.materials.steel.clone();t.roughness=.345,t.metalness=.71,t.vertexColors=!0,t.onBeforeCompile=P.materials.steel.onBeforeCompile,t.customProgramCacheKey=()=>"gantry-zinc";const w=new Fe;function i(h,C,s,D){const M=p.getObjectByName(C);a.add(M.material);const z=D?new qe(M.geometry,t,D.length):M;return D&&D.forEach(([j,m,u,g=1,v=1,e=1],f)=>{z.setMatrixAt(f,w.makeScale(g,v,e).setPosition(j,m,u))}),z.material=t,z.name=C,z.receiveShadow=!0,h.add(z),s&&P.detail(z,s),z}i(S.tower,"TowerDeck",P.low?198:360,Array.from({length:8},(h,C)=>[0,13+C*15.5,0])),i(S.carriage,"Rollers",172);for(const[h,C]of["NorthArm","SouthArm"].entries())i(S.arms[h],C,0),S.arms[h].getObjectByName("Stand-in chords").visible=!1;const y=i(S.tower,"Hoist",325),_=()=>{y.position.y=S.carriage.position.y+2.73,y.scale.y=139.55-y.position.y},T=S.setChopsticks;S.setChopsticks=h=>{T(h),_()},_(),i(S.qdArm,"Coupling",190),i(l.tankFarm,"Manifold",420,Array.from({length:6},(h,C)=>[-43+C*16,C<2?27:33,17+C%2*2])),i(d.interior,"Hangar",180,Array.from({length:9},(h,C)=>[0,0,-40+10*C])),i(n.horizon,"Services",P.low?198:390,n.services),i(n.horizon,"Cabinet",P.low?138:211,n.cabinets),a.forEach(h=>h.dispose())}class xt extends Ge{updateMatrixWorld(P){this.visible&&super.updateMatrixWorld(P)}}async function vt(L,{timeOfDay:P="dawn"}={}){const S=new xt;S.name="Starbase • Boca Chica";const l=Ho(L,S),d=Qo(l.u),n=Uo(d,L.quality==="low"),b=Zo(S,n),p=$o(S,n),a=Yo(S,n),t=tt(S,n,l.u);l.u.roadLight={value:0},l.u.cabX={value:134};const w=ot(L,S,n,l.u);await mt(L,n,b,a,t,w).catch(e=>console.warn("Starbase fittings unavailable",e));const i=new Ge;i.name="SH 4 / night shift",i.position.set(134,0,-119);const y=Bo(S,i,L);S.add(i),i.visible=!1;const _=at(S,n,l.u,a.ventPoints),T=rt(p,n,l.u),h=ht(L,l.u.field.value);let C=!0,s=!1,D=0,M=!1;const z=e=>f=>{e(f),M=!0};function j(e){l.setTimeOfDay(e)&&typeof e!="number"&&(C=!0)}j(P);function m(e,f,o,r){s||(D=f??D+e,M&&l.sun.shadow.intensity>0&&(l.sun.shadow.needsUpdate=!0,M=!1),l.u.roadLight.value=i.visible?1:0,l.u.cabX.value=i.position.x,h.update(e),l.update(D,r),n.lod(o??h.camera))}function u(e,f=h.camera,o=!1){l.attach(e),o||n.lod(f),y.prepare(e,f,l.u.roadLight),w.reflect(e,f,D,C),C=!1}function g(e){u(e),h.render(e)}function v(){if(s)return;s=!0,y.dispose(),w.dispose(),h.dispose(),l.dispose(),t.contactMap.dispose();const e=new Set(Object.values(d)),f=new Set;S.traverse(o=>{o.geometry&&f.add(o.geometry),o.material&&e.add(o.material),o.isInstancedMesh&&o.dispose()}),f.forEach(o=>o.dispose()),e.forEach(o=>{var r;(r=o.map)==null||r.dispose(),o.dispose()}),S.removeFromParent(),S.clear()}return{group:S,traffic:i,...b,olm:p,...a,...t,ventMist:_,setDeluge:T,setChopsticks:z(b.setChopsticks),setQDArm:z(b.setQDArm),setTimeOfDay:j,padCenter:A(0,po,0),towerTop:A(ue-5,146,3),cameras:h,update:m,prepare:u,render:g,dispose:v,get environment(){return l.environment},get fogColor(){return l.u.airTint.value},aloft:l.aloft,probes:l.probes,sun:l.sun,steel:d.bare}}export{st as b,vt as c,ct as p,lt as r,it as t};
