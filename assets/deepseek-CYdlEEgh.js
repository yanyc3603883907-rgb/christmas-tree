import{s as vo}from"./score-D-PluBdD.js";import{c as Z,j as Ve,i as at,p as ve,B as Ne,M as le,O as ht,l as we,ar as Ue,_ as be,y as _e,aC as Ie,K as ie,Y as mt,Z as st,a as ee,b as ge,C as jt,aD as Kt,G as nt,I as Jt,F as me,v as pt,o as it,a1 as Tt,aE as Ze,n as St,f as $,g as Lt,H as go,aF as xo,X as Qt,ay as yo,t as ft,al as bt,u as wo,a4 as bo,s as dt,am as Nt,r as eo,aG as to,z as Mo,q as zo,aH as ko,ag as Ao,k as So,V as Le,aI as ut,ax as vt,aJ as Po}from"./three--j-7zjwx.js";import{G as rt}from"./GLTFLoader-DRcrD4cr.js";import"./BufferGeometryUtils-BsAezCA2.js";function oo(r,f,e=0){const l=r.attributes.position,o=r.index.array,a=new Map,n=new Z,s=new Uint32Array(o.length/3);for(let p=0;p<o.length;p+=3){const g=o[p],x=o[p+1],y=o[p+2],m=Math.floor((l.getX(g)+l.getX(x)+l.getX(y))/(3*f)),w=Math.floor((l.getZ(g)+l.getZ(x)+l.getZ(y))/(3*f)),b=m+w*65536;let v=a.get(b);v||(v={box:new Ve,size:0,visible:!1,slot:a.size},a.set(b,v)),s[p/3]=v.slot,v.size+=3,v.box.expandByPoint(n.fromBufferAttribute(l,g)),v.box.expandByPoint(n.fromBufferAttribute(l,x)),v.box.expandByPoint(n.fromBufferAttribute(l,y))}const u=Array.from(a.values()),i=new o.constructor(o.length);let c=0;for(const p of u)p.box.expandByScalar(e+.04),p.start=p.end=c,c+=p.size;for(let p=0;p<o.length;p+=3){const g=o[p],x=o[p+1],y=o[p+2],m=u[s[p/3]];i[m.end++]=g,i[m.end++]=x,i[m.end++]=y}for(const p of u)p.faces=i.subarray(p.start,p.end);a.clear();const t=new at(new o.constructor(o.length),1).setUsage(ve);return r.setIndex(t),r.setDrawRange(0,0),function(g,x,y){let m=!1;for(const b of u){const v=g.intersectsBox(b.box)&&b.box.distanceToPoint(x)<y;b.visible!==v&&(m=!0,b.visible=v)}if(!m)return;let w=0;for(const b of u)b.visible&&(t.array.set(b.faces,w),w+=b.size);r.setDrawRange(0,w),w&&(t.clearUpdateRanges(),t.addUpdateRange(0,w),t.needsUpdate=!0)}}const je=r=>Math.min(1,Math.max(0,r));function X(r,f,e){const l=je((e-r)/(f-r));return l*l*(3-2*l)}function Be(r){return 7*Math.sin(2*Math.PI*r)+21*Math.sin(2.6*Math.PI*r)*X(.07,.34,r)*(1-X(.72,1,r))+6.9*X(.81,.916,r)*(1-X(.916,1,r))}function De(r){return(5.4+15*X(.07,.3,r))*(1-X(.78,.982,r))}function ce(r){return-6-37*r-120*X(.18,.95,r)}const qe=r=>je((4-r)/350);function fe(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Wo(r){const f=r.getAttribute("position"),e=r.index.array,l=new Map,o=(a,n)=>Math.floor(a/6)+Math.floor(n/6)*4096;for(let a=0;a<e.length;a+=3){const n=e[a],s=e[a+1],u=e[a+2],i=f.getX(n),c=f.getZ(n),t=f.getX(s),p=f.getZ(s),g=f.getX(u),x=f.getZ(u);for(let y=Math.floor(Math.min(i,t,g)/6);y<=Math.floor(Math.max(i,t,g)/6);y++)for(let m=Math.floor(Math.min(c,p,x)/6);m<=Math.floor(Math.max(c,p,x)/6);m++){const w=y+m*4096;l.has(w)||l.set(w,[]),l.get(w).push(a)}}return(a,n)=>{for(const s of l.get(o(a,n))||[]){const u=e[s],i=e[s+1],c=e[s+2],t=f.getX(u),p=f.getZ(u),g=f.getX(i)-t,x=f.getZ(i)-p,y=f.getX(c)-t,m=f.getZ(c)-p,w=g*m-y*x,b=((a-t)*m-(n-p)*y)/w,v=((n-p)*g-(a-t)*x)/w;if(b>=-1e-6&&v>=-1e-6&&b+v<=1.000001)return(1-b-v)*f.getY(u)+b*f.getY(i)+v*f.getY(c)}throw new Error("Outside survey "+a+","+n)}}const jo=`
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
}`,To=`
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
}`;function Co(){const f=new Uint8Array(65536),e=fe(904),l=Float32Array.from(f,e);for(let a=0;a<256;a++)for(let n=0;n<256;n++){let s=0;for(let u=-1;u<=1;u++)for(let i=-1;i<=1;i++)s+=l[(a+i&255)+256*(n+u&255)]*(i?1:2)*(u?1:2);f[a+n*256]=Math.round(je(.5+(s/16-.5)*1.73)*255)}const o=new we(f,256,256,Ue);return o.wrapS=o.wrapT=mt,o.magFilter=be,o.minFilter=st,o.generateMipmaps=!0,o.needsUpdate=!0,o}async function Fo(r,f,e){var _;const{scene:l}=await new rt().loadAsync(r.asset("deepseek/basin.glb")),o=W=>l.getObjectByName(W).geometry,a=Wo(o("Bank"));e.grain={value:Co()},e.meadowShadow={value:null};const n=W=>new ee({defines:W,uniforms:e,side:ge,vertexColors:!0,vertexShader:jo,fragmentShader:To}),s=o("Bank"),u=r.quality==="low"?new Ne().setIndex(s.index):s;if(u!==s)for(const[W,F]of Object.entries(s.attributes))u.setAttribute(W,F);const i=new le(u,n({BANK:1}));i.name="Basin",f.add(i);const c=r.quality==="low"?oo(i.geometry,32):null,t=n({}),p=n({ANEMONE:1}),g=new Map,x=fe(13619),y=new ht,m=r.quality==="low",w=new le(o("Arch"),t);w.name="Basalt bridge",w.position.set(83,a(83,-194)+6,-194),w.rotation.y=-.69,f.add(w);const b=[],v=new Uint8Array(512*1024);function M(W,F,I){const q=(W+128)*2,R=(F+444)*2,B=I*3.01;for(let N=Math.max(0,Math.floor(R-B));N<=Math.min(1023,R+B);N++)for(let D=Math.max(0,Math.floor(q-B));D<=Math.min(511,q+B);D++){const L=N*512+D;v[L]=Math.max(v[L],Math.round(255*je(1-((D-q)**2+(N-R)**2)/(B*B))))}}const z=new we(v,512,1024,Ue);z.magFilter=z.minFilter=be,z.needsUpdate=!0,e.shadows={value:z};function A(W,F,I,q,R,B,N,D,L=.1,O=!0){const E=L*(x()-.5),V=x()*6.28,H=L*(x()-.5);if(!O)return;W.startsWith("Ledge")&&M(F,q,R);const U=W+":"+Math.floor(q/28);g.has(U)||g.set(U,{key:W,m:[],colors:[]});const K=g.get(U);return y.position.set(F,I,q),y.rotation.set(E,V,H),y.scale.set(R,B,N),y.updateMatrix(),K.m.push(y.matrix.clone()),K.colors.push(new jt(D)),y.matrix}const j=[[-64,-13,24,.63,9],[83,-48,39,2.32,14],[-36,-91,17,-.82,4],[2,-110,32,.45,2],[93,-176,46,-.52,12],[-99,-173,45,1.36,17],[-5,-187,38,2.87,4],[-112,-256,51,.18,19],[61,-246,25,-.7,7],[-14,-300,34,.22,2.3],[117,-332,65,-1.41,18],[-70,-397,44,1.27,11],[15,-435,38,2.55,9],[-143,-46,61,1.23,19],[135,-88,59,.18,22]];for(const[W,F,I,q,R]of j)for(let B=0;B<17;B++){const N=(x()+x()-1)*I,D=(x()-.5)*I*.61,L=W+Math.cos(q)*N-Math.sin(q)*D,O=F+Math.sin(q)*N+Math.cos(q)*D,E=a(L,O),V=R*(.23+.92*x()**2),H=Math.min(-E-2,V*(.46+x()*.74));H<.21||Math.abs(O+16)<23+2*V&&Math.abs(L)<34+2*V||Math.abs(L-Be(qe(O)))<De(qe(O))+2*V+6&&E+H*1.36>ce(qe(O))-4-V||(A("Ledge"+B%4,L,E-H*.33,O,V,H,V*(.64+x()*.49),16777215,.19),b.push({x:L,y:E,z:O,r:V,h:H}))}const P=fe(582914);for(const[W,F,I,q,R,B]of[[-8,-376,6,4,.61,34],[7.6,-379,5,4,.42,30],[11.5,-365,7,3,.86,24],[-15,-368,6,5,.72,23]])for(let N=0;N<B;N++){const D=W+I*(P()+P()-1),L=F+q*(P()+P()-1),O=(.17+.98*P()**2)*R,E=O*(.3+P()*.37);A("Ledge2Far",D,a(D,L)-.17*E,L,O,E,O*(.43+.46*P()),16777215,.31,!m||N%2===0||O>.44)}const k=[];for(const{key:W,m:F,colors:I}of g.values()){const q=W.startsWith("Ledge"),R=new _e(o(W),q?t:p,F.length);R.name=W,F.forEach((L,O)=>{R.setMatrixAt(O,L),q||R.setColorAt(O,I[O])});const B=o(W),N=((_=l.getObjectByName(W+"Far"))==null?void 0:_.geometry)||B;R.geometry=m||W.endsWith("Far")?N:B,R.computeBoundingBox(),R.computeBoundingSphere();const D=F.map(L=>R.geometry.boundingSphere.clone().applyMatrix4(L));k.push({a:R,near:B,balls:D,m:F,colors:I,stone:q,max:180}),f.add(R)}const h=new Z(0,a(0,-382)-.25,-382),d=h.clone().add(new Z(0,5.2,1.8));e.beacon.value.copy(d);const S=new Ie,T=new ie;function C(){const W=new Kt,F=new Ve,I=new Set,q=new Ve,R=[];for(const{a:B,m:N}of k)for(const D of N)R.push([B.name,B.geometry,D]);w.updateMatrixWorld(),R.push(["Arch",w.geometry,w.matrixWorld]);for(const[B,N,D]of R){N.boundingBox||N.computeBoundingBox(),q.copy(N.boundingBox).applyMatrix4(D);const L=N.index.array,O=N.attributes.position;for(let E=0;E<=350;E++){const V=E/350,H=4-E;if(H>q.max.z+1.5||H<q.min.z-1.5)continue;const U=De(V)+1.5,K=Be(V),te=ce(V);if(F.min.set(K-U,te-1.5,H-1.5),F.max.set(K+U,te+1.5,H+1.5),!!F.intersectsBox(q)){for(let Q=0;Q<L.length;Q+=3)if(W.a.fromBufferAttribute(O,L[Q]).applyMatrix4(D),W.b.fromBufferAttribute(O,L[Q+1]).applyMatrix4(D),W.c.fromBufferAttribute(O,L[Q+2]).applyMatrix4(D),F.intersectsTriangle(W)){I.add(B+"@"+E);break}}}}return{objects:R.length,hits:[...I]}}return{shadow:M,bed:a,origin:h,heart:d,geo:o,ledges:b,arch:w,checkRoute:C,update(W){const F=W.position;i.visible=F.y<.92,w.visible=i.visible&&F.distanceTo(w.position)<205,S.setFromProjectionMatrix(T.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse)),i.visible&&c&&c(S,F,F.y<-.6?184:1/0);for(const{a:I,balls:q,m:R,colors:B,stone:N,max:D}of k){if(I.visible=i.visible&&I.boundingBox.distanceToPoint(F)<D,!I.visible)continue;let L=0;for(let O=0;O<q.length;O++){const E=q[O];E.distanceToPoint(F)>D||!S.intersectsSphere(E)||(I.setMatrixAt(L,R[O]),N||I.setColorAt(L,B[O]),L++)}I.visible=L>0,I.count=L,L&&(I.instanceMatrix.needsUpdate=!0,N||(I.instanceColor.needsUpdate=!0))}},dispose(){z.dispose(),e.grain.value.dispose(),l.traverse(W=>{var F,I;(F=W.geometry)==null||F.dispose(),(I=W.material)==null||I.dispose()})}}}const Bo=[[-24,18,18,8,-.43,.81],[8,13,13,5,.62,.52],[31,3,15,10,.88,.61],[-33,-9,20,7,-.7,.62],[-5,-17,16,9,.49,.49],[19,-23,18,6,-.59,.24],[-16,-34,12,7,-.35,.27],[6,-37,17,9,.32,.35],[33,-38,12,6,-.53,.46],[-9,-59,19,8,.5,.14],[20,-63,17,8,-.37,.21],[38,-68,14,7,.75,.51],[-28,-84,15,6,.18,.58],[5,-74,12,5,.12,.19]].map(([r,f,e,l,o,a])=>({x:r,z:f,a:e,b:l,c:Math.cos(o),s:Math.sin(o),broad:a}));function Do(r,f){const e=r+2.73*Math.sin(.28*f+.096*r)+.95*Math.sin(.96*r+.53*f),l=f+2.36*Math.cos(.36*r-.13*f)+.71*Math.cos(.47*r-.63*f);let o=0,a=0;for(const s of Bo){const u=e-s.x,i=l-s.z;if(Math.abs(u)>s.a+2||Math.abs(i)>s.a+2)continue;const c=1-((s.c*u+s.s*i)/s.a)**2-((s.c*i-s.s*u)/s.b)**2;c>o&&(o=c,a=s.broad)}const n=.44*Math.cos(.92*e+.73*l)+.32*Math.cos(.41*e-.67*l)+.24*Math.sin(1.43*e-.98*l);return[X(.13,.81,o+.47*n)*X(-.43,.21,n)*X(0,.36,o),a]}function qo(r,f){const e=f?1024:2048,l=e/128,o=new Uint8Array(e*e),a=new we(o,e,e,Ue);a.magFilter=be,a.minFilter=st,a.generateMipmaps=!0,a.needsUpdate=!0,r.meadowShadow={value:a};function n(s,u,i){const c=(64+s)*l-.5,t=(98+u)*l-.5,p=(i*.25+.037)*l;if(!(c<3*p||c>e-3*p||t<3*p||t>e-3*p))for(let g=Math.floor(t-p);g<=t+1.77*p;g++)for(let x=Math.floor(c-p);x<=c+2.19*p;x++){const y=(x-c)/p,m=(g-t)/p,w=Math.max(0,1-y*y-m*m),b=Math.max(0,1-((y-.76)*.78)**2-((m-.32)*.98)**2),v=x+g*e;o[v]=Math.min(232,o[v]+(1-o[v]/240)*(199*w*w+66*b*b))}}return{map:a,root:n}}function _o(r,f,e,l,o){const a=r.geo("Bank"),n=a.index.array,{position:s,color:u}=a.attributes,i=new Z,c=new Z,t=new Z,p=new Z,g=new Z(-.44,.79,-.435).normalize(),x=f.shadows.value.image,{width:y,height:m}=x,w=fe(7503);for(let b=0;b<n.length;b+=3){const v=n[b],M=n[b+1],z=n[b+2];if(i.fromBufferAttribute(s,v),i.z<-102||i.z>40||Math.abs(i.x)>61||i.y<-35)continue;c.fromBufferAttribute(s,M).sub(i),t.fromBufferAttribute(s,z).sub(i),p.crossVectors(c,t);const A=Math.floor(Math.abs(p.y)*5.51+w());p.normalize();const j=X(.85,.99,p.y);if(!j)continue;const P=.49+.51*Math.max(0,p.dot(g));for(let k=0;k<A;k++){let h=w(),d=w();h+d>1&&(h=1-h,d=1-d);const S=i.x+h*c.x+d*t.x,T=i.y+h*c.y+d*t.y,C=i.z+h*c.z+d*t.z;if(T<-30||T>-2)continue;const[_,W]=Do(S,C);if(!_)continue;const F=Math.floor((128+S)*y/256),I=Math.floor((444+C)*m/512),q=x.data[F+I*y]/255;if(q>.21)continue;const R=(1-h-d)*u.getY(v)+h*u.getY(M)+d*u.getY(z),B=(1-h-d)*u.getX(v)+h*u.getX(M)+d*u.getX(z),N=P*X(-30,-23,T)*X(.35,.82,B),D=_*j*X(.18,.74,R)*N*(1-X(.05,.21,q));if(w()>D)continue;const L=w()<W?0:1,O=(L?.56:.43)*(.61+.59*w())*(.69+.37*_),E=w()*6.283,V=w(),H=2+Math.floor(1.9*w());for(let U=0;U<H;U++){const K=U*(U%2?1:-1)*(.077+.053*w()),te=S+Math.cos(E+.23*U)*K,Q=C+Math.sin(E+.23*U)*K,ne=O*(U?.52+.41*w():1),se=w();if(e&&(U===2||U===1&&se<.62))continue;const xe=U?r.bed(te,Q):T;l(te,xe-.039,Q,ne,(V+.371*U)%1,L,N),o(te,Q,ne)}}}}const Lo=[[[1.484,.464,-2.75],[1.088,.75,-2.139],[2.054,.653,-2.123],[1.621,.965,1.916],[-2.778,1.332,-.194],[-1.51,.935,-1.776],[.132,1.244,-1.446],[2.578,.736,1.94],[2.705,.618,-2.164],[-3.157,1.103,-.463]],[[2.232,.714,-1.667],[1.484,.49,-2.75],[2.853,1.259,-.135],[1.088,.63,-2.139],[-2.852,.797,-1.949],[1.941,1.047,-1.188],[-3.4,.865,1.165],[-1.51,.825,-1.776],[.041,.974,2.122],[.132,.967,-1.446]]];function No(r,f,e){const l=fe(7921),o=new Z,a=new ie;for(const n of r.children){if(!/^Atoll\d+$/.test(n.name))continue;const s=Lo[Number(n.name.slice(5))];if(s){for(let u=0;u<n.count;u++)if(n.getMatrixAt(u,a),!(a.elements[13]<-36))for(const i of s)l()>.38||(o.fromArray(i).applyMatrix4(a),!(o.y<-30||o.y<f.bed(o.x,o.z)+.12)&&e(o.x,o.y,o.z,.25+.28*l(),l(),2,.85))}}}const Io=`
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
}`,Ro=`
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
}`;function Eo(r,f,e,l){const o=new Jt,a=[],n=[],s=l?9:2,u=l?7:3;for(let w=0;w<u;w++)for(let b=0;b<=s;b++){const v=a.length/3;a.push(-1,b/s,w,1,b/s,w),b&&n.push(v-2,v-1,v,v,v-1,v+1)}o.setAttribute("position",new me(a,3)),o.setIndex(n);const i=r.reduce((w,b)=>w+b.plants.length/4,0),c=(w,b)=>{const v=new it(new Float32Array(i*b),b);return v.setUsage(ve),o.setAttribute(w,v),v},t=c("base",4),p=c("habitat",3),g=e?46:61,x=new ee({uniforms:{time:f.time,day:f.day,limit:{value:g},pixel:{value:new pt}},transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:Io,fragmentShader:Ro,side:ge,defines:e?{LITE:1}:{}}),y=new le(o,x);y.renderOrder=2,y.name=l?"Reef algae":"Ribbon and thread grass",y.frustumCulled=!1,o.instanceCount=0;const m=new Uint8Array(r.length);return y.visible=!1,{mesh:y,update(w,b){f.pixel&&(x.uniforms.pixel=f.pixel);let v=!1;for(let z=0;z<r.length;z++){const A=r[z],P=A.bounds.distanceToPoint(w)<g&&b.intersectsBox(A.bounds);m[z]!==+P&&(v=!0,m[z]=+P)}if(!v)return;let M=0;for(let z=0;z<r.length;z++)if(m[z]){const A=r[z];t.array.set(A.plants,M*4),p.array.set(A.info,M*3),M+=A.plants.length/4}o.instanceCount=M,y.visible=M>0;for(const z of[t,p])M&&(z.clearUpdateRanges(),z.addUpdateRange(0,M*z.itemSize),z.needsUpdate=!0)}}}async function Oo(r,f,e,l){const o=new nt,a=r.quality==="low",n=[new Map,new Map],s=new Z,u=new Ie,i=new ie;function c(g,x,y,m,w,b,v){const M=n[b===2?1:0],z=Math.floor(g/6)+256*Math.floor(y/6);M.has(z)||M.set(z,{bounds:new Ve,plants:[],info:[]});const A=M.get(z);A.plants.push(g,x,y,m),A.info.push(w,b,v),A.bounds.expandByPoint(s.set(g,x,y))}const t=qo(l,a);_o(e,l,a,c,t.root),No(f,e,c);const p=n.map((g,x)=>{const y=Array.from(g.values());for(const w of y)w.bounds.expandByScalar(1.7);const m=Eo(y,l,a,x===1);return o.add(m.mesh),m});return o.name="Shallow meadows",f.add(o),{update(g,x,y){if(o.visible=g.position.y<.92&&g.position.y>-121,!!o.visible){u.setFromProjectionMatrix(i.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse));for(const m of p)m.update(g.position,u)}},dispose(){o.removeFromParent(),t.map.dispose(),o.traverse(g=>{var x,y;(x=g.geometry)==null||x.dispose(),(y=g.material)==null||y.dispose()})}}}const Xo=`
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
}`;function Yo(r,f,e){const l=e?64:102,o=fe(7903),a=[],n=[];for(let c=0;c<l;c++){const t=(c+o())/l,p=c%2?-1:1,g=-13.8+17.8*t,x=-10+p*(1.04+o()*2.12),y=.18+.82*Math.sin(Math.PI*t),m=(1.95+3.02*o())*y*(.91+.23*Math.cos(1.22*g+p));for(let w=0;w<(e?16:23);w++){const b=.026+.072*o()**2;a.push(g+1.57*(o()-.5),p,x+1.72*(o()-.5)),n.push(7.1+.42*t+.66*o(),m*(.52+.61*o()),b,o())}}const s=new Ne;s.setAttribute("position",new me(a,3)),s.setAttribute("inlet",new me(n,4));const u=new ee({uniforms:f,transparent:!0,depthWrite:!0,vertexShader:`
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
    }`}),i=new Tt(s,u);return i.frustumCulled=!1,i.renderOrder=6,r.add(i),c=>{i.visible=c>9&&c<16.45}}const Mt=new WeakMap;function ao(r,f){return Mt.has(f)||Mt.set(f,new rt().loadAsync(r.asset("deepseek/benthos.glb")).then(({scene:e})=>(e.traverse(l=>{var o;return(o=l.material)==null?void 0:o.dispose()}),e))),Mt.get(f)}const Vo=`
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
}`,Uo=`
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
}`;function so(r,f,e,l,o,a){const n=fe(a?8065:91683),s=["Gorgonian","Vase","Riftia"].map(v=>({name:v,geo:l.getObjectByName(v).geometry.clone(),items:[]})),u=new Kt,i=new Z(0,1,0),c=new Z,t=new Z,p=new ht,g=[];function x(v,M,z,A,j){const{geo:P,items:k}=s[z],h=v.attributes.position,d=v.index.array,S=v.attributes.color,T=v.userData.surveyIndices??d.length;for(let C=0;C<44;C++){const _=Math.floor(n()*T/3)*3;if(!a&&(S.getW(d[_])<.92||h.getY(d[_])>1.94)||(u.a.fromBufferAttribute(h,d[_]).applyMatrix4(M),u.b.fromBufferAttribute(h,d[_+1]).applyMatrix4(M),u.c.fromBufferAttribute(h,d[_+2]).applyMatrix4(M),u.getMidpoint(c),u.getNormal(t),t.y<.08||!z&&t.y>.96)||!a&&u.getArea()<.027||z===2&&h.getY(d[_])>.57)continue;const{x:W,y:F,z:I}=c;if(F-f.bed(W,I)<.19*A||g.some(B=>B.distanceTo(c)<.84*A))continue;p.position.copy(c).addScaledVector(t,-.093*A),p.quaternion.setFromUnitVectors(i,t.lerp(i,z===2?.59:.39).normalize()),p.rotateY(j),p.scale.setScalar(A),p.updateMatrix();const q=P.boundingBox.clone().applyMatrix4(p.matrix).expandByScalar(.07);if(q.max.y>ce(qe(q.min.z-1.8))-3.03||q.min.z<16&&q.max.z>-39&&q.min.x<38&&q.max.x>-38)continue;const R=new jt;z||R.setRGB(.93,.81+.28*n(),.74+.63*n()),z===1&&R.setRGB(.76,.91,a?2.56:1.23),k.push({m:p.matrix.clone(),tint:R,b:q.expandByScalar(.062).getBoundingSphere(new Ze)}),g.push(c.clone());return}}const y=new ee({uniforms:e,vertexShader:Vo,fragmentShader:Uo,side:ge,vertexColors:!0,transparent:!1,forceSinglePass:!0}),m=[];function w(){for(const v of s){const M=v.items.length;if(!M)continue;v.geo.setAttribute("cover",new it(new Float32Array(M).fill(1),1).setUsage(ve));const z=v.mesh=new _e(v.geo,y,M);z.name="Fan"+v.name,z.frustumCulled=!1,z.instanceMatrix.setUsage(ve),v.items.forEach(({m:A,tint:j},P)=>{z.setMatrixAt(P,A),z.setColorAt(P,j)}),z.instanceColor.setUsage(ve),r.add(z),m.push(z)}}function b(v,M){for(const{mesh:z,items:A}of s)if(z){z.count=0;for(const{b:j,m:P,tint:k}of A){const h=v.position.distanceTo(j.center),d=Math.min(2.2,j.radius),S=(o?33:43)+d*(o?8:10);h>=S||!M.intersectsSphere(j)||(z.geometry.attributes.cover.setX(z.count,X(S,S-20,h)),z.setMatrixAt(z.count,P),z.setColorAt(z.count++,k))}z.visible=z.count>0,z.visible&&(z.geometry.attributes.cover.needsUpdate=z.instanceColor.needsUpdate=z.instanceMatrix.needsUpdate=!0)}}return{settle:x,finish:w,update:b,meshes:m,dispose(){for(const v of m)r.remove(v),v.dispose();for(const{geo:v}of s)v.dispose();y.dispose()}}}const Zo=`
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
}`,Ho=`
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
}`,Go=`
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
}`,$o=`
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
}`;async function Ko(r,f,e,l){const[{scene:o},a]=await Promise.all([new rt().loadAsync(r.asset("deepseek/vents.glb")),ao(r,e)]),n=new ee({uniforms:l,vertexColors:!0,vertexShader:Zo,fragmentShader:Ho}),s=new ee({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:Go,fragmentShader:$o}),u=r.quality==="low",i=fe(77053),c=new Map,t=new nt,p=new ht,g=[],x=new Z,y=new Map;t.name="Hydrothermal field";const m=so(t,e,l,a,u,!0);f.add(t);function w(d,S,T,C,_,W,F,I=!1){const q=o.getObjectByName(d).geometry;q.boundingBox||q.computeBoundingBox();const R=e.bed(S,T),B=q.boundingBox,N=Math.abs(Math.sin(F))*C*Math.max(-B.min.x,B.max.x)+Math.abs(Math.cos(F))*W*Math.max(-B.min.z,B.max.z),D=ce(qe(T-N-1.8))-R-3.8;if(T>-348&&Math.abs(S)<55+N&&(_=Math.min(_,D/B.max.y)),_<.18)return;p.position.set(S,R,T),p.scale.set(C,_,W),p.rotation.y=F,p.updateMatrix();const L=q.attributes.position;if(!y.has(d)){const E=[],V=d==="Sulfide"?-.18:-.43;for(let H=0;H<L.count;H++)L.getY(H)<V&&E.push(H);y.set(d,E)}let O=0;for(const E of y.get(d))x.fromBufferAttribute(L,E).applyMatrix4(p.matrix),O=Math.max(O,x.y-e.bed(x.x,x.z)+.08);p.position.y-=O,p.updateMatrix(),c.has(d)||c.set(d,[]),c.get(d).push(p.matrix.clone()),I&&_-O>.42&&g.push([S,R+_-O,T,Math.min(16,_*.88+3)]),e.shadow(S,T,Math.max(C,W)*1.19)}function b(d,S,T,C,_=!0){w("Sulfide",d,S,T*.214,T,T*.19,C,_);for(let W=0;W<9;W++){const F=W*2.4+C,I=(.115+.36*i())*T,q=T*(.17+i()**2*.55);w("Spire",d+I*Math.cos(F),S+I*Math.sin(F),q*.24,q,q*.2,F,_&&W===1)}}b(-11,-204,13,.7),b(-18,-207,7.1,2.9,!1),b(-36,-233,15.2,3.9),b(-31,-240,8.8,.55,!1),b(-6,-277,11.3,1.8),b(56,-263,29,.3,!1),b(-41,-392,15.8,3.1,!1);function v(d,S,T,C,_,W,F){const I=Math.cos(T),q=Math.sin(T);for(let R=0;R<F;R++){const B=2*R/(F-1)-1,N=(2*i()-1)*W*1.78+1.55*W*Math.sin(B*4+.94),D=d+C*I*B-q*N,L=S+C*q*B+I*N,O=W*(.57+.71*i()),E=_*(1-.74*B*B)*(.34+.91*i());w(R%3?"Column":"Joint",D,L,O,E,O*.81,T+1.8*i());for(let V=0;V<3;V++){const H=(.95+i()*2.4)*W,U=(i()-.5)*2*W,K=O*(.34+i()*.88);w("Slab",D-H*q+I*U,L+H*I+q*U,K,E*(.08+.29*i()),K*.72,6.28*i())}}}v(-39,-184,-.47,22,16,2.9,13),v(39,-216,.64,29,27,4.9,15),v(-11,-247,.32,16,9.3,2.45,10),v(-69,-281,-1.01,36,32,5.2,16),v(14,-301,-.73,23,13.8,3.13,11),v(-12,-321,-.22,10,4.6,1.6,10),v(32,-410,.2,34,17,4.9,15),v(-50,-419,.94,28,27,4.2,12);for(let d=0;d<45;d++){const S=d*2.4,T=8.8+i()**2*17,C=T*Math.cos(S),_=-382+T*.68*Math.sin(S),W=_>-382&&Math.abs(C)<8,F=(.96+2.06*i())*(W?.57:1),I=F*(.37+i()*.58)*(W?.32:1);w("Slab",C,_,F,I,F*.74,S)}const M=fe(36714);for(const[d,S]of c){const T=o.getObjectByName(d).geometry;for(const C of S){const _=C.elements[12],W=C.elements[14];if(d==="Sulfide"&&W>-303&&_<0)for(let F=0;F<6;F++)m.settle(T,C,2,.81+.53*M(),M()*6.28);else if((d==="Column"||d==="Joint")&&W>-328&&Math.abs(_)<46&&M()>.7){const F=.43*Math.sin(.15*W);m.settle(T,C,0,1.28+.68*M(),F),m.settle(T,C,0,.55+.38*M(),F+.31);for(let I=0;I<2;I++)m.settle(T,C,1,.58+.72*M(),M()*6.28)}}}m.finish();const z=[],A=new Ie,j=new ie;for(const[d,S]of c){const T=new _e(o.getObjectByName(d).geometry,n,S.length);S.forEach((W,F)=>T.setMatrixAt(F,W)),T.geometry.computeBoundingSphere(),T.instanceMatrix.setUsage(ve),T.frustumCulled=!1;const C=S.map(W=>T.geometry.boundingSphere.clone().applyMatrix4(W)),_=new it(new Float32Array(S.length).fill(1),1).setUsage(ve);T.geometry.setAttribute("horizon",_),z.push({mesh:T,items:S,bounds:C,horizon:_}),T.name=d,t.add(T)}const P=u?19:29,k=new St(2,2),h=new _e(k,s,P*g.length);return g.forEach(([d,S,T,C],_)=>{for(let W=0;W<P;W++){const F=new ie().makeScale(W/P,1+_*2.41,C).setPosition(d,S,T);h.setMatrixAt(_*P+W,F)}}),h.name="Mineral plumes",h.frustumCulled=!1,t.add(h),{update(d,S,T){if(t.visible=S>.045,!!t.visible){A.setFromProjectionMatrix(j.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),m.update(d,A);for(const{mesh:C,items:_,bounds:W,horizon:F}of z){let I=0;for(let q=0;q<_.length;q++){const R=W[q];if(!A.intersectsSphere(R))continue;const B=R.distanceToPoint(d.position),N=Math.min(u?119:162,R.radius*(u?33:47));B>=N||(F.setX(I,1-$.smoothstep(B,.68*N,N)),C.setMatrixAt(I++,_[q]))}C.visible=I>0,C.count=I,I&&(C.instanceMatrix.needsUpdate=F.needsUpdate=!0)}h.visible=S>.13}},dispose(){m.dispose(),f.remove(t),t.children.forEach(d=>d.dispose()),o.traverse(d=>{var S,T;(S=d.geometry)==null||S.dispose(),(T=d.material)==null||T.dispose()}),k.dispose(),n.dispose(),s.dispose()}}}function Jo(){const e=new Float32Array(16384),l=new Float32Array(16384),o=new Uint8Array(16384*4);let a=41293;const n=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;function s(t,p,g,x,y=!1){const m=1/(g*g);for(let w=Math.ceil(p-g);w<=p+g;w++){const b=(w&127)*128,v=1-(w-p)*(w-p)*m;for(let M=Math.ceil(t-g);M<=t+g;M++){const z=v-(M-t)*(M-t)*m;if(z<=0)continue;const A=b+(M&127);y&&(l[A]=Math.max(l[A],x*z)),e[A]+=(y?.1:1)*x*z*z}}}for(let t=0;t<39;t++)s(n()*128,n()*128,11+n()*13,.7+n()*1.4);for(let t=0;t<324;t++){const p=(t%18+n()*.85)*128/18,g=(Math.floor(t/18)+n()*.85)*128/18,x=5.2+n()*2.5;s(p,g,x,x*(.213+.082*n()),!0);for(let y=0;y<5;y++){const m=p+(n()-.5)*x*1.6,w=g+(n()-.5)*x*1.6;s(m,w,1.5+n()*1.7,.33),s(m,w,1.29,-.41)}}for(let t=0;t<e.length;t++)e[t]+=.9*l[t];function u(t,p){return e[(p&127)*128+(t&127)]}function i(t){return Math.max(0,Math.min(255,Math.round(128+127*t)))}for(let t=0;t<128;t++)for(let p=0;p<128;p++){const g=(128*t+p)*4,x=(u(p-5,t)+u(p+5,t)+u(p,t-5)+u(p,t+5))*.25;o[g]=i((u(p-1,t)-u(p+1,t))*.5),o[g+1]=i((u(p,t-1)-u(p,t+1))*.5),o[g+2]=i(.65*(u(p,t)-x)),o[g+3]=128}for(let t=0;t<21;t++)for(let p=0;p<23;p++){const g=(p+.5*(t&1)+n()*.42)*128/23,x=(t+n()*.45)*128/21,y=1.68+n()*.78;for(let m=Math.floor(x)-3;m<=x+4;m++)for(let w=Math.floor(g)-3;w<=g+3;w++){const b=(w-g)/y,v=(m-x)/y,M=1-b*b-v*v*.61;if(M<=0)continue;const z=Math.max(0,1-b*b*2.08-(v-.28)*(v-.28)*2.06);o[4*((m&127)*128+(w&127))+3]=i(.79*M-1.78*z)}}const c=new we(o,128,128);return c.wrapS=c.wrapT=mt,c.minFilter=st,c.magFilter=be,c.generateMipmaps=!0,c.needsUpdate=!0,c}const Qo=`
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
}`,It=[[-27,-51,22,11,.32,1.64,24],[10,-56,21,9,-.63,1.63,22],[31,-49,16,8,.42,1.18,15],[-12,-84,23,12,.37,1.86,26],[29,-93,24,15,.94,2.01,31],[9,-113,19,8,.26,1.48,17],[-27,-124,22,14,-.53,2.15,21],[37,-140,16,10,-.82,1.82,16],[-5,-148,17,9,.16,1.37,13],[4,-132,26,9,-.39,2.45,18],[-23,-164,18,10,.74,2.13,15],[18,-73,11,5,-.31,1.84,7]],ea=[[50,-27,15,7,.82,1.45,8],[74,-50,12,9,-.58,1.72,6],[62,-4,16,6,-.31,1.35,7],[25,28,15,7,.26,1.53,9],[-15,39,19,8,-.63,1.81,8],[-49,4,14,5,1.13,1.26,6],[-69,-32,17,8,.46,1.49,8],[44,-12,8,6,-.52,.92,4],[8,22,9,4,-.37,1.14,5],[-46,-16,11,5,.27,1.12,5]],ta=`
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
}`,oa=`
varying vec3 W,N,C;
varying float growth,flute;
varying float fromBed;
varying vec3 bedCoord;
uniform sampler2D grain,canopy;
uniform vec3 aim;
uniform float day,lit;
${Qo}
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
}`;function aa(r,f){const e=[[],[]],l=[],o=fe(9018),a=fe(314);for(const[n,s]of[...It,...ea].entries()){const u=n>=It.length,i=u?a:o,[c,t,p,g,x,y,m]=s,w=Math.cos(x),b=Math.sin(x);for(let v=0;v<m;v++){const M=Math.sqrt(v/m),z=v*2.4+.74*i(),A=M*p*Math.cos(z),j=M*g*Math.sin(z),P=n===1&&v===12?1.08:0,k=c+A*w-j*b-P,h=t+A*b+j*w+.11*P,d=y*(1.21-.56*M)*(.76+.5*i()),S=i()<.5?0:1,T=i()*Math.PI*2,C=d*(.82+.35*i()),_=d*(.88+.29*i()),W=d*(.86+.5*i()),F=.5+.5*Math.cos(.117*k+.055*h),I=new jt().setRGB(.82+i()*.22+.31*F,.87+i()*.24,1.05+i()*.24-.35*F);if(!u&&h+6*d>-38||l.some(U=>Math.hypot(k-U.x,h-U.z)<2.5*(d+U.s)))continue;const q=r.bed,R=q(k,h),B=2.8*d,N=(q(k+B,h)-q(k-B,h))/(2*B),D=(q(k,h+B)-q(k,h-B))/(2*B);if(Math.hypot(N,D)>.93)continue;const L=W*(1+.17*Math.cos(.103*k-.157*h)-.13*X(-78,-142,h)),O=new ie().makeRotationY(T).scale(new Z(C,L,_)),E=O.elements;E[1]=N*E[0]+D*E[2],E[9]=N*E[8]+D*E[10];const V=f[S].box;if(u){const U=V.clone().applyMatrix4(O);if(k+U.min.x<38&&k+U.max.x>-38&&h+U.min.z<17&&h+U.max.z>-39)continue}let H=R-.175*d;for(const U of[V.min.x,V.max.x])for(const K of[V.min.z,V.max.z]){const te=u?0:ce(qe(h+E[2]*U+E[10]*K));H=Math.min(H,te-3.25-E[1]*U-E[9]*K-L*V.max.y)}if(!(H<R-1.14*L)){O.setPosition(k,H,h);for(const[U,K,te]of[[0,0,2.08],[-1.15,.3,1.89],[1.53,-.08,1.94],[1.17,1.54,1.55],[-2.47,-1.11,1.39],[1.83,-1.74,1.06]])r.shadow(k+U*E[0]+K*E[8],h+U*E[2]+K*E[10],te*d);e[S].push({m:O,color:I,s:d,outer:u,center:new Z(k,H+L,h),sphere:V.clone().applyMatrix4(O).getBoundingSphere(new Ze)}),l.push({x:k,z:h,s:d})}}}return e}function sa(r,f){const e=r.flat(),l=new Uint8Array(576*e.length),o=new Z;e.forEach((n,s)=>{n.tile=s;for(let u=0;u<24;u++)for(let i=0;i<24;i++){o.set(12*i/23-6,0,12*u/23-6).applyMatrix4(n.m);const c=f.bed(o.x,o.z)-o.y;l[(s*24+u)*24+i]=$.clamp(Math.round((c+16)*255/32),0,255)}});const a=new we(l,24,24*e.length,Ue);return a.minFilter=a.magFilter=be,a.needsUpdate=!0,a}function Rt(r,f){const e=r.getAttribute(f?"_collapse":"_shelf");if(e.itemSize===2){for(const u of["position","normal","color","arc"]){const i=f.getAttribute(u),c="wide"+u[0].toUpperCase()+u.slice(1),t=new at(new i.array.constructor(e.count*i.itemSize),i.itemSize,i.normalized);for(let p=0;p<e.count;p++)t.copyAt(p,i,e.getY(p));r.setAttribute(c,t)}return f}const l=new Ne,o=new Map,a=[],n=r.index.array;function s(u){return o.has(u)||o.set(u,o.size),o.get(u)}for(let u=0;u<n.length;u+=3){const i=e.getX(n[u]),c=e.getX(n[u+1]),t=e.getX(n[u+2]);i!==c&&c!==t&&i!==t&&a.push(s(i),s(c),s(t))}l.setIndex(a);for(const u of["position","normal","color","arc"]){const i=r.getAttribute(u),c="wide"+u[0].toUpperCase()+u.slice(1),t=x=>new at(new i.array.constructor(x*i.itemSize),i.itemSize,i.normalized),p=t(e.count),g=t(o.size);for(let x=0;x<e.count;x++)p.copyAt(x,i,e.getX(x));for(const[x,y]of o)g.copyAt(y,i,x);r.setAttribute(c,p),l.setAttribute(u,g),l.setAttribute(c,g)}return l.computeBoundingBox(),l}function Et(r){const f=new Float32Array(r.attributes.position.count);for(const[e,l,o]of r.userData.fans||[]){const a=l===37||l===25||l===13?198:123,n=a===198?1:-1;for(let s=0;s<l;s++)f.fill(n*(1+a*s/(l-1)),e+s*o,e+(s+1)*o)}r.setAttribute("arc",new at(f,1))}async function na(r,f,e,l){const[{scene:o},a]=await Promise.all([new rt().loadAsync(r.asset("deepseek/atoll.glb")),ao(r,e)]),n=[0,1].map(k=>{const h=o.getObjectByName("Head"+k).geometry,d=o.getObjectByName("Head"+k+"Far").geometry,S=d.userData.survey,T=h.boundingBox.clone().union(d.boundingBox);if(S)for(const W of S)T.expandByPoint(new Z().fromArray(W));Et(h),Et(d);const C=Rt(h,d),_=C.hasAttribute("_shelf")?Rt(C):null;return{near:h,far:C,shelf:_,box:T}}),s=aa(e,n);let u=!0;function i(){const k=new Z,h=new Z;for(const[d,S]of s.entries()){const{position:T,color:C}=n[d].near.attributes,[_,W]=n[d].near.userData.domeRings||[5,8];for(let F=0;F<T.count;F++){if(C.getW(F)!==0)continue;h.set(0,0,0);for(let q=0;q<W;q++)h.add(k.fromBufferAttribute(T,F+q));h.multiplyScalar(1/W),k.fromBufferAttribute(T,F+W);const I=Math.hypot(k.x-h.x,k.z-h.z);if(Math.hypot(h.x,h.z)>1.85)for(const q of S)k.copy(h).applyMatrix4(q.m),k.y-e.bed(k.x,k.z)<.35&&e.shadow(k.x,k.z,Math.max(.46,1.29*I*q.s));F+=_*W-1}}l.shadows.value.needsUpdate=!0,u=!1}const c=sa(s,e),t=Jo(),p=new Uint8Array(192*384);for(const[k,h]of n.entries()){const d=atob(h.near.userData.canopy||"");for(let S=0;S<d.length;S++)p[k*192*192+S]=d.charCodeAt(S)}const g=new we(p,192,384,Ue);g.magFilter=be,g.minFilter=st,g.generateMipmaps=!0,g.needsUpdate=!0;const x={...l,canopy:{value:g},secondHead:{value:s[0].length-.5},corallites:{value:t},reliefMap:{value:c},rowCount:{value:c.image.height/24}},y=new ee({uniforms:x,side:ge,vertexColors:!0,transparent:!1,forceSinglePass:!0,vertexShader:ta,fragmentShader:oa}),m=[],w=s.map((k,h)=>{function d(_,W){_.setAttribute("coverage",new it(new Float32Array(2*k.length),2).setUsage(ve));const F=new _e(_,y,k.length);return F.name="Atoll"+h+W,F.frustumCulled=!1,F.instanceMatrix.setUsage(ve),k.forEach(({m:I,color:q},R)=>{F.setMatrixAt(R,I),F.setColorAt(R,q)}),F.instanceColor.setUsage(ve),m.push(F),f.add(F),F}const S=d(n[h].near,""),T=d(n[h].far,"Far"),C=n[h].shelf?d(n[h].shelf,"Shelf"):null;return T.count=0,C&&(C.count=0),{heads:k,near:S,far:T,shelf:C}});function b(k,h,d){k.geometry.attributes.coverage.setXY(k.count,d,h.tile),k.setMatrixAt(k.count,h.m),k.setColorAt(k.count++,h.color)}const v=new Ie,M=new ie,z=r.quality==="low",A=so(f,e,l,a,z,!1),j=fe(20825);s.forEach((k,h)=>{for(const d of k){const{x:S,z:T}=d.center;if(d.outer||d.s<.92||Math.cos(.13*S+.082*T)<.06)continue;const C=.52*Math.sin(.13*T),_=Math.min(1.53,d.s*.84),W=n[h].near;A.settle(W,d.m,0,_,C),j()>.4&&A.settle(W,d.m,0,.57*_,C+.49),A.settle(W,d.m,1,_*(.58+.52*j()),j()*6.28)}}),A.finish();const P=z?8:r.quality==="mid"?13:17;return{meshes:[...m,...A.meshes],update(k){u&&i(),v.setFromProjectionMatrix(M.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse)),A.update(k,v);for(const{heads:h,near:d,far:S,shelf:T}of w){d.count=S.count=0,T&&(T.count=0);for(const C of h){if(!v.intersectsSphere(C.sphere)||C.sphere.distanceToPoint(k.position)>164)continue;const _=C.center.distanceTo(k.position)/C.s,W=X(z?5.92:P-3.3,z?9.85:P+2.6,_);if(W<1)b(d,C,W);else{const F=T?X(z?20:P+10,z?30:P+22,_):0;F<1?b(S,C,F):b(T,C,0)}}}for(const h of m)h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0,h.geometry.attributes.coverage.needsUpdate=!0)},dispose(){A.dispose();for(const k of m)f.remove(k),k.dispose();for(const{far:k,shelf:h}of n)h?h.dispose():k.dispose();y.dispose(),c.dispose(),t.dispose(),g.dispose(),o.traverse(k=>{var h,d;(h=k.geometry)==null||h.dispose(),(d=k.material)==null||d.dispose()})}}}const ia=`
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
`,gt=`
float seaHeight(vec2 p,float t) {
  float h=.14*sin(dot(p,vec2(.18,.71))-t*1.85)+.074*sin(dot(p,vec2(-.42,.94))-t*2.44)+.048*sin(dot(p,vec2(1.84,.53))+t*2.85)+.035*sin(dot(p,vec2(.77,1.72))-t*3.02);
  // Shorter oblique trains ride a longer swell. The second harmonic
  // narrows windward crests without lifting the mean water level.
  float phase=dot(p,vec2(.18,.71))-t*1.85;
  h+=.016*sin(2.*phase-.95)+.037*sin(dot(p,vec2(.226,-.139))-t*1.42)
    +.021*sin(dot(p,vec2(-1.28,1.65))-t*4.29+.31*sin(phase))
    +.014*sin(dot(p,vec2(.82,2.61))-t*5.12);
  if(t<13.){
    vec2 rel=p-vec2(10.6-2.15*t,-10.);
    float nose=abs(rel.y)-1.18-max(0.,rel.x)*.135;
    h+=.23*exp(-3.8*nose*nose-.032*rel.x*rel.x)*(1.-smoothstep(2.47,3.62,t));
    float k=t-4.4;
    vec2 r=(p-vec2(-1.2,-10.))*vec2(.69,1.);
    float d=length(r)-1.2-k*1.64;
    h+=.38*exp(-1.34*d*d)*smoothstep(0.,.42,k)*(1.-smoothstep(.78,3.,k));
    // The belly pushes a long front, then a trough and a smaller
    // returning shoulder. Distance follows the axis of the animal.
    if (t>7.04) {
      r=p-vec2(-6.8,-10.);
      k=t-7.04-.26*smoothstep(-1.,8.5,-r.x);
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
`;function ra(){const f=new Float32Array(65536),e=new Float32Array(128);for(let n=0;n<128;n++)e[n]=Math.cos(2*Math.PI*n/128);let l=80691;const o=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let n=0;n<2;n++)for(let s=0;s<52;s++){const u=(o()+o()-1)*1.62+(n?-.55:.25),i=5+o()**1.5*23,c=Math.round(Math.sin(u)*i),t=Math.round(Math.cos(u)*i),p=(.039+.053*o())*Math.pow(10/i,.34)/Math.hypot(c,t),g=Math.floor(o()*128);for(let x=0;x<128;x++)for(let y=0;y<128;y++){const m=4*(y+x*128)+n*2,w=p*e[c*y+t*x+g&127];f[m]+=c*w,f[m+1]+=t*w}}const a=new we(Uint8Array.from(f,n=>Math.round(255*je(.5+.42*n))),128,128);return a.wrapS=a.wrapT=mt,a.anisotropy=4,a.generateMipmaps=!0,a.magFilter=be,a.minFilter=to,a.needsUpdate=!0,a}const no=`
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
`,io=gt+`
float swell(vec2 p){return seaHeight(p,time);}
`,la=`
varying vec3 W;
varying vec2 seaSlope;
uniform sampler2D wind;
`+no+io+`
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
 if(time>7.05&&time<10.98){
   float k=time-7.05;
   vec2 q=(W.xz-vec2(-6.5,-10.))/vec2(12.+3.4*k,3.1+5.2*k);
   veil=smoothstep(.02,.62,k)*(1.-smoothstep(1.45,3.93,k))*(1.-smoothstep(.68,1.45,length(q)));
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
}`,ro=r=>Math.min(r,-.53),ca=`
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
 ${ia}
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
 ${Xo}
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
}`;function fa(r,f,e,l){const o=r.renderer,a=new Lt(16775132,2.5);a.position.set(-32,53,-16);const n=new go(14022399,6523288,1.55),s=new Lt(11595775,1);s.position.set(24,12,18),f.add(a,n,s),f.fog=new xo(2855612,.002);const u=new le(new Qt(332,32,16),new ee({uniforms:e,side:yo,depthWrite:!0,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:no+" varying vec3 v;void main(){gl_FragColor=vec4(atmosphere(normalize(v)),1.);}"}));u.renderOrder=-10,f.add(u),e.wind={value:ra()};const i=r.quality==="low",c=new St(2,2,i?132:200,i?124:192);c.rotateX(-Math.PI/2);const t=c.attributes.position;for(let D=0;D<t.count;D++){const L=(V,H)=>V*(H+Math.pow(Math.abs(V),14)*(376-H)),O=t.getX(D),E=t.getZ(D);t.setXYZ(D,L(O,33),0,L(E,34)-17)}const p=new le(c,new ee({uniforms:e,transparent:!0,side:ge,forceSinglePass:!0,depthWrite:!0,vertexShader:"varying vec3 W;varying vec2 seaSlope;uniform float time;"+io+`
    void main(){
      W=(modelMatrix*vec4(position,1.)).xyz;
      W.y+=swell(W.xz)*(1.-.92*smoothstep(55.,149.,length(position.xz)));
      vec2 a=vec2(.09,0.);
      seaSlope=vec2(swell(W.xz-a)-swell(W.xz+a),swell(W.xz-a.yx)-swell(W.xz+a.yx))/.18;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,fragmentShader:la}));p.name="Sea surface",u.layers.enable(9),p.layers.enable(9),p.renderOrder=1,f.add(p),p.userData.surfaceIndex=c.index;const g=i?oo(c,13,2.6):null,x=new Ie,y=new ie,m=new ie,w=new Z,b=o.extensions.has("EXT_color_buffer_float"),v=new ft(1,1,{type:b?wo:bo,depthTexture:new bt(1,1)}),M=new ft(1,1,{type:v.texture.type}),z=new ft(1,1,{type:v.texture.type,depthTexture:new bt(1,1)}),A=new dt,j=new dt,P=new Z,k=l.children[0].material;l.children[0].layers.enable(7);for(const D of[a,n,s])D.layers.enable(7);Object.assign(e,{seaPass:{value:0},clipPlanes:{value:new pt},blueMirror:{value:M.texture},blueTransmission:{value:z.texture},blueDepth:{value:z.depthTexture},mirrorVP:{value:new ie}});let h=0,d=0;function S(){h+=o.info.render.calls,d+=o.info.render.triangles}function T(D){A.copy(D,!1),j.copy(D,!1),A.layers.set(7),A.layers.enable(8),j.layers.set(7),D.getWorldDirection(P),P.y*=-1,A.position.y*=-1,A.lookAt(P.add(A.position)),A.updateMatrixWorld(),e.mirrorVP.value.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),e.clipPlanes.value.set(D.near,D.far),o.setClearColor(0,0),k.userData.reflectionPass.value=1,o.setRenderTarget(M),o.render(f,A),S(),k.userData.reflectionPass.value=0,o.setRenderTarget(z),o.render(f,j),S()}const C=new Nt(-18,18,18,-18,.1,92),_=r.quality==="low"?128:256,W=new ft(_,_,{depthTexture:new bt(_,_)}),F=new Z(-.44,.79,-.435).normalize().multiplyScalar(22);C.layers.set(l.userData.shadowLayer??7),Object.assign(e,{hullDepth:{value:W.depthTexture},podMatrix:{value:new ie},overReef:{value:0}});function I(){C.position.copy(l.position).add(F),C.lookAt(l.position),C.updateMatrixWorld(),e.podMatrix.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),o.setRenderTarget(W),o.render(f,C),S()}const q=new eo,R=new Nt(-1,1,1,-1,0,1);Object.assign(e,{inv:{value:new ie},pixel:{value:new pt},source:{value:v.texture},distances:{value:v.depthTexture}}),e.immersion=e.wet,e.aboveWater={value:M.texture};const B=new le(new St(2,2),new ee({defines:{MIST_SLICES:i?3:5},uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uvp;void main(){uvp=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ca}));q.add(B);const N=new pt;return{prepare(D){const L=o.getRenderTarget();let O;try{o.setRenderTarget(v),O=o.compileAsync(f,D)}finally{o.setRenderTarget(L)}return Promise.all([O,o.compileAsync(q,R)])},resize(){o.getDrawingBufferSize(N);const D=Math.min(1,(r.quality==="low"?1024:1740)/N.x);v.setSize(Math.round(N.x*D),Math.round(N.y*D));const L=r.quality==="low"?.44:.64;for(const O of[M,z])O.setSize(Math.round(v.width*L),Math.round(v.height*L));e.pixel.value.set(1/v.width,1/v.height)},draw(D,L=!1,O){const E=e.wet.value,V=e.day.value;a.intensity=2.5*(.04+V*.96),n.intensity=1.55*(.1+V*.9),s.intensity=.17+.7*V,f.fog.density=.001+E*.004,u.position.copy(D.position),u.visible=E<1,p.position.z=D.position.z+(e.aim.value.z>0?34:0),p.visible=D.position.y>-58;const H=o.getRenderTarget();h=d=0;const U=D.position.y,K=E>0&&E<1;function te(se){!g||!p.visible||(m.makeTranslation(0,0,p.position.z),y.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse).multiply(m),x.setFromProjectionMatrix(y),w.copy(se.position).sub(p.position),g(x,w,E===1?184:1/0))}if(e.seaPass.value=X(.6,1.04,U),K){const se=p.position.z;u.position.copy(O.position),p.position.z=O.position.z+34,te(O),O.layers.set(9),e.blueMirror.value=z.texture,o.setRenderTarget(M),o.render(f,O),S(),e.blueMirror.value=M.texture,p.position.z=se,D.position.y=ro(U),D.updateMatrixWorld(),e.eye.value.copy(D.position),u.visible=!1}te(D),e.seaPass.value>.001&&T(D),e.overReef.value=(E>0?1:0)*(1-X(.091,.175,e.progress.value)),e.overReef.value>.001&&I(),o.setRenderTarget(v),o.setClearColor(66836,1),o.render(f,D),e.inv.value.multiplyMatrices(D.matrixWorld,D.projectionMatrixInverse);const{calls:Q,triangles:ne}=o.info.render;return o.setRenderTarget(H),L||o.render(q,R),K&&(D.position.y=U,D.updateMatrixWorld(),e.eye.value.copy(D.position)),{calls:Q+h,triangles:ne+d}},dispose(){e.wind.value.dispose(),W.dispose(),M.dispose(),z.dispose(),v.dispose(),B.material.dispose(),B.geometry.dispose()}}}const pa=`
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
`,da=`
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
}`,ha=`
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
}`;function ma(r,f,e,l){f.heart.z+=3.04,e.beacon.value.copy(f.heart);const o=f.heart.clone().sub(r.position),a=new Z,n={time:e.time,age:e.age,wake:e.wake,pulse:{value:a}},s=new Qt(1,l?36:64,l?22:40);s.boundingSphere=new Ze(new Z,3.1);for(const i of[!0,!1]){const c=new le(s,new ee({uniforms:n,defines:i?{INNER:1}:{},vertexShader:da,fragmentShader:ha,transparent:!0,depthWrite:!i}));c.name=i?"Nucleus · organ":"Nucleus · bell",c.position.copy(o),c.renderOrder=i?1:2,r.add(c)}const u=new Mo(new ee({uniforms:n,transparent:!0,depthWrite:!1,blending:zo,vertexShader:`varying vec2 st;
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
   }`}));return u.position.copy(o),u.scale.set(8,9.4,1),u.position.z+=1.5,u.renderOrder=6,r.add(u),function(c,t,p,g){const x=$.smoothstep;a.x=x(p,0,.22)*(1-x(p,.22,.57)),a.y=x(p,.21,.57)*(1-x(p,.57,1.21)),a.z=x(p,.11,.23)*(1-x(p,.57,.84))}}const ua=pa+`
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
}`,va=`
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
}`;function ga(r,f,e,l,o){const a=fe(5137),n=e?53:94,s=new ht,u=`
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
 }`,i=`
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
 }`,c=new ee({vertexShader:u,fragmentShader:i,uniforms:f,side:ge,transparent:!0,depthWrite:!0,forceSinglePass:!0}),t=new _e(l,c,n),p=new it(new Float32Array(n*2),2);l.setAttribute("cadence",p);const g=[],x=[];for(let z=0;z<9;z++){const A=z*2.4,j=.12+a()*.52,P=.9+a()*2.9;for(let k=0;k<14;k++)for(let h=0;h<2;h++){let d=(k+h)/14;g.push(j*Math.cos(A)+.12*Math.sin(10*d+A),-.17-P*d,j*Math.sin(A)),x.push(Math.cos(A),0,Math.sin(A))}}const y=new Jt;y.setAttribute("position",new me(g,3)),y.setAttribute("normal",new me(x,3)),y.setAttribute("matrix4",t.instanceMatrix),y.instanceCount=n,y.setAttribute("cadence",p);const m=new Ao(y,new ee({vertexShader:`attribute mat4 matrix4;
`+u.replaceAll("instanceMatrix","matrix4"),fragmentShader:"uniform float wake; varying vec3 w; void main(){float d=distance(w,cameraPosition);gl_FragColor=vec4(.48,.51+wake,.99,.125*(1.-smoothstep(45.,126.,d)));}",transparent:!0,depthWrite:!1,uniforms:f}));for(const z of[t,m])z.frustumCulled=!1,r.add(z);t.renderOrder=5,m.renderOrder=6;const w=Array.from({length:n},(z,A)=>{const j=a(),P=a(),k=a(),h=a(),d=a(),S=a(),T=A>=n*.535,C=.37+(T?1.08:1.29)*h*h;let _,W,F,I=0;if(T){const q=A*2.4+.47*S,R=11+32*j;_=R*Math.cos(q),F=-382+Math.sin(q)*R*.83,W=-163+26*P+4*Math.sin(q)}else{const q=.346+.484*P;F=4-350*q,_=57*(2*j-1)+20*Math.cos(17*q),W=Math.max(ce(q)-13+25*k,o.bed(_,F)+7);const R=W-ce(q),B=Math.abs(_-Be(q))-De(q);if(B<13){const N=R>0,D=3.65+C*(N?4.1:1.86)+.58*S,L=1-$.smoothstep(B,9,13);W+=(N?1:-1)*Math.max(0,D-Math.abs(R))*L,I=L*(1-$.smoothstep(Math.abs(R),D,D+4))}}return{x:_,y:W,z:F,size:C,phase:d*6.283,drift:S,follow:I,final:T,rate:2.2+.32*Math.sin(2.4*C+6.28*S)}}),b=new Ie,v=new ie,M=new Ze;return(z,A,j,P)=>{if(m.visible=t.visible=P.position.y<.92,!t.visible)return;b.setFromProjectionMatrix(v.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let k=0;for(let h=0;h<n;h++){const{x:d,y:S,z:T,size:C,phase:_,drift:W,follow:F,final:I,rate:q}=w[h],R=I?j:0,B=1.06*Math.sin(.4*z+_)+$.smoothstep(R,1.4+W,8+W)*2.16+.13*Math.sin(z*2.34+T*.86),N=$.smoothstep(R,1+W,10)*.22,D=d*Math.cos(N)-(T+382)*Math.sin(N),L=d*Math.sin(N)+(T+382)*Math.cos(N);s.position.set(D+2.4*Math.sin(z*.24+_),S+B,L-382+2.06*Math.sin(z*.16+W*16)),F&&(s.position.y+=F*(ce((4-s.position.z)/350)-ce((4-T)/350))),M.center.copy(s.position),M.radius=5*C,!(M.distanceToPoint(P.position)>164||!b.intersectsSphere(M))&&(s.rotation.set(.42*Math.sin(_),0,.37*Math.sin(_+z*.25)),s.scale.setScalar(C),p.setXY(k,q,_),s.updateMatrix(),t.setMatrixAt(k++,s.matrix))}t.count=y.instanceCount=k,p.needsUpdate=t.instanceMatrix.needsUpdate=k>0}}function xa(r,f,e,l){const o=ga(f,l,r.quality==="low",e.geo(r.quality==="low"?"AureliaFar":"Aurelia"),e),a=e.geo("Root"),n=a.attributes.position,s=384,u=new Uint8Array(s*s*2);function i(x,y,m){const w=s*(.5+x/40)-.5,b=s*(.5+y/40)-.5,v=1-$.smoothstep(Math.abs(m),.05,.85);if(!(v<=0))for(let M=Math.max(0,Math.ceil(b-13));M<=Math.min(s-1,b+13);M++)for(let z=Math.max(0,Math.ceil(w-13));z<=Math.min(s-1,w+13);z++){const A=(M*s+z)*2,j=(w-z)**2+(b-M)**2;u[A]=Math.max(u[A],Math.round(255*v*Math.max(0,1-j/21)**2)),u[A+1]=Math.max(u[A+1],Math.round(255*v*Math.max(0,1-j/169)**2))}}for(let x=0;x<n.count;x++){if(a.attributes.color.getY(x)<.5)continue;const y=n.getX(x),m=n.getZ(x),w=n.getY(x),b=e.bed(y,m+e.origin.z)-e.origin.y,v=$.smoothstep(4.1-w,0,2.7),M=w+(b-.25)*v;n.setY(x,M),a.attributes.color.setZ(x,$.clamp((M-b)/1.55,0,1)),i(y,m,M-b)}a.computeVertexNormals(),a.computeBoundingSphere();const c=new we(u,s,s,ko);c.magFilter=be,c.minFilter=st,c.generateMipmaps=!0,c.needsUpdate=!0,l.holdfast={value:c};const t=new nt;t.position.copy(e.origin),f.add(t);const p=new Ve().setFromCenterAndSize(e.heart,new Z(16,16,16));for(const[x,y]of[["Root",{}],["Petal",{KELP:1}],["Vein",{THREADS:1}]]){const m=x==="Root",w=new ee({vertexColors:!0,defines:y,vertexShader:ua,fragmentShader:va,side:ge,uniforms:l,depthWrite:x!=="Vein",transparent:!m,forceSinglePass:!0}),b=new le(e.geo(x),w);b.geometry.computeBoundingSphere();const v=b.geometry.boundingSphere;v.radius+=3.3,b.geometry.computeBoundingBox(),p.union(b.geometry.boundingBox.clone().expandByScalar(3.3).translate(t.position)),b.name=x,b.renderOrder=m?0:x==="Petal"?3:4,t.add(b)}const g=ma(t,e,l,r.quality==="low");return function(x,y,m,w){t.visible=p.distanceToPoint(w.position)<164,t.visible&&g(x,y,m),o(x,y,Math.max(0,m),w)}}const ya=`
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
`,wa=`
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
`,ba=`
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
`;function Ma(r,f,e,l,o,a){const n=new So({vertexColors:!0,roughness:.37,metalness:0,clearcoat:1,clearcoatRoughness:.1});return n.userData.reflectionPass={value:0},n.onBeforeCompile=s=>{s.uniforms.swimming={value:e},s.uniforms.wings={value:l},s.uniforms.centreOfMass={value:f.position},s.uniforms.reflectionPass=n.userData.reflectionPass,s.uniforms.patina={value:r},s.vertexShader=`varying vec4 spine;
`+o+s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec2 slope=(bend(position.x+.05)-bend(position.x-.05))*10.;
        objectNormal.yz=counterRoll(position.x)*objectNormal.yz;
        spine=vec4(normalMatrix*vec3(1.,slope),0.);
        ${ya}
        objectNormal=normalize(vec3(objectNormal.x-dot(slope,objectNormal.yz),objectNormal.yz+objectNormal.x*slope));`).replace("#include <begin_vertex>",a),s.fragmentShader=gt+`uniform float reflectionPass;uniform vec3 centreOfMass;uniform sampler2D patina;uniform vec4 swimming;varying vec3 localP,seaP;varying vec4 spine;varying vec2 id;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+wa).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
        #endif`).replace("#include <opaque_fragment>",ba+`
#include <opaque_fragment>`)},n}const Ot=new WeakSet,{abs:Qe,sin:he,cos:Xt,exp:zt,sign:et,max:Yt,PI:kt}=Math,J=(r,f,e)=>$.smoothstep(e,r,f);function za(r,f){const{position:e,normal:l}=r.attributes,o=r.index.array,a=e.array,n=new Float32Array(a.length),s=new Z,u=new Z;function i(c,t,p,g){n[c]+=t,n[c+1]+=p,n[c+2]+=g}for(let c=0;c<o.length;c+=3){let t=o[c],p=o[c+1],g=o[c+2];if(!(f[t]||f[p]||f[g]))continue;t*=3,p*=3,g*=3;const x=a[p]-a[t],y=a[p+1]-a[t+1],m=a[p+2]-a[t+2],w=a[g]-a[t],b=a[g+1]-a[t+1],v=a[g+2]-a[t+2],M=y*v-m*b,z=m*w-x*v,A=x*b-y*w;i(t,M,z,A),i(p,M,z,A),i(g,M,z,A)}for(let c=0;c<f.length;c++)f[c]&&(s.fromBufferAttribute(l,c),u.fromArray(n,3*c).normalize(),!(u.dot(s)<=0)&&(s.lerp(u,f[c]/255).normalize(),l.setXYZ(c,s.x,s.y,s.z)));l.needsUpdate=!0}function Vt(r,f=!1){if(Ot.has(r))return;const{position:e,uv:l,color:o,normal:a}=r.attributes,n=f?null:new Uint8Array(e.count);for(let s=0;s<l.count;s++){const u=l.getY(s),i=l.getX(s);let c=e.getX(s),t=e.getY(s),p=e.getZ(s),g=0;const x=Qe(p);if(u<.1){if(c<-5.69){const y=1-J(-8.38,-5.69,c);p*=1+.077*y,t*=1+.115*y;const m=Qe(i-.5),w=J(.16,.24,m)*(1-J(.28,.37,m)),b=y*w*J(-10,-9.59,c)*(.024+.023*he(15*c+6*x));t+=b*.67,p+=et(p)*b,g=132*y}if(c<-4.06&&t>.18&&x<1.13){const y=J(-9.88,-9.1,c)*(1-J(-5.24,-4.69,c)),m=c+4.91+.61*p*p;t+=J(.18,.55,t)*(.042*y*zt(-p*p/.039)+.072*zt(-m*m/.084-p*p/.245)),x<.9&&(g=152)}if(!f&&c<4&&t<-.19&&i>.25&&i<.75){const y=2*kt*i,m=.236*J(-10,-7,c)+.006,b=J(-9.69,-8.44,c)*(1-J(1.1,4,c))*(1-J(m-.014,m+.005,Qe(i-.5)))*(Xt(144*y)+.5)*(.00385+42e-5*he(27*y+.24*c));t-=Xt(y)*b,p-=he(y)*b,g=0}if(c>8.8){const y=J(8.8,10.37,c)*(1-J(11.43,13.14,c));t*=1+.044*y,p*=1+.064*y,g=143}}else if(u<1.1){const y=-3.15+i*(1.69+i*(1.17-.348*i))+.263*i**9,m=.48+i*(.788-i*(1.258-.19*i))-.185*i**10,w=$.clamp((c-y)/Yt(.033,m),-1,1),b=J(.19,.54,i)*(1-J(.84,1,i)),v=(he(40*i+.8*he(13*i))-.4*he(18*i))*.072*b*J(.1,.97,-w),M=.064*b+.088*J(.63,.94,i)*(1-J(.918,1,i)),z=Yt(0,(i-.884)/.116)**2,A=w*M+v;c+=A-.068*z,t+=.37*A+.041*z,p-=et(p)*.003*z,g=98*J(.24,.58,i)*(1-J(.9,1,i))}else if(Qe(u-3)<.1)if(c<0){const y=$.clamp((c+4.815)/.642,0,1),m=he(kt*y),w=c+4.91+.61*p*p;t+=.072*zt(-w*w/.084-p*p/.245);const b=J(.21,.69,a.getY(s));if(o.getY(s)>.05){const v=J(.71,.88,a.getY(s));t+=m*(.037*b-.062*v)}else{const v=.114+.15*y+.047*m;p=et(p)*(v+.79*(x-v)),t-=.035*m}g=216}else{const y=$.clamp((t-.881+.102*(c-8.6))/.444,0,1),m=J(8.75,8.9,c)*(1-J(.004,.052,x))*J(.23,.49,y)*(1-J(.85,1,y));c+=.114*y**4-.042*he(kt*y)-m*(.016+.011*he(63*y)+.012*he(32*y)),t+=.045*y,g=178}else if(Qe(u-4)<.1){p*=1+.018*J(.11,.86,i);const y=J(14.05,14.57,c)*J(.088,.229,i)*(1-J(.85,.97,i));c-=y*(.031+.019*he(44*i+et(p))+.011*he(73*i-2*et(p))),g=117}c>13.36&&(c-=.139*J(13.36,14.18,c)*(1-J(.015,.43,x))),e.setXYZ(s,c,t,p),n&&(n[s]=g)}e.needsUpdate=!0,n&&za(r,n),r.boundingBox&&r.computeBoundingBox(),Ot.add(r)}const Se=[[0,14.1,-1.16,-10,1,0,0,0,.48],[1.18,11.5,-1.04,-10,.4,0,0,0,.42],[2.65,8.6,-1.08,-10,0,0,1,0,.65],[3.54,7.2,-3.61,-10,-3.8,0,1,0,1.02],[3.98,6.3,-4.59,-10,8,0,2,0,1.19],[4.48,5.1,-4.38,-10,31,1,5,0,1.31],[5.01,3.65,-1.02,-10,61,-3,10,0,1.34],[5.77,1.4,3.07,-10,36,-2,29,0,.84],[6.21,-.18,4.32,-10,27,2,39,0,.71],[6.65,-1.84,3.86,-10,13,1,48,0,.65],[6.92,-2.89,3.11,-10,6.5,1,55,0,.61],[7.54,-5.1,-1.24,-10,-3.3,-3,57,0,.55],[8.46,-8.55,-5.05,-10.4,-8,-10,44,.012,.61],[9.63,-12.34,-6.31,-11.6,-7,-31,1,.035,.73],[10.9,-15.35,-6.39,-14.77,-4,-68,-20,.067,.78],[11.8,-15.74,-6.38,-18.45,-3,-103,-17,.072,.69],[13,-12.06,-6.7,-22.6,-2,-147,-18,.057,.71],[14.54,-6,-6.99,-24.66,-1,-171,-16,.026,.73],[16,0,-7,-25,0,-180,-8,.024,.74]];function Pe(r,f){const e=Se.findIndex(i=>i[0]>=r);if(e<0)return Se.at(-1)[f];if(e===0)return Se[0][f];const l=Se[Math.max(0,e-2)],o=Se[e-1],a=Se[e],n=Se[Math.min(e+1,Se.length-1)],s=a[0]-o[0],u=(r-o[0])/s;return o[f]+(a[f]-o[f])*u*u*(3-2*u)+s*u*(1-u)*((1-u)*(a[f]-l[f])/(a[0]-l[0])-u*(n[f]-o[f])/(n[0]-o[0]))}function ka(r,f){const e=$.smoothstep,l=e(r,4.63,5.9)*(1-e(r,7.38,8.86)),o=e(r,4.96,6.58)*(1-e(r,7.46,8.34)),a=e(r,9.5,13.6),n=e(r,4.91,5.64)*(1-e(r,7.01,7.86)),s=.087*Math.sin(1.19*r-.12);return f.set(.98*l-.28*o+.17*a-s,-.015*l+.15*o-.17*a+s,.127*n+.123*o-.065*a,.441*l-.055*a)}function Aa(r,f,e,l,o){const{sin:a,cos:n,max:s,min:u}=Math,i=$.smoothstep,c=s(0,f.x+4),t=l.w-.155*c,p=.00304*l.y*1.98;if(r.copy(f),e>0){const w=Math.sign(f.z),b=i(e,.025,.68),v=b*(w<0?o.x:o.y),M=b*w*(w<0?o.z:o.w),z=1+.62*b,A=(r.x+3.03)*z,j=(r.y+.41)*z,P=(r.z-w*1.81)*z,k=a(M)*A+n(M)*P;r.set(n(M)*A-a(M)*P-3.03,n(v)*j-a(v)*k-.41,a(v)*j+n(v)*k+w*1.81)}const g=2.09*i(l.x,5.15,6.45)*(1-i(l.x,6.87,7.6)),x=3.16*i(l.x,5.28,5.92)*(1-i(l.x,6.11,6.77)),y=w=>{const b=(w+2.73)/7.37;return g*(b<=0?1-b*b:1-i(w,-2.73,9.25))-x*i(w,-2.74,9.28)};r.y+=y(f.x),r.x-=f.y*(y(f.x+.05)-y(f.x-.05))*10;const m=l.z*f.x;if(r.x+=f.z*m-f.x*u(.118,m*m*.147),r.z-=.5*m*f.x,c>0){const w=l.x-c*.19;r.x-=f.y*p*c*(2*a(t)-c*.155*n(t)),r.x-=f.z*.115*.00304*c*(2*a(w)-c*.19*n(w)),r.x-=.45*i(f.x,-1,14.65)*l.y*l.y,r.y+=p*c*c*a(t),r.z+=.115*.00304*c*c*a(w)}return r}const Ut=`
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
`,Zt=`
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
`;function lo(r,f,e){Vt(r),e&&Vt(e,!0);const l=new Le,o=new Le,a=new nt,n=Ma(f,a,l,o,Ut,Zt);a.name="Blue whale • pectoral girdle";const s=new le(r,n);if(r.boundingSphere=new Ze(new Z(1.8,0,0),18.2),a.add(s),e){const g=new ee({colorWrite:!1,uniforms:{swimming:{value:l},wings:{value:o}},vertexShader:Ut+`
        void main(){
          vec2 slope=(bend(position.x+.05)-bend(position.x-.05))*10.;
          ${Zt}
          gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});e.boundingSphere=r.boundingSphere.clone();const x=new le(e,g);x.name="Whale occluder",a.userData.shadowLayer=10,x.layers.set(a.userData.shadowLayer),a.add(x)}const u=Math.PI/180,{sin:i,cos:c,atan2:t}=Math;function p(g,x){const y=Math.max(0,g-16);let m,w,b,v,M;if(y===0)a.position.set(Pe(g,1),Pe(g,2),Pe(g,3)),m=Pe(g,4)*u,w=Pe(g,5)*u,b=Pe(g,6)*u,v=Pe(g,7),M=Pe(g,8);else{const P=y*.185,k=$.smoothstep(y,0,3),h=22.7*c(P),d=14.5*i(P),S=$.smoothstep(y,7.12,16.82),T=$.lerp(-7+(1.19+1.52*i(.31*y))*k,-14.78+.42*i(.27*y),S);a.position.set(22.7*i(P),T,-10.5-14.5*c(P)),w=-Math.PI-t(d,h);const C=$.smoothstep(y,2.9,4.9)*(1-$.smoothstep(y,5.27,6.47));m=$.lerp(c(.31*y)*.127*k,.03*c(.27*y),S)-.044*C-.328*S*(1-S)*4,b=-.14-.24*c(P*2)*k+.19*C,v=.024+k*(Math.min(.068,22.7*14.5/(h*h+d*d)**1.5)-.024),M=.74+.19*i(.38*y)-.11*k}a.rotation.set(b,w,-m,"YZX");const z=r.boundingSphere;a.visible=!x||x.distanceToSquared(a.position)<(164+z.radius+z.center.length())**2;const A=Math.max(0,g-9),j=g*1.83-.72*(A-1.92*(1-Math.exp(-A*.52)));l.set(g,M,v,j),ka(g,o)}return{whale:a,update:p,swimming:l,wings:o}}function Sa(r,f){const e=ut.clone(vt.fog);e.time={value:0},e.patina={value:f};const l=`
    #include <common>
    #include <fog_pars_vertex>
    varying vec3 W;
    uniform float time;
    ${gt}
    void main() {
      W=(modelMatrix*vec4(position,1.)).xyz;
      W.y=seaHeight(W.xz,time)+.005;
      vec4 mvPosition=viewMatrix*vec4(W,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }
  `,o=`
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
  `,a=new ee({uniforms:e,vertexShader:l,fragmentShader:o,transparent:!0,depthWrite:!1,fog:!0}),n=new le(new Ne,a);n.renderOrder=5,r.add(n);let s=!1;return(u,i,c)=>{if(!s&&r.parent){const t=r.parent.getObjectByName("Sea surface");if(t){const{position:p}=t.geometry.attributes,g=t.userData.surfaceIndex,x=m=>Math.abs(p.getX(m)+2)<33&&Math.abs(p.getZ(m)+17)<36,y=[];for(let m=0;m<g.count;m+=3){const w=g.getX(m),b=g.getX(m+1),v=g.getX(m+2);(x(w)||x(b)||x(v))&&y.push(w,b,v)}n.geometry.setAttribute("position",p.clone()),n.geometry.setIndex(y),delete t.userData.surfaceIndex,s=!0}}n.position.z=c+(c<0?34:0),e.time.value=u,n.visible=s&&u<13.95&&i>.01}}const Pa=`
#include <common>
#include <fog_pars_vertex>
uniform float age;
uniform sampler2D patina;
varying vec3 W;
varying vec3 surface;
varying vec2 flow;
varying float nearBore;
${gt}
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
}`,Wa=`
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
}`;function Ht(r,f,e){const l=[],o=[],a=r?132:234;for(let s=f;s<e;s++){const u=(s===2?11:14)*(r?1:2);for(let i=0;i<=u;i++)for(let c=0;c<=a;c++){const t=l.length/3;l.push(-16.5+22.6*c/a,2*i/u-1,s),i&&c&&o.push(t-a-2,t-1,t,t-a-2,t,t-a-1)}}const n=new Ne;return n.setAttribute("position",new me(l,3)),n.setIndex(o),n}function ja(r,f,e){const l=ut.clone(vt.fog);l.patina={value:f},l.age={value:0};const o=new ee({uniforms:l,vertexShader:Pa,fragmentShader:Wa,side:ge,fog:!0,depthWrite:!1,transparent:!0,forceSinglePass:!0});function a(u,i,c){const t=new le(u,o);return t.name=c,t.layers.enable(8),t.frustumCulled=!1,t.renderOrder=i,r.add(t),t}const n=a(Ht(e,0,2),6,"Flank spray"),s=a(Ht(e,2,3),8,"Impact bore");return(u,i)=>{l.age.value=u,n.visible=s.visible=i>0&&u>7.01&&u<10.55}}function Pt(r,f,e,l,o,a=.375){var m;const n=(m=r.index)==null?void 0:m.array,s=n?3:1,u=n?n.length:f.count,i=Math.ceil((l-e)/a),c=new Uint32Array(i+1),t=new Uint8Array(u/s),p=new Uint8Array(u/s);for(let w=0,b=0;w<u;w+=s,b++){let v=1/0,M=-1/0;for(let j=w;j<w+s;j++){const P=n?n[j]:j,k=f.getX(P);v=Math.min(v,k),M=Math.max(M,k+o(f,P))}const z=Math.max(0,Math.floor((v-e-.002)/a)),A=Math.min(i,Math.ceil((M-e+.002)/a));t[b]=z,p[b]=A;for(let j=z;j<A;j++)c[j+1]+=s}for(let w=1;w<=i;w++)c[w]+=c[w-1];const g=f.count<65535?Uint16Array:Uint32Array,x=new g(c[i]),y=c.slice();for(let w=0,b=0;w<u;w+=s,b++)for(let v=t[b];v<p[b];v++)for(let M=w;M<w+s;M++)x[y[v]++]=n?n[M]:M;return r.setIndex(new at(x,1)),w=>{const b=Math.min(i-1,Math.max(0,Math.floor((w-e)/a)));r.setDrawRange(c[b],c[b+1]-c[b])}}const Ta=`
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
`,Ca=`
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
    a*=billow*(shape>1.5?.21*hitGain:.44);
    col=mix(vec3(.15,.31,.39),vec3(.97,1.11,1.18),billow);
  }
  gl_FragColor=vec4(col,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;function Fa(r,f,e,l){const o=[],a=[],n=[];function s(b,v,M,z,A,j,P,k,h,d){o.push(v,M,z),a.push(A,j,P,e()),n.push(b,k,h,d)}for(let b=0;b<(l?480:980);b++){const v=e(),M=b%3!==0,z=e()*6.283,A=.35+(M?2.43:1.54)*e(),j=e();s(1.02+v*1.04,7.39-v*2.06,.52,-10+Math.sin(z)*.14,Math.cos(z)*A-1.97,(M?12.44:9.48)*(.69+.43*j)*(1-.49*v*v),Math.sin(z)*A,(M?1.64:1.03)+.62*e(),M?1.22+1.38*e():.03+.053*e(),M?2:0)}function u(b,v,M,z,A,j){for(let P=0;P<(l?j*.46:j);P++){const k=(e()-.5)*2,h=e()*6.283,d=.3+.7*e(),S=P%4===0?1:0,T=(.45+.55*e())*A,C=.75+.23*Math.cos(k*16.8+h);s(b+k*.26+e()*.47,v+k*z+Math.cos(h)*.81,.11,M+Math.sin(h)*.94,Math.cos(h)*5.06*T-1.13,10.01*T*C*(.46+.54*d),Math.sin(h)*5.87*T,1.4+.6*e(),S?.75+e()*1.22:.024+e()**2*.09,S)}}u(4.31,1.73,-10,2.11,1.21,3290),u(4.7,4.52,-10,1.83,1.22,3770),u(5.43,5.46,-10,2.51,.765,2230);const i=l?74:124;for(let b=0;b<i;b++){const v=(b+e())/i,M=-13.8+17.8*v,z=b%2?1:-1,A=7.1+.42*v,j=(.54+.46*Math.sin(Math.PI*Math.pow(v,.76)))*(1-.51*v**4),k=-10+z*(1.08+.71*j),h=z*(4.35+2.68*e())*(z<0?1.18:.94),d=3.24*(2*v-1)-.71+2.78*(e()-.5)+4.8*v*v,S=(10.22+4.28*e())*j;for(let C=l?1:0;C<3;C++){const _=C===2;s(A+(_?1.26:.11)+.32*e(),M+(_?.73*d:0),.16,k+(_?h*(.38+.86*e()):0),d*.81,S*(_?.29:.52+.46*e()),h*.91,(_?1.52:2.26)+.51*e(),1.64+2.3*e(),5)}const T=l?5:7;for(let C=0;C<T;C++){const _=S*(.41+.57*C/T+.14*e());s(A+.15*e(),M+.36*(e()-.5),.09,k,d+.93*(e()-.5),_,h+1.41*(e()-.5),1.68+.42*e(),1.14+1.67*e(),4)}for(let C=0;C<(l?16:27);C++){const _=e();s(A+.17*e(),M+.41*(e()-.5),.1,k+.21*(e()-.5),d+(e()-.5)*(1.72+1.92*_),S*(.84+.34*e()),h+(e()-.5)*(1.4+1.86*_),1.9+.52*e(),.061+.189*_*_,3)}for(let C=0;C<4;C++)s(A+1.08+.44*e(),M+.73*d+.61*e(),.19,k+.83*h,d*.28,1.87+3.11*e(),h*.74,.68+.37*e(),.73+1.13*e(),6)}for(let b=0;b<(l?540:1170);b++){const v=.01+3.16*e(),M=e(),z=b%3?1:-1,A=.33+.71*e();s(v,7.81-2.14*v+8.8*M,.06,-10+z*(1.13+.47*M),1.3*A-1.1,A*(1.15+2.3*(1-M)),z*A*1.53,.53+e()*.26,b%5?.026+e()*.046:.38+e()*.36,b%5?0:1)}for(let b=0;b<(l?35:58);b++){const v=2*e()-1,M=-6.91+v*3.2,z=-16.68+1.1*(e()-.5),A=8.19+.15*e()+.09*v,j=(6.02+2.32*e())*(1-.51*v*v),P=v*1.79-1.55+.81*e();for(let k=0;k<12;k++){const h=k>5;s(A+.17*e(),M+.58*(e()-.5),.21,z+.67*(e()-.5),P+(e()-.5)*1.71,j*(h?.85+.36*e():.47+.55*e()),-.73+3.06*e(),1.22+.52*e(),h?.063+.121*e():.85+1.09*e(),h?3:6)}}u(6.78,9.84,-10,1.25,.46,500),u(7.41,8.54,-10,1.74,.61,720);const c=new Ne;c.setAttribute("position",new me(o,3)),c.setAttribute("impulse",new me(a,4)),c.setAttribute("life",new me(n,4));const t=l&&Pt(c,c.attributes.life,0,10.4,(b,v)=>b.getY(v)),p=ut.clone(vt.fog);p.patina={value:f},p.hitGain={value:l?1:.74},p.age={value:0},p.pixel={value:800};const g=new ee({vertexShader:Ta,fragmentShader:Ca,uniforms:p,fog:!0,depthWrite:!1,transparent:!0}),x=new Tt(c,g);x.layers.enable(8),x.renderOrder=7,x.frustumCulled=!1,x.onBeforeRender=(b,v,M)=>{const z=b.getCurrentViewport(y);p.pixel.value=Math.max(1,z.w)*.5*M.projectionMatrix.elements[5]};const y=new Le;r.add(x);const m=Sa(r,f),w=ja(r,f,l);return{update(b,v){p.age.value=b,x.visible=b<10.4&&v.position.y>-.26,t&&x.visible&&t(b),m(b,v.position.y,v.position.z),w(b,v.position.y)}}}const Ba=`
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
`,Da=`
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
`;function qa(r,f){var i;const{uv:e,position:l,normal:o,color:a}=r.attributes,n=r.index.array,s=[],u=Uint16Array.from({length:e.count},(c,t)=>t);if(f){const c=Array.from({length:8},()=>[]);for(let t=0;t<e.count;t++){if(Math.abs(e.getY(t)-7)>.1)continue;const p=Math.round(e.getX(t)*7);(i=c[p])==null||i.push(t)}if(c.every(t=>t.length===8)){for(const t of[0,7]){const p=c[t],g=p[0],x=new Z;for(const y of p)u[y]=g,x.x+=a.getX(y)/8,x.y+=a.getY(y)/8,x.z+=a.getZ(y)/8;l.setXYZ(g,l.getX(g),0,0),o.setXYZ(g,t===0?-1:1,0,0),a.setXYZ(g,x.x,x.y,x.z)}for(const t of[3,5])for(const p of c[t]){let g=-1/0;for(const x of c[t+1]){const y=l.getY(p)*l.getY(x)+l.getZ(p)*l.getZ(x)/.2116;y>g&&(u[p]=x,g=y)}}}}for(let c=0;c<n.length;c+=3){const t=u[n[c]],p=u[n[c+1]],g=u[n[c+2]];t===p||t===g||p===g||Math.abs(e.getY(t)-8)<.5||s.push(t,p,g)}r.setIndex(s)}function Gt(r,f,e,l){return(r-e.x)**2+(f-e.z)**2<l*l}function _a(r){const f=r.instanceMatrix.setUsage(ve),e=f.array.slice(),l=new Int32Array(r.count).fill(-1),{sin:o,cos:a,abs:n}=Math;return(s,u,i,c,t,p)=>{let g=0,x=!1;const y=e[4]*(s-16);for(let m=0;m<e.length;m+=16){const w=e[m+5]+y+e[m],b=n(e[m+10])+e[m+2],v=n(e[m+11]),M=b*o(w),z=v*b*a(w),A=e[m+6],j=e[m+12]+e[m+3]*M-e[m+7]*z,P=e[m+14]+e[m+7]*M+e[m+3]*z;let k=1.48+.126*n(b)+n(y)*1e-5+(i<4.52?3.53:0);if(c.visible&&Gt(j,P,c.position,34+k)&&(k+=4.82),t)for(let T=0;T<t.length;T++)Gt(j,P,t[T].position,5.81+k)&&(k+=3.21);const h=j-u.x,d=P-u.z,S=h*h+d*d;if(!(S>(k+32.1+29*A)**2)){if(p&&S>(k+11.1)**2){const T=e[m+13]-1.3*n(e[m+1])-1.38*e[m+15]-1.6,C=k+A;let _=!1;for(let W=0;W<6;W++){const F=p[W],I=F.normal,q=I.y>=0?-1.65:T;if(I.x*j+I.y*q+I.z*P+F.constant<-C){_=!0;break}}if(_)continue}if(l[g]!==m){l[g]=m,x=!0;for(let T=0;T<16;T++)f.array[g*16+T]=e[m+T]}g++}}x&&(f.needsUpdate=!0),r.count=g,r.visible=g>0}}function La(r,f,e,l){for(const g of["Sardine","Amberjack","Anthias"])qa(f[g],l==="low");const o=new Ie,a=new ie,n=ut.clone(vt.fog);Object.assign(n,{terrain:{value:null},mapFrame:{value:new Le},hasTerrain:{value:!1},gliderA:{value:new Z(0,200,0)},gliderB:{value:new Z(0,200,0)},gliderC:{value:new Z(0,200,0)},now:{value:0},pulse:{value:1e3},eye:{value:new Z},echo:{value:new Z},whaleA:{value:new Z},whaleB:{value:new Z},presence:{value:0},whaleTurn:{value:new Z},whaleTail:{value:new Z}});const s=new ee({uniforms:n,vertexShader:Ba,fragmentShader:Da,defines:l==="low"?{SHOAL_LOW:1}:{},vertexColors:!0,side:ge,fog:!0});l==="low"&&(n.halfHeight={value:195},s.onBeforeRender=g=>{const x=g.getRenderTarget();n.halfHeight.value=Math.max(1,((x==null?void 0:x.height)??g.domElement.height)*.5)});const u=[],i=new ie,c=l==="low"?.38:l==="mid"?.67:1;function t(g,x,y,m,w,b,v,M,z,A,j,P,k,h){const d=Math.max(7,Math.round(x*c)),S=new _e(f[g],s,d);S.name=g+" · shoal";const T=b*1.34+h+Math.abs(k)*1.4+(j<0?12:6);S.boundingSphere=new Ze(new Z(y,m,w),T);const C=Math.min(.38*b,h*1.2),_=ce(qe(w));let W,F,I,q;for(let R=0;R<x;R++){if(R%6===0){const O=e()+e()-1,E=e()*6.2832,V=Math.sqrt(e()*(1-.61*O*O));W=O*A,F=h*V*Math.sin(E),I=C*V*Math.cos(E),q=e()*6.2832}const B=W+(.73*(R%3-1)+e()+e()-1)*z*1.57/b,N=F+((R%6<3?-.33:.33)+e()-.5)*z*1.46,D=I+(e()-.5)*z*2.35,L=m+N>_?b:-b;i.set(B,M,e()*6.28,y,N,v,q,m,D,(.76+.41*e())*z,L,w,Math.cos(P),Math.sin(P),j,k),R<d&&S.setMatrixAt(R,i)}r.add(S),S.boundingSphere.radius=T+9,u.push({mesh:S,radius:T+9,size:z,compact:l==="low"&&_a(S)})}t("Sardine",266,12,-5.7,-16,6.2,-.62,.222,.51,2.03,.84,.65,1.49,1.63),t("Amberjack",27,-10,-9.6,-14,9.5,1.32,-.163,.91,1.53,.71,-.41,1.27,1.22),t("Anthias",43,-16,-14.4,-27,4.2,.36,.166,.32,2.27,.75,1.14,.62,.69),t("Sardine",534,3,-13.95,-44,6.4,1.38,-.195,.54,2.13,.81,-.63,1.77,1.85),t("Amberjack",45,18,-12.7,-38,13.1,.71,.124,.85,1.41,.72,1.87,1.92,1.62),t("Anthias",46,16,-17.8,-48,3.1,-2.31,-.259,.365,2.42,-.67,.56,1.21,.92),t("Amberjack",56,-17,-18.2,-64,11,.1,-.165,.89,1.89,.68,.39,3.55,2.19),t("Sardine",414,21,-16.3,-73,9.5,3.89,.162,.54,2.43,.84,.11,1.36,1.81),t("Anthias",73,33,-18,-81,5.2,.42,-.261,.336,2.27,.88,-.04,1.51,1.08),t("Amberjack",31,13,-20.8,-98,13.6,1.45,-.142,.95,1.77,.69,1.21,2.41,2.16),t("Sardine",620,17,-26.9,-104,8.3,-3.89,.191,.58,1.52,.83,.18,2.21,2.43),t("Amberjack",67,28,-34.1,-121,14.4,-1.47,.139,.971,2.36,.62,-.36,2.93,2.17),t("Amberjack",69,-5,-52.1,-149,10.6,.41,.185,1.01,1.91,.83,.21,2.03,2.47),t("Amberjack",24,-9,-59.7,-171,17,1.03,-.126,1.12,1.64,.8,-1.55,2.31,1.44),t("Anthias",44,-5,-18.7,-33,2.7,-.91,-.24,.36,1.47,-.81,-.64,.49,.76),t("Anthias",62,4,-22.1,-64,3.2,.37,-.232,.39,1.85,-.79,.13,.59,1.1),t("Anthias",43,22,-24.5,-85,3.48,1.4,.25,.38,1.92,-.79,.23,.85,.84),t("Amberjack",54,6,-42.6,-134,10.3,-4.52,.164,.96,1.42,.64,.15,2.26,1.57),t("Amberjack",19,-11,-78.3,-181,13.4,2.5,-.15,.91,1.24,.75,.93,2.1,1.7);function p(g,x,y,{whale:m,swimming:w},b,v){n.now.value=g,y<n.pulse.value&&n.echo.value.copy(x),n.pulse.value=y??1e3,n.eye.value.copy(x),n.presence.value=+m.visible,n.whaleA.value.set(-9.5,0,0).applyQuaternion(m.quaternion).add(m.position),n.whaleB.value.set(13,0,0).applyQuaternion(m.quaternion).add(m.position);const M=(w==null?void 0:w.z)??.03,z=w?1.74*Math.sin(w.w-2.635)*w.y:0;n.whaleTurn.value.set(0,0,-.5*M).applyQuaternion(m.quaternion),n.whaleTail.value.set(0,z,0).applyQuaternion(m.quaternion),b&&(n.gliderA.value=b[0].position,n.gliderB.value=b[1].position,n.gliderC.value=b[2].position);const A=l==="low"&&(v==null?void 0:v.projectionMatrix)&&o.setFromProjectionMatrix(a.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)).planes;for(const{mesh:j,radius:P,size:k,compact:h}of u){const d=x.distanceToSquared(j.boundingSphere.center);j.visible=x.y<.92&&d<(P+34+k*1.18*29)**2,j.visible&&h&&h(g,x,y,m,b,A)}}return{update:p,setTerrain(g){n.terrain.value=g,n.mapFrame.value=g.userData.origin,n.hasTerrain.value=!0}}}const Na=`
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
}`,Ia=`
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
}`;function Ra(r,f,e){const{sin:l,cos:o,atan2:a,hypot:n}=Math;f.computeBoundingSphere(),f.boundingSphere.radius+=.42;const s=[[9,-15.97,-58,12.7,3.6,0,.124,1,.21],[11,-8.26,-64,12.7,4.6,-.93,.124,.82,-.16],[16,-23.16,-113,15.6,5.4,2.94,-.109,.93,.19]],u=s.map((g,x)=>{const y=new ee({uniforms:{beat:{value:0},marking:{value:x*.39},grain:{value:e}},vertexColors:!0,vertexShader:Na,fragmentShader:Ia}),m=new le(f,y);return m.name="Mobula "+(x+1),m.scale.setScalar(g[7]),r.add(m),m});let i=1e3;const c=new Z,t=$.smoothstep;function p(g,x,y,m){y<i&&c.copy(x),i=y;for(let w=0;w<s.length;w++){const[b,v,M,z,A,j,P,k,h]=s[w],d=u[w],S=j+(g-28.6)*P,T=g*(1.61+.087*w)+3.51*w,C=-z*P*o(S),_=-A*P*l(S),W=a(_,-C);d.position.set(b-z*l(S),v+.25*l(S+.27)-.082*l(T),M+A*o(S));const F=m==null?void 0:m.userData.at;if(F){let L=-1/0;for(let E=-2;E<=2;E++){const V=1.4*k*E;L=Math.max(L,F(d.position.x+V*l(W),d.position.z+V*o(W))+(.92+.64*Math.abs(V)))}const O=L-d.position.y;d.position.y+=.5*(O+Math.sqrt(O*O+.64))}const I=x.distanceTo(d.position),q=1-t(I,2.1,8.3),R=y-c.distanceTo(d.position)/23,B=t(R,.11,.65)*(1-t(R,.68,2.9))*(1-t(I,8,27)),N=Math.tanh(.72*((x.x-d.position.x)*l(W)+(x.z-d.position.z)*o(W))),D=(.17*q+.11*B)*N;d.visible=x.y<.92&&I<164+k*(f.boundingSphere.radius+f.boundingSphere.center.length()),d.rotation.set(h*o(S)+.067*l(T*.69)+D,W,-a(.25*P*o(S+.27),n(C,_))+.036*o(T),"YZX"),d.material.uniforms.beat.value=T+.38*B+.24*q}return u}return p}const ae=192,Xe=252,tt=22;function Ea(r,f){const e=new Float32Array(ae*Xe);for(let s=0;s<Xe;s++)for(let u=0;u<ae;u++)e[s*ae+u]=f.bed(u-ae/2,tt-s);const l=new ie,o=new Ve;r.updateMatrixWorld(!0),r.traverse(s=>{if(!(!s.isInstancedMesh||!/^(Atoll|Ledge|Fan|Meadow|Elk|Plates|Sponges)/.test(s.name))){s.geometry.boundingBox||s.geometry.computeBoundingBox();for(let u=0;u<s.count;u++){s.getMatrixAt(u,l),o.copy(s.geometry.boundingBox).applyMatrix4(l.premultiply(s.matrixWorld));const i=Math.max(0,Math.floor(ae/2+o.min.x)),c=Math.min(ae-1,Math.ceil(ae/2+o.max.x)),t=Math.max(0,Math.floor(tt-o.max.z)),p=Math.min(Xe-1,Math.ceil(tt-o.min.z));for(let g=t;g<=p;g++)for(let x=i;x<=c;x++){const y=x+g*ae;e[y]=Math.max(e[y],o.max.y)}}}});for(let s=0;s<e.length;s++)s>=ae&&(e[s]=Math.max(e[s],e[s-ae]-.86)),s%ae&&(e[s]=Math.max(e[s],e[s-1]-.86));for(let s=e.length-1;s>=0;s--)s+ae<e.length&&(e[s]=Math.max(e[s],e[s+ae]-.86)),(s+1)%ae&&(e[s]=Math.max(e[s],e[s+1]-.86));const a=Uint8Array.from(e,s=>Math.min(255,Math.max(0,Math.floor(-s*2)))),n=new we(a,ae,Xe,Ue);return n.magFilter=n.minFilter=be,n.userData.origin=new Le(ae/2+.5,tt+.5,1/ae,1/Xe),n.userData.at=(s,u)=>{const i=$.clamp(s+ae/2,0,ae-1.01),c=$.clamp(tt-u,0,Xe-1.01),t=Math.floor(i),p=Math.floor(c),g=p*ae+t;return-.5*$.lerp($.lerp(a[g],a[g+1],i-t),$.lerp(a[g+ae],a[g+1+ae],i-t),c-p)},n.needsUpdate=!0,n}function Oa(r,f,e,l=!1){const o=f.children[0].geometry,{position:a,normal:n,uv:s}=o.attributes,u=[],i=[],c=[],t=new Map;for(let B=0;B<a.count;B++){const N=s.getX(B),D=s.getY(B),L=a.getX(B);Math.abs(D-1)<.05&&N>.29&&a.getZ(B)<0&&n.getY(B)<.46&&c.push(B),!(D>.05||L<-9.8)&&(L<-.47&&N>.466&&N<.636&&u.push(B),L<-.81&&N>.263&&N<.54&&(t.has(L)||t.set(L,[]),t.get(L).push(B)),L>-5.7&&L<2.71&&N>.751&&i.push(B))}const p=lo(o,e),g=[],x=[],y=[],m=3.95,w=1/42;for(let B=0;B<165;B++)p.update(m+w*B),p.whale.updateMatrix(),g.push(p.whale.matrix.clone()),x.push(p.swimming.clone()),y.push(p.wings.clone());p.whale.children[0].material.dispose();let b=6803;const v=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,M={pos:[],speed:[],data:[]},z={pos:[],speed:[],data:[]},A=[],j=new Z,P=new Z,k=new Z,h=new Z;function d(B,N,D){return Aa(B,j,D,x[N],y[N]).applyMatrix4(g[N])}for(let B=0;B<414;B++){const N=B<163?u:B<339?i:c,D=N===i,L=N===c,O=N[Math.floor(v()*N.length)],E=L?s.getX(O):0;j.fromBufferAttribute(a,O);let V=1;for(;V<99&&d(P,V,E).y<.19;)V++;if(V===99)continue;const H=v(),U=L?Math.max(V+1,Math.floor(54+H**1.24*55+7*E)):V+Math.floor(1+H**1.34*34),K=7+Math.floor(v()*11),te=(.021+.113*v()**2)*(D?1.16:L?.49:.91),Q=(D?.11:.84)+v()*.87,ne=(v()-.17)*(D?2.85:.75),se=v(),xe=M.pos.length/3;for(let re=0;re<=K;re++){const Te=U+re,Ce=re/K,He=m+Te*w;d(P,Te,E),d(h,Te-1,E),d(k,Te+1,E),h.subVectors(k,h).multiplyScalar(.5/w),h.x=(D?.17:.79)*h.x+.33*Math.sin(4.9*Ce+se*15)+(D?se*1.37:L?.45*E:0),h.y=(D?.84:L?.81:.48)*h.y-Q*(L?.43:1)-.29*Ce,h.z=L?.83*h.z-.41-ne:.74*h.z+ne;const Ge=te*(.52+v()*.46)*Math.sin(.04+3.06*Ce);for(const ue of[-1,1])M.pos.push(P.x+ue*Ge,P.y,P.z),M.speed.push(h.x-.048*ue,h.y,h.z+.075*ue),M.data.push(He,ue,Ce,se);const Me=xe+2*re;re>0&&A.push(Me-2,Me-1,Me,Me,Me-1,Me+1);for(let ue=0;ue<2;ue++)z.pos.push(P.x+Ge*(2*v()-1),P.y,P.z),z.speed.push(h.x+(v()-.5)*1.96,h.y+1.21-v()*2.14,h.z+(v()-.5)*1.58),z.data.push(He,(.011+.034*v())*(L?.81:1),v(),v()**(L?.58:1))}}const S=72;let T=!0,C=-1/0;for(const[B,N]of[...t].sort(([D],[L])=>D-L)){if(B-C<.119)continue;C=B;let D=0;for(let L=0;L<S;L++){const O=L*2+8,E=m+w*O,V=g[O];let H=1/0;for(const K of N)P.fromBufferAttribute(a,K).applyMatrix4(V),P.y<H&&(H=P.y,j.fromBufferAttribute(a,K));d(P,O,0),!D&&P.y>.02&&(D=E),d(h,O-1,0),d(k,O+1,0),h.subVectors(k,h).multiplyScalar(.5/w),h.x=.93*h.x+.22*Math.sin(2.3*B+2.84*E),h.y=Math.min(h.y*.45,h.y)-.73+.15*Math.sin(3.76*B),h.z+=.34*Math.sin(2.9*B+1.37*E);const U=M.pos.length/3;if(M.pos.push(P.x,P.y-.007,P.z),M.speed.push(h.x,h.y,h.z),M.data.push(E,B,E,-1-(D?E-D:0)),!T&&L>0&&A.push(U-1-S,U-S,U-1,U-1,U-S,U),D&&E-D<1.66)for(let K=0;K<2;K++)z.pos.push(P.x+.23*(v()-.5),P.y,P.z),z.speed.push(h.x+.99*(v()-.6),h.y+.63-1.74*v(),h.z+.92*(v()-.5)),z.data.push(E,.009+.033*v(),v(),v())}T=!1}const _={time:{value:0},grain:{value:e},viewport:{value:new Le(0,0,844,390)}};function W(B,N){const D=new Ne;D.setAttribute("position",new me(B.pos,3)),D.setAttribute("velocity",new me(B.speed,3)),D.setAttribute("release",new me(B.data,4)),N||D.setIndex(A);const L=new ee({uniforms:_,defines:N?{BEADS:1}:{},transparent:!0,depthWrite:!1,side:ge,vertexShader:`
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
      `});L.forceSinglePass=!0;const O=N?new Tt(D,L):new le(D,L);return N&&(O.onBeforeRender=E=>E.getCurrentViewport(_.viewport.value)),O.name=N?"Shedding droplets":"Gravity runoff",O.frustumCulled=!1,O.renderOrder=N?7:6,r.add(O),O}const F=W(M,!1),I=W(z,!0),q=l&&Pt(F.geometry,F.geometry.attributes.release,m,8.55,(B,N)=>B.getW(N)<0?1.23:.72),R=l&&Pt(I.geometry,I.geometry.attributes.release,m,8.55,()=>1.22);return B=>{_.time.value=B,F.visible=I.visible=B>m&&B<8.55,l&&F.visible&&(q(B),R(B))}}function Wt(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function Xa(){const f=new Uint8Array(262144),e=Wt(77369);for(let o=0;o<4;o++){const a=8<<o,n=Float32Array.from({length:a*a},e),s=(i,c)=>n[i%a+a*(c%a)],u=i=>i*i*(3-2*i);for(let i=0;i<256;i++){const c=i*a/256,t=Math.floor(c),p=u(c-t);for(let g=0;g<256;g++){const x=g*a/256,y=Math.floor(x),m=u(x-y),w=(1-p)*((1-m)*s(y,t)+m*s(y+1,t))+p*((1-m)*s(y,t+1)+m*s(y+1,t+1));f[4*(i*256+g)+o]=255*w}}}const l=new we(f,256,256);return l.wrapS=l.wrapT=mt,l.magFilter=be,l.minFilter=to,l.generateMipmaps=!0,l.needsUpdate=!0,l}async function Ya({scene:r,asset:f,tier:e}){const l=await new rt().loadAsync(f("deepseek/life/pelagic.glb")),o={};l.scene.traverse(M=>{M.isMesh&&(o[M.name]=M.geometry,M.material.dispose())});const a=e==="low",n=new nt;n.name="Open water";const s=Xa(),u=lo(o.Musculus,s,a?o.MusculusShade:null),i=Oa(n,u.whale,s,a),c=Fa(n,s,Wt(1752),a),t=La(n,o,Wt(6013),e),p=Ra(n,o.Birostris,s);n.add(u.whale),r.add(n);let g;function x(M){g==null||g.dispose(),g=Ea(r,M),t.setTerrain(g)}let y=-1/0,m=1e3,w=-1/0;function b({t:M,intro:z,camera:A,position:j,ping:P=1e3}){const k=z<16?z:Math.max(16,M);M<w&&(y=-1/0,m=1e3),P<m&&P<4.52&&M-y>=4.52&&(y=M-P),m=P,w=M;const h=Math.min(1e3,M-y);u.update(k,j),i(k),c.update(k,A),t.update(M,j,h,u,p(M,j,h,g),A)}function v(){n.removeFromParent(),g==null||g.dispose();const M=new Set([...Object.values(o),s]);n.traverse(z=>{z.isInstancedMesh&&z.dispose(),z.geometry&&M.add(z.geometry),z.material&&M.add(z.material)});for(const z of M)z.dispose()}return{whale:u.whale,update:b,dispose:v,setTerrain:x}}function Va(r){let f,e,l,o,a,n,s,u,i,c,t,p;const g=[],x=new Set;function y(A,j=1){const P=f.createGain();return P.gain.value=j,P.connect(A),g.push(P),P}function m(A){return x.add(A),A.onended=()=>{x.delete(A),A.disconnect()},A}function w(){if(f||!r.unlocked)return;f=r.context,i=y(r.bus("ambience")),u=y(r.bus("sfx")),n=f.createDelay(3),n.delayTime.value=1.32,g.push(n),s=y(n,.38),n.connect(i);const A=f.createBiquadFilter();A.frequency.value=640,g.push(A),n.connect(A),A.connect(y(n,.56));const j=f.createBuffer(1,f.sampleRate*7,f.sampleRate),P=j.getChannelData(0);let k=0;for(let S=0;S<P.length;S++)k=.67*k+.33*(Math.random()-.5),P[S]=k;p=j;const h=m(f.createBufferSource());h.buffer=j,h.loop=!0,l=f.createBiquadFilter(),l.frequency.value=1540,g.push(l),e=y(i,0),h.connect(l).connect(e),h.start(),o=y(i,0),a=m(f.createOscillator()),a.type="triangle",a.connect(o),a.start();const d=m(f.createBufferSource());d.buffer=j,d.loop=!0,d.playbackRate.value=.83,t=f.createBiquadFilter(),t.type="bandpass",t.Q.value=.8,t.frequency.value=300,g.push(t),c=y(u,0),d.connect(t).connect(c),d.start()}function b(A,j,P,k,h=0,d=.016){if(!f)return;const S=m(f.createOscillator()),T=f.createGain(),C=f.currentTime+h;S.frequency.setValueAtTime(A,C),S.frequency.exponentialRampToValueAtTime(j,C+P*.82),T.gain.setValueAtTime(1e-5,C),T.gain.linearRampToValueAtTime(k,C+d),T.gain.exponentialRampToValueAtTime(1e-5,C+P),S.connect(T),T.connect(u),T.connect(s),S.start(C),S.stop(C+P+.03)}function v(A=1){for(const[j,P,k,h]of[[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]])for(const[d,S]of[[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]])b(P*d,k*d,h,S*A,j,.68+d*.09)}function M(A,j,P,k,h,d,S,T,C,_){var N;const W=f.currentTime+A,F=W+C,I=m(f.createBufferSource()),q=f.createGain(),R=f.createBiquadFilter(),B=(N=f.createStereoPanner)==null?void 0:N.call(f);I.buffer=p,R.type="bandpass",R.Q.value=d,R.frequency.setValueAtTime(k,W),R.frequency.exponentialRampToValueAtTime(h,F),q.gain.setValueAtTime(0,W),q.gain.linearRampToValueAtTime(P,W+S),q.gain.linearRampToValueAtTime(.68*P,W+T),q.gain.exponentialRampToValueAtTime(.001,F),I.connect(R).connect(q),B?(B.pan.value=_,q.connect(B).connect(u)):q.connect(u),I.start(W,j,C)}function z(A,j,P,k=0){if(w(),!f)return;const h=f.currentTime;l.frequency.setTargetAtTime(2120-1940*j,h,.14),e.gain.setTargetAtTime((.217-.083*j)*(.78+.2*Math.sin(A*1.22)+.13*Math.cos(A*.61)),h,.23),o.gain.setTargetAtTime((.004+.026*P+.02*k)*j,h,.15),a.frequency.setTargetAtTime(48+P*34+k*22+1.2*Math.sin(A*11),h,.13),c.gain.setTargetAtTime(.62*k*k*j,h,.08),t.frequency.setTargetAtTime(260+900*k,h,.1)}return{update:z,whale:v,note(A){b(A,A*1.001,1.2,.024),b(A*2.01,A*2,1.5,.006)},ping(){b(1060,822,2.33,.049),b(533,412,1.84,.022)},exhale(){f&&(M(0,4.24,.49,1780,850,.84,.095,.38,1.68,.14),M(.08,2.17,1.05,452,212,.91,.13,.46,1.46,.12))},rise(){f&&(M(0,.18,.89,438,241,.7,.16,.47,1.88,-.28),M(.22,3.65,.47,1820,984,.69,.19,.64,2.2,.19),M(.81,1.35,.28,2450,1480,.55,.16,.68,1.72,-.26))},impact(){f&&(M(0,.12,1.77,1330,490,.66,.018,.12,.83,-.34),M(.07,1.14,3.84,258,85,.62,.094,.48,2.51,-.08),M(.17,.7,1.88,743,272,.57,.12,.53,2.05,.28),M(.34,2.2,.68,2890,1210,.72,.26,.94,2.87,-.58),M(.51,3.1,.77,2450,1130,.66,.29,.88,2.8,.64),M(1.13,4,1.12,1350,360,.56,.25,.58,2.52,.05),b(78,38,1.3,.061,.06,.09))},dip(){b(147,36,2.2,.18,0,.09)},pause(A){if(f)for(const j of[i,u])j.gain.setTargetAtTime(+!A,f.currentTime,.05)},dispose(){for(const A of x)A.stop(),A.disconnect();for(const A of g)A.disconnect()}}}const Ua={200:`刚才还看得见红色。
我回头找了两次。
原来会先消失的，也有颜色。`,1e3:`把灯关掉以后，等了一会儿。
有东西慢慢亮起来。
它大概也在等我安静。`,4e3:`今年有几次，朋友问我好不好。
我写了很长一段，又删了。
现在想想，发个「不太好」就够了。`,10909:`到底了。
想了一路，也没想出明年会怎样。
倒是有点想给那个人回个电话。`};function Za(r,f){const e=document.createElement("div");e.className="hide-in-immersive",e.style.cssText="position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000",e.innerHTML=`<div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));top:8%;font:400 11px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:rgba(211,245,255,.82);transition:opacity .65s"></div>
 <div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:calc(84 * var(--vw, 1vw))">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(calc(6 * var(--vw, 1vw)),var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`,r.ui.append(e);const[l,o,a,n]=e.children,[s,u]=o.children,i=document.createElement("button");i.setAttribute("aria-label","悬停观察"),i.style.cssText="position:absolute;right:max(calc(6 * var(--vw,1vw)),var(--safe-right));top:calc(8% - 14px);min-width:56px;height:44px;padding:0;border:0;background:none;color:#e3f9ff;letter-spacing:.15em;font:400 12px var(--sans);text-shadow:0 1px 4px #02263a;pointer-events:none;opacity:0;cursor:pointer;transition:opacity .35s",i.style.touchAction="none";let c=null,t=-1/0;const p=()=>{f(),i.blur()};i.onpointerdown=j=>{j.pointerType==="touch"&&j.isPrimary&&(c={id:j.pointerId,x:j.clientX,y:j.clientY})},i.onpointercancel=()=>{c=null},i.onpointerup=j=>{if(!c||j.pointerId!==c.id)return;const P=c;c=null,t=performance.now(),Math.hypot(j.clientX-P.x,j.clientY-P.y)<14&&p()},i.onclick=j=>{j.detail>0&&performance.now()-t<650||p()},e.append(i);let g=0,x=0,y=0,m=0,w=!1,b=-1,v=0;function M(){u.style.opacity=+w,u.style.transform=w?"none":"translateY(5px)",u.style.display=w?"block":"none"}s.onclick=()=>{w=!w,y=w?17:5,M()};function z(j,P){g=8,y=0,v=j,w=!1,M(),s.textContent="已深度思考（用时 "+Math.max(1,Math.round(P))+" 秒）",u.textContent=Ua[j],a.textContent=j===10909?"奋斗者号　2020.11.10":""}function A(j,P=5){n.textContent=j,x=P}return{think:z,tell:A,reset(){g=x=y=m=0,v=0},update(j,P,k,h=!1){const d=k&&P<10909;i.disabled=!d,i.style.pointerEvents=d?"auto":"none",i.style.opacity=d?h?1:.78:0;const S=h?"继续下潜":"悬停";i.textContent!==S&&(i.textContent=S,i.setAttribute("aria-label",h?S:"悬停观察")),g-=j,x-=j,y-=j,m+=j;const T=Math.round(P);T!==b&&(b=T,m=0,l.textContent="−"+String(T).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" m"),l.style.opacity=k?m>6&&T!==10909?.36:1:0;const C=k&&(g>0||y>0);o.style.opacity=+C,s.style.pointerEvents=C?"auto":"none",a.style.opacity=+(C&&v===10909),n.style.opacity=+(k&&x>0&&!(C&&w))}}}function Ha(r,f,e,l){const{canvas:o}=r,a=new Map;let n=null,s=!1,u=0,i=0,c=0;function t(m){!f()||m.button>0||m.clientX>innerWidth-r.reserved.r&&m.clientY>innerHeight-r.reserved.r||(a.set(m.pointerId,{x:m.clientX,start:m.clientX,y:m.clientY,prevY:m.clientY,time:m.timeStamp,moved:!1}),a.size===2&&(s=!0,n=null,i=0),o.hasPointerCapture(m.pointerId)===!1&&m.isTrusted&&o.setPointerCapture(m.pointerId))}function p(m){const w=a.get(m.pointerId);!w||s||(Math.hypot(m.clientX-w.start,m.clientY-w.y)>7&&(w.moved=!0),w.moved&&(u+=(m.clientX-w.x)*13/innerWidth,c+=(w.prevY-m.clientY)/innerHeight),w.x=m.clientX,w.prevY=m.clientY)}function g(){a.clear(),s=!1,i=0,n=null,u=c=0}function x(m){const w=a.get(m.pointerId);w&&(a.delete(m.pointerId),s?(a.size===1&&m.timeStamp-w.time<370&&l(),a.size||(s=!1)):!w.moved&&m.timeStamp-w.time<300&&(n&&m.timeStamp-n.timeStamp<330?(n=null,l()):n=m),i=0)}const y={pointerdown:t,pointermove:p,pointerup:x,pointercancel:g,lostpointercapture:m=>{a.has(m.pointerId)&&g()}};for(const[m,w]of Object.entries(y))o.addEventListener(m,w);return{cancel:g,dispose(){for(const[m,w]of Object.entries(y))o.removeEventListener(m,w)},read(m){n&&performance.now()-n.timeStamp>335&&(e(n.clientX,n.clientY),n=null),i=a.size===1&&!s&&![...a.values()][0].moved?i+m:0;const b=u,v=c;return u=c=0,{change:b,vertical:v,hold:Math.max(0,i-.21)}}}}const At=[[0,0,1],[3.75,3.65,.81],[4.96,4.49,.86],[5.85,5.38,.93],[6.4,5.75,.35],[7.5,6.04,.225],[8.8,6.34,.248],[9.4,6.63,.84],[10,7.31,1.18],[10.8,8.12,.86],[11.5,8.65,.71],[13.75,10.22,.79],[14.45,10.92,1]];function co(r){for(let f=1;f<At.length;f++){const[e,l,o]=At[f];if(r>e)continue;const[a,n,s]=At[f-1],u=(r-a)/(e-a);return n+(l-n)*u*u*(3-2*u)+(e-a)*u*(1-u)*(s*(1-u)-o*u)}return r-3.53}function $t(r){let f=0,e=19.53;for(let l=0;l<24;l++){const o=(f+e)*.5;co(o)<r?f=o:e=o}return(f+e)*.5}const Ye=[6,42,104,233,640,1350,3e3,5450,7930,9910,10909],Ga={sun:14,water:6,whale:23,twilight:270,sonar:980,jelly:1560,midnight:2600,tree:10909,seabed:10909,landing:10909};function ot(r){const f=je(r)*10,e=Math.min(9,Math.floor(f));return Math.round($.lerp(Ye[e],Ye[e+1],f-e))}function $a(r){const f=Ye.findIndex(e=>e>=r);return f<0?1:f===0?0:(f-1+(r-Ye[f-1])/(Ye[f]-Ye[f-1]))*.1}const We=(...r)=>new Z(...r),ts={id:"deepseek",supportsPreview:!0,async mount(r){var qt;const{params:f}=r,e=new eo,l=new dt(49,1,.08,1280),o={};for(const Y of["time","age","wet","day","progress","wake","lit","ping"])o[Y]={value:0};for(const Y of["beacon","eye","aim","echo"])o[Y]={value:We()};o.lastEcho={value:new Le(0,0,0,100)},r.progress(.08);const[a,n]=await Promise.all([Fo(r,e,o),Ya({scene:e,asset:r.asset,tier:r.quality})]),[s,u]=await Promise.all([na(r,e,a,o),Ko(r,e,a,o)]),i=await Oo(r,e,a,o);(qt=n.setTerrain)==null||qt.call(n,a),r.progress(.7);const c=fa(r,e,o,n.whale),t=xa(r,e,a,o),p=Yo(e,o,r.quality==="low"),g=vo(r.audio,"sea"),x=Va(r.audio),y=Za(r,Te),m=r.settings().reducedMotion,w=We(),b=We(),v=We(),M=l.position,z=new dt,A=We();let j=0,P=r.mode==="preview",k=0,h=0,d=0,S=-1,T=!1,C=!1,_=f.has("time"),W=!0,F=0,I=0,q=0,R=0,B=!0,N=1,D=100,L={},O=0,E=!1,V=0,H=0,U=0,K=0,te=0,Q=0,ne=0,se=0;const xe=Ha(r,()=>!P&&!T&&d>=16,Me,He),re=new le(a.geo("Port"),new ee({vertexColors:!0,uniforms:o,side:ge,vertexShader:`varying vec3 c,n;void main(){
     n=normal;c=color.rgb;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec3 c,n;uniform float day,wake,wet;
   void main(){
     float light=pow(max(0.,dot(normalize(n),normalize(vec3(-.37,.2,.84)))),7.);
     gl_FragColor=vec4(c*vec3(.23,.55,.76)*(.045+light*.52)*(.18+.72*day+.29*wake),smoothstep(0.,.27,wet));
   }`}));re.renderOrder=80,re.material.transparent=!0,re.material.depthFunc=Po,re.material.forceSinglePass=!0,l.add(re),e.add(l);function Te(){P||T||d<16||h>=1||(E=!E,xe.cancel(),R=0,E?(V=M.y,U=Q,K=te,y.tell("已悬停 · 拖动环顾四周",3)):(Q=Math.atan2(Math.sin(Q),Math.cos(Q)),ne=se=0,y.tell("",0)),r.haptic(6))}function Ce(Y){Y.code==="Space"&&!Y.repeat&&Y.target.tagName!=="BUTTON"&&d>=16&&!T&&!P&&h<1&&(Y.preventDefault(),Te())}window.addEventListener("keydown",Ce);function He(){S>=0||(B=!B,r.haptic(7),x.note(B?523:392))}function Ge(){const Y=We().copy(a.heart).project(l);return{x:(1+Y.x)*.5,y:(1-Y.y)*.5}}function Me(Y,G){if(!(S>0)){if(S===0){const oe=Ge();if(Math.hypot(Y-oe.x*innerWidth,G-oe.y*innerHeight)>Math.max(38,innerHeight*.144)){y.tell("轻触树根间的光",3);return}S=.001,B=!1,r.haptic(21),x.note(164.81),D=100,y.tell("",0);return}o.lastEcho.value.copy(o.echo.value).setW(D),D=0,o.echo.value.copy(M),x.ping(),r.haptic(6)}}function ue(Y){const G=Number(f.get("depth")??Ga[Y]??(Number(Y)||0));h=je(Number(f.get("p")??$a(G)));const oe=f.get("time");k=Number(oe??(Y==="tree"?12:0)),d=P?0:Y==="breach"||Y==="surface"||!Y&&!f.has("p")&&!f.has("depth")?Math.min(16,k):16,d===16&&k<16&&(k+=16),j=$t(d),S=h>=1?Y==="tree"?Number(oe??12):0:-1,E=!1,H=0,q=I=F=R=O=0,te=Q=ne=se=0,B=f.get("lamp")!=="0",N=+B,D=Y==="sonar"?1:100,o.lastEcho.value.w=100,C=!1,W=!0,y.reset(),xe.cancel()}function Ct(){const Y=X(8.9,15.99,d),G=X(8.65,14.5,d),oe=m?0:Math.sin(.88*(k-H))*.098,ye=X(.8,1,h),pe=X(3,10,S),de=Be(h)+I*De(h),ze=4-350*h,Ke=Math.max(ce(h),a.bed(de,ze)+3.5);M.set(de*Y+1.1*Math.sin(d*.41)*(1-Y),$.lerp(3.1,Ke,G)+oe*(1-ye),19-15*Y-350*h),E&&(M.y=V);const Re=je(h+.055),Fe=X(.016,.094,h)*(1-X(.73,.855,h)),ho=Math.sin(15*h+.53)*.18+Math.sin(28*h)*.13,mo=(Be(Re)-Be(h))*.62;if(v.set(de+mo+Fe*19*ho,ce(Re)+.55,ze-19.25),v.y+=2*(1-X(0,.05,h))-Fe*(4.4+1.9*Math.cos(18*h-2))*(1-X(.48,.72,h))+1.9*Fe*X(.48,.7,h),h<.09&&(v.x*=X(0,.09,h)),v.lerp(w.copy(a.origin).add(b.set(0,14.54+pe*1.95,0)),X(.7,.983,h)),d<16){const Ee=1-X(8,14,d),ke=X(2.51,5.68,d),Oe=X(6.15,8.64,d),lt=5.4-5.5*ke-7.6*Oe,Je=X(4.41,5.8,d)*(1-X(6.1,7.51,d)),Ae=X(7.24,8.16,d)*(1-X(8.24,10.14,d)),yt=We(lt,.7+2.88*ke-2.82*Oe+.84*Je+1.98*Ae,-10).lerp(We(-9.5,-6,-23),1-Ee);v.lerp(yt,1-X(12,16,d))}if(l.lookAt(v),l.rotation.reorder("YXZ"),l.rotation.y+=Q,l.rotation.x=$.clamp(l.rotation.x+te,-1.49,1.48),l.fov=(d<16?21+11.6*X(2.75,5.41,d)+19.4*X(8,16,d):52)+5*X(.018,.146,h)+6*ye+Math.max(0,1.5-l.aspect)*19,d<12&&M.y>-.6){const Ee=X(2.55,5.94,d),ke=X(6.16,8.56,d),Oe=X(4.36,5.78,d)*(1-X(6.43,7.65,d)),lt=X(6.69,7.53,d)*(1-X(8.38,10.23,d)),Je=X(6.16,7.63,d)*(1-X(8.33,10.5,d)),Ae=M.y>=.6?l:z,yt=m?0:.115*Math.sin(2.11*k)+.06*Math.sin(3.42*k),uo=$.lerp(1.89+yt-.53*Ee+.24*ke,M.y,X(9.78,10.77,d)),ct=X(5.68,6.59,d)*(1-X(6.82,7.82,d)),wt=X(4.09,4.93,d)*(1-X(5.05,5.77,d));Ae.position.set(1.56-6.92*Ee-4.54*ke-2.13*Je,Math.max(.53,uo),-35-3.8*ke-3.65*Je+1.2*Math.sin(.49*k)-6.79*ct-6.81*wt),A.set(6.2-7.82*Ee-5.6*ke-1.11*Je-2.83*X(2.78,4.52,d)*(1-X(4.58,5.95,d)),.08+4.87*Oe+3.54*lt-1.72*X(9.3,11.3,d),-10),A.x+=-.17*ct+2.37*wt-.19*Oe;const _t=X(5.34,5.97,d)*(1-X(6.02,6.59,d));A.x-=.53*_t,A.y+=.41*_t+1.13*ct+2.31*wt-.14*Oe-1.12*X(6.75,7.22,d)*(1-X(7.31,7.92,d)),Ae.lookAt(A),Ae.aspect=l.aspect,Ae.fov=25.6+4.93*Ee-1.83*lt+1.65*ke+13*X(9.38,12.4,d)+Math.max(0,1.95-l.aspect)*19+Math.max(0,2.14-l.aspect)*7*ct,Ae.updateProjectionMatrix(),Ae.updateMatrixWorld()}const xt=.33*Math.tan(l.fov*Math.PI/360);re.position.z=-.33,re.scale.set(l.aspect*xt,xt,xt),l.updateProjectionMatrix(),l.updateMatrixWorld(),o.eye.value.copy(M),l.getWorldDirection(o.aim.value)}function $e(Y=!1){Ct();const G=X(.6,-.6,M.y),oe=1-.837*X(.065,.405,h)-.156*X(.285,.475,h),ye=.14*X(.35,1.8,S)+.86*X(2.35,8.4,S);for(const[ze,Ke]of Object.entries({time:P?d:k,wet:G,day:oe,progress:h,lit:N*G*(1-.8*X(.81,.965,h)),ping:D,wake:ye,age:S<0?-5:S}))o[ze].value=Ke;re.visible=G>0;const pe=M.y,de=G>0&&G<1;if(de&&(M.y=ro(pe),l.updateMatrixWorld()),a.update(l),i.update(l,h,k),M.y<.92)s.update(l,h,k);else for(const ze of s.meshes)ze.visible=!1;u.update(l,h,k),t(k,h,S,l),n.update({t:k,intro:d,progress:h,camera:l,position:M,ping:D}),p(k),de&&(M.y=pe,l.updateMatrixWorld()),L=c.draw(l,Y,z),W=!1}function Ft(Y){if(!P&&d<16&&(j+=Y,Y=co(j)-d),k+=Y,P){d=.37*(1-Math.cos(.93*k));return}const G=d;if(d=Math.min(16,d+Y),G<1.05&&d>=1.05&&x.exhale(),G<4.46&&d>=4.46&&x.rise(),G<1.28&&d>=1.28&&x.whale(.59),G<7.25&&d>=7.25&&(x.impact(),r.haptic(18)),G<11.14&&d>=11.14&&x.dip(),G<16&&d>=16&&y.tell("左右拖动转向 · 长按加速 · 悬停可环顾",4),d<16)return;const{change:oe,hold:ye,vertical:pe}=xe.read(Y),de=ot(h);if(F+=Y,D+=Y,E)H+=Y,U-=oe*.3,K=$.clamp(K+pe*2.12,-1.64,2.08),se=U,ne=K;else if(h<1){q=$.clamp(q+oe*.19,-1,1);const ze=Math.max(5.4,De(h));I+=$.clamp((q-I)*(1-Math.exp(-Y*1.55)),-Y*4.2/ze,Y*4.2/ze),se=$.clamp((I-q)*.39,-.3,.3),ne=$.clamp(ne+(pe||0)*.98,-.39,.49),ne*=Math.exp(-Y*.73);const Ke=(.78+.89*X(0,.9,ye))*(1-.32*X(.82,1,h));R+=(Ke-R)*(1-Math.exp(-Y*2.19)),h=Math.min(1,h+Y*R/64),h===1&&(S=0,R=0,xe.cancel(),O=F,ne=se=0);const Re=ot(h);for(const Fe of[200,1e3,4e3,10909])de<Fe&&Re>=Fe&&y.think(Fe,F);de<71&&Re>=71&&y.tell("轻触发出声呐 · 双击切换探灯",4),de<330&&Re>=330&&x.whale(.48)}else S>2&&(se=$.clamp(se-.13*oe,-.97,.97),ne=$.clamp(ne+(pe||0)*1.4,-.38,.63)),S===0&&F-O>.6&&(y.tell("轻触树根间的光",4),O=F+7),S>0&&(S+=Y,S>=2&&S-Y<2&&x.whale(.37),S>=9&&!C&&!_&&!f.has("time")&&(C=!0,x.note(880),r.complete({id:"marine-snow",name:"一粒海雪",desc:"从海面落了很多年，才到达这里"})));N+=(+B-N)*(1-Math.exp(-Y*4.8)),te+=(ne-te)*(1-Math.exp(-Y*(E?8:3.5))),Q+=(se-Q)*(1-Math.exp(-Y*(E?8:3.5)))}function fo(Y){if(T||_&&!W)return;_||Ft(Y),$e(),y.update(Y,ot(h),!P&&d>=16&&S<=0,E);const G=X(.19,.68,h)*(1-X(1,7.4,S)),oe=.34*X(4,6.8,d)*(1-X(9,14,d));g.update(P?0:.92-oe+.13*X(.18,5,S),G,S>0),P||x.update(k,o.wet.value,R,Math.min(1,Math.abs(I-q)))}function Bt(Y,G){l.aspect=Y/G,c.resize(),W=!0}Bt(r.size.width,r.size.height),r.progress(.77);const po=c.prepare(l);if(r.env.isAndroid&&!r.audio.unlocked)try{r.audio.context}catch{}await po,r.progress(.91);for(const Y of[7.49,11.08])k=d=Y,$e(!0);ue(f.get("act")||""),Ct();const Dt=window.__debug;return window.__debug={...Dt,goto:ue,seek(Y,G,oe,ye){_=!0,k=G,d=Y,j=$t(Y),h=oe,S=ye,W=!0,$e(),y.update(0,ot(h),d>=16&&S<=0)},frame(Y){_=!0,k=Y,W=!0,$e()},resume(){_=!1},toggle:He,tap:Me,stats(){return{depth:d<16?Math.max(0,-M.y):ot(h),p:h,intro:d,opening:d,entry:X(9,16,d),pilot:1,eye:M.toArray(),aim:o.aim.value.toArray(),floor:a.bed(M.x,M.z),heart:Ge(),lamp:N,elapsed:F,finish:S,complete:C,station:E,yaw:Q,pitch:te,move:I*De(h),pulse:D<5?D:-1,quality:r.quality,...L}},step(Y){for(let G=0;G<Math.ceil(Y*30);G++)Ft(Y/Math.ceil(Y*30));$e()},survey(){let Y=1/0;for(let G=0;G<=1e3;G++){const oe=G/1e3,ye=4-350*oe;for(let pe=-6;pe<=6;pe++){const de=Be(oe)+De(oe)*pe/6;Y=Math.min(Y,ce(oe)-.1-a.bed(de,ye))}}return{clearance:Y,ledges:a.ledges.length,...a.checkRoute()}}},r.progress(1),{update:fo,resize:Bt,enter(){P=!1,ue("")},pause(){T=!0,xe.cancel(),x.pause(!0),g.pause(!0)},resume(){T=!1,x.pause(!1),g.pause(!1)},dispose(){o.holdfast.value.dispose(),window.removeEventListener("keydown",Ce),window.__debug=Dt,i.dispose(),s.dispose(),u.dispose(),xe.dispose(),g.dispose(),x.dispose(),n.dispose(),a.dispose(),c.dispose();const Y=new Set;e.traverse(G=>{G.geometry&&Y.add(G.geometry),G.material&&Y.add(G.material),G.isInstancedMesh&&Y.add(G)});for(const G of Y)G.dispose();r.ui.replaceChildren()}}}};export{ts as default};
