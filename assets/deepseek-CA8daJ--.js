import{s as xo}from"./score-D-PluBdD.js";import{c as H,j as Je,i as rt,p as me,B as _e,M as le,O as yt,l as ze,aD as Qe,a7 as ke,L as Oe,a6 as Ve,x as re,a0 as wt,a8 as lt,a as te,b as ye,C as qt,aJ as eo,G as ct,I as to,F as fe,v as vt,o as ft,Y as _t,aK as et,n as Bt,f as G,g as Rt,H as yo,aL as wo,$ as oo,ab as bo,t as ut,aj as Wt,u as Mo,a9 as zo,s as gt,a4 as Et,r as ao,aM as so,al as ko,q as Ao,aN as So,aw as Po,k as Wo,V as Xe,ac as bt,ad as Mt,aO as jo}from"./three-BDAF7t1u.js";import{G as pt}from"./GLTFLoader-C6YvtDAh.js";function Ke(s,c,e){const n=c*s.itemSize,a=e*s.itemSize,o=s.updateRanges[0];if(o){const r=Math.max(a,o.start+o.count);o.start=Math.min(n,o.start),o.count=r-o.start}else s.addUpdateRange(n,a-n);s.needsUpdate=!0}function zt(s,c=null){const e=new Array(s.instanceMatrix.count);let n=0,a=1/0,o=0,r=1/0,i=0;function v(p,t,m,d){const w=n++;if(e[w]!==p&&(e[w]=p,s.setMatrixAt(w,p),t&&s.setColorAt(w,t),o||(a=w),o=n),!c)return;const y=w*c.itemSize,x=c.array,f=Math.fround(m);x[y]===f&&(c.itemSize===1||x[y+1]===d)||(x[y]=f,c.itemSize===2&&(x[y+1]=d),i||(r=w),i=n)}function l(){s.visible=n>0,s.count=n,o&&(Ke(s.instanceMatrix,a,o),s.instanceColor&&Ke(s.instanceColor,a,o)),i&&Ke(c,r,i),n=o=i=0}return{place:v,finish:l}}function io(s,c,e=0){const n=s.attributes.position,a=s.index.array,o=new Map,r=new H,i=new Uint32Array(a.length/3);for(let m=0;m<a.length;m+=3){const d=a[m],w=a[m+1],y=a[m+2],x=Math.floor((n.getX(d)+n.getX(w)+n.getX(y))/(3*c)),f=Math.floor((n.getZ(d)+n.getZ(w)+n.getZ(y))/(3*c)),k=x+f*65536;let g=o.get(k);g||(g={box:new Je,size:0,visible:!1,slot:o.size},o.set(k,g)),i[m/3]=g.slot,g.size+=3,g.box.expandByPoint(r.fromBufferAttribute(n,d)),g.box.expandByPoint(r.fromBufferAttribute(n,w)),g.box.expandByPoint(r.fromBufferAttribute(n,y))}const v=Array.from(o.values()),l=new a.constructor(a.length);let p=0;for(const m of v)m.box.expandByScalar(e+.04),m.start=m.end=p,p+=m.size;for(let m=0;m<a.length;m+=3){const d=a[m],w=a[m+1],y=a[m+2],x=v[i[m/3]];l[x.end++]=d,l[x.end++]=w,l[x.end++]=y}for(const m of v)m.faces=l.subarray(m.start,m.end);o.clear();const t=new rt(new a.constructor(a.length),1).setUsage(me);return s.setIndex(t),s.setDrawRange(0,0),function(d,w,y){let x=!1;for(const k of v){const g=d.intersectsBox(k.box)&&k.box.distanceToPoint(w)<y;k.visible!==g&&(x=!0,k.visible=g)}if(!x)return;let f=0;for(const k of v)k.visible&&(t.array.set(k.faces,f),f+=k.size);s.setDrawRange(0,f),f&&(t.clearUpdateRanges(),t.addUpdateRange(0,f),t.needsUpdate=!0)}}const qe=s=>Math.min(1,Math.max(0,s));function X(s,c,e){const n=qe((e-s)/(c-s));return n*n*(3-2*n)}function Ne(s){return 7*Math.sin(2*Math.PI*s)+21*Math.sin(2.6*Math.PI*s)*X(.07,.34,s)*(1-X(.72,1,s))+6.9*X(.81,.916,s)*(1-X(.916,1,s))}function Re(s){return(5.4+15*X(.07,.3,s))*(1-X(.78,.982,s))}function he(s){return-6-37*s-120*X(.18,.95,s)}const Ee=s=>qe((4-s)/350);function ue(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function To(s){const c=s.getAttribute("position"),e=s.index.array,n=new Map,a=(o,r)=>Math.floor(o/6)+Math.floor(r/6)*4096;for(let o=0;o<e.length;o+=3){const r=e[o],i=e[o+1],v=e[o+2],l=c.getX(r),p=c.getZ(r),t=c.getX(i),m=c.getZ(i),d=c.getX(v),w=c.getZ(v);for(let y=Math.floor(Math.min(l,t,d)/6);y<=Math.floor(Math.max(l,t,d)/6);y++)for(let x=Math.floor(Math.min(p,m,w)/6);x<=Math.floor(Math.max(p,m,w)/6);x++){const f=y+x*4096;n.has(f)||n.set(f,[]),n.get(f).push(o)}}return(o,r)=>{for(const i of n.get(a(o,r))||[]){const v=e[i],l=e[i+1],p=e[i+2],t=c.getX(v),m=c.getZ(v),d=c.getX(l)-t,w=c.getZ(l)-m,y=c.getX(p)-t,x=c.getZ(p)-m,f=d*x-y*w,k=((o-t)*x-(r-m)*y)/f,g=((r-m)*d-(o-t)*w)/f;if(k>=-1e-6&&g>=-1e-6&&k+g<=1.000001)return(1-k-g)*c.getY(v)+k*c.getY(l)+g*c.getY(p)}throw new Error("Outside survey "+o+","+r)}}const Co=`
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
}`,Fo=`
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
}`;function Bo(){const c=new Uint8Array(65536),e=ue(904),n=Float32Array.from(c,e);for(let o=0;o<256;o++)for(let r=0;r<256;r++){let i=0;for(let v=-1;v<=1;v++)for(let l=-1;l<=1;l++)i+=n[(o+l&255)+256*(r+v&255)]*(l?1:2)*(v?1:2);c[o+r*256]=Math.round(qe(.5+(i/16-.5)*1.73)*255)}const a=new ze(c,256,256,Qe);return a.wrapS=a.wrapT=wt,a.magFilter=ke,a.minFilter=lt,a.generateMipmaps=!0,a.needsUpdate=!0,a}async function Do(s,c,e){var q;const{scene:n}=await new pt().loadAsync(s.asset("deepseek/basin.glb")),a=j=>n.getObjectByName(j).geometry,o=To(a("Bank"));e.grain={value:Bo()},e.meadowShadow={value:null};const r=j=>new te({defines:j,uniforms:e,side:ye,vertexColors:!0,vertexShader:Co,fragmentShader:Fo}),i=a("Bank"),v=s.quality==="low"?new _e().setIndex(i.index):i;if(v!==i)for(const[j,F]of Object.entries(i.attributes))v.setAttribute(j,F);const l=new le(v,r({BANK:1}));l.name="Basin",c.add(l);const p=s.quality==="low"?io(l.geometry,32):null,t=r({}),m=r({ANEMONE:1}),d=new Map,w=ue(13619),y=new yt,x=s.quality==="low",f=new le(a("Arch"),t);f.name="Basalt bridge",f.position.set(83,o(83,-194)+6,-194),f.rotation.y=-.69,c.add(f);const k=[],g=new Uint8Array(512*1024);function b(j,F,N){const L=(j+128)*2,_=(F+444)*2,R=N*3.01;for(let I=Math.max(0,Math.floor(_-R));I<=Math.min(1023,_+R);I++)for(let B=Math.max(0,Math.floor(L-R));B<=Math.min(511,L+R);B++){const E=I*512+B;g[E]=Math.max(g[E],Math.round(255*qe(1-((B-L)**2+(I-_)**2)/(R*R))))}}const z=new ze(g,512,1024,Qe);z.magFilter=z.minFilter=ke,z.needsUpdate=!0,e.shadows={value:z};function S(j,F,N,L,_,R,I,B,E=.1,D=!0){const O=E*(w()-.5),Y=w()*6.28,Z=E*(w()-.5);if(!D)return;j.startsWith("Ledge")&&b(F,L,_);const U=j+":"+Math.floor(L/28);d.has(U)||d.set(U,{key:j,m:[],colors:[]});const J=d.get(U);return y.position.set(F,N,L),y.rotation.set(O,Y,Z),y.scale.set(_,R,I),y.updateMatrix(),J.m.push(y.matrix.clone()),J.colors.push(new qt(B)),y.matrix}const W=[[-64,-13,24,.63,9],[83,-48,39,2.32,14],[-36,-91,17,-.82,4],[2,-110,32,.45,2],[93,-176,46,-.52,12],[-99,-173,45,1.36,17],[-5,-187,38,2.87,4],[-112,-256,51,.18,19],[61,-246,25,-.7,7],[-14,-300,34,.22,2.3],[117,-332,65,-1.41,18],[-70,-397,44,1.27,11],[15,-435,38,2.55,9],[-143,-46,61,1.23,19],[135,-88,59,.18,22]];for(const[j,F,N,L,_]of W)for(let R=0;R<17;R++){const I=(w()+w()-1)*N,B=(w()-.5)*N*.61,E=j+Math.cos(L)*I-Math.sin(L)*B,D=F+Math.sin(L)*I+Math.cos(L)*B,O=o(E,D),Y=_*(.23+.92*w()**2),Z=Math.min(-O-2,Y*(.46+w()*.74));Z<.21||Math.abs(D+16)<23+2*Y&&Math.abs(E)<34+2*Y||Math.abs(E-Ne(Ee(D)))<Re(Ee(D))+2*Y+6&&O+Z*1.36>he(Ee(D))-4-Y||(S("Ledge"+R%4,E,O-Z*.33,D,Y,Z,Y*(.64+w()*.49),16777215,.19),k.push({x:E,y:O,z:D,r:Y,h:Z}))}const M=ue(582914);for(const[j,F,N,L,_,R]of[[-8,-376,6,4,.61,34],[7.6,-379,5,4,.42,30],[11.5,-365,7,3,.86,24],[-15,-368,6,5,.72,23]])for(let I=0;I<R;I++){const B=j+N*(M()+M()-1),E=F+L*(M()+M()-1),D=(.17+.98*M()**2)*_,O=D*(.3+M()*.37);S("Ledge2Far",B,o(B,E)-.17*O,E,D,O,D*(.43+.46*M()),16777215,.31,!x||I%2===0||D>.44)}const P=[];for(const{key:j,m:F,colors:N}of d.values()){const L=j.startsWith("Ledge"),_=new Oe(a(j),L?t:m,F.length);_.name=j,F.forEach((E,D)=>{_.setMatrixAt(D,E),L||_.setColorAt(D,N[D])});const R=a(j),I=((q=n.getObjectByName(j+"Far"))==null?void 0:q.geometry)||R;_.geometry=x||j.endsWith("Far")?I:R,_.computeBoundingBox(),_.computeBoundingSphere();const B=F.map(E=>_.geometry.boundingSphere.clone().applyMatrix4(E));P.push({a:_,balls:B,m:F,colors:N,stone:L,max:180,batch:zt(_)}),c.add(_)}const h=new H(0,o(0,-382)-.25,-382),u=h.clone().add(new H(0,5.2,1.8));e.beacon.value.copy(u);const A=new Ve,T=new re;function C(){const j=new eo,F=new Je,N=new Set,L=new Je,_=[];for(const{a:R,m:I}of P)for(const B of I)_.push([R.name,R.geometry,B]);f.updateMatrixWorld(),_.push(["Arch",f.geometry,f.matrixWorld]);for(const[R,I,B]of _){I.boundingBox||I.computeBoundingBox(),L.copy(I.boundingBox).applyMatrix4(B);const E=I.index.array,D=I.attributes.position;for(let O=0;O<=350;O++){const Y=O/350,Z=4-O;if(Z>L.max.z+1.5||Z<L.min.z-1.5)continue;const U=Re(Y)+1.5,J=Ne(Y),K=he(Y);if(F.min.set(J-U,K-1.5,Z-1.5),F.max.set(J+U,K+1.5,Z+1.5),!!F.intersectsBox(L)){for(let ee=0;ee<E.length;ee+=3)if(j.a.fromBufferAttribute(D,E[ee]).applyMatrix4(B),j.b.fromBufferAttribute(D,E[ee+1]).applyMatrix4(B),j.c.fromBufferAttribute(D,E[ee+2]).applyMatrix4(B),F.intersectsTriangle(j)){N.add(R+"@"+O);break}}}}return{objects:_.length,hits:[...N]}}return{shadow:b,bed:o,origin:h,heart:u,geo:a,ledges:k,arch:f,checkRoute:C,update(j){const F=j.position;l.visible=F.y<.92,f.visible=l.visible&&F.distanceTo(f.position)<205,A.setFromProjectionMatrix(T.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse)),l.visible&&p&&p(A,F,F.y<-.6?184:1/0);for(const{a:N,balls:L,m:_,colors:R,stone:I,max:B,batch:E}of P)if(N.visible=l.visible&&N.boundingBox.distanceToPoint(F)<B,!!N.visible){for(let D=0;D<L.length;D++){const O=L[D];O.distanceToPoint(F)>B||!A.intersectsSphere(O)||E.place(_[D],I?null:R[D])}E.finish()}},dispose(){z.dispose(),e.grain.value.dispose(),n.traverse(j=>{var F,N;(F=j.geometry)==null||F.dispose(),(N=j.material)==null||N.dispose()})}}}const qo=[[-24,18,18,8,-.43,.81],[8,13,13,5,.62,.52],[31,3,15,10,.88,.61],[-33,-9,20,7,-.7,.62],[-5,-17,16,9,.49,.49],[19,-23,18,6,-.59,.24],[-16,-34,12,7,-.35,.27],[6,-37,17,9,.32,.35],[33,-38,12,6,-.53,.46],[-9,-59,19,8,.5,.14],[20,-63,17,8,-.37,.21],[38,-68,14,7,.75,.51],[-28,-84,15,6,.18,.58],[5,-74,12,5,.12,.19]].map(([s,c,e,n,a,o])=>({x:s,z:c,a:e,b:n,c:Math.cos(a),s:Math.sin(a),broad:o}));function _o(s,c){const e=s+2.73*Math.sin(.28*c+.096*s)+.95*Math.sin(.96*s+.53*c),n=c+2.36*Math.cos(.36*s-.13*c)+.71*Math.cos(.47*s-.63*c);let a=0,o=0;for(const i of qo){const v=e-i.x,l=n-i.z;if(Math.abs(v)>i.a+2||Math.abs(l)>i.a+2)continue;const p=1-((i.c*v+i.s*l)/i.a)**2-((i.c*l-i.s*v)/i.b)**2;p>a&&(a=p,o=i.broad)}const r=.44*Math.cos(.92*e+.73*n)+.32*Math.cos(.41*e-.67*n)+.24*Math.sin(1.43*e-.98*n);return[X(.13,.81,a+.47*r)*X(-.43,.21,r)*X(0,.36,a),o]}function Lo(s,c){const e=c?1024:2048,n=e/128,a=new Uint8Array(e*e),o=new ze(a,e,e,Qe);o.magFilter=ke,o.minFilter=lt,o.generateMipmaps=!0,o.needsUpdate=!0,s.meadowShadow={value:o};function r(i,v,l){const p=(64+i)*n-.5,t=(98+v)*n-.5,m=(l*.25+.037)*n;if(!(p<3*m||p>e-3*m||t<3*m||t>e-3*m))for(let d=Math.floor(t-m);d<=t+1.77*m;d++)for(let w=Math.floor(p-m);w<=p+2.19*m;w++){const y=(w-p)/m,x=(d-t)/m,f=Math.max(0,1-y*y-x*x),k=Math.max(0,1-((y-.76)*.78)**2-((x-.32)*.98)**2),g=w+d*e;a[g]=Math.min(232,a[g]+(1-a[g]/240)*(199*f*f+66*k*k))}}return{map:o,root:r}}function Io(s,c,e,n,a){const o=s.geo("Bank"),r=o.index.array,{position:i,color:v}=o.attributes,l=new H,p=new H,t=new H,m=new H,d=new H(-.44,.79,-.435).normalize(),w=c.shadows.value.image,{width:y,height:x}=w,f=ue(7503);for(let k=0;k<r.length;k+=3){const g=r[k],b=r[k+1],z=r[k+2];if(l.fromBufferAttribute(i,g),l.z<-102||l.z>40||Math.abs(l.x)>61||l.y<-35)continue;p.fromBufferAttribute(i,b).sub(l),t.fromBufferAttribute(i,z).sub(l),m.crossVectors(p,t);const S=Math.floor(Math.abs(m.y)*5.51+f());m.normalize();const W=X(.85,.99,m.y);if(!W)continue;const M=.49+.51*Math.max(0,m.dot(d));for(let P=0;P<S;P++){let h=f(),u=f();h+u>1&&(h=1-h,u=1-u);const A=l.x+h*p.x+u*t.x,T=l.y+h*p.y+u*t.y,C=l.z+h*p.z+u*t.z;if(T<-30||T>-2)continue;const[q,j]=_o(A,C);if(!q)continue;const F=Math.floor((128+A)*y/256),N=Math.floor((444+C)*x/512),L=w.data[F+N*y]/255;if(L>.21)continue;const _=(1-h-u)*v.getY(g)+h*v.getY(b)+u*v.getY(z),R=(1-h-u)*v.getX(g)+h*v.getX(b)+u*v.getX(z),I=M*X(-30,-23,T)*X(.35,.82,R),B=q*W*X(.18,.74,_)*I*(1-X(.05,.21,L));if(f()>B)continue;const E=f()<j?0:1,D=(E?.56:.43)*(.61+.59*f())*(.69+.37*q),O=f()*6.283,Y=f(),Z=2+Math.floor(1.9*f());for(let U=0;U<Z;U++){const J=U*(U%2?1:-1)*(.077+.053*f()),K=A+Math.cos(O+.23*U)*J,ee=C+Math.sin(O+.23*U)*J,ie=D*(U?.52+.41*f():1),se=f();if(e&&(U===2||U===1&&se<.62))continue;const ne=U?s.bed(K,ee):T;n(K,ne-.039,ee,ie,(Y+.371*U)%1,E,I),a(K,ee,ie)}}}}const No=[[[1.484,.464,-2.75],[1.088,.75,-2.139],[2.054,.653,-2.123],[1.621,.965,1.916],[-2.778,1.332,-.194],[-1.51,.935,-1.776],[.132,1.244,-1.446],[2.578,.736,1.94],[2.705,.618,-2.164],[-3.157,1.103,-.463]],[[2.232,.714,-1.667],[1.484,.49,-2.75],[2.853,1.259,-.135],[1.088,.63,-2.139],[-2.852,.797,-1.949],[1.941,1.047,-1.188],[-3.4,.865,1.165],[-1.51,.825,-1.776],[.041,.974,2.122],[.132,.967,-1.446]]];function Ro(s,c,e){const n=ue(7921),a=new H,o=new re;for(const r of s.children){if(!/^Atoll\d+$/.test(r.name))continue;const i=No[Number(r.name.slice(5))];if(i){for(let v=0;v<r.count;v++)if(r.getMatrixAt(v,o),!(o.elements[13]<-36))for(const l of i)n()>.38||(a.fromArray(l).applyMatrix4(o),!(a.y<-30||a.y<c.bed(a.x,a.z)+.12)&&e(a.x,a.y,a.z,.25+.28*n(),n(),2,.85))}}}const Eo=`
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
}`,Oo=`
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
}`;function Xo(s,c,e,n){const a=new to,o=[],r=[],i=n?9:2,v=n?7:3;for(let f=0;f<v;f++)for(let k=0;k<=i;k++){const g=o.length/3;o.push(-1,k/i,f,1,k/i,f),k&&r.push(g-2,g-1,g,g,g-1,g+1)}a.setAttribute("position",new fe(o,3)),a.setIndex(r);const l=s.reduce((f,k)=>f+k.plants.length/4,0),p=(f,k)=>{const g=new ft(new Float32Array(l*k),k);return g.setUsage(me),a.setAttribute(f,g),g},t=p("base",4),m=p("habitat",3),d=e?46:61,w=new te({uniforms:{time:c.time,day:c.day,limit:{value:d},pixel:{value:new vt}},transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:Eo,fragmentShader:Oo,side:ye,defines:e?{LITE:1}:{}}),y=new le(a,w);y.renderOrder=2,y.name=n?"Reef algae":"Ribbon and thread grass",y.frustumCulled=!1,a.instanceCount=0;const x=new Uint8Array(s.length);return y.visible=!1,{mesh:y,update(f,k){c.pixel&&(w.uniforms.pixel=c.pixel);let g=!1;for(let z=0;z<s.length;z++){const S=s[z],M=S.bounds.distanceToPoint(f)<d&&k.intersectsBox(S.bounds);x[z]!==+M&&(g=!0,x[z]=+M)}if(!g)return;let b=0;for(let z=0;z<s.length;z++)if(x[z]){const S=s[z];t.array.set(S.plants,b*4),m.array.set(S.info,b*3),b+=S.plants.length/4}a.instanceCount=b,y.visible=b>0;for(const z of[t,m])b&&(z.clearUpdateRanges(),z.addUpdateRange(0,b*z.itemSize),z.needsUpdate=!0)}}}async function Vo(s,c,e,n){const a=new ct,o=s.quality==="low",r=[new Map,new Map],i=new H,v=new Ve,l=new re;function p(d,w,y,x,f,k,g){const b=r[k===2?1:0],z=Math.floor(d/6)+256*Math.floor(y/6);b.has(z)||b.set(z,{bounds:new Je,plants:[],info:[]});const S=b.get(z);S.plants.push(d,w,y,x),S.info.push(f,k,g),S.bounds.expandByPoint(i.set(d,w,y))}const t=Lo(n,o);Io(e,n,o,p,t.root),Ro(c,e,p);const m=r.map((d,w)=>{const y=Array.from(d.values());for(const f of y)f.bounds.expandByScalar(1.7);const x=Xo(y,n,o,w===1);return a.add(x.mesh),x});return a.name="Shallow meadows",c.add(a),{update(d,w,y){if(a.visible=d.position.y<.92&&d.position.y>-121,!!a.visible){v.setFromProjectionMatrix(l.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));for(const x of m)x.update(d.position,v)}},dispose(){a.removeFromParent(),t.map.dispose(),a.traverse(d=>{var w,y;(w=d.geometry)==null||w.dispose(),(y=d.material)==null||y.dispose()})}}}const Yo=`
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
}`;function Zo(s,c,e){const n=e?64:102,a=ue(7903),o=[],r=[];for(let p=0;p<n;p++){const t=(p+a())/n,m=p%2?-1:1,d=-13.8+17.8*t,w=-10+m*(1.04+a()*2.12),y=.18+.82*Math.sin(Math.PI*t),x=(1.95+3.02*a())*y*(.91+.23*Math.cos(1.22*d+m));for(let f=0;f<(e?16:23);f++){const k=.026+.072*a()**2;o.push(d+1.57*(a()-.5),m,w+1.72*(a()-.5)),r.push(7.1+.42*t+.66*a(),x*(.52+.61*a()),k,a())}}const i=new _e;i.setAttribute("position",new fe(o,3)),i.setAttribute("inlet",new fe(r,4));const v=new te({uniforms:c,transparent:!0,depthWrite:!0,vertexShader:`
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
    }`}),l=new _t(i,v);return l.frustumCulled=!1,l.renderOrder=6,s.add(l),p=>{l.visible=p>9&&p<16.45}}const jt=new WeakMap;function no(s,c){return jt.has(c)||jt.set(c,new pt().loadAsync(s.asset("deepseek/benthos.glb")).then(({scene:e})=>(e.traverse(n=>{var a;return(a=n.material)==null?void 0:a.dispose()}),e))),jt.get(c)}const Uo=`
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
}`,Ho=`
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
}`;function ro(s,c,e,n,a,o){const r=ue(o?8065:91683),i=["Gorgonian","Vase","Riftia"].map(g=>({name:g,geo:n.getObjectByName(g).geometry.clone(),items:[]})),v=new eo,l=new H(0,1,0),p=new H,t=new H,m=new yt,d=[];function w(g,b,z,S,W){const{geo:M,items:P}=i[z],h=g.attributes.position,u=g.index.array,A=g.attributes.color,T=g.userData.surveyIndices??u.length;for(let C=0;C<44;C++){const q=Math.floor(r()*T/3)*3;if(!o&&(A.getW(u[q])<.92||h.getY(u[q])>1.94)||(v.a.fromBufferAttribute(h,u[q]).applyMatrix4(b),v.b.fromBufferAttribute(h,u[q+1]).applyMatrix4(b),v.c.fromBufferAttribute(h,u[q+2]).applyMatrix4(b),v.getMidpoint(p),v.getNormal(t),t.y<.08||!z&&t.y>.96)||!o&&v.getArea()<.027||z===2&&h.getY(u[q])>.57)continue;const{x:j,y:F,z:N}=p;if(F-c.bed(j,N)<.19*S||d.some(R=>R.distanceTo(p)<.84*S))continue;m.position.copy(p).addScaledVector(t,-.093*S),m.quaternion.setFromUnitVectors(l,t.lerp(l,z===2?.59:.39).normalize()),m.rotateY(W),m.scale.setScalar(S),m.updateMatrix();const L=M.boundingBox.clone().applyMatrix4(m.matrix).expandByScalar(.07);if(L.max.y>he(Ee(L.min.z-1.8))-3.03||L.min.z<16&&L.max.z>-39&&L.min.x<38&&L.max.x>-38)continue;const _=new qt;z||_.setRGB(.93,.81+.28*r(),.74+.63*r()),z===1&&_.setRGB(.76,.91,o?2.56:1.23),P.push({m:m.matrix.clone(),tint:_,b:L.expandByScalar(.062).getBoundingSphere(new et)}),d.push(p.clone());return}}const y=new te({uniforms:e,vertexShader:Uo,fragmentShader:Ho,side:ye,vertexColors:!0,transparent:!1,forceSinglePass:!0}),x=[];function f(){for(const g of i){const b=g.items.length;if(!b)continue;g.geo.setAttribute("cover",new ft(new Float32Array(b).fill(1),1).setUsage(me));const z=g.mesh=new Oe(g.geo,y,b);z.name="Fan"+g.name,z.frustumCulled=!1,z.instanceMatrix.setUsage(me),g.items.forEach(({m:S,tint:W},M)=>{z.setMatrixAt(M,S),z.setColorAt(M,W)}),z.instanceColor.setUsage(me),g.batch=zt(z,g.geo.attributes.cover),s.add(z),x.push(z)}}function k(g,b){for(const{batch:z,items:S}of i)if(z){for(const{b:W,m:M,tint:P}of S){const h=g.position.distanceTo(W.center),u=Math.min(2.2,W.radius),A=(a?33:43)+u*(a?8:10);h>=A||!b.intersectsSphere(W)||z.place(M,P,X(A,A-20,h))}z.finish()}}return{settle:w,finish:f,update:k,meshes:x,dispose(){for(const g of x)s.remove(g),g.dispose();for(const{geo:g}of i)g.dispose();y.dispose()}}}const Go=`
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
}`,$o=`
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
}`,Ko=`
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
}`,Jo=`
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
}`;async function Qo(s,c,e,n){const[{scene:a},o]=await Promise.all([new pt().loadAsync(s.asset("deepseek/vents.glb")),no(s,e)]),r=new te({uniforms:n,vertexColors:!0,vertexShader:Go,fragmentShader:$o}),i=new te({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:Ko,fragmentShader:Jo}),v=s.quality==="low",l=ue(77053),p=new Map,t=new ct,m=new yt,d=[],w=new H,y=new Map;t.name="Hydrothermal field";const x=ro(t,e,n,o,v,!0);c.add(t);function f(u,A,T,C,q,j,F,N=!1){const L=a.getObjectByName(u).geometry;L.boundingBox||L.computeBoundingBox();const _=e.bed(A,T),R=L.boundingBox,I=Math.abs(Math.sin(F))*C*Math.max(-R.min.x,R.max.x)+Math.abs(Math.cos(F))*j*Math.max(-R.min.z,R.max.z),B=he(Ee(T-I-1.8))-_-3.8;if(T>-348&&Math.abs(A)<55+I&&(q=Math.min(q,B/R.max.y)),q<.18)return;m.position.set(A,_,T),m.scale.set(C,q,j),m.rotation.y=F,m.updateMatrix();const E=L.attributes.position;if(!y.has(u)){const O=[],Y=u==="Sulfide"?-.18:-.43;for(let Z=0;Z<E.count;Z++)E.getY(Z)<Y&&O.push(Z);y.set(u,O)}let D=0;for(const O of y.get(u))w.fromBufferAttribute(E,O).applyMatrix4(m.matrix),D=Math.max(D,w.y-e.bed(w.x,w.z)+.08);m.position.y-=D,m.updateMatrix(),p.has(u)||p.set(u,[]),p.get(u).push(m.matrix.clone()),N&&q-D>.42&&d.push([A,_+q-D,T,Math.min(16,q*.88+3)]),e.shadow(A,T,Math.max(C,j)*1.19)}function k(u,A,T,C,q=!0){f("Sulfide",u,A,T*.214,T,T*.19,C,q);for(let j=0;j<9;j++){const F=j*2.4+C,N=(.115+.36*l())*T,L=T*(.17+l()**2*.55);f("Spire",u+N*Math.cos(F),A+N*Math.sin(F),L*.24,L,L*.2,F,q&&j===1)}}k(-11,-204,13,.7),k(-18,-207,7.1,2.9,!1),k(-36,-233,15.2,3.9),k(-31,-240,8.8,.55,!1),k(-6,-277,11.3,1.8),k(56,-263,29,.3,!1),k(-41,-392,15.8,3.1,!1);function g(u,A,T,C,q,j,F){const N=Math.cos(T),L=Math.sin(T);for(let _=0;_<F;_++){const R=2*_/(F-1)-1,I=(2*l()-1)*j*1.78+1.55*j*Math.sin(R*4+.94),B=u+C*N*R-L*I,E=A+C*L*R+N*I,D=j*(.57+.71*l()),O=q*(1-.74*R*R)*(.34+.91*l());f(_%3?"Column":"Joint",B,E,D,O,D*.81,T+1.8*l());for(let Y=0;Y<3;Y++){const Z=(.95+l()*2.4)*j,U=(l()-.5)*2*j,J=D*(.34+l()*.88);f("Slab",B-Z*L+N*U,E+Z*N+L*U,J,O*(.08+.29*l()),J*.72,6.28*l())}}}g(-39,-184,-.47,22,16,2.9,13),g(39,-216,.64,29,27,4.9,15),g(-11,-247,.32,16,9.3,2.45,10),g(-69,-281,-1.01,36,32,5.2,16),g(14,-301,-.73,23,13.8,3.13,11),g(-12,-321,-.22,10,4.6,1.6,10),g(32,-410,.2,34,17,4.9,15),g(-50,-419,.94,28,27,4.2,12);for(let u=0;u<45;u++){const A=u*2.4,T=8.8+l()**2*17,C=T*Math.cos(A),q=-382+T*.68*Math.sin(A),j=q>-382&&Math.abs(C)<8,F=(.96+2.06*l())*(j?.57:1),N=F*(.37+l()*.58)*(j?.32:1);f("Slab",C,q,F,N,F*.74,A)}const b=ue(36714);for(const[u,A]of p){const T=a.getObjectByName(u).geometry;for(const C of A){const q=C.elements[12],j=C.elements[14];if(u==="Sulfide"&&j>-303&&q<0)for(let F=0;F<6;F++)x.settle(T,C,2,.81+.53*b(),b()*6.28);else if((u==="Column"||u==="Joint")&&j>-328&&Math.abs(q)<46&&b()>.7){const F=.43*Math.sin(.15*j);x.settle(T,C,0,1.28+.68*b(),F),x.settle(T,C,0,.55+.38*b(),F+.31);for(let N=0;N<2;N++)x.settle(T,C,1,.58+.72*b(),b()*6.28)}}}x.finish();const z=[],S=new Ve,W=new re;for(const[u,A]of p){const T=new Oe(a.getObjectByName(u).geometry,r,A.length);A.forEach((j,F)=>T.setMatrixAt(F,j)),T.geometry.computeBoundingSphere(),T.instanceMatrix.setUsage(me),T.frustumCulled=!1;const C=A.map(j=>T.geometry.boundingSphere.clone().applyMatrix4(j)),q=new ft(new Float32Array(A.length).fill(1),1).setUsage(me);T.geometry.setAttribute("horizon",q),z.push({items:A,bounds:C,batch:zt(T,q)}),T.name=u,t.add(T)}const M=v?19:29,P=new Bt(2,2),h=new Oe(P,i,M*d.length);return d.forEach(([u,A,T,C],q)=>{for(let j=0;j<M;j++){const F=new re().makeScale(j/M,1+q*2.41,C).setPosition(u,A,T);h.setMatrixAt(q*M+j,F)}}),h.name="Mineral plumes",h.frustumCulled=!1,t.add(h),{update(u,A,T){if(t.visible=A>.045,!!t.visible){S.setFromProjectionMatrix(W.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),x.update(u,S);for(const{batch:C,items:q,bounds:j}of z){for(let F=0;F<q.length;F++){const N=j[F];if(!S.intersectsSphere(N))continue;const L=N.distanceToPoint(u.position),_=Math.min(v?119:162,N.radius*(v?33:47));L>=_||C.place(q[F],null,1-G.smoothstep(L,.68*_,_))}C.finish()}h.visible=A>.13}},dispose(){x.dispose(),c.remove(t),t.children.forEach(u=>u.dispose()),a.traverse(u=>{var A,T;(A=u.geometry)==null||A.dispose(),(T=u.material)==null||T.dispose()}),P.dispose(),r.dispose(),i.dispose()}}}function ea(){const e=new Float32Array(16384),n=new Float32Array(16384),a=new Uint8Array(16384*4);let o=41293;const r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function i(t,m,d,w,y=!1){const x=1/(d*d);for(let f=Math.ceil(m-d);f<=m+d;f++){const k=(f&127)*128,g=1-(f-m)*(f-m)*x;for(let b=Math.ceil(t-d);b<=t+d;b++){const z=g-(b-t)*(b-t)*x;if(z<=0)continue;const S=k+(b&127);y&&(n[S]=Math.max(n[S],w*z)),e[S]+=(y?.1:1)*w*z*z}}}for(let t=0;t<39;t++)i(r()*128,r()*128,11+r()*13,.7+r()*1.4);for(let t=0;t<324;t++){const m=(t%18+r()*.85)*128/18,d=(Math.floor(t/18)+r()*.85)*128/18,w=5.2+r()*2.5;i(m,d,w,w*(.213+.082*r()),!0);for(let y=0;y<5;y++){const x=m+(r()-.5)*w*1.6,f=d+(r()-.5)*w*1.6;i(x,f,1.5+r()*1.7,.33),i(x,f,1.29,-.41)}}for(let t=0;t<e.length;t++)e[t]+=.9*n[t];function v(t,m){return e[(m&127)*128+(t&127)]}function l(t){return Math.max(0,Math.min(255,Math.round(128+127*t)))}for(let t=0;t<128;t++)for(let m=0;m<128;m++){const d=(128*t+m)*4,w=(v(m-5,t)+v(m+5,t)+v(m,t-5)+v(m,t+5))*.25;a[d]=l((v(m-1,t)-v(m+1,t))*.5),a[d+1]=l((v(m,t-1)-v(m,t+1))*.5),a[d+2]=l(.65*(v(m,t)-w)),a[d+3]=128}for(let t=0;t<21;t++)for(let m=0;m<23;m++){const d=(m+.5*(t&1)+r()*.42)*128/23,w=(t+r()*.45)*128/21,y=1.68+r()*.78;for(let x=Math.floor(w)-3;x<=w+4;x++)for(let f=Math.floor(d)-3;f<=d+3;f++){const k=(f-d)/y,g=(x-w)/y,b=1-k*k-g*g*.61;if(b<=0)continue;const z=Math.max(0,1-k*k*2.08-(g-.28)*(g-.28)*2.06);a[4*((x&127)*128+(f&127))+3]=l(.79*b-1.78*z)}}const p=new ze(a,128,128);return p.wrapS=p.wrapT=wt,p.minFilter=lt,p.magFilter=ke,p.generateMipmaps=!0,p.needsUpdate=!0,p}const ta=`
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
}`,Ot=[[-27,-51,22,11,.32,1.64,24],[10,-56,21,9,-.63,1.63,22],[31,-49,16,8,.42,1.18,15],[-12,-84,23,12,.37,1.86,26],[29,-93,24,15,.94,2.01,31],[9,-113,19,8,.26,1.48,17],[-27,-124,22,14,-.53,2.15,21],[37,-140,16,10,-.82,1.82,16],[-5,-148,17,9,.16,1.37,13],[4,-132,26,9,-.39,2.45,18],[-23,-164,18,10,.74,2.13,15],[18,-73,11,5,-.31,1.84,7]],oa=[[50,-27,15,7,.82,1.45,8],[74,-50,12,9,-.58,1.72,6],[62,-4,16,6,-.31,1.35,7],[25,28,15,7,.26,1.53,9],[-15,39,19,8,-.63,1.81,8],[-49,4,14,5,1.13,1.26,6],[-69,-32,17,8,.46,1.49,8],[44,-12,8,6,-.52,.92,4],[8,22,9,4,-.37,1.14,5],[-46,-16,11,5,.27,1.12,5]],aa=`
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
}`,sa=`
varying vec3 W,N,C;
varying float growth,flute;
varying float fromBed;
varying vec3 bedCoord;
uniform sampler2D grain,canopy;
uniform vec3 aim;
uniform float day,lit;
${ta}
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
}`;function ia(s,c){const e=[[],[]],n=[],a=ue(9018),o=ue(314);for(const[r,i]of[...Ot,...oa].entries()){const v=r>=Ot.length,l=v?o:a,[p,t,m,d,w,y,x]=i,f=Math.cos(w),k=Math.sin(w);for(let g=0;g<x;g++){const b=Math.sqrt(g/x),z=g*2.4+.74*l(),S=b*m*Math.cos(z),W=b*d*Math.sin(z),M=r===1&&g===12?1.08:0,P=p+S*f-W*k-M,h=t+S*k+W*f+.11*M,u=y*(1.21-.56*b)*(.76+.5*l()),A=l()<.5?0:1,T=l()*Math.PI*2,C=u*(.82+.35*l()),q=u*(.88+.29*l()),j=u*(.86+.5*l()),F=.5+.5*Math.cos(.117*P+.055*h),N=new qt().setRGB(.82+l()*.22+.31*F,.87+l()*.24,1.05+l()*.24-.35*F);if(!v&&h+6*u>-38||n.some(U=>Math.hypot(P-U.x,h-U.z)<2.5*(u+U.s)))continue;const L=s.bed,_=L(P,h),R=2.8*u,I=(L(P+R,h)-L(P-R,h))/(2*R),B=(L(P,h+R)-L(P,h-R))/(2*R);if(Math.hypot(I,B)>.93)continue;const E=j*(1+.17*Math.cos(.103*P-.157*h)-.13*X(-78,-142,h)),D=new re().makeRotationY(T).scale(new H(C,E,q)),O=D.elements;O[1]=I*O[0]+B*O[2],O[9]=I*O[8]+B*O[10];const Y=c[A].box;if(v){const U=Y.clone().applyMatrix4(D);if(P+U.min.x<38&&P+U.max.x>-38&&h+U.min.z<17&&h+U.max.z>-39)continue}let Z=_-.175*u;for(const U of[Y.min.x,Y.max.x])for(const J of[Y.min.z,Y.max.z]){const K=v?0:he(Ee(h+O[2]*U+O[10]*J));Z=Math.min(Z,K-3.25-O[1]*U-O[9]*J-E*Y.max.y)}if(!(Z<_-1.14*E)){D.setPosition(P,Z,h);for(const[U,J,K]of[[0,0,2.08],[-1.15,.3,1.89],[1.53,-.08,1.94],[1.17,1.54,1.55],[-2.47,-1.11,1.39],[1.83,-1.74,1.06]])s.shadow(P+U*O[0]+J*O[8],h+U*O[2]+J*O[10],K*u);e[A].push({m:D,color:N,s:u,outer:v,center:new H(P,Z+E,h),sphere:Y.clone().applyMatrix4(D).getBoundingSphere(new et)}),n.push({x:P,z:h,s:u})}}}return e}function na(s,c){const e=s.flat(),n=new Uint8Array(576*e.length),a=new H;e.forEach((r,i)=>{r.tile=i;for(let v=0;v<24;v++)for(let l=0;l<24;l++){a.set(12*l/23-6,0,12*v/23-6).applyMatrix4(r.m);const p=c.bed(a.x,a.z)-a.y;n[(i*24+v)*24+l]=G.clamp(Math.round((p+16)*255/32),0,255)}});const o=new ze(n,24,24*e.length,Qe);return o.minFilter=o.magFilter=ke,o.needsUpdate=!0,o}function Xt(s,c){const e=s.getAttribute(c?"_collapse":"_shelf");if(e.itemSize===2){for(const v of["position","normal","color","arc"]){const l=c.getAttribute(v),p="wide"+v[0].toUpperCase()+v.slice(1),t=new rt(new l.array.constructor(e.count*l.itemSize),l.itemSize,l.normalized);for(let m=0;m<e.count;m++)t.copyAt(m,l,e.getY(m));s.setAttribute(p,t)}return c}const n=new _e,a=new Map,o=[],r=s.index.array;function i(v){return a.has(v)||a.set(v,a.size),a.get(v)}for(let v=0;v<r.length;v+=3){const l=e.getX(r[v]),p=e.getX(r[v+1]),t=e.getX(r[v+2]);l!==p&&p!==t&&l!==t&&o.push(i(l),i(p),i(t))}n.setIndex(o);for(const v of["position","normal","color","arc"]){const l=s.getAttribute(v),p="wide"+v[0].toUpperCase()+v.slice(1),t=w=>new rt(new l.array.constructor(w*l.itemSize),l.itemSize,l.normalized),m=t(e.count),d=t(a.size);for(let w=0;w<e.count;w++)m.copyAt(w,l,e.getX(w));for(const[w,y]of a)d.copyAt(y,l,w);s.setAttribute(p,m),n.setAttribute(v,d),n.setAttribute(p,d)}return n.computeBoundingBox(),n}function Vt(s){const c=new Float32Array(s.attributes.position.count);for(const[e,n,a]of s.userData.fans||[]){const o=n===37||n===25||n===13?198:123,r=o===198?1:-1;for(let i=0;i<n;i++)c.fill(r*(1+o*i/(n-1)),e+i*a,e+(i+1)*a)}s.setAttribute("arc",new rt(c,1))}async function ra(s,c,e,n){const[{scene:a},o]=await Promise.all([new pt().loadAsync(s.asset("deepseek/atoll.glb")),no(s,e)]),r=[0,1].map(M=>{const P=a.getObjectByName("Head"+M).geometry,h=a.getObjectByName("Head"+M+"Far").geometry,u=h.userData.survey,A=P.boundingBox.clone().union(h.boundingBox);if(u)for(const q of u)A.expandByPoint(new H().fromArray(q));Vt(P),Vt(h);const T=Xt(P,h),C=T.hasAttribute("_shelf")?Xt(T):null;return{near:P,far:T,shelf:C,box:A}}),i=ia(e,r);let v=!0;function l(){const M=new H,P=new H;for(const[h,u]of i.entries()){const{position:A,color:T}=r[h].near.attributes,[C,q]=r[h].near.userData.domeRings||[5,8];for(let j=0;j<A.count;j++){if(T.getW(j)!==0)continue;P.set(0,0,0);for(let N=0;N<q;N++)P.add(M.fromBufferAttribute(A,j+N));P.multiplyScalar(1/q),M.fromBufferAttribute(A,j+q);const F=Math.hypot(M.x-P.x,M.z-P.z);if(Math.hypot(P.x,P.z)>1.85)for(const N of u)M.copy(P).applyMatrix4(N.m),M.y-e.bed(M.x,M.z)<.35&&e.shadow(M.x,M.z,Math.max(.46,1.29*F*N.s));j+=C*q-1}}n.shadows.value.needsUpdate=!0,v=!1}const p=na(i,e),t=ea(),m=new Uint8Array(192*384);for(const[M,P]of r.entries()){const h=atob(P.near.userData.canopy||"");for(let u=0;u<h.length;u++)m[M*192*192+u]=h.charCodeAt(u)}const d=new ze(m,192,384,Qe);d.magFilter=ke,d.minFilter=lt,d.generateMipmaps=!0,d.needsUpdate=!0;const w={...n,canopy:{value:d},secondHead:{value:i[0].length-.5},corallites:{value:t},reliefMap:{value:p},rowCount:{value:p.image.height/24}},y=new te({uniforms:w,side:ye,vertexColors:!0,transparent:!1,forceSinglePass:!0,vertexShader:aa,fragmentShader:sa}),x=[],f=i.map((M,P)=>{function h(q,j){q.setAttribute("coverage",new ft(new Float32Array(2*M.length),2).setUsage(me));const F=new Oe(q,y,M.length);return F.name="Atoll"+P+j,F.frustumCulled=!1,F.instanceMatrix.setUsage(me),M.forEach(({m:N,color:L},_)=>{F.setMatrixAt(_,N),F.setColorAt(_,L)}),F.instanceColor.setUsage(me),x.push(F),c.add(F),F}const u=h(r[P].near,""),A=h(r[P].far,"Far"),T=r[P].shelf?h(r[P].shelf,"Shelf"):null;A.count=0,T&&(T.count=0);const C=q=>zt(q,q.geometry.attributes.coverage);return{heads:M,near:C(u),far:C(A),shelf:T&&C(T)}}),k=new Ve,g=new re,b=s.quality==="low",z=ro(c,e,n,o,b,!1),S=ue(20825);i.forEach((M,P)=>{for(const h of M){const{x:u,z:A}=h.center;if(h.outer||h.s<.92||Math.cos(.13*u+.082*A)<.06)continue;const T=.52*Math.sin(.13*A),C=Math.min(1.53,h.s*.84),q=r[P].near;z.settle(q,h.m,0,C,T),S()>.4&&z.settle(q,h.m,0,.57*C,T+.49),z.settle(q,h.m,1,C*(.58+.52*S()),S()*6.28)}}),z.finish();const W=b?8:s.quality==="mid"?13:17;return{meshes:[...x,...z.meshes],update(M){v&&l(),k.setFromProjectionMatrix(g.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),z.update(M,k);for(const{heads:P,near:h,far:u,shelf:A}of f){for(const T of P){if(!k.intersectsSphere(T.sphere)||T.sphere.distanceToPoint(M.position)>164)continue;const C=T.center.distanceTo(M.position)/T.s,q=X(b?5.92:W-3.3,b?9.85:W+2.6,C);if(q<1)h.place(T.m,T.color,q,T.tile);else{const j=A?X(b?20:W+10,b?30:W+22,C):0;j<1?u.place(T.m,T.color,j,T.tile):A.place(T.m,T.color,0,T.tile)}}h.finish(),u.finish(),A==null||A.finish()}},dispose(){z.dispose();for(const M of x)c.remove(M),M.dispose();for(const{far:M,shelf:P}of r)P?P.dispose():M.dispose();y.dispose(),p.dispose(),t.dispose(),d.dispose(),a.traverse(M=>{var P,h;(P=M.geometry)==null||P.dispose(),(h=M.material)==null||h.dispose()})}}}const la=`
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
`;function ca(){const c=new Float32Array(65536),e=new Float32Array(128);for(let r=0;r<128;r++)e[r]=Math.cos(2*Math.PI*r/128);let n=80691;const a=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<2;r++)for(let i=0;i<52;i++){const v=(a()+a()-1)*1.62+(r?-.55:.25),l=5+a()**1.5*23,p=Math.round(Math.sin(v)*l),t=Math.round(Math.cos(v)*l),m=(.039+.053*a())*Math.pow(10/l,.34)/Math.hypot(p,t),d=Math.floor(a()*128);for(let w=0;w<128;w++)for(let y=0;y<128;y++){const x=4*(y+w*128)+r*2,f=m*e[p*y+t*w+d&127];c[x]+=p*f,c[x+1]+=t*f}}const o=new ze(Uint8Array.from(c,r=>Math.round(255*qe(.5+.42*r))),128,128);return o.wrapS=o.wrapT=wt,o.anisotropy=4,o.generateMipmaps=!0,o.magFilter=ke,o.minFilter=so,o.needsUpdate=!0,o}const lo=`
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
`,co=kt+`
float swell(vec2 p){return seaHeight(p,time);}
`,fa=`
varying vec3 W;
varying vec2 seaSlope;
uniform sampler2D wind;
`+lo+co+`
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
}`,fo=s=>Math.min(s,-.53),pa=`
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
 ${la}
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
 ${Yo}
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
}`;function da(s,c,e,n){const a=s.renderer,o=new Rt(16775132,2.5);o.position.set(-32,53,-16);const r=new yo(14022399,6523288,1.55),i=new Rt(11595775,1);i.position.set(24,12,18),c.add(o,r,i),c.fog=new wo(2855612,.002);const v=new le(new oo(332,32,16),new te({uniforms:e,side:bo,depthWrite:!0,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:lo+" varying vec3 v;void main(){gl_FragColor=vec4(atmosphere(normalize(v)),1.);}"}));v.renderOrder=-10,c.add(v),e.wind={value:ca()};const l=s.quality==="low",p=new Bt(2,2,l?132:200,l?124:192);p.rotateX(-Math.PI/2);const t=p.attributes.position;for(let B=0;B<t.count;B++){const E=(Y,Z)=>Y*(Z+Math.pow(Math.abs(Y),14)*(376-Z)),D=t.getX(B),O=t.getZ(B);t.setXYZ(B,E(D,33),0,E(O,34)-17)}const m=new le(p,new te({uniforms:e,transparent:!0,side:ye,forceSinglePass:!0,depthWrite:!0,vertexShader:"varying vec3 W;varying vec2 seaSlope;uniform float time;"+co+`
    void main(){
      W=(modelMatrix*vec4(position,1.)).xyz;
      W.y+=swell(W.xz)*(1.-.92*smoothstep(55.,149.,length(position.xz)));
      vec2 a=vec2(.09,0.);
      seaSlope=vec2(swell(W.xz-a)-swell(W.xz+a),swell(W.xz-a.yx)-swell(W.xz+a.yx))/.18;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,fragmentShader:fa}));m.name="Sea surface",v.layers.enable(9),m.layers.enable(9),m.renderOrder=1,c.add(m),m.userData.surfaceIndex=p.index;const d=l?io(p,13,2.6):null,w=new Ve,y=new re,x=new re,f=new H,k=a.extensions.has("EXT_color_buffer_float"),g=new ut(1,1,{type:k?Mo:zo,depthTexture:new Wt(1,1)}),b=new ut(1,1,{type:g.texture.type}),z=new ut(1,1,{type:g.texture.type,depthTexture:new Wt(1,1)}),S=new gt,W=new gt,M=new H,P=n.children[0].material;n.children[0].layers.enable(7);for(const B of[o,r,i])B.layers.enable(7);Object.assign(e,{seaPass:{value:0},clipPlanes:{value:new vt},blueMirror:{value:b.texture},blueTransmission:{value:z.texture},blueDepth:{value:z.depthTexture},mirrorVP:{value:new re}});let h=0,u=0;function A(){h+=a.info.render.calls,u+=a.info.render.triangles}function T(B){S.copy(B,!1),W.copy(B,!1),S.layers.set(7),S.layers.enable(8),W.layers.set(7),B.getWorldDirection(M),M.y*=-1,S.position.y*=-1,S.lookAt(M.add(S.position)),S.updateMatrixWorld(),e.mirrorVP.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),e.clipPlanes.value.set(B.near,B.far),a.setClearColor(0,0),P.userData.reflectionPass.value=1,a.setRenderTarget(b),a.render(c,S),A(),P.userData.reflectionPass.value=0,a.setRenderTarget(z),a.render(c,W),A()}const C=new Et(-18,18,18,-18,.1,92),q=s.quality==="low"?128:256,j=new ut(q,q,{depthTexture:new Wt(q,q)}),F=new H(-.44,.79,-.435).normalize().multiplyScalar(22);C.layers.set(n.userData.shadowLayer??7),Object.assign(e,{hullDepth:{value:j.depthTexture},podMatrix:{value:new re},overReef:{value:0}});function N(){C.position.copy(n.position).add(F),C.lookAt(n.position),C.updateMatrixWorld(),e.podMatrix.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),a.setRenderTarget(j),a.render(c,C),A()}const L=new ao,_=new Et(-1,1,1,-1,0,1);Object.assign(e,{inv:{value:new re},pixel:{value:new vt},source:{value:g.texture},distances:{value:g.depthTexture}}),e.immersion=e.wet,e.aboveWater={value:b.texture};const R=new le(new Bt(2,2),new te({defines:{MIST_SLICES:l?3:5},uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uvp;void main(){uvp=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:pa}));L.add(R);const I=new vt;return{prepare(B){const E=a.getRenderTarget();let D;try{a.setRenderTarget(g),D=a.compileAsync(c,B)}finally{a.setRenderTarget(E)}return Promise.all([D,a.compileAsync(L,_)])},resize(){a.getDrawingBufferSize(I);const B=Math.min(1,(s.quality==="low"?1024:1740)/I.x);g.setSize(Math.round(I.x*B),Math.round(I.y*B));const E=s.quality==="low"?.44:.64;for(const D of[b,z])D.setSize(Math.round(g.width*E),Math.round(g.height*E));e.pixel.value.set(1/g.width,1/g.height)},draw(B,E=!1,D){const O=e.wet.value,Y=e.day.value;o.intensity=2.5*(.04+Y*.96),r.intensity=1.55*(.1+Y*.9),i.intensity=.17+.7*Y,c.fog.density=.001+O*.004,v.position.copy(B.position),v.visible=O<1,m.position.z=B.position.z+(e.aim.value.z>0?34:0),m.visible=B.position.y>-58;const Z=a.getRenderTarget();h=u=0;const U=B.position.y,J=O>0&&O<1;function K(se){!d||!m.visible||(x.makeTranslation(0,0,m.position.z),y.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse).multiply(x),w.setFromProjectionMatrix(y),f.copy(se.position).sub(m.position),d(w,f,O===1?184:1/0))}if(e.seaPass.value=X(.6,1.04,U),J){const se=m.position.z;v.position.copy(D.position),m.position.z=D.position.z+34,K(D),D.layers.set(9),e.blueMirror.value=z.texture,a.setRenderTarget(b),a.render(c,D),A(),e.blueMirror.value=b.texture,m.position.z=se,B.position.y=fo(U),B.updateMatrixWorld(),e.eye.value.copy(B.position),v.visible=!1}K(B),e.seaPass.value>.001&&T(B),e.overReef.value=(O>0?1:0)*(1-X(.091,.175,e.progress.value)),e.overReef.value>.001&&N(),a.setRenderTarget(g),a.setClearColor(66836,1),a.render(c,B),e.inv.value.multiplyMatrices(B.matrixWorld,B.projectionMatrixInverse);const{calls:ee,triangles:ie}=a.info.render;return a.setRenderTarget(Z),E||a.render(L,_),J&&(B.position.y=U,B.updateMatrixWorld(),e.eye.value.copy(B.position)),{calls:ee+h,triangles:ie+u}},dispose(){e.wind.value.dispose(),j.dispose(),b.dispose(),z.dispose(),g.dispose(),R.material.dispose(),R.geometry.dispose()}}}const ha=`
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
`,ma=`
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
}`,ua=`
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
}`;function va(s,c,e,n){c.heart.z+=3.04,e.beacon.value.copy(c.heart);const a=c.heart.clone().sub(s.position),o=new H,r={time:e.time,age:e.age,wake:e.wake,pulse:{value:o}},i=new oo(1,n?36:64,n?22:40);i.boundingSphere=new et(new H,3.1);for(const l of[!0,!1]){const p=new le(i,new te({uniforms:r,defines:l?{INNER:1}:{},vertexShader:ma,fragmentShader:ua,transparent:!0,depthWrite:!l}));p.name=l?"Nucleus · organ":"Nucleus · bell",p.position.copy(a),p.renderOrder=l?1:2,s.add(p)}const v=new ko(new te({uniforms:r,transparent:!0,depthWrite:!1,blending:Ao,vertexShader:`varying vec2 st;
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
   }`}));return v.position.copy(a),v.scale.set(8,9.4,1),v.position.z+=1.5,v.renderOrder=6,s.add(v),function(p,t,m,d){const w=G.smoothstep;o.x=w(m,0,.22)*(1-w(m,.22,.57)),o.y=w(m,.21,.57)*(1-w(m,.57,1.21)),o.z=w(m,.11,.23)*(1-w(m,.57,.84))}}const ga=ha+`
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
}`,xa=`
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
}`;function ya(s,c,e,n,a){const o=ue(5137),r=e?53:94,i=new yt,v=`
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
 }`,l=`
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
 }`,p=new te({vertexShader:v,fragmentShader:l,uniforms:c,side:ye,transparent:!0,depthWrite:!0,forceSinglePass:!0}),t=new Oe(n,p,r);t.instanceMatrix.setUsage(me);const m=new ft(new Float32Array(r*2),2).setUsage(me),d=new Int32Array(r).fill(-1);n.setAttribute("cadence",m);const w=[],y=[];for(let S=0;S<9;S++){const W=S*2.4,M=.12+o()*.52,P=.9+o()*2.9;for(let h=0;h<14;h++)for(let u=0;u<2;u++){let A=(h+u)/14;w.push(M*Math.cos(W)+.12*Math.sin(10*A+W),-.17-P*A,M*Math.sin(W)),y.push(Math.cos(W),0,Math.sin(W))}}const x=new to;x.setAttribute("position",new fe(w,3)),x.setAttribute("normal",new fe(y,3)),x.setAttribute("matrix4",t.instanceMatrix),x.instanceCount=r,x.setAttribute("cadence",m);const f=new Po(x,new te({vertexShader:`attribute mat4 matrix4;
`+v.replaceAll("instanceMatrix","matrix4"),fragmentShader:"uniform float wake; varying vec3 w; void main(){float d=distance(w,cameraPosition);gl_FragColor=vec4(.48,.51+wake,.99,.125*(1.-smoothstep(45.,126.,d)));}",transparent:!0,depthWrite:!1,uniforms:c}));for(const S of[t,f])S.frustumCulled=!1,s.add(S);t.renderOrder=5,f.renderOrder=6;const k=Array.from({length:r},(S,W)=>{const M=o(),P=o(),h=o(),u=o(),A=o(),T=o(),C=W>=r*.535,q=.37+(C?1.08:1.29)*u*u;let j,F,N,L=0;if(C){const _=W*2.4+.47*T,R=11+32*M;j=R*Math.cos(_),N=-382+Math.sin(_)*R*.83,F=-163+26*P+4*Math.sin(_)}else{const _=.346+.484*P;N=4-350*_,j=57*(2*M-1)+20*Math.cos(17*_),F=Math.max(he(_)-13+25*h,a.bed(j,N)+7);const R=F-he(_),I=Math.abs(j-Ne(_))-Re(_);if(I<13){const B=R>0,E=3.65+q*(B?4.1:1.86)+.58*T,D=1-G.smoothstep(I,9,13);F+=(B?1:-1)*Math.max(0,E-Math.abs(R))*D,L=D*(1-G.smoothstep(Math.abs(R),E,E+4))}}return{x:j,y:F,z:N,size:q,phase:A*6.283,drift:T,follow:L,final:C,rate:2.2+.32*Math.sin(2.4*q+6.28*T)}}),g=new Ve,b=new re,z=new et;return(S,W,M,P)=>{if(f.visible=t.visible=P.position.y<.92,!t.visible)return;g.setFromProjectionMatrix(b.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let h=0,u=r,A=0;for(let T=0;T<r;T++){const{x:C,y:q,z:j,size:F,phase:N,drift:L,follow:_,final:R,rate:I}=k[T],B=R?M:0,E=1.06*Math.sin(.4*S+N)+G.smoothstep(B,1.4+L,8+L)*2.16+.13*Math.sin(S*2.34+j*.86),D=G.smoothstep(B,1+L,10)*.22,O=C*Math.cos(D)-(j+382)*Math.sin(D),Y=C*Math.sin(D)+(j+382)*Math.cos(D);i.position.set(O+2.4*Math.sin(S*.24+N),q+E,Y-382+2.06*Math.sin(S*.16+L*16)),_&&(i.position.y+=_*(he((4-i.position.z)/350)-he((4-j)/350))),z.center.copy(i.position),z.radius=5*F,!(z.distanceToPoint(P.position)>164||!g.intersectsSphere(z))&&(i.rotation.set(.42*Math.sin(N),0,.37*Math.sin(N+S*.25)),i.scale.setScalar(F),d[h]!==T&&(d[h]=T,A||(u=h),A=h+1,m.setXY(h,I,N)),i.updateMatrix(),t.setMatrixAt(h++,i.matrix))}t.count=x.instanceCount=h,A&&Ke(m,u,A),h&&Ke(t.instanceMatrix,0,h)}}function wa(s,c,e,n){const a=ya(c,n,s.quality==="low",e.geo(s.quality==="low"?"AureliaFar":"Aurelia"),e),o=e.geo("Root"),r=o.attributes.position,i=384,v=new Uint8Array(i*i*2);function l(w,y,x){const f=i*(.5+w/40)-.5,k=i*(.5+y/40)-.5,g=1-G.smoothstep(Math.abs(x),.05,.85);if(!(g<=0))for(let b=Math.max(0,Math.ceil(k-13));b<=Math.min(i-1,k+13);b++)for(let z=Math.max(0,Math.ceil(f-13));z<=Math.min(i-1,f+13);z++){const S=(b*i+z)*2,W=(f-z)**2+(k-b)**2;v[S]=Math.max(v[S],Math.round(255*g*Math.max(0,1-W/21)**2)),v[S+1]=Math.max(v[S+1],Math.round(255*g*Math.max(0,1-W/169)**2))}}for(let w=0;w<r.count;w++){if(o.attributes.color.getY(w)<.5)continue;const y=r.getX(w),x=r.getZ(w),f=r.getY(w),k=e.bed(y,x+e.origin.z)-e.origin.y,g=G.smoothstep(4.1-f,0,2.7),b=f+(k-.25)*g;r.setY(w,b),o.attributes.color.setZ(w,G.clamp((b-k)/1.55,0,1)),l(y,x,b-k)}o.computeVertexNormals(),o.computeBoundingSphere();const p=new ze(v,i,i,So);p.magFilter=ke,p.minFilter=lt,p.generateMipmaps=!0,p.needsUpdate=!0,n.holdfast={value:p};const t=new ct;t.position.copy(e.origin),c.add(t);const m=new Je().setFromCenterAndSize(e.heart,new H(16,16,16));for(const[w,y]of[["Root",{}],["Petal",{KELP:1}],["Vein",{THREADS:1}]]){const x=w==="Root",f=new te({vertexColors:!0,defines:y,vertexShader:ga,fragmentShader:xa,side:ye,uniforms:n,depthWrite:w!=="Vein",transparent:!x,forceSinglePass:!0}),k=new le(e.geo(w),f);k.geometry.computeBoundingSphere();const g=k.geometry.boundingSphere;g.radius+=3.3,k.geometry.computeBoundingBox(),m.union(k.geometry.boundingBox.clone().expandByScalar(3.3).translate(t.position)),k.name=w,k.renderOrder=x?0:w==="Petal"?3:4,t.add(k)}const d=va(t,e,n,s.quality==="low");return function(w,y,x,f){t.visible=m.distanceToPoint(f.position)<164,t.visible&&d(w,y,x),a(w,y,Math.max(0,x),f)}}const ba=`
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
`,Ma=`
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
`,za=`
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
`;function ka(s,c,e,n,a,o){const r=new Wo({vertexColors:!0,roughness:.37,metalness:0,clearcoat:1,clearcoatRoughness:.1});return r.userData.reflectionPass={value:0},r.onBeforeCompile=i=>{i.uniforms.swimming={value:e},i.uniforms.wings={value:n},i.uniforms.centreOfMass={value:c.position},i.uniforms.reflectionPass=r.userData.reflectionPass,i.uniforms.patina={value:s},i.vertexShader=`varying vec4 spine;
`+a+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec2 slope=(bend(position.x+.05)-bend(position.x-.05))*10.;
        objectNormal.yz=counterRoll(position.x)*objectNormal.yz;
        spine=vec4(normalMatrix*vec3(1.,slope),0.);
        ${ba}
        objectNormal=normalize(vec3(objectNormal.x-dot(slope,objectNormal.yz),objectNormal.yz+objectNormal.x*slope));`).replace("#include <begin_vertex>",o),i.fragmentShader=kt+`uniform float reflectionPass;uniform vec3 centreOfMass;uniform sampler2D patina;uniform vec4 swimming;varying vec3 localP,seaP;varying vec4 spine;varying vec2 id;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Ma).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
        #endif`).replace("#include <opaque_fragment>",za+`
#include <opaque_fragment>`)},r}const Yt=new WeakSet,{abs:at,sin:xe,cos:Zt,exp:Tt,sign:st,max:Ut,PI:Ct}=Math,Q=(s,c,e)=>G.smoothstep(e,s,c);function Aa(s,c){const{position:e,normal:n}=s.attributes,a=s.index.array,o=e.array,r=new Float32Array(o.length),i=new H,v=new H;function l(p,t,m,d){r[p]+=t,r[p+1]+=m,r[p+2]+=d}for(let p=0;p<a.length;p+=3){let t=a[p],m=a[p+1],d=a[p+2];if(!(c[t]||c[m]||c[d]))continue;t*=3,m*=3,d*=3;const w=o[m]-o[t],y=o[m+1]-o[t+1],x=o[m+2]-o[t+2],f=o[d]-o[t],k=o[d+1]-o[t+1],g=o[d+2]-o[t+2],b=y*g-x*k,z=x*f-w*g,S=w*k-y*f;l(t,b,z,S),l(m,b,z,S),l(d,b,z,S)}for(let p=0;p<c.length;p++)c[p]&&(i.fromBufferAttribute(n,p),v.fromArray(r,3*p).normalize(),!(v.dot(i)<=0)&&(i.lerp(v,c[p]/255).normalize(),n.setXYZ(p,i.x,i.y,i.z)));n.needsUpdate=!0}function Ht(s,c=!1){if(Yt.has(s))return;const{position:e,uv:n,color:a,normal:o}=s.attributes,r=c?null:new Uint8Array(e.count);for(let i=0;i<n.count;i++){const v=n.getY(i),l=n.getX(i);let p=e.getX(i),t=e.getY(i),m=e.getZ(i),d=0;const w=at(m);if(v<.1){if(p<-5.69){const y=1-Q(-8.38,-5.69,p);m*=1+.077*y,t*=1+.115*y;const x=at(l-.5),f=Q(.16,.24,x)*(1-Q(.28,.37,x)),k=y*f*Q(-10,-9.59,p)*(.024+.023*xe(15*p+6*w));t+=k*.67,m+=st(m)*k,d=132*y}if(p<-4.06&&t>.18&&w<1.13){const y=Q(-9.88,-9.1,p)*(1-Q(-5.24,-4.69,p)),x=p+4.91+.61*m*m;t+=Q(.18,.55,t)*(.042*y*Tt(-m*m/.039)+.072*Tt(-x*x/.084-m*m/.245)),w<.9&&(d=152)}if(!c&&p<4&&t<-.19&&l>.25&&l<.75){const y=2*Ct*l,x=.236*Q(-10,-7,p)+.006,k=Q(-9.69,-8.44,p)*(1-Q(1.1,4,p))*(1-Q(x-.014,x+.005,at(l-.5)))*(Zt(144*y)+.5)*(.00385+42e-5*xe(27*y+.24*p));t-=Zt(y)*k,m-=xe(y)*k,d=0}if(p>8.8){const y=Q(8.8,10.37,p)*(1-Q(11.43,13.14,p));t*=1+.044*y,m*=1+.064*y,d=143}}else if(v<1.1){const y=-3.15+l*(1.69+l*(1.17-.348*l))+.263*l**9,x=.48+l*(.788-l*(1.258-.19*l))-.185*l**10,f=G.clamp((p-y)/Ut(.033,x),-1,1),k=Q(.19,.54,l)*(1-Q(.84,1,l)),g=(xe(40*l+.8*xe(13*l))-.4*xe(18*l))*.072*k*Q(.1,.97,-f),b=.064*k+.088*Q(.63,.94,l)*(1-Q(.918,1,l)),z=Ut(0,(l-.884)/.116)**2,S=f*b+g;p+=S-.068*z,t+=.37*S+.041*z,m-=st(m)*.003*z,d=98*Q(.24,.58,l)*(1-Q(.9,1,l))}else if(at(v-3)<.1)if(p<0){const y=G.clamp((p+4.815)/.642,0,1),x=xe(Ct*y),f=p+4.91+.61*m*m;t+=.072*Tt(-f*f/.084-m*m/.245);const k=Q(.21,.69,o.getY(i));if(a.getY(i)>.05){const g=Q(.71,.88,o.getY(i));t+=x*(.037*k-.062*g)}else{const g=.114+.15*y+.047*x;m=st(m)*(g+.79*(w-g)),t-=.035*x}d=216}else{const y=G.clamp((t-.881+.102*(p-8.6))/.444,0,1),x=Q(8.75,8.9,p)*(1-Q(.004,.052,w))*Q(.23,.49,y)*(1-Q(.85,1,y));p+=.114*y**4-.042*xe(Ct*y)-x*(.016+.011*xe(63*y)+.012*xe(32*y)),t+=.045*y,d=178}else if(at(v-4)<.1){m*=1+.018*Q(.11,.86,l);const y=Q(14.05,14.57,p)*Q(.088,.229,l)*(1-Q(.85,.97,l));p-=y*(.031+.019*xe(44*l+st(m))+.011*xe(73*l-2*st(m))),d=117}p>13.36&&(p-=.139*Q(13.36,14.18,p)*(1-Q(.015,.43,w))),e.setXYZ(i,p,t,m),r&&(r[i]=d)}e.needsUpdate=!0,r&&Aa(s,r),s.boundingBox&&s.computeBoundingBox(),Yt.add(s)}const Fe=[[0,14.1,-1.16,-10,1,0,0,0,.48],[1.18,11.5,-1.04,-10,.4,0,0,0,.42],[2.65,8.6,-1.08,-10,0,0,1,0,.65],[3.54,7.2,-3.61,-10,-3.8,0,1,0,1.02],[3.98,6.3,-4.59,-10,8,0,2,0,1.19],[4.48,5.1,-4.38,-10,31,1,5,0,1.31],[5.01,3.65,-1.02,-10,61,-3,10,0,1.34],[5.77,1.4,3.07,-10,36,-2,29,0,.84],[6.21,-.18,4.32,-10,27,2,39,0,.71],[6.65,-1.84,3.86,-10,13,1,48,0,.65],[6.92,-2.89,3.11,-10,6.5,1,55,0,.61],[7.54,-5.1,-1.24,-10,-3.3,-3,57,0,.55],[8.46,-8.55,-5.05,-10.4,-8,-10,44,.012,.61],[9.63,-12.34,-6.31,-11.6,-7,-31,1,.035,.73],[10.9,-15.35,-6.39,-14.77,-4,-68,-20,.067,.78],[11.8,-15.74,-6.38,-18.45,-3,-103,-17,.072,.69],[13,-12.06,-6.7,-22.6,-2,-147,-18,.057,.71],[14.54,-6,-6.99,-24.66,-1,-171,-16,.026,.73],[16,0,-7,-25,0,-180,-8,.024,.74]];function Be(s,c){const e=Fe.findIndex(l=>l[0]>=s);if(e<0)return Fe.at(-1)[c];if(e===0)return Fe[0][c];const n=Fe[Math.max(0,e-2)],a=Fe[e-1],o=Fe[e],r=Fe[Math.min(e+1,Fe.length-1)],i=o[0]-a[0],v=(s-a[0])/i;return a[c]+(o[c]-a[c])*v*v*(3-2*v)+i*v*(1-v)*((1-v)*(o[c]-n[c])/(o[0]-n[0])-v*(r[c]-a[c])/(r[0]-a[0]))}function Sa(s,c){const e=G.smoothstep,n=e(s,4.63,5.9)*(1-e(s,7.38,8.86)),a=e(s,4.96,6.58)*(1-e(s,7.46,8.34)),o=e(s,9.5,13.6),r=e(s,4.91,5.64)*(1-e(s,7.01,7.86)),i=.087*Math.sin(1.19*s-.12);return c.set(.98*n-.28*a+.17*o-i,-.015*n+.15*a-.17*o+i,.127*r+.123*a-.065*o,.441*n-.055*o)}function Pa(s,c,e,n,a){const{sin:o,cos:r,max:i,min:v}=Math,l=G.smoothstep,p=i(0,c.x+4),t=n.w-.155*p,m=.00304*n.y*1.98;if(s.copy(c),e>0){const f=Math.sign(c.z),k=l(e,.025,.68),g=k*(f<0?a.x:a.y),b=k*f*(f<0?a.z:a.w),z=1+.62*k,S=(s.x+3.03)*z,W=(s.y+.41)*z,M=(s.z-f*1.81)*z,P=o(b)*S+r(b)*M;s.set(r(b)*S-o(b)*M-3.03,r(g)*W-o(g)*P-.41,o(g)*W+r(g)*P+f*1.81)}const d=2.09*l(n.x,5.15,6.45)*(1-l(n.x,6.87,7.6)),w=3.16*l(n.x,5.28,5.92)*(1-l(n.x,6.11,6.77)),y=f=>{const k=(f+2.73)/7.37;return d*(k<=0?1-k*k:1-l(f,-2.73,9.25))-w*l(f,-2.74,9.28)};s.y+=y(c.x),s.x-=c.y*(y(c.x+.05)-y(c.x-.05))*10;const x=n.z*c.x;if(s.x+=c.z*x-c.x*v(.118,x*x*.147),s.z-=.5*x*c.x,p>0){const f=n.x-p*.19;s.x-=c.y*m*p*(2*o(t)-p*.155*r(t)),s.x-=c.z*.115*.00304*p*(2*o(f)-p*.19*r(f)),s.x-=.45*l(c.x,-1,14.65)*n.y*n.y,s.y+=m*p*p*o(t),s.z+=.115*.00304*p*p*o(f)}return s}const Gt=`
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
`,$t=`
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
`;function po(s,c,e){Ht(s),e&&Ht(e,!0);const n=new Xe,a=new Xe,o=new ct,r=ka(c,o,n,a,Gt,$t);o.name="Blue whale • pectoral girdle";const i=new le(s,r);if(s.boundingSphere=new et(new H(1.8,0,0),18.2),o.add(i),e){const d=new te({colorWrite:!1,uniforms:{swimming:{value:n},wings:{value:a}},vertexShader:Gt+`
        void main(){
          vec2 slope=(bend(position.x+.05)-bend(position.x-.05))*10.;
          ${$t}
          gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});e.boundingSphere=s.boundingSphere.clone();const w=new le(e,d);w.name="Whale occluder",o.userData.shadowLayer=10,w.layers.set(o.userData.shadowLayer),o.add(w)}const v=Math.PI/180,{sin:l,cos:p,atan2:t}=Math;function m(d,w){const y=Math.max(0,d-16);let x,f,k,g,b;if(y===0)o.position.set(Be(d,1),Be(d,2),Be(d,3)),x=Be(d,4)*v,f=Be(d,5)*v,k=Be(d,6)*v,g=Be(d,7),b=Be(d,8);else{const M=y*.185,P=G.smoothstep(y,0,3),h=22.7*p(M),u=14.5*l(M),A=G.smoothstep(y,7.12,16.82),T=G.lerp(-7+(1.19+1.52*l(.31*y))*P,-14.78+.42*l(.27*y),A);o.position.set(22.7*l(M),T,-10.5-14.5*p(M)),f=-Math.PI-t(u,h);const C=G.smoothstep(y,2.9,4.9)*(1-G.smoothstep(y,5.27,6.47));x=G.lerp(p(.31*y)*.127*P,.03*p(.27*y),A)-.044*C-.328*A*(1-A)*4,k=-.14-.24*p(M*2)*P+.19*C,g=.024+P*(Math.min(.068,22.7*14.5/(h*h+u*u)**1.5)-.024),b=.74+.19*l(.38*y)-.11*P}o.rotation.set(k,f,-x,"YZX");const z=s.boundingSphere;o.visible=!w||w.distanceToSquared(o.position)<(164+z.radius+z.center.length())**2;const S=Math.max(0,d-9),W=d*1.83-.72*(S-1.92*(1-Math.exp(-S*.52)));n.set(d,b,g,W),Sa(d,a)}return{whale:o,update:m,swimming:n,wings:a}}function Wa(s,c){const e=bt.clone(Mt.fog);e.time={value:0},e.patina={value:c};const n=`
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
  `,o=new te({uniforms:e,vertexShader:n,fragmentShader:a,transparent:!0,depthWrite:!1,fog:!0}),r=new le(new _e,o);r.renderOrder=5,s.add(r);let i=!1;return(v,l,p)=>{if(!i&&s.parent){const t=s.parent.getObjectByName("Sea surface");if(t){const{position:m}=t.geometry.attributes,d=t.userData.surfaceIndex,w=x=>Math.abs(m.getX(x)+2)<33&&Math.abs(m.getZ(x)+17)<36,y=[];for(let x=0;x<d.count;x+=3){const f=d.getX(x),k=d.getX(x+1),g=d.getX(x+2);(w(f)||w(k)||w(g))&&y.push(f,k,g)}r.geometry.setAttribute("position",m.clone()),r.geometry.setIndex(y),delete t.userData.surfaceIndex,i=!0}}r.position.z=p+(p<0?34:0),e.time.value=v,r.visible=i&&v<13.95&&l>.01}}const ja=`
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
}`,Ta=`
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
}`;function Kt(s,c,e){const n=[],a=[],o=s?132:234;for(let i=c;i<e;i++){const v=(i===2?11:14)*(s?1:2);for(let l=0;l<=v;l++)for(let p=0;p<=o;p++){const t=n.length/3;n.push(-16.5+22.6*p/o,2*l/v-1,i),l&&p&&a.push(t-o-2,t-1,t,t-o-2,t,t-o-1)}}const r=new _e;return r.setAttribute("position",new fe(n,3)),r.setIndex(a),r}function Ca(s,c,e){const n=bt.clone(Mt.fog);n.patina={value:c},n.age={value:0};const a=new te({uniforms:n,vertexShader:ja,fragmentShader:Ta,side:ye,fog:!0,depthWrite:!1,transparent:!0,forceSinglePass:!0});function o(v,l,p){const t=new le(v,a);return t.name=p,t.layers.enable(8),t.frustumCulled=!1,t.renderOrder=l,s.add(t),t}const r=o(Kt(e,0,2),6,"Flank spray"),i=o(Kt(e,2,3),8,"Impact bore");return(v,l)=>{n.age.value=v,r.visible=i.visible=l>0&&v>7.01&&v<10.55}}function xt(s,c,e,n,a,o=.375){var x;const r=(x=s.index)==null?void 0:x.array,i=r?3:1,v=r?r.length:c.count,l=Math.ceil((n-e)/o),p=new Uint32Array(l+1),t=new Uint8Array(v/i),m=new Uint8Array(v/i);for(let f=0,k=0;f<v;f+=i,k++){let g=1/0,b=-1/0;for(let W=f;W<f+i;W++){const M=r?r[W]:W,P=c.getX(M);g=Math.min(g,P),b=Math.max(b,P+a(c,M))}const z=Math.max(0,Math.floor((g-e-.002)/o)),S=Math.min(l,Math.ceil((b-e+.002)/o));t[k]=z,m[k]=S;for(let W=z;W<S;W++)p[W+1]+=i}for(let f=1;f<=l;f++)p[f]+=p[f-1];const d=c.count<65535?Uint16Array:Uint32Array,w=new d(p[l]),y=p.slice();for(let f=0,k=0;f<v;f+=i,k++)for(let g=t[k];g<m[k];g++)for(let b=f;b<f+i;b++)w[y[g]++]=r?r[b]:b;return s.setIndex(new rt(w,1)),f=>{const k=Math.min(l-1,Math.max(0,Math.floor((f-e)/o)));s.setDrawRange(p[k],p[k+1]-p[k])}}const Fa=`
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
`,Ba=`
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
`;function Da(s,c,e,n){const a=[],o=[],r=[];function i(g,b,z,S,W,M,P,h,u,A){a.push(b,z,S),o.push(W,M,P,e()),r.push(g,h,u,A)}for(let g=0;g<(n?480:980);g++){const b=e(),z=g%3!==0,S=e()*6.283,W=.35+(z?2.43:1.54)*e(),M=e();i(1.02+b*1.04,7.39-b*2.06,.52,-10+Math.sin(S)*.14,Math.cos(S)*W-1.97,(z?12.44:9.48)*(.69+.43*M)*(1-.49*b*b),Math.sin(S)*W,(z?1.64:1.03)+.62*e(),z?1.22+1.38*e():.03+.053*e(),z?2:0)}function v(g,b,z,S,W,M){for(let P=0;P<(n?M*.46:M);P++){const h=(e()-.5)*2,u=e()*6.283,A=.3+.7*e(),T=P%4===0?1:0,C=(.45+.55*e())*W,q=.75+.23*Math.cos(h*16.8+u);i(g+h*.26+e()*.47,b+h*S+Math.cos(u)*.81,.11,z+Math.sin(u)*.94,Math.cos(u)*5.06*C-1.13,10.01*C*q*(.46+.54*A),Math.sin(u)*5.87*C,1.4+.6*e(),T?.51+e()*.89:.024+e()**2*.09,T)}}v(4.43,-.48,-10,2.16,1.09,1410),v(4.82,2.77,-10,1.93,1.16,1670),v(5.43,5.46,-10,2.51,.765,1650);const l=n?101:174;for(let g=0;g<l;g++){const b=(g+.18+.64*e())/l,z=4.38+1.32*b**1.51,S=g%3?-1:1,W=G.smoothstep(z,4.39,4.97),M=G.smoothstep(z,5.59,6.29),P=e()*2-1,h=-2.78+4.87*W+1.04*M+P*(1.22+W),u=-10-.94*M+S*(1.02+.84*W)*Math.sqrt(1-.79*P*P),A=.24+.98*G.smoothstep(z,4.29,4.8),T=G.smoothstep(b,.52,1),C=(7.66+3.88*e())*(1-.31*T)*(.94+.12*P),q=G.smoothstep(P,-.25,.63)*(1-G.smoothstep(z,4.57,5.02)),j=P*(1.68+2.86*e())+1.54-.73*T+q*4.6,F=S*(1.23+2.66*e()),N=.51+.54*e();for(let L=0;L<21;L++){const _=L>11,R=_?.82+.41*e():.38+.6*(L+e())/12,I=_?2.14:.82;i(z+.09*e(),h+.29*(e()-.5),A,u+.41*(e()-.5),j*(.62+.45*R)+I*(e()-.5),(C+.88*q)*R,F*(.73+.35*R)+I*(e()-.5),1.08+.63*e(),N*(_?.067+.19*e()**2:(1.88-.87*R)*(.73+.36*e())),_?3:7)}}for(let g=0;g<(n?355:610);g++){const b=e(),z=e()*2-1,S=g%4?-1:1,W=4.63+b*1.44,M=G.smoothstep(W,4.39,4.97),P=-2.78+4.87*M+1.21*b+z*(1.32+M),h=.93+.48*e()-.62*b;i(W,P,h,-10+S*(1.04+.9*M),z*(1.63+2.5*e()),2.23+3.19*e(),S*(1.92+e()*2.43),.74+.69*e(),.89+1.32*e(),6)}const p=n?74:124;for(let g=0;g<p;g++){const b=(g+e())/p,z=-13.8+17.8*b,S=g%2?1:-1,W=7.1+.42*b,M=(.54+.46*Math.sin(Math.PI*Math.pow(b,.76)))*(1-.51*b**4),h=-10+S*(1.08+.71*M),u=S*(4.35+2.68*e())*(S<0?1.18:.94),A=3.24*(2*b-1)-.71+2.78*(e()-.5)+4.8*b*b,T=(10.22+4.28*e())*M;for(let q=n?1:0;q<3;q++){const j=q===2;i(W+(j?1.26:.11)+.32*e(),z+(j?.73*A:0),.16,h+(j?u*(.38+.86*e()):0),A*.81,T*(j?.29:.52+.46*e()),u*.91,(j?1.52:2.26)+.51*e(),1.64+2.3*e(),5)}const C=n?5:7;for(let q=0;q<C;q++){const j=T*(.41+.57*q/C+.14*e());i(W+.15*e(),z+.36*(e()-.5),.09,h,A+.93*(e()-.5),j,u+1.41*(e()-.5),1.68+.42*e(),1.14+1.67*e(),4)}for(let q=0;q<(n?16:27);q++){const j=e();i(W+.17*e(),z+.41*(e()-.5),.1,h+.21*(e()-.5),A+(e()-.5)*(1.72+1.92*j),T*(.84+.34*e()),u+(e()-.5)*(1.4+1.86*j),1.9+.52*e(),.061+.189*j*j,3)}for(let q=0;q<4;q++)i(W+1.08+.44*e(),z+.73*A+.61*e(),.19,h+.83*u,A*.28,1.87+3.11*e(),u*.74,.68+.37*e(),.73+1.13*e(),6)}for(let g=0;g<(n?540:1170);g++){const b=.01+3.16*e(),z=e(),S=g%3?1:-1,W=.33+.71*e();i(b,7.81-2.14*b+8.8*z,.06,-10+S*(1.13+.47*z),1.3*W-1.1,W*(1.15+2.3*(1-z)),S*W*1.53,.53+e()*.26,g%5?.026+e()*.046:.38+e()*.36,g%5?0:1)}for(let g=0;g<(n?35:58);g++){const b=2*e()-1,z=-6.91+b*3.2,S=-16.68+1.1*(e()-.5),W=8.19+.15*e()+.09*b,M=(6.02+2.32*e())*(1-.51*b*b),P=b*1.79-1.55+.81*e();for(let h=0;h<12;h++){const u=h>5;i(W+.17*e(),z+.58*(e()-.5),.21,S+.67*(e()-.5),P+(e()-.5)*1.71,M*(u?.85+.36*e():.47+.55*e()),-.73+3.06*e(),1.22+.52*e(),u?.063+.121*e():.85+1.09*e(),u?3:6)}}v(6.78,9.84,-10,1.25,.46,500),v(7.41,8.54,-10,1.74,.61,720);const t=new _e;t.setAttribute("position",new fe(a,3)),t.setAttribute("impulse",new fe(o,4)),t.setAttribute("life",new fe(r,4));const m=n&&xt(t,t.attributes.life,0,10.4,(g,b)=>g.getY(b)),d=bt.clone(Mt.fog);d.patina={value:c},d.hitGain={value:n?1:.74},d.age={value:0},d.pixel={value:800};const w=new te({vertexShader:Fa,fragmentShader:Ba,uniforms:d,fog:!0,depthWrite:!1,transparent:!0}),y=new _t(t,w);y.layers.enable(8),y.renderOrder=7,y.frustumCulled=!1,y.onBeforeRender=(g,b,z)=>{const S=g.getCurrentViewport(x);d.pixel.value=Math.max(1,S.w)*.5*z.projectionMatrix.elements[5]};const x=new Xe;s.add(y);const f=Wa(s,c),k=Ca(s,c,n);return{update(g,b){d.age.value=g,y.visible=g<10.4&&b.position.y>-.26,m&&y.visible&&m(g),f(g,b.position.y,b.position.z),k(g,b.position.y)}}}const qa=`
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
`,_a=`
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
`;function La(s,c){var l;const{uv:e,position:n,normal:a,color:o}=s.attributes,r=s.index.array,i=[],v=Uint16Array.from({length:e.count},(p,t)=>t);if(c){const p=Array.from({length:8},()=>[]);for(let t=0;t<e.count;t++){if(Math.abs(e.getY(t)-7)>.1)continue;const m=Math.round(e.getX(t)*7);(l=p[m])==null||l.push(t)}if(p.every(t=>t.length===8)){for(const t of[0,7]){const m=p[t],d=m[0],w=new H;for(const y of m)v[y]=d,w.x+=o.getX(y)/8,w.y+=o.getY(y)/8,w.z+=o.getZ(y)/8;n.setXYZ(d,n.getX(d),0,0),a.setXYZ(d,t===0?-1:1,0,0),o.setXYZ(d,w.x,w.y,w.z)}for(const t of[3,5])for(const m of p[t]){let d=-1/0;for(const w of p[t+1]){const y=n.getY(m)*n.getY(w)+n.getZ(m)*n.getZ(w)/.2116;y>d&&(v[m]=w,d=y)}}}}for(let p=0;p<r.length;p+=3){const t=v[r[p]],m=v[r[p+1]],d=v[r[p+2]];t===m||t===d||m===d||Math.abs(e.getY(t)-8)<.5||i.push(t,m,d)}s.setIndex(i)}function Jt(s,c,e,n){return(s-e.x)**2+(c-e.z)**2<n*n}function Ia(s){const c=s.instanceMatrix.setUsage(me),e=c.array.slice(),n=new Int32Array(s.count).fill(-1),{sin:a,cos:o,abs:r}=Math;return(i,v,l,p,t,m)=>{let d=0,w=n.length,y=0;const x=e[4]*(i-16);for(let f=0;f<e.length;f+=16){const k=e[f+5]+x+e[f],g=r(e[f+10])+e[f+2],b=r(e[f+11]),z=g*a(k),S=b*g*o(k),W=e[f+6],M=e[f+12]+e[f+3]*z-e[f+7]*S,P=e[f+14]+e[f+7]*z+e[f+3]*S;let h=1.48+.126*r(g)+r(x)*1e-5+(l<4.52?3.53:0);if(p.visible&&Jt(M,P,p.position,34+h)&&(h+=4.82),t)for(let C=0;C<t.length;C++)Jt(M,P,t[C].position,5.81+h)&&(h+=3.21);const u=M-v.x,A=P-v.z,T=u*u+A*A;if(!(T>(h+32.1+29*W)**2)){if(m&&T>(h+11.1)**2){const C=e[f+13]-1.3*r(e[f+1])-1.38*e[f+15]-1.6,q=h+W;let j=!1;for(let F=0;F<6;F++){const N=m[F],L=N.normal,_=L.y>=0?-1.65:C;if(L.x*M+L.y*_+L.z*P+N.constant<-q){j=!0;break}}if(j)continue}if(n[d]!==f){n[d]=f,y||(w=d),y=d+1;for(let C=0;C<16;C++)c.array[d*16+C]=e[f+C]}d++}}y&&Ke(c,w,y),s.count=d,s.visible=d>0}}function Na(s,c,e,n){for(const d of["Sardine","Amberjack","Anthias"])La(c[d],n==="low");const a=new Ve,o=new re,r=bt.clone(Mt.fog);Object.assign(r,{terrain:{value:null},mapFrame:{value:new Xe},hasTerrain:{value:!1},gliderA:{value:new H(0,200,0)},gliderB:{value:new H(0,200,0)},gliderC:{value:new H(0,200,0)},now:{value:0},pulse:{value:1e3},eye:{value:new H},echo:{value:new H},whaleA:{value:new H},whaleB:{value:new H},presence:{value:0},whaleTurn:{value:new H},whaleTail:{value:new H}});const i=new te({uniforms:r,vertexShader:qa,fragmentShader:_a,defines:n==="low"?{SHOAL_LOW:1}:{},vertexColors:!0,side:ye,fog:!0});n==="low"&&(r.halfHeight={value:195},i.onBeforeRender=d=>{const w=d.getRenderTarget();r.halfHeight.value=Math.max(1,((w==null?void 0:w.height)??d.domElement.height)*.5)});const v=[],l=new re,p=n==="low"?.38:n==="mid"?.67:1;function t(d,w,y,x,f,k,g,b,z,S,W,M,P,h){const u=Math.max(7,Math.round(w*p)),A=new Oe(c[d],i,u);A.name=d+" · shoal";const T=k*1.34+h+Math.abs(P)*1.4+(W<0?12:6);A.boundingSphere=new et(new H(y,x,f),T);const C=Math.min(.38*k,h*1.2),q=he(Ee(f));let j,F,N,L;for(let _=0;_<w;_++){if(_%6===0){const D=e()+e()-1,O=e()*6.2832,Y=Math.sqrt(e()*(1-.61*D*D));j=D*S,F=h*Y*Math.sin(O),N=C*Y*Math.cos(O),L=e()*6.2832}const R=j+(.73*(_%3-1)+e()+e()-1)*z*1.57/k,I=F+((_%6<3?-.33:.33)+e()-.5)*z*1.46,B=N+(e()-.5)*z*2.35,E=x+I>q?k:-k;l.set(R,b,e()*6.28,y,I,g,L,x,B,(.76+.41*e())*z,E,f,Math.cos(M),Math.sin(M),W,P),_<u&&A.setMatrixAt(_,l)}s.add(A),A.boundingSphere.radius=T+9,v.push({mesh:A,radius:T+9,size:z,compact:n==="low"&&Ia(A)})}t("Sardine",266,12,-5.7,-16,6.2,-.62,.222,.51,2.03,.84,.65,1.49,1.63),t("Amberjack",27,-10,-9.6,-14,9.5,1.32,-.163,.91,1.53,.71,-.41,1.27,1.22),t("Anthias",43,-16,-14.4,-27,4.2,.36,.166,.32,2.27,.75,1.14,.62,.69),t("Sardine",534,3,-13.95,-44,6.4,1.38,-.195,.54,2.13,.81,-.63,1.77,1.85),t("Amberjack",45,18,-12.7,-38,13.1,.71,.124,.85,1.41,.72,1.87,1.92,1.62),t("Anthias",46,16,-17.8,-48,3.1,-2.31,-.259,.365,2.42,-.67,.56,1.21,.92),t("Amberjack",56,-17,-18.2,-64,11,.1,-.165,.89,1.89,.68,.39,3.55,2.19),t("Sardine",414,21,-16.3,-73,9.5,3.89,.162,.54,2.43,.84,.11,1.36,1.81),t("Anthias",73,33,-18,-81,5.2,.42,-.261,.336,2.27,.88,-.04,1.51,1.08),t("Amberjack",31,13,-20.8,-98,13.6,1.45,-.142,.95,1.77,.69,1.21,2.41,2.16),t("Sardine",620,17,-26.9,-104,8.3,-3.89,.191,.58,1.52,.83,.18,2.21,2.43),t("Amberjack",67,28,-34.1,-121,14.4,-1.47,.139,.971,2.36,.62,-.36,2.93,2.17),t("Amberjack",69,-5,-52.1,-149,10.6,.41,.185,1.01,1.91,.83,.21,2.03,2.47),t("Amberjack",24,-9,-59.7,-171,17,1.03,-.126,1.12,1.64,.8,-1.55,2.31,1.44),t("Anthias",44,-5,-18.7,-33,2.7,-.91,-.24,.36,1.47,-.81,-.64,.49,.76),t("Anthias",62,4,-22.1,-64,3.2,.37,-.232,.39,1.85,-.79,.13,.59,1.1),t("Anthias",43,22,-24.5,-85,3.48,1.4,.25,.38,1.92,-.79,.23,.85,.84),t("Amberjack",54,6,-42.6,-134,10.3,-4.52,.164,.96,1.42,.64,.15,2.26,1.57),t("Amberjack",19,-11,-78.3,-181,13.4,2.5,-.15,.91,1.24,.75,.93,2.1,1.7);function m(d,w,y,{whale:x,swimming:f},k,g){r.now.value=d,y<r.pulse.value&&r.echo.value.copy(w),r.pulse.value=y??1e3,r.eye.value.copy(w),r.presence.value=+x.visible,r.whaleA.value.set(-9.5,0,0).applyQuaternion(x.quaternion).add(x.position),r.whaleB.value.set(13,0,0).applyQuaternion(x.quaternion).add(x.position);const b=(f==null?void 0:f.z)??.03,z=f?1.74*Math.sin(f.w-2.635)*f.y:0;r.whaleTurn.value.set(0,0,-.5*b).applyQuaternion(x.quaternion),r.whaleTail.value.set(0,z,0).applyQuaternion(x.quaternion),k&&(r.gliderA.value=k[0].position,r.gliderB.value=k[1].position,r.gliderC.value=k[2].position);const S=n==="low"&&(g==null?void 0:g.projectionMatrix)&&a.setFromProjectionMatrix(o.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)).planes;for(const{mesh:W,radius:M,size:P,compact:h}of v){const u=w.distanceToSquared(W.boundingSphere.center);W.visible=w.y<.92&&u<(M+34+P*1.18*29)**2,W.visible&&h&&h(d,w,y,x,k,S)}}return{update:m,setTerrain(d){r.terrain.value=d,r.mapFrame.value=d.userData.origin,r.hasTerrain.value=!0}}}const Ra=`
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
}`,Ea=`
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
}`;function Oa(s,c,e){const{sin:n,cos:a,atan2:o,hypot:r}=Math;c.computeBoundingSphere(),c.boundingSphere.radius+=.42;const i=[[9,-15.97,-58,12.7,3.6,0,.124,1,.21],[11,-8.26,-64,12.7,4.6,-.93,.124,.82,-.16],[16,-23.16,-113,15.6,5.4,2.94,-.109,.93,.19]],v=i.map((d,w)=>{const y=new te({uniforms:{beat:{value:0},marking:{value:w*.39},grain:{value:e}},vertexColors:!0,vertexShader:Ra,fragmentShader:Ea}),x=new le(c,y);return x.name="Mobula "+(w+1),x.scale.setScalar(d[7]),s.add(x),x});let l=1e3;const p=new H,t=G.smoothstep;function m(d,w,y,x){y<l&&p.copy(w),l=y;for(let f=0;f<i.length;f++){const[k,g,b,z,S,W,M,P,h]=i[f],u=v[f],A=W+(d-28.6)*M,T=d*(1.61+.087*f)+3.51*f,C=-z*M*a(A),q=-S*M*n(A),j=o(q,-C);u.position.set(k-z*n(A),g+.25*n(A+.27)-.082*n(T),b+S*a(A));const F=x==null?void 0:x.userData.at;if(F){let E=-1/0;for(let O=-2;O<=2;O++){const Y=1.4*P*O;E=Math.max(E,F(u.position.x+Y*n(j),u.position.z+Y*a(j))+(.92+.64*Math.abs(Y)))}const D=E-u.position.y;u.position.y+=.5*(D+Math.sqrt(D*D+.64))}const N=w.distanceTo(u.position),L=1-t(N,2.1,8.3),_=y-p.distanceTo(u.position)/23,R=t(_,.11,.65)*(1-t(_,.68,2.9))*(1-t(N,8,27)),I=Math.tanh(.72*((w.x-u.position.x)*n(j)+(w.z-u.position.z)*a(j))),B=(.17*L+.11*R)*I;u.visible=w.y<.92&&N<164+P*(c.boundingSphere.radius+c.boundingSphere.center.length()),u.rotation.set(h*a(A)+.067*n(T*.69)+B,j,-o(.25*M*a(A+.27),r(C,q))+.036*a(T),"YZX"),u.material.uniforms.beat.value=T+.38*R+.24*L}return v}return m}const ae=192,Ge=252,it=22;function Xa(s,c){const e=new Float32Array(ae*Ge);for(let i=0;i<Ge;i++)for(let v=0;v<ae;v++)e[i*ae+v]=c.bed(v-ae/2,it-i);const n=new re,a=new Je;s.updateMatrixWorld(!0),s.traverse(i=>{if(!(!i.isInstancedMesh||!/^(Atoll|Ledge|Fan|Meadow|Elk|Plates|Sponges)/.test(i.name))){i.geometry.boundingBox||i.geometry.computeBoundingBox();for(let v=0;v<i.count;v++){i.getMatrixAt(v,n),a.copy(i.geometry.boundingBox).applyMatrix4(n.premultiply(i.matrixWorld));const l=Math.max(0,Math.floor(ae/2+a.min.x)),p=Math.min(ae-1,Math.ceil(ae/2+a.max.x)),t=Math.max(0,Math.floor(it-a.max.z)),m=Math.min(Ge-1,Math.ceil(it-a.min.z));for(let d=t;d<=m;d++)for(let w=l;w<=p;w++){const y=w+d*ae;e[y]=Math.max(e[y],a.max.y)}}}});for(let i=0;i<e.length;i++)i>=ae&&(e[i]=Math.max(e[i],e[i-ae]-.86)),i%ae&&(e[i]=Math.max(e[i],e[i-1]-.86));for(let i=e.length-1;i>=0;i--)i+ae<e.length&&(e[i]=Math.max(e[i],e[i+ae]-.86)),(i+1)%ae&&(e[i]=Math.max(e[i],e[i+1]-.86));const o=Uint8Array.from(e,i=>Math.min(255,Math.max(0,Math.floor(-i*2)))),r=new ze(o,ae,Ge,Qe);return r.magFilter=r.minFilter=ke,r.userData.origin=new Xe(ae/2+.5,it+.5,1/ae,1/Ge),r.userData.at=(i,v)=>{const l=G.clamp(i+ae/2,0,ae-1.01),p=G.clamp(it-v,0,Ge-1.01),t=Math.floor(l),m=Math.floor(p),d=m*ae+t;return-.5*G.lerp(G.lerp(o[d],o[d+1],l-t),G.lerp(o[d+ae],o[d+1+ae],l-t),p-m)},r.needsUpdate=!0,r}function Va(s,c,e,{sections:n,position:a,uv:o,attachment:r,start:i,h:v}){const l=[],p=[],t=[],m=[],{sin:d,cos:w,PI:y}=Math,x=G.smoothstep,f=new H,k=new H,g=new H,b=e?28:42,z=e?8:12,S=[...n.keys()].filter(C=>n.get(C).length>32);if(!S.length)return()=>{};let W=1/0,M=-1/0;const P=[-8.88,-6.67,-4.75,-2.51,-.16,2.39];for(const C of[1,-1])for(const q of P){const j=S.reduce((_,R)=>Math.abs(_-q)<Math.abs(R-q)?_:R),F=n.get(j).sort((_,R)=>o.getX(_)-o.getX(R)),N=C*3.74+1.63*j,L=x(j,-7.2,-.3);for(let _=0;_<=b;_++){const R=_/b,I=.5-.49*R,B=C>0?I:1-I;let E=1;for(;E<F.length-1&&o.getX(F[E])<B;)E++;const D=F[E-1],O=F[E],Y=G.clamp((B-o.getX(D))/Math.max(1e-5,o.getX(O)-o.getX(D)),0,1);g.fromBufferAttribute(a,D).lerp(k.fromBufferAttribute(a,O),Y);const Z=.16+.47*L+.09*d(N+R*9);let U=1;for(;U<108&&r(k,U,0,g).y<Z;)U++;r(f,U-1,0,g);const J=G.clamp((Z-f.y)/Math.max(1e-4,k.y-f.y),0,1),K=i+(U-1+J)*v;W=Math.min(W,K),M=Math.max(M,K+1.15);const ee=(k.x-f.x)/v,ie=(k.y-f.y)/v,se=(k.z-f.z)/v;f.lerp(k,J);const ne=.52*d(14*R+N)+.31*d(27*R-N)+.17*w(49*R+N),de=Math.max(0,d(32*R+N+ne*2))**3,we=1-x(j,-7.1,-3.8),Ae=Math.min(8.52,2.03+.64*ie+.67*L)+1.26*we+.81*ne+.5*de,Se=d(y*R),Le=-w(y*R);for(let be=0;be<=z;be++){const ce=be/z,pe=x(ce,.73,1),Pe=d(ce*1.61)-.115*pe,Ye=.44*d(5*ce+ne*2+N)+.65*ne,dt=1.94+1.17*pe+.75*(1-Pe)+Ye,We=l.length/3;l.push(f.x,f.y,f.z),p.push(ee*(.52+.32*Pe)+Le*dt*.72+Ye*.44,(.11+.89*Pe)*Ae+.62*pe*(de-.42),se*.77+C*(.82+Se*dt+.46*Ye)),t.push(K,R,ce,N),_&&be&&m.push(We-z-2,We-z-1,We,We-z-2,We,We-1)}}}const h=new _e;h.setAttribute("position",new fe(l,3)),h.setAttribute("velocity",new fe(p,3)),h.setAttribute("release",new fe(t,4)),h.setIndex(m);const u=new te({uniforms:c,vertexShader:Ya,fragmentShader:Za,transparent:!0,side:ye,forceSinglePass:!0,depthWrite:!1}),A=new le(h,u);A.name="Breach • displaced water",A.frustumCulled=!1,A.layers.enable(8),A.renderOrder=5,s.add(A);const T=e&&xt(h,h.attributes.release,W,M,()=>1.15,.25);return C=>{A.visible=C>W&&C<M,T&&A.visible&&T(C)}}const Ya=`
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
}`,Za=`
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
}`;function Ua(s,c,e,n=!1){const a=c.children[0].geometry,{position:o,normal:r,uv:i}=a.attributes,v=[],l=[],p=[],t=new Map;for(let I=0;I<o.count;I++){const B=i.getX(I),E=i.getY(I),D=o.getX(I);Math.abs(E-1)<.05&&B>.29&&o.getZ(I)<0&&r.getY(I)<.46&&p.push(I),!(E>.05||D<-9.8)&&(D<-.47&&B>.466&&B<.636&&v.push(I),D<3.6&&(t.has(D)||t.set(D,[]),t.get(D).push(I)),D>-5.7&&D<2.71&&B>.751&&l.push(I))}const m=po(a,e),d=[],w=[],y=[],x=3.95,f=1/42;for(let I=0;I<165;I++)m.update(x+f*I),m.whale.updateMatrix(),d.push(m.whale.matrix.clone()),w.push(m.swimming.clone()),y.push(m.wings.clone());m.whale.children[0].material.dispose();let k=6803;const g=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296,b={pos:[],speed:[],data:[]},z={pos:[],speed:[],data:[]},S=[],W=new H,M=new H,P=new H,h=new H;function u(I,B,E,D=W){return Pa(I,D,E,w[B],y[B]).applyMatrix4(d[B])}for(let I=0;I<414;I++){const B=I<163?v:I<339?l:p,E=B===l,D=B===p,O=B[Math.floor(g()*B.length)],Y=D?i.getX(O):0;W.fromBufferAttribute(o,O);let Z=1;for(;Z<99&&u(M,Z,Y).y<.19;)Z++;if(Z===99)continue;const U=g(),J=D?Math.max(Z+1,Math.floor(54+U**1.24*55+7*Y)):Z+Math.floor(1+U**1.34*34),K=7+Math.floor(g()*11),ee=(.021+.113*g()**2)*(E?1.16:D?.49:.91),ie=(E?.11:.84)+g()*.87,se=(g()-.17)*(E?2.85:.75),ne=g(),de=b.pos.length/3;for(let we=0;we<=K;we++){const Ae=J+we,Se=we/K,Le=x+Ae*f;u(M,Ae,Y),u(h,Ae-1,Y),u(P,Ae+1,Y),h.subVectors(P,h).multiplyScalar(.5/f),h.x=(E?.17:.79)*h.x+.33*Math.sin(4.9*Se+ne*15)+(E?ne*1.37:D?.45*Y:0),h.y=(E?.84:D?.81:.48)*h.y-ie*(D?.43:1)-.29*Se,h.z=D?.83*h.z-.41-se:.74*h.z+se;const be=ee*(.52+g()*.46)*Math.sin(.04+3.06*Se);for(const pe of[-1,1])b.pos.push(M.x+pe*be,M.y,M.z),b.speed.push(h.x-.048*pe,h.y,h.z+.075*pe),b.data.push(Le,pe,Se,ne);const ce=de+2*we;we>0&&S.push(ce-2,ce-1,ce,ce,ce-1,ce+1);for(let pe=0;pe<2;pe++)z.pos.push(M.x+be*(2*g()-1),M.y,M.z),z.speed.push(h.x+(g()-.5)*1.96,h.y+1.21-g()*2.14,h.z+(g()-.5)*1.58),z.data.push(Le,(.011+.034*g())*(D?.81:1),g(),g()**(D?.58:1))}}const A=72;let T=!0,C=-1/0;for(const[I,B]of[...t].sort(([E],[D])=>E-D)){if(I>=-.81)break;if(I-C<.119)continue;const E=B.filter(O=>i.getX(O)>.263&&i.getX(O)<.54);if(!E.length)continue;C=I;let D=0;for(let O=0;O<A;O++){const Y=O*2+8,Z=x+f*Y,U=d[Y];let J=1/0;for(const ee of E)M.fromBufferAttribute(o,ee).applyMatrix4(U),M.y<J&&(J=M.y,W.fromBufferAttribute(o,ee));u(M,Y,0),!D&&M.y>.02&&(D=Z),u(h,Y-1,0),u(P,Y+1,0),h.subVectors(P,h).multiplyScalar(.5/f),h.x=.93*h.x+.22*Math.sin(2.3*I+2.84*Z),h.y=Math.min(h.y*.45,h.y)-.73+.15*Math.sin(3.76*I),h.z+=.34*Math.sin(2.9*I+1.37*Z);const K=b.pos.length/3;if(b.pos.push(M.x,M.y-.007,M.z),b.speed.push(h.x,h.y,h.z),b.data.push(Z,I,Z,-1-(D?Z-D:0)),!T&&O>0&&S.push(K-1-A,K-A,K-1,K-1,K-A,K),D&&Z-D<1.66)for(let ee=0;ee<2;ee++)z.pos.push(M.x+.23*(g()-.5),M.y,M.z),z.speed.push(h.x+.99*(g()-.6),h.y+.63-1.74*g(),h.z+.92*(g()-.5)),z.data.push(Z,.009+.033*g(),g(),g())}T=!1}const q={time:{value:0},grain:{value:e},viewport:{value:new Xe(0,0,844,390)}},j=Va(s,q,n,{sections:t,position:o,uv:i,attachment:u,start:x,h:f});function F(I,B){const E=new _e;E.setAttribute("position",new fe(I.pos,3)),E.setAttribute("velocity",new fe(I.speed,3)),E.setAttribute("release",new fe(I.data,4)),B||E.setIndex(S);const D=new te({uniforms:q,defines:B?{BEADS:1}:{},transparent:!0,depthWrite:!1,side:ye,vertexShader:`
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
      `});D.forceSinglePass=!0;const O=B?new _t(E,D):new le(E,D);return B&&(O.onBeforeRender=Y=>Y.getCurrentViewport(q.viewport.value)),O.name=B?"Shedding droplets":"Gravity runoff",O.frustumCulled=!1,O.renderOrder=B?7:6,s.add(O),O}const N=F(b,!1),L=F(z,!0),_=n&&xt(N.geometry,N.geometry.attributes.release,x,8.55,(I,B)=>I.getW(B)<0?1.23:.72),R=n&&xt(L.geometry,L.geometry.attributes.release,x,8.55,()=>1.22);return I=>{q.time.value=I,j(I),N.visible=L.visible=I>x&&I<8.55,n&&N.visible&&(_(I),R(I))}}function Dt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Ha(){const c=new Uint8Array(262144),e=Dt(77369);for(let a=0;a<4;a++){const o=8<<a,r=Float32Array.from({length:o*o},e),i=(l,p)=>r[l%o+o*(p%o)],v=l=>l*l*(3-2*l);for(let l=0;l<256;l++){const p=l*o/256,t=Math.floor(p),m=v(p-t);for(let d=0;d<256;d++){const w=d*o/256,y=Math.floor(w),x=v(w-y),f=(1-m)*((1-x)*i(y,t)+x*i(y+1,t))+m*((1-x)*i(y,t+1)+x*i(y+1,t+1));c[4*(l*256+d)+a]=255*f}}}const n=new ze(c,256,256);return n.wrapS=n.wrapT=wt,n.magFilter=ke,n.minFilter=so,n.generateMipmaps=!0,n.needsUpdate=!0,n}async function Ga({scene:s,asset:c,tier:e}){const n=await new pt().loadAsync(c("deepseek/life/pelagic.glb")),a={};n.scene.traverse(b=>{b.isMesh&&(a[b.name]=b.geometry,b.material.dispose())});const o=e==="low",r=new ct;r.name="Open water";const i=Ha(),v=po(a.Musculus,i,o?a.MusculusShade:null),l=Ua(r,v.whale,i,o),p=Da(r,i,Dt(1752),o),t=Na(r,a,Dt(6013),e),m=Oa(r,a.Birostris,i);r.add(v.whale),s.add(r);let d;function w(b){d==null||d.dispose(),d=Xa(s,b),t.setTerrain(d)}let y=-1/0,x=1e3,f=-1/0;function k({t:b,intro:z,camera:S,position:W,ping:M=1e3}){const P=z<16?z:Math.max(16,b);b<f&&(y=-1/0,x=1e3),M<x&&M<4.52&&b-y>=4.52&&(y=b-M),x=M,f=b;const h=Math.min(1e3,b-y);v.update(P,W),l(P),p.update(P,S),t.update(b,W,h,v,m(b,W,h,d),S)}function g(){r.removeFromParent(),d==null||d.dispose();const b=new Set([...Object.values(a),i]);r.traverse(z=>{z.isInstancedMesh&&z.dispose(),z.geometry&&b.add(z.geometry),z.material&&b.add(z.material)});for(const z of b)z.dispose()}return{whale:v.whale,update:k,dispose:g,setTerrain:w}}function $a(s){let c,e,n,a,o,r,i,v,l,p,t,m;const d=[],w=new Set;function y(S,W=1){const M=c.createGain();return M.gain.value=W,M.connect(S),d.push(M),M}function x(S){return w.add(S),S.onended=()=>{w.delete(S),S.disconnect()},S}function f(){if(c||!s.unlocked)return;c=s.context,l=y(s.bus("ambience")),v=y(s.bus("sfx")),r=c.createDelay(3),r.delayTime.value=1.32,d.push(r),i=y(r,.38),r.connect(l);const S=c.createBiquadFilter();S.frequency.value=640,d.push(S),r.connect(S),S.connect(y(r,.56));const W=c.createBuffer(1,c.sampleRate*7,c.sampleRate),M=W.getChannelData(0);let P=0;for(let A=0;A<M.length;A++)P=.67*P+.33*(Math.random()-.5),M[A]=P;m=W;const h=x(c.createBufferSource());h.buffer=W,h.loop=!0,n=c.createBiquadFilter(),n.frequency.value=1540,d.push(n),e=y(l,0),h.connect(n).connect(e),h.start(),a=y(l,0),o=x(c.createOscillator()),o.type="triangle",o.connect(a),o.start();const u=x(c.createBufferSource());u.buffer=W,u.loop=!0,u.playbackRate.value=.83,t=c.createBiquadFilter(),t.type="bandpass",t.Q.value=.8,t.frequency.value=300,d.push(t),p=y(v,0),u.connect(t).connect(p),u.start()}function k(S,W,M,P,h=0,u=.016){if(!c)return;const A=x(c.createOscillator()),T=c.createGain(),C=c.currentTime+h;A.frequency.setValueAtTime(S,C),A.frequency.exponentialRampToValueAtTime(W,C+M*.82),T.gain.setValueAtTime(1e-5,C),T.gain.linearRampToValueAtTime(P,C+u),T.gain.exponentialRampToValueAtTime(1e-5,C+M),A.connect(T),T.connect(v),T.connect(i),A.start(C),A.stop(C+M+.03)}function g(S=1){for(const[W,M,P,h]of[[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]])for(const[u,A]of[[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]])k(M*u,P*u,h,A*S,W,.68+u*.09)}function b(S,W,M,P,h,u,A,T,C,q){var I;const j=c.currentTime+S,F=j+C,N=x(c.createBufferSource()),L=c.createGain(),_=c.createBiquadFilter(),R=(I=c.createStereoPanner)==null?void 0:I.call(c);N.buffer=m,_.type="bandpass",_.Q.value=u,_.frequency.setValueAtTime(P,j),_.frequency.exponentialRampToValueAtTime(h,F),L.gain.setValueAtTime(0,j),L.gain.linearRampToValueAtTime(M,j+A),L.gain.linearRampToValueAtTime(.68*M,j+T),L.gain.exponentialRampToValueAtTime(.001,F),N.connect(_).connect(L),R?(R.pan.value=q,L.connect(R).connect(v)):L.connect(v),N.start(j,W,C)}function z(S,W,M,P=0){if(f(),!c)return;const h=c.currentTime;n.frequency.setTargetAtTime(2120-1940*W,h,.14),e.gain.setTargetAtTime((.217-.083*W)*(.78+.2*Math.sin(S*1.22)+.13*Math.cos(S*.61)),h,.23),a.gain.setTargetAtTime((.004+.026*M+.02*P)*W,h,.15),o.frequency.setTargetAtTime(48+M*34+P*22+1.2*Math.sin(S*11),h,.13),p.gain.setTargetAtTime(.62*P*P*W,h,.08),t.frequency.setTargetAtTime(260+900*P,h,.1)}return{update:z,whale:g,note(S){k(S,S*1.001,1.2,.024),k(S*2.01,S*2,1.5,.006)},ping(){k(1060,822,2.33,.049),k(533,412,1.84,.022)},exhale(){c&&(b(0,4.24,.49,1780,850,.84,.095,.38,1.68,.14),b(.08,2.17,1.05,452,212,.91,.13,.46,1.46,.12))},rise(){c&&(b(0,.18,.89,438,241,.7,.16,.47,1.88,-.28),b(.22,3.65,.47,1820,984,.69,.19,.64,2.2,.19),b(.81,1.35,.28,2450,1480,.55,.16,.68,1.72,-.26))},impact(){c&&(b(0,.12,1.77,1330,490,.66,.018,.12,.83,-.34),b(.07,1.14,3.84,258,85,.62,.094,.48,2.51,-.08),b(.17,.7,1.88,743,272,.57,.12,.53,2.05,.28),b(.34,2.2,.68,2890,1210,.72,.26,.94,2.87,-.58),b(.51,3.1,.77,2450,1130,.66,.29,.88,2.8,.64),b(1.13,4,1.12,1350,360,.56,.25,.58,2.52,.05),k(78,38,1.3,.061,.06,.09))},dip(){k(147,36,2.2,.18,0,.09)},pause(S){if(c)for(const W of[l,v])W.gain.setTargetAtTime(+!S,c.currentTime,.05)},dispose(){for(const S of w)S.stop(),S.disconnect();for(const S of d)S.disconnect()}}}const Ka={200:`刚才还看得见红色。
我回头找了两次。
原来会先消失的，也有颜色。`,1e3:`把灯关掉以后，等了一会儿。
有东西慢慢亮起来。
它大概也在等我安静。`,4e3:`今年有几次，朋友问我好不好。
我写了很长一段，又删了。
现在想想，发个「不太好」就够了。`,10909:`到底了。
想了一路，也没想出明年会怎样。
倒是有点想给那个人回个电话。`};function Ja(s,c){const e=document.createElement("div");e.className="hide-in-immersive",e.style.cssText="position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000",e.innerHTML=`<div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));top:8%;font:400 11px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:rgba(211,245,255,.82);transition:opacity .65s"></div>
 <div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:calc(84 * var(--vw, 1vw))">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(calc(6 * var(--vw, 1vw)),var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`,s.ui.append(e);const[n,a,o,r]=e.children,[i,v]=a.children,l=document.createElement("button");l.setAttribute("aria-label","悬停观察"),l.style.cssText="position:absolute;right:max(calc(6 * var(--vw,1vw)),var(--safe-right));top:calc(8% - 14px);min-width:56px;height:44px;padding:0;border:0;background:none;color:#e3f9ff;letter-spacing:.15em;font:400 12px var(--sans);text-shadow:0 1px 4px #02263a;pointer-events:none;opacity:0;cursor:pointer;transition:opacity .35s",l.style.touchAction="none";let p=null,t=-1/0;const m=()=>{c(),l.blur()};l.onpointerdown=W=>{W.pointerType==="touch"&&W.isPrimary&&(p={id:W.pointerId,x:W.clientX,y:W.clientY})},l.onpointercancel=()=>{p=null},l.onpointerup=W=>{if(!p||W.pointerId!==p.id)return;const M=p;p=null,t=performance.now(),Math.hypot(W.clientX-M.x,W.clientY-M.y)<14&&m()},l.onclick=W=>{W.detail>0&&performance.now()-t<650||m()},e.append(l);let d=0,w=0,y=0,x=0,f=!1,k=-1,g=0;function b(){v.style.opacity=+f,v.style.transform=f?"none":"translateY(5px)",v.style.display=f?"block":"none"}i.onclick=()=>{f=!f,y=f?17:5,b()};function z(W,M){d=8,y=0,g=W,f=!1,b(),i.textContent="已深度思考（用时 "+Math.max(1,Math.round(M))+" 秒）",v.textContent=Ka[W],o.textContent=W===10909?"奋斗者号　2020.11.10":""}function S(W,M=5){r.textContent=W,w=M}return{think:z,tell:S,reset(){d=w=y=x=0,g=0},update(W,M,P,h=!1){const u=P&&M<10909;l.disabled=!u,l.style.pointerEvents=u?"auto":"none",l.style.opacity=u?h?1:.78:0;const A=h?"继续下潜":"悬停";l.textContent!==A&&(l.textContent=A,l.setAttribute("aria-label",h?A:"悬停观察")),d-=W,w-=W,y-=W,x+=W;const T=Math.round(M);T!==k&&(k=T,x=0,n.textContent="−"+String(T).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" m"),n.style.opacity=P?x>6&&T!==10909?.36:1:0;const C=P&&(d>0||y>0);a.style.opacity=+C,i.style.pointerEvents=C?"auto":"none",o.style.opacity=+(C&&g===10909),r.style.opacity=+(P&&w>0&&!(C&&f))}}}function Qa(s,c,e,n){const{canvas:a}=s,o=new Map;let r=null,i=!1,v=0,l=0,p=0;function t(x){!c()||x.button>0||x.clientX>innerWidth-s.reserved.r&&x.clientY>innerHeight-s.reserved.r||(o.set(x.pointerId,{x:x.clientX,start:x.clientX,y:x.clientY,prevY:x.clientY,time:x.timeStamp,moved:!1}),o.size===2&&(i=!0,r=null,l=0),a.hasPointerCapture(x.pointerId)===!1&&x.isTrusted&&a.setPointerCapture(x.pointerId))}function m(x){const f=o.get(x.pointerId);!f||i||(Math.hypot(x.clientX-f.start,x.clientY-f.y)>7&&(f.moved=!0),f.moved&&(v+=(x.clientX-f.x)*13/innerWidth,p+=(f.prevY-x.clientY)/innerHeight),f.x=x.clientX,f.prevY=x.clientY)}function d(){o.clear(),i=!1,l=0,r=null,v=p=0}function w(x){const f=o.get(x.pointerId);f&&(o.delete(x.pointerId),i?(o.size===1&&x.timeStamp-f.time<370&&n(),o.size||(i=!1)):!f.moved&&x.timeStamp-f.time<300&&(r&&x.timeStamp-r.timeStamp<330?(r=null,n()):r=x),l=0)}const y={pointerdown:t,pointermove:m,pointerup:w,pointercancel:d,lostpointercapture:x=>{o.has(x.pointerId)&&d()}};for(const[x,f]of Object.entries(y))a.addEventListener(x,f);return{cancel:d,dispose(){for(const[x,f]of Object.entries(y))a.removeEventListener(x,f)},read(x){r&&performance.now()-r.timeStamp>335&&(e(r.clientX,r.clientY),r=null),l=o.size===1&&!i&&![...o.values()][0].moved?l+x:0;const k=v,g=p;return v=p=0,{change:k,vertical:g,hold:Math.max(0,l-.21)}}}}const Ft=[[0,0,1],[3.75,3.65,.81],[4.96,4.49,.86],[5.85,5.38,.93],[6.4,5.75,.35],[7.5,6.04,.225],[8.8,6.34,.248],[9.4,6.63,.84],[10,7.31,1.18],[10.8,8.12,.86],[11.5,8.65,.71],[13.75,10.22,.79],[14.45,10.92,1]];function ho(s){for(let c=1;c<Ft.length;c++){const[e,n,a]=Ft[c];if(s>e)continue;const[o,r,i]=Ft[c-1],v=(s-o)/(e-o);return r+(n-r)*v*v*(3-2*v)+(e-o)*v*(1-v)*(i*(1-v)-a*v)}return s-3.53}function Qt(s){let c=0,e=19.53;for(let n=0;n<24;n++){const a=(c+e)*.5;ho(a)<s?c=a:e=a}return(c+e)*.5}const $e=[6,42,104,233,640,1350,3e3,5450,7930,9910,10909],es={sun:14,water:6,whale:23,twilight:270,sonar:980,jelly:1560,midnight:2600,tree:10909,seabed:10909,landing:10909};function nt(s){const c=qe(s)*10,e=Math.min(9,Math.floor(c));return Math.round(G.lerp($e[e],$e[e+1],c-e))}function ts(s){const c=$e.findIndex(e=>e>=s);return c<0?1:c===0?0:(c-1+(s-$e[c-1])/($e[c]-$e[c-1]))*.1}const De=(...s)=>new H(...s),is={id:"deepseek",supportsPreview:!0,async mount(s){var It;const{params:c}=s,e=new ao,n=new gt(49,1,.08,1280),a={};for(const V of["time","age","wet","day","progress","wake","lit","ping"])a[V]={value:0};for(const V of["beacon","eye","aim","echo"])a[V]={value:De()};a.lastEcho={value:new Xe(0,0,0,100)},s.progress(.08);const[o,r]=await Promise.all([Do(s,e,a),Ga({scene:e,asset:s.asset,tier:s.quality})]),[i,v]=await Promise.all([ra(s,e,o,a),Qo(s,e,o,a)]),l=await Vo(s,e,o,a);(It=r.setTerrain)==null||It.call(r,o),s.progress(.7);const p=da(s,e,a,r.whale),t=wa(s,e,o,a),m=Zo(e,a,s.quality==="low"),d=xo(s.audio,"sea"),w=$a(s.audio),y=Ja(s,we),x=s.settings().reducedMotion,f=De(),k=De(),g=De(),b=n.position,z=new gt,S=De();let W=0,M=s.mode==="preview",P=0,h=0,u=0,A=-1,T=!1,C=!1,q=c.has("time"),j=!0,F=0,N=0,L=0,_=0,R=!0,I=1,B=100,E={},D=0,O=!1,Y=0,Z=0,U=0,J=0,K=0,ee=0,ie=0,se=0;const ne=Qa(s,()=>!M&&!T&&u>=16,be,Se),de=new le(o.geo("Port"),new te({vertexColors:!0,uniforms:a,side:ye,vertexShader:`varying vec3 c,n;void main(){
     n=normal;c=color.rgb;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec3 c,n;uniform float day,wake,wet;
   void main(){
     float light=pow(max(0.,dot(normalize(n),normalize(vec3(-.37,.2,.84)))),7.);
     gl_FragColor=vec4(c*vec3(.23,.55,.76)*(.045+light*.52)*(.18+.72*day+.29*wake),smoothstep(0.,.27,wet));
   }`}));de.renderOrder=80,de.material.transparent=!0,de.material.depthFunc=jo,de.material.forceSinglePass=!0,n.add(de),e.add(n);function we(){M||T||u<16||h>=1||(O=!O,ne.cancel(),_=0,O?(Y=b.y,U=ee,J=K,y.tell("已悬停 · 拖动环顾四周",3)):(ee=Math.atan2(Math.sin(ee),Math.cos(ee)),ie=se=0,y.tell("",0)),s.haptic(6))}function Ae(V){V.code==="Space"&&!V.repeat&&V.target.tagName!=="BUTTON"&&u>=16&&!T&&!M&&h<1&&(V.preventDefault(),we())}window.addEventListener("keydown",Ae);function Se(){A>=0||(R=!R,s.haptic(7),w.note(R?523:392))}function Le(){const V=De().copy(o.heart).project(n);return{x:(1+V.x)*.5,y:(1-V.y)*.5}}function be(V,$){if(!(A>0)){if(A===0){const oe=Le();if(Math.hypot(V-oe.x*innerWidth,$-oe.y*innerHeight)>Math.max(38,innerHeight*.144)){y.tell("轻触树根间的光",3);return}A=.001,R=!1,s.haptic(21),w.note(164.81),B=100,y.tell("",0);return}a.lastEcho.value.copy(a.echo.value).setW(B),B=0,a.echo.value.copy(b),w.ping(),s.haptic(6)}}function ce(V){const $=Number(c.get("depth")??es[V]??(Number(V)||0));h=qe(Number(c.get("p")??ts($)));const oe=c.get("time");P=Number(oe??(V==="tree"?12:0)),u=M?0:V==="breach"||V==="surface"||!V&&!c.has("p")&&!c.has("depth")?Math.min(16,P):16,u===16&&P<16&&(P+=16),W=Qt(u),A=h>=1?V==="tree"?Number(oe??12):0:-1,O=!1,Z=0,L=N=F=_=D=0,K=ee=ie=se=0,R=c.get("lamp")!=="0",I=+R,B=V==="sonar"?1:100,a.lastEcho.value.w=100,C=!1,j=!0,y.reset(),ne.cancel()}function pe(){const V=X(8.9,15.99,u),$=X(8.65,14.5,u),oe=x?0:Math.sin(.88*(P-Z))*.098,Me=X(.8,1,h),ve=X(3,10,A),ge=Ne(h)+N*Re(h),je=4-350*h,tt=Math.max(he(h),o.bed(ge,je)+3.5);b.set(ge*V+1.1*Math.sin(u*.41)*(1-V),G.lerp(3.1,tt,$)+oe*(1-Me),19-15*V-350*h),O&&(b.y=Y);const Ze=qe(h+.055),Ie=X(.016,.094,h)*(1-X(.73,.855,h)),uo=Math.sin(15*h+.53)*.18+Math.sin(28*h)*.13,vo=(Ne(Ze)-Ne(h))*.62;if(g.set(ge+vo+Ie*19*uo,he(Ze)+.55,je-19.25),g.y+=2*(1-X(0,.05,h))-Ie*(4.4+1.9*Math.cos(18*h-2))*(1-X(.48,.72,h))+1.9*Ie*X(.48,.7,h),h<.09&&(g.x*=X(0,.09,h)),g.lerp(f.copy(o.origin).add(k.set(0,14.54+ve*1.95,0)),X(.7,.983,h)),u<16){const Ue=1-X(8,14,u),Te=X(2.51,5.68,u),He=X(6.15,8.64,u),ht=5.4-5.5*Te-7.6*He,ot=X(4.41,5.8,u)*(1-X(6.1,7.51,u)),Ce=X(7.24,8.16,u)*(1-X(8.24,10.14,u)),St=De(ht,.7+2.88*Te-2.82*He+.84*ot+1.98*Ce,-10).lerp(De(-9.5,-6,-23),1-Ue);g.lerp(St,1-X(12,16,u))}if(n.lookAt(g),n.rotation.reorder("YXZ"),n.rotation.y+=ee,n.rotation.x=G.clamp(n.rotation.x+K,-1.49,1.48),n.fov=(u<16?21+11.6*X(2.75,5.41,u)+19.4*X(8,16,u):52)+5*X(.018,.146,h)+6*Me+Math.max(0,1.5-n.aspect)*19,u<12&&b.y>-.6){const Ue=X(2.55,5.94,u),Te=X(6.16,8.56,u),He=X(4.36,5.78,u)*(1-X(6.43,7.65,u)),ht=X(6.69,7.53,u)*(1-X(8.38,10.23,u)),ot=X(6.16,7.63,u)*(1-X(8.33,10.5,u)),Ce=b.y>=.6?n:z,St=x?0:.115*Math.sin(2.11*P)+.06*Math.sin(3.42*P),go=G.lerp(1.89+St-.53*Ue+.24*Te,b.y,X(9.78,10.77,u)),mt=X(5.68,6.59,u)*(1-X(6.82,7.82,u)),Pt=X(4.09,4.93,u)*(1-X(5.05,5.77,u));Ce.position.set(1.56-6.92*Ue-4.54*Te-2.13*ot,Math.max(.53,go),-35-3.8*Te-3.65*ot+1.2*Math.sin(.49*P)-6.79*mt-6.81*Pt),S.set(6.2-7.82*Ue-5.6*Te-1.11*ot-2.83*X(2.78,4.52,u)*(1-X(4.58,5.95,u)),.08+4.87*He+3.54*ht-1.72*X(9.3,11.3,u),-10),S.x+=-.17*mt+2.37*Pt-.19*He;const Nt=X(5.34,5.97,u)*(1-X(6.02,6.59,u));S.x-=.53*Nt,S.y+=.41*Nt+1.13*mt+2.31*Pt-.14*He-1.12*X(6.75,7.22,u)*(1-X(7.31,7.92,u)),Ce.lookAt(S),Ce.aspect=n.aspect,Ce.fov=25.6+4.93*Ue-1.83*ht+1.65*Te+13*X(9.38,12.4,u)+Math.max(0,1.95-n.aspect)*19+Math.max(0,2.14-n.aspect)*7*mt,Ce.updateProjectionMatrix(),Ce.updateMatrixWorld()}const At=.33*Math.tan(n.fov*Math.PI/360);de.position.z=-.33,de.scale.set(n.aspect*At,At,At),n.updateProjectionMatrix(),n.updateMatrixWorld(),a.eye.value.copy(b),n.getWorldDirection(a.aim.value)}function Pe(V=!1){pe();const $=X(.6,-.6,b.y),oe=1-.837*X(.065,.405,h)-.156*X(.285,.475,h),Me=.14*X(.35,1.8,A)+.86*X(2.35,8.4,A);for(const[je,tt]of Object.entries({time:M?u:P,wet:$,day:oe,progress:h,lit:I*$*(1-.8*X(.81,.965,h)),ping:B,wake:Me,age:A<0?-5:A}))a[je].value=tt;de.visible=$>0;const ve=b.y,ge=$>0&&$<1;if(ge&&(b.y=fo(ve),n.updateMatrixWorld()),o.update(n),l.update(n,h,P),b.y<.92)i.update(n,h,P);else for(const je of i.meshes)je.visible=!1;v.update(n,h,P),t(P,h,A,n),r.update({t:P,intro:u,progress:h,camera:n,position:b,ping:B}),m(P),ge&&(b.y=ve,n.updateMatrixWorld()),E=p.draw(n,V,z),j=!1}function Ye(V){if(!M&&u<16&&(W+=V,V=ho(W)-u),P+=V,M){u=.37*(1-Math.cos(.93*P));return}const $=u;if(u=Math.min(16,u+V),$<1.05&&u>=1.05&&w.exhale(),$<4.46&&u>=4.46&&w.rise(),$<1.28&&u>=1.28&&w.whale(.59),$<7.25&&u>=7.25&&(w.impact(),s.haptic(18)),$<11.14&&u>=11.14&&w.dip(),$<16&&u>=16&&y.tell("左右拖动转向 · 长按加速 · 悬停可环顾",4),u<16)return;const{change:oe,hold:Me,vertical:ve}=ne.read(V),ge=nt(h);if(F+=V,B+=V,O)Z+=V,U-=oe*.3,J=G.clamp(J+ve*2.12,-1.64,2.08),se=U,ie=J;else if(h<1){L=G.clamp(L+oe*.19,-1,1);const je=Math.max(5.4,Re(h));N+=G.clamp((L-N)*(1-Math.exp(-V*1.55)),-V*4.2/je,V*4.2/je),se=G.clamp((N-L)*.39,-.3,.3),ie=G.clamp(ie+(ve||0)*.98,-.39,.49),ie*=Math.exp(-V*.73);const tt=(.78+.89*X(0,.9,Me))*(1-.32*X(.82,1,h));_+=(tt-_)*(1-Math.exp(-V*2.19)),h=Math.min(1,h+V*_/64),h===1&&(A=0,_=0,ne.cancel(),D=F,ie=se=0);const Ze=nt(h);for(const Ie of[200,1e3,4e3,10909])ge<Ie&&Ze>=Ie&&y.think(Ie,F);ge<71&&Ze>=71&&y.tell("轻触发出声呐 · 双击切换探灯",4),ge<330&&Ze>=330&&w.whale(.48)}else A>2&&(se=G.clamp(se-.13*oe,-.97,.97),ie=G.clamp(ie+(ve||0)*1.4,-.38,.63)),A===0&&F-D>.6&&(y.tell("轻触树根间的光",4),D=F+7),A>0&&(A+=V,A>=2&&A-V<2&&w.whale(.37),A>=9&&!C&&!q&&!c.has("time")&&(C=!0,w.note(880),s.complete({id:"marine-snow",name:"一粒海雪",desc:"从海面落了很多年，才到达这里"})));I+=(+R-I)*(1-Math.exp(-V*4.8)),K+=(ie-K)*(1-Math.exp(-V*(O?8:3.5))),ee+=(se-ee)*(1-Math.exp(-V*(O?8:3.5)))}function dt(V){if(T||q&&!j)return;q||Ye(V),Pe(),y.update(V,nt(h),!M&&u>=16&&A<=0,O);const $=X(.19,.68,h)*(1-X(1,7.4,A)),oe=.34*X(4,6.8,u)*(1-X(9,14,u));d.update(M?0:.92-oe+.13*X(.18,5,A),$,A>0),M||w.update(P,a.wet.value,_,Math.min(1,Math.abs(N-L)))}function We(V,$){n.aspect=V/$,p.resize(),j=!0}We(s.size.width,s.size.height),s.progress(.77);const mo=p.prepare(n);if(s.env.isAndroid&&!s.audio.unlocked)try{s.audio.context}catch{}await mo,s.progress(.91);for(const V of[7.49,11.08])P=u=V,Pe(!0);ce(c.get("act")||""),pe();const Lt=window.__debug;return window.__debug={...Lt,goto:ce,seek(V,$,oe,Me){q=!0,P=$,u=V,W=Qt(V),h=oe,A=Me,j=!0,Pe(),y.update(0,nt(h),u>=16&&A<=0)},frame(V){q=!0,P=V,j=!0,Pe()},resume(){q=!1},toggle:Se,tap:be,stats(){return{depth:u<16?Math.max(0,-b.y):nt(h),p:h,intro:u,opening:u,entry:X(9,16,u),pilot:1,eye:b.toArray(),aim:a.aim.value.toArray(),floor:o.bed(b.x,b.z),heart:Le(),lamp:I,elapsed:F,finish:A,complete:C,station:O,yaw:ee,pitch:K,move:N*Re(h),pulse:B<5?B:-1,quality:s.quality,...E}},step(V){for(let $=0;$<Math.ceil(V*30);$++)Ye(V/Math.ceil(V*30));Pe()},survey(){let V=1/0;for(let $=0;$<=1e3;$++){const oe=$/1e3,Me=4-350*oe;for(let ve=-6;ve<=6;ve++){const ge=Ne(oe)+Re(oe)*ve/6;V=Math.min(V,he(oe)-.1-o.bed(ge,Me))}}return{clearance:V,ledges:o.ledges.length,...o.checkRoute()}}},s.progress(1),{update:dt,resize:We,enter(){M=!1,ce("")},pause(){T=!0,ne.cancel(),w.pause(!0),d.pause(!0)},resume(){T=!1,w.pause(!1),d.pause(!1)},dispose(){a.holdfast.value.dispose(),window.removeEventListener("keydown",Ae),window.__debug=Lt,l.dispose(),i.dispose(),v.dispose(),ne.dispose(),d.dispose(),w.dispose(),r.dispose(),o.dispose(),p.dispose();const V=new Set;e.traverse($=>{$.geometry&&V.add($.geometry),$.material&&V.add($.material),$.isInstancedMesh&&V.add($)});for(const $ of V)$.dispose();s.ui.replaceChildren()}}}};export{is as default};
