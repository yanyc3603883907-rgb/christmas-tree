import{s as wo}from"./score-D-PluBdD.js";import{c as H,j as Qe,i as lt,p as ve,B as _e,M as re,O as yt,l as ke,aB as et,a7 as Ae,L as Xe,a6 as Ye,x as ne,a0 as wt,a8 as ct,a as te,b as be,C as Dt,aI as to,G as ft,I as oo,F as pe,v as vt,o as pt,Y as _t,aJ as tt,n as Bt,f as G,g as Et,H as bo,aK as Mo,$ as ao,ab as zo,t as ut,al as Wt,u as ko,a9 as Ao,s as gt,a4 as Ot,r as so,aL as io,ai as So,q as Po,aM as Wo,au as jo,k as To,V as Ve,ac as bt,ad as Mt,aN as Co}from"./three-4vE498-u.js";import{G as dt}from"./GLTFLoader-DVq6gHLm.js";function Je(s,c,e){const i=c*s.itemSize,a=e*s.itemSize,n=s.updateRanges[0];if(n){const l=Math.max(a,n.start+n.count);n.start=Math.min(i,n.start),n.count=l-n.start}else s.addUpdateRange(i,a-i);s.needsUpdate=!0}function zt(s,c=null){const e=new Array(s.instanceMatrix.count);let i=0,a=1/0,n=0,l=1/0,t=0;function h(p,o,d,m){const x=i++;if(e[x]!==p&&(e[x]=p,s.setMatrixAt(x,p),o&&s.setColorAt(x,o),n||(a=x),n=i),!c)return;const g=x*c.itemSize,u=c.array,r=Math.fround(d);u[g]===r&&(c.itemSize===1||u[g+1]===m)||(u[g]=r,c.itemSize===2&&(u[g+1]=m),t||(l=x),t=i)}function f(){s.visible=i>0,s.count=i,n&&(Je(s.instanceMatrix,a,n),s.instanceColor&&Je(s.instanceColor,a,n)),t&&Je(c,l,t),i=n=t=0}return{place:h,finish:f}}function no(s,c,e=0){const i=s.attributes.position,a=s.index.array,n=new Map,l=new H,t=new Uint32Array(a.length/3);for(let d=0;d<a.length;d+=3){const m=a[d],x=a[d+1],g=a[d+2],u=Math.floor((i.getX(m)+i.getX(x)+i.getX(g))/(3*c)),r=Math.floor((i.getZ(m)+i.getZ(x)+i.getZ(g))/(3*c)),P=u+r*65536;let v=n.get(P);v||(v={box:new Qe,size:0,visible:!1,slot:n.size},n.set(P,v)),t[d/3]=v.slot,v.size+=3,v.box.expandByPoint(l.fromBufferAttribute(i,m)),v.box.expandByPoint(l.fromBufferAttribute(i,x)),v.box.expandByPoint(l.fromBufferAttribute(i,g))}const h=Array.from(n.values()),f=new a.constructor(a.length);let p=0;for(const d of h)d.box.expandByScalar(e+.04),d.start=d.end=p,p+=d.size;for(let d=0;d<a.length;d+=3){const m=a[d],x=a[d+1],g=a[d+2],u=h[t[d/3]];f[u.end++]=m,f[u.end++]=x,f[u.end++]=g}for(const d of h)d.faces=f.subarray(d.start,d.end);n.clear();const o=new lt(new a.constructor(a.length),1).setUsage(ve);return s.setIndex(o),s.setDrawRange(0,0),function(m,x,g){let u=!1;for(const P of h){const v=m.intersectsBox(P.box)&&P.box.distanceToPoint(x)<g;P.visible!==v&&(u=!0,P.visible=v)}if(!u)return;let r=0;for(const P of h)P.visible&&(o.array.set(P.faces,r),r+=P.size);s.setDrawRange(0,r),r&&(o.clearUpdateRanges(),o.addUpdateRange(0,r),o.needsUpdate=!0)}}const De=s=>Math.min(1,Math.max(0,s));function X(s,c,e){const i=De((e-s)/(c-s));return i*i*(3-2*i)}function Re(s){return 7*Math.sin(2*Math.PI*s)+21*Math.sin(2.6*Math.PI*s)*X(.07,.34,s)*(1-X(.72,1,s))+6.9*X(.81,.916,s)*(1-X(.916,1,s))}function Ee(s){return(5.4+15*X(.07,.3,s))*(1-X(.78,.982,s))}function ue(s){return-6-37*s-120*X(.18,.95,s)}const Oe=s=>De((4-s)/350);function ge(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function Fo(s){const c=s.getAttribute("position"),e=s.index.array,i=new Map,a=(n,l)=>Math.floor(n/6)+Math.floor(l/6)*4096;for(let n=0;n<e.length;n+=3){const l=e[n],t=e[n+1],h=e[n+2],f=c.getX(l),p=c.getZ(l),o=c.getX(t),d=c.getZ(t),m=c.getX(h),x=c.getZ(h);for(let g=Math.floor(Math.min(f,o,m)/6);g<=Math.floor(Math.max(f,o,m)/6);g++)for(let u=Math.floor(Math.min(p,d,x)/6);u<=Math.floor(Math.max(p,d,x)/6);u++){const r=g+u*4096;i.has(r)||i.set(r,[]),i.get(r).push(n)}}return(n,l)=>{for(const t of i.get(a(n,l))||[]){const h=e[t],f=e[t+1],p=e[t+2],o=c.getX(h),d=c.getZ(h),m=c.getX(f)-o,x=c.getZ(f)-d,g=c.getX(p)-o,u=c.getZ(p)-d,r=m*u-g*x,P=((n-o)*u-(l-d)*g)/r,v=((l-d)*m-(n-o)*x)/r;if(P>=-1e-6&&v>=-1e-6&&P+v<=1.000001)return(1-P-v)*c.getY(h)+P*c.getY(f)+v*c.getY(p)}throw new Error("Outside survey "+n+","+l)}}const Bo=`
varying vec3 W,N,C;
uniform float time;
void main(){
 vec3 p=position;
 C=color.rgb;N=normal;
 #ifdef USE_INSTANCING
 mat3 m=mat3(instanceMatrix);
 N=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
 p=(instanceMatrix*vec4(position,1.)).xyz;
 #ifdef USE_INSTANCING_COLOR
 C*=instanceColor;
 #endif
 #endif
 W=(modelMatrix*vec4(p,1.)).xyz;
 #ifdef ANEMONE
 W.x+=.056*max(0.,position.y)*sin(W.z*1.2+time*1.42+W.x*.52);
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,qo=`
varying vec3 W,N,C;
uniform float time,day,lit,wake;
uniform vec3 beacon,aim;
uniform sampler2D grain,shadows;
#ifdef BANK
uniform sampler2D meadowShadow,holdfast;
#endif
float g(vec2 p){return texture2D(grain,p).r;}
void main(){
 vec3 n=normalize(N);
 if(!gl_FrontFacing)n=-n;
 vec3 q=W*.47;
 vec2 uv=q.xz+.58*q.y*vec2(.74,1.8);
 float warp=g(.004*uv+.013);
 float lump=g(.029*uv+warp*.006);
 float detail=g(.164*uv);
 float sand=g(.63*uv);
 vec3 base;
 float ao=1.;
 #ifdef ANEMONE
 base=C*(.66+lump*1.24)*(.76+.23*abs(n.y));
 ao=.78+.32*detail;
 #else
 // Fade the oscillation, not the rock, as ridges get narrower than a
 // pixel. A slanting view down the wall can cover several bands at once.
 float seam=7.2*W.y+warp*11.+3.*lump+q.x;
 float strata=.5+.5*sin(seam)*(1.-smoothstep(1.35,3.14,fwidth(seam)));
 vec3 stone=mix(vec3(.065,.112,.146),vec3(.33,.31,.24),warp*.69+.22*strata+.09*detail);
 stone*=.43+.59*lump+.31*detail;
 float bed=0.;
 #ifdef BANK
 bed=smoothstep(.64,.97,n.y)*smoothstep(.13,.68,C.g+.22*warp);
 float current=sin(.12*W.z+.09*W.x+2.4*warp);
 float phase=8.*W.z+4.17*W.x+7.*current+3.6*lump;
 float ripple=sin(phase)*smoothstep(.22,.72,warp)*(1.-smoothstep(1.35,3.14,fwidth(phase)));
 float shelf=1.-smoothstep(26.,65.,abs(W.y));
 float deposits=smoothstep(.06,.53,.52*warp+.38*lump+.1*detail);
 bed*=mix(deposits,.67+.33*deposits,shelf);
 stone=mix(stone,vec3(.60,.625,.476)*(.77+.13*detail+.11*sand+.077*ripple),bed);
 #else
 stone*=.55+.60*smoothstep(.0,.92,n.y);
 #endif
 base=stone*mix(.66+.6*sand,.88+.19*sand,bed);
 ao=.26+.8*C.r;
 #ifdef BANK
 ao*=1.-.78*texture2D(shadows,(W.xz+vec2(128.,444.))/vec2(256.,512.)).r;
 vec2 grassUV=(W.xz+vec2(64.,98.))/128.;
 ao*=1.-.72*texture2D(meadowShadow,grassUV).r;
 vec2 rel=W.xz-vec2(0.,-382.);
 vec2 contact=texture2D(holdfast,.5+rel/40.).rg;
 ao*=1.-.86*contact.r;
 base=mix(base,vec3(.18,.235,.22)*(.5+.81*detail+.36*sand),smoothstep(.10,.76,contact.g)*.84);
 #endif
 #endif
 vec3 v=cameraPosition-W;
 float d=length(v);
 float sun=max(0.,dot(n,normalize(vec3(-.44,.79,-.435))));
 float cone=dot(normalize(-v),aim);
 float beam=(.26*smoothstep(.62,.948,cone)+.74*smoothstep(.825,.992,cone))*exp(-.00087*d*d)*lit*(1.-.89*day);
 float blue=exp(-.025*abs(W.y));
 vec3 ambient=mix(vec3(.027,.096,.17),vec3(.32,.57,.69),day);
 vec3 direct=vec3(.16+blue,.91,.98)*sun*day*(.71+.26*smoothstep(.23,.71,warp));
 vec3 col=base*ao*(ambient+direct+vec3(1.6,1.72,1.78)*beam*(.17+.83*max(dot(n,normalize(v)),0.)));
 vec3 delta=beacon-W;
 float ndl=max(0.,dot(n,normalize(delta)));
 float d2=dot(delta,delta);
 float pool=exp(-.0029*d2)*(.24+.91*ndl);
 col+=vec3(.082,.86,1.31)*base*ao*pool*(1.09+2.18*wake)*(.85+.14*sin(time*1.28+.7*W.x+.49*W.z)+.27*detail);
 #ifdef BANK
 col+=vec3(.016,.24,.31)*contact.g*ao*(.19+.8*wake)*(.39+.8*lump);
 #endif
 #ifdef ANEMONE
 col+=base*vec3(.16,.12,.32)*(1.-day)*(.78+.22*sin(time*.73+W.x));
 col+=base*vec3(.67,.17,.04)*day;
 #endif
 gl_FragColor=vec4(col,1.);
}`;function Do(){const c=new Uint8Array(65536),e=ge(904),i=Float32Array.from(c,e);for(let n=0;n<256;n++)for(let l=0;l<256;l++){let t=0;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++)t+=i[(n+f&255)+256*(l+h&255)]*(f?1:2)*(h?1:2);c[n+l*256]=Math.round(De(.5+(t/16-.5)*1.73)*255)}const a=new ke(c,256,256,et);return a.wrapS=a.wrapT=wt,a.magFilter=Ae,a.minFilter=ct,a.generateMipmaps=!0,a.needsUpdate=!0,a}async function _o(s,c,e){var N;const{scene:i}=await new dt().loadAsync(s.asset("deepseek/basin.glb")),a=C=>i.getObjectByName(C).geometry,n=Fo(a("Bank"));e.grain={value:Do()},e.meadowShadow={value:null};const l=C=>new te({defines:C,uniforms:e,side:be,vertexColors:!0,vertexShader:Bo,fragmentShader:qo}),t=a("Bank"),h=s.quality==="low"?new _e().setIndex(t.index):t;if(h!==t)for(const[C,F]of Object.entries(t.attributes))h.setAttribute(C,F);const f=new re(h,l({BANK:1}));f.name="Basin",c.add(f);const p=s.quality==="low"?no(f.geometry,32):null,o=l({}),d=l({ANEMONE:1}),m=new Map,x=ge(13619),g=new yt,u=s.quality==="low",r=new re(a("Arch"),o);r.name="Basalt bridge",r.position.set(83,n(83,-194)+6,-194),r.rotation.y=-.69,c.add(r);const P=[],v=new Uint8Array(512*1024);function b(C,F,_){const B=(C+128)*2,L=(F+444)*2,R=_*3.01;for(let q=Math.max(0,Math.floor(L-R));q<=Math.min(1023,L+R);q++)for(let I=Math.max(0,Math.floor(B-R));I<=Math.min(511,B+R);I++){const E=q*512+I;v[E]=Math.max(v[E],Math.round(255*De(1-((I-B)**2+(q-L)**2)/(R*R))))}}const M=new ke(v,512,1024,et);M.magFilter=M.minFilter=Ae,M.needsUpdate=!0,e.shadows={value:M};function z(C,F,_,B,L,R,q,I,E=.1,D=!0){const O=E*(x()-.5),Y=x()*6.28,Z=E*(x()-.5);if(!D)return;C.startsWith("Ledge")&&b(F,B,L);const U=C+":"+Math.floor(B/28);m.has(U)||m.set(U,{key:C,m:[],colors:[]});const J=m.get(U);return g.position.set(F,_,B),g.rotation.set(O,Y,Z),g.scale.set(L,R,q),g.updateMatrix(),J.m.push(g.matrix.clone()),J.colors.push(new Dt(I)),g.matrix}const T=[[-64,-13,24,.63,9],[83,-48,39,2.32,14],[-36,-91,17,-.82,4],[2,-110,32,.45,2],[93,-176,46,-.52,12],[-99,-173,45,1.36,17],[-5,-187,38,2.87,4],[-112,-256,51,.18,19],[61,-246,25,-.7,7],[-14,-300,34,.22,2.3],[117,-332,65,-1.41,18],[-70,-397,44,1.27,11],[15,-435,38,2.55,9],[-143,-46,61,1.23,19],[135,-88,59,.18,22]];for(const[C,F,_,B,L]of T)for(let R=0;R<17;R++){const q=(x()+x()-1)*_,I=(x()-.5)*_*.61,E=C+Math.cos(B)*q-Math.sin(B)*I,D=F+Math.sin(B)*q+Math.cos(B)*I,O=n(E,D),Y=L*(.23+.92*x()**2),Z=Math.min(-O-2,Y*(.46+x()*.74));Z<.21||Math.abs(D+16)<23+2*Y&&Math.abs(E)<34+2*Y||Math.abs(E-Re(Oe(D)))<Ee(Oe(D))+2*Y+6&&O+Z*1.36>ue(Oe(D))-4-Y||(z("Ledge"+R%4,E,O-Z*.33,D,Y,Z,Y*(.64+x()*.49),16777215,.19),P.push({x:E,y:O,z:D,r:Y,h:Z}))}const j=ge(582914);for(const[C,F,_,B,L,R]of[[-8,-376,6,4,.61,34],[7.6,-379,5,4,.42,30],[11.5,-365,7,3,.86,24],[-15,-368,6,5,.72,23]])for(let q=0;q<R;q++){const I=C+_*(j()+j()-1),E=F+B*(j()+j()-1),D=(.17+.98*j()**2)*L,O=D*(.3+j()*.37);z("Ledge2Far",I,n(I,E)-.17*O,E,D,O,D*(.43+.46*j()),16777215,.31,!u||q%2===0||D>.44)}const W=[];for(const{key:C,m:F,colors:_}of m.values()){const B=C.startsWith("Ledge"),L=new Xe(a(C),B?o:d,F.length);L.name=C,F.forEach((E,D)=>{L.setMatrixAt(D,E),B||L.setColorAt(D,_[D])});const R=a(C),q=((N=i.getObjectByName(C+"Far"))==null?void 0:N.geometry)||R;L.geometry=u||C.endsWith("Far")?q:R,L.computeBoundingBox(),L.computeBoundingSphere();const I=F.map(E=>L.geometry.boundingSphere.clone().applyMatrix4(E));W.push({a:L,balls:I,m:F,colors:_,stone:B,max:180,batch:zt(L)}),c.add(L)}const y=new H(0,n(0,-382)-.25,-382),A=y.clone().add(new H(0,5.2,1.8));e.beacon.value.copy(A);const w=new Ye,k=new ne;function S(){const C=new to,F=new Qe,_=new Set,B=new Qe,L=[];for(const{a:R,m:q}of W)for(const I of q)L.push([R.name,R.geometry,I]);r.updateMatrixWorld(),L.push(["Arch",r.geometry,r.matrixWorld]);for(const[R,q,I]of L){q.boundingBox||q.computeBoundingBox(),B.copy(q.boundingBox).applyMatrix4(I);const E=q.index.array,D=q.attributes.position;for(let O=0;O<=350;O++){const Y=O/350,Z=4-O;if(Z>B.max.z+1.5||Z<B.min.z-1.5)continue;const U=Ee(Y)+1.5,J=Re(Y),K=ue(Y);if(F.min.set(J-U,K-1.5,Z-1.5),F.max.set(J+U,K+1.5,Z+1.5),!!F.intersectsBox(B)){for(let ee=0;ee<E.length;ee+=3)if(C.a.fromBufferAttribute(D,E[ee]).applyMatrix4(I),C.b.fromBufferAttribute(D,E[ee+1]).applyMatrix4(I),C.c.fromBufferAttribute(D,E[ee+2]).applyMatrix4(I),F.intersectsTriangle(C)){_.add(R+"@"+O);break}}}}return{objects:L.length,hits:[..._]}}return{shadow:b,bed:n,origin:y,heart:A,geo:a,ledges:P,arch:r,checkRoute:S,update(C){const F=C.position;f.visible=F.y<.92,r.visible=f.visible&&F.distanceTo(r.position)<205,w.setFromProjectionMatrix(k.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),f.visible&&p&&p(w,F,F.y<-.6?184:1/0);for(const{a:_,balls:B,m:L,colors:R,stone:q,max:I,batch:E}of W)if(_.visible=f.visible&&_.boundingBox.distanceToPoint(F)<I,!!_.visible){for(let D=0;D<B.length;D++){const O=B[D];O.distanceToPoint(F)>I||!w.intersectsSphere(O)||E.place(L[D],q?null:R[D])}E.finish()}},dispose(){M.dispose(),e.grain.value.dispose(),i.traverse(C=>{var F,_;(F=C.geometry)==null||F.dispose(),(_=C.material)==null||_.dispose()})}}}const Lo=[[-24,18,18,8,-.43,.81],[8,13,13,5,.62,.52],[31,3,15,10,.88,.61],[-33,-9,20,7,-.7,.62],[-5,-17,16,9,.49,.49],[19,-23,18,6,-.59,.24],[-16,-34,12,7,-.35,.27],[6,-37,17,9,.32,.35],[33,-38,12,6,-.53,.46],[-9,-59,19,8,.5,.14],[20,-63,17,8,-.37,.21],[38,-68,14,7,.75,.51],[-28,-84,15,6,.18,.58],[5,-74,12,5,.12,.19]].map(([s,c,e,i,a,n])=>({x:s,z:c,a:e,b:i,c:Math.cos(a),s:Math.sin(a),broad:n}));function Io(s,c){const e=s+2.73*Math.sin(.28*c+.096*s)+.95*Math.sin(.96*s+.53*c),i=c+2.36*Math.cos(.36*s-.13*c)+.71*Math.cos(.47*s-.63*c);let a=0,n=0;for(const t of Lo){const h=e-t.x,f=i-t.z;if(Math.abs(h)>t.a+2||Math.abs(f)>t.a+2)continue;const p=1-((t.c*h+t.s*f)/t.a)**2-((t.c*f-t.s*h)/t.b)**2;p>a&&(a=p,n=t.broad)}const l=.44*Math.cos(.92*e+.73*i)+.32*Math.cos(.41*e-.67*i)+.24*Math.sin(1.43*e-.98*i);return[X(.13,.81,a+.47*l)*X(-.43,.21,l)*X(0,.36,a),n]}function No(s,c){const e=c?1024:2048,i=e/128,a=new Uint8Array(e*e),n=new ke(a,e,e,et);n.magFilter=Ae,n.minFilter=ct,n.generateMipmaps=!0,n.needsUpdate=!0,s.meadowShadow={value:n};function l(t,h,f){const p=(64+t)*i-.5,o=(98+h)*i-.5,d=(f*.25+.037)*i;if(!(p<3*d||p>e-3*d||o<3*d||o>e-3*d))for(let m=Math.floor(o-d);m<=o+1.77*d;m++)for(let x=Math.floor(p-d);x<=p+2.19*d;x++){const g=(x-p)/d,u=(m-o)/d,r=Math.max(0,1-g*g-u*u),P=Math.max(0,1-((g-.76)*.78)**2-((u-.32)*.98)**2),v=x+m*e;a[v]=Math.min(232,a[v]+(1-a[v]/240)*(199*r*r+66*P*P))}}return{map:n,root:l}}function Ro(s,c,e,i,a){const n=s.geo("Bank"),l=n.index.array,{position:t,color:h}=n.attributes,f=new H,p=new H,o=new H,d=new H,m=new H(-.44,.79,-.435).normalize(),x=c.shadows.value.image,{width:g,height:u}=x,r=ge(7503);for(let P=0;P<l.length;P+=3){const v=l[P],b=l[P+1],M=l[P+2];if(f.fromBufferAttribute(t,v),f.z<-102||f.z>40||Math.abs(f.x)>61||f.y<-35)continue;p.fromBufferAttribute(t,b).sub(f),o.fromBufferAttribute(t,M).sub(f),d.crossVectors(p,o);const z=Math.floor(Math.abs(d.y)*5.51+r());d.normalize();const T=X(.85,.99,d.y);if(!T)continue;const j=.49+.51*Math.max(0,d.dot(m));for(let W=0;W<z;W++){let y=r(),A=r();y+A>1&&(y=1-y,A=1-A);const w=f.x+y*p.x+A*o.x,k=f.y+y*p.y+A*o.y,S=f.z+y*p.z+A*o.z;if(k<-30||k>-2)continue;const[N,C]=Io(w,S);if(!N)continue;const F=Math.floor((128+w)*g/256),_=Math.floor((444+S)*u/512),B=x.data[F+_*g]/255;if(B>.21)continue;const L=(1-y-A)*h.getY(v)+y*h.getY(b)+A*h.getY(M),R=(1-y-A)*h.getX(v)+y*h.getX(b)+A*h.getX(M),q=j*X(-30,-23,k)*X(.35,.82,R),I=N*T*X(.18,.74,L)*q*(1-X(.05,.21,B));if(r()>I)continue;const E=r()<C?0:1,D=(E?.56:.43)*(.61+.59*r())*(.69+.37*N),O=r()*6.283,Y=r(),Z=2+Math.floor(1.9*r());for(let U=0;U<Z;U++){const J=U*(U%2?1:-1)*(.077+.053*r()),K=w+Math.cos(O+.23*U)*J,ee=S+Math.sin(O+.23*U)*J,le=D*(U?.52+.41*r():1),oe=r();if(e&&(U===2||U===1&&oe<.62))continue;const ie=U?s.bed(K,ee):k;i(K,ie-.039,ee,le,(Y+.371*U)%1,E,q),a(K,ee,le)}}}}const Eo=[[[1.484,.464,-2.75],[1.088,.75,-2.139],[2.054,.653,-2.123],[1.621,.965,1.916],[-2.778,1.332,-.194],[-1.51,.935,-1.776],[.132,1.244,-1.446],[2.578,.736,1.94],[2.705,.618,-2.164],[-3.157,1.103,-.463]],[[2.232,.714,-1.667],[1.484,.49,-2.75],[2.853,1.259,-.135],[1.088,.63,-2.139],[-2.852,.797,-1.949],[1.941,1.047,-1.188],[-3.4,.865,1.165],[-1.51,.825,-1.776],[.041,.974,2.122],[.132,.967,-1.446]]];function Oo(s,c,e){const i=ge(7921),a=new H,n=new ne;for(const l of s.children){if(!/^Atoll\d+$/.test(l.name))continue;const t=Eo[Number(l.name.slice(5))];if(t){for(let h=0;h<l.count;h++)if(l.getMatrixAt(h,n),!(n.elements[13]<-36))for(const f of t)i()>.38||(a.fromArray(f).applyMatrix4(n),!(a.y<-30||a.y<c.bed(a.x,a.z)+.12)&&e(a.x,a.y,a.z,.25+.28*i(),i(),2,.85))}}}const Xo=`
attribute vec4 base;
attribute vec3 habitat;
uniform float time;
uniform float limit;
uniform vec2 pixel;
varying vec3 C;
varying vec2 blade;
varying vec2 feather;
varying float along;
varying float foot;
void main(){
  float u=position.y,side=position.x,i=position.z;
  float seed=habitat.x,kind=habitat.y;
  float phase=base.x*.39+base.z*.54;
  vec3 view=cameraPosition-base.xyz;
  float d=length(view);
  float alive=1.-smoothstep(limit*.54,limit,d);
  float k=fract(seed*17.31+i*.618);
  float r=seed*6.283+i*2.4;
  float arc=r+(.34+1.4*k)*u;
  vec2 outwards=vec2(cos(r),sin(r));
  vec2 edge=vec2(-sin(arc),cos(arc));
  float len=base.w*(.65+.54*k)*alive;
  float wave=kind>1.5?u:1.;
  float surge=.65+.41*sin(time*1.19-phase-.92*wave);
  float ripple=sin(time*2.12+base.x*.9-base.z*.72-1.34*wave+.41*k);
  vec2 current=vec2(.91,-.36)*surge+vec2(.12,.18)*ripple;
  float dz=abs((viewMatrix*vec4(base.xyz,1.)).z);
  float px=max(.0001,2.*dz*pixel.y/projectionMatrix[1][1]);
  float lens=.85*px;
  float breadth=alive*(1.+smoothstep(2.,21.,d)*2.1);
  #ifdef LITE
  breadth*=1.49;
  #endif
  vec3 W;
  vec3 baseColor;
  if(kind<1.5){
    // One chord per blade, bent by the surge. Project the middle bow
    // normal to the chord so the two halves never fold over each other
    // when the current tips a shoot straight towards the camera.
    vec2 bend=current+outwards*(.14+.36*k);
    vec2 drift=outwards*(.008+.016*seed)*alive*sin(phase+time*1.26);
    float age=smoothstep(.67,1.,k);
    float weight=min(.52,.27*dot(bend,bend));
    vec3 tip=vec3(((.16+.2*age)*outwards+.69*bend)*len+drift,(1.-weight-.28*age)*len*1.15).xzy;
    vec3 bow=vec3(-(.1725*bend+.075*age*outwards)*len-drift,(.25*weight+.105*age)*len).xzy;
    vec3 axis=cross(view,tip);
    float projected=length(axis)/max(.01,d);
    float run=projected/px;
    vec3 lateral=axis*inversesqrt(max(.00001,dot(axis,axis)));
    float offset=dot(lateral,bow)*smoothstep(.45,2.4,run);
    offset=clamp(offset,-.46*projected,.46*projected);
    float gradient=2.*offset/max(.001,projected);
    float stretch=sqrt(1.+gradient*gradient);
    // A constant-width carrier avoids diagonal seams in subpixel leaves.
    // Interpolate the physical width of the twisted blade independently.
    breadth*=kind<.5?.009:.0058;
    float facing=dot(edge,lateral.xz);
    float taper=(.71+.31*sin(u*3.14))*(1.-.61*smoothstep(.79,1.,u));
    float width=1.25*breadth*taper*sqrt(.095+.905*facing*facing);
    float reach=1.28*breadth+lens;
    W=base.xyz+tip*u+lateral*(offset*4.*u*(1.-u)+side*reach*stretch);
    feather=vec2(width,reach)/lens;
    along=run*stretch;
    // The root is 39 mm under the sediment. Dissolve the sheath at the
    // actual contact, before the hard depth test cuts through the ribbon.
    foot=W.y-base.y-.039;
    baseColor=mix(vec3(.073,.147,.05),vec3(.248,.299,.091),seed);
    if(kind>.5)baseColor=mix(baseColor,vec3(.072,.193,.12),.51);
    baseColor=mix(baseColor,vec3(.29,.206,.084),age*smoothstep(.59,1.,u));
    baseColor=mix(vec3(.116,.074,.023),baseColor,smoothstep(.06,.35,u));
  }else{
    // Jointed fans on limestone have more sections and a wider lamina.
    vec2 bend=outwards*(.38+.43*k)+.28*current;
    float weight=min(.52,.27*dot(bend,bend));
    vec3 tangent=vec3(outwards*.16+bend*1.38*u,1.-2.*u*weight).xzy;
    vec3 axis=cross(view,tangent);
    along=length(axis)*len/max(.001,d*px);
    vec3 lateral=axis*inversesqrt(max(.08*d*d,dot(axis,axis)));
    float facing=dot(edge,lateral.xz);
    float width=.056*breadth*(.19+.88*abs(sin(9.425*u)))*sqrt(.021+.979*facing*facing);
    W=base.xyz+lateral*(width+lens)*side;
    W.xz+=len*(outwards*.16*u+bend*u*u*.69);
    W.y+=len*u*(1.-weight*u);
    feather=vec2(width,width+lens)/lens;
    foot=1.;
    baseColor=mix(vec3(.129,.169,.04),vec3(.36,.39,.116),k);
  }
  float tilt=.62+.38*abs(edge.x*.72-edge.y*.69);
  C=baseColor*(.17+1.07*u)*(.47+.53*habitat.z)*tilt*(.93+.44*k);
  blade=vec2(side*feather.y,u);
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,Vo=`
uniform float day;
varying vec3 C;
varying vec2 blade;
varying vec2 feather;
varying float along;
varying float foot;
void main(){
  // Integrate a compact reconstruction kernel over both blade edges.
  // The area follows the physical blade even if it is under a pixel wide.
  float s=abs(blade.x);
  float alpha=smoothstep(-1.,1.,feather.x-s)-smoothstep(-1.,1.,-feather.x-s);
  // Filter across the ends as well as the sides. During a forward
  // glide a foreshortened leaf can cross a whole sample in one frame.
  // Taper its projected area without widening neighbouring blades.
  alpha*=smoothstep(0.,1.92,blade.y*along)*smoothstep(0.,1.66,(1.-blade.y)*along);
  alpha*=smoothstep(.45,2.85,along);
  alpha*=smoothstep(.008,.078,foot);
  if(alpha<.005)discard;
  float u=blade.x/feather.y;
  float vein=1.-smoothstep(.015,.28,abs(u));
  vec3 pigment=C*(1.+.15*vein+.1*u);
  gl_FragColor=vec4(pigment*mix(vec3(.074,.169,.27),vec3(1.65,1.66,1.73),day),alpha);
}`;function Yo(s,c,e,i){const a=new oo,n=[],l=[],t=i?9:2,h=i?7:3;for(let r=0;r<h;r++)for(let P=0;P<=t;P++){const v=n.length/3;n.push(-1,P/t,r,1,P/t,r),P&&l.push(v-2,v-1,v,v,v-1,v+1)}a.setAttribute("position",new pe(n,3)),a.setIndex(l);const f=s.reduce((r,P)=>r+P.plants.length/4,0),p=(r,P)=>{const v=new pt(new Float32Array(f*P),P);return v.setUsage(ve),a.setAttribute(r,v),v},o=p("base",4),d=p("habitat",3),m=e?46:61,x=new te({uniforms:{time:c.time,day:c.day,limit:{value:m},pixel:{value:new vt}},transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:Xo,fragmentShader:Vo,side:be,defines:e?{LITE:1}:{}}),g=new re(a,x);g.renderOrder=2,g.name=i?"Reef algae":"Ribbon and thread grass",g.frustumCulled=!1,a.instanceCount=0;const u=new Uint8Array(s.length);return g.visible=!1,{mesh:g,update(r,P){c.pixel&&(x.uniforms.pixel=c.pixel);let v=!1;for(let M=0;M<s.length;M++){const z=s[M],j=z.bounds.distanceToPoint(r)<m&&P.intersectsBox(z.bounds);u[M]!==+j&&(v=!0,u[M]=+j)}if(!v)return;let b=0;for(let M=0;M<s.length;M++)if(u[M]){const z=s[M];o.array.set(z.plants,b*4),d.array.set(z.info,b*3),b+=z.plants.length/4}a.instanceCount=b,g.visible=b>0;for(const M of[o,d])b&&(M.clearUpdateRanges(),M.addUpdateRange(0,b*M.itemSize),M.needsUpdate=!0)}}}async function Zo(s,c,e,i){const a=new ft,n=s.quality==="low",l=[new Map,new Map],t=new H,h=new Ye,f=new ne;function p(m,x,g,u,r,P,v){const b=l[P===2?1:0],M=Math.floor(m/6)+256*Math.floor(g/6);b.has(M)||b.set(M,{bounds:new Qe,plants:[],info:[]});const z=b.get(M);z.plants.push(m,x,g,u),z.info.push(r,P,v),z.bounds.expandByPoint(t.set(m,x,g))}const o=No(i,n);Ro(e,i,n,p,o.root),Oo(c,e,p);const d=l.map((m,x)=>{const g=Array.from(m.values());for(const r of g)r.bounds.expandByScalar(1.7);const u=Yo(g,i,n,x===1);return a.add(u.mesh),u});return a.name="Shallow meadows",c.add(a),{update(m,x,g){if(a.visible=m.position.y<.92&&m.position.y>-121,!!a.visible){h.setFromProjectionMatrix(f.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse));for(const u of d)u.update(m.position,h)}},dispose(){a.removeFromParent(),o.map.dispose(),a.traverse(m=>{var x,g;(x=m.geometry)==null||x.dispose(),(g=m.material)==null||g.dispose()})}}}const Uo=`
if(wet>.002 && time>10.25 && time<15.65 && ray.z<-.09){
  float age=time-7.36;
  float first=max(0.,(eye.z+2.)/-ray.z);
  float last=min(d,(eye.z+18.5)/-ray.z);
  float stepLen=(last-first)/12.;
  vec3 startP=eye+first*ray;
  vec3 endP=eye+last*ray;
  if(stepLen>0. && max(startP.y,endP.y)>-5.7 && min(startP.y,endP.y)<.15){
    float dissolve=1.-smoothstep(3.65,8.29,age);
    float jitter=.18+.64*textureLod(grain,gl_FragCoord.xy/256.,0.).r;
    float scatter=0.;
    vec3 light=vec3(0.);
    for(int i=0;i<12;i++){
      float zeta=first+(float(i)+jitter)*stepLen;
      vec3 s=eye+zeta*ray;
      float x=s.x+5.55+.63*age;
      float z=s.z+10.+.44*sin(.65*x+age);
      float drop=-s.y;
      // Counter-rotating streaks under the two wings carry the finer bubbles
      // towards the surface. Each octave follows a different projection.
      float side=smoothstep(-.9,1.1,z);
      float ridge=abs(z)-1.34-(.24+.15*side)*age;
      float rise=drop+(.28+.12*side)*age;
      // Coarse bubbles are swept out along the underside of the wave, then
      // rise through the finer suspended bubbles as the two rolls slow down.
      float wheel=.94*rise-.31*x+.42*ridge;
      vec2 flow=vec2(x+.58*sin(1.72*rise+.37*z),rise+.42*cos(wheel));
      float curl=textureLod(grain,.0051*flow+.0011*vec2(z,.47*z),0.).r;
      float plume=textureLod(grain,.016*vec2(x+.51*drop,z-.73*rise+.49*sin(wheel))+.009*curl,0.).r;
      float channels=textureLod(grain,.069*flow+.014*plume+z*.00071,0.).r;
      float pulse=.51*curl+.26*plume+.23*channels;
      float toe=.95+(3.06+.87*side)*dissolve*exp(-.013*x*x)+2.38*(curl-.5);
      float shape=1.-.0095*x*x-.084*ridge*ridge-pow(max(0.,drop)/max(.59,toe),2.);
      float mask=smoothstep(-.09,.26,drop)*smoothstep(-.29,.52,shape+(pulse-.5)*2.16);
      float air=mask*smoothstep(.31,.73,pulse)*dissolve;
      air*=.61+.39*smoothstep(.35,2.34,abs(z)+plume);
      float opacity=(1.-scatter)*(1.-exp(-.39*stepLen*air));
      vec3 sunlit=mix(vec3(.068,.32,.403),vec3(.78,1.12,1.19),smoothstep(.21,.77,pulse));
      light+=opacity*sunlit*exp(-vec3(.033,.013,.0076)*zeta-.165*max(0.,drop));
      scatter+=opacity;
    }
    c=c*(1.-wet*scatter)+wet*light;
  }
}`;function Ho(s,c,e){const i=e?64:102,a=ge(7903),n=[],l=[];for(let p=0;p<i;p++){const o=(p+a())/i,d=p%2?-1:1,m=-13.8+17.8*o,x=-10+d*(1.04+a()*2.12),g=.18+.82*Math.sin(Math.PI*o),u=(1.95+3.02*a())*g*(.91+.23*Math.cos(1.22*m+d));for(let r=0;r<(e?16:23);r++){const P=.026+.072*a()**2;n.push(m+1.57*(a()-.5),d,x+1.72*(a()-.5)),l.push(7.1+.42*o+.66*a(),u*(.52+.61*a()),P,a())}}const t=new _e;t.setAttribute("position",new pe(n,3)),t.setAttribute("inlet",new pe(l,4));const h=new te({uniforms:c,transparent:!0,depthWrite:!0,vertexShader:`
    attribute vec4 inlet;
    uniform float time,wet;
    uniform vec2 pixel;
    varying float opacity;
    void main(){
      float dt=max(0.,time-inlet.x);
      float salt=inlet.w;
      float a=dt*1.11+22.4*salt;
      float sink=(1.-exp(-dt*1.74))*inlet.y;
      vec3 p=position;
      float side=p.y;
      float rise=.179+3.42*inlet.z;
      float roll=dt*1.14+.36*p.x-.82*inlet.y;
      p.y=dt*rise-sink+.13*sin(a)-.29*cos(roll);
      p.x+=.26*sin(.87*a)-dt*(.43+.26*salt);
      p.z+=side*(.21*cos(.71*a)+dt*(.16+.32*salt)+.46*sin(roll));
      vec4 q=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*q;
      gl_PointSize=clamp(.5*inlet.z*projectionMatrix[1].y/(pixel.y*max(1.,-q.z)),1.,6.);
      opacity=wet*smoothstep(.04,.65,-p.y)*(1.-smoothstep(2.18,7.51,dt))*(.45+.42*salt);
      if(opacity<.002)gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:`
    varying float opacity;
    void main(){
      vec2 uv=(gl_PointCoord-.5)*2.;
      float d=length(uv);
      if(d>1.)discard;
      float m=1.-smoothstep(.64,1.,d);
      if(m*opacity<.16)discard;
      float gleam=pow(max(0.,1.-length(uv+vec2(.23,.41))),3.);
      gl_FragColor=vec4(vec3(.42,.85,.96)+gleam*1.69,m*opacity*(.56+.44*d));
    }`}),f=new _t(t,h);return f.frustumCulled=!1,f.renderOrder=6,s.add(f),p=>{f.visible=p>9&&p<16.45}}const jt=new WeakMap;function ro(s,c){return jt.has(c)||jt.set(c,new dt().loadAsync(s.asset("deepseek/benthos.glb")).then(({scene:e})=>(e.traverse(i=>{var a;return(a=i.material)==null?void 0:a.dispose()}),e))),jt.get(c)}const Go=`
attribute float cover;
varying vec3 W,N,C;
uniform float time;
void main(){
  mat3 m=mat3(instanceMatrix);
  N=normalize(m*normal);
  W=(instanceMatrix*vec4(position*cover,1.)).xyz;
  float pulse=sin(.82*time+dot(W.xz,vec2(.71,.38)))+.28*sin(1.79*time+W.z);
  W.xz+=vec2(.036,.022)*pulse*color.a*color.a*cover;
  C=color.rgb*instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,$o=`
varying vec3 W,N,C;
uniform vec3 aim;
uniform sampler2D grain;
uniform float day,lit;
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=cameraPosition-W;
  float d=length(v);
  v/=max(.001,d);
  float dim=exp(.037*W.y);
  float key=max(0.,dot(n,normalize(vec3(-.44,.79,-.435))));
  vec3 sky=mix(vec3(.078,.162,.245),vec3(.55,.70,.78),day)*(.74+.26*n.y);
  vec3 direct=day*key*vec3(.72+.86*dim,1.,.94);
  float beam=smoothstep(.59,.995,dot(-v,aim))*exp(-.00083*d*d)*lit*(1.-.79*day);
  vec3 lamp=vec3(1.62,1.59,1.53)*beam*(.33+.67*max(0.,dot(n,v)));
  float pore=texture2D(grain,.15*(W.xz+W.y*vec2(.29,.93))).r;
  gl_FragColor=vec4(C*(sky+direct+lamp)*(.71+.62*pore),1.);
}`;function lo(s,c,e,i,a,n){const l=ge(n?8065:91683),t=["Gorgonian","Vase","Riftia"].map(v=>({name:v,geo:i.getObjectByName(v).geometry.clone(),items:[]})),h=new to,f=new H(0,1,0),p=new H,o=new H,d=new yt,m=[];function x(v,b,M,z,T){const{geo:j,items:W}=t[M],y=v.attributes.position,A=v.index.array,w=v.attributes.color,k=v.userData.surveyIndices??A.length;for(let S=0;S<44;S++){const N=Math.floor(l()*k/3)*3;if(!n&&(w.getW(A[N])<.92||y.getY(A[N])>1.94)||(h.a.fromBufferAttribute(y,A[N]).applyMatrix4(b),h.b.fromBufferAttribute(y,A[N+1]).applyMatrix4(b),h.c.fromBufferAttribute(y,A[N+2]).applyMatrix4(b),h.getMidpoint(p),h.getNormal(o),o.y<.08||!M&&o.y>.96)||!n&&h.getArea()<.027||M===2&&y.getY(A[N])>.57)continue;const{x:C,y:F,z:_}=p;if(F-c.bed(C,_)<.19*z||m.some(R=>R.distanceTo(p)<.84*z))continue;d.position.copy(p).addScaledVector(o,-.093*z),d.quaternion.setFromUnitVectors(f,o.lerp(f,M===2?.59:.39).normalize()),d.rotateY(T),d.scale.setScalar(z),d.updateMatrix();const B=j.boundingBox.clone().applyMatrix4(d.matrix).expandByScalar(.07);if(B.max.y>ue(Oe(B.min.z-1.8))-3.03||B.min.z<16&&B.max.z>-39&&B.min.x<38&&B.max.x>-38)continue;const L=new Dt;M||L.setRGB(.93,.81+.28*l(),.74+.63*l()),M===1&&L.setRGB(.76,.91,n?2.56:1.23),W.push({m:d.matrix.clone(),tint:L,b:B.expandByScalar(.062).getBoundingSphere(new tt)}),m.push(p.clone());return}}const g=new te({uniforms:e,vertexShader:Go,fragmentShader:$o,side:be,vertexColors:!0,transparent:!1,forceSinglePass:!0}),u=[];function r(){for(const v of t){const b=v.items.length;if(!b)continue;v.geo.setAttribute("cover",new pt(new Float32Array(b).fill(1),1).setUsage(ve));const M=v.mesh=new Xe(v.geo,g,b);M.name="Fan"+v.name,M.frustumCulled=!1,M.instanceMatrix.setUsage(ve),v.items.forEach(({m:z,tint:T},j)=>{M.setMatrixAt(j,z),M.setColorAt(j,T)}),M.instanceColor.setUsage(ve),v.batch=zt(M,v.geo.attributes.cover),s.add(M),u.push(M)}}function P(v,b){for(const{batch:M,items:z}of t)if(M){for(const{b:T,m:j,tint:W}of z){const y=v.position.distanceTo(T.center),A=Math.min(2.2,T.radius),w=(a?33:43)+A*(a?8:10);y>=w||!b.intersectsSphere(T)||M.place(j,W,X(w,w-20,y))}M.finish()}}return{settle:x,finish:r,update:P,meshes:u,dispose(){for(const v of u)s.remove(v),v.dispose();for(const{geo:v}of t)v.dispose();g.dispose()}}}const Ko=`
attribute float horizon;
varying float cover;
varying vec3 W,N,C;
void main(){
  cover=horizon;
  mat3 m=mat3(instanceMatrix);
  N=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
  W=(instanceMatrix*vec4(position,1.)).xyz;
  C=color.rgb;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,Jo=`
varying float cover;
varying vec3 W,N,C;
uniform sampler2D grain;
uniform vec3 aim,beacon;
uniform float lit,wake;
float g(vec2 p){return texture2D(grain,p).r;}
float stone(vec3 p,vec3 weight){
  return dot(weight,vec3(g(p.yz),g(p.zx),g(p.xy)));
}
void main(){
  if(cover<1. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))>=cover)discard;
  vec3 n=normalize(N);
  vec3 v=cameraPosition-W;
  float d=length(v);
  v/=max(.001,d);
  vec3 weight=n*n;
  vec3 p=W*vec3(.65,1.,.74);
  float warp=stone(.009*p,weight);
  float flake=stone(.045*p+.011*warp,weight);
  float grit=stone(.15*p,weight);
  float bands=sin(W.y*5.+warp*14.+W.z*.43);
  float oxide=smoothstep(.52,.95,C.b+.3*warp+.09*bands);
  float crust=smoothstep(.36,1.16,C.g+.4*flake-.15+.024*bands);
  vec3 basalt=mix(vec3(.085,.106,.13),vec3(.41,.228,.088),oxide);
  vec3 albedo=mix(basalt,vec3(.54,.53,.44),crust)*(.42+.5*warp+.6*grit);
  float beam=smoothstep(.60,.996,dot(-v,aim))*exp(-.00064*d*d)*lit;
  float edge=pow(1.-max(0.,dot(n,v)),2.4);
  float sky=.28+.72*max(0.,dot(n,normalize(vec3(-.5,.69,.49))));
  vec3 light=vec3(.076,.28,.54)*(sky+.4*edge);
  light+=vec3(1.15,1.24,1.32)*beam*(.18+.82*max(0.,dot(n,v)));
  vec3 delta=beacon-W;
  float scatter=exp(-.00187*dot(delta,delta));
  light+=vec3(.025,.83,1.35)*scatter*(.25+wake*2.6)*(.27+.73*max(0.,dot(n,normalize(delta))));
  vec3 glint=vec3(.46,.67,.8)*smoothstep(.74,.9,grit)*pow(max(0.,dot(n,v)),8.)*beam;
  gl_FragColor=vec4((albedo*light+glint)*(.12+.99*C.r),1.);
}`,Qo=`
uniform float time;
varying vec2 xy;
varying float age,seed,nearFade;
void main(){
  vec3 mouth=instanceMatrix[3].xyz;
  seed=instanceMatrix[1].y;
  age=fract(instanceMatrix[0].x+time*(.124+.018*sin(seed)));
  float height=instanceMatrix[2].z;
  // Let each puff form just below the lip of the Blender chimney, so
  // the softer birth does not open a gap even with only 19 layers.
  float rise=age-.024*(1.-smoothstep(0.,.24,age));
  vec3 drift=vec3( .48*age*age + .044*age*sin(12.*age-time*1.6+seed),
                   rise, .096*age*cos(5.*age-time+seed));
  vec4 mv=viewMatrix*vec4(mouth+drift*height,1.);
  float radius=height*(.027+.27*age);
  // A pitched view can pass through the upper cloud. Fade the sheet
  // before the near plane can drop all its pixels in the same frame.
  nearFade=smoothstep(.14+.12*radius,.56+.91*radius,-mv.z);
  mv.xy+=position.xy*radius;
  xy=position.xy;
  gl_Position=projectionMatrix*mv;
}`,ea=`
uniform sampler2D grain;
uniform float time,progress;
varying vec2 xy;
varying float age,seed,nearFade;
void main(){
  vec2 p=xy*.010+vec2(.013*seed+age*.037,-.0014*time);
  float density=texture2D(grain,p).r*.55+texture2D(grain,p*3.1).r*.45;
  float edge=dot(xy,xy)*.95+.73-density*1.42;
  float thickness=(1.-smoothstep(.06,.91,edge))*(1.-smoothstep(.06,1.,age));
  // Each emission starts from zero, overlapping the preceding layer at
  // the mouth. Dense patches must also die before the billboard edge.
  thickness*=nearFade*smoothstep(0.,.026,age)*(1.-smoothstep(.53,1.,dot(xy,xy)));
  float shimmer=smoothstep(.12,.55,edge)*smoothstep(.33,.69,density)*(.5+.38*xy.x);
  vec3 core=vec3(.001,.003,.006)+vec3(.041,.092,.122)*age*density;
  gl_FragColor=vec4(core+vec3(.12,.27,.38)*shimmer,thickness*.72*smoothstep(.13,.25,progress));
}`;async function ta(s,c,e,i){const[{scene:a},n,l]=await Promise.all([new dt().loadAsync(s.asset("deepseek/vents.glb")),ro(s,e),e]),t=new te({uniforms:i,vertexColors:!0,vertexShader:Ko,fragmentShader:Jo}),h=new te({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:Qo,fragmentShader:ea}),f=s.quality==="low",p=ge(77053),o=new Map,d=new ft,m=new yt,x=[],g=new H,u=new Map;d.name="Hydrothermal field";const r=lo(d,l,i,n,f,!0);c.add(d);function P(w,k,S,N,C,F,_,B=!1){const L=a.getObjectByName(w).geometry;L.boundingBox||L.computeBoundingBox();const R=l.bed(k,S),q=L.boundingBox,I=Math.abs(Math.sin(_))*N*Math.max(-q.min.x,q.max.x)+Math.abs(Math.cos(_))*F*Math.max(-q.min.z,q.max.z),E=ue(Oe(S-I-1.8))-R-3.8;if(S>-348&&Math.abs(k)<55+I&&(C=Math.min(C,E/q.max.y)),C<.18)return;m.position.set(k,R,S),m.scale.set(N,C,F),m.rotation.y=_,m.updateMatrix();const D=L.attributes.position;if(!u.has(w)){const Y=[],Z=w==="Sulfide"?-.18:-.43;for(let U=0;U<D.count;U++)D.getY(U)<Z&&Y.push(U);u.set(w,Y)}let O=0;for(const Y of u.get(w))g.fromBufferAttribute(D,Y).applyMatrix4(m.matrix),O=Math.max(O,g.y-l.bed(g.x,g.z)+.08);m.position.y-=O,m.updateMatrix(),o.has(w)||o.set(w,[]),o.get(w).push(m.matrix.clone()),B&&C-O>.42&&x.push([k,R+C-O,S,Math.min(16,C*.88+3)]),l.shadow(k,S,Math.max(N,F)*1.19)}function v(w,k,S,N,C=!0){P("Sulfide",w,k,S*.214,S,S*.19,N,C);for(let F=0;F<9;F++){const _=F*2.4+N,B=(.115+.36*p())*S,L=S*(.17+p()**2*.55);P("Spire",w+B*Math.cos(_),k+B*Math.sin(_),L*.24,L,L*.2,_,C&&F===1)}}v(-11,-204,13,.7),v(-18,-207,7.1,2.9,!1),v(-36,-233,15.2,3.9),v(-31,-240,8.8,.55,!1),v(-6,-277,11.3,1.8),v(56,-263,29,.3,!1),v(-41,-392,15.8,3.1,!1);function b(w,k,S,N,C,F,_){const B=Math.cos(S),L=Math.sin(S);for(let R=0;R<_;R++){const q=2*R/(_-1)-1,I=(2*p()-1)*F*1.78+1.55*F*Math.sin(q*4+.94),E=w+N*B*q-L*I,D=k+N*L*q+B*I,O=F*(.57+.71*p()),Y=C*(1-.74*q*q)*(.34+.91*p());P(R%3?"Column":"Joint",E,D,O,Y,O*.81,S+1.8*p());for(let Z=0;Z<3;Z++){const U=(.95+p()*2.4)*F,J=(p()-.5)*2*F,K=O*(.34+p()*.88);P("Slab",E-U*L+B*J,D+U*B+L*J,K,Y*(.08+.29*p()),K*.72,6.28*p())}}}b(-39,-184,-.47,22,16,2.9,13),b(39,-216,.64,29,27,4.9,15),b(-11,-247,.32,16,9.3,2.45,10),b(-69,-281,-1.01,36,32,5.2,16),b(14,-301,-.73,23,13.8,3.13,11),b(-12,-321,-.22,10,4.6,1.6,10),b(32,-410,.2,34,17,4.9,15),b(-50,-419,.94,28,27,4.2,12);for(let w=0;w<45;w++){const k=w*2.4,S=8.8+p()**2*17,N=S*Math.cos(k),C=-382+S*.68*Math.sin(k),F=C>-382&&Math.abs(N)<8,_=(.96+2.06*p())*(F?.57:1),B=_*(.37+p()*.58)*(F?.32:1);P("Slab",N,C,_,B,_*.74,k)}const M=ge(36714);for(const[w,k]of o){const S=a.getObjectByName(w).geometry;for(const N of k){const C=N.elements[12],F=N.elements[14];if(w==="Sulfide"&&F>-303&&C<0)for(let _=0;_<6;_++)r.settle(S,N,2,.81+.53*M(),M()*6.28);else if((w==="Column"||w==="Joint")&&F>-328&&Math.abs(C)<46&&M()>.7){const _=.43*Math.sin(.15*F);r.settle(S,N,0,1.28+.68*M(),_),r.settle(S,N,0,.55+.38*M(),_+.31);for(let B=0;B<2;B++)r.settle(S,N,1,.58+.72*M(),M()*6.28)}}}r.finish();const z=[],T=new Ye,j=new ne;for(const[w,k]of o){const S=new Xe(a.getObjectByName(w).geometry,t,k.length);k.forEach((F,_)=>S.setMatrixAt(_,F)),S.geometry.computeBoundingSphere(),S.instanceMatrix.setUsage(ve),S.frustumCulled=!1;const N=k.map(F=>S.geometry.boundingSphere.clone().applyMatrix4(F)),C=new pt(new Float32Array(k.length).fill(1),1).setUsage(ve);S.geometry.setAttribute("horizon",C),z.push({items:k,bounds:N,batch:zt(S,C)}),S.name=w,d.add(S)}const W=f?19:29,y=new Bt(2,2),A=new Xe(y,h,W*x.length);return x.forEach(([w,k,S,N],C)=>{for(let F=0;F<W;F++){const _=new ne().makeScale(F/W,1+C*2.41,N).setPosition(w,k,S);A.setMatrixAt(C*W+F,_)}}),A.name="Mineral plumes",A.frustumCulled=!1,d.add(A),{update(w,k,S){if(d.visible=k>.045,!!d.visible){T.setFromProjectionMatrix(j.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),r.update(w,T);for(const{batch:N,items:C,bounds:F}of z){for(let _=0;_<C.length;_++){const B=F[_];if(!T.intersectsSphere(B))continue;const L=B.distanceToPoint(w.position),R=Math.min(f?119:162,B.radius*(f?33:47));L>=R||N.place(C[_],null,1-G.smoothstep(L,.68*R,R))}N.finish()}A.visible=k>.13}},dispose(){r.dispose(),c.remove(d),d.children.forEach(w=>w.dispose()),a.traverse(w=>{var k,S;(k=w.geometry)==null||k.dispose(),(S=w.material)==null||S.dispose()}),y.dispose(),t.dispose(),h.dispose()}}}function oa(){const e=new Float32Array(16384),i=new Float32Array(16384),a=new Uint8Array(16384*4);let n=41293;const l=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function t(o,d,m,x,g=!1){const u=1/(m*m);for(let r=Math.ceil(d-m);r<=d+m;r++){const P=(r&127)*128,v=1-(r-d)*(r-d)*u;for(let b=Math.ceil(o-m);b<=o+m;b++){const M=v-(b-o)*(b-o)*u;if(M<=0)continue;const z=P+(b&127);g&&(i[z]=Math.max(i[z],x*M)),e[z]+=(g?.1:1)*x*M*M}}}for(let o=0;o<39;o++)t(l()*128,l()*128,11+l()*13,.7+l()*1.4);for(let o=0;o<324;o++){const d=(o%18+l()*.85)*128/18,m=(Math.floor(o/18)+l()*.85)*128/18,x=5.2+l()*2.5;t(d,m,x,x*(.213+.082*l()),!0);for(let g=0;g<5;g++){const u=d+(l()-.5)*x*1.6,r=m+(l()-.5)*x*1.6;t(u,r,1.5+l()*1.7,.33),t(u,r,1.29,-.41)}}for(let o=0;o<e.length;o++)e[o]+=.9*i[o];function h(o,d){return e[(d&127)*128+(o&127)]}function f(o){return Math.max(0,Math.min(255,Math.round(128+127*o)))}for(let o=0;o<128;o++)for(let d=0;d<128;d++){const m=(128*o+d)*4,x=(h(d-5,o)+h(d+5,o)+h(d,o-5)+h(d,o+5))*.25;a[m]=f((h(d-1,o)-h(d+1,o))*.5),a[m+1]=f((h(d,o-1)-h(d,o+1))*.5),a[m+2]=f(.65*(h(d,o)-x)),a[m+3]=128}for(let o=0;o<21;o++)for(let d=0;d<23;d++){const m=(d+.5*(o&1)+l()*.42)*128/23,x=(o+l()*.45)*128/21,g=1.68+l()*.78;for(let u=Math.floor(x)-3;u<=x+4;u++)for(let r=Math.floor(m)-3;r<=m+3;r++){const P=(r-m)/g,v=(u-x)/g,b=1-P*P-v*v*.61;if(b<=0)continue;const M=Math.max(0,1-P*P*2.08-(v-.28)*(v-.28)*2.06);a[4*((u&127)*128+(r&127))+3]=f(.79*b-1.78*M)}}const p=new ke(a,128,128);return p.wrapS=p.wrapT=wt,p.minFilter=ct,p.magFilter=Ae,p.generateMipmaps=!0,p.needsUpdate=!0,p}const aa=`
uniform sampler2D corallites;
vec4 poritesRelief(vec3 W,vec3 n,out float cups){
  vec3 p=W/1.66;
  vec3 weight=n*n;
  weight*=weight;
  weight/=max(.001,dot(weight,vec3(1.)));
  vec4 a=(texture2D(corallites,p.zy+.37,.1)-128./255.)*weight.x;
  vec4 b=(texture2D(corallites,p.zx+.61,.1)-128./255.)*weight.y;
  vec4 c=(texture2D(corallites,p.xy,.1)-128./255.)*weight.z;
  vec3 slope=vec3(b.y+c.x,a.y+c.y,a.x+b.x);
  float fade=1.-smoothstep(.045,.155,length(fwidth(W)));
  cups=(a.w+b.w+c.w)*fade;
  vec3 raised=normalize(n+(slope-n*dot(slope,n))*(2.05*fade));
  return vec4(raised,1.+.50*fade*(a.z+b.z+c.z));
}`,Xt=[[-27,-51,22,11,.32,1.64,24],[10,-56,21,9,-.63,1.63,22],[31,-49,16,8,.42,1.18,15],[-12,-84,23,12,.37,1.86,26],[29,-93,24,15,.94,2.01,31],[9,-113,19,8,.26,1.48,17],[-27,-124,22,14,-.53,2.15,21],[37,-140,16,10,-.82,1.82,16],[-5,-148,17,9,.16,1.37,13],[4,-132,26,9,-.39,2.45,18],[-23,-164,18,10,.74,2.13,15],[18,-73,11,5,-.31,1.84,7]],sa=[[50,-27,15,7,.82,1.45,8],[74,-50,12,9,-.58,1.72,6],[62,-4,16,6,-.31,1.35,7],[25,28,15,7,.26,1.53,9],[-15,39,19,8,-.63,1.81,8],[-49,4,14,5,1.13,1.26,6],[-69,-32,17,8,.46,1.49,8],[44,-12,8,6,-.52,.92,4],[8,22,9,4,-.37,1.14,5],[-46,-16,11,5,.27,1.12,5]],ia=`
varying vec3 W,N,C;
varying float growth,flute;
attribute vec2 coverage;
attribute float arc,wideArc;
attribute vec3 widePosition,wideNormal;
attribute vec4 wideColor;
uniform sampler2D reliefMap;
uniform float rowCount,secondHead;
varying float fromBed;
varying vec3 bedCoord;
void main(){
  float k=coverage.x;
  vec3 q=mix(position,widePosition,k);
  vec3 localNormal=mix(normal,wideNormal,k);
  vec4 pigment=mix(color,wideColor,k);
  mat3 m=mat3(instanceMatrix);
  // Inverse transpose, also correct on heads sheared onto a sloping bank.
  N=normalize(mat3(cross(m[1],m[2]),cross(m[2],m[0]),cross(m[0],m[1]))*localNormal);
  W=(instanceMatrix*vec4(q,1.)).xyz;
  // Each instance carries its own patch of bathymetry in local XZ.
  // Lower just the buried skirt. Coral surfaces and fish bounds stay put.
  vec2 uv=clamp(q.xz/12.+.5,0.,1.);
  bedCoord=vec3(uv.x,.5*(uv.y+step(secondHead,coverage.y)),q.y);
  uv=(uv*23.+.5)/24.;
  uv.y=(uv.y+coverage.y)/rowCount;
  float groundOffset=texture2D(reliefMap,uv).r*32.-16.;
  fromBed=q.y*m[1].y-groundOffset;
  // Ease the next two limestone rings down over steep banks too. Moving
  // only the lowest ring used to pull individual corners into long spikes.
  float skirt=smoothstep(.17,.51,-q.y);
  float apron=step(.92,pigment.a)*smoothstep(-.28,.38,-q.y);
  float seat=max(max(0.,fromBed+.46)*skirt,max(0.,fromBed-.18)*apron);
  W.y-=seat;
  fromBed-=seat;
  C=pigment.rgb*instanceColor;
  growth=pigment.a;
  flute=mix(arc,wideArc,k);
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,na=`
varying vec3 W,N,C;
varying float growth,flute;
varying float fromBed;
varying vec3 bedCoord;
uniform sampler2D grain,canopy;
uniform vec3 aim;
uniform float day,lit;
${aa}
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=cameraPosition-W;
  float d=length(v);
  v/=max(d,.001);
  vec2 p=W.xz+vec2(.38,1.1)*W.y;
  float patina=texture2D(grain,.007*p).r;
  float pores=texture2D(grain,.13*p+.0017*patina).r;
  float speckle=texture2D(grain,.38*p).r;
  float cups;
  vec4 raised=poritesRelief(W,n,cups);
  float twig=step(.916,growth)*step(growth,.97);
  float maturity=clamp((growth*65535.-60700.)/2600.,0.,1.);
  float massive=1.-step(.15,growth);
  float bedrock=step(.982,growth);
  float plate=step(.238,growth)*step(growth,.8);
  n=normalize(mix(n,raised.xyz,1.73*massive+1.37*bedrock+.53*plate+.64*twig));
  vec3 sunlight=normalize(vec3(-.44,.79,-.435));
  float sun=max(0.,dot(sunlight,n));
  float beam=smoothstep(.62,.995,dot(-v,aim))*exp(-.0016*d*d)*lit*(1.-.86*day);
  vec3 sky=mix(vec3(.045,.092,.18),vec3(.51,.76,.82),day)*(.69+.31*n.y);
  vec3 key=vec3(.72+.98*exp(.041*W.y),1.,.98)*sun*day*1.41;
  vec3 lamp=vec3(1.6,1.72,1.78)*beam*(.17+.83*max(dot(n,v),0.));
  // Montipora ribs radiate across the growth edge. The grooves follow
  // the curved sheet and are filtered out before they alias in motion.
  float fine=1.-smoothstep(.029,.134,length(fwidth(W)));
  // A scroll folds back into the same colony at both ends. White
  // growth margins there read as two bright cuts through the centre.
  float arcT=(abs(flute)-1.)/(flute<0.?123.:198.);
  float awayFromCore=smoothstep(.0,.125,min(arcT,1.-arcT));
  float phase=abs(flute)+4.1*growth+3.3*patina+1.32*pores;
  float ridged=(1.-smoothstep(1.,3.6,fwidth(phase)))*plate;
  float flutes=cos(phase)*ridged;
  float grooves=sin(phase*.5-.84)*plate*(1.-smoothstep(2.,6.5,fwidth(phase)));
  float bands=.079*cos(growth*51.+patina*3.3+pores*.9)*plate*fine;
  float micro=(.57+.64*pores+.218*speckle)*(.57+.86*patina);
  micro*=1.+bands+.176*flutes+.037*grooves;
  micro*=1.+plate*(.34*(patina-.54)+.32*(pores-.50));
  micro*=1.+bedrock*(.62*(patina-.5)+.39*(pores-.51));
  micro*=mix(1.,raised.w*1.45-.45,massive+bedrock);
  float slope=smoothstep(26.,74.,-W.y);
  vec3 pigment=mix(C,vec3(dot(C,vec3(.31,.57,.12))),.072+.21*slope);
  // Fine carbonate rims break up the repeated disc edges. Lower colonies
  // see less warm direct light, even when facing the surface.
  float edgeNoise=.024*(pores-.5)+.027*(speckle-.5);
  float spread=clamp(fwidth(growth)*.48,.014,.073);
  float rim=plate*awayFromCore*smoothstep(.741-spread,.741+spread,growth+edgeNoise);
  // The pigmented tissue ends just inside the band of new skeleton.
  float ochre=plate*smoothstep(.41,.68,growth+edgeNoise);
  pigment*=mix(vec3(1.),vec3(1.16,1.03,.71),ochre);
  pigment=mix(pigment,vec3(.099,.076,.021),plate*.49*smoothstep(.51,.78,patina));
  pigment*=mix(vec3(1.),vec3(.78,.88,.97),slope);
  pigment+=vec3(.193,.229,.19)*rim*(.29+.71*patina);
  // Pale leading rim and a cooler bounce under each shelf.
  pigment*=mix(vec3(1.),vec3(.66,.80,.86),plate*(1.-smoothstep(-.65,.1,n.y)));
  // Sand settles in uneven crevices where a ledge meets the seabed.
  // Keep a band of bounced light beneath the shaded overhang.
  float buried=1.-smoothstep(.01,.58,fromBed+.39*(patina-.5)+.19*(pores-.5));
  vec3 foot=vec3(.215,.202,.15)*(.42+.52*patina+.19*speckle);
  vec3 rock=pigment*micro*(sky+key+lamp);
  vec3 iron=vec3(.48,.41,.29)*smoothstep(.30,.83,patina);
  rock*=mix(vec3(1.),vec3(.49,.58,.47)+iron,bedrock);
  // Project the upper surface of the same Blender head onto lower
  // shelves. In the distance the baked vertex occlusion takes over.
  float cover=texture2D(canopy,bedCoord.xy).r*(255./64.);
  float height=cover-bedCoord.z;
  float sheltered=smoothstep(.076,.268,height)*smoothstep(.05,.22,cover);
  sheltered*=1.-smoothstep(12.,38.,d);
  rock*=mix(vec3(1.),vec3(.225,.31,.422),sheltered);
  float reflectance=dot(sunlight,n)*.5+.5;
  rock*=mix(1.,.42+.635*reflectance,plate+massive);
  rock+=rim*day*vec3(.033,.057,.049)*(.28+.72*sun)*(1.-sheltered);

  // At a distance a branchlet spans a pixel or less. Integrate the
  // opposing slopes of its cross-section into one diffuse highlight.
  // Cap grazing highlights while keeping the gaps between branches open.
  float soft=twig*smoothstep(5.,20.,d);
  float remote=smoothstep(18.,65.,d);
  vec3 branch=pigment*(mix(sky,vec3(.38,.51,.61)*(.18+.82*day),.62)+.21*key+lamp*.79+day*vec3(.20,.21,.22))*mix(1.,micro,.21);
  branch=mix(branch,vec3(.073,.074,.074),.23+.40*remote);
  rock=mix(rock,branch,soft);
  // Blend back a little skylight on the exposed axial bud. Retain
  // contact darkening underneath a shelf and at the fork junctions.
  float tip=smoothstep(.71,.99,maturity);
  float tipLight=tip*(1.-.88*sheltered);
  rock+=twig*tipLight*vec3(.066,.084,.082)*(sky+key*.27+lamp*.48);
  rock*=1.+twig*(1.24*cups*(1.-.71*tip)+.09*(maturity-.55))*(1.-remote);
  vec3 ambient=foot*(sky+.25*key+lamp+vec3(.094,.185,.23)*day);
  float crevice=smoothstep(.03,1.16,fromBed+.24*(patina-.5));
  gl_FragColor=vec4(mix(rock,ambient,.84*buried)*mix(.46,1.,crevice),1.);
}`;function ra(s,c){const e=[[],[]],i=[],a=ge(9018),n=ge(314);for(const[l,t]of[...Xt,...sa].entries()){const h=l>=Xt.length,f=h?n:a,[p,o,d,m,x,g,u]=t,r=Math.cos(x),P=Math.sin(x);for(let v=0;v<u;v++){const b=Math.sqrt(v/u),M=v*2.4+.74*f(),z=b*d*Math.cos(M),T=b*m*Math.sin(M),j=l===1&&v===12?1.08:0,W=p+z*r-T*P-j,y=o+z*P+T*r+.11*j,A=g*(1.21-.56*b)*(.76+.5*f()),w=f()<.5?0:1,k=f()*Math.PI*2,S=A*(.82+.35*f()),N=A*(.88+.29*f()),C=A*(.86+.5*f()),F=.5+.5*Math.cos(.117*W+.055*y),_=new Dt().setRGB(.82+f()*.22+.31*F,.87+f()*.24,1.05+f()*.24-.35*F);if(!h&&y+6*A>-38||i.some(U=>Math.hypot(W-U.x,y-U.z)<2.5*(A+U.s)))continue;const B=s.bed,L=B(W,y),R=2.8*A,q=(B(W+R,y)-B(W-R,y))/(2*R),I=(B(W,y+R)-B(W,y-R))/(2*R);if(Math.hypot(q,I)>.93)continue;const E=C*(1+.17*Math.cos(.103*W-.157*y)-.13*X(-78,-142,y)),D=new ne().makeRotationY(k).scale(new H(S,E,N)),O=D.elements;O[1]=q*O[0]+I*O[2],O[9]=q*O[8]+I*O[10];const Y=c[w].box;if(h){const U=Y.clone().applyMatrix4(D);if(W+U.min.x<38&&W+U.max.x>-38&&y+U.min.z<17&&y+U.max.z>-39)continue}let Z=L-.175*A;for(const U of[Y.min.x,Y.max.x])for(const J of[Y.min.z,Y.max.z]){const K=h?0:ue(Oe(y+O[2]*U+O[10]*J));Z=Math.min(Z,K-3.25-O[1]*U-O[9]*J-E*Y.max.y)}if(!(Z<L-1.14*E)){D.setPosition(W,Z,y);for(const[U,J,K]of[[0,0,2.08],[-1.15,.3,1.89],[1.53,-.08,1.94],[1.17,1.54,1.55],[-2.47,-1.11,1.39],[1.83,-1.74,1.06]])s.shadow(W+U*O[0]+J*O[8],y+U*O[2]+J*O[10],K*A);e[w].push({m:D,color:_,s:A,outer:h,center:new H(W,Z+E,y),sphere:Y.clone().applyMatrix4(D).getBoundingSphere(new tt)}),i.push({x:W,z:y,s:A})}}}return e}function la(s,c){const e=s.flat(),i=new Uint8Array(576*e.length),a=new H;e.forEach((l,t)=>{l.tile=t;for(let h=0;h<24;h++)for(let f=0;f<24;f++){a.set(12*f/23-6,0,12*h/23-6).applyMatrix4(l.m);const p=c.bed(a.x,a.z)-a.y;i[(t*24+h)*24+f]=G.clamp(Math.round((p+16)*255/32),0,255)}});const n=new ke(i,24,24*e.length,et);return n.minFilter=n.magFilter=Ae,n.needsUpdate=!0,n}function Vt(s,c){const e=s.getAttribute(c?"_collapse":"_shelf");if(e.itemSize===2){for(const h of["position","normal","color","arc"]){const f=c.getAttribute(h),p="wide"+h[0].toUpperCase()+h.slice(1),o=new lt(new f.array.constructor(e.count*f.itemSize),f.itemSize,f.normalized);for(let d=0;d<e.count;d++)o.copyAt(d,f,e.getY(d));s.setAttribute(p,o)}return c}const i=new _e,a=new Map,n=[],l=s.index.array;function t(h){return a.has(h)||a.set(h,a.size),a.get(h)}for(let h=0;h<l.length;h+=3){const f=e.getX(l[h]),p=e.getX(l[h+1]),o=e.getX(l[h+2]);f!==p&&p!==o&&f!==o&&n.push(t(f),t(p),t(o))}i.setIndex(n);for(const h of["position","normal","color","arc"]){const f=s.getAttribute(h),p="wide"+h[0].toUpperCase()+h.slice(1),o=x=>new lt(new f.array.constructor(x*f.itemSize),f.itemSize,f.normalized),d=o(e.count),m=o(a.size);for(let x=0;x<e.count;x++)d.copyAt(x,f,e.getX(x));for(const[x,g]of a)m.copyAt(g,f,x);s.setAttribute(p,d),i.setAttribute(h,m),i.setAttribute(p,m)}return i.computeBoundingBox(),i}function Yt(s){const c=new Float32Array(s.attributes.position.count);for(const[e,i,a]of s.userData.fans||[]){const n=i===37||i===25||i===13?198:123,l=n===198?1:-1;for(let t=0;t<i;t++)c.fill(l*(1+n*t/(i-1)),e+t*a,e+(t+1)*a)}s.setAttribute("arc",new lt(c,1))}async function ca(s,c,e,i){const[{scene:a},n,l]=await Promise.all([new dt().loadAsync(s.asset("deepseek/atoll.glb")),ro(s,e),e]),t=[0,1].map(W=>{const y=a.getObjectByName("Head"+W).geometry,A=a.getObjectByName("Head"+W+"Far").geometry,w=A.userData.survey,k=y.boundingBox.clone().union(A.boundingBox);if(w)for(const C of w)k.expandByPoint(new H().fromArray(C));Yt(y),Yt(A);const S=Vt(y,A),N=S.hasAttribute("_shelf")?Vt(S):null;return{near:y,far:S,shelf:N,box:k}}),h=ra(l,t);let f=!0;function p(){const W=new H,y=new H;for(const[A,w]of h.entries()){const{position:k,color:S}=t[A].near.attributes,[N,C]=t[A].near.userData.domeRings||[5,8];for(let F=0;F<k.count;F++){if(S.getW(F)!==0)continue;y.set(0,0,0);for(let B=0;B<C;B++)y.add(W.fromBufferAttribute(k,F+B));y.multiplyScalar(1/C),W.fromBufferAttribute(k,F+C);const _=Math.hypot(W.x-y.x,W.z-y.z);if(Math.hypot(y.x,y.z)>1.85)for(const B of w)W.copy(y).applyMatrix4(B.m),W.y-l.bed(W.x,W.z)<.35&&l.shadow(W.x,W.z,Math.max(.46,1.29*_*B.s));F+=N*C-1}}i.shadows.value.needsUpdate=!0,f=!1}const o=la(h,l),d=oa(),m=new Uint8Array(192*384);for(const[W,y]of t.entries()){const A=atob(y.near.userData.canopy||"");for(let w=0;w<A.length;w++)m[W*192*192+w]=A.charCodeAt(w)}const x=new ke(m,192,384,et);x.magFilter=Ae,x.minFilter=ct,x.generateMipmaps=!0,x.needsUpdate=!0;const g={...i,canopy:{value:x},secondHead:{value:h[0].length-.5},corallites:{value:d},reliefMap:{value:o},rowCount:{value:o.image.height/24}},u=new te({uniforms:g,side:be,vertexColors:!0,transparent:!1,forceSinglePass:!0,vertexShader:ia,fragmentShader:na}),r=[],P=h.map((W,y)=>{function A(C,F){C.setAttribute("coverage",new pt(new Float32Array(2*W.length),2).setUsage(ve));const _=new Xe(C,u,W.length);return _.name="Atoll"+y+F,_.frustumCulled=!1,_.instanceMatrix.setUsage(ve),W.forEach(({m:B,color:L},R)=>{_.setMatrixAt(R,B),_.setColorAt(R,L)}),_.instanceColor.setUsage(ve),r.push(_),c.add(_),_}const w=A(t[y].near,""),k=A(t[y].far,"Far"),S=t[y].shelf?A(t[y].shelf,"Shelf"):null;k.count=0,S&&(S.count=0);const N=C=>zt(C,C.geometry.attributes.coverage);return{heads:W,near:N(w),far:N(k),shelf:S&&N(S)}}),v=new Ye,b=new ne,M=s.quality==="low",z=lo(c,l,i,n,M,!1),T=ge(20825);h.forEach((W,y)=>{for(const A of W){const{x:w,z:k}=A.center;if(A.outer||A.s<.92||Math.cos(.13*w+.082*k)<.06)continue;const S=.52*Math.sin(.13*k),N=Math.min(1.53,A.s*.84),C=t[y].near;z.settle(C,A.m,0,N,S),T()>.4&&z.settle(C,A.m,0,.57*N,S+.49),z.settle(C,A.m,1,N*(.58+.52*T()),T()*6.28)}}),z.finish();const j=M?8:s.quality==="mid"?13:17;return{meshes:[...r,...z.meshes],update(W){f&&p(),v.setFromProjectionMatrix(b.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse)),z.update(W,v);for(const{heads:y,near:A,far:w,shelf:k}of P){for(const S of y){if(!v.intersectsSphere(S.sphere)||S.sphere.distanceToPoint(W.position)>164)continue;const N=S.center.distanceTo(W.position)/S.s,C=X(M?5.92:j-3.3,M?9.85:j+2.6,N);if(C<1)A.place(S.m,S.color,C,S.tile);else{const F=k?X(M?20:j+10,M?30:j+22,N):0;F<1?w.place(S.m,S.color,F,S.tile):k.place(S.m,S.color,0,S.tile)}}A.finish(),w.finish(),k==null||k.finish()}},dispose(){z.dispose();for(const W of r)c.remove(W),W.dispose();for(const{far:W,shelf:y}of t)y?y.dispose():W.dispose();u.dispose(),o.dispose(),d.dispose(),x.dispose(),a.traverse(W=>{var y,A;(y=W.geometry)==null||y.dispose(),(A=W.material)==null||A.dispose()})}}}const fa=`
if(time>7.1 && time<10.55 && immersion==0.){
 vec3 hit=world(uv,texture2D(distances,uv).x);
 vec3 v=hit-eye;
 float elapsed=time-7.1;
 float reach=2.8+min(5.5,elapsed*3.9);
 float startZ=-10.-reach;
 if(hit.z>startZ && v.z>.1){
   vec3 stepZ=v/v.z;
   vec3 centre=eye+stepZ*(-10.-eye.z);
   // Work only inside the swept air column. Reject clear sky and foreground.
   if(centre.y<14.7 && centre.y>-.92 && abs(centre.x+6.)<22.){
     float trans=1.;
     vec3 light=vec3(0.);
     float spread=reach*2./float(MIST_SLICES);
     float grainJitter=textureLod(grain,gl_FragCoord.xy/256.,0.).r-.5;
     for(int layer=0;layer<MIST_SLICES;layer++){
       float zeta=2.*(float(layer)+.5+.14*grainJitter)/float(MIST_SLICES)-1.;
       vec3 p=centre+stepZ*(zeta*reach);
       float dist=hit.z-p.z;
       if(dist<-.5*spread || p.y<-.16)continue;
       // Shoulder strikes first. The tail follows along the advancing front.
       float contact=clamp((p.x+13.8)/17.8,0.,1.);
       float t=max(0.,elapsed-.34*contact-.047*abs(zeta));
       float lag=smoothstep(.72,1.93,t);
       float drift=t*(1.-.11*t);
       float x=p.x+5.14+1.1*drift;
       float u=x/(8.47+1.58*drift);
       float z=zeta+.078*u;
       float r=u*u+.74*z*z;
       if(r>1.64||t<.003)continue;
       // Filaments are stretched by the initial vertical impulse. Follow
       // the jet through the ballistic turn, then entrain the fine spray.
       float impulse=max(0.,t*(18.65-10.8*t));
       float lift=impulse*(1.-.64*r);
       float haze=(1.-exp(-2.4*t))*(1.-smoothstep(1.05,3.04,t));
       float column=5.45*haze*(1.-.52*r);
       float y=p.y;
       vec2 q=vec2(x*(1.-.146*drift)-.134*y*u, y-.75*mix(lift,column,lag));
       q+=vec2(.38,-.57)*p.z;
       float eddy=textureLod(grain,q*.0046,0.).r-.5;
       vec2 parcel=q+vec2(eddy*.53,eddy*.39+.22*drift);
       float jet=textureLod(grain,parcel*vec2(.037,.006),.34).r-.5;
       // Radial fingers fan out in the direction of the pressure front.
       vec2 stream=vec2((x-.39*y*u)*(.034-.009*drift),.0026*(y-.73*lift));
       float vane=textureLod(grain,stream+.071*zeta,.22).r-.5;
       float shred=textureLod(grain,parcel*vec2(.076,.043)+.005*t,.19).r-.5;
       float fine=textureLod(grain,parcel*.164,.32).r-.5;
       float turbulence=eddy*.83+jet*.83+shred*.58+fine*.29;
       float lip=lift+min(t*3.6,1.)*(2.98*vane+2.68*jet+1.62*shred+1.57*eddy);
       float dense=(1.-smoothstep(lip-1.46,lip+.68,y))*(1.-smoothstep(.67,1.21,r));
       dense*=smoothstep(.025,.23,t)*(1.-smoothstep(.7,1.42,t));
       float fog=(1.-smoothstep(column-3.8,column+2.52,y-1.17*turbulence))*
                 (1.-smoothstep(.44,1.54,r))*haze*smoothstep(.18,.91,t);
       float mass=dense*(.427+.43*vane)*max(.02,1.+turbulence*1.41);
       mass+=fog*.105*max(.12,1.+.71*eddy+.32*jet);
       float vis=smoothstep(-.5,.5,dist/spread)*smoothstep(-.16,.52,y);
       // Shadowed blue base and sunlit white crown. Low-angle forward
       // scattering warms the downwind edge of the suspended cloud.
       float shine=smoothstep(.09,1.13,y/max(2.7,lift)-.29*u+.36*lag+.21*turbulence);
       vec3 tint=mix(vec3(.178,.292,.394),vec3(1.03,.994,.89),shine);
       tint=mix(tint,vec3(.67,.628,.558),.91*lag);
       float a=1.-exp(-mass*spread*vis);
       light+=trans*a*tint*(1.+(1.-.79*lag)*(.19*shred+.21*fine+.25*eddy+.17*jet));
       trans*=1.-a;
     }
     c=c*trans+light;
   }
 }
}
`,kt=`
// The waterline travels aft nearly 13 m while the whale moves forward.
// Fit to the bent Musculus mesh where it intersects the raised sea.
// Distances are world metres and time is in unretimed scene seconds.
float breachLift(vec2 p,float t){
  float head=smoothstep(4.39,4.97,t);
  float shoulder=smoothstep(5.21,6.33,t);
  float roll=smoothstep(5.59,6.29,t);
  float release=smoothstep(6.24,6.89,t);
  float spread=smoothstep(4.65,6.58,t);
  float pressure=smoothstep(4.21,4.79,t)*(1.-smoothstep(6.19,7.03,t));
  float x=p.x-(-2.78+4.87*head+1.06*shoulder+.81*release);
  float z=p.y+10.+.95*roll+.115*roll*x;
  // Two unequal shoulders, a full base and a steeper breaking lip.
  // Deform the lip in world space so it does not slide along the skin.
  float fold=sin(1.48*p.x+.68*z-4.67*t);
  float crossWave=sin(.87*p.x-1.35*z+3.7*t);
  float curl=sin(2.45*p.x+.58*z-7.63*t);
  float r=length(vec2((.94-.21*head)*x,z+.11*x));
  // The 0.5 x 0.55 m coarse grid needs a broad crest to keep the
  // interpolated waterline inside the skin's contact foam band.
  float lip=r-(1.29+.79*head-.34*shoulder+.132*fold+.113*crossWave);
  float slope=max(0.,lip+.115*x-.36*spread);
  float skirt=(.715-.12*spread)*exp(-.315*slope*slope);
  float crest=(.705+.144*fold+.11*crossWave+.084*curl-.058*z)*exp(-.56*lip*lip);
  // As the shoulder rolls, part of the peak breaks free and propagates
  // obliquely into the foreground. Its lower edge gathers into a trough.
  float rim=lip-1.34-2.48*spread-.21*crossWave+.15*x;
  float runout=smoothstep(4.65,5.5,t)*(.32+.10*fold+.05*curl)*exp(-.76*rim*rim);
  float hollow=lip-3.06-2.18*spread+.14*x;
  float h=pressure*(skirt+crest+runout-.19*exp(-.51*hollow*hollow));
  // Leave the lifted shoulder to collapse in place. The parting tail
  // makes a lower, longer ridge; it must not tow the whole mound aft.
  float tail=smoothstep(6.18,6.66,t)*(1.-smoothstep(6.66,7.25,t));
  float along=p.x-(5.21+4.63*release);
  float span=p.y+11.21-.67*release+.14*fold;
  h+=.76*tail*exp(-.102*along*along-.42*span*span);
  return h;
}
float seaHeight(vec2 p,float t) {
  float h=.14*sin(dot(p,vec2(.18,.71))-t*1.85)+.074*sin(dot(p,vec2(-.42,.94))-t*2.44)+.048*sin(dot(p,vec2(1.84,.53))+t*2.85)+.035*sin(dot(p,vec2(.77,1.72))-t*3.02);
  // Shorter oblique trains ride a longer swell. The second harmonic
  // narrows windward crests without lifting the mean water level.
  float phase=dot(p,vec2(.18,.71))-t*1.85;
  h+=.016*sin(2.*phase-.95)+.037*sin(dot(p,vec2(.226,-.139))-t*1.42)
    +.021*sin(dot(p,vec2(-1.28,1.65))-t*4.29+.31*sin(phase))
    +.014*sin(dot(p,vec2(.82,2.61))-t*5.12);
  if(t<13.){
    if(t<3.62){
      vec2 rel=p-vec2(10.6-2.15*t,-10.);
      float nose=abs(rel.y)-1.18-max(0.,rel.x)*.135;
      h+=.23*exp(-3.8*nose*nose-.032*rel.x*rel.x)*(1.-smoothstep(2.47,3.62,t));
    }
    // Keep the extra displacement local, including on the five normal
    // samples per vertex and the camera-side test in the sea fragment.
    if(t>4.21 && t<7.4 && abs(p.x-3.)<20. && abs(p.y+10.)<13.){
      h+=breachLift(p,t);
      float k=t-4.4;
      vec2 r=(p-vec2(-2.55,-10.))*vec2(.69,1.);
      float d=length(r)-1.2-k*1.64;
      h+=.31*exp(-1.04*d*d)*smoothstep(0.,.42,k)*(1.-smoothstep(.78,3.,k));
    }
    // The belly pushes a long front, then a trough and a smaller
    // returning shoulder. Distance follows the axis of the animal.
    if (t>7.04) {
      vec2 r=p-vec2(-6.8,-10.);
      float k=t-7.04-.26*smoothstep(-1.,8.5,-r.x);
      float head=clamp(r.x,-7.35,5.2);
      float outward=length(vec2(r.x-head,r.y-.069*head))+.19*sin(r.x*1.08+r.y*.42);
      float front=outward-1.6-4.92*k;
      float wing=1.-.32*smoothstep(.2,7.,r.x);
      float push=wing*smoothstep(0.,.43,k)*(1.-smoothstep(.65,4.12,k));
      float hollow=front+2.15;
      float swell2=front+4.26+.74*sin(.59*r.x);
      h+=push*(.94*exp(-.67*front*front)-.52*exp(-.51*hollow*hollow)+
             .39*exp(-.83*swell2*swell2)*smoothstep(.49,1.3,k));
    }
  }
  return h;
}
`;function pa(){const c=new Float32Array(65536),e=new Float32Array(128);for(let l=0;l<128;l++)e[l]=Math.cos(2*Math.PI*l/128);let i=80691;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<2;l++)for(let t=0;t<52;t++){const h=(a()+a()-1)*1.62+(l?-.55:.25),f=5+a()**1.5*23,p=Math.round(Math.sin(h)*f),o=Math.round(Math.cos(h)*f),d=(.039+.053*a())*Math.pow(10/f,.34)/Math.hypot(p,o),m=Math.floor(a()*128);for(let x=0;x<128;x++)for(let g=0;g<128;g++){const u=4*(g+x*128)+l*2,r=d*e[p*g+o*x+m&127];c[u]+=p*r,c[u+1]+=o*r}}const n=new ke(Uint8Array.from(c,l=>Math.round(255*De(.5+.42*l))),128,128);return n.wrapS=n.wrapT=wt,n.anisotropy=4,n.generateMipmaps=!0,n.magFilter=Ae,n.minFilter=io,n.needsUpdate=!0,n}const co=`
uniform sampler2D grain;
uniform float time;
const vec3 sun=vec3(-.202,.163,.9657);
float noise2(vec2 uv){return texture2D(grain,uv).r;}
vec3 atmosphere(vec3 dir){
  float h=max(.001,dir.y);
  float s=clamp(dot(dir,sun),0.,1.);
  float glow=pow(s,6.);
  vec3 haze=vec3(.209,.215,.224)+vec3(.19,.143,.097)*glow;
  vec3 c=mix(haze,vec3(.065,.128,.206),smoothstep(.0,.51,h));
  vec2 p=dir.xz/(h+.060)*.017+vec2(.00037*time,-.00011*time);
  float cloud=.43*noise2(p)+.26*noise2(p*2.4)+.19*noise2(p*5.9)+.12*noise2(p*13.);
  vec2 deck=dir.xz/(.093+h)*.021+vec2(.00021*time,.00004*time);
  float bank=.51*noise2(deck)+.26*noise2(deck*2.2)+.16*noise2(deck*5.1)+.07*noise2(deck*12.);
  float cap=smoothstep(.39,.63,bank)*(1.-smoothstep(.092,.227,h));
  float clear=smoothstep(.24,.61,cloud+.055);
  vec3 clouds=mix(vec3(.068,.08,.103),vec3(.61,.507,.371),clear);
  clouds*=.64+glow*.64;
  c=mix(c,clouds,smoothstep(.35,.58,cloud)*smoothstep(.03,.17,h));
  c=mix(c,vec3(.075,.086,.105)+.072*glow,cap*.94*smoothstep(.009,.076,h));
  float corona=.63*pow(s,258.)+.79*pow(s,1670.)+4.6*smoothstep(.99991,.999994,s);
  return c+vec3(1.,.79,.51)*(.061*glow+.234*pow(s,42.)+corona)*(1.1-.44*cap);
}
`,fo=kt+`
float swell(vec2 p){return seaHeight(p,time);}
`,da=`
varying vec3 W;
varying vec2 seaSlope;
uniform sampler2D wind;
`+co+fo+`
uniform mat4 projectionMatrix,mirrorVP;
uniform sampler2D blueMirror,blueTransmission,blueDepth;
uniform float seaPass;
uniform vec2 clipPlanes;
void main(){
 vec3 v=normalize(W-cameraPosition);
 float d=distance(W,cameraPosition);
 // Swell transports the small ripples. Two trains cross at different
 // angles and speeds. Only the finest train disappears at distance.
 // Never interpolate short crests across the coarse horizon triangles.
 float offshore=smoothstep(31.,52.,d);
 // At grazing angles a pixel can span several metres of ocean.
 // Integrate unresolved slopes into sky haze instead of aliasing bands.
 vec2 footprint=min(vec2(20.),fwidth(W.xz));
 vec3 freq=vec3(dot(footprint,vec2(.18,.71)),dot(footprint,vec2(.42,.94)),dot(footprint,vec2(1.84,.53)));
 vec3 filterW=1.-smoothstep(vec3(.61),vec3(3.12),freq);
 vec2 farSlope=-.12*filterW.x*vec2(.24,.97)*cos(dot(W.xz,vec2(.18,.71))-1.85*time)
               -.076*filterW.y*vec2(-.407,.914)*cos(dot(W.xz,vec2(-.42,.94))-2.44*time)
               -.049*filterW.z*vec2(1.,.28)*cos(dot(W.xz,vec2(1.84,.53))+2.85*time);
 vec2 slope=mix(seaSlope,farSlope,offshore);
 vec2 p=W.xz+.157*slope+.067*vec2(W.y,-W.y);
 vec4 waves=texture2D(wind,p/10.-vec2(.031,.092)*time)-.5;
 vec2 ripples=texture2D(wind,p/3.89+waves.zw*.026+vec2(.055,-.141)*time).ba-.5;
 vec2 cap=texture2D(wind,(p.yx+waves.xy*.126)/1.28-vec2(.23,.092)*time).rg-.5;
 vec2 slopes=slope+.55*waves.rg+.38*ripples+.265*cap.yx;
 vec3 n=normalize(vec3(slopes.x,1.,slopes.y));
 n=normalize(mix(n,vec3(0,1,0),smoothstep(40.,190.,d)*.81));
 float relative=cameraPosition.y-swell(cameraPosition.xz);
 vec3 color=vec3(0.);
 // Below the meniscus only Snell's window contributes. Avoid evaluating
 // sky reflection, foam and sun glitter on the hidden side of the surface.
 if(relative>-.09){
 vec3 ref=reflect(v,n);ref.y=max(0.,ref.y);
 float ndv=clamp(-dot(n,v),0.,1.);
 float f=pow(1.-ndv,5.);
 float masking=smoothstep(-.13,.1,-dot(n,v));
 float s=max(0.,dot(ref,sun));
 vec3 light=atmosphere(ref);
 float haze=smoothstep(76.,290.,d);
 // A thin wave lip scatters more light than the shaded trough.
 float lip=smoothstep(.02,.51,W.y)*(.42+.58*max(0.,-n.z))*(1.-offshore);
 vec3 bulk=vec3(.005,.041,.065)+vec3(.006,.073,.089)*max(0.,-n.z);
 bulk+=lip*vec3(.006,.074,.078);
 color=mix(bulk,light,(.026+.481*f)*(.27+.73*masking));
 float flicker=smoothstep(.1,.91,noise2(.11*W.xz+.025*time));
 color+=lip*lip*vec3(.11,.19,.183)*flicker;
 // Suppress direct glints inside the cast shadow and broken water.
 float veil=0.;
 // Backlight the crest that the shoulders lift. The same displaced surface
 // supplies the transmission mask, so the foam follows the fold as it rolls.
 float lift=0.;
 if(time>4.21&&time<7.34&&W.y>.32){
   lift=smoothstep(.32,1.54,W.y)*smoothstep(4.21,4.67,time)*(1.-smoothstep(6.74,7.34,time));
   veil=.84*lift;
   color=mix(color,vec3(.009,.104,.135)+vec3(.029,.101,.114)*lip,veil*.7);
 }
 if(time>7.05&&time<10.98){
   float k=time-7.05;
   vec2 q=(W.xz-vec2(-6.5,-10.))/vec2(12.+3.4*k,3.1+5.2*k);
   veil=max(veil,smoothstep(.02,.62,k)*(1.-smoothstep(1.45,3.93,k))*(1.-smoothstep(.68,1.45,length(q))));
   color=mix(color,vec3(.012,.094,.129),veil*.36);
 }
 color+=vec3(1.4,1.14,.82)*(pow(s,94.)*.08+pow(s,670.)*1.3)*(1.-.98*veil);
 float horizonSun=max(0.,dot(vec3(v.x,0.,v.z),sun));
 color=mix(color,vec3(.154,.185,.206)+vec3(.113,.088,.054)*pow(horizonSun,5.),haze);
 if(time>2.2&&time<4.85){
   vec2 r=(W.xz-vec2(7.4-(time-3.48)*2.5,-10.)+.84*n.xz)/vec2(7.9,2.64);
   float shade=(1.-smoothstep(.0,1.15,dot(r,r)))*smoothstep(2.2,3.54,time)*(1.-smoothstep(4.21,4.85,time));
   color*=1.-shade*vec3(.61,.58,.48);
 }
 if(seaPass>.001&&d<73.){
   // Actual, freshly deformed whale rendered once from either side of sea level.
   vec4 clip=mirrorVP*vec4(W.x,0.,W.z,1.);
   vec2 offset=n.xz*vec2(.164,.39)*(1.-exp(-.142*d));
   vec2 q=.5+.5*clip.xy/clip.w+offset;
   float edge=smoothstep(.0,.024,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
   vec4 echo=texture2D(blueMirror,clamp(q,.001,.999));
   // Bubbles scatter the reflected column across many wavelets. Avoid
   // duplicating a bright upside-down silhouette under the breaking bore.
   float echoWeight=(1.-.65*veil)*(.47+.53*masking);
   color=mix(color,echo.rgb/max(.01,echo.a)*.66+vec3(.004,.038,.062),seaPass*edge*echo.a*(.36+.38*f)*echoWeight);
   vec4 view=projectionMatrix*viewMatrix*vec4(W,1.);
   vec2 tex=.5+.5*view.xy/view.w-offset*.38;
   vec4 through=texture2D(blueTransmission,tex);
   float dep=texture2D(blueDepth,tex).r;
   float gap=clipPlanes.x*clipPlanes.y/(clipPlanes.y-dep*(clipPlanes.y-clipPlanes.x))-view.w;
   // A hard transmission silhouette produces a white bar ahead of
   // the nose. At a grazing angle the contact is foam only where the
   // dark pressure ridge actually breaks. Feather the transmitted image.
   vec2 stepUV=2./vec2(textureSize(blueTransmission,0));
   float cover=.28+.18*(texture2D(blueTransmission,tex+vec2(stepUV.x,0.)).a
     +texture2D(blueTransmission,tex-vec2(stepUV.x,0.)).a
     +texture2D(blueTransmission,tex+vec2(0.,stepUV.y)).a
     +texture2D(blueTransmission,tex-vec2(0.,stepUV.y)).a);
   float weight=through.a*cover*seaPass*(1.-smoothstep(.6,10.,gap))*smoothstep(-.48,.19,gap);
   color=mix(color,through.rgb*vec3(.16,.67,.66)+vec3(.003,.06,.083),weight*(.83-.65*f));
   float froth=noise2(W.xz*.037-time*.008)*.71+.29*noise2(W.zx*.154+time*.006);
   float shoulder=smoothstep(.01,.37,W.y+.31*n.z);
   float aeration=smoothstep(.42,.77,froth+.065*shoulder+.081*waves.a);
   float foam=weight*(1.-smoothstep(.09,1.3,gap))*aeration;
   color=mix(color,vec3(.70,.94,1.04),foam*(.32+.58*shoulder));
   if(lift>0.){
     float broken=smoothstep(.37,.76,froth+.22*waves.b+.24*ripples.g+.16*cap.r);
     color=mix(color,vec3(.79,.91,.94),lift*(.065+.65*broken));
   }
 }
 }
 float alpha=.976+.024*smoothstep(.03,.49,abs(relative));
 if(relative<.13){
   // Snell's window. Grazing rays see the interior by total
   // reflection, while high facets admit the air and the sun.
   // Keep the refracted direction finite at the critical angle. A water
   // pixel averages many sky rays, so integrate broad clouds and a solar
   // lobe instead of reflecting a pin-sized solar disc through every ripple.
   float co=dot(n,v);
   float k=1.-1.333*1.333*(1.-co*co);
   vec3 refr=1.333*(v-co*n)+sqrt(max(k,.0001))*n;
   float w=smoothstep(.662,.79,co);
   float h=clamp(refr.y,0.,1.);
   vec3 window=mix(vec3(.195,.385,.557),vec3(.02,.086,.294),pow(smoothstep(.005,.85,h),.52));
   vec2 cloudUV=refr.xz*.009/(h+.045)+vec2(.00024*time,0.);
   float scatter=textureLod(grain,cloudUV,1.).r;
   window+=vec3(.55,.54,.53)*smoothstep(.47,.75,scatter)*smoothstep(.02,.25,h);
   float sunward=max(0.,dot(refr,vec3(-.423,.324,-.845)));
   window+=vec3(1.,.68,.39)*(.23*pow(sunward,5.)+.73*pow(sunward,84.));
   float l=pow(max(0.,dot(v,normalize(vec3(-.47,.76,-.42)))),36.);
   vec3 under=mix(vec3(.003,.115,.164)*(.88+.65*n.z),
       vec3(.064,.58,.64)+window*vec3(.15,.72,.93)+1.65*l,w)+.22*l;
   under*=.8+.34*waves.g+.13*noise2(W.xz*.013);
   // The aerated patch moves with the same wake as the view from above.
   if(time>8.&&time<15.){
     float age=time-7.36;
     vec2 cloud=(W.xz-vec2(-5.55-.63*age,-10.))/vec2(12.,5.9);
     float base=noise2(W.xz*.008+.05*waves.xy-.0017*time);
     float fog=(1.-smoothstep(.3,1.3,length(cloud)+.38*(base-.5)))*(1.-smoothstep(3.,7.64,age));
     under=mix(under,vec3(.17,.56,.68)*(.7+.42*base),fog*.77);
   }
   color=mix(color,under,1.-smoothstep(-.09,.13,relative));
 }
 gl_FragColor=vec4(color,alpha);
}`,po=s=>Math.min(s,-.53),ha=`
uniform sampler2D source,distances,grain;
uniform mat4 inv,podMatrix;
uniform float overReef;
uniform sampler2D hullDepth;
uniform float time,immersion,day,ping,wake,progress;
uniform sampler2D aboveWater;
uniform vec3 eye,beacon,echo;
uniform vec4 lastEcho;
uniform vec2 pixel;
varying vec2 uvp;
float noise2(vec2 p){return texture2D(grain,p).r;}
vec3 world(vec2 uv,float z){
 vec4 h=inv*vec4(uv*2.-1.,z*2.-1.,1.);
 return h.xyz/h.w;
}
float sonar(vec3 hit,vec3 origin,float age){
 float front=abs(distance(hit,origin)-age*23.);
 return (.09*exp(-.5*front)+.54*exp(-2.7*front))*(1.-smoothstep(2.,4.3,age));
}
float caustic(vec2 p){
 vec2 a=vec2(.0014,-.0011)*time;
 vec2 u=p*.007;
 vec2 r=vec2(noise2(u*1.17+a),noise2(u.yx*1.03-a));
 u=mat2(.8,.6,-.6,.8)*u; float f=noise2(u-.4*a+.005*r);
 float g=noise2(u*1.2+.9*a+.005*r.yx);
 return pow(max(0.,1.-abs(f-.46)*3.1),6.)*pow(g,1.3)+.49*pow(max(0.,1.-abs(g-.48)*3.5),9.);
}
void main(){
 vec2 uv=uvp;
 // A narrow moving meniscus while the pressure window crosses the surface.
 float wet=step(.000001,immersion);
 float crossing=4.*immersion*(1.-immersion);
 float lip=0.,meniscus=0.;
 if(crossing>0.){
   float rippleY=.035*sin(uv.x*9.+time*6.)+.088*(noise2(uv*.022+time*.001)-.5);
   lip=uv.y-immersion+rippleY*crossing;
   meniscus=exp(-43.*abs(lip))*crossing;
   uv+=vec2(rippleY*.14,.014*sin(29.*uv.x+time*16.)-.035)*meniscus;
 }
 vec3 c=texture2D(source,uv).rgb;
 ${fa}
 if(wet>0.){
 vec3 P=world(uv,texture2D(distances,uv).x);
 vec3 ray=normalize(P-eye);
 float d=length(P-eye);
 float deep=smoothstep(.13,.475,progress);
 float arrival=smoothstep(.72,1.,progress);
 vec3 dir=normalize(vec3(-.44,.79,-.435));
 float up=clamp(.47+ray.y*.87,0.,1.);
 float sun=max(dot(ray,dir),0.);
 vec3 body=mix(vec3(.002,.069,.175),vec3(.012,.43,.61),pow(up,1.7));
 body+=vec3(.05,.47,.5)*pow(sun,5.);
 // The light cone shrinks above the shelf. The abyss is lit locally from below.
 float skyCone=pow(up,1.52);
 vec3 azimuth=normalize(vec3(-.42,.86,-.32));
 float upper=pow(max(dot(ray,azimuth),0.),4.);
 body*=mix(vec3(.91,.95,1.),vec3(.60,.65,.98),smoothstep(.05,.27,progress));
 body=mix(body,vec3(.001,.0076,.024)+vec3(.0024,.042,.115)*skyCone+
   vec3(.006,.084,.151)*upper*(1.-.86*smoothstep(.35,.56,progress)),deep);
 body+=vec3(.0006,.023,.052)*exp(-pow(abs(progress-.377)*10.,2.))*(.24+up);
 body+=arrival*vec3(.001,.005,.023)*up;
 // The compositor renders the water and air views separately. The
 // submerged ray covers its full distance, even during the crossing.
 float path=d;
 vec3 trans=exp(-path*mix(vec3(.033,.013,.0076),vec3(.031,.016,.0098),deep));
 float visibility=exp(-path*mix(.015,.022,deep));
 vec3 water=c*trans+body*(1.-visibility);
 // Preserve the staggered silhouettes of the offshore peaks. Saturate to the
 // colour of the water column before any open edge of the seabed is visible.
 // Long paths lose object contrast before geometry is retired.
 float fringe=smoothstep(mix(89.,78.,deep),mix(164.,153.,deep),path);
 // Looking back up through the thermocline, first lose the grazing
 // reflections, then the overhead window. Only the surface layer is
 // affected. A fish near the lens keeps its own, much shorter path.
 float upperLayer=wet*smoothstep(-15.,-1.,P.y);
 float extinction=1.-(1.-smoothstep(14.,56.,-eye.y))*(1.-smoothstep(19.,98.,path));
 fringe=max(fringe,upperLayer*extinction);
 water=mix(water,body,fringe);
 if(arrival>0.){
   vec3 heartRay=beacon+vec3(-3.,12.,0.)-eye;
   float along=clamp(dot(ray,heartRay),0.,d);
   vec3 delta=heartRay-ray*along;
   float halo=exp(-.00132*dot(delta,delta))*smoothstep(1.,17.,along);
   water+=vec3(.003,.032,.088)*arrival*halo*(.46+1.19*wake);
 }
 float solar=day*smoothstep(.008,.055,day);
 if(solar>0.&&wet>.001&&path>0.){
    float ca=caustic(P.xz-P.y*dir.xz);
    // Project the moving silhouette of the deformed mesh through the same
    // refracted sunlight as the caustics. Blur grows with water separation.
    if(overReef>.001){
      vec4 uvz=podMatrix*vec4(P,1.);
      vec3 sp=uvz.xyz/uvz.w*.5+.5;
      if(min(sp.x,sp.y)>.03&&max(sp.x,sp.y)<.97&&sp.z<.999){
        float occ=0.;
        for(int j=0;j<12;++j){
          float fi=float(j);
          float r=.004+.004*max(.0,sp.z-.24)*fi;
          vec2 offset=vec2(cos(fi*2.4),sin(fi*2.4))*r;
          float dz=sp.z-texture2D(hullDepth,sp.xy+offset).r;
          occ+=smoothstep(.008,.046,dz);
        }
        float shade=overReef*occ/12.;
        ca*=1.-.96*shade;
        water-=c*trans*vec3(.54,.45,.34)*shade;
      }
    }
    water+=c*trans*solar*(1.-fringe)*ca*(.27+1.3*smoothstep(.27,1.45,-P.y))*exp(-.031*abs(P.y))*(1.-smoothstep(50.,117.,d));
    // Sample the same refracted surface along the view ray, clipped at opaque depth.
    float shafts=0.;
    for(int i=0;i<7;i++){
      float t=(float(i)+.37)/7.;
      vec3 p=eye+ray*(t*mix(min(d,61.),61.,fringe));
      vec2 q=p.xz-dir.xz*p.y/dir.y; q=mat2(.66,.75,-.75,.66)*q;
      shafts+=smoothstep(.55,.91,noise2(q*.00178+time*.00054))*(1.-.45*t);
    }
    water+=vec3(.18,.64,.62)*solar*(.096+pow(sun,3.3))*(.06+.39*shafts)*(1.-(1.-fringe)*exp(-.040*path));
 }
 c=mix(c,water,wet);
 if(wet>.5&&ping<4.5){
    float f=sonar(P,echo,ping)*smoothstep(.0,.085,ping);
    // Let the old front recede instead of erasing it on a new tap.
    if(ping<.31 && lastEcho.w<4.3)
      f+=sonar(P,lastEcho.xyz,lastEcho.w+ping)*(1.-smoothstep(0.,.31,ping));
    c+=vec3(.08,.95,1.)*f*(1.-fringe);
 }
 if(arrival>.0){
    // Optical scatter from actual highlights, without a cone drawn through the reef.
    vec3 bloom=vec3(0.);
    for(int i=0;i<12;i++){
      float fi=float(i);
      vec2 o=vec2(cos(fi*2.4),sin(fi*2.4))*(2.+1.56*fi);
      vec3 x=texture2D(source,uv+pixel*o).rgb;
      bloom+=max(x-vec3(.48,.79,.92),vec3(0.));
    }
    c+=bloom*(.018*arrival*(1.-fringe));
 }
 ${Uo}
 if(immersion>0. && immersion<1.){
    vec3 air=texture2D(aboveWater,uv+vec2(.003,.022)*meniscus).rgb;
    c=mix(c,air,smoothstep(-.01,.009,lip));
    c=mix(c,c*vec3(.27,.58,.66)+vec3(.021,.074,.11),meniscus*.83);
    c+=vec3(.35,.47,.48)*exp(-420.*abs(lip-.01))*meniscus;
    // The port is less than half a metre from the eye. Keep it dry
    // and sharp, even where the two optical paths meet at the edge.
    if(distance(world(uvp,texture2D(distances,uvp).x),eye)<.57)
      c=texture2D(source,uvp).rgb;
 }
 }
 vec2 p=uv*(1.-uv);
 c*=.68+.32*pow(max(.0,p.x*p.y*16.),.34);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function ma(s,c,e,i){const a=s.renderer,n=new Et(16775132,2.5);n.position.set(-32,53,-16);const l=new bo(14022399,6523288,1.55),t=new Et(11595775,1);t.position.set(24,12,18),c.add(n,l,t),c.fog=new Mo(2855612,.002);const h=new re(new ao(332,32,16),new te({uniforms:e,side:zo,depthWrite:!0,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:co+" varying vec3 v;void main(){gl_FragColor=vec4(atmosphere(normalize(v)),1.);}"}));h.renderOrder=-10,c.add(h),e.wind={value:pa()};const f=s.quality==="low",p=new Bt(2,2,f?132:200,f?124:192);p.rotateX(-Math.PI/2);const o=p.attributes.position;for(let I=0;I<o.count;I++){const E=(Y,Z)=>Y*(Z+Math.pow(Math.abs(Y),14)*(376-Z)),D=o.getX(I),O=o.getZ(I);o.setXYZ(I,E(D,33),0,E(O,34)-17)}const d=new re(p,new te({uniforms:e,transparent:!0,side:be,forceSinglePass:!0,depthWrite:!0,vertexShader:"varying vec3 W;varying vec2 seaSlope;uniform float time;"+fo+`
    void main(){
      W=(modelMatrix*vec4(position,1.)).xyz;
      W.y+=swell(W.xz)*(1.-.92*smoothstep(55.,149.,length(position.xz)));
      vec2 a=vec2(.09,0.);
      seaSlope=vec2(swell(W.xz-a)-swell(W.xz+a),swell(W.xz-a.yx)-swell(W.xz+a.yx))/.18;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,fragmentShader:da}));d.name="Sea surface",h.layers.enable(9),d.layers.enable(9),d.renderOrder=1,c.add(d),d.userData.surfaceIndex=p.index;const m=f?no(p,13,2.6):null,x=new Ye,g=new ne,u=new ne,r=new H,P=a.extensions.has("EXT_color_buffer_float"),v=new ut(1,1,{type:P?ko:Ao,depthTexture:new Wt(1,1)}),b=new ut(1,1,{type:v.texture.type}),M=new ut(1,1,{type:v.texture.type,depthTexture:new Wt(1,1)}),z=new gt,T=new gt,j=new H,W=i.children[0].material;i.children[0].layers.enable(7);for(const I of[n,l,t])I.layers.enable(7);Object.assign(e,{seaPass:{value:0},clipPlanes:{value:new vt},blueMirror:{value:b.texture},blueTransmission:{value:M.texture},blueDepth:{value:M.depthTexture},mirrorVP:{value:new ne}});let y=0,A=0;function w(){y+=a.info.render.calls,A+=a.info.render.triangles}function k(I){z.copy(I,!1),T.copy(I,!1),z.layers.set(7),z.layers.enable(8),T.layers.set(7),I.getWorldDirection(j),j.y*=-1,z.position.y*=-1,z.lookAt(j.add(z.position)),z.updateMatrixWorld(),e.mirrorVP.value.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),e.clipPlanes.value.set(I.near,I.far),a.setClearColor(0,0),W.userData.reflectionPass.value=1,a.setRenderTarget(b),a.render(c,z),w(),W.userData.reflectionPass.value=0,a.setRenderTarget(M),a.render(c,T),w()}const S=new Ot(-18,18,18,-18,.1,92),N=s.quality==="low"?128:256,C=new ut(N,N,{depthTexture:new Wt(N,N)}),F=new H(-.44,.79,-.435).normalize().multiplyScalar(22);S.layers.set(i.userData.shadowLayer??7),Object.assign(e,{hullDepth:{value:C.depthTexture},podMatrix:{value:new ne},overReef:{value:0}});function _(){S.position.copy(i.position).add(F),S.lookAt(i.position),S.updateMatrixWorld(),e.podMatrix.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),a.setRenderTarget(C),a.render(c,S),w()}const B=new so,L=new Ot(-1,1,1,-1,0,1);Object.assign(e,{inv:{value:new ne},pixel:{value:new vt},source:{value:v.texture},distances:{value:v.depthTexture}}),e.immersion=e.wet,e.aboveWater={value:b.texture};const R=new re(new Bt(2,2),new te({defines:{MIST_SLICES:f?3:5},uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uvp;void main(){uvp=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ha}));B.add(R);const q=new vt;return{prepare(I){const E=a.getRenderTarget();let D;try{a.setRenderTarget(v),D=a.compileAsync(c,I)}finally{a.setRenderTarget(E)}return Promise.all([D,a.compileAsync(B,L)])},resize(){a.getDrawingBufferSize(q);const I=Math.min(1,(s.quality==="low"?1024:1740)/q.x);v.setSize(Math.round(q.x*I),Math.round(q.y*I));const E=s.quality==="low"?.44:.64;for(const D of[b,M])D.setSize(Math.round(v.width*E),Math.round(v.height*E));e.pixel.value.set(1/v.width,1/v.height)},draw(I,E=!1,D){const O=e.wet.value,Y=e.day.value;n.intensity=2.5*(.04+Y*.96),l.intensity=1.55*(.1+Y*.9),t.intensity=.17+.7*Y,c.fog.density=.001+O*.004,h.position.copy(I.position),h.visible=O<1,d.position.z=I.position.z+(e.aim.value.z>0?34:0),d.visible=I.position.y>-58;const Z=a.getRenderTarget();y=A=0;const U=I.position.y,J=O>0&&O<1;function K(oe){!m||!d.visible||(u.makeTranslation(0,0,d.position.z),g.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse).multiply(u),x.setFromProjectionMatrix(g),r.copy(oe.position).sub(d.position),m(x,r,O===1?184:1/0))}if(e.seaPass.value=X(.6,1.04,U),J){const oe=d.position.z;h.position.copy(D.position),d.position.z=D.position.z+34,K(D),D.layers.set(9),e.blueMirror.value=M.texture,a.setRenderTarget(b),a.render(c,D),w(),e.blueMirror.value=b.texture,d.position.z=oe,I.position.y=po(U),I.updateMatrixWorld(),e.eye.value.copy(I.position),h.visible=!1}K(I),e.seaPass.value>.001&&k(I),e.overReef.value=(O>0?1:0)*(1-X(.091,.175,e.progress.value)),e.overReef.value>.001&&_(),a.setRenderTarget(v),a.setClearColor(66836,1),a.render(c,I),e.inv.value.multiplyMatrices(I.matrixWorld,I.projectionMatrixInverse);const{calls:ee,triangles:le}=a.info.render;return a.setRenderTarget(Z),E||a.render(B,L),J&&(I.position.y=U,I.updateMatrixWorld(),e.eye.value.copy(I.position)),{calls:ee+y,triangles:le+A}},dispose(){e.wind.value.dispose(),C.dispose(),b.dispose(),M.dispose(),v.dispose(),R.material.dispose(),R.geometry.dispose()}}}const ua=`
vec3 tide(vec3 q,float t){
 // The fused holdfast reaches y=10.77. Its central cup cradles the beacon.
 float r=length(q.xz);
 float stem=smoothstep(10.8,33.,q.y);
 float branch=smoothstep(6.8,15.,q.y)*smoothstep(4.5,17.,r);

 // Broad, overlapping swells climb the stem. The tilt lowers the leading side.
 float crossFlow=sin(.373*t-.082*q.y+.106*q.x+1.76);
 float surge=sin(.503*t-.111*q.y-.085*q.z+.31*crossFlow);
 vec3 bend=stem*vec3(1.32*surge,-.016*(q.x*surge+q.z*crossFlow),.73*crossFlow);

 // Laterally travelling crests reach the outer forks after the trunk.
 float roll=sin(.748*t-.17*q.y-.142*q.x+.138*q.z-.087*r+.36*surge);
 float lift=sin(.568*t-.079*q.y+.14*q.x+.11*q.z-.12*r+2.09);
 bend+=branch*vec3(.58*roll+.12*lift,.31*lift,.42*roll);

 // Shorter waves bend the exposed sails and trail off into the filaments.
 // Use position throughout: adjacent rows can touch as a sail folds back,
 // and the filament's longitudinal colour coordinate starts over at its tip.
 float sheet=smoothstep(0.,1.,1.08*stem+.65*branch);
 float bow=sin(.967*t-.238*q.y-.116*q.z+.39*roll);
 float curl=sin(1.31*t-.307*q.y-.145*q.x+.132*q.z+.49*surge);
 bend+=sheet*vec3(.49*bow+.105*curl,-.066*bow+.107*curl,.248*curl);
 return q+bend;
}
`,va=`
uniform float time;
uniform vec3 pulse;
varying vec3 world,n;
varying vec2 tissue;
const float PI=3.14159265;
vec3 bell(float a,float v){
 float h=.5+.5*sin(PI*(v-.5)),r=cos(PI*(v-.5));
 float beat=sin(1.72*time+.19*sin(.53*time)-1.67*h);
 float close=pulse.x,release=pulse.y;
 float turn=.64*(h-.5)+.13*sin(time*.8-4.*h);
 float bend=.23*sin(4.73*h-.82)+.103*sin(time*.64+.9*h)*h;
 float y=3.10*(h-.5)+.05*r*beat;
 float z=-2.14*(1.-h)*(1.-h)+.41;
 float lobe=cos(6.*a)+.24*sin(3.*a+2.*h);
 #ifdef INNER
   // A curled, off-centre ribbon of denser tissue inside the bell.
   r*=.48+.16*sin(5.33*h-.17)+.09*cos(3.*a);
   y=y*.69-.07+.11*beat+.18*release;
   bend+=.12*sin(6.7*h+.28*time);
   // Retract with the rim so the organ stays inside during the squeeze.
   z=z*.76+.04-.10*close;
   turn+=1.87*h;
 #else
   float skirt=exp(-86.*(h-.29)*(h-.29));
   r*=1.10+.17*cos(3.8*h)+.145*skirt;
   r*=1.+(.088+.043*skirt)*lobe*r;
   y-=.093*lobe*skirt;
 #endif
 // The rim folds in first, followed by a slower elastic return.
 r*=1.+(.055+.039*(1.-h))*beat-close*(.17+.18*(1.-h))+.12*release;
 y+=h*(.26*close-.13*release-.087*beat);
 return vec3(bend+r*sin(a+turn),y,z+.83*r*cos(a+turn));
}
void main(){
 float a=(uv.x-.5)*2.*PI,v=uv.y;
 tissue=vec2(a,v);
 vec3 q=bell(a,v);
 float s=clamp(v,.001,.999);
 vec3 da=bell(a+.004,s)-bell(a-.004,s);
 vec3 dv=bell(a,s+.001)-bell(a,s-.001);
 n=mat3(modelMatrix)*normalize(cross(da,dv));
 world=(modelMatrix*vec4(q,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,ga=`
uniform float time,age,wake;
uniform vec3 pulse;
varying vec3 world,n;
varying vec2 tissue;
void main(){
 float a=tissue.x,v=tissue.y;
 vec3 N=normalize(n),V=normalize(cameraPosition-world);
 float facing=clamp(dot(N,V),0.,1.);
 float rim=pow(1.-facing,1.55);
 float key=max(0.,dot(N,normalize(vec3(-.6,.81,.38))));
 float breath=.5+.5*sin(1.72*time+.19*sin(.53*time)-3.1*v+.6);
 float wave=(v+.057*sin(a*2.+v*3.)-2.12*(age-.13));
 float flash=exp(-35.*wave*wave)*pulse.z;
 #ifdef INNER
   float curl=.5+.5*cos(3.*a+.36*sin(v*9.-time*.72));
   float light=.79+.79*breath+.73*pulse.x+2.12*flash;
   vec3 glow=mix(vec3(.013,.26,.66),vec3(.19,2.18,1.58),.27+.50*curl+.23*key);
   gl_FragColor=vec4(glow*light,.78-.32*rim);
 #else
   float channel=a*6.+.24*sin(9.*v+2.*a);
   float fold=.5+.5*cos(channel);
   float line=pow(fold,7.);
   float opacity=1.-smoothstep(.6,3.8,fwidth(channel));
   line=mix(.21,line,opacity)*smoothstep(.03,.23,v)*(1.-smoothstep(.78,1.,v));
   float margin=v-.36-.019*cos(a*6.);
   float fringe=exp(-380.*margin*margin);
   float flow=.5+.5*cos(v*9.6+sin(a*2.)-1.72*time);
   vec3 gel=mix(vec3(.039,.046,.265),vec3(.012,.32,.73),.61*key+.39*fold);
   vec3 blue=mix(vec3(.027,.84,1.56),vec3(.05,1.52,1.8),flow);
   float energy=.57+.32*breath+.21*wake+1.28*flash;
   vec3 light=blue*energy*(.56*rim+.45*line+.36*fringe+.19*flash);
   gl_FragColor=vec4(gel+light,.34+.22*rim+.17*line+.11*fringe);
 #endif
}`;function xa(s,c,e,i){c.heart.z+=3.04,e.beacon.value.copy(c.heart);const a=c.heart.clone().sub(s.position),n=new H,l={time:e.time,age:e.age,wake:e.wake,pulse:{value:n}},t=new ao(1,i?36:64,i?22:40);t.boundingSphere=new tt(new H,3.1);for(const f of[!0,!1]){const p=new re(t,new te({uniforms:l,defines:f?{INNER:1}:{},vertexShader:va,fragmentShader:ga,transparent:!0,depthWrite:!f}));p.name=f?"Nucleus · organ":"Nucleus · bell",p.position.copy(a),p.renderOrder=f?1:2,s.add(p)}const h=new So(new te({uniforms:l,transparent:!0,depthWrite:!1,blending:Po,vertexShader:`varying vec2 st;
   void main(){
     st=uv-.5;
     vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);
     q.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
     gl_Position=projectionMatrix*q;
   }`,fragmentShader:`varying vec2 st;
   uniform float time;
   uniform vec3 pulse;
   void main(){
     float r=dot(st,st);
     float a=(.20+.068*sin(time*1.72)+.18*pulse.y)*exp(-26.*r);
     gl_FragColor=vec4(.019,.87,1.39,a*smoothstep(.002,.022,r));
   }`}));return h.position.copy(a),h.scale.set(8,9.4,1),h.position.z+=1.5,h.renderOrder=6,s.add(h),function(p,o,d,m){const x=G.smoothstep;n.x=x(d,0,.22)*(1-x(d,.22,.57)),n.y=x(d,.21,.57)*(1-x(d,.57,1.21)),n.z=x(d,.11,.23)*(1-x(d,.57,.84))}}const ya=ua+`
uniform float time;
attribute vec2 _sap;
varying vec3 pos,n,col,local;
varying vec2 sap;
void main(){
 sap=_sap;local=position;col=color.rgb;
 vec3 q=tide(position,time);
 vec3 a=normalize(cross(normal,abs(normal.y)<.95?vec3(0.,1.,0.):vec3(1.,0.,0.)));
 vec3 b=cross(normal,a);
 n=normalize(cross(tide(position+a*.064,time)-q,tide(position+b*.064,time)-q));
 pos=(modelMatrix*vec4(q,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,wa=`
uniform float time,age,ping;
uniform vec3 beacon,echo;
uniform vec4 lastEcho;
uniform sampler2D grain;
varying vec3 pos,n,col,local;
varying vec2 sap;
void main(){
 vec3 v=normalize(cameraPosition-pos),N=normalize(n);
 if(dot(N,v)<0.)N=-N;
 float rim=pow(clamp(1.-dot(v,N),0.,1.),2.);
 // Signal travel follows the arc of each parent limb in the Blender mesh.
 // The thin leading vein fires first. Diffuse tissue follows and subsides.
 float path=clamp(sap.x,0.,1.);
 float transit=.46+7.40*path;
 float delay=age-transit;
 float ahead=1.-smoothstep(.0,.31,abs(delay));
 float trace=exp(-abs(delay-.14)*2.75)*smoothstep(-.14,.13,delay);
 float activeBand=smoothstep(-.08,.76,delay);
 float breath=.5+.5*sin(time*1.20-8.1*path+.3*sin(.7*time+.19*local.z));
 float afterglow=activeBand*(.77+.16*breath+.14*exp(-max(0.,delay)*.72));
 float line=smoothstep(.45,.94,sap.y);
 float shimmer=.88+.12*breath;
 vec3 light=normalize(vec3(-.61,.76,.33));
 float key=clamp(dot(N,light)*.64+.48,0.,1.);
 float facing=smoothstep(-11.,10.,local.z+.18*local.x);
 float depth=.23+.81*facing;
 vec3 toGem=beacon-pos;
 float reflected=exp(-.022*dot(toGem,toGem))*(.23+.81*max(0.,dot(N,normalize(toGem))));
 float spec=pow(max(0.,dot(N,normalize(v+light))),28.);
 float flash=0.;
 if(age<=0.&&ping<4.5){
    flash=exp(-abs(ping*23.-distance(echo,pos))*.49)*(1.-smoothstep(2.,4.3,ping));
    if(ping<.31 && lastEcho.w<4.3){
      float old=lastEcho.w+ping;
      flash+=exp(-abs(old*23.-distance(lastEcho.xyz,pos))*.49)
        *(1.-smoothstep(2.,4.3,old))*(1.-smoothstep(0.,.31,ping));
    }
    flash*=.18;
 }
 vec3 color;
 float alpha=1.;
 #ifdef KELP
 float u=col.r,b=col.g*2.-1.,seed=col.b;
 float pattern=b*5.+.30*sin(u*4.1+seed*4.2)+.08*sin(12.*u+seed);
 float rib=abs(fract(pattern+.5)-.5),width=clamp(fwidth(pattern),.001,.48);
 float ribs=(1.-smoothstep(.0,.042+width,rib))*.053/(.05+width);
 float edge=pow(abs(b),8.);
 float g=texture2D(grain,vec2(b*.057,u*.024)+seed*.61).r;
 float silk=smoothstep(.23,.68,g)*.32+.68;
 float vein=exp(-12.*abs(b))*smoothstep(.0,.24,u);
 float inner=smoothstep(.0,.68,u)*(.4+.69*key);
 vec3 cold=mix(vec3(.023,.043,.20),mix(vec3(.24,.16,.62),vec3(.78,.27,.68),seed),inner);
 vec3 lit=mix(vec3(.004,.053,.35),vec3(.012,.93,2.38),inner);
 color=mix(cold,lit*(.67+.39*shimmer),activeBand)*(.30+.64*key+.42*rim+.29*edge+vein*.42+ribs*1.51)*shimmer*silk;
 color+=vec3(.38,.74,1.)*(.22*spec+.15*edge+.09*rim+.10*ribs);
 float channels=.26*edge+.48*line+.91*ribs;
 color+=vec3(.025,1.12,1.72)*channels*(.28*afterglow+ahead*.86+trace*.45);
 color+=vec3(.004,.22,.6)*trace*silk;
 color*=depth;
 alpha=clamp(.56+.14*rim+.22*edge+.13*vein+.25*ribs-.18*u,.25,.95);
 #elif defined(THREADS)
 color=mix(vec3(.52,.29,.95),vec3(.03,.91,2.4),activeBand)*shimmer*depth*(.87+ahead);
 alpha=.58*(1.-col.r);
 #else
 vec2 uv=vec2(local.x*.78-local.z*.69+.32*local.y,local.y*.57+.65*local.z+.29*local.x);
 float f=texture2D(grain,uv*.014).r;
 float m=texture2D(grain,uv*.076+.009*f).r;
 float pores=texture2D(grain,uv*.29+.011*m).r;
 float fibers=smoothstep(.49,.96,sap.y+.106*(m-.5));
 float sediment=col.g>.5?smoothstep(.01,.43,col.b+.17*(m-.5)):1.;
 float skin=(.58+.56*f+.29*m+.16*pores)*(.56+.62*col.r+.19*fibers);
 color=vec3(.073,.146,.235)*(.14+.88*key)*(.44+f*.77)*(.46+.4*col.r)+vec3(.041,.11,.16)*rim;
 color+=vec3(.009,.30,.87)*afterglow*(.057+.38*rim+.19*key+.17*fibers);
 color*=depth;
 color+=vec3(.02,.28,.45)*reflected*(.84+.51*activeBand+.57*ahead)+vec3(.083,.23,.29)*spec;
 color*=skin;
 vec3 lumen=mix(vec3(.013,.41,1.02),vec3(.065,1.46,2.13),ahead);
 color+=lumen*(.11+fibers)*(.061+.66*afterglow+1.06*ahead+.32*trace)*(.74+.47*m)*(.43+.62*depth);
 color+=vec3(.006,.21,.56)*(.2+.8*rim)*trace;
 vec3 silt=vec3(.014,.046,.058)*(.41+m+.68*pores)*(.68+.8*activeBand);
 color=mix(silt,color,.14+.86*sediment);
 #endif
 gl_FragColor=vec4(color+flash*vec3(.11,.84,1.6),alpha);
}`;function ba(s,c,e,i,a){const n=ge(5137),l=e?53:94,t=new yt,h=`
 uniform float time;
 attribute vec2 cadence;
 varying float phase;
 varying vec3 norm,w,p;
 void main(){
   p=position;
   // The pulse belongs to this bell, independent of its moving transform
   // and its changing slot in the visible batch.
   float cycle=time*cadence.x+cadence.y;
   phase=sin(cycle);
   vec3 q=p;
   q.xz*=1.+.147*phase*min(1.,1.-p.y);
   q.y*=1.-.084*phase;
   q.x+=.072*sin(cycle+p.y*3.)*(1.-p.y);
   float trailing=smoothstep(.12,3.7,-p.y);
   q.x+=trailing*(.45*sin(.92*time+p.y*1.5+instanceMatrix[3].x)+.43);
   q.z+=trailing*.34*sin(1.13*time+p.y*1.52+instanceMatrix[3].z);
   w=(instanceMatrix*vec4(q,1.)).xyz;
   norm=mat3(instanceMatrix)*normal;
   gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`,f=`
 varying float phase;
 varying vec3 norm,w,p;
 uniform float wake;
 void main(){
   vec3 N=normalize(norm);
   float r=pow(max(0.,1.-abs(dot(N,normalize(cameraPosition-w)))),1.65);
   float key=.5+.48*dot(N,normalize(vec3(-.61,.76,.33)));
   float ribs=pow(.5+.5*cos(16.*atan(p.x,p.z)),8.);
   float edge=smoothstep(.12,.45,-p.y);
   vec3 c=mix(vec3(.69,.35,1.),vec3(.18,1.44,1.94),wake);
   float range=distance(w,cameraPosition);
   // Resolve uses the depth of the bell as well as its colour. Dropping
   // nearly transparent fragments still changed the fog in a single frame.
   float fade=1.-smoothstep(45.,126.,range);
   float luminous=(.49+.51*smoothstep(-400.,-360.,w.z))*(.45+.55*exp(-.023*range));
   gl_FragColor=vec4(c*(.18+.42*key+.14*phase+.81*r+.19*ribs)*luminous,(.25+.53*r+.13*ribs+.20*edge)*fade);
 }`,p=new te({vertexShader:h,fragmentShader:f,uniforms:c,side:be,transparent:!0,depthWrite:!0,forceSinglePass:!0}),o=new Xe(i,p,l);o.instanceMatrix.setUsage(ve);const d=new pt(new Float32Array(l*2),2).setUsage(ve),m=new Int32Array(l).fill(-1);i.setAttribute("cadence",d);const x=[],g=[];for(let z=0;z<9;z++){const T=z*2.4,j=.12+n()*.52,W=.9+n()*2.9;for(let y=0;y<14;y++)for(let A=0;A<2;A++){let w=(y+A)/14;x.push(j*Math.cos(T)+.12*Math.sin(10*w+T),-.17-W*w,j*Math.sin(T)),g.push(Math.cos(T),0,Math.sin(T))}}const u=new oo;u.setAttribute("position",new pe(x,3)),u.setAttribute("normal",new pe(g,3)),u.setAttribute("matrix4",o.instanceMatrix),u.instanceCount=l,u.setAttribute("cadence",d);const r=new jo(u,new te({vertexShader:`attribute mat4 matrix4;
`+h.replaceAll("instanceMatrix","matrix4"),fragmentShader:"uniform float wake; varying vec3 w; void main(){float d=distance(w,cameraPosition);gl_FragColor=vec4(.48,.51+wake,.99,.125*(1.-smoothstep(45.,126.,d)));}",transparent:!0,depthWrite:!1,uniforms:c}));for(const z of[o,r])z.frustumCulled=!1,s.add(z);o.renderOrder=5,r.renderOrder=6;const P=Array.from({length:l},(z,T)=>{const j=n(),W=n(),y=n(),A=n(),w=n(),k=n(),S=T>=l*.535,N=.37+(S?1.08:1.29)*A*A;let C,F,_,B=0;if(S){const L=T*2.4+.47*k,R=11+32*j;C=R*Math.cos(L),_=-382+Math.sin(L)*R*.83,F=-163+26*W+4*Math.sin(L)}else{const L=.346+.484*W;_=4-350*L,C=57*(2*j-1)+20*Math.cos(17*L),F=Math.max(ue(L)-13+25*y,a.bed(C,_)+7);const R=F-ue(L),q=Math.abs(C-Re(L))-Ee(L);if(q<13){const I=R>0,E=3.65+N*(I?4.1:1.86)+.58*k,D=1-G.smoothstep(q,9,13);F+=(I?1:-1)*Math.max(0,E-Math.abs(R))*D,B=D*(1-G.smoothstep(Math.abs(R),E,E+4))}}return{x:C,y:F,z:_,size:N,phase:w*6.283,drift:k,follow:B,final:S,rate:2.2+.32*Math.sin(2.4*N+6.28*k)}}),v=new Ye,b=new ne,M=new tt;return(z,T,j,W)=>{if(r.visible=o.visible=W.position.y<.92,!o.visible)return;v.setFromProjectionMatrix(b.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));let y=0,A=l,w=0;for(let k=0;k<l;k++){const{x:S,y:N,z:C,size:F,phase:_,drift:B,follow:L,final:R,rate:q}=P[k],I=R?j:0,E=1.06*Math.sin(.4*z+_)+G.smoothstep(I,1.4+B,8+B)*2.16+.13*Math.sin(z*2.34+C*.86),D=G.smoothstep(I,1+B,10)*.22,O=S*Math.cos(D)-(C+382)*Math.sin(D),Y=S*Math.sin(D)+(C+382)*Math.cos(D);t.position.set(O+2.4*Math.sin(z*.24+_),N+E,Y-382+2.06*Math.sin(z*.16+B*16)),L&&(t.position.y+=L*(ue((4-t.position.z)/350)-ue((4-C)/350))),M.center.copy(t.position),M.radius=5*F,!(M.distanceToPoint(W.position)>164||!v.intersectsSphere(M))&&(t.rotation.set(.42*Math.sin(_),0,.37*Math.sin(_+z*.25)),t.scale.setScalar(F),m[y]!==k&&(m[y]=k,w||(A=y),w=y+1,d.setXY(y,q,_)),t.updateMatrix(),o.setMatrixAt(y++,t.matrix))}o.count=u.instanceCount=y,w&&Je(d,A,w),y&&Je(o.instanceMatrix,0,y)}}function Ma(s,c,e,i){const a=ba(c,i,s.quality==="low",e.geo(s.quality==="low"?"AureliaFar":"Aurelia"),e),n=e.geo("Root"),l=n.attributes.position,t=384,h=new Uint8Array(t*t*2);function f(x,g,u){const r=t*(.5+x/40)-.5,P=t*(.5+g/40)-.5,v=1-G.smoothstep(Math.abs(u),.05,.85);if(!(v<=0))for(let b=Math.max(0,Math.ceil(P-13));b<=Math.min(t-1,P+13);b++)for(let M=Math.max(0,Math.ceil(r-13));M<=Math.min(t-1,r+13);M++){const z=(b*t+M)*2,T=(r-M)**2+(P-b)**2;h[z]=Math.max(h[z],Math.round(255*v*Math.max(0,1-T/21)**2)),h[z+1]=Math.max(h[z+1],Math.round(255*v*Math.max(0,1-T/169)**2))}}for(let x=0;x<l.count;x++){if(n.attributes.color.getY(x)<.5)continue;const g=l.getX(x),u=l.getZ(x),r=l.getY(x),P=e.bed(g,u+e.origin.z)-e.origin.y,v=G.smoothstep(4.1-r,0,2.7),b=r+(P-.25)*v;l.setY(x,b),n.attributes.color.setZ(x,G.clamp((b-P)/1.55,0,1)),f(g,u,b-P)}n.computeVertexNormals(),n.computeBoundingSphere();const p=new ke(h,t,t,Wo);p.magFilter=Ae,p.minFilter=ct,p.generateMipmaps=!0,p.needsUpdate=!0,i.holdfast={value:p};const o=new ft;o.position.copy(e.origin),c.add(o);const d=new Qe().setFromCenterAndSize(e.heart,new H(16,16,16));for(const[x,g]of[["Root",{}],["Petal",{KELP:1}],["Vein",{THREADS:1}]]){const u=x==="Root",r=new te({vertexColors:!0,defines:g,vertexShader:ya,fragmentShader:wa,side:be,uniforms:i,depthWrite:x!=="Vein",transparent:!u,forceSinglePass:!0}),P=new re(e.geo(x),r);P.geometry.computeBoundingSphere();const v=P.geometry.boundingSphere;v.radius+=3.3,P.geometry.computeBoundingBox(),d.union(P.geometry.boundingBox.clone().expandByScalar(3.3).translate(o.position)),P.name=x,P.renderOrder=u?0:x==="Petal"?3:4,o.add(P)}const m=xa(o,e,i,s.quality==="low");return function(x,g,u,r){o.visible=d.distanceToPoint(r.position)<164,o.visible&&m(x,g,u),a(x,g,Math.max(0,u),r)}}const za=`
  if(abs(uv.y-1.)<.1){
    float u=uv.x, side=sign(position.z);
    float t=clamp((u-.025)/.655,0.,1.);
    float alpha=t*t*(3.-2.*t);
    vec2 angles=(side<0.?wings.xz:wings.yw)*vec2(1.,side);
    vec3 radial=position-vec3(-3.03,-.41,side*1.81);
    vec3 arm=flipper(radial,side,alpha);
    vec3 spanAxis=flipper(vec3(0.,0.,side),side,alpha);
    // u follows the artist's profile stations in tools/ocean-life/build.py.
    // Rotation stops before the last third, where those stations taper.
    float dzdu=3.02-1.08*smoothstep(.254,.576,u);
    float dAlpha=6.*t*(1.-t)/(.655*dzdu);
    vec3 yawAxis=vec3(0.,-cos(angles.x*alpha),-sin(angles.x*alpha));
    vec3 turn=vec3(angles.x,0.,0.)+angles.y*yawAxis;
    vec3 shear=dAlpha*(cross(turn,arm)+arm*(.62/(1.+.62*alpha)));
    vec3 rigid=flipper(objectNormal,side,alpha);
    objectNormal=normalize(rigid*(1.+dot(spanAxis,shear))-spanAxis*dot(shear,rigid));
    // A fleshy collar eases out of the lower shoulder before the blade
    // twists. The submerged end of the mesh sits inside the body.
    vec3 shoulder=normalize(vec3(-.035,position.y+.17,position.z*.44));
    objectNormal=normalize(mix(shoulder,objectNormal,smoothstep(.06,.26,u)));
    // Normalised chord, evaluated on just 464 vertices per flipper.
    float u2=u*u,u4=u2*u2,u9=u4*u4*u;
    float mid=-3.15+u*(1.69+u*(1.17-.348*u))+.263*u9;
    float radius=.48+u*(.788-u*(1.258-.19*u))-.185*u9*u;
    float taper=smoothstep(.19,.54,u)*(1.-smoothstep(.84,1.,u));
    float breadth=.064*taper+.088*smoothstep(.63,.94,u)*(1.-smoothstep(.918,1.,u));
    float tip=max(0.,(u-.884)/.116);
    spine.w=clamp((position.x-mid+.068*tip*tip)/max(.033,radius+breadth),-1.,1.);
  }
`,ka=`
  float level=seaP.y-seaHeight(seaP.xz,swimming.x);
  if(reflectionPass>.5 && level<-.035)discard;
  float sub=1.-smoothstep(-.16,.085,level);
  // Interlocking islands of slate and pale grey. Two local projections keep
  // the mottling in place through a roll, including on the crown and fins.
  vec2 flank=vec2(.92*localP.x,.905*localP.y+.36*localP.z);
  vec2 crown=vec2(.79*localP.x+.31*localP.z,.76*localP.z-.61*localP.y-.16*localP.x);
  vec4 grain=texture2D(patina,.091*crown);
  vec4 skin=texture2D(patina,.164*flank+.072*(grain.gr-.5));
  vec4 chip=texture2D(patina,.32*crown+.027*skin.br);
  vec4 fold=texture2D(patina,flank*vec2(.514,.971)+.021*chip.bg);
  vec4 pore=texture2D(patina,crown*vec2(2.43,3.71)+.038*chip.rb);
  vec2 scratches=vec2(flank.x+.19*localP.z,flank.y-.07*flank.x);
  vec4 wrinkle=texture2D(patina,scratches*vec2(.38,2.91)+.066*chip.gb+.02*fold.rb);
  float dorsal=smoothstep(-1.22,.21,localP.y);
  float rough=.32*skin.a+.34*chip.b+.22*fold.b+.12*pore.b;
  float pigment=.18*grain.g+.23*skin.g+.24*skin.b+.15*chip.g+.11*chip.b+.09*fold.b;
  float contour=pigment+.134*(rough-.5)+.064*(pore.r-.5);
  float aa=.015+min(.091,fwidth(contour)*.64);
  float spots=smoothstep(.541-aa,.541+aa,contour);
  float lace=smoothstep(.4,.642,pigment)*smoothstep(.416,.64,rough);
  float pale=.55*spots+.3*lace+.15*smoothstep(.34,.69,chip.b);
  float facial=1.-smoothstep(-5.3,-2.72,localP.x);
  float plate=1.-smoothstep(.0,.61,abs(id.y-2.));
  float fin=1.-smoothstep(.0,.37,abs(id.y-1.));
  float socket=0.,joint=0.,chalk=0.,fringe=0.;
  float wound=0.,deposit=0.,channel=0.,trickle=0.;
  float finEdge=0.;
  float mm=max(.0005,length(fwidth(localP)));
  float fleck=.39*chip.g+.25*fold.r+.19*fold.g+.17*wrinkle.r;
  float islands=smoothstep(.47,.76,skin.b*.43+chip.r*.32+fold.g*.25);
  if(id.y<.1||abs(id.y-1.)<.1||abs(id.y-4.)<.1) {
    float flankMask=(.12+.88*dorsal)*(.09+.91*(1.-facial));
    // The exposed crown catches a broad sky reflection. Let this wash out
    // the pale markings above the water, keeping the stronger flank pattern.
    flankMask*=1.-(1.-sub)*(.17+.52*smoothstep(.34,1.43,localP.y));
    float grey=dot(diffuseColor.rgb,vec3(.299,.587,.114));
    vec3 slate=mix(diffuseColor.rgb,vec3(grey),.36-.185*sub);
    slate*=mix(vec3(.734,.692,.735),vec3(.93,.98,1.09),sub);
    slate*=.82+.20*grain.r+.117*chip.g+.047*fold.b;
    slate+=vec3(.124,.137,.146)*flankMask*pale*(.52+.71*grain.b);
    slate*=1.-flankMask*(1.-smoothstep(.332,.485,pigment))*.24;
    // The flipper sits in a small socket in the flank. Neither the contact
    // shadow nor the paler edge of the blade turns with the camera.
    vec2 root=vec2(localP.x+2.93,localP.y+.44-.326*(localP.x+2.93));
    root*=vec2(1.53,3.22);
    joint=(1.-smoothstep(.57,1.67,length(root)))*smoothstep(.97,1.64,abs(localP.z));
    slate*=1.-joint*.34;
    // Warm grey pigment varies over the broad shoulder, while the head
    // remains nearly uniform and slightly darker than the thorax.
    slate*=mix(vec3(.929,.954,1.),vec3(1.102,1.024,.965),grain.r);
    slate*=.914+.098*pore.b+.066*wrinkle.g;
    // Outside the water the top of the jaw reads as a dark silhouette.
    // Preserve the grey islands along the flank, particularly on the
    // shoulder and peduncle, without bleaching the wet crown.
    float mantle=smoothstep(-.71,-.29,localP.y+.17*(grain.g-.5)+.15*(chip.b-.5));
    slate*=1.-(1.-sub)*(.66*mantle+.08*facial)*(1.-fin);
    if(id.y<.1){
      float border=abs(id.x-.5)+.087*(skin.b-.5)+.049*(fold.g-.5);
      float flankEdge=smoothstep(.092,.161,border)*(1.-smoothstep(.26,.34,border));
      slate*=1.-.722*flankEdge;
      slate+=vec3(.117,.136,.164)*flankEdge*smoothstep(.448,.743,fleck)*pale;
    }
    if(fin>.5){
      // The leading edge is thicker and darker. Broken patches of pigment
      // wrap around the sidewall. Use the unlit pigment to distinguish the
      // two surfaces, so a glint cannot swap the dorsal and ventral sides.
      float collar=smoothstep(.105,.315,id.x+.067*(chip.g-.5));
      float face=smoothstep(.286,.647,grey);
      float lip=max(-spine.w,.84*spine.w);
      float rim=smoothstep(.47,.864,lip+.47*(fleck-.5)+.132*(skin.b-.5));
      float tips=smoothstep(.882,1.,id.x);
      fringe=clamp(rim+.63*tips,0.,1.);
      float flecks=smoothstep(.43,.71,fleck+.123*(skin.g-.5));
      float wash=.753+.312*skin.r+.417*(flecks-.32)+.22*(wrinkle.r-.5);
      vec3 blade=vec3(.589,.707,.75)*wash+vec3(.13,.11,.085)*islands;
      vec3 welt=vec3(.031,.062,.087)*(.86+.35*chip.r+.92*flecks);
      chalk=face*(1.-.93*fringe)*collar;
      vec3 base=mix(vec3(.054,.088,.122),welt,collar);
      slate=mix(base+.082*pale*collar,blade,chalk);
      joint=1.-collar;
      slate*=1.-.29*joint;
      // Only the lip breaks up into a few pale attachments. Fade smaller
      // outgrowths below their projected size instead of sparkling in motion.
      finEdge=collar*smoothstep(.66,1.,abs(spine.w)+tips*.32);
      float cluster=smoothstep(.52,.68,fold.r*.66+skin.g*.34);
      deposit=finEdge*cluster*smoothstep(.60,.81,.54*fold.b+.46*wrinkle.g)*(1.-smoothstep(.025,.108,mm));
      slate=mix(slate,vec3(.45,.405,.337),.74*deposit);
    }else if(id.y>3.5){
      finEdge=max(smoothstep(.87,.99,id.x),smoothstep(14.23,14.66,localP.x));
      float tailLip=smoothstep(.87,.992,id.x)+smoothstep(14.1,14.57,localP.x);
      float paleLobe=smoothstep(.13,.29,id.x)*(1.-.95*min(tailLip,1.));
      paleLobe*=mix(.84,.43,sub)*(.79+.27*chip.r);
      slate=mix(slate,vec3(.53,.66,.72)*(.69+.36*skin.g+.264*fleck),paleLobe);
      chalk=paleLobe;
      slate*=1.+.33*paleLobe;
    }
    // Break up the wet flank with stable, body-space islands of pale pigment.
    slate*=1.+(.94*islands-.192)*(1.-sub)*(.42+.58*mantle);
    diffuseColor.rgb=slate;
  }
  float ridge=0.,crease=0.;
  if(id.y<.1) {
    // The ventral grooves spread and turn around the lower jaw. Vary the
    // spacing in anatomical coordinates, never in projected screen space.
    float fan=.225*smoothstep(-10.3,-8.26,localP.x)+.017;
    float extent=smoothstep(-9.97,-8.69,localP.x+.46*(fleck-.5))*(1.-smoothstep(1.1,4.,localP.x));
    float d=abs(id.x-.5);
    float groove=(id.x-.5)*144.;
    vec4 fibre=texture2D(patina,vec2(.037*localP.x,.014*groove+.071));
    float spread=groove*.028*(.64-smoothstep(-7.65,-3.57,localP.x)+.35*smoothstep(-2.7,1.7,localP.x));
    // The actual GLB has its valleys at integral multiples of 1/144.
    // Retain that phase on a close pass. Only bundles fan across the jaw.
    float frequency=groove+.047*(fibre.g-.5);
    float mask=(1.-smoothstep(fan-.047,fan+.009,d))*extent*(1.-smoothstep(-.4,-.076,localP.y));
    float footprint=length(vec2(dFdx(groove),dFdy(groove)));
    float detail=1.-smoothstep(.155,.415,footprint);
    float phase=frequency*6.2832;
    // Fade the higher harmonics before the base frequency so medium shots
    // keep the shape of each groove without a cross-hatched moiré pattern.
    float sharp=1.-smoothstep(.075,.213,footprint);
    float pleats=cos(phase)+sharp*.43*cos(2.*phase);
    float relief=mask*detail*(.19+.64*fibre.b+.33*fibre.r);
    // A second, much broader layer follows bundles of neighbouring folds.
    // It replaces the finest relief progressively in a receding view.
    vec2 bundles=texture2D(patina,vec2(.026*localP.x+.016*grain.g,.018*frequency)).gb;
    float tension=mask*(.36+.64*(1.-detail))*(.68*bundles.x+.32*bundles.y-.5);
    // At phone scale we resolve groups of folds. The thin recessed seam
    // is shaded separately from the broad, nearly flat tissue between
    // seams. Integrate the seam over a pixel, then retire it at grazing
    // angles. The phase stays attached to the throat as it fans out.
    float gather=1.+.221*(1.-smoothstep(-9.92,-5.33,localP.x));
    float bundlePhase=.253*gather*(groove+spread)+.097*sin(.29*groove)+.32*(bundles.x-.5)+.14*(fibre.r-.5);
    float arcWidth=.261*gather*footprint;
    float blade=mask*(1.-smoothstep(.236,.49,arcWidth))*(1.-.85*detail);
    float edge=fract(bundlePhase+.5)-.5;
    float width=.024+.084*bundles.y+.038*fibre.g+.021*(chip.r-.5);
    float feather=.043+.65*arcWidth;
    float valley=1.-smoothstep(width-feather,width+feather,abs(edge));
    float lining=smoothstep(.017,.15,abs(edge))*(1.-smoothstep(.15,.37,abs(edge)));
    float strength=.166+.34*bundles.x+.231*fibre.g+.155*chip.r+.098*skin.b;
    float foldAO=mask*detail*smoothstep(.46,.992,cos(phase));
    channel=foldAO+blade*valley;
    float shadow=min(.78,(blade*valley*strength+.44*foldAO)*(.94-.21*sub));
    vec2 streamCoord=vec2(.097*localP.x+.22*swimming.x,.053*groove);
    float flow=texture2D(patina,streamCoord+.012*bundles).g;
    trickle=channel*smoothstep(.35,.75,flow);
    ridge=relief*.74*sin(phase)+.77*tension+blade*lining*sign(edge)*.65;
    // A ragged mantle boundary follows the jaw, not a hard material seam.
    // Let the collar and the lower lip interrupt the pale ventrum.
    float throatEdge=d+.093*(pigment-.5)+.038*(fleck-.5)+.03*joint;
    float ivory=smoothstep(-9.94,-8.88,localP.x+.54*(pigment-.5))*(1.-smoothstep(.76,4.4,localP.x));
    ivory*=1.-smoothstep(min(fan,.122)-.012,min(fan,.14)+.01,throatEdge);
    ivory*=1.-smoothstep(-.451,-.141,localP.y);
    chalk=ivory*(1.-joint);
    vec3 tissue=vec3(.623,.729,.787)*(.91+.164*skin.r+.154*(fleck-.5)+.061*(wrinkle.r-.5)+.117*(grain.b-.5));
    tissue*=1.-.192*islands-.063*lace;
    float diatoms=smoothstep(.365,.719,.49*grain.g+.28*skin.b+.23*chip.g);
    tissue*=mix(vec3(1.),vec3(1.083,1.032,.852),diatoms*(1.-smoothstep(.08,.178,d))*.62);
    diffuseColor.rgb=mix(diffuseColor.rgb,tissue,chalk*(.87-.66*sub));
    diffuseColor.rgb*=1.-mask*(.036+.112*(fibre.r-.5)+.055*(fibre.g-.5))-.121*pleats*relief+.023*ridge+.246*tension-shadow;
    vec2 orbit=(localP.xy-vec2(-4.064,-.19))*vec2(.48,1.);
    float radius=length(orbit);
    socket=1.-smoothstep(.058,.267,radius);
    float arc=(radius+.054*chip.r+.041*skin.b)*105.;
    crease=sin(arc)*smoothstep(.064,.11,radius)*(1.-smoothstep(.12,.36,radius));
    crease*=(1.-smoothstep(.37,2.46,fwidth(arc)))*(.36+.82*fold.g);
    diffuseColor.rgb*=1.+.077*crease-.44*socket;
    // Healed nicks follow the same local frame as the pigment. Limit the
    // marks to one flank and vary their elevation with the surface grain.
    vec2 mark=localP.xy+vec2(.012*(fold.b-.5),.021*(fold.r-.5));
    vec2 cut=mark-vec2(-1.18,.14);
    float strokes=abs(cut.y+.42*cut.x+.04*cut.x*cut.x);
    float paleLine=(1.-smoothstep(.008,.024+.34*mm,strokes))*(1.-smoothstep(.21,.52,abs(cut.x)));
    float ring=length((mark-vec2(1.37,-.29))*vec2(.68,1.));
    float pit=1.-smoothstep(.027,.072+.14*mm,ring);
    float rim=1.-smoothstep(.006,.019+.31*mm,abs(ring-.065));
    wound=(1.-smoothstep(.018,.131,mm))*smoothstep(.6,1.38,-localP.z);
    diffuseColor.rgb*=1.+wound*(.57*paleLine-.28*pit+.43*rim);
    wound*=paleLine+rim-.74*pit;
  }
  float emerged=smoothstep(4.02,4.76,swimming.x)*(1.-smoothstep(5.53,7.12,swimming.x));
  float cloak=smoothstep(4.2,5.14,swimming.x)*(1.-smoothstep(6.56,7.49,swimming.x));
  float runoff=max(max(emerged,.39*cloak),.71*exp(-1.44*abs(level)))*(1.-sub);
  runoff=max(runoff,fin*(1.-sub)*.74*(1.-smoothstep(6.23,7.62,swimming.x)));
  // Flow relative to gravity and the animated animal. Each path meanders
  // and splits before it can turn into a continuous vertical highlight.
  vec3 rel=seaP-centreOfMass;
  float wetAge=max(0.,swimming.x-4.16);
  float drainage=1.21*wetAge+.35*wetAge*wetAge-.91*max(0.,4.16-swimming.x);
  vec2 fall=vec2(rel.x+.24*rel.z,rel.y+min(drainage,8.6));
  vec4 slide=texture2D(patina,fall*vec2(.111,.081)+.019*grain.gb);
  vec2 streamUV=fall*vec2(.317,.128)+.084*slide.rg+.032*skin.bg;
  vec4 film=texture2D(patina,streamUV);
  vec4 eddy=texture2D(patina,streamUV*vec2(1.63,1.23)+.021*film.gr-.017*swimming.x);
  float rivulet=.39*film.g+.26*film.b+.16*eddy.g+.19*eddy.b;
  float stream=clamp(smoothstep(.523,.799,rivulet)+.82*trickle,0.,1.)*runoff;
  float wet=runoff*(.63*film.g+.37*slide.g);
  diffuseColor.rgb*=1.-.184*wet+.035*stream;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.91,1.01),sub);
  diffuseColor.rgb*=mix(1.,.65+.66*smoothstep(-.1,1.62,localP.y)+.32*smoothstep(.36,1.6,-localP.y),sub);
`,Aa=`
  vec3 wn=inverseTransformDirection(normal,viewMatrix);
  vec3 incident=normalize(seaP-cameraPosition);
  vec3 reflected=reflect(incident,wn);
  float g0=clamp(1.-abs(dot(wn,incident)),0.,1.);
  float fresnel=.021+.97*pow(g0,5.);
  float cloud=smoothstep(-.21,.17,reflected.y+.08*(rough-.5)+.091*(rivulet-.5));
  vec3 horizon=mix(vec3(.041,.102,.143),vec3(.83,.907,.992),cloud);
  vec3 sky=mix(horizon,vec3(.2,.33,.49),smoothstep(.16,.83,reflected.y));
  // The setting sun is behind the breaching animal. It picks out a
  // broken highlight along the wet silhouette, never the entire contour.
  float lobe=clamp(dot(reflected,normalize(vec3(-.202,.163,.9657))),0.,1.);
  float glint=pow(lobe,32.)*.51+pow(lobe,193.)*3.9;
  float slope=smoothstep(-.3,.61,wn.y);
  float crest=1.-smoothstep(.02,.19,abs(level));
  vec3 reflection=sky*(.29*fresnel+.009*slope)+vec3(1.12,.91,.653)*glint*(.21+.46*rough+.65*stream);
  // Diffuse light returned by the water reaches the downward-facing
  // throat and fins. Keep this distinct from the view-dependent wet film.
  float bounce=chalk*(.115+.148*fin)*(.69+.44*smoothstep(-.22,.84,-wn.y));
  vec3 wetSkin=(outgoingLight+diffuseColor.rgb*vec3(.82,.973,1.06)*bounce)*(1.-.72*fresnel);
  wetSkin+=reflection*(1.-.53*joint-.44*socket-.17*fin-.21*fringe);
  wetSkin+=vec3(.76,.88,1.)*(.47*crest*smoothstep(.31,.78,rough));
  float wetArc=pow(max(0.,dot(reflected,normalize(vec3(.18,.42,-.87)))),59.);
  float filmBand=exp(-8.*abs(reflected.y-.126))*smoothstep(.38,.78,rough);
  float beadMask=smoothstep(.665,.937,.44*pore.g+.25*eddy.g+.31*wrinkle.g);
  float spark=stream*(.017+.29*wetArc+.31*pow(g0,1.14))*(.22+.78*eddy.g);
  spark+=beadMask*(.154*runoff+wetArc+.79*filmBand+.21*stream);
  // Small lenses of water cling to the rough leading edge. Their pattern
  // stays in skin space and only the energy drains away during the turn.
  float pearls=smoothstep(.654,.838,.44*fold.b+.36*wrinkle.b+.2*pore.r);
  spark+=fin*runoff*pearls*(.44+.82*fringe+.59*wetArc+.36*stream);
  float sheetLobe=pow(max(0.,dot(reflected,normalize(vec3(-.36,.11,-.94)))),29.);
  wetSkin+=vec3(.66,.79,.93)*(.054*wetArc+.041*slope*pow(g0,1.4)+filmBand*(.068+stream*.68)+spark);
  wetSkin+=vec3(.67,.82,.94)*sheetLobe*(.027+.117*wet+.062*stream);
  wetSkin=mix(wetSkin,.16*outgoingLight+.047*sky+.082*pow(g0,3.)+vec3(.33)*pow(wetArc,2.8),plate);
  // Thin membranes transmit the sky colour on backlit edges. The water
  // pass applies volumetric shafts, spectral extinction and projected
  // caustics once, using the deformed mesh's actual depth.
  vec3 toward=normalize(mix(vec3(-.202,.163,.9657),vec3(-.44,.79,-.435),sub));
  float wrap=pow(max(0.,.5-.5*dot(wn,toward)),2.)*finEdge;
  vec3 thinner=mix(vec3(.145,.139,.126),vec3(.049,.154,.181),sub)*wrap;
  outgoingLight=mix(wetSkin,outgoingLight+vec3(.024,.072,.104)*pow(g0,3.),sub)+thinner;
`;function Sa(s,c,e,i,a,n){const l=new To({vertexColors:!0,roughness:.37,metalness:0,clearcoat:1,clearcoatRoughness:.1});return l.userData.reflectionPass={value:0},l.onBeforeCompile=t=>{t.uniforms.swimming={value:e},t.uniforms.wings={value:i},t.uniforms.centreOfMass={value:c.position},t.uniforms.reflectionPass=l.userData.reflectionPass,t.uniforms.patina={value:s},t.vertexShader=`varying vec4 spine;
`+a+t.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec2 slope=(bend(position.x+.05)-bend(position.x-.05))*10.;
        objectNormal.yz=counterRoll(position.x)*objectNormal.yz;
        spine=vec4(normalMatrix*vec3(1.,slope),0.);
        ${za}
        objectNormal=normalize(vec3(objectNormal.x-dot(slope,objectNormal.yz),objectNormal.yz+objectNormal.x*slope));`).replace("#include <begin_vertex>",n),t.fragmentShader=kt+`uniform float reflectionPass;uniform vec3 centreOfMass;uniform sampler2D patina;uniform vec4 swimming;varying vec3 localP,seaP;varying vec4 spine;varying vec2 id;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+ka).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // Roughness comes from the four packed scales of the mipmapped
        // data texture. UV.y stores a body part, so sample in skin space.
        float microRough=clamp(.18+.267*rough+.065*channel+.06*wound+.18*deposit-.108*stream,.132,.68);
        roughnessFactor=mix(microRough,.315+.28*rough,sub);
        if(plate>.5)roughnessFactor=.147;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // A tangent frame along the animated spine. Filtered texture channels
        // perturb the normal directly, avoiding screen-space derivative blocks.
        vec3 along=normalize(spine.xyz-normal*dot(spine.xyz,normal)+vec3(1e-6));
        vec3 around=cross(normal,along);
        vec2 rumple=.036*(skin.rb-.5)+.038*(chip.gb-.5)+.049*(fold.br-.5)+.072*(pore.bg-.5);
        rumple*=.76+.35*rough;
        rumple.y+=.129*ridge+.068*crease+.054*(wrinkle.g-.5)+.055*wound;
        rumple+=deposit*vec2(.31,-.213);
        vec3 up=viewMatrix[1].xyz;
        vec3 sheeting=cross(up,normal)*(.12*(film.g-.5)+.149*(eddy.r-.5));
        sheeting+=(up-normal*dot(up,normal))*.119*(film.r-.5);
        normal=normalize(normal+(1.-.95*plate)*(along*rumple.x+around*rumple.y+runoff*sheeting));`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
        #ifdef USE_CLEARCOAT
          clearcoatNormal=normalize(mix(clearcoatNormal,normal,.51)+sheeting*runoff*.38);
        #endif`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          material.clearcoat*=(1.-sub)*clamp(.46+.42*wet+.3*stream-.28*deposit-.24*channel,.23,.99);
          material.clearcoatRoughness=clamp(.061+.112*rough-.067*stream+.071*channel,.055,.29);
          material.clearcoatF0=vec3(.0204);
        #endif`).replace("#include <opaque_fragment>",Aa+`
#include <opaque_fragment>`)},l}const Zt=new WeakSet,{abs:st,sin:we,cos:Ut,exp:Tt,sign:it,max:Ht,PI:Ct}=Math,Q=(s,c,e)=>G.smoothstep(e,s,c);function Pa(s,c){const{position:e,normal:i}=s.attributes,a=s.index.array,n=e.array,l=new Float32Array(n.length),t=new H,h=new H;function f(p,o,d,m){l[p]+=o,l[p+1]+=d,l[p+2]+=m}for(let p=0;p<a.length;p+=3){let o=a[p],d=a[p+1],m=a[p+2];if(!(c[o]||c[d]||c[m]))continue;o*=3,d*=3,m*=3;const x=n[d]-n[o],g=n[d+1]-n[o+1],u=n[d+2]-n[o+2],r=n[m]-n[o],P=n[m+1]-n[o+1],v=n[m+2]-n[o+2],b=g*v-u*P,M=u*r-x*v,z=x*P-g*r;f(o,b,M,z),f(d,b,M,z),f(m,b,M,z)}for(let p=0;p<c.length;p++)c[p]&&(t.fromBufferAttribute(i,p),h.fromArray(l,3*p).normalize(),!(h.dot(t)<=0)&&(t.lerp(h,c[p]/255).normalize(),i.setXYZ(p,t.x,t.y,t.z)));i.needsUpdate=!0}function Gt(s,c=!1){if(Zt.has(s))return;const{position:e,uv:i,color:a,normal:n}=s.attributes,l=c?null:new Uint8Array(e.count);for(let t=0;t<i.count;t++){const h=i.getY(t),f=i.getX(t);let p=e.getX(t),o=e.getY(t),d=e.getZ(t),m=0;const x=st(d);if(h<.1){if(p<-5.69){const g=1-Q(-8.38,-5.69,p);d*=1+.077*g,o*=1+.115*g;const u=st(f-.5),r=Q(.16,.24,u)*(1-Q(.28,.37,u)),P=g*r*Q(-10,-9.59,p)*(.024+.023*we(15*p+6*x));o+=P*.67,d+=it(d)*P,m=132*g}if(p<-4.06&&o>.18&&x<1.13){const g=Q(-9.88,-9.1,p)*(1-Q(-5.24,-4.69,p)),u=p+4.91+.61*d*d;o+=Q(.18,.55,o)*(.042*g*Tt(-d*d/.039)+.072*Tt(-u*u/.084-d*d/.245)),x<.9&&(m=152)}if(!c&&p<4&&o<-.19&&f>.25&&f<.75){const g=2*Ct*f,u=.236*Q(-10,-7,p)+.006,P=Q(-9.69,-8.44,p)*(1-Q(1.1,4,p))*(1-Q(u-.014,u+.005,st(f-.5)))*(Ut(144*g)+.5)*(.00385+42e-5*we(27*g+.24*p));o-=Ut(g)*P,d-=we(g)*P,m=0}if(p>8.8){const g=Q(8.8,10.37,p)*(1-Q(11.43,13.14,p));o*=1+.044*g,d*=1+.064*g,m=143}}else if(h<1.1){const g=-3.15+f*(1.69+f*(1.17-.348*f))+.263*f**9,u=.48+f*(.788-f*(1.258-.19*f))-.185*f**10,r=G.clamp((p-g)/Ht(.033,u),-1,1),P=Q(.19,.54,f)*(1-Q(.84,1,f)),v=(we(40*f+.8*we(13*f))-.4*we(18*f))*.072*P*Q(.1,.97,-r),b=.064*P+.088*Q(.63,.94,f)*(1-Q(.918,1,f)),M=Ht(0,(f-.884)/.116)**2,z=r*b+v;p+=z-.068*M,o+=.37*z+.041*M,d-=it(d)*.003*M,m=98*Q(.24,.58,f)*(1-Q(.9,1,f))}else if(st(h-3)<.1)if(p<0){const g=G.clamp((p+4.815)/.642,0,1),u=we(Ct*g),r=p+4.91+.61*d*d;o+=.072*Tt(-r*r/.084-d*d/.245);const P=Q(.21,.69,n.getY(t));if(a.getY(t)>.05){const v=Q(.71,.88,n.getY(t));o+=u*(.037*P-.062*v)}else{const v=.114+.15*g+.047*u;d=it(d)*(v+.79*(x-v)),o-=.035*u}m=216}else{const g=G.clamp((o-.881+.102*(p-8.6))/.444,0,1),u=Q(8.75,8.9,p)*(1-Q(.004,.052,x))*Q(.23,.49,g)*(1-Q(.85,1,g));p+=.114*g**4-.042*we(Ct*g)-u*(.016+.011*we(63*g)+.012*we(32*g)),o+=.045*g,m=178}else if(st(h-4)<.1){d*=1+.018*Q(.11,.86,f);const g=Q(14.05,14.57,p)*Q(.088,.229,f)*(1-Q(.85,.97,f));p-=g*(.031+.019*we(44*f+it(d))+.011*we(73*f-2*it(d))),m=117}p>13.36&&(p-=.139*Q(13.36,14.18,p)*(1-Q(.015,.43,x))),e.setXYZ(t,p,o,d),l&&(l[t]=m)}e.needsUpdate=!0,l&&Pa(s,l),s.boundingBox&&s.computeBoundingBox(),Zt.add(s)}const Fe=[[0,14.1,-1.16,-10,1,0,0,0,.48],[1.18,11.5,-1.04,-10,.4,0,0,0,.42],[2.65,8.6,-1.08,-10,0,0,1,0,.65],[3.54,7.2,-3.61,-10,-3.8,0,1,0,1.02],[3.98,6.3,-4.59,-10,8,0,2,0,1.19],[4.48,5.1,-4.38,-10,31,1,5,0,1.31],[5.01,3.65,-1.02,-10,61,-3,10,0,1.34],[5.77,1.4,3.07,-10,36,-2,29,0,.84],[6.21,-.18,4.32,-10,27,2,39,0,.71],[6.65,-1.84,3.86,-10,13,1,48,0,.65],[6.92,-2.89,3.11,-10,6.5,1,55,0,.61],[7.54,-5.1,-1.24,-10,-3.3,-3,57,0,.55],[8.46,-8.55,-5.05,-10.4,-8,-10,44,.012,.61],[9.63,-12.34,-6.31,-11.6,-7,-31,1,.035,.73],[10.9,-15.35,-6.39,-14.77,-4,-68,-20,.067,.78],[11.8,-15.74,-6.38,-18.45,-3,-103,-17,.072,.69],[13,-12.06,-6.7,-22.6,-2,-147,-18,.057,.71],[14.54,-6,-6.99,-24.66,-1,-171,-16,.026,.73],[16,0,-7,-25,0,-180,-8,.024,.74]];function Be(s,c){const e=Fe.findIndex(f=>f[0]>=s);if(e<0)return Fe.at(-1)[c];if(e===0)return Fe[0][c];const i=Fe[Math.max(0,e-2)],a=Fe[e-1],n=Fe[e],l=Fe[Math.min(e+1,Fe.length-1)],t=n[0]-a[0],h=(s-a[0])/t;return a[c]+(n[c]-a[c])*h*h*(3-2*h)+t*h*(1-h)*((1-h)*(n[c]-i[c])/(n[0]-i[0])-h*(l[c]-a[c])/(l[0]-a[0]))}function Wa(s,c){const e=G.smoothstep,i=e(s,4.63,5.9)*(1-e(s,7.38,8.86)),a=e(s,4.96,6.58)*(1-e(s,7.46,8.34)),n=e(s,9.5,13.6),l=e(s,4.91,5.64)*(1-e(s,7.01,7.86)),t=.087*Math.sin(1.19*s-.12);return c.set(.98*i-.28*a+.17*n-t,-.015*i+.15*a-.17*n+t,.127*l+.123*a-.065*n,.441*i-.055*n)}function ja(s,c,e,i,a){const{sin:n,cos:l,max:t,min:h}=Math,f=G.smoothstep,p=t(0,c.x+4),o=i.w-.155*p,d=.00304*i.y*1.98;if(s.copy(c),e>0){const r=Math.sign(c.z),P=f(e,.025,.68),v=P*(r<0?a.x:a.y),b=P*r*(r<0?a.z:a.w),M=1+.62*P,z=(s.x+3.03)*M,T=(s.y+.41)*M,j=(s.z-r*1.81)*M,W=n(b)*z+l(b)*j;s.set(l(b)*z-n(b)*j-3.03,l(v)*T-n(v)*W-.41,n(v)*T+l(v)*W+r*1.81)}const m=2.09*f(i.x,5.15,6.45)*(1-f(i.x,6.87,7.6)),x=3.16*f(i.x,5.28,5.92)*(1-f(i.x,6.11,6.77)),g=r=>{const P=(r+2.73)/7.37;return m*(P<=0?1-P*P:1-f(r,-2.73,9.25))-x*f(r,-2.74,9.28)};s.y+=g(c.x),s.x-=c.y*(g(c.x+.05)-g(c.x-.05))*10;const u=i.z*c.x;if(s.x+=c.z*u-c.x*h(.118,u*u*.147),s.z-=.5*u*c.x,p>0){const r=i.x-p*.19;s.x-=c.y*d*p*(2*n(o)-p*.155*l(o)),s.x-=c.z*.115*.00304*p*(2*n(r)-p*.19*l(r)),s.x-=.45*f(c.x,-1,14.65)*i.y*i.y,s.y+=d*p*p*n(o),s.z+=.115*.00304*p*p*n(r)}return s}const $t=`
uniform vec4 swimming;
uniform vec4 wings;
varying vec3 localP,seaP;
varying vec2 id;
mat2 counterRoll(float x){
  float f=-smoothstep(5.2,13.7,x)*smoothstep(6.39,7.97,swimming.x)*(1.-smoothstep(8.23,9.3,swimming.x))*.95;
  return mat2(cos(f),sin(f),-sin(f),cos(f));
}
vec3 flipper(vec3 p,float side,float alpha) {
  vec2 ab=alpha*(side<0.?wings.xz:wings.yw)*vec2(1.,side);
  vec2 c=cos(ab),s=sin(ab);
  p.xz=mat2(c.y,s.y,-s.y,c.y)*p.xz;
  p.yz=mat2(c.x,s.x,-s.x,c.x)*p.yz;
  return p;
}
// The last thrust rolls the near fluke up through the surface just before
// broadside contact. The thorax keeps exactly the same path and waterline.
float tailThrust(){
  float late=4.12*smoothstep(7.01,7.4,swimming.x)*(1.-smoothstep(7.4,7.98,swimming.x));
  return late-.67*smoothstep(6.12,6.33,swimming.x)*(1.-smoothstep(6.33,6.61,swimming.x));
}
vec2 bend(float x) {
  float d=max(0.,x+4.);
  float influence=d*d*.00304;
  float wave=sin(swimming.w-d*.155);
  float recoil=sin(swimming.w-1.8);
  float y=(wave*1.98+smoothstep(12.6,14.8,x)*.64*recoil)*influence*swimming.y;
  float amount=2.09*smoothstep(5.15,6.45,swimming.x)*(1.-smoothstep(6.87,7.6,swimming.x));
  float nose=min(0.,(x+2.73)/7.37);
  y+=amount*(1.-nose*nose)*(1.-smoothstep(-2.73,9.25,x));
  // Fold the rear third under the back as the chest clears. Uncoil
  // ahead of the returning flukes. The same curve drives water release.
  float tuck=3.16*smoothstep(5.28,5.92,swimming.x)*(1.-smoothstep(6.11,6.77,swimming.x));
  y-=tuck*smoothstep(-2.74,9.28,x);
  y+=tailThrust()*smoothstep(4.15,14.65,x);
  // Bend into the turn instead of pivoting the whole 25-metre animal.
  float z=-.5*swimming.z*x*x+.115*influence*sin(swimming.x-d*.19);
  return vec2(y,z);
}
`,Kt=`
  localP=position;
  id=uv;
  vec3 transformed = position;
  transformed.yz=counterRoll(position.x)*transformed.yz;
  if (abs(id.y-1.)<.1) {
    float side=sign(position.z);
    vec3 pivot=vec3(-3.03,-.41,side*1.81);
    float alpha=smoothstep(.025,.68,id.x);
    transformed=pivot+flipper((position-pivot)*(1.+.62*alpha),side,alpha);
  }
  vec2 yz=bend(position.x);
  transformed.yz+=yz;
  transformed.x-=dot(counterRoll(position.x)*position.yz,slope);
  // Integrated arc shortening stays monotone out to the fork of the fluke.
  float arc=position.x*swimming.z;
  transformed.x-=position.x*min(.118,arc*arc*.147);
  // Integral of half the squared slope of the smoothstep bend. Without
  // this shortening the lifted tail would stretch by nearly a metre.
  float aft=clamp((position.x-4.15)/10.5,0.,1.);
  float lift=tailThrust();
  transformed.x-=(.6/10.5)*lift*lift*aft*aft*aft*(10.+aft*(-15.+6.*aft));
  transformed.x-=.45*smoothstep(-1.,14.65,position.x)*swimming.y*swimming.y;
  if (abs(id.y-4.)<.1) transformed.y+=.18*id.x*id.x*sin(swimming.w-3.4);
  seaP=(modelMatrix*vec4(transformed,1.)).xyz;
`;function ho(s,c,e){Gt(s),e&&Gt(e,!0);const i=new Ve,a=new Ve,n=new ft,l=Sa(c,n,i,a,$t,Kt);n.name="Blue whale • pectoral girdle";const t=new re(s,l);if(s.boundingSphere=new tt(new H(1.8,0,0),18.2),n.add(t),e){const m=new te({colorWrite:!1,uniforms:{swimming:{value:i},wings:{value:a}},vertexShader:$t+`
        void main(){
          vec2 slope=(bend(position.x+.05)-bend(position.x-.05))*10.;
          ${Kt}
          gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});e.boundingSphere=s.boundingSphere.clone();const x=new re(e,m);x.name="Whale occluder",n.userData.shadowLayer=10,x.layers.set(n.userData.shadowLayer),n.add(x)}const h=Math.PI/180,{sin:f,cos:p,atan2:o}=Math;function d(m,x){const g=Math.max(0,m-16);let u,r,P,v,b;if(g===0)n.position.set(Be(m,1),Be(m,2),Be(m,3)),u=Be(m,4)*h,r=Be(m,5)*h,P=Be(m,6)*h,v=Be(m,7),b=Be(m,8);else{const j=g*.185,W=G.smoothstep(g,0,3),y=22.7*p(j),A=14.5*f(j),w=G.smoothstep(g,7.12,16.82),k=G.lerp(-7+(1.19+1.52*f(.31*g))*W,-14.78+.42*f(.27*g),w);n.position.set(22.7*f(j),k,-10.5-14.5*p(j)),r=-Math.PI-o(A,y);const S=G.smoothstep(g,2.9,4.9)*(1-G.smoothstep(g,5.27,6.47));u=G.lerp(p(.31*g)*.127*W,.03*p(.27*g),w)-.044*S-.328*w*(1-w)*4,P=-.14-.24*p(j*2)*W+.19*S,v=.024+W*(Math.min(.068,22.7*14.5/(y*y+A*A)**1.5)-.024),b=.74+.19*f(.38*g)-.11*W}n.rotation.set(P,r,-u,"YZX");const M=s.boundingSphere;n.visible=!x||x.distanceToSquared(n.position)<(164+M.radius+M.center.length())**2;const z=Math.max(0,m-9),T=m*1.83-.72*(z-1.92*(1-Math.exp(-z*.52)));i.set(m,b,v,T),Wa(m,a)}return{whale:n,update:d,swimming:i,wings:a}}function Ta(s,c){const e=bt.clone(Mt.fog);e.time={value:0},e.patina={value:c};const i=`
    #include <common>
    #include <fog_pars_vertex>
    varying vec3 W;
    uniform float time;
    ${kt}
    void main() {
      W=(modelMatrix*vec4(position,1.)).xyz;
      W.y=seaHeight(W.xz,time)+.005;
      vec4 mvPosition=viewMatrix*vec4(W,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }
  `,a=`
    #include <common>
    #include <fog_pars_fragment>
    varying vec3 W;
    uniform sampler2D patina;
    uniform float time;
    float wake(vec2 center,float start,vec2 stretch,float radius,float speed){
      float age=max(0.,time-start);
      vec2 p=(W.xz-center)/stretch;
      float d=length(p);
      float rim=radius+speed*age;
      float band=1.-smoothstep(.18,1.16,abs(d-rim));
      float slick=1.-smoothstep(rim*.44,rim,d);
      float pulse=textureLod(patina,.063*p+vec2(.03,-.018)*age,1.4).g;
      return smoothstep(0.,.33,age)*(1.-smoothstep(.86,3.4,age))*(.6*slick+band*pulse);
    }
    // Foam follows the same advancing broadside contact as the spray.
    // A leading comb travels outwards while the streaks in its lee fold back.
    vec2 whitewater(vec2 w,float age){
      vec2 p=w-vec2(-6.8,-10.);
      float t=max(0.,age-(7.10+.42*clamp((p.x+7.)/17.8,0.,1.)));
      if(t<=0.)return vec2(0.);
      float k=max(.0,age-7.04-.26*smoothstep(-1.,8.5,-p.x));
      float head=clamp(p.x,-7.35,5.2);
      vec2 q=p-vec2(head,.069*head);
      float surge=1.6+4.92*k;
      float ageBack=max(0.,t-.9);
      float pull=1.19*(1.-exp(-1.16*ageBack));
      float wing=1.-smoothstep(-4.,3.,p.y);
      float outflow=(1.-exp(-1.15*t))*(4.32+2.34*wing)+.38*t;
      float front=length(q)+.19*sin(p.x*1.08+p.y*.42)-surge;
      if(length(q)>outflow+5.&&abs(front)>2.)return vec2(0.);

      // Follow a fluid parcel as it spreads. Keep the central shear finite
      // so neither end of the splash winds up pinched into a radial star.
      vec2 local=p+vec2(.48*t,.09*t);
      vec2 flow=local*inversesqrt(vec2(108.,24.)+local*local);
      vec2 drift=local-flow*(outflow-pull)*vec2(.43,.37);
      mat2 rot=mat2(.63,.78,-.78,.63);
      vec4 eddy=textureLod(patina,.036*rot*drift+vec2(.011,-.016)*t,1.1)-.5;
      vec2 swirl=vec2(eddy.g,-eddy.r);
      vec2 parcel=drift+swirl*(1.06+.76*smoothstep(.47,2.27,t));
      vec4 a=textureLod(patina,.087*parcel+.033*eddy.ba+.009*t,1.2)-.5;
      vec4 b=textureLod(patina,.139*rot*(parcel+.39*a.gr)-.014*t,1.1)-.5;
      vec4 fine=textureLod(patina,.29*(rot*local+.49*a.gr)+.022*flow*t,1.4)-.5;

      // The stronger wing runs past the shoulder. A compact tail wash and
      // two fingers of spray leave water showing between them after recoil.
      vec2 bank=local+swirl*2.72+1.38*a.rg+.65*b.gb;
      float stem=clamp(bank.x+1.1,-6.,6.9);
      float span=bank.y-.129*stem;
      float dist=length(vec2(bank.x+1.1-stem,span));
      float tip=1.-smoothstep(.8,9.,abs(stem+1.1+span*.26));
      float reach=1.67+outflow*(.42+.67*tip)+.81*eddy.b+.47*b.r;
      float froth=1.-smoothstep(-1.08,1.24,dist-reach);
      float crest=(1.-smoothstep(.17,1.24,abs(front+.32+eddy.b+.46*a.g)))*(1.-smoothstep(.63,2.19,k));
      float pit=length((bank+vec2(1.38+.36*span,-.06))/vec2(4.07,2.35))+.16*b.r;
      float opening=(1.-smoothstep(.63,1.07,pit))*smoothstep(.19,.57,t)*(1.-smoothstep(2.08,4.14,t));
      float returnEdge=1.-smoothstep(.02,.38,abs(pit-1.14-pull*.23));
      float ageFade=smoothstep(.49,2.52,t);

      // Narrow foam seams sit on the stretched boundary of each eddy.
      // The air in the water underneath lingers when the white caps break.
      float seams=1.-smoothstep(.012,.11,abs(.54*a.g+.35*b.g+.21*b.b+.2*fine.b));
      float chips=.28*fine.g+.31*fine.b+.27*fine.a+.31*b.a;
      float density=.18*eddy.r+.18*a.r+.27*a.b+.23*b.r+.31*b.b+chips;
      density+=.16*seams+.13*returnEdge+.13*tip-.032*ageBack-.022;
      float lace=smoothstep(-.175,.278,density);
      float body=froth*(1.-.986*opening);
      // Counter-wave hitting the back of the shoulder throws a last low fan.
      vec2 back=(w+vec2(7.44,16.97)+swirl*1.84+.86*a.gr)/vec2(3.8,1.54);
      float splash=(1.-smoothstep(.25,1.34,length(back)))*smoothstep(8.48,9.08,age);
      float field=max(max(body,.66*crest),splash);
      float bubbles=field*(mix(.26,.17,ageFade)+.77*lace+.11*splash);
      float foam=bubbles*smoothstep(0.,.16,t)*(1.-smoothstep(2.91,6.03,t));
      float white=.27+.64*lace+.39*chips+.13*b.g+.095*seams+.13*splash;
      return vec2(foam,clamp(white,0.,1.));
    }
    void main(){
      if(abs(W.z+10.)>17.23)discard;
      vec2 drift=vec2(-.021,.011)*time;
      vec4 a=texture2D(patina,W.xz*.081+drift);
      vec4 b=texture2D(patina,(W.xz+.48*a.rg)*.146-drift);
      float noise=dot(a,vec4(.44,.19,.19,.18))*.63+dot(b,vec4(.15,.25,.35,.25))*.37;
      float foam=wake(vec2(-2.,-10.),4.38,vec2(1.45,1.),2.1,1.43)
               +wake(vec2(2.,-10.),5.24,vec2(1.28,1.),1.98,1.26)
               +1.3*wake(vec2(5.34,-10.),5.61,vec2(1.41,1.),2.35,1.13)
               +wake(vec2(8.94,-10.),6.91,vec2(.85,1.23),1.6,1.27);
      vec2 wakeP=W.xz-vec2(10.6-time*2.1,-10.);
      float bow=1.-smoothstep(.21,.94,abs(abs(wakeP.y)-1.47-wakeP.x*.063));
      foam+=bow*smoothstep(-2.,2.,wakeP.x)*(1.-smoothstep(5.,16.,wakeP.x))*(1.-smoothstep(2.66,5.,time))*1.02;
      vec4 scraps=textureLod(patina,.18*W.xz+drift+.078*a.gr,1.3);
      float fleck=dot(scraps-.5,vec4(.21,.39,.33,.22));
      float mask=smoothstep(.32,.94,noise+.17*foam+fleck*1.3);
      float white=smoothstep(.33,.76,noise+.82*fleck);
      float strength=clamp(foam,0.,1.);
      float alpha=clamp(mask*strength*1.36,.0,.92);
      vec3 col=mix(vec3(.065,.31,.4),vec3(.87,1.03,1.08),white);
      vec2 hit=whitewater(W.xz,time);
      vec3 froth=mix(vec3(.027,.186,.218),vec3(.87,1.,1.09),hit.y);
      vec3 normal=normalize(cross(dFdx(W),dFdy(W)));
      froth*=.79+.27*max(0.,dot(normal,vec3(-.57,.74,-.36)))+.24*fleck;
      col=mix(col,froth,smoothstep(.0,.21,hit.x));
      alpha=max(alpha,clamp(hit.x*.98,0.,.96));
      alpha*=1.-smoothstep(14.82,17.23,abs(W.z+10.));
      if(alpha<.015)discard;
      gl_FragColor=vec4(col,alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }
  `,n=new te({uniforms:e,vertexShader:i,fragmentShader:a,transparent:!0,depthWrite:!1,fog:!0}),l=new re(new _e,n);l.renderOrder=5,s.add(l);let t=!1;return(h,f,p)=>{if(!t&&s.parent){const o=s.parent.getObjectByName("Sea surface");if(o){const{position:d}=o.geometry.attributes,m=o.userData.surfaceIndex,x=u=>Math.abs(d.getX(u)+2)<33&&Math.abs(d.getZ(u)+17)<36,g=[];for(let u=0;u<m.count;u+=3){const r=m.getX(u),P=m.getX(u+1),v=m.getX(u+2);(x(r)||x(P)||x(v))&&g.push(r,P,v)}l.geometry.setAttribute("position",d.clone()),l.geometry.setIndex(g),delete o.userData.surfaceIndex,t=!0}}l.position.z=p+(p<0?34:0),e.time.value=h,l.visible=t&&h<13.95&&f>.01}}const Ca=`
#include <common>
#include <fog_pars_vertex>
uniform float age;
uniform sampler2D patina;
varying vec3 W;
varying vec3 surface;
varying vec2 flow;
varying float nearBore;
${kt}
void main() {
  float x=position.x;
  float s=position.y;
  float band=position.z;
  float front=step(.5,band);
  float roller=step(1.5,band);
  float side=1.-front*2.;
  float impact=clamp((x+13.8)/17.8,0.,1.);
  vec4 a=texture2D(patina,vec2(.046*x+.073,band*.328+.083));
  vec4 b=texture2D(patina,vec2(.119*x+.463,band*.461+.316));
  float start=7.1+.42*impact+.061*(a.r-.5)+.023*front+.07*roller;
  float t=max(0.,age-start);
  float strength=smoothstep(-16.5,-11.6,x)*(1.-smoothstep(-1.35,6.1,x));
  float pressure=.67*a.r+.56*a.g+.30*a.b+.29*b.g+.18*a.a;
  float jet=smoothstep(.24,.77,.41*a.r+.22*a.g+.21*b.r+.16*a.b);
  float shoulder=.61+.39*sin(3.14159*pow(impact,.79));
  float launch=(6.35+3.94*jet+.56*(pressure-.83)-.32*side)*shoulder;
  float arc=max(0.,t*(launch-6.04*t));
  float rebound=smoothstep(.71,1.36,t)*(1.-smoothstep(1.48,2.81,t));
  float surge=smoothstep(0.,.29,t)*(1.-smoothstep(.52,2.78,t));
  float power=mix(arc,(.11+b.r*.65+a.g*.42)*surge+.135*rebound,roller);
  float high=max(.0,cos(1.5707963*s));
  float lateral=sin(1.5707963*s);
  float slip=t*(1.-.122*t);
  float roll=smoothstep(.03,.47,t);
  float yaw=(a.r-.51)*.85+(a.b-.5)*.42;
  // The lip sees a greater horizontal impulse than the foot. When it
  // breaks, that forward motion continues as a wider, much lower wave.
  float spread=1.09+(.24+.71*b.r)*surge+.43*roller;
  float fan=.55+1.31*jet+.77*b.r;
  float travel=1.1+slip*(2.79+.96*front+1.01*roller+fan);
  float curl=roll*high*high*(1.33-roller*.89+1.2*yaw);
  float overturn=.34*sin(2.8*s+roll*2.7+2.7*a.r)*high;
  float d=(travel+yaw+spread*lateral+curl+overturn)*(.58+.42*strength);
  float shear=(6.05*impact-3.92+3.8*impact*impact);
  float px=x+slip*(shear*(.42+.55*high)+yaw)+.43*yaw*high
          +smoothstep(.5,2.9,arc)*high*(1.5*(impact-.5)+.56*(a.r-.5));
  float pz=-10.+side*d;
  float h=high*(power+.39*surge+.29*rebound)*strength;
  // A delayed, shorter burst lifts the returning water into the wake.
  // Keep this on the far wing. The broken leading edge keeps moving.
  float kick=clamp((t-1.02+.19*(a.g-.5))*1.16,0.,1.);
  float pocket=x+6.6-.46*jet;
  float second=(1.-front)*exp(-.118*pocket*pocket)*4.*kick*(1.-kick);
  h+=high*second*(1.73+.93*jet);
  h+=roller*strength*surge*high*(.15+.37*jet);
  vec4 eddy=texture2D(patina,vec2(x*.092+.031*s,band*.27+s*.27+t*.087));
  float gust=strength*surge*high;
  h+=gust*(.51*(eddy.r-.5)+.67*(eddy.g-.5)+.42*(eddy.b-.5)+.27*(eddy.a-.5));
  // Dispersing froth still moves outwards after its height has collapsed.
  // Different sections of the bore settle at slightly different times.
  h*=1.-.69*roller*smoothstep(1.16,2.16,t+.34*(b.g-.5));
  pz+=side*gust*((eddy.g-.5)*.79+.47*(eddy.b-.5));
  float level=seaHeight(vec2(px,pz),age);
  // As the leading edge runs up the long wave, measure foam depth from
  // that moving surface. This softens the seam even on a coarse sea mesh.
  float py=h+level*(1.-.38*high)-.08;
  W=vec3(px,py,pz);
  float live=smoothstep(0.,.092,t)*(1.-smoothstep(1.,2.87,t));
  // Once the lip breaks up, the separate wake carries its foam away.
  live*=1.-front*smoothstep(1.09,1.94,t+.19*(eddy.g-.5));
  surface=vec3(high,live*smoothstep(.015,.42,strength),max(.0,py-level));
  nearBore=roller;
  // Advect the bubbles in metres of moving water. A texture painted on
  // cross-section UVs stretches into stripes where the front overturns.
  flow=vec2(px-.48*slip*shear,py-.49*arc-.46*t)+vec2(.071,.143)*pz;
  vec4 mvPosition=viewMatrix*vec4(W,1.);
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}`,Fa=`
#include <common>
#include <fog_pars_fragment>
uniform sampler2D patina;
varying vec3 W;
varying vec3 surface;
varying vec2 flow;
varying float nearBore;
void main(){
  vec3 n=normalize(cross(dFdx(W),dFdy(W)));
  vec2 pool=flow*.135;
  vec4 swell=texture2D(patina,pool,-1.);
  vec4 foam=texture2D(patina,pool*2.68+.106*swell.rg,-1.62);
  vec4 speck=texture2D(patina,pool*5.53+.083*foam.rg,-1.94);
  vec4 ripple=textureLod(patina,flow*.115+W.xz*.11+.059*(swell.gr-.5),1.64);
  float churn=dot(swell,vec4(.16,.112,.077,.061))+dot(foam,vec4(.12,.09,.12,.04))+.22*speck.r;
  float cap=surface.x;
  float thick=smoothstep(.06,1.4,surface.z);
  float edge=smoothstep(.23,1.,cap)*(.82+.21*thick-.16*nearBore);
  float froth=smoothstep(.176,.764,churn+cap*.065+.04*thick);
  float scatter=dot(ripple-.5,vec4(.24,.23,.16,.14));
  float alpha=surface.y*smoothstep(.075,.62,surface.z+scatter);
  float torn=1.38*churn-.19+.17*(speck.g-.5)+.09*(foam.a-.5);
  alpha*=smoothstep(.08,.49,torn-.454*edge+.025*(1.-thick));
  alpha*=1.-smoothstep(.93,1.,cap)*.81;
  // At grazing angles the silhouette used to read as a cutout crossing
  // a trough. Break the thin edge apart while keeping the core opaque.
  float facing=abs(dot(n,normalize(cameraPosition-W)));
  alpha*=.24+.76*smoothstep(.01,.48,facing);
  alpha*=mix(1.,.74*smoothstep(.055,.48,cap+scatter),nearBore);
  if(alpha<.018)discard;
  vec3 sun=normalize(vec3(-.51,.8,-.2));
  float light=.15+.85*max(0.,dot(n,sun));
  float bubbly=.86+.66*(speck.r-.5)+.46*(foam.g-.5)+.15*foam.a;
  vec3 lip=mix(vec3(.079,.193,.27),vec3(1.21,1.39,1.52),.18*cap+.35*light+.16*thick+.28*churn);
  vec3 root=mix(vec3(.005,.059,.106),vec3(.058,.32,.41),light);
  vec3 color=mix(root,lip*bubbly,froth);
  color*=1.+scatter;
  color*=.74+.26*light+.11*thick-.04*nearBore;
  gl_FragColor=vec4(color,alpha*.98);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Jt(s,c,e){const i=[],a=[],n=s?132:234;for(let t=c;t<e;t++){const h=(t===2?11:14)*(s?1:2);for(let f=0;f<=h;f++)for(let p=0;p<=n;p++){const o=i.length/3;i.push(-16.5+22.6*p/n,2*f/h-1,t),f&&p&&a.push(o-n-2,o-1,o,o-n-2,o,o-n-1)}}const l=new _e;return l.setAttribute("position",new pe(i,3)),l.setIndex(a),l}function Ba(s,c,e){const i=bt.clone(Mt.fog);i.patina={value:c},i.age={value:0};const a=new te({uniforms:i,vertexShader:Ca,fragmentShader:Fa,side:be,fog:!0,depthWrite:!1,transparent:!0,forceSinglePass:!0});function n(h,f,p){const o=new re(h,a);return o.name=p,o.layers.enable(8),o.frustumCulled=!1,o.renderOrder=f,s.add(o),o}const l=n(Jt(e,0,2),6,"Flank spray"),t=n(Jt(e,2,3),8,"Impact bore");return(h,f)=>{i.age.value=h,l.visible=t.visible=f>0&&h>7.01&&h<10.55}}function xt(s,c,e,i,a,n=.375){var u;const l=(u=s.index)==null?void 0:u.array,t=l?3:1,h=l?l.length:c.count,f=Math.ceil((i-e)/n),p=new Uint32Array(f+1),o=new Uint8Array(h/t),d=new Uint8Array(h/t);for(let r=0,P=0;r<h;r+=t,P++){let v=1/0,b=-1/0;for(let T=r;T<r+t;T++){const j=l?l[T]:T,W=c.getX(j);v=Math.min(v,W),b=Math.max(b,W+a(c,j))}const M=Math.max(0,Math.floor((v-e-.002)/n)),z=Math.min(f,Math.ceil((b-e+.002)/n));o[P]=M,d[P]=z;for(let T=M;T<z;T++)p[T+1]+=t}for(let r=1;r<=f;r++)p[r]+=p[r-1];const m=c.count<65535?Uint16Array:Uint32Array,x=new m(p[f]),g=p.slice();for(let r=0,P=0;r<h;r+=t,P++)for(let v=o[P];v<d[P];v++)for(let b=r;b<r+t;b++)x[g[v]++]=l?l[b]:b;return s.setIndex(new lt(x,1)),r=>{const P=Math.min(f-1,Math.max(0,Math.floor((r-e)/n)));s.setDrawRange(p[P],p[P+1]-p[P])}}const qa=`
#include <common>
#include <fog_pars_vertex>
attribute vec4 impulse;
attribute vec4 life;
uniform float age;
uniform float pixel;
varying float power;
varying float shape;
varying float rnd;
varying vec2 axis;
varying float phase;
varying float exposure;
void main() {
  float dt=max(0.,age-life.x);
  float f=min(1.,dt/life.y);
  vec3 p=position;
  shape=life.w;
  rnd=impulse.w;
  phase=f;
  vec3 velocity=impulse.xyz;
  if(shape>1.5&&shape<2.5){
    // A compact breath expands into a wind-bent plume. The humid air slows
    // first, while the larger drops continue to follow ballistic arcs.
    float drag=1.96+.76*rnd;
    vec3 wind=vec3(-3.79+.63*rnd,-.59,.46);
    float speed=exp(-drag*dt);
    p+=wind*dt+(impulse.xyz-wind)*(1.-speed)/drag;
    velocity=wind+(impulse.xyz-wind)*speed;
    p.xz+=f*vec2(.56*sin(2.31*p.y+dt),.64*cos(2.13*p.y-dt));
    p.y+=f*.54*sin(2.5*p.x+dt*1.85);
  } else if(shape<1.5){
    p+=impulse.xyz*dt*(1.-.2*f);
    p.y-=4.91*dt*dt;
    velocity.y-=9.82*dt;
  } else {
    // Coherent launch, then size-dependent drag. The fine mist loses most of
    // its momentum early and is carried downwind as the heavier jets fall.
    bool mist=shape>4.5&&shape<5.5;
    float drag=mist?2.45:mix(.24,.62,rnd);
    vec3 terminal=vec3(mist?-1.67:-.78,mist?-.74:-9.81/drag,mist?.26:0.);
    float dragFactor=exp(-drag*dt);
    p+=terminal*dt+(impulse.xyz-terminal)*((1.-dragFactor)/drag);
    velocity=terminal+(impulse.xyz-terminal)*dragFactor;
    if(mist){
      float spin=.69*p.x+.57*p.z+dt*1.68;
      p.y+=f*.75*sin(spin);
      p.xz+=f*vec2(.62*cos(spin),.95*sin(.87*spin));
    }
  }
  vec4 mvPosition=viewMatrix*vec4(p,1.);
  exposure=smoothstep(.08,3.86,p.y);
  gl_Position=projectionMatrix*mvPosition;
  power=smoothstep(0.,shape>2.5?.051:shape>1.5?.012:.057,dt)
    *(1.-smoothstep(shape>2.5?.53:.37,1.,f))*smoothstep(-.15,.23,p.y);
  power*=1.-smoothstep(10.04,10.4,age);
  float l=length(mvPosition.xyz);
  vec3 screenVelocity=shape>3.5&&shape<4.5?mix(impulse.xyz,velocity,.42):velocity;
  vec3 velo=(viewMatrix*vec4(screenVelocity,0.)).xyz;
  axis=normalize(velo.xy+vec2(.00001));
  float size=life.z;
  if(shape>.5 && shape<2.5)size*=shape<1.5?.44+.95*f:.26+1.46*f;
  if(shape>3.5)size*=shape<4.5?.58+.55*f:shape>5.5?.49+.6*f:.56+1.1*f;
  gl_PointSize=clamp(size*pixel/l,1.,168.);
  if(power<.01)gl_Position=vec4(2.,2.,2.,1.);
  #include <fog_vertex>
}
`,Da=`
#include <common>
#include <fog_pars_fragment>
uniform sampler2D patina;
uniform float hitGain;
varying float power;
varying float shape;
varying float rnd;
varying vec2 axis;
varying float phase;
varying float exposure;
void main() {
  vec2 uv=(gl_PointCoord-.5)*vec2(2.,-2.);
  float r=length(uv);
  vec2 along=vec2(dot(uv,axis),dot(uv,vec2(axis.y,-axis.x)));
  if(shape<.5)r=length(along*vec2(1.,1.32+rnd));
  if(shape>2.5 && shape<3.5)r=length(along*vec2(1.,1.58+1.7*rnd));
  if(shape>3.5 && shape<4.5)r=length(along*vec2(1.,1.82+1.18*rnd));
  if(shape>5.5)r=length(along*vec2(1.27,1.25+.6*rnd));
  if(shape>6.5)r=length(along*vec2(1.,1.32+1.24*rnd));
  if(r>1.)discard;
  float a=(1.-smoothstep(.14,.97,r))*power;
  vec3 col=mix(vec3(.34,.64,.87),vec3(1.98,2.08,2.16),rnd);
  if(shape>3.5){
    bool mist=shape>4.5&&shape<5.5;
    vec2 p=(mist?uv*.186:along*vec2(.263,.49))+vec2(rnd*3.2,rnd*8.16);
    vec4 n=texture2D(patina,p+phase*.046);
    vec4 m=texture2D(patina,p*2.61+n.rg*.086-vec2(.19,-.092)*phase);
    float density=dot(n,vec4(.37,.28,.20,.15))*.63+dot(m,vec4(.3,.26,.21,.23))*.37;
    float haze=smoothstep(mist?.17:.37,.69,density+.14-.26*r);
    float light=clamp(.19+.19*exposure+.29*uv.y+.79*(density-.34)+.19*rnd,.0,1.);
    col=mix(vec3(.21,.345,.409),vec3(.95,1.05,1.12),light);
    a*=haze*(mist?.101:.47)*hitGain;
    if(shape>6.5){
      float flecks=smoothstep(.31,.63,m.r*.57+n.b*.43-.14*r);
      a*=(1.05+1.19*flecks)*(1.-.64*smoothstep(.35,.9,phase));
      col*=vec3(1.48,1.41,1.32)*(.61+.73*flecks);
    }
    if(mist)a*=1.-.59*smoothstep(.38,.86,phase);
  } else if(shape>2.5){
    col=mix(vec3(.39,.57,.68),vec3(1.13,1.19,1.24),rnd);
    a*=.72;
  } else if(shape>.5){
    vec2 v=gl_PointCoord*.24+vec2(rnd,rnd*14.)+phase*vec2(.086,.14);
    vec4 n=texture2D(patina,v);
    float cloud=dot(n,vec4(.31,.26,.23,.2));
    if(shape>1.5){
      vec4 w=texture2D(patina,v*2.06+n.rg*.129-.096*phase);
      cloud=.68*cloud+.32*dot(w,vec4(.36,.27,.23,.14));
    }
    float billow=smoothstep(.29,.79,cloud);
    a*=billow*(shape>1.5?.21*hitGain:.23);
    col=mix(vec3(.15,.31,.39),vec3(.97,1.11,1.18),billow);
  }
  gl_FragColor=vec4(col,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;function _a(s,c,e,i){const a=[],n=[],l=[];function t(v,b,M,z,T,j,W,y,A,w){a.push(b,M,z),n.push(T,j,W,e()),l.push(v,y,A,w)}for(let v=0;v<(i?480:980);v++){const b=e(),M=v%3!==0,z=e()*6.283,T=.35+(M?2.43:1.54)*e(),j=e();t(1.02+b*1.04,7.39-b*2.06,.52,-10+Math.sin(z)*.14,Math.cos(z)*T-1.97,(M?12.44:9.48)*(.69+.43*j)*(1-.49*b*b),Math.sin(z)*T,(M?1.64:1.03)+.62*e(),M?1.22+1.38*e():.03+.053*e(),M?2:0)}function h(v,b,M,z,T,j){for(let W=0;W<(i?j*.46:j);W++){const y=(e()-.5)*2,A=e()*6.283,w=.3+.7*e(),k=W%4===0?1:0,S=(.45+.55*e())*T,N=.75+.23*Math.cos(y*16.8+A);t(v+y*.26+e()*.47,b+y*z+Math.cos(A)*.81,.11,M+Math.sin(A)*.94,Math.cos(A)*5.06*S-1.13,10.01*S*N*(.46+.54*w),Math.sin(A)*5.87*S,1.4+.6*e(),k?.51+e()*.89:.024+e()**2*.09,k)}}h(4.43,-.48,-10,2.16,1.09,1410),h(4.82,2.77,-10,1.93,1.16,1670),h(5.43,5.46,-10,2.51,.765,1650);const f=i?101:174;for(let v=0;v<f;v++){const b=(v+.18+.64*e())/f,M=4.38+1.32*b**1.51,z=v%3?-1:1,T=G.smoothstep(M,4.39,4.97),j=G.smoothstep(M,5.59,6.29),W=e()*2-1,y=-2.78+4.87*T+1.04*j+W*(1.22+T),A=-10-.94*j+z*(1.02+.84*T)*Math.sqrt(1-.79*W*W),w=.24+.98*G.smoothstep(M,4.29,4.8),k=G.smoothstep(b,.52,1),S=(7.66+3.88*e())*(1-.31*k)*(.94+.12*W),N=G.smoothstep(W,-.25,.63)*(1-G.smoothstep(M,4.57,5.02)),C=W*(1.68+2.86*e())+1.54-.73*k+N*4.6,F=z*(1.23+2.66*e()),_=.51+.54*e();for(let B=0;B<21;B++){const L=B>11,R=L?.82+.41*e():.38+.6*(B+e())/12,q=L?2.14:.82;t(M+.09*e(),y+.29*(e()-.5),w,A+.41*(e()-.5),C*(.62+.45*R)+q*(e()-.5),(S+.88*N)*R,F*(.73+.35*R)+q*(e()-.5),1.08+.63*e(),_*(L?.067+.19*e()**2:(1.88-.87*R)*(.73+.36*e())),L?3:7)}}for(let v=0;v<(i?355:610);v++){const b=e(),M=e()*2-1,z=v%4?-1:1,T=4.63+b*1.44,j=G.smoothstep(T,4.39,4.97),W=-2.78+4.87*j+1.21*b+M*(1.32+j),y=.93+.48*e()-.62*b;t(T,W,y,-10+z*(1.04+.9*j),M*(1.63+2.5*e()),2.23+3.19*e(),z*(1.92+e()*2.43),.74+.69*e(),.89+1.32*e(),6)}const p=i?74:124;for(let v=0;v<p;v++){const b=(v+e())/p,M=-13.8+17.8*b,z=v%2?1:-1,T=7.1+.42*b,j=(.54+.46*Math.sin(Math.PI*Math.pow(b,.76)))*(1-.51*b**4),y=-10+z*(1.08+.71*j),A=z*(4.35+2.68*e())*(z<0?1.18:.94),w=3.24*(2*b-1)-.71+2.78*(e()-.5)+4.8*b*b,k=(10.22+4.28*e())*j;for(let N=i?1:0;N<3;N++){const C=N===2;t(T+(C?1.26:.11)+.32*e(),M+(C?.73*w:0),.16,y+(C?A*(.38+.86*e()):0),w*.81,k*(C?.29:.52+.46*e()),A*.91,(C?1.52:2.26)+.51*e(),1.64+2.3*e(),5)}const S=i?5:7;for(let N=0;N<S;N++){const C=k*(.41+.57*N/S+.14*e());t(T+.15*e(),M+.36*(e()-.5),.09,y,w+.93*(e()-.5),C,A+1.41*(e()-.5),1.68+.42*e(),1.14+1.67*e(),4)}for(let N=0;N<(i?16:27);N++){const C=e();t(T+.17*e(),M+.41*(e()-.5),.1,y+.21*(e()-.5),w+(e()-.5)*(1.72+1.92*C),k*(.84+.34*e()),A+(e()-.5)*(1.4+1.86*C),1.9+.52*e(),.061+.189*C*C,3)}for(let N=0;N<4;N++)t(T+1.08+.44*e(),M+.73*w+.61*e(),.19,y+.83*A,w*.28,1.87+3.11*e(),A*.74,.68+.37*e(),.73+1.13*e(),6)}for(let v=0;v<(i?540:1170);v++){const b=.01+3.16*e(),M=e(),z=v%3?1:-1,T=.33+.71*e();t(b,7.81-2.14*b+8.8*M,.06,-10+z*(1.13+.47*M),1.3*T-1.1,T*(1.15+2.3*(1-M)),z*T*1.53,.53+e()*.26,v%5?.026+e()*.046:.38+e()*.36,v%5?0:1)}for(let v=0;v<(i?35:58);v++){const b=2*e()-1,M=-6.91+b*3.2,z=-16.68+1.1*(e()-.5),T=8.19+.15*e()+.09*b,j=(6.02+2.32*e())*(1-.51*b*b),W=b*1.79-1.55+.81*e();for(let y=0;y<12;y++){const A=y>5;t(T+.17*e(),M+.58*(e()-.5),.21,z+.67*(e()-.5),W+(e()-.5)*1.71,j*(A?.85+.36*e():.47+.55*e()),-.73+3.06*e(),1.22+.52*e(),A?.063+.121*e():.85+1.09*e(),A?3:6)}}h(6.78,9.84,-10,1.25,.46,500),h(7.41,8.54,-10,1.74,.61,720);const o=new _e;o.setAttribute("position",new pe(a,3)),o.setAttribute("impulse",new pe(n,4)),o.setAttribute("life",new pe(l,4));const d=i&&xt(o,o.attributes.life,0,10.4,(v,b)=>v.getY(b)),m=bt.clone(Mt.fog);m.patina={value:c},m.hitGain={value:i?1:.74},m.age={value:0},m.pixel={value:800};const x=new te({vertexShader:qa,fragmentShader:Da,uniforms:m,fog:!0,depthWrite:!1,transparent:!0}),g=new _t(o,x);g.layers.enable(8),g.renderOrder=7,g.frustumCulled=!1,g.onBeforeRender=(v,b,M)=>{const z=v.getCurrentViewport(u);m.pixel.value=Math.max(1,z.w)*.5*M.projectionMatrix.elements[5]};const u=new Ve;s.add(g);const r=Ta(s,c),P=Ba(s,c,i);return{update(v,b){m.age.value=v,g.visible=v<10.4&&b.position.y>-.26,d&&g.visible&&d(v),r(v,b.position.y,b.position.z),P(v,b.position.y)}}}const La=`
#include <common>
#include <fog_pars_vertex>
uniform float now, pulse;
#ifdef SHOAL_LOW
uniform float halfHeight;
#endif
uniform vec3 eye, echo, whaleA, whaleB;
uniform vec3 whaleTurn, whaleTail;
uniform vec4 mapFrame;
uniform vec3 gliderA, gliderB, gliderC;
uniform float presence;
uniform sampler2D terrain;
uniform bool hasTerrain;
varying vec3 local;
varying vec3 scales;
varying vec3 norm;
varying vec3 toEye;
varying float shimmer;
varying float distanceFade;
varying vec2 lighting;
#ifdef SHOAL_LOW
varying vec3 footprint;
#endif

vec3 flee(vec3 p,vec3 c,float reach,float push) {
  vec3 d=p-c;
  float r=length(d);
  // A unit vector through the centre of an obstacle changes sign in
  // centimetres. Soften the field over a body length instead.
  return d*inversesqrt(1.21+dot(d,d))*push*(1.-smoothstep(.1,reach,r));
}
vec3 spinePoint(vec3 p,vec3 axis){
  float u=clamp(dot(p-whaleA,axis)/max(.001,dot(axis,axis)),0.,1.);
  float x=mix(-9.5,13.,u);
  // Same parabolic turn and increasing stroke towards the flukes as the
  // visible rig. A straight capsule misses the outside of a tight turn.
  float tail=max(0.,(x+4.)/17.);
  return whaleA+u*axis+x*x*whaleTurn+tail*tail*whaleTail;
}
void main(){
  vec3 bary = instanceMatrix[0].xyz;
  float speed=instanceMatrix[1].x;
  float offset=instanceMatrix[1].y;
  float mass=instanceMatrix[1].z;
  float seed=instanceMatrix[2].x;
  float lag=instanceMatrix[2].y;
  float span=abs(instanceMatrix[2].z);
  float passSide=sign(instanceMatrix[2].z);
  vec3 center=instanceMatrix[3].xyz;
  vec2 axisXZ=vec2(instanceMatrix[0].w,instanceMatrix[1].w);
  // A negative aspect marks the smaller reef-bound schools.
  bool reef=instanceMatrix[2].w<0.;
  float squeeze=abs(instanceMatrix[2].w);
  float rise=instanceMatrix[3].w;
  float travel=speed*(now-16.);
  float wave=now*1.36-sign(speed)*bary.x*2.76+.19*bary.y;
  float a=offset+travel+bary.x+.035*sin(lag+now*.82)+.09*sin(wave*.49);
  float curl=2.*a-.6*travel+lag*.068;
  float r=span+bary.z+.12*sin(now*.77+seed)+.51*sin(curl)+.28*cos(wave);
  float bend=rise*(sin(a+.53)+.38*sin(curl))+.14*sin(lag+now*.91)+.33*sin(wave);
  float slope=rise*(cos(a+.53)+.53*cos(curl));
  float spread=1.+.19*cos(curl+.13*lag)+.11*cos(wave);
  vec3 along=vec3(axisXZ.x,0.,axisXZ.y),across=vec3(-axisXZ.y,0.,axisXZ.x);
  vec3 p=center+along*(sin(a)*r)+across*(cos(a)*r*squeeze);
  p.y+=bary.y*spread+bend+.095*sin(now*1.3+seed);
  vec3 forward=along*cos(a)-across*(sin(a)*squeeze);
  vec3 radial=along*sin(a)+across*cos(a)*squeeze;
  // Skip the avoidance and surface work outside the fade envelope. Don't
  // reject by height here: the reef can lift the bottom of a shoal.
  if(distance(p.xz,cameraPosition.xz)>mass*29.+42.){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec3 dir=normalize((forward+radial*(.72*cos(curl)/(r+.2)))*sign(speed)+
    vec3(0.,sign(speed)*slope/(r+.2)+.13*cos(wave)+.039*sin(now*1.39+seed),0.)-.17*radial*sin(wave));
  // The little reef fish make a short feeding dash then settle back over
  // their home ledge. Each individual follows a different feeding clock.
  float feed=0.;
  if(reef && hasTerrain){
    float turn=now*(1.23+.071*seed)+lag+seed*3.1;
    float prey=max(0.,cos(turn));
    feed=prey*prey*prey;
    float chase=-sin(turn)*prey*prey;
    p+=.49*feed*dir;
    vec2 sampleAt=(mapFrame.xy+vec2(p.x,-p.z))*mapFrame.zw;
    float ledge=-127.5*texture2D(terrain,sampleAt).r;
    p.y=max(p.y-.9,ledge+2.4+.35*bend+.52*bary.y)+.56*feed;
    dir=normalize(dir+vec3(0.,.86*chase,0.));
  }
  vec3 axis=whaleB-whaleA;
  vec3 avoid=vec3(0.);
  if(presence>.5)avoid=flee(p,spinePoint(p,axis),7.6,4.82);
  avoid+=flee(p,gliderA,5.8,3.2)+flee(p,gliderB,5.3,2.9)+flee(p,gliderC,5.,2.65);
  // The sonar front reaches nearby fish first. A short startle precedes regrouping.
  float sideStep=sin(lag+.34*seed);
  vec3 scatter=vec3(0.);
  float age=10.,startle=0.;
  // The farthest reaction is over by 43/23 + .17 + 2.46 seconds.
  if(pulse<4.52){
    age=pulse-length(echo-p)/23.-seed*.009-lag*.018;
    startle=smoothstep(-.04,.32,age)*(1.-smoothstep(.37,2.46,age));
    startle*=1.-smoothstep(10.,43.,distance(echo,p));
    scatter=flee(p,echo,60.,2.18);
    scatter+=radial*sideStep*.89;
    scatter.y+=reef?-1.:.71*cos(lag);
    avoid+=scatter*startle;
  }
  // Yield above or below the hull before steering around it. A purely
  // radial repulsion makes a head-on fish jump from one side to the other.
  // The side is a property of the fish, never of the current camera angle.
  vec3 approach=p+avoid-eye;
  float bow=1.-smoothstep(1.34,11.,length(approach.xz));
  float need=1.34+.085*seed-passSide*approach.y;
  avoid.y+=bow*passSide*.5*(need+sqrt(need*need+1.));
  avoid+=flee(p+avoid,eye,6.2,2.57);
  float effort=min(1.,length(avoid)*.31+startle+.59*feed);
  // Neighbours bank together. The turn precedes the initial displacement,
  // then the outside fish peel back as the pulse recedes.
  float shift=startle*(.42-smoothstep(.35,1.34,age));
  vec3 steer=avoid*.36+scatter*shift;
  dir=normalize(dir+steer-dir*min(0.,dot(dir,steer)));
  p+=avoid;
  float ambient=1.;
  if(hasTerrain){
    vec2 coord=(mapFrame.xy+vec2(p.x,-p.z))*mapFrame.zw;
    float bottom=texture2D(terrain,coord).r*(-127.5);
    float floorY=bottom+1.32;
    // Keep volume in crowded shallows instead of flattening the formation
    // against rock tops. The extra clearance is also individual.
    float lift=floorY+max(-.1,.14*seed+.34*bary.y)-p.y;
    p.y+=.5*(lift+sqrt(lift*lift+1.));
    ambient=.72+.28*smoothstep(1.,4.,p.y-bottom);
    mass*=smoothstep(1.75,3.5,-bottom);
    if(lift>-.8){
      vec2 delta=vec2(dir.x,-dir.z)*mapFrame.zw;
      float gradient=(texture2D(terrain,coord-delta).r-texture2D(terrain,coord+delta).r)*63.75;
      dir=normalize(vec3(dir.x,mix(dir.y,clamp(gradient,-.58,.58),smoothstep(-.8,.35,lift)),dir.z));
    }
  }
  p.y=min(-1.65,p.y);
  // A reef or the surface can undo the vertical component of avoidance.
  // Remove the residual overlap instead of drawing a fish through a flank.
  if(presence>.5)mass*=smoothstep(2.26,3.14,distance(spinePoint(p,axis),p));
  mass*=smoothstep(.35,1.12,distance(eye,p));
  vec3 side=normalize(cross(dir,vec3(0.,1.,0.)));
  vec3 up=cross(side,dir);
  float bank=.37*sin(wave)+.19*sin(now*.87+curl+.39*lag)+.072*cos(now*1.92+seed)+shift*sideStep*1.7;
  mat3 basis=mat3(-dir,up*cos(bank)+side*sin(bank),up*sin(bank)-side*cos(bank));
  vec3 q=position;
  float beat=now*(7.9+seed*.5)+seed*8.+effort*1.81;
  float flick=smoothstep(-.26,.54,position.x);
  q.z+=sin(beat-q.x*4.26)*flick*(.081+.05*effort);
  float d=distance(p,cameraPosition);
  #ifdef SHOAL_LOW
  // Measure the elliptical body across the projected swim direction.
  // One pixel spans this fraction of its length. The extra support is
  // bounded in both pixels and object space, and follows the banking fish.
  float aperture=d/(max(mass,.03)*projectionMatrix[1].y*halfHeight);
  vec2 ray=vec2(dot(basis[1],cameraPosition-p),dot(basis[2],cameraPosition-p));
  vec2 transverse=vec2(ray.y,-ray.x)/max(.001,length(ray));
  vec2 section=position.yz;
  float h=length(section*vec2(1.,2.174));
  float radius=h*length(transverse*vec2(1.,.46));
  float s=dot(section,transverse);
  float inv=1./max(.001,aperture);
  if(uv.y<7.5){
    float pad=min(.58*aperture,.105)*s/max(.028,radius);
    q.yz+=pad*transverse;
    footprint=vec3(aperture,radius*inv,(s+pad)*inv);
  }else footprint=vec3(aperture,100.,0.);
  #endif
  vec3 wp=p+basis*q*mass;
  norm=normalize(basis*(normal.xyz+vec3(-.22*cos(beat)*flick,0.,0.)));
  local=vec3(position.xy,uv.y);
  scales=color.rgb*(.69+.057*seed);
  toEye=cameraPosition-wp;
  // Distant sub-pixel fish caused distracting jitter. Fade towards the water
  // colour, then shrink and cull the entire fish at its centre before rasterising.
  float farStart=mass*29.+12.;
  distanceFade=smoothstep(farStart,farStart+20.,d);
  wp=mix(wp,p,smoothstep(.16,1.,distanceFade));
  shimmer=.54+.39*sin(wave+.2*lag)+.07*sin(seed+now);
  lighting=vec2(ambient,smoothstep(6.,65.,-p.y));
  vec4 mvPosition=viewMatrix*vec4(wp,1.);
  gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,Ia=`
#include <common>
#include <fog_pars_fragment>
varying vec3 local;
varying vec3 scales;
varying vec3 norm;
varying vec3 toEye;
varying float shimmer;
varying float distanceFade;
varying vec2 lighting;
#ifdef SHOAL_LOW
varying vec3 footprint;
#endif
void main() {
  vec3 n=normalize(norm)*(gl_FrontFacing ? 1. : -1.);
  vec3 light=normalize(vec3(-.44,.79,-.435));
  vec3 eyeDir=normalize(toEye);
  float flash=pow(max(0.,dot(n,normalize(light+eyeDir))),15.);
  float edge=pow(1.-min(1.,abs(dot(n,eyeDir))),3.);
  float sky=smoothstep(-.75,.51,n.y);
  // The silver sides mirror a broad strip of surface light when an entire
  // school rolls, then read as dark silhouettes against the blue distance.
  float mirror=smoothstep(-.08,.72,reflect(-eyeDir,n).y);
  float side=1.-n.y*n.y;
  vec3 col=scales*(.25+.24*sky+.65*max(0.,dot(n,light)))+vec3(.003,.014,.028);
  float sheen=exp(-11.*pow(abs(n.y-.19*shimmer),2.))*shimmer;
  col+=vec3(.65,.914,.97)*(flash*.53*shimmer+.024*edge+side*mirror*(.079+.22*shimmer)+.19*sheen);
  // Resolve the operculum, flank stripe and scale reflections only during
  // close passes. Mask subpixel detail before it begins to shimmer.
  float nearFish=1.-smoothstep(.018,.052,fwidth(local.x));
  if(local.z<7.5&&nearFish>.01){
    vec2 p=local.xy;
    float gill=abs(p.x+.269+3.4*p.y*p.y);
    float silver=1.-smoothstep(.004,.024,abs(p.y-.011+.025*p.x));
    float band=smoothstep(-.42,-.26,p.x);
    float arc=1.-smoothstep(.004,.019,gill);
    float mouth=1.-smoothstep(.003,.013,abs(p.y+.017-.13*(p.x+.43)));
    float detail=1.-smoothstep(.008,.016,fwidth(p.x));
    float fleck=.5+.5*cos(p.x*206.+1.24*cos(p.y*158.));
    float scutes=.5+.5*sin(p.x*66.+.47*sin(p.x*181.)+5.*p.y);
    col*=1.-nearFish*(.37*arc+.54*mouth*(1.-smoothstep(-.45,-.386,p.x)));
    col+=nearFish*band*(silver*(.065+.069*scutes)+fleck*.057*shimmer*detail)*vec3(.67,.94,1.);
    col*=1.-.12*nearFish*band*smoothstep(.01,.09,p.y)*scutes;
    vec2 eye=p-vec2(-.381,.023);
    float iris=length(eye);
    float aa=clamp(fwidth(iris)*.61,.002,.018);
    vec3 lens=mix(vec3(.002,.005,.009),vec3(.42,.34,.146),smoothstep(.012-aa,.019+aa,iris));
    lens+=vec3(.97,1.,1.)*(1.-smoothstep(.001,.008+aa,length(eye+vec2(.006,-.007))))*detail;
    col=mix(col,lens,nearFish*(1.-smoothstep(.023-aa,.024+aa,iris)));
  }
  #ifdef SHOAL_LOW
  float aperture=footprint.x;
  float unresolved=smoothstep(.013,.142,aperture);
  float edgeMask=clamp(.5+footprint.y-abs(footprint.z),0.,min(1.,2.*footprint.y));
  // Feather only the projected lip of the body. Retain the water depth
  // at the actual fish, including in front of bright shoals or a cliff.
  float cover=local.z<7.5?edgeMask:mix(.78,.26,unresolved);
  float scatter=clamp(.47-.87*eyeDir.y,0.,1.);
  vec3 water=mix(vec3(.006,.065,.156),vec3(.016,.38,.54),scatter*scatter);
  // Sand bounces sunlight back through the downward-looking foreshortened edges.
  water+=vec3(.115,.21,.168)*smoothstep(.16,.75,eyeDir.y)*(1.-lighting.y);
  float sharp=cover*(1.-.24*unresolved);
  // Average a silver glint when it falls on a fraction of one pixel.
  col-=vec3(.65,.914,.97)*flash*shimmer*.355*unresolved;
  #endif
  col*=lighting.x*mix(vec3(1.),vec3(.085,.29,.48),lighting.y);
  col=mix(col,mix(vec3(.013,.118,.19),vec3(.002,.028,.062),lighting.y),distanceFade*.92);
  #ifdef SHOAL_LOW
  col=mix(water*mix(vec3(1.),vec3(.093,.33,.51),lighting.y),col,sharp);
  #endif
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;function Na(s,c){var f;const{uv:e,position:i,normal:a,color:n}=s.attributes,l=s.index.array,t=[],h=Uint16Array.from({length:e.count},(p,o)=>o);if(c){const p=Array.from({length:8},()=>[]);for(let o=0;o<e.count;o++){if(Math.abs(e.getY(o)-7)>.1)continue;const d=Math.round(e.getX(o)*7);(f=p[d])==null||f.push(o)}if(p.every(o=>o.length===8)){for(const o of[0,7]){const d=p[o],m=d[0],x=new H;for(const g of d)h[g]=m,x.x+=n.getX(g)/8,x.y+=n.getY(g)/8,x.z+=n.getZ(g)/8;i.setXYZ(m,i.getX(m),0,0),a.setXYZ(m,o===0?-1:1,0,0),n.setXYZ(m,x.x,x.y,x.z)}for(const o of[3,5])for(const d of p[o]){let m=-1/0;for(const x of p[o+1]){const g=i.getY(d)*i.getY(x)+i.getZ(d)*i.getZ(x)/.2116;g>m&&(h[d]=x,m=g)}}}}for(let p=0;p<l.length;p+=3){const o=h[l[p]],d=h[l[p+1]],m=h[l[p+2]];o===d||o===m||d===m||Math.abs(e.getY(o)-8)<.5||t.push(o,d,m)}s.setIndex(t)}function Qt(s,c,e,i){return(s-e.x)**2+(c-e.z)**2<i*i}function Ra(s){const c=s.instanceMatrix.setUsage(ve),e=c.array.slice(),i=new Int32Array(s.count).fill(-1),{sin:a,cos:n,abs:l}=Math;return(t,h,f,p,o,d)=>{let m=0,x=i.length,g=0;const u=e[4]*(t-16);for(let r=0;r<e.length;r+=16){const P=e[r+5]+u+e[r],v=l(e[r+10])+e[r+2],b=l(e[r+11]),M=v*a(P),z=b*v*n(P),T=e[r+6],j=e[r+12]+e[r+3]*M-e[r+7]*z,W=e[r+14]+e[r+7]*M+e[r+3]*z;let y=1.48+.126*l(v)+l(u)*1e-5+(f<4.52?3.53:0);if(p.visible&&Qt(j,W,p.position,34+y)&&(y+=4.82),o)for(let S=0;S<o.length;S++)Qt(j,W,o[S].position,5.81+y)&&(y+=3.21);const A=j-h.x,w=W-h.z,k=A*A+w*w;if(!(k>(y+32.1+29*T)**2)){if(d&&k>(y+11.1)**2){const S=e[r+13]-1.3*l(e[r+1])-1.38*e[r+15]-1.6,N=y+T;let C=!1;for(let F=0;F<6;F++){const _=d[F],B=_.normal,L=B.y>=0?-1.65:S;if(B.x*j+B.y*L+B.z*W+_.constant<-N){C=!0;break}}if(C)continue}if(i[m]!==r){i[m]=r,g||(x=m),g=m+1;for(let S=0;S<16;S++)c.array[m*16+S]=e[r+S]}m++}}g&&Je(c,x,g),s.count=m,s.visible=m>0}}function Ea(s,c,e,i){for(const m of["Sardine","Amberjack","Anthias"])Na(c[m],i==="low");const a=new Ye,n=new ne,l=bt.clone(Mt.fog);Object.assign(l,{terrain:{value:null},mapFrame:{value:new Ve},hasTerrain:{value:!1},gliderA:{value:new H(0,200,0)},gliderB:{value:new H(0,200,0)},gliderC:{value:new H(0,200,0)},now:{value:0},pulse:{value:1e3},eye:{value:new H},echo:{value:new H},whaleA:{value:new H},whaleB:{value:new H},presence:{value:0},whaleTurn:{value:new H},whaleTail:{value:new H}});const t=new te({uniforms:l,vertexShader:La,fragmentShader:Ia,defines:i==="low"?{SHOAL_LOW:1}:{},vertexColors:!0,side:be,fog:!0});i==="low"&&(l.halfHeight={value:195},t.onBeforeRender=m=>{const x=m.getRenderTarget();l.halfHeight.value=Math.max(1,((x==null?void 0:x.height)??m.domElement.height)*.5)});const h=[],f=new ne,p=i==="low"?.38:i==="mid"?.67:1;function o(m,x,g,u,r,P,v,b,M,z,T,j,W,y){const A=Math.max(7,Math.round(x*p)),w=new Xe(c[m],t,A);w.name=m+" · shoal";const k=P*1.34+y+Math.abs(W)*1.4+(T<0?12:6);w.boundingSphere=new tt(new H(g,u,r),k);const S=Math.min(.38*P,y*1.2),N=ue(Oe(r));let C,F,_,B;for(let L=0;L<x;L++){if(L%6===0){const D=e()+e()-1,O=e()*6.2832,Y=Math.sqrt(e()*(1-.61*D*D));C=D*z,F=y*Y*Math.sin(O),_=S*Y*Math.cos(O),B=e()*6.2832}const R=C+(.73*(L%3-1)+e()+e()-1)*M*1.57/P,q=F+((L%6<3?-.33:.33)+e()-.5)*M*1.46,I=_+(e()-.5)*M*2.35,E=u+q>N?P:-P;f.set(R,b,e()*6.28,g,q,v,B,u,I,(.76+.41*e())*M,E,r,Math.cos(j),Math.sin(j),T,W),L<A&&w.setMatrixAt(L,f)}s.add(w),w.boundingSphere.radius=k+9,h.push({mesh:w,radius:k+9,size:M,compact:i==="low"&&Ra(w)})}o("Sardine",266,12,-5.7,-16,6.2,-.62,.222,.51,2.03,.84,.65,1.49,1.63),o("Amberjack",27,-10,-9.6,-14,9.5,1.32,-.163,.91,1.53,.71,-.41,1.27,1.22),o("Anthias",43,-16,-14.4,-27,4.2,.36,.166,.32,2.27,.75,1.14,.62,.69),o("Sardine",534,3,-13.95,-44,6.4,1.38,-.195,.54,2.13,.81,-.63,1.77,1.85),o("Amberjack",45,18,-12.7,-38,13.1,.71,.124,.85,1.41,.72,1.87,1.92,1.62),o("Anthias",46,16,-17.8,-48,3.1,-2.31,-.259,.365,2.42,-.67,.56,1.21,.92),o("Amberjack",56,-17,-18.2,-64,11,.1,-.165,.89,1.89,.68,.39,3.55,2.19),o("Sardine",414,21,-16.3,-73,9.5,3.89,.162,.54,2.43,.84,.11,1.36,1.81),o("Anthias",73,33,-18,-81,5.2,.42,-.261,.336,2.27,.88,-.04,1.51,1.08),o("Amberjack",31,13,-20.8,-98,13.6,1.45,-.142,.95,1.77,.69,1.21,2.41,2.16),o("Sardine",620,17,-26.9,-104,8.3,-3.89,.191,.58,1.52,.83,.18,2.21,2.43),o("Amberjack",67,28,-34.1,-121,14.4,-1.47,.139,.971,2.36,.62,-.36,2.93,2.17),o("Amberjack",69,-5,-52.1,-149,10.6,.41,.185,1.01,1.91,.83,.21,2.03,2.47),o("Amberjack",24,-9,-59.7,-171,17,1.03,-.126,1.12,1.64,.8,-1.55,2.31,1.44),o("Anthias",44,-5,-18.7,-33,2.7,-.91,-.24,.36,1.47,-.81,-.64,.49,.76),o("Anthias",62,4,-22.1,-64,3.2,.37,-.232,.39,1.85,-.79,.13,.59,1.1),o("Anthias",43,22,-24.5,-85,3.48,1.4,.25,.38,1.92,-.79,.23,.85,.84),o("Amberjack",54,6,-42.6,-134,10.3,-4.52,.164,.96,1.42,.64,.15,2.26,1.57),o("Amberjack",19,-11,-78.3,-181,13.4,2.5,-.15,.91,1.24,.75,.93,2.1,1.7);function d(m,x,g,{whale:u,swimming:r},P,v){l.now.value=m,g<l.pulse.value&&l.echo.value.copy(x),l.pulse.value=g??1e3,l.eye.value.copy(x),l.presence.value=+u.visible,l.whaleA.value.set(-9.5,0,0).applyQuaternion(u.quaternion).add(u.position),l.whaleB.value.set(13,0,0).applyQuaternion(u.quaternion).add(u.position);const b=(r==null?void 0:r.z)??.03,M=r?1.74*Math.sin(r.w-2.635)*r.y:0;l.whaleTurn.value.set(0,0,-.5*b).applyQuaternion(u.quaternion),l.whaleTail.value.set(0,M,0).applyQuaternion(u.quaternion),P&&(l.gliderA.value=P[0].position,l.gliderB.value=P[1].position,l.gliderC.value=P[2].position);const z=i==="low"&&(v==null?void 0:v.projectionMatrix)&&a.setFromProjectionMatrix(n.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)).planes;for(const{mesh:T,radius:j,size:W,compact:y}of h){const A=x.distanceToSquared(T.boundingSphere.center);T.visible=x.y<.92&&A<(j+34+W*1.18*29)**2,T.visible&&y&&y(m,x,g,u,P,z)}}return{update:d,setTerrain(m){l.terrain.value=m,l.mapFrame.value=m.userData.origin,l.hasTerrain.value=!0}}}const Oa=`
uniform float beat;
varying vec3 tint,N,eye;
varying vec4 pattern;
void main(){
  vec3 q=position,n=normal;
  float side=sign(q.z);
  float span=max(0.,abs(q.z)-.51);
  float phase=beat-.48*position.x+.087*side;
  vec2 arc=vec2(0.);
  float slope=.45*span*sin(phase-.85*span);
  for(int i=0;i<4;i++){
    float d=span*(float(i)+.5)*.25;
    float angle=.45*d*sin(phase-.85*d);
    arc+=span*.25*vec2(sin(angle),cos(angle));
  }
  q.y+=arc.x;
  q.z+=side*(arc.y-span);
  n.yz=mat2(cos(slope),-side*sin(slope),side*sin(slope),cos(slope))*n.yz;
  if(uv.y>1.5){
    q.z+=.25*uv.x*uv.x*sin(beat*.62-3.61*uv.x);
    q.y+=.1*uv.x*sin(beat-2.27*uv.x);
  }
  tint=color.rgb;
  pattern=vec4(position.xz,normal.y,uv.y);
  vec4 wp=modelMatrix*vec4(q,1.);
  N=normalize(mat3(modelMatrix)*n);
  eye=cameraPosition-wp.xyz;
  gl_Position=projectionMatrix*viewMatrix*wp;
}`,Xa=`
varying vec3 tint,N,eye;
varying vec4 pattern;
uniform sampler2D grain;
uniform float marking;
void main(){
  vec3 n=normalize(N),v=normalize(eye);
  vec3 light=normalize(vec3(-.44,.79,-.435));
  float rim=pow(1.-min(1.,abs(dot(n,v))),3.);
  float sheen=pow(max(0.,dot(n,normalize(light+v))),19.);
  vec3 pigment=tint;
  if(pattern.w<.5){
    float x=pattern.x,w=abs(pattern.y);
    vec3 mottles=texture2D(grain,pattern.xy*.49+vec2(marking,.417*marking)).rgb;
    float breakup=.071*(mottles.y-.46)+.176*(mottles.b-.5);
    // Narrow shoulder triangles, pale trailing tips and a dark central T.
    float island=max(-.738-x+.196*w,x-.113);
    island=max(island,max(.162-.105*x-w,w-.205+.718*x));
    float shoulder=1.-smoothstep(-.04,.07,island+breakup+.065*marking);
    float tips=smoothstep(1.844,2.721,w)*smoothstep(.37,.492,x+breakup-.12*(w-2.));
    vec3 black=vec3(.005,.012,.021)*(.65+.85*mottles.r);
    vec3 white=vec3(.44,.61,.69)*(.62+.48*mottles.y);
    pigment=mix(pigment,mix(black,white,max(shoulder,tips)),smoothstep(.08,.51,pattern.z));
    float spots=smoothstep(.712,.812,mottles.g)*smoothstep(-.04,.367,x)*(1.-smoothstep(.48,1.54,w));
    pigment*=1.-.85*spots*smoothstep(.02,.53,-pattern.z);
  }
  vec3 albedo=pigment*(.26+.94*max(0.,dot(n,light)));
  vec3 skin=albedo*vec3(.62,.94,1.)+vec3(.099,.259,.324)*(.35*rim+.46*sheen);
  float reflectY=reflect(-v,n).y;
  skin+=vec3(.025,.067,.084)*smoothstep(.13,.88,reflectY)*smoothstep(-.2,.8,n.y);
  gl_FragColor=vec4(skin,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Va(s,c,e){const{sin:i,cos:a,atan2:n,hypot:l}=Math;c.computeBoundingSphere(),c.boundingSphere.radius+=.42;const t=[[9,-15.97,-58,12.7,3.6,0,.124,1,.21],[11,-8.26,-64,12.7,4.6,-.93,.124,.82,-.16],[16,-23.16,-113,15.6,5.4,2.94,-.109,.93,.19]],h=t.map((m,x)=>{const g=new te({uniforms:{beat:{value:0},marking:{value:x*.39},grain:{value:e}},vertexColors:!0,vertexShader:Oa,fragmentShader:Xa}),u=new re(c,g);return u.name="Mobula "+(x+1),u.scale.setScalar(m[7]),s.add(u),u});let f=1e3;const p=new H,o=G.smoothstep;function d(m,x,g,u){g<f&&p.copy(x),f=g;for(let r=0;r<t.length;r++){const[P,v,b,M,z,T,j,W,y]=t[r],A=h[r],w=T+(m-28.6)*j,k=m*(1.61+.087*r)+3.51*r,S=-M*j*a(w),N=-z*j*i(w),C=n(N,-S);A.position.set(P-M*i(w),v+.25*i(w+.27)-.082*i(k),b+z*a(w));const F=u==null?void 0:u.userData.at;if(F){let E=-1/0;for(let O=-2;O<=2;O++){const Y=1.4*W*O;E=Math.max(E,F(A.position.x+Y*i(C),A.position.z+Y*a(C))+(.92+.64*Math.abs(Y)))}const D=E-A.position.y;A.position.y+=.5*(D+Math.sqrt(D*D+.64))}const _=x.distanceTo(A.position),B=1-o(_,2.1,8.3),L=g-p.distanceTo(A.position)/23,R=o(L,.11,.65)*(1-o(L,.68,2.9))*(1-o(_,8,27)),q=Math.tanh(.72*((x.x-A.position.x)*i(C)+(x.z-A.position.z)*a(C))),I=(.17*B+.11*R)*q;A.visible=x.y<.92&&_<164+W*(c.boundingSphere.radius+c.boundingSphere.center.length()),A.rotation.set(y*a(w)+.067*i(k*.69)+I,C,-n(.25*j*a(w+.27),l(S,N))+.036*a(k),"YZX"),A.material.uniforms.beat.value=k+.38*R+.24*B}return h}return d}const se=192,$e=252,nt=22;function Ya(s,c){const e=new Float32Array(se*$e);for(let t=0;t<$e;t++)for(let h=0;h<se;h++)e[t*se+h]=c.bed(h-se/2,nt-t);const i=new ne,a=new Qe;s.updateMatrixWorld(!0),s.traverse(t=>{if(!(!t.isInstancedMesh||!/^(Atoll|Ledge|Fan|Meadow|Elk|Plates|Sponges)/.test(t.name))){t.geometry.boundingBox||t.geometry.computeBoundingBox();for(let h=0;h<t.count;h++){t.getMatrixAt(h,i),a.copy(t.geometry.boundingBox).applyMatrix4(i.premultiply(t.matrixWorld));const f=Math.max(0,Math.floor(se/2+a.min.x)),p=Math.min(se-1,Math.ceil(se/2+a.max.x)),o=Math.max(0,Math.floor(nt-a.max.z)),d=Math.min($e-1,Math.ceil(nt-a.min.z));for(let m=o;m<=d;m++)for(let x=f;x<=p;x++){const g=x+m*se;e[g]=Math.max(e[g],a.max.y)}}}});for(let t=0;t<e.length;t++)t>=se&&(e[t]=Math.max(e[t],e[t-se]-.86)),t%se&&(e[t]=Math.max(e[t],e[t-1]-.86));for(let t=e.length-1;t>=0;t--)t+se<e.length&&(e[t]=Math.max(e[t],e[t+se]-.86)),(t+1)%se&&(e[t]=Math.max(e[t],e[t+1]-.86));const n=Uint8Array.from(e,t=>Math.min(255,Math.max(0,Math.floor(-t*2)))),l=new ke(n,se,$e,et);return l.magFilter=l.minFilter=Ae,l.userData.origin=new Ve(se/2+.5,nt+.5,1/se,1/$e),l.userData.at=(t,h)=>{const f=G.clamp(t+se/2,0,se-1.01),p=G.clamp(nt-h,0,$e-1.01),o=Math.floor(f),d=Math.floor(p),m=d*se+o;return-.5*G.lerp(G.lerp(n[m],n[m+1],f-o),G.lerp(n[m+se],n[m+1+se],f-o),p-d)},l.needsUpdate=!0,l}function Za(s,c,e,{sections:i,position:a,uv:n,attachment:l,start:t,h}){const f=[],p=[],o=[],d=[],{sin:m,cos:x,PI:g}=Math,u=G.smoothstep,r=new H,P=new H,v=new H,b=e?28:42,M=e?8:12,z=[...i.keys()].filter(S=>i.get(S).length>32);if(!z.length)return()=>{};let T=1/0,j=-1/0;const W=[-8.88,-6.67,-4.75,-2.51,-.16,2.39];for(const S of[1,-1])for(const N of W){const C=z.reduce((L,R)=>Math.abs(L-N)<Math.abs(R-N)?L:R),F=i.get(C).sort((L,R)=>n.getX(L)-n.getX(R)),_=S*3.74+1.63*C,B=u(C,-7.2,-.3);for(let L=0;L<=b;L++){const R=L/b,q=.5-.49*R,I=S>0?q:1-q;let E=1;for(;E<F.length-1&&n.getX(F[E])<I;)E++;const D=F[E-1],O=F[E],Y=G.clamp((I-n.getX(D))/Math.max(1e-5,n.getX(O)-n.getX(D)),0,1);v.fromBufferAttribute(a,D).lerp(P.fromBufferAttribute(a,O),Y);const Z=.16+.47*B+.09*m(_+R*9);let U=1;for(;U<108&&l(P,U,0,v).y<Z;)U++;l(r,U-1,0,v);const J=G.clamp((Z-r.y)/Math.max(1e-4,P.y-r.y),0,1),K=t+(U-1+J)*h;T=Math.min(T,K),j=Math.max(j,K+1.15);const ee=(P.x-r.x)/h,le=(P.y-r.y)/h,oe=(P.z-r.z)/h;r.lerp(P,J);const ie=.52*m(14*R+_)+.31*m(27*R-_)+.17*x(49*R+_),me=Math.max(0,m(32*R+_+ie*2))**3,ce=1-u(C,-7.1,-3.8),fe=Math.min(8.52,2.03+.64*le+.67*B)+1.26*ce+.81*ie+.5*me,Se=m(g*R),Le=-x(g*R);for(let Me=0;Me<=M;Me++){const de=Me/M,he=u(de,.73,1),Ie=m(de*1.61)-.115*he,Ze=.44*m(5*de+ie*2+_)+.65*ie,je=1.94+1.17*he+.75*(1-Ie)+Ze,Pe=f.length/3;f.push(r.x,r.y,r.z),p.push(ee*(.52+.32*Ie)+Le*je*.72+Ze*.44,(.11+.89*Ie)*fe+.62*he*(me-.42),oe*.77+S*(.82+Se*je+.46*Ze)),o.push(K,R,de,_),L&&Me&&d.push(Pe-M-2,Pe-M-1,Pe,Pe-M-2,Pe,Pe-1)}}}const y=new _e;y.setAttribute("position",new pe(f,3)),y.setAttribute("velocity",new pe(p,3)),y.setAttribute("release",new pe(o,4)),y.setIndex(d);const A=new te({uniforms:c,vertexShader:Ua,fragmentShader:Ha,transparent:!0,side:be,forceSinglePass:!0,depthWrite:!1}),w=new re(y,A);w.name="Breach • displaced water",w.frustumCulled=!1,w.layers.enable(8),w.renderOrder=5,s.add(w);const k=e&&xt(y,y.attributes.release,T,j,()=>1.15,.25);return S=>{w.visible=S>T&&S<j,k&&w.visible&&k(S)}}const Ua=`
uniform float time;
attribute vec3 velocity;
attribute vec4 release;
varying vec3 W;
varying vec4 parcel;
varying vec2 flow;
void main(){
  float t=clamp(time-release.x,0.,1.15);
  W=position+velocity*t+vec3(.26,-4.905,0.)*t*t;
  parcel=vec4(release.yzw,t);
  vec2 drift=vec2(mix(1.69,-1.85,smoothstep(4.7,5.23,release.x)),6.48-4.905*t);
  flow=vec2(W.x+.29*W.z,W.y+.13*W.z)-drift*t;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,Ha=`
uniform float time;
uniform sampler2D grain;
varying vec3 W;
varying vec4 parcel;
varying vec2 flow;
void main(){
  float u=parcel.x,r=parcel.y,t=parcel.w;
  // Keep the cells at a physical scale as the lip turns over. A grid UV
  // gets squeezed along the crest and mips to a flat, solid silhouette.
  vec2 q=flow*vec2(.13,.098)+vec2(.081,.17)*parcel.z;
  vec4 eddy=texture2D(grain,q,-.71);
  vec4 streams=texture2D(grain,q*vec2(4.13,.99)+.061*eddy.rg,-1.3);
  vec4 froth=texture2D(grain,q*vec2(5.16,4.7)+.062*streams.gb,-1.6);
  float core=.31*eddy.r+.21*eddy.g+.32*streams.r+.16*streams.g;
  float grainy=.29*streams.b+.37*froth.r+.21*froth.g+.13*froth.b;
  float edge=smoothstep(.36,.88,r);
  float air=smoothstep(.09,.94,t);
  float jet=smoothstep(.44,.83,.59*streams.g+.41*streams.b);
  float bow=1.-smoothstep(5.06,5.4,time);
  // Air first pierces the fast lip and the narrow sides. Holes open along
  // the direction of flow, leaving white rims and a few connected jets.
  float web=core+.67*(grainy-.5)-.32*edge-.41*air+.19*(jet-.5)+.079*bow;
  web-=.4*(1.-smoothstep(.04,.31,min(u,1.-u)));
  float alpha=smoothstep(.073,.398,web)*smoothstep(.0,.081,t);
  alpha*=smoothstep(.21,1.51,W.y)*(1.-smoothstep(.58,1.15,t));
  alpha*=smoothstep(.03,.19,min(u,1.-u))*(1.-smoothstep(.55,.96,r));
  alpha*=(.79+.34*jet+.19*bow)*(1.-.87*smoothstep(5.87,6.48,time));
  vec3 normal=normalize(cross(dFdx(W),dFdy(W)));
  vec3 view=normalize(cameraPosition-W);
  vec3 sun=normalize(vec3(-.51,.77,.33));
  float rim=1.-smoothstep(.02,.56,abs(dot(view,normal)));
  alpha*=1.-.79*rim;
  if(alpha<.012)discard;
  float shine=pow(max(0.,dot(normal,normalize(view+sun))),16.);
  float light=clamp(.47+.22*normal.y+.51*(streams.r-.5)+.16*rim,0.,1.);
  float holes=1.-smoothstep(.048,.21,abs(web-.21));
  float foam=smoothstep(.41,.81,.61*grainy+.39*core+.17*edge+.22*air+.09*holes+.081*jet);
  foam*=.48+.52*smoothstep(.81,2.15,W.y);
  vec3 deep=mix(vec3(.009,.091,.147),vec3(.084,.35,.446),light);
  vec3 foamColor=mix(vec3(.23,.41,.563),vec3(1.05,1.23,1.39),light)*(.51+.92*grainy);
  vec3 color=mix(deep,foamColor,foam)+vec3(.91,.97,1.)*(.093*rim+.25*shine+.054*holes);
  gl_FragColor=vec4(color,alpha*(.22+.28*foam));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ga(s,c,e,i=!1){const a=c.children[0].geometry,{position:n,normal:l,uv:t}=a.attributes,h=[],f=[],p=[],o=new Map;for(let q=0;q<n.count;q++){const I=t.getX(q),E=t.getY(q),D=n.getX(q);Math.abs(E-1)<.05&&I>.29&&n.getZ(q)<0&&l.getY(q)<.46&&p.push(q),!(E>.05||D<-9.8)&&(D<-.47&&I>.466&&I<.636&&h.push(q),D<3.6&&(o.has(D)||o.set(D,[]),o.get(D).push(q)),D>-5.7&&D<2.71&&I>.751&&f.push(q))}const d=ho(a,e),m=[],x=[],g=[],u=3.95,r=1/42;for(let q=0;q<165;q++)d.update(u+r*q),d.whale.updateMatrix(),m.push(d.whale.matrix.clone()),x.push(d.swimming.clone()),g.push(d.wings.clone());d.whale.children[0].material.dispose();let P=6803;const v=()=>(P=Math.imul(P,1664525)+1013904223>>>0)/4294967296,b={pos:[],speed:[],data:[]},M={pos:[],speed:[],data:[]},z=[],T=new H,j=new H,W=new H,y=new H;function A(q,I,E,D=T){return ja(q,D,E,x[I],g[I]).applyMatrix4(m[I])}for(let q=0;q<414;q++){const I=q<163?h:q<339?f:p,E=I===f,D=I===p,O=I[Math.floor(v()*I.length)],Y=D?t.getX(O):0;T.fromBufferAttribute(n,O);let Z=1;for(;Z<99&&A(j,Z,Y).y<.19;)Z++;if(Z===99)continue;const U=v(),J=D?Math.max(Z+1,Math.floor(54+U**1.24*55+7*Y)):Z+Math.floor(1+U**1.34*34),K=7+Math.floor(v()*11),ee=(.021+.113*v()**2)*(E?1.16:D?.49:.91),le=(E?.11:.84)+v()*.87,oe=(v()-.17)*(E?2.85:.75),ie=v(),me=b.pos.length/3;for(let ce=0;ce<=K;ce++){const fe=J+ce,Se=ce/K,Le=u+fe*r;A(j,fe,Y),A(y,fe-1,Y),A(W,fe+1,Y),y.subVectors(W,y).multiplyScalar(.5/r),y.x=(E?.17:.79)*y.x+.33*Math.sin(4.9*Se+ie*15)+(E?ie*1.37:D?.45*Y:0),y.y=(E?.84:D?.81:.48)*y.y-le*(D?.43:1)-.29*Se,y.z=D?.83*y.z-.41-oe:.74*y.z+oe;const Me=ee*(.52+v()*.46)*Math.sin(.04+3.06*Se);for(const he of[-1,1])b.pos.push(j.x+he*Me,j.y,j.z),b.speed.push(y.x-.048*he,y.y,y.z+.075*he),b.data.push(Le,he,Se,ie);const de=me+2*ce;ce>0&&z.push(de-2,de-1,de,de,de-1,de+1);for(let he=0;he<2;he++)M.pos.push(j.x+Me*(2*v()-1),j.y,j.z),M.speed.push(y.x+(v()-.5)*1.96,y.y+1.21-v()*2.14,y.z+(v()-.5)*1.58),M.data.push(Le,(.011+.034*v())*(D?.81:1),v(),v()**(D?.58:1))}}const w=72;let k=!0,S=-1/0;for(const[q,I]of[...o].sort(([E],[D])=>E-D)){if(q>=-.81)break;if(q-S<.119)continue;const E=I.filter(O=>t.getX(O)>.263&&t.getX(O)<.54);if(!E.length)continue;S=q;let D=0;for(let O=0;O<w;O++){const Y=O*2+8,Z=u+r*Y,U=m[Y];let J=1/0;for(const ee of E)j.fromBufferAttribute(n,ee).applyMatrix4(U),j.y<J&&(J=j.y,T.fromBufferAttribute(n,ee));A(j,Y,0),!D&&j.y>.02&&(D=Z),A(y,Y-1,0),A(W,Y+1,0),y.subVectors(W,y).multiplyScalar(.5/r),y.x=.93*y.x+.22*Math.sin(2.3*q+2.84*Z),y.y=Math.min(y.y*.45,y.y)-.73+.15*Math.sin(3.76*q),y.z+=.34*Math.sin(2.9*q+1.37*Z);const K=b.pos.length/3;if(b.pos.push(j.x,j.y-.007,j.z),b.speed.push(y.x,y.y,y.z),b.data.push(Z,q,Z,-1-(D?Z-D:0)),!k&&O>0&&z.push(K-1-w,K-w,K-1,K-1,K-w,K),D&&Z-D<1.66)for(let ee=0;ee<2;ee++)M.pos.push(j.x+.23*(v()-.5),j.y,j.z),M.speed.push(y.x+.99*(v()-.6),y.y+.63-1.74*v(),y.z+.92*(v()-.5)),M.data.push(Z,.009+.033*v(),v(),v())}k=!1}const N={time:{value:0},grain:{value:e},viewport:{value:new Ve(0,0,844,390)}},C=Za(s,N,i,{sections:o,position:n,uv:t,attachment:A,start:u,h:r});function F(q,I){const E=new _e;E.setAttribute("position",new pe(q.pos,3)),E.setAttribute("velocity",new pe(q.speed,3)),E.setAttribute("release",new pe(q.data,4)),I||E.setIndex(z);const D=new te({uniforms:N,defines:I?{BEADS:1}:{},transparent:!0,depthWrite:!1,side:be,vertexShader:`
        uniform float time;
        attribute vec3 velocity;
        attribute vec4 release;
        varying vec4 strip;
        varying float fade;
        #ifdef BEADS
          uniform vec4 viewport;
          varying vec3 streak;
        #endif
        void main(){
          float dt=time-release.x;
          float t=clamp(dt,0.,1.45);
          vec3 p=position+velocity*t;
          p.y-=4.905*t*t;
          p.x+=.28*t*t;
          vec4 mv=viewMatrix*vec4(p,1.);
          strip=vec4(release.yzw,dt);
          fade=smoothstep(.05,.37,p.y);
          #ifdef BEADS
            // A short virtual shutter keeps subpixel highlights from blinking.
            // Project the velocity, including acceleration and depth change.
            vec3 speed=mat3(viewMatrix)*(velocity+vec3(.56*t,-9.81*t,0.));
            float depth=max(-mv.z,.12);
            float px=.5*viewport.w*projectionMatrix[1][1]/depth;
            vec2 motion=(speed.xy+speed.z*mv.xy/depth)*vec2(1.,-1.)*(px*.011);
            float travel=length(motion);
            float bound=3.6+2.9*release.z;
            float lengthPx=travel*bound/(bound+travel*.77);
            float lens=clamp(release.y*px,.41,4.);
            float footprint=max(1.23,lens);
            gl_PointSize=footprint+lengthPx+1.45;
            streak=vec3(motion*(lengthPx/max(.001,travel)),footprint)/gl_PointSize;
            fade*=smoothstep(.04,.24,t)*(1.-smoothstep(.47,1.22,t));
            fade*=min(1.,lens/(.56*footprint+.26*lengthPx));
          #else
            if(release.w<0.){
              fade*=smoothstep(.08,.27,position.y)*(1.-smoothstep(.18,1.32,-1.-release.w));
              fade*=1.-smoothstep(.44,1.23,t);
            }else fade*=smoothstep(.0,.067,t)*(1.-smoothstep(.19,.72,t));
          #endif
          gl_Position=projectionMatrix*mv;
        }
      `,fragmentShader:`
        varying vec4 strip;
        varying float fade;
        #ifdef BEADS
          varying vec3 streak;
        #endif
        uniform sampler2D grain;
        void main(){
          if(strip.w<0.||fade<.008)discard;
          #ifdef BEADS
            vec2 d=gl_PointCoord-.5;
            vec2 tail=streak.xy;
            float along=clamp(dot(d,tail)/max(.0001,dot(tail,tail)),-.5,.5);
            d-=tail*along;
            float blur=smoothstep(.38,1.6,length(tail)/streak.z);
            float radius=streak.z*(1.+blur*.42*along);
            float kernel=dot(d,d)/(radius*radius);
            float head=mix(1.,.58+.58*smoothstep(-.44,.28,along),blur);
            float light=pow(strip.z,3.);
            float alpha=head*fade*exp(-7.6*kernel)*(.088+.27*light);
          #else
            vec2 q=vec2(strip.z+.017*strip.x,.058*strip.y+.126*strip.w);
            vec4 cell=texture2D(grain,q);
            float f=.41*cell.r+.28*cell.g+.31*cell.b;
            float light=smoothstep(.52,.89,f);
            float holes=smoothstep(.28,.69,f-.32*strip.w);
            float alpha=fade*holes*(1.-smoothstep(.07,.94,abs(strip.x)))*(.158+.186*light);
            if(strip.z<0.){
              vec2 filmUV=strip.xy*vec2(.157,.592);
              vec4 wind=texture2D(grain,filmUV*.59);
              vec4 basin=texture2D(grain,filmUV+.112*wind.rg);
              vec4 fine=texture2D(grain,filmUV*vec2(2.7,1.91)+.08*basin.gb);
              float patches=.373*basin.r+.19*basin.g+.208*fine.g+.14*fine.b+.089*fine.a;
              float erode=.22*smoothstep(.05,.83,strip.w)+.073*(-strip.z-1.);
              float mask=smoothstep(.276,.55,patches-erode);
              float edge=1.-smoothstep(.008,.087,abs(patches-erode-.426));
              light=.08+.69*smoothstep(.39,.77,.23*basin.b+.31*fine.r+.33*fine.b+.13*fine.a);
              alpha=fade*(mask*(.121+.252*light)+edge*.102)*(1.-smoothstep(.49,.91,strip.w));
              alpha*=smoothstep(-9.78,-9.24,strip.x)*(1.-smoothstep(-1.79,-.91,strip.x));
            }
          #endif
          gl_FragColor=vec4(mix(vec3(.43,.69,.82),vec3(2.32,2.52,2.78),light),alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});D.forceSinglePass=!0;const O=I?new _t(E,D):new re(E,D);return I&&(O.onBeforeRender=Y=>Y.getCurrentViewport(N.viewport.value)),O.name=I?"Shedding droplets":"Gravity runoff",O.frustumCulled=!1,O.renderOrder=I?7:6,s.add(O),O}const _=F(b,!1),B=F(M,!0),L=i&&xt(_.geometry,_.geometry.attributes.release,u,8.55,(q,I)=>q.getW(I)<0?1.23:.72),R=i&&xt(B.geometry,B.geometry.attributes.release,u,8.55,()=>1.22);return q=>{N.time.value=q,C(q),_.visible=B.visible=q>u&&q<8.55,i&&_.visible&&(L(q),R(q))}}function qt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function $a(){const c=new Uint8Array(262144),e=qt(77369);for(let a=0;a<4;a++){const n=8<<a,l=Float32Array.from({length:n*n},e),t=(f,p)=>l[f%n+n*(p%n)],h=f=>f*f*(3-2*f);for(let f=0;f<256;f++){const p=f*n/256,o=Math.floor(p),d=h(p-o);for(let m=0;m<256;m++){const x=m*n/256,g=Math.floor(x),u=h(x-g),r=(1-d)*((1-u)*t(g,o)+u*t(g+1,o))+d*((1-u)*t(g,o+1)+u*t(g+1,o+1));c[4*(f*256+m)+a]=255*r}}}const i=new ke(c,256,256);return i.wrapS=i.wrapT=wt,i.magFilter=Ae,i.minFilter=io,i.generateMipmaps=!0,i.needsUpdate=!0,i}async function Ka({scene:s,asset:c,tier:e}){const i=await new dt().loadAsync(c("deepseek/life/pelagic.glb")),a={};i.scene.traverse(b=>{b.isMesh&&(a[b.name]=b.geometry,b.material.dispose())});const n=e==="low",l=new ft;l.name="Open water";const t=$a(),h=ho(a.Musculus,t,n?a.MusculusShade:null),f=Ga(l,h.whale,t,n),p=_a(l,t,qt(1752),n),o=Ea(l,a,qt(6013),e),d=Va(l,a.Birostris,t);l.add(h.whale),s.add(l);let m;function x(b){m==null||m.dispose(),m=Ya(s,b),o.setTerrain(m)}let g=-1/0,u=1e3,r=-1/0;function P({t:b,intro:M,camera:z,position:T,ping:j=1e3}){const W=M<16?M:Math.max(16,b);b<r&&(g=-1/0,u=1e3),j<u&&j<4.52&&b-g>=4.52&&(g=b-j),u=j,r=b;const y=Math.min(1e3,b-g);h.update(W,T),f(W),p.update(W,z),o.update(b,T,y,h,d(b,T,y,m),z)}function v(){l.removeFromParent(),m==null||m.dispose();const b=new Set([...Object.values(a),t]);l.traverse(M=>{M.isInstancedMesh&&M.dispose(),M.geometry&&b.add(M.geometry),M.material&&b.add(M.material)});for(const M of b)M.dispose()}return{whale:h.whale,update:P,dispose:v,setTerrain:x}}function Ja(s){let c,e,i,a,n,l,t,h,f,p,o,d;const m=[],x=new Set;function g(z,T=1){const j=c.createGain();return j.gain.value=T,j.connect(z),m.push(j),j}function u(z){return x.add(z),z.onended=()=>{x.delete(z),z.disconnect()},z}function r(){if(c||!s.unlocked)return;c=s.context,f=g(s.bus("ambience")),h=g(s.bus("sfx")),l=c.createDelay(3),l.delayTime.value=1.32,m.push(l),t=g(l,.38),l.connect(f);const z=c.createBiquadFilter();z.frequency.value=640,m.push(z),l.connect(z),z.connect(g(l,.56));const T=c.createBuffer(1,c.sampleRate*7,c.sampleRate),j=T.getChannelData(0);let W=0;for(let w=0;w<j.length;w++)W=.67*W+.33*(Math.random()-.5),j[w]=W;d=T;const y=u(c.createBufferSource());y.buffer=T,y.loop=!0,i=c.createBiquadFilter(),i.frequency.value=1540,m.push(i),e=g(f,0),y.connect(i).connect(e),y.start(),a=g(f,0),n=u(c.createOscillator()),n.type="triangle",n.connect(a),n.start();const A=u(c.createBufferSource());A.buffer=T,A.loop=!0,A.playbackRate.value=.83,o=c.createBiquadFilter(),o.type="bandpass",o.Q.value=.8,o.frequency.value=300,m.push(o),p=g(h,0),A.connect(o).connect(p),A.start()}function P(z,T,j,W,y=0,A=.016){if(!c)return;const w=u(c.createOscillator()),k=c.createGain(),S=c.currentTime+y;w.frequency.setValueAtTime(z,S),w.frequency.exponentialRampToValueAtTime(T,S+j*.82),k.gain.setValueAtTime(1e-5,S),k.gain.linearRampToValueAtTime(W,S+A),k.gain.exponentialRampToValueAtTime(1e-5,S+j),w.connect(k),k.connect(h),k.connect(t),w.start(S),w.stop(S+j+.03)}function v(z=1){for(const[T,j,W,y]of[[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]])for(const[A,w]of[[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]])P(j*A,W*A,y,w*z,T,.68+A*.09)}function b(z,T,j,W,y,A,w,k,S,N){var q;const C=c.currentTime+z,F=C+S,_=u(c.createBufferSource()),B=c.createGain(),L=c.createBiquadFilter(),R=(q=c.createStereoPanner)==null?void 0:q.call(c);_.buffer=d,L.type="bandpass",L.Q.value=A,L.frequency.setValueAtTime(W,C),L.frequency.exponentialRampToValueAtTime(y,F),B.gain.setValueAtTime(0,C),B.gain.linearRampToValueAtTime(j,C+w),B.gain.linearRampToValueAtTime(.68*j,C+k),B.gain.exponentialRampToValueAtTime(.001,F),_.connect(L).connect(B),R?(R.pan.value=N,B.connect(R).connect(h)):B.connect(h),_.start(C,T,S)}function M(z,T,j,W=0){if(r(),!c)return;const y=c.currentTime;i.frequency.setTargetAtTime(2120-1940*T,y,.14),e.gain.setTargetAtTime((.217-.083*T)*(.78+.2*Math.sin(z*1.22)+.13*Math.cos(z*.61)),y,.23),a.gain.setTargetAtTime((.004+.026*j+.02*W)*T,y,.15),n.frequency.setTargetAtTime(48+j*34+W*22+1.2*Math.sin(z*11),y,.13),p.gain.setTargetAtTime(.62*W*W*T,y,.08),o.frequency.setTargetAtTime(260+900*W,y,.1)}return{update:M,whale:v,note(z){P(z,z*1.001,1.2,.024),P(z*2.01,z*2,1.5,.006)},ping(){P(1060,822,2.33,.049),P(533,412,1.84,.022)},exhale(){c&&(b(0,4.24,.49,1780,850,.84,.095,.38,1.68,.14),b(.08,2.17,1.05,452,212,.91,.13,.46,1.46,.12))},rise(){c&&(b(0,.18,.89,438,241,.7,.16,.47,1.88,-.28),b(.22,3.65,.47,1820,984,.69,.19,.64,2.2,.19),b(.81,1.35,.28,2450,1480,.55,.16,.68,1.72,-.26))},impact(){c&&(b(0,.12,1.77,1330,490,.66,.018,.12,.83,-.34),b(.07,1.14,3.84,258,85,.62,.094,.48,2.51,-.08),b(.17,.7,1.88,743,272,.57,.12,.53,2.05,.28),b(.34,2.2,.68,2890,1210,.72,.26,.94,2.87,-.58),b(.51,3.1,.77,2450,1130,.66,.29,.88,2.8,.64),b(1.13,4,1.12,1350,360,.56,.25,.58,2.52,.05),P(78,38,1.3,.061,.06,.09))},dip(){P(147,36,2.2,.18,0,.09)},pause(z){if(c)for(const T of[f,h])T.gain.setTargetAtTime(+!z,c.currentTime,.05)},dispose(){for(const z of x)z.stop(),z.disconnect();for(const z of m)z.disconnect()}}}const Qa={200:`刚才还看得见红色。
我回头找了两次。
原来会先消失的，也有颜色。`,1e3:`把灯关掉以后，等了一会儿。
有东西慢慢亮起来。
它大概也在等我安静。`,4e3:`今年有几次，朋友问我好不好。
我写了很长一段，又删了。
现在想想，发个「不太好」就够了。`,10909:`到底了。
想了一路，也没想出明年会怎样。
倒是有点想给那个人回个电话。`};function es(s,c){const e=document.createElement("div");e.className="hide-in-immersive",e.style.cssText="position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000",e.innerHTML=`<div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));top:8%;font:400 11px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:rgba(211,245,255,.82);transition:opacity .65s"></div>
 <div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:calc(84 * var(--vw, 1vw))">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(calc(6 * var(--vw, 1vw)),var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`,s.ui.append(e);const[i,a,n,l]=e.children,[t,h]=a.children,f=document.createElement("button");f.setAttribute("aria-label","悬停观察"),f.style.cssText="position:absolute;right:max(calc(6 * var(--vw,1vw)),var(--safe-right));top:calc(8% - 14px);min-width:56px;height:44px;padding:0;border:0;background:none;color:#e3f9ff;letter-spacing:.15em;font:400 12px var(--sans);text-shadow:0 1px 4px #02263a;pointer-events:none;opacity:0;cursor:pointer;transition:opacity .35s",f.style.touchAction="none";let p=null,o=-1/0;const d=()=>{c(),f.blur()};f.onpointerdown=T=>{T.pointerType==="touch"&&T.isPrimary&&(p={id:T.pointerId,x:T.clientX,y:T.clientY})},f.onpointercancel=()=>{p=null},f.onpointerup=T=>{if(!p||T.pointerId!==p.id)return;const j=p;p=null,o=performance.now(),Math.hypot(T.clientX-j.x,T.clientY-j.y)<14&&d()},f.onclick=T=>{T.detail>0&&performance.now()-o<650||d()},e.append(f);let m=0,x=0,g=0,u=0,r=!1,P=-1,v=0;function b(){h.style.opacity=+r,h.style.transform=r?"none":"translateY(5px)",h.style.display=r?"block":"none"}t.onclick=()=>{r=!r,g=r?17:5,b()};function M(T,j){m=8,g=0,v=T,r=!1,b(),t.textContent="已深度思考（用时 "+Math.max(1,Math.round(j))+" 秒）",h.textContent=Qa[T],n.textContent=T===10909?"奋斗者号　2020.11.10":""}function z(T,j=5){l.textContent=T,x=j}return{think:M,tell:z,reset(){m=x=g=u=0,v=0},update(T,j,W,y=!1){const A=W&&j<10909;f.disabled=!A,f.style.pointerEvents=A?"auto":"none",f.style.opacity=A?y?1:.78:0;const w=y?"继续下潜":"悬停";f.textContent!==w&&(f.textContent=w,f.setAttribute("aria-label",y?w:"悬停观察")),m-=T,x-=T,g-=T,u+=T;const k=Math.round(j);k!==P&&(P=k,u=0,i.textContent="−"+String(k).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" m"),i.style.opacity=W?u>6&&k!==10909?.36:1:0;const S=W&&(m>0||g>0);a.style.opacity=+S,t.style.pointerEvents=S?"auto":"none",n.style.opacity=+(S&&v===10909),l.style.opacity=+(W&&x>0&&!(S&&r))}}}function ts(s,c,e,i){const{canvas:a}=s,n=new Map;let l=null,t=!1,h=0,f=0,p=0;function o(u){!c()||u.button>0||u.clientX>innerWidth-s.reserved.r&&u.clientY>innerHeight-s.reserved.r||(n.set(u.pointerId,{x:u.clientX,start:u.clientX,y:u.clientY,prevY:u.clientY,time:u.timeStamp,moved:!1}),n.size===2&&(t=!0,l=null,f=0),a.hasPointerCapture(u.pointerId)===!1&&u.isTrusted&&a.setPointerCapture(u.pointerId))}function d(u){const r=n.get(u.pointerId);!r||t||(Math.hypot(u.clientX-r.start,u.clientY-r.y)>7&&(r.moved=!0),r.moved&&(h+=(u.clientX-r.x)*13/innerWidth,p+=(r.prevY-u.clientY)/innerHeight),r.x=u.clientX,r.prevY=u.clientY)}function m(){n.clear(),t=!1,f=0,l=null,h=p=0}function x(u){const r=n.get(u.pointerId);r&&(n.delete(u.pointerId),t?(n.size===1&&u.timeStamp-r.time<370&&i(),n.size||(t=!1)):!r.moved&&u.timeStamp-r.time<300&&(l&&u.timeStamp-l.timeStamp<330?(l=null,i()):l=u),f=0)}const g={pointerdown:o,pointermove:d,pointerup:x,pointercancel:m,lostpointercapture:u=>{n.has(u.pointerId)&&m()}};for(const[u,r]of Object.entries(g))a.addEventListener(u,r);return{cancel:m,dispose(){for(const[u,r]of Object.entries(g))a.removeEventListener(u,r)},read(u){l&&performance.now()-l.timeStamp>335&&(e(l.clientX,l.clientY),l=null),f=n.size===1&&!t&&![...n.values()][0].moved?f+u:0;const P=h,v=p;return h=p=0,{change:P,vertical:v,hold:Math.max(0,f-.21)}}}}const Ft=[[0,0,1],[3.75,3.65,.81],[4.96,4.49,.86],[5.85,5.38,.93],[6.4,5.75,.35],[7.5,6.04,.225],[8.8,6.34,.248],[9.4,6.63,.84],[10,7.31,1.18],[10.8,8.12,.86],[11.5,8.65,.71],[13.75,10.22,.79],[14.45,10.92,1]];function mo(s){for(let c=1;c<Ft.length;c++){const[e,i,a]=Ft[c];if(s>e)continue;const[n,l,t]=Ft[c-1],h=(s-n)/(e-n);return l+(i-l)*h*h*(3-2*h)+(e-n)*h*(1-h)*(t*(1-h)-a*h)}return s-3.53}function eo(s){let c=0,e=19.53;for(let i=0;i<24;i++){const a=(c+e)*.5;mo(a)<s?c=a:e=a}return(c+e)*.5}const Ke=[6,42,104,233,640,1350,3e3,5450,7930,9910,10909],os={sun:14,water:6,whale:23,twilight:270,sonar:980,jelly:1560,midnight:2600,tree:10909,seabed:10909,landing:10909};function rt(s){const c=De(s)*10,e=Math.min(9,Math.floor(c));return Math.round(G.lerp(Ke[e],Ke[e+1],c-e))}function as(s){const c=Ke.findIndex(e=>e>=s);return c<0?1:c===0?0:(c-1+(s-Ke[c-1])/(Ke[c]-Ke[c-1]))*.1}const qe=(...s)=>new H(...s),rs={id:"deepseek",supportsPreview:!0,async mount(s){var Nt;const{params:c}=s,e=new so,i=new gt(49,1,.08,1280),a={};for(const V of["time","age","wet","day","progress","wake","lit","ping"])a[V]={value:0};for(const V of["beacon","eye","aim","echo"])a[V]={value:qe()};a.lastEcho={value:new Ve(0,0,0,100)},s.progress(.08);const n=Promise.all([_o(s,e,a),Ka({scene:e,asset:s.asset,tier:s.quality})]),l=n.then(([V])=>V),[[t,h],f,p]=await Promise.all([n,ca(s,e,l,a),ta(s,e,l,a)]),o=await Zo(s,e,t,a);(Nt=h.setTerrain)==null||Nt.call(h,t),s.progress(.7);const d=ma(s,e,a,h.whale),m=Ma(s,e,t,a),x=Ho(e,a,s.quality==="low"),g=wo(s.audio,"sea"),u=Ja(s.audio),r=es(s,Se),P=s.settings().reducedMotion,v=qe(),b=qe(),M=qe(),z=i.position,T=new gt,j=qe();let W=0,y=s.mode==="preview",A=0,w=0,k=0,S=-1,N=!1,C=!1,F=c.has("time"),_=!0,B=0,L=0,R=0,q=0,I=!0,E=1,D=100,O={},Y=0,Z=!1,U=0,J=0,K=0,ee=0,le=0,oe=0,ie=0,me=0;const ce=ts(s,()=>!y&&!N&&k>=16,he,Me),fe=new re(t.geo("Port"),new te({vertexColors:!0,uniforms:a,side:be,vertexShader:`varying vec3 c,n;void main(){
     n=normal;c=color.rgb;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec3 c,n;uniform float day,wake,wet;
   void main(){
     float light=pow(max(0.,dot(normalize(n),normalize(vec3(-.37,.2,.84)))),7.);
     gl_FragColor=vec4(c*vec3(.23,.55,.76)*(.045+light*.52)*(.18+.72*day+.29*wake),smoothstep(0.,.27,wet));
   }`}));fe.renderOrder=80,fe.material.transparent=!0,fe.material.depthFunc=Co,fe.material.forceSinglePass=!0,i.add(fe),e.add(i);function Se(){y||N||k<16||w>=1||(Z=!Z,ce.cancel(),q=0,Z?(U=z.y,K=oe,ee=le,r.tell("已悬停 · 拖动环顾四周",3)):(oe=Math.atan2(Math.sin(oe),Math.cos(oe)),ie=me=0,r.tell("",0)),s.haptic(6))}function Le(V){V.code==="Space"&&!V.repeat&&V.target.tagName!=="BUTTON"&&k>=16&&!N&&!y&&w<1&&(V.preventDefault(),Se())}window.addEventListener("keydown",Le);function Me(){S>=0||(I=!I,s.haptic(7),u.note(I?523:392))}function de(){const V=qe().copy(t.heart).project(i);return{x:(1+V.x)*.5,y:(1-V.y)*.5}}function he(V,$){if(!(S>0)){if(S===0){const ae=de();if(Math.hypot(V-ae.x*innerWidth,$-ae.y*innerHeight)>Math.max(38,innerHeight*.144)){r.tell("轻触树根间的光",3);return}S=.001,I=!1,s.haptic(21),u.note(164.81),D=100,r.tell("",0);return}a.lastEcho.value.copy(a.echo.value).setW(D),D=0,a.echo.value.copy(z),u.ping(),s.haptic(6)}}function Ie(V){const $=Number(c.get("depth")??os[V]??(Number(V)||0));w=De(Number(c.get("p")??as($)));const ae=c.get("time");A=Number(ae??(V==="tree"?12:0)),k=y?0:V==="breach"||V==="surface"||!V&&!c.has("p")&&!c.has("depth")?Math.min(16,A):16,k===16&&A<16&&(A+=16),W=eo(k),S=w>=1?V==="tree"?Number(ae??12):0:-1,Z=!1,J=0,R=L=B=q=Y=0,le=oe=ie=me=0,I=c.get("lamp")!=="0",E=+I,D=V==="sonar"?1:100,a.lastEcho.value.w=100,C=!1,_=!0,r.reset(),ce.cancel()}function Ze(){const V=X(8.9,15.99,k),$=X(8.65,14.5,k),ae=P?0:Math.sin(.88*(A-J))*.098,ze=X(.8,1,w),xe=X(3,10,S),ye=Re(w)+L*Ee(w),We=4-350*w,ot=Math.max(ue(w),t.bed(ye,We)+3.5);z.set(ye*V+1.1*Math.sin(k*.41)*(1-V),G.lerp(3.1,ot,$)+ae*(1-ze),19-15*V-350*w),Z&&(z.y=U);const Ue=De(w+.055),Ne=X(.016,.094,w)*(1-X(.73,.855,w)),go=Math.sin(15*w+.53)*.18+Math.sin(28*w)*.13,xo=(Re(Ue)-Re(w))*.62;if(M.set(ye+xo+Ne*19*go,ue(Ue)+.55,We-19.25),M.y+=2*(1-X(0,.05,w))-Ne*(4.4+1.9*Math.cos(18*w-2))*(1-X(.48,.72,w))+1.9*Ne*X(.48,.7,w),w<.09&&(M.x*=X(0,.09,w)),M.lerp(v.copy(t.origin).add(b.set(0,14.54+xe*1.95,0)),X(.7,.983,w)),k<16){const He=1-X(8,14,k),Te=X(2.51,5.68,k),Ge=X(6.15,8.64,k),ht=5.4-5.5*Te-7.6*Ge,at=X(4.41,5.8,k)*(1-X(6.1,7.51,k)),Ce=X(7.24,8.16,k)*(1-X(8.24,10.14,k)),St=qe(ht,.7+2.88*Te-2.82*Ge+.84*at+1.98*Ce,-10).lerp(qe(-9.5,-6,-23),1-He);M.lerp(St,1-X(12,16,k))}if(i.lookAt(M),i.rotation.reorder("YXZ"),i.rotation.y+=oe,i.rotation.x=G.clamp(i.rotation.x+le,-1.49,1.48),i.fov=(k<16?21+11.6*X(2.75,5.41,k)+19.4*X(8,16,k):52)+5*X(.018,.146,w)+6*ze+Math.max(0,1.5-i.aspect)*19,k<12&&z.y>-.6){const He=X(2.55,5.94,k),Te=X(6.16,8.56,k),Ge=X(4.36,5.78,k)*(1-X(6.43,7.65,k)),ht=X(6.69,7.53,k)*(1-X(8.38,10.23,k)),at=X(6.16,7.63,k)*(1-X(8.33,10.5,k)),Ce=z.y>=.6?i:T,St=P?0:.115*Math.sin(2.11*A)+.06*Math.sin(3.42*A),yo=G.lerp(1.89+St-.53*He+.24*Te,z.y,X(9.78,10.77,k)),mt=X(5.68,6.59,k)*(1-X(6.82,7.82,k)),Pt=X(4.09,4.93,k)*(1-X(5.05,5.77,k));Ce.position.set(1.56-6.92*He-4.54*Te-2.13*at,Math.max(.53,yo),-35-3.8*Te-3.65*at+1.2*Math.sin(.49*A)-6.79*mt-6.81*Pt),j.set(6.2-7.82*He-5.6*Te-1.11*at-2.83*X(2.78,4.52,k)*(1-X(4.58,5.95,k)),.08+4.87*Ge+3.54*ht-1.72*X(9.3,11.3,k),-10),j.x+=-.17*mt+2.37*Pt-.19*Ge;const Rt=X(5.34,5.97,k)*(1-X(6.02,6.59,k));j.x-=.53*Rt,j.y+=.41*Rt+1.13*mt+2.31*Pt-.14*Ge-1.12*X(6.75,7.22,k)*(1-X(7.31,7.92,k)),Ce.lookAt(j),Ce.aspect=i.aspect,Ce.fov=25.6+4.93*He-1.83*ht+1.65*Te+13*X(9.38,12.4,k)+Math.max(0,1.95-i.aspect)*19+Math.max(0,2.14-i.aspect)*7*mt,Ce.updateProjectionMatrix(),Ce.updateMatrixWorld()}const At=.33*Math.tan(i.fov*Math.PI/360);fe.position.z=-.33,fe.scale.set(i.aspect*At,At,At),i.updateProjectionMatrix(),i.updateMatrixWorld(),a.eye.value.copy(z),i.getWorldDirection(a.aim.value)}function je(V=!1){Ze();const $=X(.6,-.6,z.y),ae=1-.837*X(.065,.405,w)-.156*X(.285,.475,w),ze=.14*X(.35,1.8,S)+.86*X(2.35,8.4,S);for(const[We,ot]of Object.entries({time:y?k:A,wet:$,day:ae,progress:w,lit:E*$*(1-.8*X(.81,.965,w)),ping:D,wake:ze,age:S<0?-5:S}))a[We].value=ot;fe.visible=$>0;const xe=z.y,ye=$>0&&$<1;if(ye&&(z.y=po(xe),i.updateMatrixWorld()),t.update(i),o.update(i,w,A),z.y<.92)f.update(i,w,A);else for(const We of f.meshes)We.visible=!1;p.update(i,w,A),m(A,w,S,i),h.update({t:A,intro:k,progress:w,camera:i,position:z,ping:D}),x(A),ye&&(z.y=xe,i.updateMatrixWorld()),O=d.draw(i,V,T),_=!1}function Pe(V){if(!y&&k<16&&(W+=V,V=mo(W)-k),A+=V,y){k=.37*(1-Math.cos(.93*A));return}const $=k;if(k=Math.min(16,k+V),$<1.05&&k>=1.05&&u.exhale(),$<4.46&&k>=4.46&&u.rise(),$<1.28&&k>=1.28&&u.whale(.59),$<7.25&&k>=7.25&&(u.impact(),s.haptic(18)),$<11.14&&k>=11.14&&u.dip(),$<16&&k>=16&&r.tell("左右拖动转向 · 长按加速 · 悬停可环顾",4),k<16)return;const{change:ae,hold:ze,vertical:xe}=ce.read(V),ye=rt(w);if(B+=V,D+=V,Z)J+=V,K-=ae*.3,ee=G.clamp(ee+xe*2.12,-1.64,2.08),me=K,ie=ee;else if(w<1){R=G.clamp(R+ae*.19,-1,1);const We=Math.max(5.4,Ee(w));L+=G.clamp((R-L)*(1-Math.exp(-V*1.55)),-V*4.2/We,V*4.2/We),me=G.clamp((L-R)*.39,-.3,.3),ie=G.clamp(ie+(xe||0)*.98,-.39,.49),ie*=Math.exp(-V*.73);const ot=(.78+.89*X(0,.9,ze))*(1-.32*X(.82,1,w));q+=(ot-q)*(1-Math.exp(-V*2.19)),w=Math.min(1,w+V*q/64),w===1&&(S=0,q=0,ce.cancel(),Y=B,ie=me=0);const Ue=rt(w);for(const Ne of[200,1e3,4e3,10909])ye<Ne&&Ue>=Ne&&r.think(Ne,B);ye<71&&Ue>=71&&r.tell("轻触发出声呐 · 双击切换探灯",4),ye<330&&Ue>=330&&u.whale(.48)}else S>2&&(me=G.clamp(me-.13*ae,-.97,.97),ie=G.clamp(ie+(xe||0)*1.4,-.38,.63)),S===0&&B-Y>.6&&(r.tell("轻触树根间的光",4),Y=B+7),S>0&&(S+=V,S>=2&&S-V<2&&u.whale(.37),S>=9&&!C&&!F&&!c.has("time")&&(C=!0,u.note(880),s.complete({id:"marine-snow",name:"一粒海雪",desc:"从海面落了很多年，才到达这里"})));E+=(+I-E)*(1-Math.exp(-V*4.8)),le+=(ie-le)*(1-Math.exp(-V*(Z?8:3.5))),oe+=(me-oe)*(1-Math.exp(-V*(Z?8:3.5)))}function uo(V){if(N||F&&!_)return;F||Pe(V),je(),r.update(V,rt(w),!y&&k>=16&&S<=0,Z);const $=X(.19,.68,w)*(1-X(1,7.4,S)),ae=.34*X(4,6.8,k)*(1-X(9,14,k));g.update(y?0:.92-ae+.13*X(.18,5,S),$,S>0),y||u.update(A,a.wet.value,q,Math.min(1,Math.abs(L-R)))}function Lt(V,$){i.aspect=V/$,d.resize(),_=!0}Lt(s.size.width,s.size.height),s.progress(.77);const vo=d.prepare(i);if(s.env.isAndroid&&!s.audio.unlocked)try{s.audio.context}catch{}await vo,s.progress(.91);for(const V of[7.49,11.08])A=k=V,je(!0);Ie(c.get("act")||""),Ze();const It=window.__debug;return window.__debug={...It,goto:Ie,seek(V,$,ae,ze){F=!0,A=$,k=V,W=eo(V),w=ae,S=ze,_=!0,je(),r.update(0,rt(w),k>=16&&S<=0)},frame(V){F=!0,A=V,_=!0,je()},resume(){F=!1},toggle:Me,tap:he,stats(){return{depth:k<16?Math.max(0,-z.y):rt(w),p:w,intro:k,opening:k,entry:X(9,16,k),pilot:1,eye:z.toArray(),aim:a.aim.value.toArray(),floor:t.bed(z.x,z.z),heart:de(),lamp:E,elapsed:B,finish:S,complete:C,station:Z,yaw:oe,pitch:le,move:L*Ee(w),pulse:D<5?D:-1,quality:s.quality,...O}},step(V){for(let $=0;$<Math.ceil(V*30);$++)Pe(V/Math.ceil(V*30));je()},survey(){let V=1/0;for(let $=0;$<=1e3;$++){const ae=$/1e3,ze=4-350*ae;for(let xe=-6;xe<=6;xe++){const ye=Re(ae)+Ee(ae)*xe/6;V=Math.min(V,ue(ae)-.1-t.bed(ye,ze))}}return{clearance:V,ledges:t.ledges.length,...t.checkRoute()}}},s.progress(1),{update:uo,resize:Lt,enter(){y=!1,Ie("")},pause(){N=!0,ce.cancel(),u.pause(!0),g.pause(!0)},resume(){N=!1,u.pause(!1),g.pause(!1)},dispose(){a.holdfast.value.dispose(),window.removeEventListener("keydown",Le),window.__debug=It,o.dispose(),f.dispose(),p.dispose(),ce.dispose(),g.dispose(),u.dispose(),h.dispose(),t.dispose(),d.dispose();const V=new Set;e.traverse($=>{$.geometry&&V.add($.geometry),$.material&&V.add($.material),$.isInstancedMesh&&V.add($)});for(const $ of V)$.dispose();s.ui.replaceChildren()}}}};export{rs as default};
