import{s as vo}from"./score-D-PluBdD.js";import{c as H,j as Ke,i as nt,p as we,B as _e,M as le,O as xt,l as ze,ar as Je,_ as ke,y as Oe,aC as Ye,K as re,Y as yt,Z as rt,a as te,b as xe,C as Bt,aD as Jt,G as lt,I as Qt,F as fe,v as ut,o as ct,a1 as Dt,aE as Qe,n as Ct,f as G,g as It,H as go,aF as xo,X as eo,ay as yo,t as mt,al as St,u as wo,a4 as bo,s as vt,am as Nt,r as to,aG as oo,z as Mo,q as zo,aH as ko,ag as Ao,k as So,V as Xe,aI as wt,ax as bt,aJ as Po}from"./three--j-7zjwx.js";import{G as ft}from"./GLTFLoader-DRcrD4cr.js";import"./BufferGeometryUtils-BsAezCA2.js";function ao(r,f,e=0){const l=r.attributes.position,o=r.index.array,a=new Map,n=new H,s=new Uint32Array(o.length/3);for(let h=0;h<o.length;h+=3){const u=o[h],w=o[h+1],y=o[h+2],m=Math.floor((l.getX(u)+l.getX(w)+l.getX(y))/(3*f)),x=Math.floor((l.getZ(u)+l.getZ(w)+l.getZ(y))/(3*f)),k=m+x*65536;let g=a.get(k);g||(g={box:new Ke,size:0,visible:!1,slot:a.size},a.set(k,g)),s[h/3]=g.slot,g.size+=3,g.box.expandByPoint(n.fromBufferAttribute(l,u)),g.box.expandByPoint(n.fromBufferAttribute(l,w)),g.box.expandByPoint(n.fromBufferAttribute(l,y))}const v=Array.from(a.values()),i=new o.constructor(o.length);let d=0;for(const h of v)h.box.expandByScalar(e+.04),h.start=h.end=d,d+=h.size;for(let h=0;h<o.length;h+=3){const u=o[h],w=o[h+1],y=o[h+2],m=v[s[h/3]];i[m.end++]=u,i[m.end++]=w,i[m.end++]=y}for(const h of v)h.faces=i.subarray(h.start,h.end);a.clear();const t=new nt(new o.constructor(o.length),1).setUsage(we);return r.setIndex(t),r.setDrawRange(0,0),function(u,w,y){let m=!1;for(const k of v){const g=u.intersectsBox(k.box)&&k.box.distanceToPoint(w)<y;k.visible!==g&&(m=!0,k.visible=g)}if(!m)return;let x=0;for(const k of v)k.visible&&(t.array.set(k.faces,x),x+=k.size);r.setDrawRange(0,x),x&&(t.clearUpdateRanges(),t.addUpdateRange(0,x),t.needsUpdate=!0)}}const qe=r=>Math.min(1,Math.max(0,r));function X(r,f,e){const l=qe((e-r)/(f-r));return l*l*(3-2*l)}function Ne(r){return 7*Math.sin(2*Math.PI*r)+21*Math.sin(2.6*Math.PI*r)*X(.07,.34,r)*(1-X(.72,1,r))+6.9*X(.81,.916,r)*(1-X(.916,1,r))}function Re(r){return(5.4+15*X(.07,.3,r))*(1-X(.78,.982,r))}function he(r){return-6-37*r-120*X(.18,.95,r)}const Ee=r=>qe((4-r)/350);function me(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Wo(r){const f=r.getAttribute("position"),e=r.index.array,l=new Map,o=(a,n)=>Math.floor(a/6)+Math.floor(n/6)*4096;for(let a=0;a<e.length;a+=3){const n=e[a],s=e[a+1],v=e[a+2],i=f.getX(n),d=f.getZ(n),t=f.getX(s),h=f.getZ(s),u=f.getX(v),w=f.getZ(v);for(let y=Math.floor(Math.min(i,t,u)/6);y<=Math.floor(Math.max(i,t,u)/6);y++)for(let m=Math.floor(Math.min(d,h,w)/6);m<=Math.floor(Math.max(d,h,w)/6);m++){const x=y+m*4096;l.has(x)||l.set(x,[]),l.get(x).push(a)}}return(a,n)=>{for(const s of l.get(o(a,n))||[]){const v=e[s],i=e[s+1],d=e[s+2],t=f.getX(v),h=f.getZ(v),u=f.getX(i)-t,w=f.getZ(i)-h,y=f.getX(d)-t,m=f.getZ(d)-h,x=u*m-y*w,k=((a-t)*m-(n-h)*y)/x,g=((n-h)*u-(a-t)*w)/x;if(k>=-1e-6&&g>=-1e-6&&k+g<=1.000001)return(1-k-g)*f.getY(v)+k*f.getY(i)+g*f.getY(d)}throw new Error("Outside survey "+a+","+n)}}const jo=`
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
}`;function Co(){const f=new Uint8Array(65536),e=me(904),l=Float32Array.from(f,e);for(let a=0;a<256;a++)for(let n=0;n<256;n++){let s=0;for(let v=-1;v<=1;v++)for(let i=-1;i<=1;i++)s+=l[(a+i&255)+256*(n+v&255)]*(i?1:2)*(v?1:2);f[a+n*256]=Math.round(qe(.5+(s/16-.5)*1.73)*255)}const o=new ze(f,256,256,Je);return o.wrapS=o.wrapT=yt,o.magFilter=ke,o.minFilter=rt,o.generateMipmaps=!0,o.needsUpdate=!0,o}async function Fo(r,f,e){var q;const{scene:l}=await new ft().loadAsync(r.asset("deepseek/basin.glb")),o=W=>l.getObjectByName(W).geometry,a=Wo(o("Bank"));e.grain={value:Co()},e.meadowShadow={value:null};const n=W=>new te({defines:W,uniforms:e,side:xe,vertexColors:!0,vertexShader:jo,fragmentShader:To}),s=o("Bank"),v=r.quality==="low"?new _e().setIndex(s.index):s;if(v!==s)for(const[W,F]of Object.entries(s.attributes))v.setAttribute(W,F);const i=new le(v,n({BANK:1}));i.name="Basin",f.add(i);const d=r.quality==="low"?ao(i.geometry,32):null,t=n({}),h=n({ANEMONE:1}),u=new Map,w=me(13619),y=new xt,m=r.quality==="low",x=new le(o("Arch"),t);x.name="Basalt bridge",x.position.set(83,a(83,-194)+6,-194),x.rotation.y=-.69,f.add(x);const k=[],g=new Uint8Array(512*1024);function b(W,F,N){const B=(W+128)*2,I=(F+444)*2,R=N*3.01;for(let D=Math.max(0,Math.floor(I-R));D<=Math.min(1023,I+R);D++)for(let _=Math.max(0,Math.floor(B-R));_<=Math.min(511,B+R);_++){const E=D*512+_;g[E]=Math.max(g[E],Math.round(255*qe(1-((_-B)**2+(D-I)**2)/(R*R))))}}const M=new ze(g,512,1024,Je);M.magFilter=M.minFilter=ke,M.needsUpdate=!0,e.shadows={value:M};function A(W,F,N,B,I,R,D,_,E=.1,L=!0){const O=E*(w()-.5),V=w()*6.28,U=E*(w()-.5);if(!L)return;W.startsWith("Ledge")&&b(F,B,I);const Z=W+":"+Math.floor(B/28);u.has(Z)||u.set(Z,{key:W,m:[],colors:[]});const J=u.get(Z);return y.position.set(F,N,B),y.rotation.set(O,V,U),y.scale.set(I,R,D),y.updateMatrix(),J.m.push(y.matrix.clone()),J.colors.push(new Bt(_)),y.matrix}const j=[[-64,-13,24,.63,9],[83,-48,39,2.32,14],[-36,-91,17,-.82,4],[2,-110,32,.45,2],[93,-176,46,-.52,12],[-99,-173,45,1.36,17],[-5,-187,38,2.87,4],[-112,-256,51,.18,19],[61,-246,25,-.7,7],[-14,-300,34,.22,2.3],[117,-332,65,-1.41,18],[-70,-397,44,1.27,11],[15,-435,38,2.55,9],[-143,-46,61,1.23,19],[135,-88,59,.18,22]];for(const[W,F,N,B,I]of j)for(let R=0;R<17;R++){const D=(w()+w()-1)*N,_=(w()-.5)*N*.61,E=W+Math.cos(B)*D-Math.sin(B)*_,L=F+Math.sin(B)*D+Math.cos(B)*_,O=a(E,L),V=I*(.23+.92*w()**2),U=Math.min(-O-2,V*(.46+w()*.74));U<.21||Math.abs(L+16)<23+2*V&&Math.abs(E)<34+2*V||Math.abs(E-Ne(Ee(L)))<Re(Ee(L))+2*V+6&&O+U*1.36>he(Ee(L))-4-V||(A("Ledge"+R%4,E,O-U*.33,L,V,U,V*(.64+w()*.49),16777215,.19),k.push({x:E,y:O,z:L,r:V,h:U}))}const P=me(582914);for(const[W,F,N,B,I,R]of[[-8,-376,6,4,.61,34],[7.6,-379,5,4,.42,30],[11.5,-365,7,3,.86,24],[-15,-368,6,5,.72,23]])for(let D=0;D<R;D++){const _=W+N*(P()+P()-1),E=F+B*(P()+P()-1),L=(.17+.98*P()**2)*I,O=L*(.3+P()*.37);A("Ledge2Far",_,a(_,E)-.17*O,E,L,O,L*(.43+.46*P()),16777215,.31,!m||D%2===0||L>.44)}const z=[];for(const{key:W,m:F,colors:N}of u.values()){const B=W.startsWith("Ledge"),I=new Oe(o(W),B?t:h,F.length);I.name=W,F.forEach((E,L)=>{I.setMatrixAt(L,E),B||I.setColorAt(L,N[L])});const R=o(W),D=((q=l.getObjectByName(W+"Far"))==null?void 0:q.geometry)||R;I.geometry=m||W.endsWith("Far")?D:R,I.computeBoundingBox(),I.computeBoundingSphere();const _=F.map(E=>I.geometry.boundingSphere.clone().applyMatrix4(E));z.push({a:I,near:R,balls:_,m:F,colors:N,stone:B,max:180}),f.add(I)}const p=new H(0,a(0,-382)-.25,-382),c=p.clone().add(new H(0,5.2,1.8));e.beacon.value.copy(c);const S=new Ye,T=new re;function C(){const W=new Jt,F=new Ke,N=new Set,B=new Ke,I=[];for(const{a:R,m:D}of z)for(const _ of D)I.push([R.name,R.geometry,_]);x.updateMatrixWorld(),I.push(["Arch",x.geometry,x.matrixWorld]);for(const[R,D,_]of I){D.boundingBox||D.computeBoundingBox(),B.copy(D.boundingBox).applyMatrix4(_);const E=D.index.array,L=D.attributes.position;for(let O=0;O<=350;O++){const V=O/350,U=4-O;if(U>B.max.z+1.5||U<B.min.z-1.5)continue;const Z=Re(V)+1.5,J=Ne(V),K=he(V);if(F.min.set(J-Z,K-1.5,U-1.5),F.max.set(J+Z,K+1.5,U+1.5),!!F.intersectsBox(B)){for(let ee=0;ee<E.length;ee+=3)if(W.a.fromBufferAttribute(L,E[ee]).applyMatrix4(_),W.b.fromBufferAttribute(L,E[ee+1]).applyMatrix4(_),W.c.fromBufferAttribute(L,E[ee+2]).applyMatrix4(_),F.intersectsTriangle(W)){N.add(R+"@"+O);break}}}}return{objects:I.length,hits:[...N]}}return{shadow:b,bed:a,origin:p,heart:c,geo:o,ledges:k,arch:x,checkRoute:C,update(W){const F=W.position;i.visible=F.y<.92,x.visible=i.visible&&F.distanceTo(x.position)<205,S.setFromProjectionMatrix(T.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse)),i.visible&&d&&d(S,F,F.y<-.6?184:1/0);for(const{a:N,balls:B,m:I,colors:R,stone:D,max:_}of z){if(N.visible=i.visible&&N.boundingBox.distanceToPoint(F)<_,!N.visible)continue;let E=0;for(let L=0;L<B.length;L++){const O=B[L];O.distanceToPoint(F)>_||!S.intersectsSphere(O)||(N.setMatrixAt(E,I[L]),D||N.setColorAt(E,R[L]),E++)}N.visible=E>0,N.count=E,E&&(N.instanceMatrix.needsUpdate=!0,D||(N.instanceColor.needsUpdate=!0))}},dispose(){M.dispose(),e.grain.value.dispose(),l.traverse(W=>{var F,N;(F=W.geometry)==null||F.dispose(),(N=W.material)==null||N.dispose()})}}}const Bo=[[-24,18,18,8,-.43,.81],[8,13,13,5,.62,.52],[31,3,15,10,.88,.61],[-33,-9,20,7,-.7,.62],[-5,-17,16,9,.49,.49],[19,-23,18,6,-.59,.24],[-16,-34,12,7,-.35,.27],[6,-37,17,9,.32,.35],[33,-38,12,6,-.53,.46],[-9,-59,19,8,.5,.14],[20,-63,17,8,-.37,.21],[38,-68,14,7,.75,.51],[-28,-84,15,6,.18,.58],[5,-74,12,5,.12,.19]].map(([r,f,e,l,o,a])=>({x:r,z:f,a:e,b:l,c:Math.cos(o),s:Math.sin(o),broad:a}));function Do(r,f){const e=r+2.73*Math.sin(.28*f+.096*r)+.95*Math.sin(.96*r+.53*f),l=f+2.36*Math.cos(.36*r-.13*f)+.71*Math.cos(.47*r-.63*f);let o=0,a=0;for(const s of Bo){const v=e-s.x,i=l-s.z;if(Math.abs(v)>s.a+2||Math.abs(i)>s.a+2)continue;const d=1-((s.c*v+s.s*i)/s.a)**2-((s.c*i-s.s*v)/s.b)**2;d>o&&(o=d,a=s.broad)}const n=.44*Math.cos(.92*e+.73*l)+.32*Math.cos(.41*e-.67*l)+.24*Math.sin(1.43*e-.98*l);return[X(.13,.81,o+.47*n)*X(-.43,.21,n)*X(0,.36,o),a]}function qo(r,f){const e=f?1024:2048,l=e/128,o=new Uint8Array(e*e),a=new ze(o,e,e,Je);a.magFilter=ke,a.minFilter=rt,a.generateMipmaps=!0,a.needsUpdate=!0,r.meadowShadow={value:a};function n(s,v,i){const d=(64+s)*l-.5,t=(98+v)*l-.5,h=(i*.25+.037)*l;if(!(d<3*h||d>e-3*h||t<3*h||t>e-3*h))for(let u=Math.floor(t-h);u<=t+1.77*h;u++)for(let w=Math.floor(d-h);w<=d+2.19*h;w++){const y=(w-d)/h,m=(u-t)/h,x=Math.max(0,1-y*y-m*m),k=Math.max(0,1-((y-.76)*.78)**2-((m-.32)*.98)**2),g=w+u*e;o[g]=Math.min(232,o[g]+(1-o[g]/240)*(199*x*x+66*k*k))}}return{map:a,root:n}}function _o(r,f,e,l,o){const a=r.geo("Bank"),n=a.index.array,{position:s,color:v}=a.attributes,i=new H,d=new H,t=new H,h=new H,u=new H(-.44,.79,-.435).normalize(),w=f.shadows.value.image,{width:y,height:m}=w,x=me(7503);for(let k=0;k<n.length;k+=3){const g=n[k],b=n[k+1],M=n[k+2];if(i.fromBufferAttribute(s,g),i.z<-102||i.z>40||Math.abs(i.x)>61||i.y<-35)continue;d.fromBufferAttribute(s,b).sub(i),t.fromBufferAttribute(s,M).sub(i),h.crossVectors(d,t);const A=Math.floor(Math.abs(h.y)*5.51+x());h.normalize();const j=X(.85,.99,h.y);if(!j)continue;const P=.49+.51*Math.max(0,h.dot(u));for(let z=0;z<A;z++){let p=x(),c=x();p+c>1&&(p=1-p,c=1-c);const S=i.x+p*d.x+c*t.x,T=i.y+p*d.y+c*t.y,C=i.z+p*d.z+c*t.z;if(T<-30||T>-2)continue;const[q,W]=Do(S,C);if(!q)continue;const F=Math.floor((128+S)*y/256),N=Math.floor((444+C)*m/512),B=w.data[F+N*y]/255;if(B>.21)continue;const I=(1-p-c)*v.getY(g)+p*v.getY(b)+c*v.getY(M),R=(1-p-c)*v.getX(g)+p*v.getX(b)+c*v.getX(M),D=P*X(-30,-23,T)*X(.35,.82,R),_=q*j*X(.18,.74,I)*D*(1-X(.05,.21,B));if(x()>_)continue;const E=x()<W?0:1,L=(E?.56:.43)*(.61+.59*x())*(.69+.37*q),O=x()*6.283,V=x(),U=2+Math.floor(1.9*x());for(let Z=0;Z<U;Z++){const J=Z*(Z%2?1:-1)*(.077+.053*x()),K=S+Math.cos(O+.23*Z)*J,ee=C+Math.sin(O+.23*Z)*J,ie=L*(Z?.52+.41*x():1),se=x();if(e&&(Z===2||Z===1&&se<.62))continue;const ne=Z?r.bed(K,ee):T;l(K,ne-.039,ee,ie,(V+.371*Z)%1,E,D),o(K,ee,ie)}}}}const Lo=[[[1.484,.464,-2.75],[1.088,.75,-2.139],[2.054,.653,-2.123],[1.621,.965,1.916],[-2.778,1.332,-.194],[-1.51,.935,-1.776],[.132,1.244,-1.446],[2.578,.736,1.94],[2.705,.618,-2.164],[-3.157,1.103,-.463]],[[2.232,.714,-1.667],[1.484,.49,-2.75],[2.853,1.259,-.135],[1.088,.63,-2.139],[-2.852,.797,-1.949],[1.941,1.047,-1.188],[-3.4,.865,1.165],[-1.51,.825,-1.776],[.041,.974,2.122],[.132,.967,-1.446]]];function Io(r,f,e){const l=me(7921),o=new H,a=new re;for(const n of r.children){if(!/^Atoll\d+$/.test(n.name))continue;const s=Lo[Number(n.name.slice(5))];if(s){for(let v=0;v<n.count;v++)if(n.getMatrixAt(v,a),!(a.elements[13]<-36))for(const i of s)l()>.38||(o.fromArray(i).applyMatrix4(a),!(o.y<-30||o.y<f.bed(o.x,o.z)+.12)&&e(o.x,o.y,o.z,.25+.28*l(),l(),2,.85))}}}const No=`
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
}`;function Eo(r,f,e,l){const o=new Qt,a=[],n=[],s=l?9:2,v=l?7:3;for(let x=0;x<v;x++)for(let k=0;k<=s;k++){const g=a.length/3;a.push(-1,k/s,x,1,k/s,x),k&&n.push(g-2,g-1,g,g,g-1,g+1)}o.setAttribute("position",new fe(a,3)),o.setIndex(n);const i=r.reduce((x,k)=>x+k.plants.length/4,0),d=(x,k)=>{const g=new ct(new Float32Array(i*k),k);return g.setUsage(we),o.setAttribute(x,g),g},t=d("base",4),h=d("habitat",3),u=e?46:61,w=new te({uniforms:{time:f.time,day:f.day,limit:{value:u},pixel:{value:new ut}},transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:No,fragmentShader:Ro,side:xe,defines:e?{LITE:1}:{}}),y=new le(o,w);y.renderOrder=2,y.name=l?"Reef algae":"Ribbon and thread grass",y.frustumCulled=!1,o.instanceCount=0;const m=new Uint8Array(r.length);return y.visible=!1,{mesh:y,update(x,k){f.pixel&&(w.uniforms.pixel=f.pixel);let g=!1;for(let M=0;M<r.length;M++){const A=r[M],P=A.bounds.distanceToPoint(x)<u&&k.intersectsBox(A.bounds);m[M]!==+P&&(g=!0,m[M]=+P)}if(!g)return;let b=0;for(let M=0;M<r.length;M++)if(m[M]){const A=r[M];t.array.set(A.plants,b*4),h.array.set(A.info,b*3),b+=A.plants.length/4}o.instanceCount=b,y.visible=b>0;for(const M of[t,h])b&&(M.clearUpdateRanges(),M.addUpdateRange(0,b*M.itemSize),M.needsUpdate=!0)}}}async function Oo(r,f,e,l){const o=new lt,a=r.quality==="low",n=[new Map,new Map],s=new H,v=new Ye,i=new re;function d(u,w,y,m,x,k,g){const b=n[k===2?1:0],M=Math.floor(u/6)+256*Math.floor(y/6);b.has(M)||b.set(M,{bounds:new Ke,plants:[],info:[]});const A=b.get(M);A.plants.push(u,w,y,m),A.info.push(x,k,g),A.bounds.expandByPoint(s.set(u,w,y))}const t=qo(l,a);_o(e,l,a,d,t.root),Io(f,e,d);const h=n.map((u,w)=>{const y=Array.from(u.values());for(const x of y)x.bounds.expandByScalar(1.7);const m=Eo(y,l,a,w===1);return o.add(m.mesh),m});return o.name="Shallow meadows",f.add(o),{update(u,w,y){if(o.visible=u.position.y<.92&&u.position.y>-121,!!o.visible){v.setFromProjectionMatrix(i.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(const m of h)m.update(u.position,v)}},dispose(){o.removeFromParent(),t.map.dispose(),o.traverse(u=>{var w,y;(w=u.geometry)==null||w.dispose(),(y=u.material)==null||y.dispose()})}}}const Xo=`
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
}`;function Yo(r,f,e){const l=e?64:102,o=me(7903),a=[],n=[];for(let d=0;d<l;d++){const t=(d+o())/l,h=d%2?-1:1,u=-13.8+17.8*t,w=-10+h*(1.04+o()*2.12),y=.18+.82*Math.sin(Math.PI*t),m=(1.95+3.02*o())*y*(.91+.23*Math.cos(1.22*u+h));for(let x=0;x<(e?16:23);x++){const k=.026+.072*o()**2;a.push(u+1.57*(o()-.5),h,w+1.72*(o()-.5)),n.push(7.1+.42*t+.66*o(),m*(.52+.61*o()),k,o())}}const s=new _e;s.setAttribute("position",new fe(a,3)),s.setAttribute("inlet",new fe(n,4));const v=new te({uniforms:f,transparent:!0,depthWrite:!0,vertexShader:`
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
    }`}),i=new Dt(s,v);return i.frustumCulled=!1,i.renderOrder=6,r.add(i),d=>{i.visible=d>9&&d<16.45}}const Pt=new WeakMap;function so(r,f){return Pt.has(f)||Pt.set(f,new ft().loadAsync(r.asset("deepseek/benthos.glb")).then(({scene:e})=>(e.traverse(l=>{var o;return(o=l.material)==null?void 0:o.dispose()}),e))),Pt.get(f)}const Vo=`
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
}`;function io(r,f,e,l,o,a){const n=me(a?8065:91683),s=["Gorgonian","Vase","Riftia"].map(g=>({name:g,geo:l.getObjectByName(g).geometry.clone(),items:[]})),v=new Jt,i=new H(0,1,0),d=new H,t=new H,h=new xt,u=[];function w(g,b,M,A,j){const{geo:P,items:z}=s[M],p=g.attributes.position,c=g.index.array,S=g.attributes.color,T=g.userData.surveyIndices??c.length;for(let C=0;C<44;C++){const q=Math.floor(n()*T/3)*3;if(!a&&(S.getW(c[q])<.92||p.getY(c[q])>1.94)||(v.a.fromBufferAttribute(p,c[q]).applyMatrix4(b),v.b.fromBufferAttribute(p,c[q+1]).applyMatrix4(b),v.c.fromBufferAttribute(p,c[q+2]).applyMatrix4(b),v.getMidpoint(d),v.getNormal(t),t.y<.08||!M&&t.y>.96)||!a&&v.getArea()<.027||M===2&&p.getY(c[q])>.57)continue;const{x:W,y:F,z:N}=d;if(F-f.bed(W,N)<.19*A||u.some(R=>R.distanceTo(d)<.84*A))continue;h.position.copy(d).addScaledVector(t,-.093*A),h.quaternion.setFromUnitVectors(i,t.lerp(i,M===2?.59:.39).normalize()),h.rotateY(j),h.scale.setScalar(A),h.updateMatrix();const B=P.boundingBox.clone().applyMatrix4(h.matrix).expandByScalar(.07);if(B.max.y>he(Ee(B.min.z-1.8))-3.03||B.min.z<16&&B.max.z>-39&&B.min.x<38&&B.max.x>-38)continue;const I=new Bt;M||I.setRGB(.93,.81+.28*n(),.74+.63*n()),M===1&&I.setRGB(.76,.91,a?2.56:1.23),z.push({m:h.matrix.clone(),tint:I,b:B.expandByScalar(.062).getBoundingSphere(new Qe)}),u.push(d.clone());return}}const y=new te({uniforms:e,vertexShader:Vo,fragmentShader:Uo,side:xe,vertexColors:!0,transparent:!1,forceSinglePass:!0}),m=[];function x(){for(const g of s){const b=g.items.length;if(!b)continue;g.geo.setAttribute("cover",new ct(new Float32Array(b).fill(1),1).setUsage(we));const M=g.mesh=new Oe(g.geo,y,b);M.name="Fan"+g.name,M.frustumCulled=!1,M.instanceMatrix.setUsage(we),g.items.forEach(({m:A,tint:j},P)=>{M.setMatrixAt(P,A),M.setColorAt(P,j)}),M.instanceColor.setUsage(we),r.add(M),m.push(M)}}function k(g,b){for(const{mesh:M,items:A}of s)if(M){M.count=0;for(const{b:j,m:P,tint:z}of A){const p=g.position.distanceTo(j.center),c=Math.min(2.2,j.radius),S=(o?33:43)+c*(o?8:10);p>=S||!b.intersectsSphere(j)||(M.geometry.attributes.cover.setX(M.count,X(S,S-20,p)),M.setMatrixAt(M.count,P),M.setColorAt(M.count++,z))}M.visible=M.count>0,M.visible&&(M.geometry.attributes.cover.needsUpdate=M.instanceColor.needsUpdate=M.instanceMatrix.needsUpdate=!0)}}return{settle:w,finish:x,update:k,meshes:m,dispose(){for(const g of m)r.remove(g),g.dispose();for(const{geo:g}of s)g.dispose();y.dispose()}}}const Zo=`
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
}`;async function Ko(r,f,e,l){const[{scene:o},a]=await Promise.all([new ft().loadAsync(r.asset("deepseek/vents.glb")),so(r,e)]),n=new te({uniforms:l,vertexColors:!0,vertexShader:Zo,fragmentShader:Ho}),s=new te({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:Go,fragmentShader:$o}),v=r.quality==="low",i=me(77053),d=new Map,t=new lt,h=new xt,u=[],w=new H,y=new Map;t.name="Hydrothermal field";const m=io(t,e,l,a,v,!0);f.add(t);function x(c,S,T,C,q,W,F,N=!1){const B=o.getObjectByName(c).geometry;B.boundingBox||B.computeBoundingBox();const I=e.bed(S,T),R=B.boundingBox,D=Math.abs(Math.sin(F))*C*Math.max(-R.min.x,R.max.x)+Math.abs(Math.cos(F))*W*Math.max(-R.min.z,R.max.z),_=he(Ee(T-D-1.8))-I-3.8;if(T>-348&&Math.abs(S)<55+D&&(q=Math.min(q,_/R.max.y)),q<.18)return;h.position.set(S,I,T),h.scale.set(C,q,W),h.rotation.y=F,h.updateMatrix();const E=B.attributes.position;if(!y.has(c)){const O=[],V=c==="Sulfide"?-.18:-.43;for(let U=0;U<E.count;U++)E.getY(U)<V&&O.push(U);y.set(c,O)}let L=0;for(const O of y.get(c))w.fromBufferAttribute(E,O).applyMatrix4(h.matrix),L=Math.max(L,w.y-e.bed(w.x,w.z)+.08);h.position.y-=L,h.updateMatrix(),d.has(c)||d.set(c,[]),d.get(c).push(h.matrix.clone()),N&&q-L>.42&&u.push([S,I+q-L,T,Math.min(16,q*.88+3)]),e.shadow(S,T,Math.max(C,W)*1.19)}function k(c,S,T,C,q=!0){x("Sulfide",c,S,T*.214,T,T*.19,C,q);for(let W=0;W<9;W++){const F=W*2.4+C,N=(.115+.36*i())*T,B=T*(.17+i()**2*.55);x("Spire",c+N*Math.cos(F),S+N*Math.sin(F),B*.24,B,B*.2,F,q&&W===1)}}k(-11,-204,13,.7),k(-18,-207,7.1,2.9,!1),k(-36,-233,15.2,3.9),k(-31,-240,8.8,.55,!1),k(-6,-277,11.3,1.8),k(56,-263,29,.3,!1),k(-41,-392,15.8,3.1,!1);function g(c,S,T,C,q,W,F){const N=Math.cos(T),B=Math.sin(T);for(let I=0;I<F;I++){const R=2*I/(F-1)-1,D=(2*i()-1)*W*1.78+1.55*W*Math.sin(R*4+.94),_=c+C*N*R-B*D,E=S+C*B*R+N*D,L=W*(.57+.71*i()),O=q*(1-.74*R*R)*(.34+.91*i());x(I%3?"Column":"Joint",_,E,L,O,L*.81,T+1.8*i());for(let V=0;V<3;V++){const U=(.95+i()*2.4)*W,Z=(i()-.5)*2*W,J=L*(.34+i()*.88);x("Slab",_-U*B+N*Z,E+U*N+B*Z,J,O*(.08+.29*i()),J*.72,6.28*i())}}}g(-39,-184,-.47,22,16,2.9,13),g(39,-216,.64,29,27,4.9,15),g(-11,-247,.32,16,9.3,2.45,10),g(-69,-281,-1.01,36,32,5.2,16),g(14,-301,-.73,23,13.8,3.13,11),g(-12,-321,-.22,10,4.6,1.6,10),g(32,-410,.2,34,17,4.9,15),g(-50,-419,.94,28,27,4.2,12);for(let c=0;c<45;c++){const S=c*2.4,T=8.8+i()**2*17,C=T*Math.cos(S),q=-382+T*.68*Math.sin(S),W=q>-382&&Math.abs(C)<8,F=(.96+2.06*i())*(W?.57:1),N=F*(.37+i()*.58)*(W?.32:1);x("Slab",C,q,F,N,F*.74,S)}const b=me(36714);for(const[c,S]of d){const T=o.getObjectByName(c).geometry;for(const C of S){const q=C.elements[12],W=C.elements[14];if(c==="Sulfide"&&W>-303&&q<0)for(let F=0;F<6;F++)m.settle(T,C,2,.81+.53*b(),b()*6.28);else if((c==="Column"||c==="Joint")&&W>-328&&Math.abs(q)<46&&b()>.7){const F=.43*Math.sin(.15*W);m.settle(T,C,0,1.28+.68*b(),F),m.settle(T,C,0,.55+.38*b(),F+.31);for(let N=0;N<2;N++)m.settle(T,C,1,.58+.72*b(),b()*6.28)}}}m.finish();const M=[],A=new Ye,j=new re;for(const[c,S]of d){const T=new Oe(o.getObjectByName(c).geometry,n,S.length);S.forEach((W,F)=>T.setMatrixAt(F,W)),T.geometry.computeBoundingSphere(),T.instanceMatrix.setUsage(we),T.frustumCulled=!1;const C=S.map(W=>T.geometry.boundingSphere.clone().applyMatrix4(W)),q=new ct(new Float32Array(S.length).fill(1),1).setUsage(we);T.geometry.setAttribute("horizon",q),M.push({mesh:T,items:S,bounds:C,horizon:q}),T.name=c,t.add(T)}const P=v?19:29,z=new Ct(2,2),p=new Oe(z,s,P*u.length);return u.forEach(([c,S,T,C],q)=>{for(let W=0;W<P;W++){const F=new re().makeScale(W/P,1+q*2.41,C).setPosition(c,S,T);p.setMatrixAt(q*P+W,F)}}),p.name="Mineral plumes",p.frustumCulled=!1,t.add(p),{update(c,S,T){if(t.visible=S>.045,!!t.visible){A.setFromProjectionMatrix(j.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),m.update(c,A);for(const{mesh:C,items:q,bounds:W,horizon:F}of M){let N=0;for(let B=0;B<q.length;B++){const I=W[B];if(!A.intersectsSphere(I))continue;const R=I.distanceToPoint(c.position),D=Math.min(v?119:162,I.radius*(v?33:47));R>=D||(F.setX(N,1-G.smoothstep(R,.68*D,D)),C.setMatrixAt(N++,q[B]))}C.visible=N>0,C.count=N,N&&(C.instanceMatrix.needsUpdate=F.needsUpdate=!0)}p.visible=S>.13}},dispose(){m.dispose(),f.remove(t),t.children.forEach(c=>c.dispose()),o.traverse(c=>{var S,T;(S=c.geometry)==null||S.dispose(),(T=c.material)==null||T.dispose()}),z.dispose(),n.dispose(),s.dispose()}}}function Jo(){const e=new Float32Array(16384),l=new Float32Array(16384),o=new Uint8Array(16384*4);let a=41293;const n=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;function s(t,h,u,w,y=!1){const m=1/(u*u);for(let x=Math.ceil(h-u);x<=h+u;x++){const k=(x&127)*128,g=1-(x-h)*(x-h)*m;for(let b=Math.ceil(t-u);b<=t+u;b++){const M=g-(b-t)*(b-t)*m;if(M<=0)continue;const A=k+(b&127);y&&(l[A]=Math.max(l[A],w*M)),e[A]+=(y?.1:1)*w*M*M}}}for(let t=0;t<39;t++)s(n()*128,n()*128,11+n()*13,.7+n()*1.4);for(let t=0;t<324;t++){const h=(t%18+n()*.85)*128/18,u=(Math.floor(t/18)+n()*.85)*128/18,w=5.2+n()*2.5;s(h,u,w,w*(.213+.082*n()),!0);for(let y=0;y<5;y++){const m=h+(n()-.5)*w*1.6,x=u+(n()-.5)*w*1.6;s(m,x,1.5+n()*1.7,.33),s(m,x,1.29,-.41)}}for(let t=0;t<e.length;t++)e[t]+=.9*l[t];function v(t,h){return e[(h&127)*128+(t&127)]}function i(t){return Math.max(0,Math.min(255,Math.round(128+127*t)))}for(let t=0;t<128;t++)for(let h=0;h<128;h++){const u=(128*t+h)*4,w=(v(h-5,t)+v(h+5,t)+v(h,t-5)+v(h,t+5))*.25;o[u]=i((v(h-1,t)-v(h+1,t))*.5),o[u+1]=i((v(h,t-1)-v(h,t+1))*.5),o[u+2]=i(.65*(v(h,t)-w)),o[u+3]=128}for(let t=0;t<21;t++)for(let h=0;h<23;h++){const u=(h+.5*(t&1)+n()*.42)*128/23,w=(t+n()*.45)*128/21,y=1.68+n()*.78;for(let m=Math.floor(w)-3;m<=w+4;m++)for(let x=Math.floor(u)-3;x<=u+3;x++){const k=(x-u)/y,g=(m-w)/y,b=1-k*k-g*g*.61;if(b<=0)continue;const M=Math.max(0,1-k*k*2.08-(g-.28)*(g-.28)*2.06);o[4*((m&127)*128+(x&127))+3]=i(.79*b-1.78*M)}}const d=new ze(o,128,128);return d.wrapS=d.wrapT=yt,d.minFilter=rt,d.magFilter=ke,d.generateMipmaps=!0,d.needsUpdate=!0,d}const Qo=`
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
}`,Rt=[[-27,-51,22,11,.32,1.64,24],[10,-56,21,9,-.63,1.63,22],[31,-49,16,8,.42,1.18,15],[-12,-84,23,12,.37,1.86,26],[29,-93,24,15,.94,2.01,31],[9,-113,19,8,.26,1.48,17],[-27,-124,22,14,-.53,2.15,21],[37,-140,16,10,-.82,1.82,16],[-5,-148,17,9,.16,1.37,13],[4,-132,26,9,-.39,2.45,18],[-23,-164,18,10,.74,2.13,15],[18,-73,11,5,-.31,1.84,7]],ea=[[50,-27,15,7,.82,1.45,8],[74,-50,12,9,-.58,1.72,6],[62,-4,16,6,-.31,1.35,7],[25,28,15,7,.26,1.53,9],[-15,39,19,8,-.63,1.81,8],[-49,4,14,5,1.13,1.26,6],[-69,-32,17,8,.46,1.49,8],[44,-12,8,6,-.52,.92,4],[8,22,9,4,-.37,1.14,5],[-46,-16,11,5,.27,1.12,5]],ta=`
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
}`;function aa(r,f){const e=[[],[]],l=[],o=me(9018),a=me(314);for(const[n,s]of[...Rt,...ea].entries()){const v=n>=Rt.length,i=v?a:o,[d,t,h,u,w,y,m]=s,x=Math.cos(w),k=Math.sin(w);for(let g=0;g<m;g++){const b=Math.sqrt(g/m),M=g*2.4+.74*i(),A=b*h*Math.cos(M),j=b*u*Math.sin(M),P=n===1&&g===12?1.08:0,z=d+A*x-j*k-P,p=t+A*k+j*x+.11*P,c=y*(1.21-.56*b)*(.76+.5*i()),S=i()<.5?0:1,T=i()*Math.PI*2,C=c*(.82+.35*i()),q=c*(.88+.29*i()),W=c*(.86+.5*i()),F=.5+.5*Math.cos(.117*z+.055*p),N=new Bt().setRGB(.82+i()*.22+.31*F,.87+i()*.24,1.05+i()*.24-.35*F);if(!v&&p+6*c>-38||l.some(Z=>Math.hypot(z-Z.x,p-Z.z)<2.5*(c+Z.s)))continue;const B=r.bed,I=B(z,p),R=2.8*c,D=(B(z+R,p)-B(z-R,p))/(2*R),_=(B(z,p+R)-B(z,p-R))/(2*R);if(Math.hypot(D,_)>.93)continue;const E=W*(1+.17*Math.cos(.103*z-.157*p)-.13*X(-78,-142,p)),L=new re().makeRotationY(T).scale(new H(C,E,q)),O=L.elements;O[1]=D*O[0]+_*O[2],O[9]=D*O[8]+_*O[10];const V=f[S].box;if(v){const Z=V.clone().applyMatrix4(L);if(z+Z.min.x<38&&z+Z.max.x>-38&&p+Z.min.z<17&&p+Z.max.z>-39)continue}let U=I-.175*c;for(const Z of[V.min.x,V.max.x])for(const J of[V.min.z,V.max.z]){const K=v?0:he(Ee(p+O[2]*Z+O[10]*J));U=Math.min(U,K-3.25-O[1]*Z-O[9]*J-E*V.max.y)}if(!(U<I-1.14*E)){L.setPosition(z,U,p);for(const[Z,J,K]of[[0,0,2.08],[-1.15,.3,1.89],[1.53,-.08,1.94],[1.17,1.54,1.55],[-2.47,-1.11,1.39],[1.83,-1.74,1.06]])r.shadow(z+Z*O[0]+J*O[8],p+Z*O[2]+J*O[10],K*c);e[S].push({m:L,color:N,s:c,outer:v,center:new H(z,U+E,p),sphere:V.clone().applyMatrix4(L).getBoundingSphere(new Qe)}),l.push({x:z,z:p,s:c})}}}return e}function sa(r,f){const e=r.flat(),l=new Uint8Array(576*e.length),o=new H;e.forEach((n,s)=>{n.tile=s;for(let v=0;v<24;v++)for(let i=0;i<24;i++){o.set(12*i/23-6,0,12*v/23-6).applyMatrix4(n.m);const d=f.bed(o.x,o.z)-o.y;l[(s*24+v)*24+i]=G.clamp(Math.round((d+16)*255/32),0,255)}});const a=new ze(l,24,24*e.length,Je);return a.minFilter=a.magFilter=ke,a.needsUpdate=!0,a}function Et(r,f){const e=r.getAttribute(f?"_collapse":"_shelf");if(e.itemSize===2){for(const v of["position","normal","color","arc"]){const i=f.getAttribute(v),d="wide"+v[0].toUpperCase()+v.slice(1),t=new nt(new i.array.constructor(e.count*i.itemSize),i.itemSize,i.normalized);for(let h=0;h<e.count;h++)t.copyAt(h,i,e.getY(h));r.setAttribute(d,t)}return f}const l=new _e,o=new Map,a=[],n=r.index.array;function s(v){return o.has(v)||o.set(v,o.size),o.get(v)}for(let v=0;v<n.length;v+=3){const i=e.getX(n[v]),d=e.getX(n[v+1]),t=e.getX(n[v+2]);i!==d&&d!==t&&i!==t&&a.push(s(i),s(d),s(t))}l.setIndex(a);for(const v of["position","normal","color","arc"]){const i=r.getAttribute(v),d="wide"+v[0].toUpperCase()+v.slice(1),t=w=>new nt(new i.array.constructor(w*i.itemSize),i.itemSize,i.normalized),h=t(e.count),u=t(o.size);for(let w=0;w<e.count;w++)h.copyAt(w,i,e.getX(w));for(const[w,y]of o)u.copyAt(y,i,w);r.setAttribute(d,h),l.setAttribute(v,u),l.setAttribute(d,u)}return l.computeBoundingBox(),l}function Ot(r){const f=new Float32Array(r.attributes.position.count);for(const[e,l,o]of r.userData.fans||[]){const a=l===37||l===25||l===13?198:123,n=a===198?1:-1;for(let s=0;s<l;s++)f.fill(n*(1+a*s/(l-1)),e+s*o,e+(s+1)*o)}r.setAttribute("arc",new nt(f,1))}async function ia(r,f,e,l){const[{scene:o},a]=await Promise.all([new ft().loadAsync(r.asset("deepseek/atoll.glb")),so(r,e)]),n=[0,1].map(z=>{const p=o.getObjectByName("Head"+z).geometry,c=o.getObjectByName("Head"+z+"Far").geometry,S=c.userData.survey,T=p.boundingBox.clone().union(c.boundingBox);if(S)for(const W of S)T.expandByPoint(new H().fromArray(W));Ot(p),Ot(c);const C=Et(p,c),q=C.hasAttribute("_shelf")?Et(C):null;return{near:p,far:C,shelf:q,box:T}}),s=aa(e,n);let v=!0;function i(){const z=new H,p=new H;for(const[c,S]of s.entries()){const{position:T,color:C}=n[c].near.attributes,[q,W]=n[c].near.userData.domeRings||[5,8];for(let F=0;F<T.count;F++){if(C.getW(F)!==0)continue;p.set(0,0,0);for(let B=0;B<W;B++)p.add(z.fromBufferAttribute(T,F+B));p.multiplyScalar(1/W),z.fromBufferAttribute(T,F+W);const N=Math.hypot(z.x-p.x,z.z-p.z);if(Math.hypot(p.x,p.z)>1.85)for(const B of S)z.copy(p).applyMatrix4(B.m),z.y-e.bed(z.x,z.z)<.35&&e.shadow(z.x,z.z,Math.max(.46,1.29*N*B.s));F+=q*W-1}}l.shadows.value.needsUpdate=!0,v=!1}const d=sa(s,e),t=Jo(),h=new Uint8Array(192*384);for(const[z,p]of n.entries()){const c=atob(p.near.userData.canopy||"");for(let S=0;S<c.length;S++)h[z*192*192+S]=c.charCodeAt(S)}const u=new ze(h,192,384,Je);u.magFilter=ke,u.minFilter=rt,u.generateMipmaps=!0,u.needsUpdate=!0;const w={...l,canopy:{value:u},secondHead:{value:s[0].length-.5},corallites:{value:t},reliefMap:{value:d},rowCount:{value:d.image.height/24}},y=new te({uniforms:w,side:xe,vertexColors:!0,transparent:!1,forceSinglePass:!0,vertexShader:ta,fragmentShader:oa}),m=[],x=s.map((z,p)=>{function c(q,W){q.setAttribute("coverage",new ct(new Float32Array(2*z.length),2).setUsage(we));const F=new Oe(q,y,z.length);return F.name="Atoll"+p+W,F.frustumCulled=!1,F.instanceMatrix.setUsage(we),z.forEach(({m:N,color:B},I)=>{F.setMatrixAt(I,N),F.setColorAt(I,B)}),F.instanceColor.setUsage(we),m.push(F),f.add(F),F}const S=c(n[p].near,""),T=c(n[p].far,"Far"),C=n[p].shelf?c(n[p].shelf,"Shelf"):null;return T.count=0,C&&(C.count=0),{heads:z,near:S,far:T,shelf:C}});function k(z,p,c){z.geometry.attributes.coverage.setXY(z.count,c,p.tile),z.setMatrixAt(z.count,p.m),z.setColorAt(z.count++,p.color)}const g=new Ye,b=new re,M=r.quality==="low",A=io(f,e,l,a,M,!1),j=me(20825);s.forEach((z,p)=>{for(const c of z){const{x:S,z:T}=c.center;if(c.outer||c.s<.92||Math.cos(.13*S+.082*T)<.06)continue;const C=.52*Math.sin(.13*T),q=Math.min(1.53,c.s*.84),W=n[p].near;A.settle(W,c.m,0,q,C),j()>.4&&A.settle(W,c.m,0,.57*q,C+.49),A.settle(W,c.m,1,q*(.58+.52*j()),j()*6.28)}}),A.finish();const P=M?8:r.quality==="mid"?13:17;return{meshes:[...m,...A.meshes],update(z){v&&i(),g.setFromProjectionMatrix(b.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse)),A.update(z,g);for(const{heads:p,near:c,far:S,shelf:T}of x){c.count=S.count=0,T&&(T.count=0);for(const C of p){if(!g.intersectsSphere(C.sphere)||C.sphere.distanceToPoint(z.position)>164)continue;const q=C.center.distanceTo(z.position)/C.s,W=X(M?5.92:P-3.3,M?9.85:P+2.6,q);if(W<1)k(c,C,W);else{const F=T?X(M?20:P+10,M?30:P+22,q):0;F<1?k(S,C,F):k(T,C,0)}}}for(const p of m)p.visible=p.count>0,p.visible&&(p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,p.geometry.attributes.coverage.needsUpdate=!0)},dispose(){A.dispose();for(const z of m)f.remove(z),z.dispose();for(const{far:z,shelf:p}of n)p?p.dispose():z.dispose();y.dispose(),d.dispose(),t.dispose(),u.dispose(),o.traverse(z=>{var p,c;(p=z.geometry)==null||p.dispose(),(c=z.material)==null||c.dispose()})}}}const na=`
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
`,Mt=`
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
`;function ra(){const f=new Float32Array(65536),e=new Float32Array(128);for(let n=0;n<128;n++)e[n]=Math.cos(2*Math.PI*n/128);let l=80691;const o=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let n=0;n<2;n++)for(let s=0;s<52;s++){const v=(o()+o()-1)*1.62+(n?-.55:.25),i=5+o()**1.5*23,d=Math.round(Math.sin(v)*i),t=Math.round(Math.cos(v)*i),h=(.039+.053*o())*Math.pow(10/i,.34)/Math.hypot(d,t),u=Math.floor(o()*128);for(let w=0;w<128;w++)for(let y=0;y<128;y++){const m=4*(y+w*128)+n*2,x=h*e[d*y+t*w+u&127];f[m]+=d*x,f[m+1]+=t*x}}const a=new ze(Uint8Array.from(f,n=>Math.round(255*qe(.5+.42*n))),128,128);return a.wrapS=a.wrapT=yt,a.anisotropy=4,a.generateMipmaps=!0,a.magFilter=ke,a.minFilter=oo,a.needsUpdate=!0,a}const no=`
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
`,ro=Mt+`
float swell(vec2 p){return seaHeight(p,time);}
`,la=`
varying vec3 W;
varying vec2 seaSlope;
uniform sampler2D wind;
`+no+ro+`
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
}`,lo=r=>Math.min(r,-.53),ca=`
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
 ${na}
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
}`;function fa(r,f,e,l){const o=r.renderer,a=new It(16775132,2.5);a.position.set(-32,53,-16);const n=new go(14022399,6523288,1.55),s=new It(11595775,1);s.position.set(24,12,18),f.add(a,n,s),f.fog=new xo(2855612,.002);const v=new le(new eo(332,32,16),new te({uniforms:e,side:yo,depthWrite:!0,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:no+" varying vec3 v;void main(){gl_FragColor=vec4(atmosphere(normalize(v)),1.);}"}));v.renderOrder=-10,f.add(v),e.wind={value:ra()};const i=r.quality==="low",d=new Ct(2,2,i?132:200,i?124:192);d.rotateX(-Math.PI/2);const t=d.attributes.position;for(let _=0;_<t.count;_++){const E=(V,U)=>V*(U+Math.pow(Math.abs(V),14)*(376-U)),L=t.getX(_),O=t.getZ(_);t.setXYZ(_,E(L,33),0,E(O,34)-17)}const h=new le(d,new te({uniforms:e,transparent:!0,side:xe,forceSinglePass:!0,depthWrite:!0,vertexShader:"varying vec3 W;varying vec2 seaSlope;uniform float time;"+ro+`
    void main(){
      W=(modelMatrix*vec4(position,1.)).xyz;
      W.y+=swell(W.xz)*(1.-.92*smoothstep(55.,149.,length(position.xz)));
      vec2 a=vec2(.09,0.);
      seaSlope=vec2(swell(W.xz-a)-swell(W.xz+a),swell(W.xz-a.yx)-swell(W.xz+a.yx))/.18;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,fragmentShader:la}));h.name="Sea surface",v.layers.enable(9),h.layers.enable(9),h.renderOrder=1,f.add(h),h.userData.surfaceIndex=d.index;const u=i?ao(d,13,2.6):null,w=new Ye,y=new re,m=new re,x=new H,k=o.extensions.has("EXT_color_buffer_float"),g=new mt(1,1,{type:k?wo:bo,depthTexture:new St(1,1)}),b=new mt(1,1,{type:g.texture.type}),M=new mt(1,1,{type:g.texture.type,depthTexture:new St(1,1)}),A=new vt,j=new vt,P=new H,z=l.children[0].material;l.children[0].layers.enable(7);for(const _ of[a,n,s])_.layers.enable(7);Object.assign(e,{seaPass:{value:0},clipPlanes:{value:new ut},blueMirror:{value:b.texture},blueTransmission:{value:M.texture},blueDepth:{value:M.depthTexture},mirrorVP:{value:new re}});let p=0,c=0;function S(){p+=o.info.render.calls,c+=o.info.render.triangles}function T(_){A.copy(_,!1),j.copy(_,!1),A.layers.set(7),A.layers.enable(8),j.layers.set(7),_.getWorldDirection(P),P.y*=-1,A.position.y*=-1,A.lookAt(P.add(A.position)),A.updateMatrixWorld(),e.mirrorVP.value.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),e.clipPlanes.value.set(_.near,_.far),o.setClearColor(0,0),z.userData.reflectionPass.value=1,o.setRenderTarget(b),o.render(f,A),S(),z.userData.reflectionPass.value=0,o.setRenderTarget(M),o.render(f,j),S()}const C=new Nt(-18,18,18,-18,.1,92),q=r.quality==="low"?128:256,W=new mt(q,q,{depthTexture:new St(q,q)}),F=new H(-.44,.79,-.435).normalize().multiplyScalar(22);C.layers.set(l.userData.shadowLayer??7),Object.assign(e,{hullDepth:{value:W.depthTexture},podMatrix:{value:new re},overReef:{value:0}});function N(){C.position.copy(l.position).add(F),C.lookAt(l.position),C.updateMatrixWorld(),e.podMatrix.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),o.setRenderTarget(W),o.render(f,C),S()}const B=new to,I=new Nt(-1,1,1,-1,0,1);Object.assign(e,{inv:{value:new re},pixel:{value:new ut},source:{value:g.texture},distances:{value:g.depthTexture}}),e.immersion=e.wet,e.aboveWater={value:b.texture};const R=new le(new Ct(2,2),new te({defines:{MIST_SLICES:i?3:5},uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uvp;void main(){uvp=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ca}));B.add(R);const D=new ut;return{prepare(_){const E=o.getRenderTarget();let L;try{o.setRenderTarget(g),L=o.compileAsync(f,_)}finally{o.setRenderTarget(E)}return Promise.all([L,o.compileAsync(B,I)])},resize(){o.getDrawingBufferSize(D);const _=Math.min(1,(r.quality==="low"?1024:1740)/D.x);g.setSize(Math.round(D.x*_),Math.round(D.y*_));const E=r.quality==="low"?.44:.64;for(const L of[b,M])L.setSize(Math.round(g.width*E),Math.round(g.height*E));e.pixel.value.set(1/g.width,1/g.height)},draw(_,E=!1,L){const O=e.wet.value,V=e.day.value;a.intensity=2.5*(.04+V*.96),n.intensity=1.55*(.1+V*.9),s.intensity=.17+.7*V,f.fog.density=.001+O*.004,v.position.copy(_.position),v.visible=O<1,h.position.z=_.position.z+(e.aim.value.z>0?34:0),h.visible=_.position.y>-58;const U=o.getRenderTarget();p=c=0;const Z=_.position.y,J=O>0&&O<1;function K(se){!u||!h.visible||(m.makeTranslation(0,0,h.position.z),y.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse).multiply(m),w.setFromProjectionMatrix(y),x.copy(se.position).sub(h.position),u(w,x,O===1?184:1/0))}if(e.seaPass.value=X(.6,1.04,Z),J){const se=h.position.z;v.position.copy(L.position),h.position.z=L.position.z+34,K(L),L.layers.set(9),e.blueMirror.value=M.texture,o.setRenderTarget(b),o.render(f,L),S(),e.blueMirror.value=b.texture,h.position.z=se,_.position.y=lo(Z),_.updateMatrixWorld(),e.eye.value.copy(_.position),v.visible=!1}K(_),e.seaPass.value>.001&&T(_),e.overReef.value=(O>0?1:0)*(1-X(.091,.175,e.progress.value)),e.overReef.value>.001&&N(),o.setRenderTarget(g),o.setClearColor(66836,1),o.render(f,_),e.inv.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse);const{calls:ee,triangles:ie}=o.info.render;return o.setRenderTarget(U),E||o.render(B,I),J&&(_.position.y=Z,_.updateMatrixWorld(),e.eye.value.copy(_.position)),{calls:ee+p,triangles:ie+c}},dispose(){e.wind.value.dispose(),W.dispose(),b.dispose(),M.dispose(),g.dispose(),R.material.dispose(),R.geometry.dispose()}}}const pa=`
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
}`;function ma(r,f,e,l){f.heart.z+=3.04,e.beacon.value.copy(f.heart);const o=f.heart.clone().sub(r.position),a=new H,n={time:e.time,age:e.age,wake:e.wake,pulse:{value:a}},s=new eo(1,l?36:64,l?22:40);s.boundingSphere=new Qe(new H,3.1);for(const i of[!0,!1]){const d=new le(s,new te({uniforms:n,defines:i?{INNER:1}:{},vertexShader:da,fragmentShader:ha,transparent:!0,depthWrite:!i}));d.name=i?"Nucleus · organ":"Nucleus · bell",d.position.copy(o),d.renderOrder=i?1:2,r.add(d)}const v=new Mo(new te({uniforms:n,transparent:!0,depthWrite:!1,blending:zo,vertexShader:`varying vec2 st;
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
   }`}));return v.position.copy(o),v.scale.set(8,9.4,1),v.position.z+=1.5,v.renderOrder=6,r.add(v),function(d,t,h,u){const w=G.smoothstep;a.x=w(h,0,.22)*(1-w(h,.22,.57)),a.y=w(h,.21,.57)*(1-w(h,.57,1.21)),a.z=w(h,.11,.23)*(1-w(h,.57,.84))}}const ua=pa+`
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
}`;function ga(r,f,e,l,o){const a=me(5137),n=e?53:94,s=new xt,v=`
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
 }`,d=new te({vertexShader:v,fragmentShader:i,uniforms:f,side:xe,transparent:!0,depthWrite:!0,forceSinglePass:!0}),t=new Oe(l,d,n),h=new ct(new Float32Array(n*2),2);l.setAttribute("cadence",h);const u=[],w=[];for(let M=0;M<9;M++){const A=M*2.4,j=.12+a()*.52,P=.9+a()*2.9;for(let z=0;z<14;z++)for(let p=0;p<2;p++){let c=(z+p)/14;u.push(j*Math.cos(A)+.12*Math.sin(10*c+A),-.17-P*c,j*Math.sin(A)),w.push(Math.cos(A),0,Math.sin(A))}}const y=new Qt;y.setAttribute("position",new fe(u,3)),y.setAttribute("normal",new fe(w,3)),y.setAttribute("matrix4",t.instanceMatrix),y.instanceCount=n,y.setAttribute("cadence",h);const m=new Ao(y,new te({vertexShader:`attribute mat4 matrix4;
`+v.replaceAll("instanceMatrix","matrix4"),fragmentShader:"uniform float wake; varying vec3 w; void main(){float d=distance(w,cameraPosition);gl_FragColor=vec4(.48,.51+wake,.99,.125*(1.-smoothstep(45.,126.,d)));}",transparent:!0,depthWrite:!1,uniforms:f}));for(const M of[t,m])M.frustumCulled=!1,r.add(M);t.renderOrder=5,m.renderOrder=6;const x=Array.from({length:n},(M,A)=>{const j=a(),P=a(),z=a(),p=a(),c=a(),S=a(),T=A>=n*.535,C=.37+(T?1.08:1.29)*p*p;let q,W,F,N=0;if(T){const B=A*2.4+.47*S,I=11+32*j;q=I*Math.cos(B),F=-382+Math.sin(B)*I*.83,W=-163+26*P+4*Math.sin(B)}else{const B=.346+.484*P;F=4-350*B,q=57*(2*j-1)+20*Math.cos(17*B),W=Math.max(he(B)-13+25*z,o.bed(q,F)+7);const I=W-he(B),R=Math.abs(q-Ne(B))-Re(B);if(R<13){const D=I>0,_=3.65+C*(D?4.1:1.86)+.58*S,E=1-G.smoothstep(R,9,13);W+=(D?1:-1)*Math.max(0,_-Math.abs(I))*E,N=E*(1-G.smoothstep(Math.abs(I),_,_+4))}}return{x:q,y:W,z:F,size:C,phase:c*6.283,drift:S,follow:N,final:T,rate:2.2+.32*Math.sin(2.4*C+6.28*S)}}),k=new Ye,g=new re,b=new Qe;return(M,A,j,P)=>{if(m.visible=t.visible=P.position.y<.92,!t.visible)return;k.setFromProjectionMatrix(g.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let z=0;for(let p=0;p<n;p++){const{x:c,y:S,z:T,size:C,phase:q,drift:W,follow:F,final:N,rate:B}=x[p],I=N?j:0,R=1.06*Math.sin(.4*M+q)+G.smoothstep(I,1.4+W,8+W)*2.16+.13*Math.sin(M*2.34+T*.86),D=G.smoothstep(I,1+W,10)*.22,_=c*Math.cos(D)-(T+382)*Math.sin(D),E=c*Math.sin(D)+(T+382)*Math.cos(D);s.position.set(_+2.4*Math.sin(M*.24+q),S+R,E-382+2.06*Math.sin(M*.16+W*16)),F&&(s.position.y+=F*(he((4-s.position.z)/350)-he((4-T)/350))),b.center.copy(s.position),b.radius=5*C,!(b.distanceToPoint(P.position)>164||!k.intersectsSphere(b))&&(s.rotation.set(.42*Math.sin(q),0,.37*Math.sin(q+M*.25)),s.scale.setScalar(C),h.setXY(z,B,q),s.updateMatrix(),t.setMatrixAt(z++,s.matrix))}t.count=y.instanceCount=z,h.needsUpdate=t.instanceMatrix.needsUpdate=z>0}}function xa(r,f,e,l){const o=ga(f,l,r.quality==="low",e.geo(r.quality==="low"?"AureliaFar":"Aurelia"),e),a=e.geo("Root"),n=a.attributes.position,s=384,v=new Uint8Array(s*s*2);function i(w,y,m){const x=s*(.5+w/40)-.5,k=s*(.5+y/40)-.5,g=1-G.smoothstep(Math.abs(m),.05,.85);if(!(g<=0))for(let b=Math.max(0,Math.ceil(k-13));b<=Math.min(s-1,k+13);b++)for(let M=Math.max(0,Math.ceil(x-13));M<=Math.min(s-1,x+13);M++){const A=(b*s+M)*2,j=(x-M)**2+(k-b)**2;v[A]=Math.max(v[A],Math.round(255*g*Math.max(0,1-j/21)**2)),v[A+1]=Math.max(v[A+1],Math.round(255*g*Math.max(0,1-j/169)**2))}}for(let w=0;w<n.count;w++){if(a.attributes.color.getY(w)<.5)continue;const y=n.getX(w),m=n.getZ(w),x=n.getY(w),k=e.bed(y,m+e.origin.z)-e.origin.y,g=G.smoothstep(4.1-x,0,2.7),b=x+(k-.25)*g;n.setY(w,b),a.attributes.color.setZ(w,G.clamp((b-k)/1.55,0,1)),i(y,m,b-k)}a.computeVertexNormals(),a.computeBoundingSphere();const d=new ze(v,s,s,ko);d.magFilter=ke,d.minFilter=rt,d.generateMipmaps=!0,d.needsUpdate=!0,l.holdfast={value:d};const t=new lt;t.position.copy(e.origin),f.add(t);const h=new Ke().setFromCenterAndSize(e.heart,new H(16,16,16));for(const[w,y]of[["Root",{}],["Petal",{KELP:1}],["Vein",{THREADS:1}]]){const m=w==="Root",x=new te({vertexColors:!0,defines:y,vertexShader:ua,fragmentShader:va,side:xe,uniforms:l,depthWrite:w!=="Vein",transparent:!m,forceSinglePass:!0}),k=new le(e.geo(w),x);k.geometry.computeBoundingSphere();const g=k.geometry.boundingSphere;g.radius+=3.3,k.geometry.computeBoundingBox(),h.union(k.geometry.boundingBox.clone().expandByScalar(3.3).translate(t.position)),k.name=w,k.renderOrder=m?0:w==="Petal"?3:4,t.add(k)}const u=ma(t,e,l,r.quality==="low");return function(w,y,m,x){t.visible=h.distanceToPoint(x.position)<164,t.visible&&u(w,y,m),o(w,y,Math.max(0,m),x)}}const ya=`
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
        objectNormal=normalize(vec3(objectNormal.x-dot(slope,objectNormal.yz),objectNormal.yz+objectNormal.x*slope));`).replace("#include <begin_vertex>",a),s.fragmentShader=Mt+`uniform float reflectionPass;uniform vec3 centreOfMass;uniform sampler2D patina;uniform vec4 swimming;varying vec3 localP,seaP;varying vec4 spine;varying vec2 id;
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
#include <opaque_fragment>`)},n}const Xt=new WeakSet,{abs:ot,sin:ge,cos:Yt,exp:Wt,sign:at,max:Vt,PI:jt}=Math,Q=(r,f,e)=>G.smoothstep(e,r,f);function za(r,f){const{position:e,normal:l}=r.attributes,o=r.index.array,a=e.array,n=new Float32Array(a.length),s=new H,v=new H;function i(d,t,h,u){n[d]+=t,n[d+1]+=h,n[d+2]+=u}for(let d=0;d<o.length;d+=3){let t=o[d],h=o[d+1],u=o[d+2];if(!(f[t]||f[h]||f[u]))continue;t*=3,h*=3,u*=3;const w=a[h]-a[t],y=a[h+1]-a[t+1],m=a[h+2]-a[t+2],x=a[u]-a[t],k=a[u+1]-a[t+1],g=a[u+2]-a[t+2],b=y*g-m*k,M=m*x-w*g,A=w*k-y*x;i(t,b,M,A),i(h,b,M,A),i(u,b,M,A)}for(let d=0;d<f.length;d++)f[d]&&(s.fromBufferAttribute(l,d),v.fromArray(n,3*d).normalize(),!(v.dot(s)<=0)&&(s.lerp(v,f[d]/255).normalize(),l.setXYZ(d,s.x,s.y,s.z)));l.needsUpdate=!0}function Ut(r,f=!1){if(Xt.has(r))return;const{position:e,uv:l,color:o,normal:a}=r.attributes,n=f?null:new Uint8Array(e.count);for(let s=0;s<l.count;s++){const v=l.getY(s),i=l.getX(s);let d=e.getX(s),t=e.getY(s),h=e.getZ(s),u=0;const w=ot(h);if(v<.1){if(d<-5.69){const y=1-Q(-8.38,-5.69,d);h*=1+.077*y,t*=1+.115*y;const m=ot(i-.5),x=Q(.16,.24,m)*(1-Q(.28,.37,m)),k=y*x*Q(-10,-9.59,d)*(.024+.023*ge(15*d+6*w));t+=k*.67,h+=at(h)*k,u=132*y}if(d<-4.06&&t>.18&&w<1.13){const y=Q(-9.88,-9.1,d)*(1-Q(-5.24,-4.69,d)),m=d+4.91+.61*h*h;t+=Q(.18,.55,t)*(.042*y*Wt(-h*h/.039)+.072*Wt(-m*m/.084-h*h/.245)),w<.9&&(u=152)}if(!f&&d<4&&t<-.19&&i>.25&&i<.75){const y=2*jt*i,m=.236*Q(-10,-7,d)+.006,k=Q(-9.69,-8.44,d)*(1-Q(1.1,4,d))*(1-Q(m-.014,m+.005,ot(i-.5)))*(Yt(144*y)+.5)*(.00385+42e-5*ge(27*y+.24*d));t-=Yt(y)*k,h-=ge(y)*k,u=0}if(d>8.8){const y=Q(8.8,10.37,d)*(1-Q(11.43,13.14,d));t*=1+.044*y,h*=1+.064*y,u=143}}else if(v<1.1){const y=-3.15+i*(1.69+i*(1.17-.348*i))+.263*i**9,m=.48+i*(.788-i*(1.258-.19*i))-.185*i**10,x=G.clamp((d-y)/Vt(.033,m),-1,1),k=Q(.19,.54,i)*(1-Q(.84,1,i)),g=(ge(40*i+.8*ge(13*i))-.4*ge(18*i))*.072*k*Q(.1,.97,-x),b=.064*k+.088*Q(.63,.94,i)*(1-Q(.918,1,i)),M=Vt(0,(i-.884)/.116)**2,A=x*b+g;d+=A-.068*M,t+=.37*A+.041*M,h-=at(h)*.003*M,u=98*Q(.24,.58,i)*(1-Q(.9,1,i))}else if(ot(v-3)<.1)if(d<0){const y=G.clamp((d+4.815)/.642,0,1),m=ge(jt*y),x=d+4.91+.61*h*h;t+=.072*Wt(-x*x/.084-h*h/.245);const k=Q(.21,.69,a.getY(s));if(o.getY(s)>.05){const g=Q(.71,.88,a.getY(s));t+=m*(.037*k-.062*g)}else{const g=.114+.15*y+.047*m;h=at(h)*(g+.79*(w-g)),t-=.035*m}u=216}else{const y=G.clamp((t-.881+.102*(d-8.6))/.444,0,1),m=Q(8.75,8.9,d)*(1-Q(.004,.052,w))*Q(.23,.49,y)*(1-Q(.85,1,y));d+=.114*y**4-.042*ge(jt*y)-m*(.016+.011*ge(63*y)+.012*ge(32*y)),t+=.045*y,u=178}else if(ot(v-4)<.1){h*=1+.018*Q(.11,.86,i);const y=Q(14.05,14.57,d)*Q(.088,.229,i)*(1-Q(.85,.97,i));d-=y*(.031+.019*ge(44*i+at(h))+.011*ge(73*i-2*at(h))),u=117}d>13.36&&(d-=.139*Q(13.36,14.18,d)*(1-Q(.015,.43,w))),e.setXYZ(s,d,t,h),n&&(n[s]=u)}e.needsUpdate=!0,n&&za(r,n),r.boundingBox&&r.computeBoundingBox(),Xt.add(r)}const Fe=[[0,14.1,-1.16,-10,1,0,0,0,.48],[1.18,11.5,-1.04,-10,.4,0,0,0,.42],[2.65,8.6,-1.08,-10,0,0,1,0,.65],[3.54,7.2,-3.61,-10,-3.8,0,1,0,1.02],[3.98,6.3,-4.59,-10,8,0,2,0,1.19],[4.48,5.1,-4.38,-10,31,1,5,0,1.31],[5.01,3.65,-1.02,-10,61,-3,10,0,1.34],[5.77,1.4,3.07,-10,36,-2,29,0,.84],[6.21,-.18,4.32,-10,27,2,39,0,.71],[6.65,-1.84,3.86,-10,13,1,48,0,.65],[6.92,-2.89,3.11,-10,6.5,1,55,0,.61],[7.54,-5.1,-1.24,-10,-3.3,-3,57,0,.55],[8.46,-8.55,-5.05,-10.4,-8,-10,44,.012,.61],[9.63,-12.34,-6.31,-11.6,-7,-31,1,.035,.73],[10.9,-15.35,-6.39,-14.77,-4,-68,-20,.067,.78],[11.8,-15.74,-6.38,-18.45,-3,-103,-17,.072,.69],[13,-12.06,-6.7,-22.6,-2,-147,-18,.057,.71],[14.54,-6,-6.99,-24.66,-1,-171,-16,.026,.73],[16,0,-7,-25,0,-180,-8,.024,.74]];function Be(r,f){const e=Fe.findIndex(i=>i[0]>=r);if(e<0)return Fe.at(-1)[f];if(e===0)return Fe[0][f];const l=Fe[Math.max(0,e-2)],o=Fe[e-1],a=Fe[e],n=Fe[Math.min(e+1,Fe.length-1)],s=a[0]-o[0],v=(r-o[0])/s;return o[f]+(a[f]-o[f])*v*v*(3-2*v)+s*v*(1-v)*((1-v)*(a[f]-l[f])/(a[0]-l[0])-v*(n[f]-o[f])/(n[0]-o[0]))}function ka(r,f){const e=G.smoothstep,l=e(r,4.63,5.9)*(1-e(r,7.38,8.86)),o=e(r,4.96,6.58)*(1-e(r,7.46,8.34)),a=e(r,9.5,13.6),n=e(r,4.91,5.64)*(1-e(r,7.01,7.86)),s=.087*Math.sin(1.19*r-.12);return f.set(.98*l-.28*o+.17*a-s,-.015*l+.15*o-.17*a+s,.127*n+.123*o-.065*a,.441*l-.055*a)}function Aa(r,f,e,l,o){const{sin:a,cos:n,max:s,min:v}=Math,i=G.smoothstep,d=s(0,f.x+4),t=l.w-.155*d,h=.00304*l.y*1.98;if(r.copy(f),e>0){const x=Math.sign(f.z),k=i(e,.025,.68),g=k*(x<0?o.x:o.y),b=k*x*(x<0?o.z:o.w),M=1+.62*k,A=(r.x+3.03)*M,j=(r.y+.41)*M,P=(r.z-x*1.81)*M,z=a(b)*A+n(b)*P;r.set(n(b)*A-a(b)*P-3.03,n(g)*j-a(g)*z-.41,a(g)*j+n(g)*z+x*1.81)}const u=2.09*i(l.x,5.15,6.45)*(1-i(l.x,6.87,7.6)),w=3.16*i(l.x,5.28,5.92)*(1-i(l.x,6.11,6.77)),y=x=>{const k=(x+2.73)/7.37;return u*(k<=0?1-k*k:1-i(x,-2.73,9.25))-w*i(x,-2.74,9.28)};r.y+=y(f.x),r.x-=f.y*(y(f.x+.05)-y(f.x-.05))*10;const m=l.z*f.x;if(r.x+=f.z*m-f.x*v(.118,m*m*.147),r.z-=.5*m*f.x,d>0){const x=l.x-d*.19;r.x-=f.y*h*d*(2*a(t)-d*.155*n(t)),r.x-=f.z*.115*.00304*d*(2*a(x)-d*.19*n(x)),r.x-=.45*i(f.x,-1,14.65)*l.y*l.y,r.y+=h*d*d*a(t),r.z+=.115*.00304*d*d*a(x)}return r}const Zt=`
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
`,Ht=`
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
`;function co(r,f,e){Ut(r),e&&Ut(e,!0);const l=new Xe,o=new Xe,a=new lt,n=Ma(f,a,l,o,Zt,Ht);a.name="Blue whale • pectoral girdle";const s=new le(r,n);if(r.boundingSphere=new Qe(new H(1.8,0,0),18.2),a.add(s),e){const u=new te({colorWrite:!1,uniforms:{swimming:{value:l},wings:{value:o}},vertexShader:Zt+`
        void main(){
          vec2 slope=(bend(position.x+.05)-bend(position.x-.05))*10.;
          ${Ht}
          gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});e.boundingSphere=r.boundingSphere.clone();const w=new le(e,u);w.name="Whale occluder",a.userData.shadowLayer=10,w.layers.set(a.userData.shadowLayer),a.add(w)}const v=Math.PI/180,{sin:i,cos:d,atan2:t}=Math;function h(u,w){const y=Math.max(0,u-16);let m,x,k,g,b;if(y===0)a.position.set(Be(u,1),Be(u,2),Be(u,3)),m=Be(u,4)*v,x=Be(u,5)*v,k=Be(u,6)*v,g=Be(u,7),b=Be(u,8);else{const P=y*.185,z=G.smoothstep(y,0,3),p=22.7*d(P),c=14.5*i(P),S=G.smoothstep(y,7.12,16.82),T=G.lerp(-7+(1.19+1.52*i(.31*y))*z,-14.78+.42*i(.27*y),S);a.position.set(22.7*i(P),T,-10.5-14.5*d(P)),x=-Math.PI-t(c,p);const C=G.smoothstep(y,2.9,4.9)*(1-G.smoothstep(y,5.27,6.47));m=G.lerp(d(.31*y)*.127*z,.03*d(.27*y),S)-.044*C-.328*S*(1-S)*4,k=-.14-.24*d(P*2)*z+.19*C,g=.024+z*(Math.min(.068,22.7*14.5/(p*p+c*c)**1.5)-.024),b=.74+.19*i(.38*y)-.11*z}a.rotation.set(k,x,-m,"YZX");const M=r.boundingSphere;a.visible=!w||w.distanceToSquared(a.position)<(164+M.radius+M.center.length())**2;const A=Math.max(0,u-9),j=u*1.83-.72*(A-1.92*(1-Math.exp(-A*.52)));l.set(u,b,g,j),ka(u,o)}return{whale:a,update:h,swimming:l,wings:o}}function Sa(r,f){const e=wt.clone(bt.fog);e.time={value:0},e.patina={value:f};const l=`
    #include <common>
    #include <fog_pars_vertex>
    varying vec3 W;
    uniform float time;
    ${Mt}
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
  `,a=new te({uniforms:e,vertexShader:l,fragmentShader:o,transparent:!0,depthWrite:!1,fog:!0}),n=new le(new _e,a);n.renderOrder=5,r.add(n);let s=!1;return(v,i,d)=>{if(!s&&r.parent){const t=r.parent.getObjectByName("Sea surface");if(t){const{position:h}=t.geometry.attributes,u=t.userData.surfaceIndex,w=m=>Math.abs(h.getX(m)+2)<33&&Math.abs(h.getZ(m)+17)<36,y=[];for(let m=0;m<u.count;m+=3){const x=u.getX(m),k=u.getX(m+1),g=u.getX(m+2);(w(x)||w(k)||w(g))&&y.push(x,k,g)}n.geometry.setAttribute("position",h.clone()),n.geometry.setIndex(y),delete t.userData.surfaceIndex,s=!0}}n.position.z=d+(d<0?34:0),e.time.value=v,n.visible=s&&v<13.95&&i>.01}}const Pa=`
#include <common>
#include <fog_pars_vertex>
uniform float age;
uniform sampler2D patina;
varying vec3 W;
varying vec3 surface;
varying vec2 flow;
varying float nearBore;
${Mt}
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
}`;function Gt(r,f,e){const l=[],o=[],a=r?132:234;for(let s=f;s<e;s++){const v=(s===2?11:14)*(r?1:2);for(let i=0;i<=v;i++)for(let d=0;d<=a;d++){const t=l.length/3;l.push(-16.5+22.6*d/a,2*i/v-1,s),i&&d&&o.push(t-a-2,t-1,t,t-a-2,t,t-a-1)}}const n=new _e;return n.setAttribute("position",new fe(l,3)),n.setIndex(o),n}function ja(r,f,e){const l=wt.clone(bt.fog);l.patina={value:f},l.age={value:0};const o=new te({uniforms:l,vertexShader:Pa,fragmentShader:Wa,side:xe,fog:!0,depthWrite:!1,transparent:!0,forceSinglePass:!0});function a(v,i,d){const t=new le(v,o);return t.name=d,t.layers.enable(8),t.frustumCulled=!1,t.renderOrder=i,r.add(t),t}const n=a(Gt(e,0,2),6,"Flank spray"),s=a(Gt(e,2,3),8,"Impact bore");return(v,i)=>{l.age.value=v,n.visible=s.visible=i>0&&v>7.01&&v<10.55}}function gt(r,f,e,l,o,a=.375){var m;const n=(m=r.index)==null?void 0:m.array,s=n?3:1,v=n?n.length:f.count,i=Math.ceil((l-e)/a),d=new Uint32Array(i+1),t=new Uint8Array(v/s),h=new Uint8Array(v/s);for(let x=0,k=0;x<v;x+=s,k++){let g=1/0,b=-1/0;for(let j=x;j<x+s;j++){const P=n?n[j]:j,z=f.getX(P);g=Math.min(g,z),b=Math.max(b,z+o(f,P))}const M=Math.max(0,Math.floor((g-e-.002)/a)),A=Math.min(i,Math.ceil((b-e+.002)/a));t[k]=M,h[k]=A;for(let j=M;j<A;j++)d[j+1]+=s}for(let x=1;x<=i;x++)d[x]+=d[x-1];const u=f.count<65535?Uint16Array:Uint32Array,w=new u(d[i]),y=d.slice();for(let x=0,k=0;x<v;x+=s,k++)for(let g=t[k];g<h[k];g++)for(let b=x;b<x+s;b++)w[y[g]++]=n?n[b]:b;return r.setIndex(new nt(w,1)),x=>{const k=Math.min(i-1,Math.max(0,Math.floor((x-e)/a)));r.setDrawRange(d[k],d[k+1]-d[k])}}const Ta=`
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
`;function Fa(r,f,e,l){const o=[],a=[],n=[];function s(g,b,M,A,j,P,z,p,c,S){o.push(b,M,A),a.push(j,P,z,e()),n.push(g,p,c,S)}for(let g=0;g<(l?480:980);g++){const b=e(),M=g%3!==0,A=e()*6.283,j=.35+(M?2.43:1.54)*e(),P=e();s(1.02+b*1.04,7.39-b*2.06,.52,-10+Math.sin(A)*.14,Math.cos(A)*j-1.97,(M?12.44:9.48)*(.69+.43*P)*(1-.49*b*b),Math.sin(A)*j,(M?1.64:1.03)+.62*e(),M?1.22+1.38*e():.03+.053*e(),M?2:0)}function v(g,b,M,A,j,P){for(let z=0;z<(l?P*.46:P);z++){const p=(e()-.5)*2,c=e()*6.283,S=.3+.7*e(),T=z%4===0?1:0,C=(.45+.55*e())*j,q=.75+.23*Math.cos(p*16.8+c);s(g+p*.26+e()*.47,b+p*A+Math.cos(c)*.81,.11,M+Math.sin(c)*.94,Math.cos(c)*5.06*C-1.13,10.01*C*q*(.46+.54*S),Math.sin(c)*5.87*C,1.4+.6*e(),T?.51+e()*.89:.024+e()**2*.09,T)}}v(4.43,-.48,-10,2.16,1.09,1410),v(4.82,2.77,-10,1.93,1.16,1670),v(5.43,5.46,-10,2.51,.765,1650);const i=l?101:174;for(let g=0;g<i;g++){const b=(g+.18+.64*e())/i,M=4.38+1.32*b**1.51,A=g%3?-1:1,j=G.smoothstep(M,4.39,4.97),P=G.smoothstep(M,5.59,6.29),z=e()*2-1,p=-2.78+4.87*j+1.04*P+z*(1.22+j),c=-10-.94*P+A*(1.02+.84*j)*Math.sqrt(1-.79*z*z),S=.24+.98*G.smoothstep(M,4.29,4.8),T=G.smoothstep(b,.52,1),C=(7.66+3.88*e())*(1-.31*T)*(.94+.12*z),q=G.smoothstep(z,-.25,.63)*(1-G.smoothstep(M,4.57,5.02)),W=z*(1.68+2.86*e())+1.54-.73*T+q*4.6,F=A*(1.23+2.66*e()),N=.51+.54*e();for(let B=0;B<21;B++){const I=B>11,R=I?.82+.41*e():.38+.6*(B+e())/12,D=I?2.14:.82;s(M+.09*e(),p+.29*(e()-.5),S,c+.41*(e()-.5),W*(.62+.45*R)+D*(e()-.5),(C+.88*q)*R,F*(.73+.35*R)+D*(e()-.5),1.08+.63*e(),N*(I?.067+.19*e()**2:(1.88-.87*R)*(.73+.36*e())),I?3:7)}}for(let g=0;g<(l?355:610);g++){const b=e(),M=e()*2-1,A=g%4?-1:1,j=4.63+b*1.44,P=G.smoothstep(j,4.39,4.97),z=-2.78+4.87*P+1.21*b+M*(1.32+P),p=.93+.48*e()-.62*b;s(j,z,p,-10+A*(1.04+.9*P),M*(1.63+2.5*e()),2.23+3.19*e(),A*(1.92+e()*2.43),.74+.69*e(),.89+1.32*e(),6)}const d=l?74:124;for(let g=0;g<d;g++){const b=(g+e())/d,M=-13.8+17.8*b,A=g%2?1:-1,j=7.1+.42*b,P=(.54+.46*Math.sin(Math.PI*Math.pow(b,.76)))*(1-.51*b**4),p=-10+A*(1.08+.71*P),c=A*(4.35+2.68*e())*(A<0?1.18:.94),S=3.24*(2*b-1)-.71+2.78*(e()-.5)+4.8*b*b,T=(10.22+4.28*e())*P;for(let q=l?1:0;q<3;q++){const W=q===2;s(j+(W?1.26:.11)+.32*e(),M+(W?.73*S:0),.16,p+(W?c*(.38+.86*e()):0),S*.81,T*(W?.29:.52+.46*e()),c*.91,(W?1.52:2.26)+.51*e(),1.64+2.3*e(),5)}const C=l?5:7;for(let q=0;q<C;q++){const W=T*(.41+.57*q/C+.14*e());s(j+.15*e(),M+.36*(e()-.5),.09,p,S+.93*(e()-.5),W,c+1.41*(e()-.5),1.68+.42*e(),1.14+1.67*e(),4)}for(let q=0;q<(l?16:27);q++){const W=e();s(j+.17*e(),M+.41*(e()-.5),.1,p+.21*(e()-.5),S+(e()-.5)*(1.72+1.92*W),T*(.84+.34*e()),c+(e()-.5)*(1.4+1.86*W),1.9+.52*e(),.061+.189*W*W,3)}for(let q=0;q<4;q++)s(j+1.08+.44*e(),M+.73*S+.61*e(),.19,p+.83*c,S*.28,1.87+3.11*e(),c*.74,.68+.37*e(),.73+1.13*e(),6)}for(let g=0;g<(l?540:1170);g++){const b=.01+3.16*e(),M=e(),A=g%3?1:-1,j=.33+.71*e();s(b,7.81-2.14*b+8.8*M,.06,-10+A*(1.13+.47*M),1.3*j-1.1,j*(1.15+2.3*(1-M)),A*j*1.53,.53+e()*.26,g%5?.026+e()*.046:.38+e()*.36,g%5?0:1)}for(let g=0;g<(l?35:58);g++){const b=2*e()-1,M=-6.91+b*3.2,A=-16.68+1.1*(e()-.5),j=8.19+.15*e()+.09*b,P=(6.02+2.32*e())*(1-.51*b*b),z=b*1.79-1.55+.81*e();for(let p=0;p<12;p++){const c=p>5;s(j+.17*e(),M+.58*(e()-.5),.21,A+.67*(e()-.5),z+(e()-.5)*1.71,P*(c?.85+.36*e():.47+.55*e()),-.73+3.06*e(),1.22+.52*e(),c?.063+.121*e():.85+1.09*e(),c?3:6)}}v(6.78,9.84,-10,1.25,.46,500),v(7.41,8.54,-10,1.74,.61,720);const t=new _e;t.setAttribute("position",new fe(o,3)),t.setAttribute("impulse",new fe(a,4)),t.setAttribute("life",new fe(n,4));const h=l&&gt(t,t.attributes.life,0,10.4,(g,b)=>g.getY(b)),u=wt.clone(bt.fog);u.patina={value:f},u.hitGain={value:l?1:.74},u.age={value:0},u.pixel={value:800};const w=new te({vertexShader:Ta,fragmentShader:Ca,uniforms:u,fog:!0,depthWrite:!1,transparent:!0}),y=new Dt(t,w);y.layers.enable(8),y.renderOrder=7,y.frustumCulled=!1,y.onBeforeRender=(g,b,M)=>{const A=g.getCurrentViewport(m);u.pixel.value=Math.max(1,A.w)*.5*M.projectionMatrix.elements[5]};const m=new Xe;r.add(y);const x=Sa(r,f),k=ja(r,f,l);return{update(g,b){u.age.value=g,y.visible=g<10.4&&b.position.y>-.26,h&&y.visible&&h(g),x(g,b.position.y,b.position.z),k(g,b.position.y)}}}const Ba=`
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
`;function qa(r,f){var i;const{uv:e,position:l,normal:o,color:a}=r.attributes,n=r.index.array,s=[],v=Uint16Array.from({length:e.count},(d,t)=>t);if(f){const d=Array.from({length:8},()=>[]);for(let t=0;t<e.count;t++){if(Math.abs(e.getY(t)-7)>.1)continue;const h=Math.round(e.getX(t)*7);(i=d[h])==null||i.push(t)}if(d.every(t=>t.length===8)){for(const t of[0,7]){const h=d[t],u=h[0],w=new H;for(const y of h)v[y]=u,w.x+=a.getX(y)/8,w.y+=a.getY(y)/8,w.z+=a.getZ(y)/8;l.setXYZ(u,l.getX(u),0,0),o.setXYZ(u,t===0?-1:1,0,0),a.setXYZ(u,w.x,w.y,w.z)}for(const t of[3,5])for(const h of d[t]){let u=-1/0;for(const w of d[t+1]){const y=l.getY(h)*l.getY(w)+l.getZ(h)*l.getZ(w)/.2116;y>u&&(v[h]=w,u=y)}}}}for(let d=0;d<n.length;d+=3){const t=v[n[d]],h=v[n[d+1]],u=v[n[d+2]];t===h||t===u||h===u||Math.abs(e.getY(t)-8)<.5||s.push(t,h,u)}r.setIndex(s)}function $t(r,f,e,l){return(r-e.x)**2+(f-e.z)**2<l*l}function _a(r){const f=r.instanceMatrix.setUsage(we),e=f.array.slice(),l=new Int32Array(r.count).fill(-1),{sin:o,cos:a,abs:n}=Math;return(s,v,i,d,t,h)=>{let u=0,w=!1;const y=e[4]*(s-16);for(let m=0;m<e.length;m+=16){const x=e[m+5]+y+e[m],k=n(e[m+10])+e[m+2],g=n(e[m+11]),b=k*o(x),M=g*k*a(x),A=e[m+6],j=e[m+12]+e[m+3]*b-e[m+7]*M,P=e[m+14]+e[m+7]*b+e[m+3]*M;let z=1.48+.126*n(k)+n(y)*1e-5+(i<4.52?3.53:0);if(d.visible&&$t(j,P,d.position,34+z)&&(z+=4.82),t)for(let T=0;T<t.length;T++)$t(j,P,t[T].position,5.81+z)&&(z+=3.21);const p=j-v.x,c=P-v.z,S=p*p+c*c;if(!(S>(z+32.1+29*A)**2)){if(h&&S>(z+11.1)**2){const T=e[m+13]-1.3*n(e[m+1])-1.38*e[m+15]-1.6,C=z+A;let q=!1;for(let W=0;W<6;W++){const F=h[W],N=F.normal,B=N.y>=0?-1.65:T;if(N.x*j+N.y*B+N.z*P+F.constant<-C){q=!0;break}}if(q)continue}if(l[u]!==m){l[u]=m,w=!0;for(let T=0;T<16;T++)f.array[u*16+T]=e[m+T]}u++}}w&&(f.needsUpdate=!0),r.count=u,r.visible=u>0}}function La(r,f,e,l){for(const u of["Sardine","Amberjack","Anthias"])qa(f[u],l==="low");const o=new Ye,a=new re,n=wt.clone(bt.fog);Object.assign(n,{terrain:{value:null},mapFrame:{value:new Xe},hasTerrain:{value:!1},gliderA:{value:new H(0,200,0)},gliderB:{value:new H(0,200,0)},gliderC:{value:new H(0,200,0)},now:{value:0},pulse:{value:1e3},eye:{value:new H},echo:{value:new H},whaleA:{value:new H},whaleB:{value:new H},presence:{value:0},whaleTurn:{value:new H},whaleTail:{value:new H}});const s=new te({uniforms:n,vertexShader:Ba,fragmentShader:Da,defines:l==="low"?{SHOAL_LOW:1}:{},vertexColors:!0,side:xe,fog:!0});l==="low"&&(n.halfHeight={value:195},s.onBeforeRender=u=>{const w=u.getRenderTarget();n.halfHeight.value=Math.max(1,((w==null?void 0:w.height)??u.domElement.height)*.5)});const v=[],i=new re,d=l==="low"?.38:l==="mid"?.67:1;function t(u,w,y,m,x,k,g,b,M,A,j,P,z,p){const c=Math.max(7,Math.round(w*d)),S=new Oe(f[u],s,c);S.name=u+" · shoal";const T=k*1.34+p+Math.abs(z)*1.4+(j<0?12:6);S.boundingSphere=new Qe(new H(y,m,x),T);const C=Math.min(.38*k,p*1.2),q=he(Ee(x));let W,F,N,B;for(let I=0;I<w;I++){if(I%6===0){const L=e()+e()-1,O=e()*6.2832,V=Math.sqrt(e()*(1-.61*L*L));W=L*A,F=p*V*Math.sin(O),N=C*V*Math.cos(O),B=e()*6.2832}const R=W+(.73*(I%3-1)+e()+e()-1)*M*1.57/k,D=F+((I%6<3?-.33:.33)+e()-.5)*M*1.46,_=N+(e()-.5)*M*2.35,E=m+D>q?k:-k;i.set(R,b,e()*6.28,y,D,g,B,m,_,(.76+.41*e())*M,E,x,Math.cos(P),Math.sin(P),j,z),I<c&&S.setMatrixAt(I,i)}r.add(S),S.boundingSphere.radius=T+9,v.push({mesh:S,radius:T+9,size:M,compact:l==="low"&&_a(S)})}t("Sardine",266,12,-5.7,-16,6.2,-.62,.222,.51,2.03,.84,.65,1.49,1.63),t("Amberjack",27,-10,-9.6,-14,9.5,1.32,-.163,.91,1.53,.71,-.41,1.27,1.22),t("Anthias",43,-16,-14.4,-27,4.2,.36,.166,.32,2.27,.75,1.14,.62,.69),t("Sardine",534,3,-13.95,-44,6.4,1.38,-.195,.54,2.13,.81,-.63,1.77,1.85),t("Amberjack",45,18,-12.7,-38,13.1,.71,.124,.85,1.41,.72,1.87,1.92,1.62),t("Anthias",46,16,-17.8,-48,3.1,-2.31,-.259,.365,2.42,-.67,.56,1.21,.92),t("Amberjack",56,-17,-18.2,-64,11,.1,-.165,.89,1.89,.68,.39,3.55,2.19),t("Sardine",414,21,-16.3,-73,9.5,3.89,.162,.54,2.43,.84,.11,1.36,1.81),t("Anthias",73,33,-18,-81,5.2,.42,-.261,.336,2.27,.88,-.04,1.51,1.08),t("Amberjack",31,13,-20.8,-98,13.6,1.45,-.142,.95,1.77,.69,1.21,2.41,2.16),t("Sardine",620,17,-26.9,-104,8.3,-3.89,.191,.58,1.52,.83,.18,2.21,2.43),t("Amberjack",67,28,-34.1,-121,14.4,-1.47,.139,.971,2.36,.62,-.36,2.93,2.17),t("Amberjack",69,-5,-52.1,-149,10.6,.41,.185,1.01,1.91,.83,.21,2.03,2.47),t("Amberjack",24,-9,-59.7,-171,17,1.03,-.126,1.12,1.64,.8,-1.55,2.31,1.44),t("Anthias",44,-5,-18.7,-33,2.7,-.91,-.24,.36,1.47,-.81,-.64,.49,.76),t("Anthias",62,4,-22.1,-64,3.2,.37,-.232,.39,1.85,-.79,.13,.59,1.1),t("Anthias",43,22,-24.5,-85,3.48,1.4,.25,.38,1.92,-.79,.23,.85,.84),t("Amberjack",54,6,-42.6,-134,10.3,-4.52,.164,.96,1.42,.64,.15,2.26,1.57),t("Amberjack",19,-11,-78.3,-181,13.4,2.5,-.15,.91,1.24,.75,.93,2.1,1.7);function h(u,w,y,{whale:m,swimming:x},k,g){n.now.value=u,y<n.pulse.value&&n.echo.value.copy(w),n.pulse.value=y??1e3,n.eye.value.copy(w),n.presence.value=+m.visible,n.whaleA.value.set(-9.5,0,0).applyQuaternion(m.quaternion).add(m.position),n.whaleB.value.set(13,0,0).applyQuaternion(m.quaternion).add(m.position);const b=(x==null?void 0:x.z)??.03,M=x?1.74*Math.sin(x.w-2.635)*x.y:0;n.whaleTurn.value.set(0,0,-.5*b).applyQuaternion(m.quaternion),n.whaleTail.value.set(0,M,0).applyQuaternion(m.quaternion),k&&(n.gliderA.value=k[0].position,n.gliderB.value=k[1].position,n.gliderC.value=k[2].position);const A=l==="low"&&(g==null?void 0:g.projectionMatrix)&&o.setFromProjectionMatrix(a.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)).planes;for(const{mesh:j,radius:P,size:z,compact:p}of v){const c=w.distanceToSquared(j.boundingSphere.center);j.visible=w.y<.92&&c<(P+34+z*1.18*29)**2,j.visible&&p&&p(u,w,y,m,k,A)}}return{update:h,setTerrain(u){n.terrain.value=u,n.mapFrame.value=u.userData.origin,n.hasTerrain.value=!0}}}const Ia=`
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
}`,Na=`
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
}`;function Ra(r,f,e){const{sin:l,cos:o,atan2:a,hypot:n}=Math;f.computeBoundingSphere(),f.boundingSphere.radius+=.42;const s=[[9,-15.97,-58,12.7,3.6,0,.124,1,.21],[11,-8.26,-64,12.7,4.6,-.93,.124,.82,-.16],[16,-23.16,-113,15.6,5.4,2.94,-.109,.93,.19]],v=s.map((u,w)=>{const y=new te({uniforms:{beat:{value:0},marking:{value:w*.39},grain:{value:e}},vertexColors:!0,vertexShader:Ia,fragmentShader:Na}),m=new le(f,y);return m.name="Mobula "+(w+1),m.scale.setScalar(u[7]),r.add(m),m});let i=1e3;const d=new H,t=G.smoothstep;function h(u,w,y,m){y<i&&d.copy(w),i=y;for(let x=0;x<s.length;x++){const[k,g,b,M,A,j,P,z,p]=s[x],c=v[x],S=j+(u-28.6)*P,T=u*(1.61+.087*x)+3.51*x,C=-M*P*o(S),q=-A*P*l(S),W=a(q,-C);c.position.set(k-M*l(S),g+.25*l(S+.27)-.082*l(T),b+A*o(S));const F=m==null?void 0:m.userData.at;if(F){let E=-1/0;for(let O=-2;O<=2;O++){const V=1.4*z*O;E=Math.max(E,F(c.position.x+V*l(W),c.position.z+V*o(W))+(.92+.64*Math.abs(V)))}const L=E-c.position.y;c.position.y+=.5*(L+Math.sqrt(L*L+.64))}const N=w.distanceTo(c.position),B=1-t(N,2.1,8.3),I=y-d.distanceTo(c.position)/23,R=t(I,.11,.65)*(1-t(I,.68,2.9))*(1-t(N,8,27)),D=Math.tanh(.72*((w.x-c.position.x)*l(W)+(w.z-c.position.z)*o(W))),_=(.17*B+.11*R)*D;c.visible=w.y<.92&&N<164+z*(f.boundingSphere.radius+f.boundingSphere.center.length()),c.rotation.set(p*o(S)+.067*l(T*.69)+_,W,-a(.25*P*o(S+.27),n(C,q))+.036*o(T),"YZX"),c.material.uniforms.beat.value=T+.38*R+.24*B}return v}return h}const ae=192,Ge=252,st=22;function Ea(r,f){const e=new Float32Array(ae*Ge);for(let s=0;s<Ge;s++)for(let v=0;v<ae;v++)e[s*ae+v]=f.bed(v-ae/2,st-s);const l=new re,o=new Ke;r.updateMatrixWorld(!0),r.traverse(s=>{if(!(!s.isInstancedMesh||!/^(Atoll|Ledge|Fan|Meadow|Elk|Plates|Sponges)/.test(s.name))){s.geometry.boundingBox||s.geometry.computeBoundingBox();for(let v=0;v<s.count;v++){s.getMatrixAt(v,l),o.copy(s.geometry.boundingBox).applyMatrix4(l.premultiply(s.matrixWorld));const i=Math.max(0,Math.floor(ae/2+o.min.x)),d=Math.min(ae-1,Math.ceil(ae/2+o.max.x)),t=Math.max(0,Math.floor(st-o.max.z)),h=Math.min(Ge-1,Math.ceil(st-o.min.z));for(let u=t;u<=h;u++)for(let w=i;w<=d;w++){const y=w+u*ae;e[y]=Math.max(e[y],o.max.y)}}}});for(let s=0;s<e.length;s++)s>=ae&&(e[s]=Math.max(e[s],e[s-ae]-.86)),s%ae&&(e[s]=Math.max(e[s],e[s-1]-.86));for(let s=e.length-1;s>=0;s--)s+ae<e.length&&(e[s]=Math.max(e[s],e[s+ae]-.86)),(s+1)%ae&&(e[s]=Math.max(e[s],e[s+1]-.86));const a=Uint8Array.from(e,s=>Math.min(255,Math.max(0,Math.floor(-s*2)))),n=new ze(a,ae,Ge,Je);return n.magFilter=n.minFilter=ke,n.userData.origin=new Xe(ae/2+.5,st+.5,1/ae,1/Ge),n.userData.at=(s,v)=>{const i=G.clamp(s+ae/2,0,ae-1.01),d=G.clamp(st-v,0,Ge-1.01),t=Math.floor(i),h=Math.floor(d),u=h*ae+t;return-.5*G.lerp(G.lerp(a[u],a[u+1],i-t),G.lerp(a[u+ae],a[u+1+ae],i-t),d-h)},n.needsUpdate=!0,n}function Oa(r,f,e,{sections:l,position:o,uv:a,attachment:n,start:s,h:v}){const i=[],d=[],t=[],h=[],{sin:u,cos:w,PI:y}=Math,m=G.smoothstep,x=new H,k=new H,g=new H,b=e?28:42,M=e?8:12,A=[...l.keys()].filter(C=>l.get(C).length>32);if(!A.length)return()=>{};let j=1/0,P=-1/0;const z=[-8.88,-6.67,-4.75,-2.51,-.16,2.39];for(const C of[1,-1])for(const q of z){const W=A.reduce((I,R)=>Math.abs(I-q)<Math.abs(R-q)?I:R),F=l.get(W).sort((I,R)=>a.getX(I)-a.getX(R)),N=C*3.74+1.63*W,B=m(W,-7.2,-.3);for(let I=0;I<=b;I++){const R=I/b,D=.5-.49*R,_=C>0?D:1-D;let E=1;for(;E<F.length-1&&a.getX(F[E])<_;)E++;const L=F[E-1],O=F[E],V=G.clamp((_-a.getX(L))/Math.max(1e-5,a.getX(O)-a.getX(L)),0,1);g.fromBufferAttribute(o,L).lerp(k.fromBufferAttribute(o,O),V);const U=.16+.47*B+.09*u(N+R*9);let Z=1;for(;Z<108&&n(k,Z,0,g).y<U;)Z++;n(x,Z-1,0,g);const J=G.clamp((U-x.y)/Math.max(1e-4,k.y-x.y),0,1),K=s+(Z-1+J)*v;j=Math.min(j,K),P=Math.max(P,K+1.15);const ee=(k.x-x.x)/v,ie=(k.y-x.y)/v,se=(k.z-x.z)/v;x.lerp(k,J);const ne=.52*u(14*R+N)+.31*u(27*R-N)+.17*w(49*R+N),de=Math.max(0,u(32*R+N+ne*2))**3,ye=1-m(W,-7.1,-3.8),Ae=Math.min(8.52,2.03+.64*ie+.67*B)+1.26*ye+.81*ne+.5*de,Se=u(y*R),Le=-w(y*R);for(let be=0;be<=M;be++){const ce=be/M,pe=m(ce,.73,1),Pe=u(ce*1.61)-.115*pe,Ve=.44*u(5*ce+ne*2+N)+.65*ne,pt=1.94+1.17*pe+.75*(1-Pe)+Ve,We=i.length/3;i.push(x.x,x.y,x.z),d.push(ee*(.52+.32*Pe)+Le*pt*.72+Ve*.44,(.11+.89*Pe)*Ae+.62*pe*(de-.42),se*.77+C*(.82+Se*pt+.46*Ve)),t.push(K,R,ce,N),I&&be&&h.push(We-M-2,We-M-1,We,We-M-2,We,We-1)}}}const p=new _e;p.setAttribute("position",new fe(i,3)),p.setAttribute("velocity",new fe(d,3)),p.setAttribute("release",new fe(t,4)),p.setIndex(h);const c=new te({uniforms:f,vertexShader:Xa,fragmentShader:Ya,transparent:!0,side:xe,forceSinglePass:!0,depthWrite:!1}),S=new le(p,c);S.name="Breach • displaced water",S.frustumCulled=!1,S.layers.enable(8),S.renderOrder=5,r.add(S);const T=e&&gt(p,p.attributes.release,j,P,()=>1.15,.25);return C=>{S.visible=C>j&&C<P,T&&S.visible&&T(C)}}const Xa=`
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
}`,Ya=`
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
}`;function Va(r,f,e,l=!1){const o=f.children[0].geometry,{position:a,normal:n,uv:s}=o.attributes,v=[],i=[],d=[],t=new Map;for(let D=0;D<a.count;D++){const _=s.getX(D),E=s.getY(D),L=a.getX(D);Math.abs(E-1)<.05&&_>.29&&a.getZ(D)<0&&n.getY(D)<.46&&d.push(D),!(E>.05||L<-9.8)&&(L<-.47&&_>.466&&_<.636&&v.push(D),L<3.6&&(t.has(L)||t.set(L,[]),t.get(L).push(D)),L>-5.7&&L<2.71&&_>.751&&i.push(D))}const h=co(o,e),u=[],w=[],y=[],m=3.95,x=1/42;for(let D=0;D<165;D++)h.update(m+x*D),h.whale.updateMatrix(),u.push(h.whale.matrix.clone()),w.push(h.swimming.clone()),y.push(h.wings.clone());h.whale.children[0].material.dispose();let k=6803;const g=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296,b={pos:[],speed:[],data:[]},M={pos:[],speed:[],data:[]},A=[],j=new H,P=new H,z=new H,p=new H;function c(D,_,E,L=j){return Aa(D,L,E,w[_],y[_]).applyMatrix4(u[_])}for(let D=0;D<414;D++){const _=D<163?v:D<339?i:d,E=_===i,L=_===d,O=_[Math.floor(g()*_.length)],V=L?s.getX(O):0;j.fromBufferAttribute(a,O);let U=1;for(;U<99&&c(P,U,V).y<.19;)U++;if(U===99)continue;const Z=g(),J=L?Math.max(U+1,Math.floor(54+Z**1.24*55+7*V)):U+Math.floor(1+Z**1.34*34),K=7+Math.floor(g()*11),ee=(.021+.113*g()**2)*(E?1.16:L?.49:.91),ie=(E?.11:.84)+g()*.87,se=(g()-.17)*(E?2.85:.75),ne=g(),de=b.pos.length/3;for(let ye=0;ye<=K;ye++){const Ae=J+ye,Se=ye/K,Le=m+Ae*x;c(P,Ae,V),c(p,Ae-1,V),c(z,Ae+1,V),p.subVectors(z,p).multiplyScalar(.5/x),p.x=(E?.17:.79)*p.x+.33*Math.sin(4.9*Se+ne*15)+(E?ne*1.37:L?.45*V:0),p.y=(E?.84:L?.81:.48)*p.y-ie*(L?.43:1)-.29*Se,p.z=L?.83*p.z-.41-se:.74*p.z+se;const be=ee*(.52+g()*.46)*Math.sin(.04+3.06*Se);for(const pe of[-1,1])b.pos.push(P.x+pe*be,P.y,P.z),b.speed.push(p.x-.048*pe,p.y,p.z+.075*pe),b.data.push(Le,pe,Se,ne);const ce=de+2*ye;ye>0&&A.push(ce-2,ce-1,ce,ce,ce-1,ce+1);for(let pe=0;pe<2;pe++)M.pos.push(P.x+be*(2*g()-1),P.y,P.z),M.speed.push(p.x+(g()-.5)*1.96,p.y+1.21-g()*2.14,p.z+(g()-.5)*1.58),M.data.push(Le,(.011+.034*g())*(L?.81:1),g(),g()**(L?.58:1))}}const S=72;let T=!0,C=-1/0;for(const[D,_]of[...t].sort(([E],[L])=>E-L)){if(D>=-.81)break;if(D-C<.119)continue;const E=_.filter(O=>s.getX(O)>.263&&s.getX(O)<.54);if(!E.length)continue;C=D;let L=0;for(let O=0;O<S;O++){const V=O*2+8,U=m+x*V,Z=u[V];let J=1/0;for(const ee of E)P.fromBufferAttribute(a,ee).applyMatrix4(Z),P.y<J&&(J=P.y,j.fromBufferAttribute(a,ee));c(P,V,0),!L&&P.y>.02&&(L=U),c(p,V-1,0),c(z,V+1,0),p.subVectors(z,p).multiplyScalar(.5/x),p.x=.93*p.x+.22*Math.sin(2.3*D+2.84*U),p.y=Math.min(p.y*.45,p.y)-.73+.15*Math.sin(3.76*D),p.z+=.34*Math.sin(2.9*D+1.37*U);const K=b.pos.length/3;if(b.pos.push(P.x,P.y-.007,P.z),b.speed.push(p.x,p.y,p.z),b.data.push(U,D,U,-1-(L?U-L:0)),!T&&O>0&&A.push(K-1-S,K-S,K-1,K-1,K-S,K),L&&U-L<1.66)for(let ee=0;ee<2;ee++)M.pos.push(P.x+.23*(g()-.5),P.y,P.z),M.speed.push(p.x+.99*(g()-.6),p.y+.63-1.74*g(),p.z+.92*(g()-.5)),M.data.push(U,.009+.033*g(),g(),g())}T=!1}const q={time:{value:0},grain:{value:e},viewport:{value:new Xe(0,0,844,390)}},W=Oa(r,q,l,{sections:t,position:a,uv:s,attachment:c,start:m,h:x});function F(D,_){const E=new _e;E.setAttribute("position",new fe(D.pos,3)),E.setAttribute("velocity",new fe(D.speed,3)),E.setAttribute("release",new fe(D.data,4)),_||E.setIndex(A);const L=new te({uniforms:q,defines:_?{BEADS:1}:{},transparent:!0,depthWrite:!1,side:xe,vertexShader:`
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
      `});L.forceSinglePass=!0;const O=_?new Dt(E,L):new le(E,L);return _&&(O.onBeforeRender=V=>V.getCurrentViewport(q.viewport.value)),O.name=_?"Shedding droplets":"Gravity runoff",O.frustumCulled=!1,O.renderOrder=_?7:6,r.add(O),O}const N=F(b,!1),B=F(M,!0),I=l&&gt(N.geometry,N.geometry.attributes.release,m,8.55,(D,_)=>D.getW(_)<0?1.23:.72),R=l&&gt(B.geometry,B.geometry.attributes.release,m,8.55,()=>1.22);return D=>{q.time.value=D,W(D),N.visible=B.visible=D>m&&D<8.55,l&&N.visible&&(I(D),R(D))}}function Ft(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function Ua(){const f=new Uint8Array(262144),e=Ft(77369);for(let o=0;o<4;o++){const a=8<<o,n=Float32Array.from({length:a*a},e),s=(i,d)=>n[i%a+a*(d%a)],v=i=>i*i*(3-2*i);for(let i=0;i<256;i++){const d=i*a/256,t=Math.floor(d),h=v(d-t);for(let u=0;u<256;u++){const w=u*a/256,y=Math.floor(w),m=v(w-y),x=(1-h)*((1-m)*s(y,t)+m*s(y+1,t))+h*((1-m)*s(y,t+1)+m*s(y+1,t+1));f[4*(i*256+u)+o]=255*x}}}const l=new ze(f,256,256);return l.wrapS=l.wrapT=yt,l.magFilter=ke,l.minFilter=oo,l.generateMipmaps=!0,l.needsUpdate=!0,l}async function Za({scene:r,asset:f,tier:e}){const l=await new ft().loadAsync(f("deepseek/life/pelagic.glb")),o={};l.scene.traverse(b=>{b.isMesh&&(o[b.name]=b.geometry,b.material.dispose())});const a=e==="low",n=new lt;n.name="Open water";const s=Ua(),v=co(o.Musculus,s,a?o.MusculusShade:null),i=Va(n,v.whale,s,a),d=Fa(n,s,Ft(1752),a),t=La(n,o,Ft(6013),e),h=Ra(n,o.Birostris,s);n.add(v.whale),r.add(n);let u;function w(b){u==null||u.dispose(),u=Ea(r,b),t.setTerrain(u)}let y=-1/0,m=1e3,x=-1/0;function k({t:b,intro:M,camera:A,position:j,ping:P=1e3}){const z=M<16?M:Math.max(16,b);b<x&&(y=-1/0,m=1e3),P<m&&P<4.52&&b-y>=4.52&&(y=b-P),m=P,x=b;const p=Math.min(1e3,b-y);v.update(z,j),i(z),d.update(z,A),t.update(b,j,p,v,h(b,j,p,u),A)}function g(){n.removeFromParent(),u==null||u.dispose();const b=new Set([...Object.values(o),s]);n.traverse(M=>{M.isInstancedMesh&&M.dispose(),M.geometry&&b.add(M.geometry),M.material&&b.add(M.material)});for(const M of b)M.dispose()}return{whale:v.whale,update:k,dispose:g,setTerrain:w}}function Ha(r){let f,e,l,o,a,n,s,v,i,d,t,h;const u=[],w=new Set;function y(A,j=1){const P=f.createGain();return P.gain.value=j,P.connect(A),u.push(P),P}function m(A){return w.add(A),A.onended=()=>{w.delete(A),A.disconnect()},A}function x(){if(f||!r.unlocked)return;f=r.context,i=y(r.bus("ambience")),v=y(r.bus("sfx")),n=f.createDelay(3),n.delayTime.value=1.32,u.push(n),s=y(n,.38),n.connect(i);const A=f.createBiquadFilter();A.frequency.value=640,u.push(A),n.connect(A),A.connect(y(n,.56));const j=f.createBuffer(1,f.sampleRate*7,f.sampleRate),P=j.getChannelData(0);let z=0;for(let S=0;S<P.length;S++)z=.67*z+.33*(Math.random()-.5),P[S]=z;h=j;const p=m(f.createBufferSource());p.buffer=j,p.loop=!0,l=f.createBiquadFilter(),l.frequency.value=1540,u.push(l),e=y(i,0),p.connect(l).connect(e),p.start(),o=y(i,0),a=m(f.createOscillator()),a.type="triangle",a.connect(o),a.start();const c=m(f.createBufferSource());c.buffer=j,c.loop=!0,c.playbackRate.value=.83,t=f.createBiquadFilter(),t.type="bandpass",t.Q.value=.8,t.frequency.value=300,u.push(t),d=y(v,0),c.connect(t).connect(d),c.start()}function k(A,j,P,z,p=0,c=.016){if(!f)return;const S=m(f.createOscillator()),T=f.createGain(),C=f.currentTime+p;S.frequency.setValueAtTime(A,C),S.frequency.exponentialRampToValueAtTime(j,C+P*.82),T.gain.setValueAtTime(1e-5,C),T.gain.linearRampToValueAtTime(z,C+c),T.gain.exponentialRampToValueAtTime(1e-5,C+P),S.connect(T),T.connect(v),T.connect(s),S.start(C),S.stop(C+P+.03)}function g(A=1){for(const[j,P,z,p]of[[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]])for(const[c,S]of[[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]])k(P*c,z*c,p,S*A,j,.68+c*.09)}function b(A,j,P,z,p,c,S,T,C,q){var D;const W=f.currentTime+A,F=W+C,N=m(f.createBufferSource()),B=f.createGain(),I=f.createBiquadFilter(),R=(D=f.createStereoPanner)==null?void 0:D.call(f);N.buffer=h,I.type="bandpass",I.Q.value=c,I.frequency.setValueAtTime(z,W),I.frequency.exponentialRampToValueAtTime(p,F),B.gain.setValueAtTime(0,W),B.gain.linearRampToValueAtTime(P,W+S),B.gain.linearRampToValueAtTime(.68*P,W+T),B.gain.exponentialRampToValueAtTime(.001,F),N.connect(I).connect(B),R?(R.pan.value=q,B.connect(R).connect(v)):B.connect(v),N.start(W,j,C)}function M(A,j,P,z=0){if(x(),!f)return;const p=f.currentTime;l.frequency.setTargetAtTime(2120-1940*j,p,.14),e.gain.setTargetAtTime((.217-.083*j)*(.78+.2*Math.sin(A*1.22)+.13*Math.cos(A*.61)),p,.23),o.gain.setTargetAtTime((.004+.026*P+.02*z)*j,p,.15),a.frequency.setTargetAtTime(48+P*34+z*22+1.2*Math.sin(A*11),p,.13),d.gain.setTargetAtTime(.62*z*z*j,p,.08),t.frequency.setTargetAtTime(260+900*z,p,.1)}return{update:M,whale:g,note(A){k(A,A*1.001,1.2,.024),k(A*2.01,A*2,1.5,.006)},ping(){k(1060,822,2.33,.049),k(533,412,1.84,.022)},exhale(){f&&(b(0,4.24,.49,1780,850,.84,.095,.38,1.68,.14),b(.08,2.17,1.05,452,212,.91,.13,.46,1.46,.12))},rise(){f&&(b(0,.18,.89,438,241,.7,.16,.47,1.88,-.28),b(.22,3.65,.47,1820,984,.69,.19,.64,2.2,.19),b(.81,1.35,.28,2450,1480,.55,.16,.68,1.72,-.26))},impact(){f&&(b(0,.12,1.77,1330,490,.66,.018,.12,.83,-.34),b(.07,1.14,3.84,258,85,.62,.094,.48,2.51,-.08),b(.17,.7,1.88,743,272,.57,.12,.53,2.05,.28),b(.34,2.2,.68,2890,1210,.72,.26,.94,2.87,-.58),b(.51,3.1,.77,2450,1130,.66,.29,.88,2.8,.64),b(1.13,4,1.12,1350,360,.56,.25,.58,2.52,.05),k(78,38,1.3,.061,.06,.09))},dip(){k(147,36,2.2,.18,0,.09)},pause(A){if(f)for(const j of[i,v])j.gain.setTargetAtTime(+!A,f.currentTime,.05)},dispose(){for(const A of w)A.stop(),A.disconnect();for(const A of u)A.disconnect()}}}const Ga={200:`刚才还看得见红色。
我回头找了两次。
原来会先消失的，也有颜色。`,1e3:`把灯关掉以后，等了一会儿。
有东西慢慢亮起来。
它大概也在等我安静。`,4e3:`今年有几次，朋友问我好不好。
我写了很长一段，又删了。
现在想想，发个「不太好」就够了。`,10909:`到底了。
想了一路，也没想出明年会怎样。
倒是有点想给那个人回个电话。`};function $a(r,f){const e=document.createElement("div");e.className="hide-in-immersive",e.style.cssText="position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000",e.innerHTML=`<div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));top:8%;font:400 11px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:rgba(211,245,255,.82);transition:opacity .65s"></div>
 <div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:calc(84 * var(--vw, 1vw))">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(calc(6 * var(--vw, 1vw)),var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`,r.ui.append(e);const[l,o,a,n]=e.children,[s,v]=o.children,i=document.createElement("button");i.setAttribute("aria-label","悬停观察"),i.style.cssText="position:absolute;right:max(calc(6 * var(--vw,1vw)),var(--safe-right));top:calc(8% - 14px);min-width:56px;height:44px;padding:0;border:0;background:none;color:#e3f9ff;letter-spacing:.15em;font:400 12px var(--sans);text-shadow:0 1px 4px #02263a;pointer-events:none;opacity:0;cursor:pointer;transition:opacity .35s",i.style.touchAction="none";let d=null,t=-1/0;const h=()=>{f(),i.blur()};i.onpointerdown=j=>{j.pointerType==="touch"&&j.isPrimary&&(d={id:j.pointerId,x:j.clientX,y:j.clientY})},i.onpointercancel=()=>{d=null},i.onpointerup=j=>{if(!d||j.pointerId!==d.id)return;const P=d;d=null,t=performance.now(),Math.hypot(j.clientX-P.x,j.clientY-P.y)<14&&h()},i.onclick=j=>{j.detail>0&&performance.now()-t<650||h()},e.append(i);let u=0,w=0,y=0,m=0,x=!1,k=-1,g=0;function b(){v.style.opacity=+x,v.style.transform=x?"none":"translateY(5px)",v.style.display=x?"block":"none"}s.onclick=()=>{x=!x,y=x?17:5,b()};function M(j,P){u=8,y=0,g=j,x=!1,b(),s.textContent="已深度思考（用时 "+Math.max(1,Math.round(P))+" 秒）",v.textContent=Ga[j],a.textContent=j===10909?"奋斗者号　2020.11.10":""}function A(j,P=5){n.textContent=j,w=P}return{think:M,tell:A,reset(){u=w=y=m=0,g=0},update(j,P,z,p=!1){const c=z&&P<10909;i.disabled=!c,i.style.pointerEvents=c?"auto":"none",i.style.opacity=c?p?1:.78:0;const S=p?"继续下潜":"悬停";i.textContent!==S&&(i.textContent=S,i.setAttribute("aria-label",p?S:"悬停观察")),u-=j,w-=j,y-=j,m+=j;const T=Math.round(P);T!==k&&(k=T,m=0,l.textContent="−"+String(T).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" m"),l.style.opacity=z?m>6&&T!==10909?.36:1:0;const C=z&&(u>0||y>0);o.style.opacity=+C,s.style.pointerEvents=C?"auto":"none",a.style.opacity=+(C&&g===10909),n.style.opacity=+(z&&w>0&&!(C&&x))}}}function Ka(r,f,e,l){const{canvas:o}=r,a=new Map;let n=null,s=!1,v=0,i=0,d=0;function t(m){!f()||m.button>0||m.clientX>innerWidth-r.reserved.r&&m.clientY>innerHeight-r.reserved.r||(a.set(m.pointerId,{x:m.clientX,start:m.clientX,y:m.clientY,prevY:m.clientY,time:m.timeStamp,moved:!1}),a.size===2&&(s=!0,n=null,i=0),o.hasPointerCapture(m.pointerId)===!1&&m.isTrusted&&o.setPointerCapture(m.pointerId))}function h(m){const x=a.get(m.pointerId);!x||s||(Math.hypot(m.clientX-x.start,m.clientY-x.y)>7&&(x.moved=!0),x.moved&&(v+=(m.clientX-x.x)*13/innerWidth,d+=(x.prevY-m.clientY)/innerHeight),x.x=m.clientX,x.prevY=m.clientY)}function u(){a.clear(),s=!1,i=0,n=null,v=d=0}function w(m){const x=a.get(m.pointerId);x&&(a.delete(m.pointerId),s?(a.size===1&&m.timeStamp-x.time<370&&l(),a.size||(s=!1)):!x.moved&&m.timeStamp-x.time<300&&(n&&m.timeStamp-n.timeStamp<330?(n=null,l()):n=m),i=0)}const y={pointerdown:t,pointermove:h,pointerup:w,pointercancel:u,lostpointercapture:m=>{a.has(m.pointerId)&&u()}};for(const[m,x]of Object.entries(y))o.addEventListener(m,x);return{cancel:u,dispose(){for(const[m,x]of Object.entries(y))o.removeEventListener(m,x)},read(m){n&&performance.now()-n.timeStamp>335&&(e(n.clientX,n.clientY),n=null),i=a.size===1&&!s&&![...a.values()][0].moved?i+m:0;const k=v,g=d;return v=d=0,{change:k,vertical:g,hold:Math.max(0,i-.21)}}}}const Tt=[[0,0,1],[3.75,3.65,.81],[4.96,4.49,.86],[5.85,5.38,.93],[6.4,5.75,.35],[7.5,6.04,.225],[8.8,6.34,.248],[9.4,6.63,.84],[10,7.31,1.18],[10.8,8.12,.86],[11.5,8.65,.71],[13.75,10.22,.79],[14.45,10.92,1]];function fo(r){for(let f=1;f<Tt.length;f++){const[e,l,o]=Tt[f];if(r>e)continue;const[a,n,s]=Tt[f-1],v=(r-a)/(e-a);return n+(l-n)*v*v*(3-2*v)+(e-a)*v*(1-v)*(s*(1-v)-o*v)}return r-3.53}function Kt(r){let f=0,e=19.53;for(let l=0;l<24;l++){const o=(f+e)*.5;fo(o)<r?f=o:e=o}return(f+e)*.5}const $e=[6,42,104,233,640,1350,3e3,5450,7930,9910,10909],Ja={sun:14,water:6,whale:23,twilight:270,sonar:980,jelly:1560,midnight:2600,tree:10909,seabed:10909,landing:10909};function it(r){const f=qe(r)*10,e=Math.min(9,Math.floor(f));return Math.round(G.lerp($e[e],$e[e+1],f-e))}function Qa(r){const f=$e.findIndex(e=>e>=r);return f<0?1:f===0?0:(f-1+(r-$e[f-1])/($e[f]-$e[f-1]))*.1}const De=(...r)=>new H(...r),ss={id:"deepseek",supportsPreview:!0,async mount(r){var _t;const{params:f}=r,e=new to,l=new vt(49,1,.08,1280),o={};for(const Y of["time","age","wet","day","progress","wake","lit","ping"])o[Y]={value:0};for(const Y of["beacon","eye","aim","echo"])o[Y]={value:De()};o.lastEcho={value:new Xe(0,0,0,100)},r.progress(.08);const[a,n]=await Promise.all([Fo(r,e,o),Za({scene:e,asset:r.asset,tier:r.quality})]),[s,v]=await Promise.all([ia(r,e,a,o),Ko(r,e,a,o)]),i=await Oo(r,e,a,o);(_t=n.setTerrain)==null||_t.call(n,a),r.progress(.7);const d=fa(r,e,o,n.whale),t=xa(r,e,a,o),h=Yo(e,o,r.quality==="low"),u=vo(r.audio,"sea"),w=Ha(r.audio),y=$a(r,ye),m=r.settings().reducedMotion,x=De(),k=De(),g=De(),b=l.position,M=new vt,A=De();let j=0,P=r.mode==="preview",z=0,p=0,c=0,S=-1,T=!1,C=!1,q=f.has("time"),W=!0,F=0,N=0,B=0,I=0,R=!0,D=1,_=100,E={},L=0,O=!1,V=0,U=0,Z=0,J=0,K=0,ee=0,ie=0,se=0;const ne=Ka(r,()=>!P&&!T&&c>=16,be,Se),de=new le(a.geo("Port"),new te({vertexColors:!0,uniforms:o,side:xe,vertexShader:`varying vec3 c,n;void main(){
     n=normal;c=color.rgb;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec3 c,n;uniform float day,wake,wet;
   void main(){
     float light=pow(max(0.,dot(normalize(n),normalize(vec3(-.37,.2,.84)))),7.);
     gl_FragColor=vec4(c*vec3(.23,.55,.76)*(.045+light*.52)*(.18+.72*day+.29*wake),smoothstep(0.,.27,wet));
   }`}));de.renderOrder=80,de.material.transparent=!0,de.material.depthFunc=Po,de.material.forceSinglePass=!0,l.add(de),e.add(l);function ye(){P||T||c<16||p>=1||(O=!O,ne.cancel(),I=0,O?(V=b.y,Z=ee,J=K,y.tell("已悬停 · 拖动环顾四周",3)):(ee=Math.atan2(Math.sin(ee),Math.cos(ee)),ie=se=0,y.tell("",0)),r.haptic(6))}function Ae(Y){Y.code==="Space"&&!Y.repeat&&Y.target.tagName!=="BUTTON"&&c>=16&&!T&&!P&&p<1&&(Y.preventDefault(),ye())}window.addEventListener("keydown",Ae);function Se(){S>=0||(R=!R,r.haptic(7),w.note(R?523:392))}function Le(){const Y=De().copy(a.heart).project(l);return{x:(1+Y.x)*.5,y:(1-Y.y)*.5}}function be(Y,$){if(!(S>0)){if(S===0){const oe=Le();if(Math.hypot(Y-oe.x*innerWidth,$-oe.y*innerHeight)>Math.max(38,innerHeight*.144)){y.tell("轻触树根间的光",3);return}S=.001,R=!1,r.haptic(21),w.note(164.81),_=100,y.tell("",0);return}o.lastEcho.value.copy(o.echo.value).setW(_),_=0,o.echo.value.copy(b),w.ping(),r.haptic(6)}}function ce(Y){const $=Number(f.get("depth")??Ja[Y]??(Number(Y)||0));p=qe(Number(f.get("p")??Qa($)));const oe=f.get("time");z=Number(oe??(Y==="tree"?12:0)),c=P?0:Y==="breach"||Y==="surface"||!Y&&!f.has("p")&&!f.has("depth")?Math.min(16,z):16,c===16&&z<16&&(z+=16),j=Kt(c),S=p>=1?Y==="tree"?Number(oe??12):0:-1,O=!1,U=0,B=N=F=I=L=0,K=ee=ie=se=0,R=f.get("lamp")!=="0",D=+R,_=Y==="sonar"?1:100,o.lastEcho.value.w=100,C=!1,W=!0,y.reset(),ne.cancel()}function pe(){const Y=X(8.9,15.99,c),$=X(8.65,14.5,c),oe=m?0:Math.sin(.88*(z-U))*.098,Me=X(.8,1,p),ue=X(3,10,S),ve=Ne(p)+N*Re(p),je=4-350*p,et=Math.max(he(p),a.bed(ve,je)+3.5);b.set(ve*Y+1.1*Math.sin(c*.41)*(1-Y),G.lerp(3.1,et,$)+oe*(1-Me),19-15*Y-350*p),O&&(b.y=V);const Ue=qe(p+.055),Ie=X(.016,.094,p)*(1-X(.73,.855,p)),ho=Math.sin(15*p+.53)*.18+Math.sin(28*p)*.13,mo=(Ne(Ue)-Ne(p))*.62;if(g.set(ve+mo+Ie*19*ho,he(Ue)+.55,je-19.25),g.y+=2*(1-X(0,.05,p))-Ie*(4.4+1.9*Math.cos(18*p-2))*(1-X(.48,.72,p))+1.9*Ie*X(.48,.7,p),p<.09&&(g.x*=X(0,.09,p)),g.lerp(x.copy(a.origin).add(k.set(0,14.54+ue*1.95,0)),X(.7,.983,p)),c<16){const Ze=1-X(8,14,c),Te=X(2.51,5.68,c),He=X(6.15,8.64,c),dt=5.4-5.5*Te-7.6*He,tt=X(4.41,5.8,c)*(1-X(6.1,7.51,c)),Ce=X(7.24,8.16,c)*(1-X(8.24,10.14,c)),kt=De(dt,.7+2.88*Te-2.82*He+.84*tt+1.98*Ce,-10).lerp(De(-9.5,-6,-23),1-Ze);g.lerp(kt,1-X(12,16,c))}if(l.lookAt(g),l.rotation.reorder("YXZ"),l.rotation.y+=ee,l.rotation.x=G.clamp(l.rotation.x+K,-1.49,1.48),l.fov=(c<16?21+11.6*X(2.75,5.41,c)+19.4*X(8,16,c):52)+5*X(.018,.146,p)+6*Me+Math.max(0,1.5-l.aspect)*19,c<12&&b.y>-.6){const Ze=X(2.55,5.94,c),Te=X(6.16,8.56,c),He=X(4.36,5.78,c)*(1-X(6.43,7.65,c)),dt=X(6.69,7.53,c)*(1-X(8.38,10.23,c)),tt=X(6.16,7.63,c)*(1-X(8.33,10.5,c)),Ce=b.y>=.6?l:M,kt=m?0:.115*Math.sin(2.11*z)+.06*Math.sin(3.42*z),uo=G.lerp(1.89+kt-.53*Ze+.24*Te,b.y,X(9.78,10.77,c)),ht=X(5.68,6.59,c)*(1-X(6.82,7.82,c)),At=X(4.09,4.93,c)*(1-X(5.05,5.77,c));Ce.position.set(1.56-6.92*Ze-4.54*Te-2.13*tt,Math.max(.53,uo),-35-3.8*Te-3.65*tt+1.2*Math.sin(.49*z)-6.79*ht-6.81*At),A.set(6.2-7.82*Ze-5.6*Te-1.11*tt-2.83*X(2.78,4.52,c)*(1-X(4.58,5.95,c)),.08+4.87*He+3.54*dt-1.72*X(9.3,11.3,c),-10),A.x+=-.17*ht+2.37*At-.19*He;const Lt=X(5.34,5.97,c)*(1-X(6.02,6.59,c));A.x-=.53*Lt,A.y+=.41*Lt+1.13*ht+2.31*At-.14*He-1.12*X(6.75,7.22,c)*(1-X(7.31,7.92,c)),Ce.lookAt(A),Ce.aspect=l.aspect,Ce.fov=25.6+4.93*Ze-1.83*dt+1.65*Te+13*X(9.38,12.4,c)+Math.max(0,1.95-l.aspect)*19+Math.max(0,2.14-l.aspect)*7*ht,Ce.updateProjectionMatrix(),Ce.updateMatrixWorld()}const zt=.33*Math.tan(l.fov*Math.PI/360);de.position.z=-.33,de.scale.set(l.aspect*zt,zt,zt),l.updateProjectionMatrix(),l.updateMatrixWorld(),o.eye.value.copy(b),l.getWorldDirection(o.aim.value)}function Pe(Y=!1){pe();const $=X(.6,-.6,b.y),oe=1-.837*X(.065,.405,p)-.156*X(.285,.475,p),Me=.14*X(.35,1.8,S)+.86*X(2.35,8.4,S);for(const[je,et]of Object.entries({time:P?c:z,wet:$,day:oe,progress:p,lit:D*$*(1-.8*X(.81,.965,p)),ping:_,wake:Me,age:S<0?-5:S}))o[je].value=et;de.visible=$>0;const ue=b.y,ve=$>0&&$<1;if(ve&&(b.y=lo(ue),l.updateMatrixWorld()),a.update(l),i.update(l,p,z),b.y<.92)s.update(l,p,z);else for(const je of s.meshes)je.visible=!1;v.update(l,p,z),t(z,p,S,l),n.update({t:z,intro:c,progress:p,camera:l,position:b,ping:_}),h(z),ve&&(b.y=ue,l.updateMatrixWorld()),E=d.draw(l,Y,M),W=!1}function Ve(Y){if(!P&&c<16&&(j+=Y,Y=fo(j)-c),z+=Y,P){c=.37*(1-Math.cos(.93*z));return}const $=c;if(c=Math.min(16,c+Y),$<1.05&&c>=1.05&&w.exhale(),$<4.46&&c>=4.46&&w.rise(),$<1.28&&c>=1.28&&w.whale(.59),$<7.25&&c>=7.25&&(w.impact(),r.haptic(18)),$<11.14&&c>=11.14&&w.dip(),$<16&&c>=16&&y.tell("左右拖动转向 · 长按加速 · 悬停可环顾",4),c<16)return;const{change:oe,hold:Me,vertical:ue}=ne.read(Y),ve=it(p);if(F+=Y,_+=Y,O)U+=Y,Z-=oe*.3,J=G.clamp(J+ue*2.12,-1.64,2.08),se=Z,ie=J;else if(p<1){B=G.clamp(B+oe*.19,-1,1);const je=Math.max(5.4,Re(p));N+=G.clamp((B-N)*(1-Math.exp(-Y*1.55)),-Y*4.2/je,Y*4.2/je),se=G.clamp((N-B)*.39,-.3,.3),ie=G.clamp(ie+(ue||0)*.98,-.39,.49),ie*=Math.exp(-Y*.73);const et=(.78+.89*X(0,.9,Me))*(1-.32*X(.82,1,p));I+=(et-I)*(1-Math.exp(-Y*2.19)),p=Math.min(1,p+Y*I/64),p===1&&(S=0,I=0,ne.cancel(),L=F,ie=se=0);const Ue=it(p);for(const Ie of[200,1e3,4e3,10909])ve<Ie&&Ue>=Ie&&y.think(Ie,F);ve<71&&Ue>=71&&y.tell("轻触发出声呐 · 双击切换探灯",4),ve<330&&Ue>=330&&w.whale(.48)}else S>2&&(se=G.clamp(se-.13*oe,-.97,.97),ie=G.clamp(ie+(ue||0)*1.4,-.38,.63)),S===0&&F-L>.6&&(y.tell("轻触树根间的光",4),L=F+7),S>0&&(S+=Y,S>=2&&S-Y<2&&w.whale(.37),S>=9&&!C&&!q&&!f.has("time")&&(C=!0,w.note(880),r.complete({id:"marine-snow",name:"一粒海雪",desc:"从海面落了很多年，才到达这里"})));D+=(+R-D)*(1-Math.exp(-Y*4.8)),K+=(ie-K)*(1-Math.exp(-Y*(O?8:3.5))),ee+=(se-ee)*(1-Math.exp(-Y*(O?8:3.5)))}function pt(Y){if(T||q&&!W)return;q||Ve(Y),Pe(),y.update(Y,it(p),!P&&c>=16&&S<=0,O);const $=X(.19,.68,p)*(1-X(1,7.4,S)),oe=.34*X(4,6.8,c)*(1-X(9,14,c));u.update(P?0:.92-oe+.13*X(.18,5,S),$,S>0),P||w.update(z,o.wet.value,I,Math.min(1,Math.abs(N-B)))}function We(Y,$){l.aspect=Y/$,d.resize(),W=!0}We(r.size.width,r.size.height),r.progress(.77);const po=d.prepare(l);if(r.env.isAndroid&&!r.audio.unlocked)try{r.audio.context}catch{}await po,r.progress(.91);for(const Y of[7.49,11.08])z=c=Y,Pe(!0);ce(f.get("act")||""),pe();const qt=window.__debug;return window.__debug={...qt,goto:ce,seek(Y,$,oe,Me){q=!0,z=$,c=Y,j=Kt(Y),p=oe,S=Me,W=!0,Pe(),y.update(0,it(p),c>=16&&S<=0)},frame(Y){q=!0,z=Y,W=!0,Pe()},resume(){q=!1},toggle:Se,tap:be,stats(){return{depth:c<16?Math.max(0,-b.y):it(p),p,intro:c,opening:c,entry:X(9,16,c),pilot:1,eye:b.toArray(),aim:o.aim.value.toArray(),floor:a.bed(b.x,b.z),heart:Le(),lamp:D,elapsed:F,finish:S,complete:C,station:O,yaw:ee,pitch:K,move:N*Re(p),pulse:_<5?_:-1,quality:r.quality,...E}},step(Y){for(let $=0;$<Math.ceil(Y*30);$++)Ve(Y/Math.ceil(Y*30));Pe()},survey(){let Y=1/0;for(let $=0;$<=1e3;$++){const oe=$/1e3,Me=4-350*oe;for(let ue=-6;ue<=6;ue++){const ve=Ne(oe)+Re(oe)*ue/6;Y=Math.min(Y,he(oe)-.1-a.bed(ve,Me))}}return{clearance:Y,ledges:a.ledges.length,...a.checkRoute()}}},r.progress(1),{update:pt,resize:We,enter(){P=!1,ce("")},pause(){T=!0,ne.cancel(),w.pause(!0),u.pause(!0)},resume(){T=!1,w.pause(!1),u.pause(!1)},dispose(){o.holdfast.value.dispose(),window.removeEventListener("keydown",Ae),window.__debug=qt,i.dispose(),s.dispose(),v.dispose(),ne.dispose(),u.dispose(),w.dispose(),n.dispose(),a.dispose(),d.dispose();const Y=new Set;e.traverse($=>{$.geometry&&Y.add($.geometry),$.material&&Y.add($.material),$.isInstancedMesh&&Y.add($)});for(const $ of Y)$.dispose();r.ui.replaceChildren()}}}};export{ss as default};
