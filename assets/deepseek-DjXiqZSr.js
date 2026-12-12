import{V as Ke,g as qe,G as Ze,P as ye,T as Je,f as Qe,k as We,j as Ce,Y as _e,I as $e,O as et,B as Pe,t as tt,c as ot,am as nt,u as st,af as at,ag as it,an as Re,h as Ve,ao as Fe,m as rt,R as ct,n as Oe,p as lt,aa as Le,ab as ft,a8 as pt,a9 as ut,ap as dt,E as mt,D as ht,aq as vt,i as pe,a0 as gt,ac as xt,a7 as yt}from"./three-Vwxo1729.js";import{m as bt}from"./BufferGeometryUtils-B4rOywmO.js";import{R as wt}from"./RoundedBoxGeometry-CDYNEXsQ.js";const s=(z=0,p=0,i=0)=>new Ke(z,p,i),X=Math.PI*2,{sin:g,cos:E}=Math,Ae=z=>Math.min(1,Math.max(z,0));function G(z,p,i){return i=Ae((i-z)/(p-z)),i*i*(3-2*i)}function de(z){return()=>(z=Math.imul(1664525,z)+1013904223>>>0)/4294967296}function ne(z,p=0,i=0,v=0){const m=new Ze;return z.add(m),m.position.set(p,i,v),m}function V(z,p,i){const v=new qe(p,i);return z.add(v),v}function $(z,p,i,v,m=v,d=v,y=16){return new We(1,y,Math.max(5,y*.65|0)).scale(v,m,d).translate(z,p,i)}function Y(z,p,i,v=i,m=12){const d=p.clone().sub(z);return new Ce(v,i,d.length(),m).applyQuaternion(new _e().setFromUnitVectors(s(0,1),d.normalize())).translate(...z.clone().lerp(p,.5).toArray())}function Z(z,p,i=12,v=6){return new Je(new Qe(z),i,p,v)}function H(z,p,i){const v=new ye(1,1,z,p),m=v.attributes.position;for(let d=0,y=0;d<=p;d++)for(let h=0;h<=z;h++,y++){const L=i(h/z,d/p);m.setXYZ(y,L.x,L.y,L.z)}return v.computeVertexNormals(),v}function J(z){return bt(z.map(p=>p.index?p.toNonIndexed():p))}function ce(z,p,i,v){const m=new $e(p,i,v.length),d=new et;for(let y=0;y<v.length;y++){const[h,L,S]=v[y];d.position.copy(h),typeof L=="number"?d.scale.setScalar(L):d.scale.copy(L),d.rotation.set(...S||[0,0,0]),d.updateMatrix(),m.setMatrixAt(y,d.matrix)}return z.add(m),m}function Te(z,p,i,v,m,d=!0){const y=de(741),h=new tt;h.setAttribute("position",new Pe(Float32Array.from({length:i*3},y),3));const L=p("varying vec4 col;void main(){vec3 p=position;"+v+"}",`
 varying vec4 col;
 void main(){
 vec2 xy=gl_PointCoord-.5;
 float r=length(xy);
 `+m+"}",{transparent:!0,depthWrite:!1,blending:d?ot:nt}),S=new st(h,L);return S.frustumCulled=!1,S.renderOrder=7,z.add(S),S}const Mt="gl_FragColor=col*vec4(1.,1.,1.,max(0.,exp(-r*r*16.)-.019));";function zt(z,{shader:p},i){const v=Te(z,p,{low:820,mid:2100,high:3300}[i],`
 float k=fract(p.x*759.);
 float size=fract(p.y*547.7);
 vec3 loc=vec3((p.x-.5)*27.+.38*sin(t*.38+p.y*51.),mod(p.y*16.-t*(.08+k*.13)+drift,16.)-8.,p.z*21.-9.);
 // A denser, drifting volume in front of the vehicle stays in the water as the lamp pans.
 if(k>.59){
   loc=vec3(3.-p.x*14.,(fract(p.y-t*.018+drift*.069)-.5)*7.4,(p.z-.55)*10.-1.76);
   loc+=vec3(.17*cos(t*.36+p.y*33.),.25*sin(p.x*87.+.56*t),.21*cos(p.y*21.+t*.29));
 }
 vec4 view=viewMatrix*vec4(loc,1.);
 float d=max(.1,-view.z);
 float b=beam(loc);
 float shade=wet*smoothstep(.5,2.8,d)*(1.-smoothstep(16.,28.,d));
 float blur=1.-smoothstep(1.3,8.,d);
 float light=(.055+.23*sun().b+b*2.67+ending*.105)*(.18+.81*size*size)*(.81+.19*sin(k*67.+t));
 col=vec4(.75,.89,.97,light*shade*(1.-.53*blur));
 gl_Position=projectionMatrix*view;
 gl_PointSize=scalePx*clamp((11.+size*size*52.)/d+blur*11.,1.,25.);
 `,`float s=dot(xy,xy*vec2(1.05,1.31));
 gl_FragColor=vec4(col.rgb,col.a*max(0.,exp(-s*21.)-.008));`),m=Te(z,p,360,`
 float age=mod(t+33.12,32.)-p.z*1.8;
 vec3 q=vec3((p.x-.5)*1.92+.45,1.75+p.y*1.64,(p.z-.5)*1.5)*age;
 q.y-=.59*age*age;
 col=vec4(.54,.74,.9,smoothstep(0.,.42,age)*(1.-smoothstep(.66,2.75,age))*.012);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(3.+p.x*11.+max(0.,age)*16.)*scalePx;
 `,Mt);return{smoke:Te(z,p,155,`
 float age=fract(t*.18+p.y);
 vec3 q=vec3((p.x-.5)*(.19+age*2.1)+age*age*1.86,age*5.,(p.z-.5)*age*1.7);
 q.x+=.13*sin(q.y*3.-t*1.2)*age;
 col=vec4(.006,.012,.022,(1.-age)*.82);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(.25+age*1.75)*viewport.y/gl_Position.w;
 `,`float f=fb(xy*6.+vec2(t*.44,t*.51));
 gl_FragColor=vec4(col.rgb+vec3(.21,.32,.39)*smoothstep(.36,.7,f)*smoothstep(.05,.41,r),col.a*smoothstep(.5,.12,r+.27*(f-.5)));`,!1),update(y,h){v.visible=h>.35,m.visible=h<.35,m.visible&&m.position.copy(y.localToWorld(s(-3.68,1.28,0)))}}}function Tt(z,{shader:p},i){const v=Te(z,p,i,`
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 col=vec4(tint.rgb,abs(tint.a));
 gl_PointSize=scalePx*size*13./max(2.,gl_Position.w);
 `,"gl_FragColor=col*vec4(1.,1.,1.,max(0.,.64*exp(-r*10.)+.94*exp(-r*r*1300.)-.005));");v.material.vertexShader=`attribute vec4 tint;attribute float size;
`+v.material.vertexShader;const m=v.geometry,d=m.attributes;m.setAttribute("tint",new Pe(new Float32Array(i*4),4)),m.setAttribute("size",new Pe(new Float32Array(i),1));let y=0;return{o:v,add(h,L,S,C){d.position.setXYZ(y,h.x,h.y,h.z),d.tint.setXYZW(y,L[0],L[1],L[2],S),d.size.setX(y++,C)},commit(){m.setDrawRange(0,y),y=0;for(const h of Object.values(d))h.needsUpdate=!0}}}function ze(z=2){const p=new it(1,z),i=p.attributes.position;for(let v=0;v<i.count;v++){const m=i.getX(v),d=i.getY(v),y=i.getZ(v),h=.91+.12*g(m*6+d*3)*E(y*5)+.085*g(m*16+y*8)*E(d*14);i.setXYZ(v,m*h,d*h,y*h)}return p.computeVertexNormals(),p}function At(z,p,i,v,m){const{material:d,u:y}=p,h=de(720),L=ne(z),S=ne(z),C=ne(z),k=d(4081746,"ROCK",.13),M=d(9140322,"ROCK",.18),T=d(13156514,"ROCK",.11),q=[];for(let e=0;e<3;e++)for(let o=0;o<32;o++){const c=o%2?1:-1;q.push([s(c*(8.8+h()*4),e*19-27+(o>>1)*1.19,-6.1-h()*5.3),s(2+h()*3,2+h()*3,2+h()*2),[.1,h()*6,h()*.64]])}ce(L,ze(),k,q);for(const e of[-1,1])V(L,H(64,96,(o,c)=>{const w=-3.54-o*13,j=c*55-27,W=1.02*E(j*.81+w*.65)+.39*E(3*j+w)+.21*g(6*w-j*2);return s(e*(10.1-2.13*o+W+2.1*Math.exp(-o*17)),j,w)}),k);const A=H(100,58,(e,o)=>{const c=(e-.5)*32,w=(o-.5)*21;return s(c,-3.75+(.082*g(c*3+w)+.095*E(w*5+c)+.115*h()+.41*E(c*.76+w)*G(3,7,Math.abs(c)))*G(0,1,Math.max(Math.abs(c-3.03)-2.87,Math.abs(w-2.25)-1.46)),w)}),O=[];for(let e=0;e<230;e++){const o=.035+h()**3*1.15,c=(h()-.5)*25,w=(h()-.77)*14;O.push([s(c,-3.73,c>.18-o*2&&c<6.73+o*2?Math.min(w,-.4-o*1.6):w),s(o*1.8,o,o),[0,h()*6,h()*.35]])}V(S,A,k),ce(S,ze(),k,O);const R=V(S,new ye(5.5,2.72).rotateX(-Math.PI/2),p.shader("varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 st;void main(){
    vec2 d=abs(st-.5);
    float ao=exp(-d.x*d.x*13.-d.y*d.y*24.);
    ao+=.62*exp(-abs(d.y-.138)*46.)*(1.-smoothstep(.24,.32,d.x));
    gl_FragColor=vec4(.001,.003,.005,ao*smoothstep(10790.,10909.,depthM)*.84);
  }`,{transparent:!0,depthWrite:!1}));R.position.set(3.3,-3.739,2.1),R.rotation.y=.21;const N=ne(S,-1.68,-3.65,-1.46),l=[],x=[],P=[],b=[],f=[],t=[];function n(e,o,c,w,j){const W=2+h()*6;function I(B,_){const D=X*B,K=.41+.59*(1-_)**2+.07*E(15*_+W),ae=w*K*(1+.13*g(7*D+3*_)+.052*E(26*D+_*8)+.072*g(D*15+47*_));return s(e+j*_+ae*E(D)+.068*g(W*_),c*_+.046*g(D*7),o+ae*g(D))}t.push(H(38,42,I));for(let B=0;B<c*32;B++){const _=h(),D=h(),K=w*(.054+.17*h()**2);l.push([I(_,D),s(K*1.46,K*(.55+h()),K),[h(),h()*6,0]])}for(let B=0;B<c*3;B++)f.push(I(.09+.33*h(),.07+.9*h()))}n(0,0,6.74,.91,.08);for(let e=0;e<17;e++){const o=e*2.4,c=.61+.081*e,w=(6.32-c*2.2)*(.79+h()*.29);n(E(o)*c,g(o)*c*.56,w,.39+h()*.47,E(o)*.33)}V(N,J(t),M),ce(N,ze(1),M,l),v.position.set(.08,6.75,0),N.add(v);for(let e=0;e<45;e++){const o=e*2.4,c=.55+h()*2.4;f.push(s(E(o)*c,-.09,g(o)*c*.76))}for(const e of f){const o=m?3:5;for(let c=0;c<o;c++){const w=X*h(),j=(.19+h()*.58)*(1-e.y*.077),W=.012+h()*.026,I=e.clone().add(s(.3*E(w)*j+.11*g(e.y*9),j,.24*g(w)*j)),B=I.clone().lerp(e,.62).add(s(.05*g(w),0,0));x.push(Z([e,B,I],W,6,5));for(let _=-1;_<=1;_++){const D=I.clone().add(s(_*.037,.055+h()*.119,.019*_));P.push(Y(I,D,W*.78,.004,5))}c===0&&b.push(I.clone().add(s(0,.083,.05)))}}V(N,J(x),d(14735291,"WORM",.25)),V(N,J(P),d(13054498,"WORM",.22)),b.sort((e,o)=>e.y-o.y);const r=b.map(e=>e.clone().add(N.position)),a=[],u=[];for(let e=0;e<31;e++){const o=-4.05+e*.31,c=.19*g(e*.16)+.57,w=.19-.0035*e;if(a.push(Y(s(o,c,0),s(o+.28,c,0),w,w*.95),Y(s(o+.13,c,0),s(o+.22,c+.42-e*.01,0),w*.62,w*.14)),e>1&&e<16){const j=.58+.46*g(e*.21);for(const W of[-1,1])a.push(Z([s(o,c,.07*W),s(o+.084,c+.62*j,.69*W*j),s(o+.21,c+.17,1.23*W*j),s(o+.45,.01,1.34*W*j)],.059,14))}u.push([s(o,c+.19,.11),.043+h()*.047])}for(const e of[-1,1])a.push(Z([s(-4,.64,0),s(-4.44,.54,.86*e),s(-6.17,.26,.72*e),s(-7.33,.04,.11*e)],.138)),a.push(Y(s(-4.15,.61,.35*e),s(-7.29,.16,.03*e),.37,.071));return V(C,J(a),T),ce(C,ze(),k,O.slice(0,114).map(([e,o,c])=>[s(e.x,0,Math.min(.77,e.z)),o.multiplyScalar(.49),c])),V(C,A.clone().scale(1,1,.19).translate(0,3.75,-.64),k),ce(C,new at(.76,1.75,7),d(13074774,"",.31,.29),u),{targets:r,update(e,o,c,w){if(L.visible=e>850&&e<10899,L.position.y=c%19-9.5,C.position.set(.22,-1.73+(e-5250)/102,-3.45),C.rotation.y=-.074,C.visible=Math.abs(e-5250)<810,C.visible)for(const[W]of u)i.add(C.localToWorld(W.clone()),[.18,.85,.88],.42,16);S.position.y=Math.max(-30,(e-10909)/72),S.visible=e>9900;const j=G(.7,7.7,o);y.ending.value=j,y.vent.value.set(-1.64,.64,.65),o>0&&r.forEach((W,I)=>{const B=G(0,.16,j-I/r.length*.84),_=I%17===0?[1,.36,.54]:I%3?[.18,.94,.91]:[.28,.56,1];i.add(W,_,B*(1.52+.22*g(I*3+w)),22+13*g(I*7)**2),I%3===0&&i.add(W,_,.48*B,82)})}}}const ue=[.16,.67,1],je=[.18,1,.87],kt=[.96,.31,.72];function Nt(z,p,i,v){const m=ne(z),d=de(251+v),y=[ue,je,ue,je,ue,kt,ue][i],h=i===0||i===1?"JELLY":i===2?"COLONY":"",L=p(i===1?4422041:7783923,h+" GEL"+(i===1?" CTENO":""),.5,0,.85),S=p([6587567,4286082,5471641,8622234,3418411,8465468,11555134][i],i>=3&&i<=5?"ANIMAL":h,.28),C=p(new Ve(...y).convertSRGBToLinear(),h+(i===2?" PHOTOPHORE":""),.26,0,.87),k=p(i===2?8632275:10739178,i===1?"COMB JELLY":h+" FILAMENT",.18,0,i===1?.92:.54);C.side=Fe,C.depthWrite=!1;const M=p(i===5?10432834:10538209,h+" ORGAN",.31,0,.64),T=[],q=[],A=[],O=[],R=[],N=[],l=[],x=[];function P(f,t,n,r){A.push([s(f,t,n),r])}function b(f,t,n,r,a){N.push($(f,t,n,r,r*.96,r*.71,20)),l.push($(f-.014,t,n+a*r*.4,r*.8,r*.81,r*.43,20)),T.push($(f-.023,t+r*.32,n+a*r*.807,r*.115,r*.115,r*.07,8))}if(i===0){let f=function(n,r){const a=n*X,u=r*1.73,e=.81*g(u)*(1+.013*E(a*24)*r);return s(e*E(a),.58*E(u)+.023*E(a*24)*r*r,e*g(a))};const t=V(m,H(144,38,f),L);t.renderOrder=3;for(let n=0;n<48;n++){const r=f(n/48,1),a=.32+d()**2*1.19,u=Array.from({length:27},(e,o)=>{const c=o/26;return r.clone().add(s(c*(.072*g(c*8+n)+.27),-c*a,.064*c*E(n+c*9)))});if(q.push(Z(u,.0032+d()*.0037,32,4)),A.push([r,.011+d()*.008]),n%6===0&&O.push(r),n%3===0){const e=Array.from({length:16},(o,c)=>f(n/48+.019*g(c*.26),.09+c*.057).multiplyScalar(.92));T.push(Z(e,.0065,21,4))}}for(let n=0;n<4;n++){const r=X*n/4;T.push(Z(Array.from({length:22},(a,u)=>{const e=-2.49+4.98*u/21;return s(.196+.135*E(e),.29+.045*E(e),.116*g(e)).applyAxisAngle(s(0,1,0),r)}),.043,28,8)),T.push(H(10,61,(a,u)=>{const e=r+(a-.5)*1.26+u*2.2,o=.052+.114*g(Math.PI*u)+.035*g(52*u+4*a)*a;return s(o*E(e)+.22*u*u,.32-u*(1.29+.11*g(r))+.036*g(u*55+3*a)*a,o*g(e))}))}T.push($(0,.31,0,.143,.133,.147,18))}else if(i===1){const f=(t,n,r=.494)=>s(r*g(n)*E(t),.77*E(n),r*g(n)*g(t));V(m,H(64,32,(t,n)=>f(t*X,n*Math.PI,.489)),L);for(let t=0;t<8;t++){const n=t*X/8;for(let r=0;r<57;r++){const a=.21+r*.047;q.push(H(4,1,(u,e)=>f(n+(u-.5)*.112,a+e*.042+.003*E(u*Math.PI*2))))}}}else if(i===2){const f=n=>s(n-3,.47*g(n*1.37)-.23*(n-3)+.23,.21*E(n*1.6)),t=[];T.push(Z(Array.from({length:62},(n,r)=>f(r*.1)),.024,96,6));for(let n=0;n<32;n++){const r=n*.186,a=f(r),u=n<9,e=n%2?1:-1,o=u?2:3+Math.floor(d()*3);for(let w=0;w<o;w++){const j=w*2.4+n,W=u?.189+d()*.092:.099+d()*.225,I=u?.088:.036+d()*.046;t.push(H(12,9,(B,_)=>{const D=B*X,K=I*Math.pow(g(_*2.66),.62)*(1+.09*E(D*4));return a.clone().add(s(K*E(D)+_*(u?.115:.117*E(j)),_*W*(u?e:-1),K*g(D)+_*(u?(w-.5)*.24:.15*g(j))))})),u&&T.push(Z([a,a.clone().add(s(.052,W*.5*e,(w-.5)*.08)),a.clone().add(s(.115,W*e,(w-.5)*.24))],.012,8,4)),u||T.push(Z([a,a.clone().add(s(.052*E(j),-W*.39,.04*g(j))),a.clone().add(s(.121*E(j),-W*.95,.16*g(j)))],.013,7,4))}const c=a.clone().add(s(0,u?.084*e:-.117,.052));if(A.push([c,.021+d()*.021]),n%3===0&&O.push(c),!u)for(let w=0;w<3;w++){const j=.26+1.26*d()**1.61,W=Array.from({length:23},(I,B)=>{const _=B/22;return a.clone().add(s(.35*_*_+_*(.15*g(_*5+n)+w*.059),-j*_,.16*_*g(_*4+w+n)))});if(q.push(Z(W,.003+d()*.003,26,4)),!w)for(let I=6;I<20;I+=3){const B=W[I].clone().add(s(.055,-.076,.021));q.push(Y(W[I],B,.006,.001,4))}}}V(m,J(t),L)}else if(i===3||i===4){let n=function(a,u){const e=Math.min(5,Math.floor(a*6)),o=a*6-e,[c,w,j]=t[e].map((I,B)=>{const _=t[Math.max(0,e-1)][B],D=t[e+1][B],K=t[Math.min(6,e+2)][B];return I+.5*o*(D-_+o*(2*_-5*I+4*D-K+o*(3*(I-D)+K-_)))}),W=f?1-G(0,.29,a):0;return s(c+W*(.096*E(u)+.161*g(u)**2),w*E(u)+(f?-.057+.084*a:0),j*g(u))};const f=i===4,t=f?[[-.441,.24,.295],[-.345,.369,.33],[-.172,.438,.384],[.076,.42,.36],[.321,.294,.25],[.46,.129,.112],[.59,.058,.047]]:[[-.65,.043,.018],[-.51,.17,.115],[-.35,.2,.151],[-.14,.195,.147],[.16,.174,.115],[.45,.101,.071],[.68,.039,.036]];R.push(H(54,64,(a,u)=>n(a,u*X)));const r=(a,u,e,o)=>H(22,8,(c,w)=>a.clone().lerp(u,c).lerp(e,w*Math.sin(Math.PI*c)**.68).add(s(0,.009*g(c*47)*w,o*w*g(c*3.14))));for(const a of[-1,1]){b(f?-.278:-.437,f?.166:.06,(f?.295:.107)*a,f?.04:.086,a),x.push(H(24,9,(e,o)=>{const c=f?.567+.313*o:.633+.34*o;return s(c-(f?.137:.119)*o*o*(1-e)**2,a*e*((f?.066:.037)+o**1.5*(f?.092:.188)),.01*g(44*e)*o)}));const u=a*(f?.36:.136);if(x.push(r(s(-.12,.038,u),s(.24,-.073,u*.73),s(.39,-.195,u*1.34),.053*a)),!f)for(let e=0;e<13;e++){const o=n(.124+e*.065,a*(2.22+.14*g(e*.9)));o.z+=a*.008,A.push([o,.015]),e%3===0&&a>0&&O.push(o)}}if(x.push(r(s(f?.265:-.035,f?.25:.185,0),s(.54,.054,0),s(.49,f?.292:.37,0),.018)),f){const a=[s(-.24,.31,0),s(-.33,.521,0),s(-.571,.648,0),s(-.717,.527,0)];R.push(Z(a,.009,28)),P(...a[3].toArray(),.033),O.push(a[3]);const u=e=>n(0,e);V(m,H(72,14,(e,o)=>u(e*X).lerp(s(-.121,-.033,0),o)),p(2297362,"ANIMAL",.16)),R.push(Z(Array.from({length:65},(e,o)=>u(o*X/64)),.026,94,6));for(let e=0;e<37;e++){const o=e/37*X,c=u(o),w=c.clone().add(s(-.022,-E(o)*(.056+.069*d()),-g(o)*.066));T.push(Y(c,w,.009,4e-4,5))}}}else if(i===5){R.push($(0,.31,0,.384,.61,.39,32));for(const t of[-1,1])q.push(Z([s(.25*t,.02,.16),s(.39*t,-.43,.31),s(.85*t,-1.23,.42),s(1.08*t,-1.86,.15)],.0032,26,4)),b(.247*t,.113,.234,.117,1),x.push(H(27,12,(n,r)=>{const a=g(n*Math.PI);return s(t*(.26+.452*r*a),.35+.364*n+.12*r*a,.08*g(n*4)+.104*r*a)}));const f=(t,n)=>{const r=t*X,a=.31+n*(.134+.448*n)+.048*n*E(r*8);return s(E(r)*a,.072-n*(.87+.16*E(8*r)),g(r)*a)};x.push(H(128,28,f));for(let t=0;t<8;t++){const n=Array.from({length:16},(a,u)=>f(t/8,u/15)),r=n[15].clone().add(s(.08*E(t*.79),-.23,.08*g(t*.79)));n.push(r),R.push(Z(n,.024,23));for(let a=6;a<16;a++)T.push(Y(n[a],n[a].clone().multiply(s(.88,1,.88)),.009,.002,5));O.push(r),A.push([r,.029])}}else{for(let f=0;f<9;f++){const t=f*.136-.52,n=.16-.025*(f-2)**2;R.push($(t,n,0,.169,.137-f*.009,.1)),q.push(Z([s(t,n,0),s(t-.16,n-.25,.07),s(t-.37,n-.37,0)],.013))}for(const f of[-1,1])q.push(Z([s(-.51,0,0),s(-1,.1,.21*f),s(-1.46,-.32,.47*f)],.008));O.push(s(-.62,0,0)),P(-.62,0,.07,.064)}return N.length&&(V(m,J(N),p(7373950,"",.66)),V(m,J(l),p(395538,"",.78))),x.length&&V(m,J(x),p(i===5?8464442:7439251,"WEBBING",.34,i===5?.067:.026,.68)),A.length&&ce(m,new We(1,12,8),C,A),q.length&&V(m,J(q),k),T.length&&V(m,J(T),M),R.length&&V(m,J(R),S),{root:m,tint:y,type:i,points:O,light(f){L.uniforms.emit.value=f*(i===2?.69:.56),M.uniforms.emit.value=f*(i===0?.54:.42),C.uniforms.emit.value=f*(i===2?.94:i===0?1.34:1.36)+(i===4?.47:0),k.uniforms.emit.value=f*(i===2?.67:.41),S.uniforms.emit.value=f*(i===5?.32:.115)}}}function Pt(z,p,i,v){const m=[0,1,2,3,4,5,6,3,0,3,3,3].map((l,x)=>Nt(z,p.material,l,x)),d=[1280,107,1590,1070,2140,3130,3790,1380,870,1240,1270,1330],y=[-2.45,-4.27,-4.72,-3.2,-1.69,-.4,-1.8,3.1,4.2,.14,.86,-.51],h=[.65,0,.1,-.92,.15,.41,-.49,.22,.8,.27,.34,-.02],L=[],S=de(523),C=V(z,new Re(.974,1,100),p.material(3845887,"",0,1,.74));C.visible=!1;const k=Array.from({length:98},()=>s(S()-.5,S()-.5,S()-.5).normalize().multiplyScalar(S()**.56*.57));let M=10,T=10,q=s();function A(l){l&&(l.type===0&&(M=0,C.position.copy(l.root.position),v.note(730)),(l.type===5||l.type===6)&&(T=0,q.copy(l.root.position),v.note(460)))}function O(l){L.length=0;for(let x=0;x<l;x++)L.push({pos:s(4.23+x*.31,-.35+.14*x+.5*g(x*.72),2),tint:x%3?ue:je});for(const x of m)x.cycle=null,x.root.visible=!1;M=T=10}function R(l,x,P,b,f,t,n,r){const a=n.position,u=G(30,150,P)*(1-G(10100,10700,P));if(m.forEach((e,o)=>{const c=o===1;let w=c?0:Math.max(0,Math.round((P-d[o])/1360));const j=d[o]+w*1360,W=(P-j)/(c?24:102),I=e.root;if(I.visible=Math.abs(W)<7&&u>0,!I.visible)return;e.cycle!==w&&Object.assign(e,{cycle:w,scare:0,attract:0,taken:!1,flashed:!1});const B=(w%2?-1:1)*y[o]+.39*g(x*.64+o),_=W+h[o]+.17*g(x*1.45+o),D=Math.hypot(B-a.x,_-a.y),K=(b>.68||f>5.3)&&D<3.6;K&&(e.scare=1.9),e.scare=Math.max(0,e.scare-l);const ae=!c&&D<3.85&&t<.24&&!e.scare&&!e.taken&&b<.57&&f<3.65;e.attract=Ae(e.attract+l*(ae?.64:-.79));let me=G(0,1,e.attract);const he=(1-G(4.7,6.9,Math.abs(W)))*u*(.84+.16*g(x*1.94+o))*(1-.935*t)*(1-G(0,.45,e.scare)),ve=c?0:t+G(0,1.9,e.scare);if(I.position.set(B+Math.tanh((B-a.x)*1.5)*ve*.83,_,-.68-o%4*.6-ve*2),I.position.lerp(a,me*.69),c&&(I.position.z=-.24),I.position.z=Math.min(.11,I.position.z),I.rotation.set(.19*g(x*.52+o)+.21,.31*g(x*.53+o),.16*E(x*.63+o)),I.scale.setScalar((o>8?.41:e.type===3?.58:1)*(1-.76*me)),e.light(c?0:he),e.type===4&&(I.rotation.y+=.35),e.type===5&&(I.rotation.z+=.79+.09*g(x*1.6)),e.taken){I.visible=!1;return}for(const ke of e.points){let Q=ke.clone(),ge=.52;if(e.type===2){const ie=x*.87+Q.x*1.67;ge=.06+.85*(.5+.5*E(Q.x*4.4-x*3.3+1.3*g(Q.x*13)))**4,Q.y+=.087*g(ie),Q.z+=.152*E(ie*.79)+.066*g(x+Q.y*3+Q.x),Q.x+=.117*g(x*1.14+Q.y*2+Q.x*.75)}else if(e.type===0){const ie=g(x*2.8+1.7*Q.y);Q.x*=1+.075*ie,Q.z*=1+.075*ie,Q.y+=.065*ie}i.add(I.localToWorld(Q),e.tint,ge*he,e.type===4?52:21)}e.attract>=1&&(e.taken=!0,L.push({pos:I.position.clone(),tint:e.tint}),A(e),v.note(660+55*(o%5))),!e.flashed&&(K||Math.abs(W)<.48&&t<.16)&&((e.type===5||e.type===6)&&(A(e),l||(T=.94)),e.flashed=!0)}),C.visible=M<1.7,C.visible&&(C.scale.setScalar(.29+M*1.97),C.material.uniforms.opacity.value=.8*(1-M/1.7)**2),T<3.4)for(const e of k){const o=e.clone().multiplyScalar(.12+T*1.61).add(q);o.y+=T*.41,i.add(o,ue,(1-T/3.4)*.57,21+T*23)}M+=l,T+=l}function N(l,x,P,b,f){let t=P;L.forEach((n,r)=>{const{tint:a,pos:u}=n,e=Ae((b-1-r*Math.min(.37,5/L.length))/2.7),o=f[Math.floor((r+.42)*f.length/L.length)],c=s(t.x+(r?.31:.84),t.y+(r?.09:.31),2+.26*E(x+r));r>8&&(c.x-=.23),r>14&&(c.y-=.09),c.y+=.1*g(x*1.6-r*.68),e>0&&(c.lerp(o,G(0,1,e)),c.y+=g(e*Math.PI)*(1.3+.65*g(r))),!l&&e===1?u.copy(o):u.lerp(c,1-Math.exp(-l*(e?6:8))),t=u,i.add(u,a,1.57,34),i.add(u,a,.46,83)})}return{reset:O,encounter:R,trail:N,animals:m,trigger:A,glints:L}}const Lt={200:`刚才还看得见红色。
我回头找了两次。
原来会先消失的，也有颜色。`,1e3:`把灯关掉以后，等了一会儿。
有东西慢慢亮起来。
它大概也在等我安静。`,4e3:`今年有几次，朋友问我好不好。
我写了很长一段，又删了。
现在想想，发个「不太好」就够了。`,10909:`到底了。
想了一路，也没想出明年会怎样。
倒是有点想给那个人回个电话。`};function jt(z){const p=document.createElement("div");p.className="hide-in-immersive",p.style.cssText="position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000",p.innerHTML=`<div style="position:absolute;left:max(6vw,var(--safe-left));top:10%;font:400 12px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:#4D6BFE;transition:opacity .65s"></div>
 <div style="position:absolute;left:max(6vw,var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:84vw">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(6vw,var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`,z.ui.append(p);const[i,v,m,d]=p.children,[y,h]=v.children;let L=0,S=0,C=0,k=0,M=!1,T=-1,q=0;function A(){h.style.opacity=+M,h.style.transform=M?"none":"translateY(5px)",h.style.display=M?"block":"none"}y.onclick=()=>{M=!M,C=M?17:5,A()};function O(N,l){L=8,C=0,q=N,M=!1,A(),y.textContent="已深度思考（用时 "+Math.max(1,Math.round(l))+" 秒）",h.textContent=Lt[N],m.textContent=N===10909?"奋斗者号　2020.11.10":""}function R(N,l=5){d.textContent=N,S=l}return{think:O,tell:R,reset(){L=S=C=k=0,q=0},update(N,l,x){L-=N,S-=N,C-=N,k+=N;const P=Math.round(l);P!==T&&(T=P,k=0,i.textContent="−"+String(P).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" m"),i.style.opacity=x?k>6&&P!==10909?.36:1:0;const b=x&&(L>0||C>0);v.style.opacity=+b,y.style.pointerEvents=b?"auto":"none",m.style.opacity=+(b&&q===10909),d.style.opacity=+(x&&S>0&&!(b&&M))}}}function Ct(z,p,i,v){const{canvas:m}=z,d=new Map;let y=null,h=!1,L=0,S=0;function C(A){!p()||A.button>0||A.clientX>innerWidth-z.reserved.r&&A.clientY>innerHeight-z.reserved.r||(d.set(A.pointerId,{x:A.clientX,start:A.clientX,y:A.clientY,time:A.timeStamp,moved:!1}),d.size===2&&(h=!0,y=null,S=0),m.hasPointerCapture(A.pointerId)===!1&&A.isTrusted&&m.setPointerCapture(A.pointerId))}function k(A){const O=d.get(A.pointerId);!O||h||(Math.hypot(A.clientX-O.start,A.clientY-O.y)>7&&(O.moved=!0),O.moved&&(L+=(A.clientX-O.x)*13/innerWidth),O.x=A.clientX)}function M(){d.clear(),h=!1,S=0,y=null,L=0}function T(A){const O=d.get(A.pointerId);O&&(d.delete(A.pointerId),h?(d.size===1&&A.timeStamp-O.time<370&&v(),d.size||(h=!1)):!O.moved&&A.timeStamp-O.time<300&&(y&&A.timeStamp-y.timeStamp<330?(y=null,v()):y=A),S=0)}const q={pointerdown:C,pointermove:k,pointerup:T,pointercancel:M,lostpointercapture:A=>{d.has(A.pointerId)&&M()}};for(const[A,O]of Object.entries(q))m.addEventListener(A,O);return{cancel:M,dispose(){for(const[A,O]of Object.entries(q))m.removeEventListener(A,O)},read(A){y&&performance.now()-y.timeStamp>335&&(i(y.clientX,y.clientY),y=null),S=d.size===1&&!h&&![...d.values()][0].moved?S+A:0;const R=L;return L=0,{change:R,hold:Math.max(0,S-.21)}}}}function It(z){let p,i,v,m,d,y,h,L,S,C;const k=[],M=new Set;function T(l,x=1){const P=p.createGain();return P.gain.value=x,P.connect(l),k.push(P),P}function q(l){return M.add(l),l.onended=()=>{M.delete(l),l.disconnect()},l}function A(){if(p||!z.unlocked)return;p=z.context,C=T(z.bus("ambience")),S=T(z.bus("music")),L=T(z.bus("sfx")),y=p.createDelay(3),y.delayTime.value=1.32,k.push(y),h=T(y,.49),y.connect(S);const l=p.createBiquadFilter();l.frequency.value=640,k.push(l),y.connect(l),l.connect(T(y,.56));const x=p.createBuffer(1,p.sampleRate*7,p.sampleRate),P=x.getChannelData(0);let b=0;for(let t=0;t<P.length;t++)b=.67*b+.33*(Math.random()-.5),P[t]=b;const f=q(p.createBufferSource());f.buffer=x,f.loop=!0,v=p.createBiquadFilter(),v.frequency.value=1540,k.push(v),i=T(C,0),f.connect(v).connect(i),f.start(),m=T(C,0),d=q(p.createOscillator()),d.type="triangle",d.connect(m),d.start()}function O(l,x,P,b,f=0,t=.016,n=!1){if(!p)return;const r=q(p.createOscillator()),a=p.createGain(),u=p.currentTime+f;r.frequency.setValueAtTime(l,u),r.frequency.exponentialRampToValueAtTime(x,u+P*.82),a.gain.setValueAtTime(1e-5,u),a.gain.linearRampToValueAtTime(b,u+t),a.gain.exponentialRampToValueAtTime(1e-5,u+P),r.connect(a),a.connect(n?S:L),a.connect(h),r.start(u),r.stop(u+P+.03)}function R(l=1){for(const[x,P,b,f]of[[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]])for(const[t,n]of[[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]])O(P*t,b*t,f,n*l,x,.68+t*.09,!0)}function N(l,x,P){if(A(),!p)return;const b=p.currentTime;v.frequency.setTargetAtTime(2120-1940*x,b,.14),i.gain.setTargetAtTime((.28-.12*x)*(.78+.2*Math.sin(l*1.22)+.13*Math.cos(l*.61)),b,.23),m.gain.setTargetAtTime((.004+.026*P)*x,b,.15),d.frequency.setTargetAtTime(48+P*34+1.2*Math.sin(l*11),b,.13)}return{update:N,whale:R,note(l){O(l,l*1.001,1.2,.024),O(l*2.01,l*2,1.5,.006)},ping(){O(1060,822,2.33,.072),O(533,412,1.84,.03)},dip(){O(147,36,2.2,.18,0,.09)},pause(l){if(p)for(const x of[C,L,S])x.gain.setTargetAtTime(+!l,p.currentTime,.05)},dispose(){for(const l of M)l.stop(),l.disconnect();for(const l of k)l.disconnect()}}}const Se=`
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
`,Ee=`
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
`,Ot=`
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
`,St=`
varying vec3 wp;
void main(){
 vec3 p=position;
 p.y=surface+.13*sin(p.x*.85+p.z*.53+t*1.22)+.054*sin(p.z*2.1-p.x*.62-t*1.7)
  +.085*sin(p.x*.42-p.z*1.31+t*.91)+.15*(n(p.xz*1.5+t*.4)-.5);
 wp=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Et=`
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
`,qt=`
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
`,Wt=`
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
`;function _t(z,p){const i=de(123),v=Uint8Array.from({length:256*256*4},()=>i()*256),m=new rt(v,256,256);m.wrapS=m.wrapT=ct,m.magFilter=m.minFilter=Oe,m.needsUpdate=!0;const d=z.quality==="low",y={};for(const[b,f]of Object.entries({t:0,depthM:0,wet:0,lamp:0,pulse:-10,surface:0,drift:0,ending:0,source:s(),axis:s(),origin:s(),vent:s(),noiseMap:m,scalePx:1,viewport:new lt,behind:null}))y[b]={value:f};function h(b,f,t={}){return new mt({uniforms:{...y},vertexShader:Se+b,fragmentShader:Se+f,side:ht,...t})}function L(b,f="",t=.26,n=0,r=1){const a={TAU:"6.2831853"};f.split(" ").filter(Boolean).forEach(e=>a[e]=1);const u=h(qt,Wt,{defines:a,transparent:r<1,depthWrite:r>=1});for(const[e,o]of Object.entries({dye:new Ve(b).convertLinearToSRGB(),gloss:t,emit:n,opacity:r,flex:0}))u.uniforms[e]={value:o};return u.forceSinglePass=!0,u}const S=V(p,new ye(2,2),h(`
 varying vec3 ray;
 void main(){
 vec2 p=position.xy;
 ray=vec3(p.x/projectionMatrix[0][0],p.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
 gl_Position=vec4(p,1.,1.);
 }`,Ee+Ot,{depthWrite:!1}));S.frustumCulled=!1,S.renderOrder=-100;const C=new Le,k=new ye(2,2,d?124:200,d?116:178),M=k.attributes.position;for(let b=0;b<M.count;b++){const f=M.getX(b),t=M.getY(b);M.setXYZ(b,f*(17+120*f**4),0,12-t*(19+162*t**4))}const T=V(C,k,h(St,Ee+Et));T.frustumCulled=!1;const q=new Le,A=new ft(-1,1,1,-1,0,1),O=V(q,new ye(2,2),h(`varying vec2 st;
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
 }`,{defines:d?{LOW:1}:{}})),R=new pt(1,1,{samples:0});R.depthTexture=new ut(1,1,dt),Object.assign(O.material.uniforms,{frame:{value:R.texture},zBuffer:{value:R.depthTexture},eyeToWorld:{value:null},invProj:{value:null}});const N=z.renderer,l={calls:0,triangles:0};function x(){var t;const{width:b,height:f}=N.domElement;R.setSize(b,f),y.viewport.value.set(b,f),y.scalePx.value=N.getPixelRatio(),(t=y.behind.value)==null||t.dispose(),y.behind.value=new vt(b,f),y.behind.value.magFilter=y.behind.value.minFilter=Oe}function P(b){const f=N.getRenderTarget(),t=N.autoClear;N.setRenderTarget(R),N.render(p,b),l.calls=N.info.render.calls+1,l.triangles=N.info.render.triangles+2,y.surface.value<27&&(N.copyFramebufferToTexture(y.behind.value),N.autoClear=!1,N.render(C,b),l.calls+=N.info.render.calls,l.triangles+=N.info.render.triangles,N.autoClear=t),O.material.uniforms.eyeToWorld.value=b.matrixWorld,O.material.uniforms.invProj.value=b.projectionMatrixInverse,N.setRenderTarget(f),N.render(q,A)}return{u:y,material:L,shader:h,draw:P,resize:x,metrics:l,dispose(){const b=new Set([R,m,y.behind.value]);for(const f of[p,C,q])f.traverse(t=>{t.isInstancedMesh&&b.add(t),t.geometry&&b.add(t.geometry),t.material&&b.add(t.material)});b.forEach(f=>f==null?void 0:f.dispose())}}}function Rt(z,{material:p}){const i=ne(z),v=de(64),m=[[-7.65,.11,.1,.01],[-7.57,.27,-.17,.55],[-7.21,.39,-.51,.92],[-6.5,.57,-.86,1.2],[-5.32,.93,-1.23,1.39],[-4.18,1.22,-1.47,1.53],[-3,1.38,-1.58,1.61],[-1.7,1.42,-1.56,1.56],[.2,1.27,-1.26,1.29],[2,1.05,-.91,.93],[3.56,.94,-.56,.64],[4.22,.84,-.49,.56],[5.6,.55,-.24,.39],[6.72,.44,-.056,.26],[7.3,.34,.02,.31],[7.74,.19,.17,.05]];function d(l){const x=l*(m.length-1),P=Math.min(m.length-2,Math.floor(x)),b=x-P;return m[P].map((f,t)=>{const n=m[Math.max(0,P-1)][t],r=m[P+1][t],a=m[Math.min(P+2,m.length-1)][t];return f+.5*b*(r-n+b*(2*n-5*f+4*r-a+b*(-n+3*f-3*r+a)))})}function y(l,x){const[P,b,f,t]=d(l),n=x*X,r=1+.011*g(n*40)*G(.58,.3,l)*G(0,-.2,E(n));return s(P,(b+f)*.5+(b-f)*.5*E(n)*r,t*g(n)*r)}const h=p(3752267,"WHALE SKIN",.49),L=p(3490130,"WHALE",.46),S=p(593944,"WHALE",.58),C=p(10332322,"WHALE",.22);V(i,H(135,208,y),h);const k=[],M=[],T=[],q=[],A=[],O=[],R=[];function N(l,x){T.push($(...l.toArray(),x,x*.85,x,10));for(let P=0;P<5;P++){const b=l.clone().add(s(v()-.5,v()-.5,v()-.5).normalize().multiplyScalar(x*.94));q.push([b,x*(.18+v()*.31),[v()*4,v()*3,0]])}}for(const l of[-1,1]){const x=(e,o)=>y(e,l*o),P=e=>.237+.06*G(.05,.25,e)-.063*G(.25,.36,e),b=Array.from({length:46},(e,o)=>{const c=.004+o*.0075;return x(c,P(c))});A.push(Z(b,.034,60)),T.push(Z(b.map(e=>e.clone().add(s(0,-.082,0))),.089,60));for(let e=0;e<14;e++){const o=.058+e*.017;N(x(o,P(o)+.046+v()*.021),.065+v()*.085),e%2&&N(x(o,.12+v()*.05),.064)}const f=x(.352,.271);T.push($(...f.toArray(),.29,.132,.081)),O.push($(f.x-.025,f.y,f.z+l*.069,.127,.079,.054)),R.push($(f.x-.06,f.y+.022,f.z+l*.119,.018));for(let e=0;e<12;e++){const o=.24+v()*.41,c=.12+v()*.119,w=.006+v()*.017,j=.012+v()*.042;for(let W=0;W<(e%3?1:3);W++)M.push(H(12,2,(I,B)=>x(o+w*I+W*.003,c+j*I+.0029*g(I*5+e)+(B-.5)*.0022*g(Math.PI*I)).multiply(s(1,1.003,1.003))))}const t=ne(i,-2.24,-.39,l*1.33),n=(e,o)=>{const c=o*X,w=Math.pow(Math.max(2e-5,g(Math.PI*(e*.84+.16))),.57);return s(3.48*e-(.59+.045*g(58*e))*w*E(c),-1.72*e-.42*g(e*3.6)+.16*g(c)*w,l*3.49*e)},r=p(6649471,"WHALE FIN",.27);r.uniforms.flex.value=-2.24,V(t,H(55,24,n),r);const a=[];for(let e=1;e<14;e++){const o=n(e/15,0),c=.031+.04*v();a.push($(...o.toArray(),c*1.2,c*.76,c,9));for(let w=0;w<3;w++){const j=o.clone().add(s(-c*.48,c*.47,c*(v()-.5)));a.push(Y(j,j.clone().add(s(-.038,.034,l*.012)),c*.42,c*.24,7))}}const u=p(9607568,"WHALE",.22);u.uniforms.flex.value=-2.24,V(t,J(a),u),k.push(t),V(i,H(48,22,(e,o)=>{const c=o*X,w=.66*Math.pow(1-e,.53)*(1+.46*g(e*4.4));return s(7.28+.92*e+.57*e*e+E(c)*w+.29*Math.exp(-e*22)+.025*g(e*74),.17+.23*e+.47*e*e+.18*g(c)*(1-e)+E(c)*.13,l*e*3.18)}),L)}for(let l=0;l<8;l++)N(y(.126+l*.025,0),.064);return V(i,H(22,12,(l,x)=>s(3.25+1.37*l+(1-l)*E(x*X)*.94,.7+.83*l,.28*(1-l)*g(x*X))),L),V(i,J(T),L),V(i,J([...A,...O]),S),V(i,J([...M,...R]),C),ce(i,new Ce(.67,1,1.1,7),C,q),{root:i,animate(l,x){k.forEach((P,b)=>{P.rotation.x=(b?1:-1)*(.13*g(l*.95+b)+x*.24),P.rotation.z=.062*E(l*.78+b)})}}}function Vt(z,{material:p}){const i=ne(z),v=[],m=[],d=[],y=[],h=[],L=[],S=[],C=[],k=(t,n,r,a,u,e,o=.03)=>new wt(a,u,e,1,o).translate(t,n,r),M=(t,n,r,a,u)=>new gt(a,u,6,32).rotateY(Math.PI/2).translate(t,n,r),T=(t,n,r,a)=>t.push(Y(s(...n),s(...r),a)),q=p(1515302,"METAL RUBBER",.26),A=p(7831689,"METAL",.94),O=p(13430271,"METAL",.72),R=p(16741690,"METAL",.6),N=[[-2.97,.96,.73,.46],[-2.78,1.08,.72,.65],[-2.09,1.22,.7,.75],[-1.25,1.31,.14,1.31],[-.32,1.36,.1,1.36],[.67,1.36,.1,1.36],[1.66,1.34,.13,1.32],[2.62,1.22,.19,1.2],[3.52,1.01,.26,1.03],[4.26,.71,.29,.76],[4.46,.53,.3,.57]];function l(t,n,r,a=0){const[,u,e,o]=N[t],[c,w,j,W]=N[t+1],I=B=>Math.sign(B)*Math.abs(B)**.55;return s(pe.lerp(N[t][0],c,n),pe.lerp(e,j,n)+(pe.lerp(o,W,n)+a)*I(E(r)),(pe.lerp(u,w,n)+a)*I(g(r)))}for(let t=0;t<N.length-1;t++){y.push(H(1,48,(n,r)=>l(t,n,X*r,-.009)));for(const n of[-1,1]){const r=[0,.77,1.51,2.14,Math.PI];for(let a=0;a<4;a++){const u=r[a],e=r[a+1];if((a===0&&t<9?m:v).push(H(1,9,(c,w)=>l(t,.006+.988*c,n*(u+.0023+w*(e-u-.0046))))),a===1||a===2)for(const c of[.075,.925]){const w=l(t,c,n*(u+.063),.001);h.push($(...w.toArray(),.018,.018,.018,7))}}}}for(const[t,n]of[[0,0],[9,1]])v.push(H(2,56,(r,a)=>{const u=l(t,n,X*a),e=N[t+n][2];return s(u.x+(n?1:-1)*.13*(1-r*r),e+(u.y-e)*r,u.z*r)}));v.push($(-2.02,-.13,0,1.2,1.21,1.195,48));for(const t of[-1,0,1]){const n=t*1.04,r=a=>a.rotateY(n).translate(-2.02,-.13,0);y.push(r(Y(s(-1.14,0,0),s(-1.223,0,0),.293,.247,32)),r(M(-1.24,0,0,.168,.042))),d.push(r(M(-1.226,0,0,.232,.033))),L.push(r($(-1.236,0,0,.037,.155,.155,24)));for(let a=0;a<10;a++)h.push(r($(-1.258,.23*E(a*X/10),.23*g(a*X/10),.014,.014,.014,6)))}T(d,[-3.37,.57,-1.26],[-3.37,.57,1.26],.044);for(const t of[-1,1]){T(d,[-2.89,.78,.76*t],[-3.37,.57,1.19*t],.046);for(const n of[.244,.757,1.25]){const r=ne(i,-3.37,.57,n*t),a=n===.757?.145:.107;C.push(r),V(r,J([Y(s(-.315,0,0),s(0,0,0),a,a,20),M(-.31,0,0,a,.014)]),A),V(r,J([Y(s(-.362,0,0),s(-.312,0,0),a,a,20),M(-.085,0,0,a,.014)]),q),V(r,Y(s(-.366,0,0),s(-.362,0,0),a*.82,a*.82,24),O)}}d.push(Y(s(-3,.95,0),s(-3.41,.95,0),.09),Y(s(-3.41,.89,0),s(-3.41,1.18,0),.066)),y.push($(-3.41,1.2,0,.184),Y(s(-3.47,1.2,0),s(-3.66,1.2,0),.128)),d.push(M(-3.66,1.2,0,.108,.018)),h.push($(-3.66,1.2,0,.025,.085,.085));function x(t,n,r,a){const u=ne(i,t,n,r),e=a?.39:.51;a&&(u.rotation.z=Math.PI/2),V(u,J([M(-.28,0,0,e,.043),M(.28,0,0,e,.043),new Ce(e,e,.56,32,1,!0).rotateZ(Math.PI/2),Y(s(-.24,0,0),s(.24,0,0),.109)]),A);const o=[];for(let w=0;w<4;w++)o.push(Y(s(.214,0,0),s(.214,e,0),.019).rotateX(w*X/4));V(u,J(o),q);const c=Array.from({length:6},(w,j)=>$(0,e*.51,0,.035,e*.412,e*.141,10).rotateY(.55).rotateX(j*X/6));S.push(V(u,J(c),A))}for(const t of[-1,1]){x(4.18,.03,1.35*t,!1),x(1.34,.05,1.855*t,!0);for(const o of[1.13,1.55,4.03,4.29])T(d,[o,.04,(o>3?.58:1.21)*t],[o,.04,(o>3?.9:1.55)*t],.055);const n=.95*t;y.push(k(.18,-1.71,n,7.77,.15,.19),k(.21,-1.33,n,7.52,.16,.15));for(let o=-2;o<=3;o++)T(d,[o,-1.69,n],[o,-.68,n*.8],.052),o<3&&d.push(Y(s(o,-1.47,n*.72),s(o+.93,-1.47,n*.72),.142));for(const o of[-1.5,.42,2.13]){const c=o>2?1.24:1.43;d.push(Z([s(o,c-.31,.7*t),s(o,c+.12,.7*t),s(o+.6,c+.12,.7*t),s(o+.6,c-.33,.7*t)],.028))}for(let o=0;o<7;o++)y.push(k(2.67+o*.095,.56,(1.207-o*.021)*t,.053,.24,.059));const r=s(-2.67,-1.14,1.24*t),a=s(-3.35,-.35,1.35*t),u=s(-4.21,-.84,1.22*t),e=s(-4.57,-.81,1.16*t);d.push(Y(s(-2.5,-1.32,n),r,.132));for(const[o,c]of[[r,a],[a,u],[u,e]]){const w=o.clone().lerp(c,.65);d.push(Y(o,c,.082)),y.push(Y(o,w,.119),$(...o.toArray(),.153)),m.push(Y(o.clone().lerp(c,.46),w,.123));for(const j of[-1,1])d.push(Y(o.clone().add(s(0,0,j*.11)),o.clone().add(s(0,0,j*.174)),.087))}y.push(Z([r,a,u,e].map((o,c)=>o.clone().add(s(0,c===1?.23:.04,.14*t))),.035));for(const o of[-1,1])d.push(Z([e,s(-4.69,-.81+o*.139,1.16*t),s(-4.9,-.81+o*.072,1.16*t)],.033));T(d,[-3.45,-1.65,n],[-5.16,-1.65,.87*t],.056)}for(const t of[-1.61,-1.04]){for(const n of[-5.17,-3.63])T(d,[n,t,-.88],[n,t,.88],.039);for(const n of[-.88,.88])T(d,[-5.17,t,n],[-3.63,t,n],.039)}for(let t=0;t<=14;t++){const n=(t/7-1)*.88;for(const r of[-5.17,-3.63])T(d,[r,-1.61,n],[r,-1.04,n],.013);T(d,[-5.17,-1.61,n],[-3.63,-1.61,n],.014);for(const r of[-1,1])T(d,[-5.17+.11*t,-1.61,.88*r],[-5.17+.11*t,-1.04,.88*r],.012)}for(const t of[-.46,0,.46])y.push(Y(s(-4.16,-1.59,t),s(-4.16,-1.07,t),.179)),d.push(Y(s(-4.16,-1.07,t),s(-4.16,-1.01,t),.189));m.push(Y(s(-.39,1.4,0),s(-.39,1.78,0),.58,.5,28)),y.push(Y(s(-.39,1.78,0),s(-.39,1.84,0),.515,.51,28));for(const[t,n]of[[1.94,2.38],[2.7,2.01]])d.push(Y(s(t,1.16,0),s(t,n,0),.045,.027)),y.push(Y(s(t,1.28,0),s(t,1.59,0),.081));V(i,$(1.94,2.41,0,.065,.094,.065),R);for(const[t,n]of[[v,p(14409946,"PAINT",.36)],[m,p(15557410,"PAINT",.37)],[y,q],[d,A],[h,p(3160385,"METAL",.47)],[L,p(2570056,"METAL GLASS",.73,1)]])V(i,J(t),n);const P=s(-1,0,0),b=s(),f=new _e;return{root:i,animate(t,n,r,a){O.uniforms.emit.value=n*1.75;const u=Math.exp(-Math.pow((t%3.2-.24)*15,2));R.uniforms.emit.value=.24+u*2,a.add(i.localToWorld(s(1.94,2.41,0)),[1,.34,.09],u,48),b.copy(r).applyQuaternion(f.copy(i.quaternion).invert()),b.x=Math.min(b.x,-.76*Math.hypot(b.y,b.z)),b.normalize(),C.forEach(e=>{e.quaternion.setFromUnitVectors(P,b),a.add(e.localToWorld(s(-.37,0,0)),[.65,.85,1],n*.46,34)}),S.forEach((e,o)=>e.rotation.x=t*(o%2?6:-6))}}}const oe=10909,Ft={seabed:oe,chain:1590,prism:107,prismOff:107,angler:2140,lantern:1070,squid:3130,sounding:5250,echo:270,backlit:270,bow:42,aft:42,skin:270,comb:107,sub:12,cloud:3130,thought:4e3,landing:oe,reverse:oe,surface:0,entry:0,water:2,sun:9,whale:14,twilight:270,midnight:1280,dark:1280,jelly:1280,sonar:1280,trail:2960,fall:5250,vent:oe,tree:oe},Dt={id:"deepseek",supportsPreview:!0,async mount(z){z.progress(.1);const p=new Le,i=new xt(43,1,.04,260),v=_t(z,p),{u:m}=v,d=Rt(p,v),y=Vt(p,v),h=z.params;let L=0,S=!1,C=z.mode==="preview",k=h.get("act")||"",M=0,T=0,q=0,A=C?0:1,O=!1,R=!1,N=1,l=!0,x=0,P=0,b=0,f=0,t=-10;const n=s(),r=s(),a=zt(p,v,z.quality),u=Tt(p,v,640),e=It(z.audio),o=jt(z);z.progress(.48);const c=At(p,v,u,a.smoke,z.quality==="low"),w=Pt(p,v,u,e);let j=-1,W=!1,I=0,B=!1,_=!1,D=27;const K=new qe(new Re(.985,1.015,240),v.shader("varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying float r;void main(){
     float delta=abs(r-1.)/max(fwidth(r),.0001);
     gl_FragColor=vec4(.36,.79,.92,(.38*exp(-delta*delta*1.8)+.048*exp(-delta*.42))*(1.-smoothstep(4.,15.,pulse)));
    }`,{transparent:!0,depthWrite:!1,side:Fe}));p.add(K);const ae=Ct(z,()=>!C&&!O,he,me);function me(){l=!l,e.note(l?523:392),z.haptic(7)}function he(F,ee){t=0,m.origin.value.copy(y.root.position),e.ping();const U=new yt;U.setFromCamera({x:F/innerWidth*2-1,y:1-ee/innerHeight*2},i),d.root.visible&&U.intersectObject(d.root,!0).length&&(f=1);for(const re of w.animals)re.root.visible&&U.intersectObject(re.root,!0).length&&w.trigger(re)}function ve(F){k=F,S=!1,M=pe.clamp(Ft[k]??(Number(k)||0),0,oe),A=C?0:k==="entry"?.49:1,l=!["seabed","prismOff","chain","backlit","echo","sounding","dark","jelly","trail","tree"].includes(k),h.has("lamp")&&(l=h.get("lamp")!=="0"),k==="cloud"&&(l=!1),N=+l,b=0,x=0,I=0,o.reset(),j=M===oe?k==="tree"?11:k==="vent"||k==="reverse"?0:1:-1,q=0,P=M*.008,t={sonar:9.12,seabed:8.8,sounding:9.1,echo:10.5}[k]??-10,w.reset(Number(h.get("lights"))||(k==="trail"?11:k==="tree"?15:0)),(k==="thought"||k==="landing"||k==="10909"||[4e3,1e3,200].includes(M))&&o.think(M,Math.round(M/144)),t>=0&&m.origin.value.set(3.3,k==="seabed"?-3.045:-.78,k==="seabed"?2.1:1.9),h.has("time")&&(T=Number(h.get("time")),R=!0)}ve(C?"surface":h.get("depth")||k);function ke(F,ee){S=!1,i.aspect=F/ee,v.resize()}function Q(F=0,ee=!0){const U=A,re=G(.34,.52,U),be=g(Math.PI*U),se=Ae((1.54-i.aspect)/1.12),Be=12+se*7,Ge=.059*g(T*1.25),Ye=-1.71+U*4.5+Math.min(35,M*.83),we=G(550,760,M);i.fov=43+se*24+be*15,i.position.set(0,Ge,Be),n.set(0,-1.2+U*1.42+be*4,0);const te=y.root,Me=d.root,De=(3.3+x)*(1-.48*se);te.position.set(De,-1.76+.98*U+.087*g(T*1.3),1.9),te.rotation.set(.067*E(T),.21+.035*g(T*.47),.052*g(T*1.25)+.06*b),te.scale.setScalar(.37+.025*U);const le=G(10740,oe,M);le>0&&(n.y-=.71*le,i.position.y+=.63*le,te.position.lerp(r.set(3.3*(1-.33*se),-3.75+1.785*.395,2.1),le),te.rotation.x*=1-le,te.rotation.z*=1-le);const Ie=T%32,Ue=1-G(2.3,8,Ie)+G(26,32,Ie);Me.visible=M<850,Me.position.set(-4.75+2.23*U+.71*E(T*.31)-we*4,(-6.2+4.07*Ue)*(1-U)+U*(.83+.39*g(.66*T))+we*10,-15+8.9*U-we*9),Me.rotation.set(-.16*U+.064*g(.64*T),-.29*U+.11*g(.44*T),U*(.045+.078*g(T*.65)-we*.61)-(1-U)*.14),d.animate(T,g(f*Math.PI)),m.source.value.copy(te.localToWorld(s(-3.37,.57,0)));const Xe=G(75,225,M)*(1-G(505,720,M));m.axis.value.set(-1,-.18+.14*g(.67*T),-.62).normalize(),m.axis.value.lerp(r.set(Math.min(m.source.value.x-5.5,-6.75+2.45*g(.74*T)),.3+.76*g(.88*T),-4.2).sub(m.source.value).normalize(),Xe).normalize();const He=G(70,95,M)*(1-G(126,159,M));if(m.axis.value.lerp(r.set(Math.min(-4.03,m.source.value.x-3.4),(M-107)/24,-.24).sub(m.source.value).normalize(),He).normalize(),k==="whale"&&(i.position.set(-5,.5,2.3),n.set(-6.6,.53,-5),i.fov=38),k==="water"&&(i.position.set(0,0,12),n.set(-3,10,5),i.fov=74),["sub","bow","aft"].includes(k)){const fe={sub:[-3.8,1.28,4.3],bow:[-5.55,.21,1.21],aft:[4.75,1.56,3.42]}[k];i.position.copy(te.localToWorld(s(...fe).divideScalar(te.scale.x))),n.copy(te.position),i.fov=30}k==="seabed"&&(i.position.set(3,6.4,10),n.set(.08,-1.46,-.23),i.fov=51),k==="sounding"&&(i.position.set(1.8,2.3,11),n.set(-.68,-1.05,-1.2)),k==="skin"&&(i.position.set(-5.4,-.16,2.93),n.set(-5.9,.58,-4.2),i.fov=37),k==="vent"&&(i.position.set(.4,2.35,4.84),n.set(-1.65,2.01,-1.5),i.fov=43,m.axis.value.set(-1,.56,-.64).normalize()),k==="reverse"&&(i.position.set(-7,1,8),n.set(-1,0,0)),k==="jelly"&&(i.position.set(-2,1.25,3.4),n.set(-2.12,.42,-.72),i.fov=37),m.axis.value.lerp(r.set(-1,-.26,-.54).normalize(),G(4800,5100,M)*(1-G(5500,5910,M))).normalize(),M>10200&&k!=="vent"&&m.axis.value.lerp(r.set(-1,.55,-.8).normalize(),G(10200,10800,M)).normalize(),i.aspect<1&&["skin","jelly","sub","aft","bow","whale"].includes(k)&&(i.fov=82),i.lookAt(n),i.updateProjectionMatrix();for(const[fe,xe]of Object.entries({t:T,depthM:M,surface:Ye,wet:re,lamp:N*U,drift:P,pulse:t}))m[fe].value=xe;if(a.update(Me,U),c.update(M,j,P,T),!C){w.encounter(F,T,M,b,I,N,te);const fe={chain:[2,5.42],prism:[1,2.95],prismOff:[1,2.95],angler:[4,2.89],lantern:[3,1.63],squid:[5,4.89]}[k];if(Array.isArray(fe)){const[xe,Ne]=fe;n.copy(w.animals[xe].root.position),i.position.copy(n).add(s(-Ne*(xe===4?.62:.24),Ne*.1,Ne)),i.fov=se>.5?87:40,i.lookAt(n),i.updateProjectionMatrix(),xe>=3&&m.axis.value.subVectors(n,m.source.value).normalize()}w.trail(F,T,te.position,j,c.targets)}y.animate(T,N*U,m.axis.value,u),K.visible=t>0&&t<16,K.visible&&(K.position.copy(m.origin.value),K.scale.setScalar(t),K.quaternion.copy(i.quaternion)),u.commit(),o.update(F,M,!C&&A>.81&&!["water","whale","jelly","vent","sub","reverse","bow","aft","skin","chain","prism","prismOff","angler","lantern","squid"].includes(k)),ee&&v.draw(i)}function ge(F){const{change:ee,hold:U}=ae.read(F),re=M;if(j<0){I=Math.max(Math.abs(ee)/Math.max(F,.016),I*Math.exp(-F*5)),x=pe.clamp(x+ee,-9.35+8.47*G(10220,10650,M),2.8),b=U>0?.19+.81*G(.07,1.8,U):0;const be=17+G(0,175,M)*63+G(220,1250,M)*134;M=Math.min(oe,M+b*be*F),P+=b*F*1.79;for(const se of[200,1e3,4e3,oe])re<se&&M>=se&&o.think(se,q);re<550&&M>=550&&e.whale(),M>=1e3&&!_&&q>0&&M<1140&&l&&(_=!0,o.tell("双击关灯，停一停，等它们靠近。",5)),M>1500&&(D-=F)<0&&(e.whale(.21),D=34),M>=oe&&(j=0)}j>=0&&(b=0,x*=Math.exp(-F*1.6),k!=="vent"&&k!=="reverse"&&(j+=F),j>2&&j-F<=2&&e.whale(.7),j>3&&j-F<=3&&(l=!1),j>=8.8&&!W&&k!=="tree"&&(W=!0,e.note(880),z.complete({id:"marine-snow",name:"一粒海雪",desc:"从海面落了很多年，才到达这里"}))),t>=0&&t<32&&(t+=F*5.9),f=Math.max(0,f-F/.85),N+=(+l-N)*(1-Math.exp(-F*4))}function ie(F){if(!O&&!(R&&S)){if(C&&!R){if(L+=F,L<1/32)return;F=L,L=0}if(R&&(F=0,S=!0),T+=F,e.update(T,G(.29,.62,A),b),!C&&k!=="entry"){const ee=A;A=Math.min(1,A+F/4.3),ee<.4&&A>=.4&&e.dip(),A>=.96&&(q+=F,ge(F),!B&&M===0&&q>.7&&(B=!0,o.tell("按住下潜，左右拖动。轻点发出声呐。")))}Q(F)}}return window.__debug={goto:ve,frame(F){R=!0,T=F,Q()},resume(){R=!1},toggle:me,tap:he,stats(){return{depth:M,entry:A,lamp:N,elapsed:q,finish:j,collected:w.glints.length,complete:W,move:x,pulse:t,quality:z.quality,...v.metrics}},step(F){for(let ee=0;ee<F*30;ee++)T+=1/30,q+=1/30,ge(1/30),Q(1/30,!1);Q()}},z.progress(1),{update:ie,resize:ke,enter(){C=!1,k=""},pause(){O=!0,ae.cancel(),e.pause(!0)},resume(){O=!1,e.pause(!1)},dispose(){delete window.__debug,ae.dispose(),e.dispose(),v.dispose(),z.ui.replaceChildren()}}}};export{Dt as default};
