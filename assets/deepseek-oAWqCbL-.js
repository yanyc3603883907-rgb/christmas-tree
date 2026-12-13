import{V as ct,h as Ge,G as lt,P as we,T as ft,g as pt,l as Ye,k as Ee,Z as De,I as ut,O as dt,B as Ie,u as mt,c as ht,ax as vt,v as gt,ag as xt,ah as yt,ay as Ue,i as Xe,az as He,n as bt,R as wt,o as Ve,q as Mt,ab as Oe,ac as zt,a9 as Tt,aa as At,aA as kt,J as Nt,d as Pt,aB as Lt,j as fe,a1 as jt,ad as Ct,a8 as It}from"./three-DnID9pdG.js";import{m as Ot}from"./BufferGeometryUtils-Cgc_IpKH.js";import{R as St}from"./RoundedBoxGeometry-Hm7_BFAr.js";import{f as Et}from"./look-IippN3NY.js";import{t as qt}from"./index-C0Cpykpq.js";const s=(w=0,u=0,r=0)=>new ct(w,u,r),X=Math.PI*2,{sin:d,cos:O}=Math,Ne=w=>Math.min(1,Math.max(w,0));function G(w,u,r){return r=Ne((r-w)/(u-w)),r*r*(3-2*r)}function ge(w){return()=>(w=Math.imul(1664525,w)+1013904223>>>0)/4294967296}function se(w,u=0,r=0,M=0){const h=new lt;return w.add(h),h.position.set(u,r,M),h}function B(w,u,r){const M=new Ge(u,r);return w.add(M),M}function Q(w,u,r,M,h=M,f=M,x=16){return new Ye(1,x,Math.max(5,x*.65|0)).scale(M,h,f).translate(w,u,r)}function Y(w,u,r,M=r,h=12){const f=u.clone().sub(w);return new Ee(M,r,f.length(),h).applyQuaternion(new De().setFromUnitVectors(s(0,1),f.normalize())).translate(...w.clone().lerp(u,.5).toArray())}function Z(w,u,r=12,M=6){return new ft(new pt(w),r,u,M)}function K(w,u,r){const M=new we(1,1,w,u),h=M.attributes.position;for(let f=0,x=0;f<=u;f++)for(let v=0;v<=w;v++,x++){const P=r(v/w,f/u);h.setXYZ(x,P.x,P.y,P.z)}return M.computeVertexNormals(),M}function J(w){return Ot(w.map(u=>u.index?u.toNonIndexed():u))}function ue(w,u,r,M){const h=new ut(u,r,M.length),f=new dt;for(let x=0;x<M.length;x++){const[v,P,I]=M[x];f.position.copy(v),typeof P=="number"?f.scale.setScalar(P):f.scale.copy(P),f.rotation.set(...I||[0,0,0]),f.updateMatrix(),h.setMatrixAt(x,f.matrix)}return w.add(h),h}function ke(w,u,r,M,h,f=!0){const x=ge(741),v=new mt;v.setAttribute("position",new Ie(Float32Array.from({length:r*3},x),3));const P=u("varying vec4 col;void main(){vec3 p=position;"+M+"}",`
 varying vec4 col;
 void main(){
 vec2 xy=gl_PointCoord-.5;
 float r=length(xy);
 `+h+"}",{transparent:!0,depthWrite:!1,blending:f?ht:vt}),I=new gt(v,P);return I.frustumCulled=!1,I.renderOrder=7,w.add(I),I}const Wt="gl_FragColor=col*vec4(1.,1.,1.,max(0.,exp(-r*r*16.)-.019));";function _t(w,{shader:u},r){const M=ke(w,u,{low:820,mid:2100,high:3300}[r],`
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
 gl_FragColor=vec4(col.rgb,col.a*max(0.,exp(-s*21.)-.008));`),h=ke(w,u,360,`
 float age=mod(t+33.12,32.)-p.z*1.8;
 vec3 q=vec3((p.x-.5)*1.92+.45,1.75+p.y*1.64,(p.z-.5)*1.5)*age;
 q.y-=.59*age*age;
 col=vec4(.54,.74,.9,smoothstep(0.,.42,age)*(1.-smoothstep(.66,2.75,age))*.012);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(3.+p.x*11.+max(0.,age)*16.)*scalePx;
 `,Wt);return{smoke:ke(w,u,155,`
 float age=fract(t*.18+p.y);
 vec3 q=vec3((p.x-.5)*(.19+age*2.1)+age*age*1.86,age*5.,(p.z-.5)*age*1.7);
 q.x+=.13*sin(q.y*3.-t*1.2)*age;
 col=vec4(.006,.012,.022,(1.-age)*.82);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(.25+age*1.75)*viewport.y/gl_Position.w;
 `,`float f=fb(xy*6.+vec2(t*.44,t*.51));
 gl_FragColor=vec4(col.rgb+vec3(.21,.32,.39)*smoothstep(.36,.7,f)*smoothstep(.05,.41,r),col.a*smoothstep(.5,.12,r+.27*(f-.5)));`,!1),update(x,v){M.visible=v>.35,h.visible=v<.35,h.visible&&h.position.copy(x.localToWorld(s(-3.68,1.28,0)))}}}function Rt(w,{shader:u},r){const M=ke(w,u,r,`
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 col=vec4(tint.rgb,abs(tint.a));
 gl_PointSize=scalePx*size*13./max(2.,gl_Position.w);
 `,"gl_FragColor=col*vec4(1.,1.,1.,max(0.,.64*exp(-r*10.)+.94*exp(-r*r*1300.)-.005));");M.material.vertexShader=`attribute vec4 tint;attribute float size;
`+M.material.vertexShader;const h=M.geometry,f=h.attributes;h.setAttribute("tint",new Ie(new Float32Array(r*4),4)),h.setAttribute("size",new Ie(new Float32Array(r),1));let x=0;return{o:M,add(v,P,I,S){f.position.setXYZ(x,v.x,v.y,v.z),f.tint.setXYZW(x,P[0],P[1],P[2],I),f.size.setX(x++,S)},commit(){h.setDrawRange(0,x),x=0;for(const v of Object.values(f))v.needsUpdate=!0}}}function Ae(w=2){const u=new yt(1,w),r=u.attributes.position;for(let M=0;M<r.count;M++){const h=r.getX(M),f=r.getY(M),x=r.getZ(M),v=.91+.12*d(h*6+f*3)*O(x*5)+.085*d(h*16+x*8)*O(f*14);r.setXYZ(M,h*v,f*v,x*v)}return u.computeVertexNormals(),u}function Vt(w,u,r,M,h){const{material:f,u:x}=u,v=ge(720),P=se(w),I=se(w),S=se(w),_=f(4081746,"ROCK",.13),b=f(9140322,"ROCK",.18),m=f(13156514,"ROCK",.11),L=[];for(let e=0;e<3;e++)for(let o=0;o<32;o++){const l=o%2?1:-1;L.push([s(l*(8.8+v()*4),e*19-27+(o>>1)*1.19,-6.1-v()*5.3),s(2+v()*3,2+v()*3,2+v()*2),[.1,v()*6,v()*.64]])}ue(P,Ae(),_,L);for(const e of[-1,1])B(P,K(64,96,(o,l)=>{const g=-3.54-o*13,E=l*55-27,R=1.02*O(E*.81+g*.65)+.39*O(3*E+g)+.21*d(6*g-E*2);return s(e*(10.1-2.13*o+R+2.1*Math.exp(-o*17)),E,g)}),_);const k=K(100,58,(e,o)=>{const l=(e-.5)*32,g=(o-.5)*21;return s(l,-3.75+(.082*d(l*3+g)+.095*O(g*5+l)+.115*v()+.41*O(l*.76+g)*G(3,7,Math.abs(l)))*G(0,1,Math.max(Math.abs(l-3.03)-2.87,Math.abs(g-2.25)-1.46)),g)}),j=[];for(let e=0;e<230;e++){const o=.035+v()**3*1.15,l=(v()-.5)*25,g=(v()-.77)*14;j.push([s(l,-3.73,l>.18-o*2&&l<6.73+o*2?Math.min(g,-.4-o*1.6):g),s(o*1.8,o,o),[0,v()*6,v()*.35]])}B(I,k,_),ue(I,Ae(),_,j);const F=B(I,new we(5.5,2.72).rotateX(-Math.PI/2),u.shader("varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 st;void main(){
    vec2 d=abs(st-.5);
    float ao=exp(-d.x*d.x*13.-d.y*d.y*24.);
    ao+=.62*exp(-abs(d.y-.138)*46.)*(1.-smoothstep(.24,.32,d.x));
    gl_FragColor=vec4(.001,.003,.005,ao*smoothstep(10790.,10909.,depthM)*.84);
  }`,{transparent:!0,depthWrite:!1}));F.position.set(3.3,-3.739,2.1),F.rotation.y=.21;const N=se(I,-1.68,-3.65,-1.46),T=[],z=[],A=[],y=[],c=[],t=[];function n(e,o,l,g,E){const R=2+v()*6;function C(q,V){const D=X*q,$=.41+.59*(1-V)**2+.07*O(15*V+R),pe=g*$*(1+.13*d(7*D+3*V)+.052*O(26*D+V*8)+.072*d(D*15+47*V));return s(e+E*V+pe*O(D)+.068*d(R*V),l*V+.046*d(D*7),o+pe*d(D))}t.push(K(38,42,C));for(let q=0;q<l*32;q++){const V=v(),D=v(),$=g*(.054+.17*v()**2);T.push([C(V,D),s($*1.46,$*(.55+v()),$),[v(),v()*6,0]])}for(let q=0;q<l*3;q++)c.push(C(.09+.33*v(),.07+.9*v()))}n(0,0,6.74,.91,.08);for(let e=0;e<17;e++){const o=e*2.4,l=.61+.081*e,g=(6.32-l*2.2)*(.79+v()*.29);n(O(o)*l,d(o)*l*.56,g,.39+v()*.47,O(o)*.33)}B(N,J(t),b),ue(N,Ae(1),b,T),M.position.set(.08,6.75,0),N.add(M);for(let e=0;e<45;e++){const o=e*2.4,l=.55+v()*2.4;c.push(s(O(o)*l,-.09,d(o)*l*.76))}for(const e of c){const o=h?3:5;for(let l=0;l<o;l++){const g=X*v(),E=(.19+v()*.58)*(1-e.y*.077),R=.012+v()*.026,C=e.clone().add(s(.3*O(g)*E+.11*d(e.y*9),E,.24*d(g)*E)),q=C.clone().lerp(e,.62).add(s(.05*d(g),0,0));z.push(Z([e,q,C],R,6,5));for(let V=-1;V<=1;V++){const D=C.clone().add(s(V*.037,.055+v()*.119,.019*V));A.push(Y(C,D,R*.78,.004,5))}l===0&&y.push(C.clone().add(s(0,.083,.05)))}}B(N,J(z),f(14735291,"WORM",.25)),B(N,J(A),f(13054498,"WORM",.22)),y.sort((e,o)=>e.y-o.y);const i=y.map(e=>e.clone().add(N.position)),a=[],p=[];for(let e=0;e<31;e++){const o=-4.05+e*.31,l=.19*d(e*.16)+.57,g=.19-.0035*e;if(a.push(Y(s(o,l,0),s(o+.28,l,0),g,g*.95),Y(s(o+.13,l,0),s(o+.22,l+.42-e*.01,0),g*.62,g*.14)),e>1&&e<16){const E=.58+.46*d(e*.21);for(const R of[-1,1])a.push(Z([s(o,l,.07*R),s(o+.084,l+.62*E,.69*R*E),s(o+.21,l+.17,1.23*R*E),s(o+.45,.01,1.34*R*E)],.059,14))}p.push([s(o,l+.19,.11),.043+v()*.047])}for(const e of[-1,1])a.push(Z([s(-4,.64,0),s(-4.44,.54,.86*e),s(-6.17,.26,.72*e),s(-7.33,.04,.11*e)],.138)),a.push(Y(s(-4.15,.61,.35*e),s(-7.29,.16,.03*e),.37,.071));return B(S,J(a),m),ue(S,Ae(),_,j.slice(0,114).map(([e,o,l])=>[s(e.x,0,Math.min(.77,e.z)),o.multiplyScalar(.49),l])),B(S,k.clone().scale(1,1,.19).translate(0,3.75,-.64),_),ue(S,new xt(.76,1.75,7),f(13074774,"",.31,.29),p),{targets:i,update(e,o,l,g){if(P.visible=e>850&&e<10899,P.position.y=l%19-9.5,S.position.set(.22,-1.73+(e-5250)/102,-3.45),S.rotation.y=-.074,S.visible=Math.abs(e-5250)<810,S.visible)for(const[R]of p)r.add(S.localToWorld(R.clone()),[.18,.85,.88],.42,16);I.position.y=Math.max(-30,(e-10909)/72),I.visible=e>9900;const E=G(.7,7.7,o);x.ending.value=E,x.vent.value.set(-1.64,.64,.65),o>0&&i.forEach((R,C)=>{const q=G(0,.16,E-C/i.length*.84),V=C%17===0?[1,.36,.54]:C%3?[.18,.94,.91]:[.28,.56,1];r.add(R,V,q*(1.52+.22*d(C*3+g)),22+13*d(C*7)**2),C%3===0&&r.add(R,V,.48*q,82)})}}}const ve=[.16,.67,1],Se=[.18,1,.87],Bt=[.96,.31,.72];function Ft(w,u,r,M){const h=se(w),f=ge(251+M),x=[ve,Se,ve,Se,ve,Bt,ve][r],v=r===0||r===1?"JELLY":r===2?"COLONY":"",P=u(r===1?4422041:7783923,v+" GEL"+(r===1?" CTENO":""),.5,0,.85),I=u([6587567,4286082,5471641,8622234,3418411,8465468,11555134][r],r>=3&&r<=5?"ANIMAL":v,.28),S=u(new Xe(...x).convertSRGBToLinear(),v+(r===2?" PHOTOPHORE":""),.26,0,.87),_=u(r===2?8632275:10739178,r===1?"COMB JELLY":v+" FILAMENT",.18,0,r===1?.92:.54);S.side=He,S.depthWrite=!1;const b=u(r===5?10432834:10538209,v+" ORGAN",.31,0,.64),m=[],L=[],k=[],j=[],F=[],N=[],T=[],z=[];function A(c,t,n,i){k.push([s(c,t,n),i])}function y(c,t,n,i,a){N.push(Q(c,t,n,i,i*.96,i*.71,20)),T.push(Q(c-.014,t,n+a*i*.4,i*.8,i*.81,i*.43,20)),m.push(Q(c-.023,t+i*.32,n+a*i*.807,i*.115,i*.115,i*.07,8))}if(r===0){let c=function(n,i){const a=n*X,p=i*1.73,e=.81*d(p)*(1+.013*O(a*24)*i);return s(e*O(a),.58*O(p)+.023*O(a*24)*i*i,e*d(a))};const t=B(h,K(144,38,c),P);t.renderOrder=3;for(let n=0;n<48;n++){const i=c(n/48,1),a=.32+f()**2*1.19,p=Array.from({length:27},(e,o)=>{const l=o/26;return i.clone().add(s(l*(.072*d(l*8+n)+.27),-l*a,.064*l*O(n+l*9)))});if(L.push(Z(p,.0032+f()*.0037,32,4)),k.push([i,.011+f()*.008]),n%6===0&&j.push(i),n%3===0){const e=Array.from({length:16},(o,l)=>c(n/48+.019*d(l*.26),.09+l*.057).multiplyScalar(.92));m.push(Z(e,.0065,21,4))}}for(let n=0;n<4;n++){const i=X*n/4;m.push(Z(Array.from({length:22},(a,p)=>{const e=-2.49+4.98*p/21;return s(.196+.135*O(e),.29+.045*O(e),.116*d(e)).applyAxisAngle(s(0,1,0),i)}),.043,28,8)),m.push(K(10,61,(a,p)=>{const e=i+(a-.5)*1.26+p*2.2,o=.052+.114*d(Math.PI*p)+.035*d(52*p+4*a)*a;return s(o*O(e)+.22*p*p,.32-p*(1.29+.11*d(i))+.036*d(p*55+3*a)*a,o*d(e))}))}m.push(Q(0,.31,0,.143,.133,.147,18))}else if(r===1){const c=(t,n,i=.494)=>s(i*d(n)*O(t),.77*O(n),i*d(n)*d(t));B(h,K(64,32,(t,n)=>c(t*X,n*Math.PI,.489)),P);for(let t=0;t<8;t++){const n=t*X/8;for(let i=0;i<57;i++){const a=.21+i*.047;L.push(K(4,1,(p,e)=>c(n+(p-.5)*.112,a+e*.042+.003*O(p*Math.PI*2))))}}}else if(r===2){const c=n=>s(n-3,.47*d(n*1.37)-.23*(n-3)+.23,.21*O(n*1.6)),t=[];m.push(Z(Array.from({length:62},(n,i)=>c(i*.1)),.024,96,6));for(let n=0;n<32;n++){const i=n*.186,a=c(i),p=n<9,e=n%2?1:-1,o=p?2:3+Math.floor(f()*3);for(let g=0;g<o;g++){const E=g*2.4+n,R=p?.189+f()*.092:.099+f()*.225,C=p?.088:.036+f()*.046;t.push(K(12,9,(q,V)=>{const D=q*X,$=C*Math.pow(d(V*2.66),.62)*(1+.09*O(D*4));return a.clone().add(s($*O(D)+V*(p?.115:.117*O(E)),V*R*(p?e:-1),$*d(D)+V*(p?(g-.5)*.24:.15*d(E))))})),p&&m.push(Z([a,a.clone().add(s(.052,R*.5*e,(g-.5)*.08)),a.clone().add(s(.115,R*e,(g-.5)*.24))],.012,8,4)),p||m.push(Z([a,a.clone().add(s(.052*O(E),-R*.39,.04*d(E))),a.clone().add(s(.121*O(E),-R*.95,.16*d(E)))],.013,7,4))}const l=a.clone().add(s(0,p?.084*e:-.117,.052));if(k.push([l,.021+f()*.021]),n%3===0&&j.push(l),!p)for(let g=0;g<3;g++){const E=.26+1.26*f()**1.61,R=Array.from({length:23},(C,q)=>{const V=q/22;return a.clone().add(s(.35*V*V+V*(.15*d(V*5+n)+g*.059),-E*V,.16*V*d(V*4+g+n)))});if(L.push(Z(R,.003+f()*.003,26,4)),!g)for(let C=6;C<20;C+=3){const q=R[C].clone().add(s(.055,-.076,.021));L.push(Y(R[C],q,.006,.001,4))}}}B(h,J(t),P)}else if(r===3||r===4){let n=function(a,p){const e=Math.min(5,Math.floor(a*6)),o=a*6-e,[l,g,E]=t[e].map((C,q)=>{const V=t[Math.max(0,e-1)][q],D=t[e+1][q],$=t[Math.min(6,e+2)][q];return C+.5*o*(D-V+o*(2*V-5*C+4*D-$+o*(3*(C-D)+$-V)))}),R=c?1-G(0,.29,a):0;return s(l+R*(.096*O(p)+.161*d(p)**2),g*O(p)+(c?-.057+.084*a:0),E*d(p))};const c=r===4,t=c?[[-.441,.24,.295],[-.345,.369,.33],[-.172,.438,.384],[.076,.42,.36],[.321,.294,.25],[.46,.129,.112],[.59,.058,.047]]:[[-.65,.043,.018],[-.51,.17,.115],[-.35,.2,.151],[-.14,.195,.147],[.16,.174,.115],[.45,.101,.071],[.68,.039,.036]];F.push(K(54,64,(a,p)=>n(a,p*X)));const i=(a,p,e,o)=>K(22,8,(l,g)=>a.clone().lerp(p,l).lerp(e,g*Math.sin(Math.PI*l)**.68).add(s(0,.009*d(l*47)*g,o*g*d(l*3.14))));for(const a of[-1,1]){y(c?-.278:-.437,c?.166:.06,(c?.295:.107)*a,c?.04:.086,a),z.push(K(24,9,(e,o)=>{const l=c?.567+.313*o:.633+.34*o;return s(l-(c?.137:.119)*o*o*(1-e)**2,a*e*((c?.066:.037)+o**1.5*(c?.092:.188)),.01*d(44*e)*o)}));const p=a*(c?.36:.136);if(z.push(i(s(-.12,.038,p),s(.24,-.073,p*.73),s(.39,-.195,p*1.34),.053*a)),!c)for(let e=0;e<13;e++){const o=n(.124+e*.065,a*(2.22+.14*d(e*.9)));o.z+=a*.008,k.push([o,.015]),e%3===0&&a>0&&j.push(o)}}if(z.push(i(s(c?.265:-.035,c?.25:.185,0),s(.54,.054,0),s(.49,c?.292:.37,0),.018)),c){const a=[s(-.24,.31,0),s(-.33,.521,0),s(-.571,.648,0),s(-.717,.527,0)];F.push(Z(a,.009,28)),A(...a[3].toArray(),.033),j.push(a[3]);const p=e=>n(0,e);B(h,K(72,14,(e,o)=>p(e*X).lerp(s(-.121,-.033,0),o)),u(2297362,"ANIMAL",.16)),F.push(Z(Array.from({length:65},(e,o)=>p(o*X/64)),.026,94,6));for(let e=0;e<37;e++){const o=e/37*X,l=p(o),g=l.clone().add(s(-.022,-O(o)*(.056+.069*f()),-d(o)*.066));m.push(Y(l,g,.009,4e-4,5))}}}else if(r===5){F.push(Q(0,.31,0,.384,.61,.39,32));for(const t of[-1,1])L.push(Z([s(.25*t,.02,.16),s(.39*t,-.43,.31),s(.85*t,-1.23,.42),s(1.08*t,-1.86,.15)],.0032,26,4)),y(.247*t,.113,.234,.117,1),z.push(K(27,12,(n,i)=>{const a=d(n*Math.PI);return s(t*(.26+.452*i*a),.35+.364*n+.12*i*a,.08*d(n*4)+.104*i*a)}));const c=(t,n)=>{const i=t*X,a=.31+n*(.134+.448*n)+.048*n*O(i*8);return s(O(i)*a,.072-n*(.87+.16*O(8*i)),d(i)*a)};z.push(K(128,28,c));for(let t=0;t<8;t++){const n=Array.from({length:16},(a,p)=>c(t/8,p/15)),i=n[15].clone().add(s(.08*O(t*.79),-.23,.08*d(t*.79)));n.push(i),F.push(Z(n,.024,23));for(let a=6;a<16;a++)m.push(Y(n[a],n[a].clone().multiply(s(.88,1,.88)),.009,.002,5));j.push(i),k.push([i,.029])}}else{for(let c=0;c<9;c++){const t=c*.136-.52,n=.16-.025*(c-2)**2;F.push(Q(t,n,0,.169,.137-c*.009,.1)),L.push(Z([s(t,n,0),s(t-.16,n-.25,.07),s(t-.37,n-.37,0)],.013))}for(const c of[-1,1])L.push(Z([s(-.51,0,0),s(-1,.1,.21*c),s(-1.46,-.32,.47*c)],.008));j.push(s(-.62,0,0)),A(-.62,0,.07,.064)}return N.length&&(B(h,J(N),u(7373950,"",.66)),B(h,J(T),u(395538,"",.78))),z.length&&B(h,J(z),u(r===5?8464442:7439251,"WEBBING",.34,r===5?.067:.026,.68)),k.length&&ue(h,new Ye(1,12,8),S,k),L.length&&B(h,J(L),_),m.length&&B(h,J(m),b),F.length&&B(h,J(F),I),{root:h,tint:x,type:r,points:j,light(c){P.uniforms.emit.value=c*(r===2?.69:.56),b.uniforms.emit.value=c*(r===0?.54:.42),S.uniforms.emit.value=c*(r===2?.94:r===0?1.34:1.36)+(r===4?.47:0),_.uniforms.emit.value=c*(r===2?.67:.41),I.uniforms.emit.value=c*(r===5?.32:.115)}}}function Gt(w,u,r,M){const h=[0,1,2,3,4,5,6,3,0,3,3,3].map((T,z)=>Ft(w,u.material,T,z)),f=[1280,107,1590,1070,2140,3130,3790,1380,870,1240,1270,1330],x=[-2.45,-4.27,-4.72,-3.2,-1.69,-.4,-1.8,3.1,4.2,.14,.86,-.51],v=[.65,0,.1,-.92,.15,.41,-.49,.22,.8,.27,.34,-.02],P=[],I=ge(523),S=B(w,new Ue(.974,1,100),u.material(3845887,"",0,1,.74));S.visible=!1;const _=Array.from({length:98},()=>s(I()-.5,I()-.5,I()-.5).normalize().multiplyScalar(I()**.56*.57));let b=10,m=10,L=s();function k(T){T&&(T.type===0&&(b=0,S.position.copy(T.root.position),M.note(730)),(T.type===5||T.type===6)&&(m=0,L.copy(T.root.position),M.note(460)))}function j(T){P.length=0;for(let z=0;z<T;z++)P.push({pos:s(4.23+z*.31,-.35+.14*z+.5*d(z*.72),2),tint:z%3?ve:Se});for(const z of h)z.cycle=null,z.root.visible=!1;b=m=10}function F(T,z,A,y,c,t,n,i){const a=n.position,p=G(30,150,A)*(1-G(10100,10700,A));if(h.forEach((e,o)=>{const l=o===1;let g=l?0:Math.max(0,Math.round((A-f[o])/1360));const E=f[o]+g*1360,R=(A-E)/(l?24:102),C=e.root;if(C.visible=Math.abs(R)<7&&p>0,!C.visible)return;e.cycle!==g&&Object.assign(e,{cycle:g,scare:0,attract:0,taken:!1,flashed:!1});const q=(g%2?-1:1)*x[o]+.39*d(z*.64+o),V=R+v[o]+.17*d(z*1.45+o),D=Math.hypot(q-a.x,V-a.y),$=(y>.68||c>5.3)&&D<3.6;$&&(e.scare=1.9),e.scare=Math.max(0,e.scare-T);const pe=!l&&D<3.85&&t<.24&&!e.scare&&!e.taken&&y<.57&&c<3.65;e.attract=Ne(e.attract+T*(pe?.64:-.79));let xe=G(0,1,e.attract);const ye=(1-G(4.7,6.9,Math.abs(R)))*p*(.84+.16*d(z*1.94+o))*(1-.935*t)*(1-G(0,.45,e.scare)),ae=l?0:t+G(0,1.9,e.scare);if(C.position.set(q+Math.tanh((q-a.x)*1.5)*ae*.83,V,-.68-o%4*.6-ae*2),C.position.lerp(a,xe*.69),l&&(C.position.z=-.24),C.position.z=Math.min(.11,C.position.z),C.rotation.set(.19*d(z*.52+o)+.21,.31*d(z*.53+o),.16*O(z*.63+o)),C.scale.setScalar((o>8?.41:e.type===3?.58:1)*(1-.76*xe)),e.light(l?0:ye),e.type===4&&(C.rotation.y+=.35),e.type===5&&(C.rotation.z+=.79+.09*d(z*1.6)),e.taken){C.visible=!1;return}for(const ce of e.points){let H=ce.clone(),de=.52;if(e.type===2){const ie=z*.87+H.x*1.67;de=.06+.85*(.5+.5*O(H.x*4.4-z*3.3+1.3*d(H.x*13)))**4,H.y+=.087*d(ie),H.z+=.152*O(ie*.79)+.066*d(z+H.y*3+H.x),H.x+=.117*d(z*1.14+H.y*2+H.x*.75)}else if(e.type===0){const ie=d(z*2.8+1.7*H.y);H.x*=1+.075*ie,H.z*=1+.075*ie,H.y+=.065*ie}r.add(C.localToWorld(H),e.tint,de*ye,e.type===4?52:21)}e.attract>=1&&(e.taken=!0,P.push({pos:C.position.clone(),tint:e.tint}),k(e),M.note(660+55*(o%5))),!e.flashed&&($||Math.abs(R)<.48&&t<.16)&&((e.type===5||e.type===6)&&(k(e),T||(m=.94)),e.flashed=!0)}),S.visible=b<1.7,S.visible&&(S.scale.setScalar(.29+b*1.97),S.material.uniforms.opacity.value=.8*(1-b/1.7)**2),m<3.4)for(const e of _){const o=e.clone().multiplyScalar(.12+m*1.61).add(L);o.y+=m*.41,r.add(o,ve,(1-m/3.4)*.57,21+m*23)}b+=T,m+=T}function N(T,z,A,y,c){let t=A;P.forEach((n,i)=>{const{tint:a,pos:p}=n,e=Ne((y-1-i*Math.min(.37,5/P.length))/2.7),o=c[Math.floor((i+.42)*c.length/P.length)],l=s(t.x+(i?.31:.84),t.y+(i?.09:.31),2+.26*O(z+i));i>8&&(l.x-=.23),i>14&&(l.y-=.09),l.y+=.1*d(z*1.6-i*.68),e>0&&(l.lerp(o,G(0,1,e)),l.y+=d(e*Math.PI)*(1.3+.65*d(i))),!T&&e===1?p.copy(o):p.lerp(l,1-Math.exp(-T*(e?6:8))),t=p,r.add(p,a,1.57,34),r.add(p,a,.46,83)})}return{reset:j,encounter:F,trail:N,animals:h,trigger:k,glints:P}}const Yt={200:`刚才还看得见红色。
我回头找了两次。
原来会先消失的，也有颜色。`,1e3:`把灯关掉以后，等了一会儿。
有东西慢慢亮起来。
它大概也在等我安静。`,4e3:`今年有几次，朋友问我好不好。
我写了很长一段，又删了。
现在想想，发个「不太好」就够了。`,10909:`到底了。
想了一路，也没想出明年会怎样。
倒是有点想给那个人回个电话。`};function Dt(w){const u=document.createElement("div");u.className="hide-in-immersive",u.style.cssText="position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000",u.innerHTML=`<div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));top:10%;font:400 12px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:#4D6BFE;transition:opacity .65s"></div>
 <div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:calc(84 * var(--vw, 1vw))">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(calc(6 * var(--vw, 1vw)),var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`,w.ui.append(u);const[r,M,h,f]=u.children,[x,v]=M.children;let P=0,I=0,S=0,_=0,b=!1,m=-1,L=0;function k(){v.style.opacity=+b,v.style.transform=b?"none":"translateY(5px)",v.style.display=b?"block":"none"}x.onclick=()=>{b=!b,S=b?17:5,k()};function j(N,T){P=8,S=0,L=N,b=!1,k(),x.textContent="已深度思考（用时 "+Math.max(1,Math.round(T))+" 秒）",v.textContent=Yt[N],h.textContent=N===10909?"奋斗者号　2020.11.10":""}function F(N,T=5){f.textContent=N,I=T}return{think:j,tell:F,reset(){P=I=S=_=0,L=0},update(N,T,z){P-=N,I-=N,S-=N,_+=N;const A=Math.round(T);A!==m&&(m=A,_=0,r.textContent="−"+String(A).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" m"),r.style.opacity=z?_>6&&A!==10909?.36:1:0;const y=z&&(P>0||S>0);M.style.opacity=+y,x.style.pointerEvents=y?"auto":"none",h.style.opacity=+(y&&L===10909),f.style.opacity=+(z&&I>0&&!(y&&b))}}}function Ut(w,u,r,M){const{canvas:h}=w,f=new Map;let x=null,v=!1,P=0,I=0;function S(k){!u()||k.button>0||k.clientX>innerWidth-w.reserved.r&&k.clientY>innerHeight-w.reserved.r||(f.set(k.pointerId,{x:k.clientX,start:k.clientX,y:k.clientY,time:k.timeStamp,moved:!1}),f.size===2&&(v=!0,x=null,I=0),h.hasPointerCapture(k.pointerId)===!1&&k.isTrusted&&h.setPointerCapture(k.pointerId))}function _(k){const j=f.get(k.pointerId);!j||v||(Math.hypot(k.clientX-j.start,k.clientY-j.y)>7&&(j.moved=!0),j.moved&&(P+=(k.clientX-j.x)*13/innerWidth),j.x=k.clientX)}function b(){f.clear(),v=!1,I=0,x=null,P=0}function m(k){const j=f.get(k.pointerId);j&&(f.delete(k.pointerId),v?(f.size===1&&k.timeStamp-j.time<370&&M(),f.size||(v=!1)):!j.moved&&k.timeStamp-j.time<300&&(x&&k.timeStamp-x.timeStamp<330?(x=null,M()):x=k),I=0)}const L={pointerdown:S,pointermove:_,pointerup:m,pointercancel:b,lostpointercapture:k=>{f.has(k.pointerId)&&b()}};for(const[k,j]of Object.entries(L))h.addEventListener(k,j);return{cancel:b,dispose(){for(const[k,j]of Object.entries(L))h.removeEventListener(k,j)},read(k){x&&performance.now()-x.timeStamp>335&&(r(x.clientX,x.clientY),x=null),I=f.size===1&&!v&&![...f.values()][0].moved?I+k:0;const F=P;return P=0,{change:F,hold:Math.max(0,I-.21)}}}}function Xt(w){let u,r,M,h,f,x,v,P,I,S,_,b;const m=[],L=new Set;function k(A,y=1){const c=u.createGain();return c.gain.value=y,c.connect(A),m.push(c),c}function j(A){return L.add(A),A.onended=()=>{L.delete(A),A.disconnect()},A}function F(){if(u||!w.unlocked)return;u=w.context,S=k(w.bus("ambience")),I=k(w.bus("music")),P=k(w.bus("sfx")),x=u.createDelay(3),x.delayTime.value=1.32,m.push(x),v=k(x,.49),x.connect(I);const A=u.createBiquadFilter();A.frequency.value=640,m.push(A),x.connect(A),A.connect(k(x,.56));const y=u.createBuffer(1,u.sampleRate*7,u.sampleRate),c=y.getChannelData(0);let t=0;for(let a=0;a<c.length;a++)t=.67*t+.33*(Math.random()-.5),c[a]=t;const n=j(u.createBufferSource());n.buffer=y,n.loop=!0,M=u.createBiquadFilter(),M.frequency.value=1540,m.push(M),r=k(S,0),n.connect(M).connect(r),n.start(),h=k(S,0),f=j(u.createOscillator()),f.type="triangle",f.connect(h),f.start();const i=j(u.createBufferSource());i.buffer=y,i.loop=!0,i.playbackRate.value=.83,b=u.createBiquadFilter(),b.type="bandpass",b.Q.value=.8,b.frequency.value=300,m.push(b),_=k(P,0),i.connect(b).connect(_),i.start()}function N(A,y,c,t,n=0,i=.016,a=!1){if(!u)return;const p=j(u.createOscillator()),e=u.createGain(),o=u.currentTime+n;p.frequency.setValueAtTime(A,o),p.frequency.exponentialRampToValueAtTime(y,o+c*.82),e.gain.setValueAtTime(1e-5,o),e.gain.linearRampToValueAtTime(t,o+i),e.gain.exponentialRampToValueAtTime(1e-5,o+c),p.connect(e),e.connect(a?I:P),e.connect(v),p.start(o),p.stop(o+c+.03)}function T(A=1){for(const[y,c,t,n]of[[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]])for(const[i,a]of[[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]])N(c*i,t*i,n,a*A,y,.68+i*.09,!0)}function z(A,y,c,t=0){if(F(),!u)return;const n=u.currentTime;M.frequency.setTargetAtTime(2120-1940*y,n,.14),r.gain.setTargetAtTime((.28-.12*y)*(.78+.2*Math.sin(A*1.22)+.13*Math.cos(A*.61)),n,.23),h.gain.setTargetAtTime((.004+.026*c+.02*t)*y,n,.15),f.frequency.setTargetAtTime(48+c*34+t*22+1.2*Math.sin(A*11),n,.13),_.gain.setTargetAtTime(.62*t*t*y,n,.08),b.frequency.setTargetAtTime(260+900*t,n,.1)}return{update:z,whale:T,note(A){N(A,A*1.001,1.2,.024),N(A*2.01,A*2,1.5,.006)},ping(){N(1060,822,2.33,.072),N(533,412,1.84,.03)},dip(){N(147,36,2.2,.18,0,.09)},pause(A){if(u)for(const y of[S,P,I])y.gain.setTargetAtTime(+!A,u.currentTime,.05)},dispose(){for(const A of L)A.stop(),A.disconnect();for(const A of m)A.disconnect()}}}const Be=`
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
`,Fe=`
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
`,Ht=`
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
`,Kt=`
varying vec3 wp;
void main(){
 vec3 p=position;
 p.y=surface+.13*sin(p.x*.85+p.z*.53+t*1.22)+.054*sin(p.z*2.1-p.x*.62-t*1.7)
  +.085*sin(p.x*.42-p.z*1.31+t*.91)+.15*(n(p.xz*1.5+t*.4)-.5);
 wp=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Zt=`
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
`,Jt=`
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
 // 座头鲸的游法：头部几乎不动，从胸鳍后开始弯，尾柄和尾叶摆幅最大且相位滞后；
 // 一阵有力的划水之后滑行一段，节奏会快慢变化
 float x=p.x+flex;
 float k=smoothstep(-1.2,7.6,x);
 float bout=.45+.55*smoothstep(-.35,.55,sin(t*.37+1.));
 float phase=t*1.24+.9*sin(t*.37)-x*.5;
 float bend=(.012+k*k*1.75)*bout;
 float head=(1.-smoothstep(-7.,-2.,x))*.09*bout;
 p.y+=bend*sin(phase)-head*sin(phase+.6);
 p.z+=(.05+.36*k*k)*sin(.61*t-.38*x);
 norm.x+=.42*bend*cos(phase)*norm.y;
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
`,Qt=`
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
`;function $t(w,u){const r=ge(123),M=Uint8Array.from({length:256*256*4},()=>r()*256),h=new bt(M,256,256);h.wrapS=h.wrapT=wt,h.magFilter=h.minFilter=Ve,h.needsUpdate=!0;const f=w.quality==="low",x={};for(const[y,c]of Object.entries({t:0,depthM:0,wet:0,lamp:0,pulse:-10,surface:0,drift:0,ending:0,source:s(),axis:s(),origin:s(),vent:s(),noiseMap:h,scalePx:1,viewport:new Mt,behind:null}))x[y]={value:c};function v(y,c,t={}){return new Nt({uniforms:{...x},vertexShader:Be+y,fragmentShader:Be+c,side:Pt,...t})}function P(y,c="",t=.26,n=0,i=1){const a={TAU:"6.2831853"};c.split(" ").filter(Boolean).forEach(e=>a[e]=1);const p=v(Jt,Qt,{defines:a,transparent:i<1,depthWrite:i>=1});for(const[e,o]of Object.entries({dye:new Xe(y).convertLinearToSRGB(),gloss:t,emit:n,opacity:i,flex:0}))p.uniforms[e]={value:o};return p.forceSinglePass=!0,p}const I=B(u,new we(2,2),v(`
 varying vec3 ray;
 void main(){
 vec2 p=position.xy;
 ray=vec3(p.x/projectionMatrix[0][0],p.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
 gl_Position=vec4(p,1.,1.);
 }`,Fe+Ht,{depthWrite:!1}));I.frustumCulled=!1,I.renderOrder=-100;const S=new Oe,_=new we(2,2,f?124:200,f?116:178),b=_.attributes.position;for(let y=0;y<b.count;y++){const c=b.getX(y),t=b.getY(y);b.setXYZ(y,c*(17+120*c**4),0,12-t*(19+162*t**4))}const m=B(S,_,v(Kt,Fe+Zt));m.frustumCulled=!1;const L=new Oe,k=new zt(-1,1,1,-1,0,1),j=B(L,new we(2,2),v(`varying vec2 st;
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
 }`,{defines:f?{LOW:1}:{}})),F=new Tt(1,1,{samples:0});F.depthTexture=new At(1,1,kt),Object.assign(j.material.uniforms,{frame:{value:F.texture},zBuffer:{value:F.depthTexture},eyeToWorld:{value:null},invProj:{value:null}});const N=w.renderer,T={calls:0,triangles:0};function z(){var t;const{width:y,height:c}=N.domElement;F.setSize(y,c),x.viewport.value.set(y,c),x.scalePx.value=N.getPixelRatio(),(t=x.behind.value)==null||t.dispose(),x.behind.value=new Lt(y,c),x.behind.value.magFilter=x.behind.value.minFilter=Ve}function A(y){const c=N.getRenderTarget(),t=N.autoClear;N.setRenderTarget(F),N.render(u,y),T.calls=N.info.render.calls+1,T.triangles=N.info.render.triangles+2,x.surface.value<27&&(N.copyFramebufferToTexture(x.behind.value),N.autoClear=!1,N.render(S,y),T.calls+=N.info.render.calls,T.triangles+=N.info.render.triangles,N.autoClear=t),j.material.uniforms.eyeToWorld.value=y.matrixWorld,j.material.uniforms.invProj.value=y.projectionMatrixInverse,N.setRenderTarget(c),N.render(L,k)}return{u:x,material:P,shader:v,draw:A,resize:z,metrics:T,dispose(){const y=new Set([F,h,x.behind.value]);for(const c of[u,S,L])c.traverse(t=>{t.isInstancedMesh&&y.add(t),t.geometry&&y.add(t.geometry),t.material&&y.add(t.material)});y.forEach(c=>c==null?void 0:c.dispose())}}}function eo(w,{material:u}){const r=se(w),M=ge(64),h=[[-7.65,.11,.1,.01],[-7.57,.27,-.17,.55],[-7.21,.39,-.51,.92],[-6.5,.57,-.86,1.2],[-5.32,.93,-1.23,1.39],[-4.18,1.22,-1.47,1.53],[-3,1.38,-1.58,1.61],[-1.7,1.42,-1.56,1.56],[.2,1.27,-1.26,1.29],[2,1.05,-.91,.93],[3.56,.94,-.56,.64],[4.22,.84,-.49,.56],[5.6,.55,-.24,.39],[6.72,.44,-.056,.26],[7.3,.34,.02,.31],[7.74,.19,.17,.05]];function f(T){const z=T*(h.length-1),A=Math.min(h.length-2,Math.floor(z)),y=z-A;return h[A].map((c,t)=>{const n=h[Math.max(0,A-1)][t],i=h[A+1][t],a=h[Math.min(A+2,h.length-1)][t];return c+.5*y*(i-n+y*(2*n-5*c+4*i-a+y*(-n+3*c-3*i+a)))})}function x(T,z){const[A,y,c,t]=f(T),n=z*X,i=1+.011*d(n*40)*G(.58,.3,T)*G(0,-.2,O(n));return s(A,(y+c)*.5+(y-c)*.5*O(n)*i,t*d(n)*i)}const v=u(3752267,"WHALE SKIN",.49),P=u(3490130,"WHALE",.46),I=u(593944,"WHALE",.58),S=u(10332322,"WHALE",.22);B(r,K(135,208,x),v);const _=[],b=[],m=[],L=[],k=[],j=[],F=[];function N(T,z){m.push(Q(...T.toArray(),z,z*.85,z,10));for(let A=0;A<5;A++){const y=T.clone().add(s(M()-.5,M()-.5,M()-.5).normalize().multiplyScalar(z*.94));L.push([y,z*(.18+M()*.31),[M()*4,M()*3,0]])}}for(const T of[-1,1]){const z=(e,o)=>x(e,T*o),A=e=>.237+.06*G(.05,.25,e)-.063*G(.25,.36,e),y=Array.from({length:46},(e,o)=>{const l=.004+o*.0075;return z(l,A(l))});k.push(Z(y,.034,60)),m.push(Z(y.map(e=>e.clone().add(s(0,-.082,0))),.089,60));for(let e=0;e<14;e++){const o=.058+e*.017;N(z(o,A(o)+.046+M()*.021),.065+M()*.085),e%2&&N(z(o,.12+M()*.05),.064)}const c=z(.352,.271);m.push(Q(...c.toArray(),.29,.132,.081)),j.push(Q(c.x-.025,c.y,c.z+T*.069,.127,.079,.054)),F.push(Q(c.x-.06,c.y+.022,c.z+T*.119,.018));for(let e=0;e<12;e++){const o=.24+M()*.41,l=.12+M()*.119,g=.006+M()*.017,E=.012+M()*.042;for(let R=0;R<(e%3?1:3);R++)b.push(K(12,2,(C,q)=>z(o+g*C+R*.003,l+E*C+.0029*d(C*5+e)+(q-.5)*.0022*d(Math.PI*C)).multiply(s(1,1.003,1.003))))}const t=se(r,-2.24,-.39,T*1.33),n=(e,o)=>{const l=o*X,g=Math.pow(Math.max(2e-5,d(Math.PI*(e*.84+.16))),.57);return s(3.48*e-(.59+.045*d(58*e))*g*O(l),-1.72*e-.42*d(e*3.6)+.16*d(l)*g,T*3.49*e)},i=u(6649471,"WHALE FIN",.27);i.uniforms.flex.value=-2.24,B(t,K(55,24,n),i);const a=[];for(let e=1;e<14;e++){const o=n(e/15,0),l=.031+.04*M();a.push(Q(...o.toArray(),l*1.2,l*.76,l,9));for(let g=0;g<3;g++){const E=o.clone().add(s(-l*.48,l*.47,l*(M()-.5)));a.push(Y(E,E.clone().add(s(-.038,.034,T*.012)),l*.42,l*.24,7))}}const p=u(9607568,"WHALE",.22);p.uniforms.flex.value=-2.24,B(t,J(a),p),_.push(t),B(r,K(48,22,(e,o)=>{const l=o*X,g=.66*Math.pow(1-e,.53)*(1+.46*d(e*4.4));return s(7.28+.92*e+.57*e*e+O(l)*g+.29*Math.exp(-e*22)+.025*d(e*74),.17+.23*e+.47*e*e+.18*d(l)*(1-e)+O(l)*.13,T*e*3.18)}),P)}for(let T=0;T<8;T++)N(x(.126+T*.025,0),.064);return B(r,K(22,12,(T,z)=>s(3.25+1.37*T+(1-T)*O(z*X)*.94,.7+.83*T,.28*(1-T)*d(z*X))),P),B(r,J(m),P),B(r,J([...k,...j]),I),B(r,J([...b,...F]),S),ue(r,new Ee(.67,1,1.1,7),S,L),{root:r,animate(T,z){const A=.45+.55*fe.smoothstep(d(T*.37+1),-.35,.55);_.forEach((y,c)=>{const t=d(T*.62+.9*d(T*.37)+c*.5);y.rotation.x=(c?1:-1)*((.08+.2*A)*t+z*.24+.06),y.rotation.z=(.05+.12*A)*O(T*.62+c*.5),y.rotation.y=(c?-1:1)*.06*t})}}}function to(w,{material:u}){const r=se(w),M=[],h=[],f=[],x=[],v=[],P=[],I=[],S=[],_=(t,n,i,a,p,e,o=.03)=>new St(a,p,e,1,o).translate(t,n,i),b=(t,n,i,a,p)=>new jt(a,p,6,32).rotateY(Math.PI/2).translate(t,n,i),m=(t,n,i,a)=>t.push(Y(s(...n),s(...i),a)),L=u(1515302,"METAL RUBBER",.26),k=u(7831689,"METAL",.94),j=u(13430271,"METAL",.72),F=u(16741690,"METAL",.6),N=[[-2.97,.96,.73,.46],[-2.78,1.08,.72,.65],[-2.09,1.22,.7,.75],[-1.25,1.31,.14,1.31],[-.32,1.36,.1,1.36],[.67,1.36,.1,1.36],[1.66,1.34,.13,1.32],[2.62,1.22,.19,1.2],[3.52,1.01,.26,1.03],[4.26,.71,.29,.76],[4.46,.53,.3,.57]];function T(t,n,i,a=0){const[,p,e,o]=N[t],[l,g,E,R]=N[t+1],C=q=>Math.sign(q)*Math.abs(q)**.55;return s(fe.lerp(N[t][0],l,n),fe.lerp(e,E,n)+(fe.lerp(o,R,n)+a)*C(O(i)),(fe.lerp(p,g,n)+a)*C(d(i)))}for(let t=0;t<N.length-1;t++){x.push(K(1,48,(n,i)=>T(t,n,X*i,-.009)));for(const n of[-1,1]){const i=[0,.77,1.51,2.14,Math.PI];for(let a=0;a<4;a++){const p=i[a],e=i[a+1];if((a===0&&t<9?h:M).push(K(1,9,(l,g)=>T(t,.006+.988*l,n*(p+.0023+g*(e-p-.0046))))),a===1||a===2)for(const l of[.075,.925]){const g=T(t,l,n*(p+.063),.001);v.push(Q(...g.toArray(),.018,.018,.018,7))}}}}for(const[t,n]of[[0,0],[9,1]])M.push(K(2,56,(i,a)=>{const p=T(t,n,X*a),e=N[t+n][2];return s(p.x+(n?1:-1)*.13*(1-i*i),e+(p.y-e)*i,p.z*i)}));M.push(Q(-2.02,-.13,0,1.2,1.21,1.195,48));for(const t of[-1,0,1]){const n=t*1.04,i=a=>a.rotateY(n).translate(-2.02,-.13,0);x.push(i(Y(s(-1.14,0,0),s(-1.223,0,0),.293,.247,32)),i(b(-1.24,0,0,.168,.042))),f.push(i(b(-1.226,0,0,.232,.033))),P.push(i(Q(-1.236,0,0,.037,.155,.155,24)));for(let a=0;a<10;a++)v.push(i(Q(-1.258,.23*O(a*X/10),.23*d(a*X/10),.014,.014,.014,6)))}m(f,[-3.37,.57,-1.26],[-3.37,.57,1.26],.044);for(const t of[-1,1]){m(f,[-2.89,.78,.76*t],[-3.37,.57,1.19*t],.046);for(const n of[.244,.757,1.25]){const i=se(r,-3.37,.57,n*t),a=n===.757?.145:.107;S.push(i),B(i,J([Y(s(-.315,0,0),s(0,0,0),a,a,20),b(-.31,0,0,a,.014)]),k),B(i,J([Y(s(-.362,0,0),s(-.312,0,0),a,a,20),b(-.085,0,0,a,.014)]),L),B(i,Y(s(-.366,0,0),s(-.362,0,0),a*.82,a*.82,24),j)}}f.push(Y(s(-3,.95,0),s(-3.41,.95,0),.09),Y(s(-3.41,.89,0),s(-3.41,1.18,0),.066)),x.push(Q(-3.41,1.2,0,.184),Y(s(-3.47,1.2,0),s(-3.66,1.2,0),.128)),f.push(b(-3.66,1.2,0,.108,.018)),v.push(Q(-3.66,1.2,0,.025,.085,.085));function z(t,n,i,a){const p=se(r,t,n,i),e=a?.39:.51;a&&(p.rotation.z=Math.PI/2),B(p,J([b(-.28,0,0,e,.043),b(.28,0,0,e,.043),new Ee(e,e,.56,32,1,!0).rotateZ(Math.PI/2),Y(s(-.24,0,0),s(.24,0,0),.109)]),k);const o=[];for(let g=0;g<4;g++)o.push(Y(s(.214,0,0),s(.214,e,0),.019).rotateX(g*X/4));B(p,J(o),L);const l=Array.from({length:6},(g,E)=>Q(0,e*.51,0,.035,e*.412,e*.141,10).rotateY(.55).rotateX(E*X/6));I.push(B(p,J(l),k))}for(const t of[-1,1]){z(4.18,.03,1.35*t,!1),z(1.34,.05,1.855*t,!0);for(const o of[1.13,1.55,4.03,4.29])m(f,[o,.04,(o>3?.58:1.21)*t],[o,.04,(o>3?.9:1.55)*t],.055);const n=.95*t;x.push(_(.18,-1.71,n,7.77,.15,.19),_(.21,-1.33,n,7.52,.16,.15));for(let o=-2;o<=3;o++)m(f,[o,-1.69,n],[o,-.68,n*.8],.052),o<3&&f.push(Y(s(o,-1.47,n*.72),s(o+.93,-1.47,n*.72),.142));for(const o of[-1.5,.42,2.13]){const l=o>2?1.24:1.43;f.push(Z([s(o,l-.31,.7*t),s(o,l+.12,.7*t),s(o+.6,l+.12,.7*t),s(o+.6,l-.33,.7*t)],.028))}for(let o=0;o<7;o++)x.push(_(2.67+o*.095,.56,(1.207-o*.021)*t,.053,.24,.059));const i=s(-2.67,-1.14,1.24*t),a=s(-3.35,-.35,1.35*t),p=s(-4.21,-.84,1.22*t),e=s(-4.57,-.81,1.16*t);f.push(Y(s(-2.5,-1.32,n),i,.132));for(const[o,l]of[[i,a],[a,p],[p,e]]){const g=o.clone().lerp(l,.65);f.push(Y(o,l,.082)),x.push(Y(o,g,.119),Q(...o.toArray(),.153)),h.push(Y(o.clone().lerp(l,.46),g,.123));for(const E of[-1,1])f.push(Y(o.clone().add(s(0,0,E*.11)),o.clone().add(s(0,0,E*.174)),.087))}x.push(Z([i,a,p,e].map((o,l)=>o.clone().add(s(0,l===1?.23:.04,.14*t))),.035));for(const o of[-1,1])f.push(Z([e,s(-4.69,-.81+o*.139,1.16*t),s(-4.9,-.81+o*.072,1.16*t)],.033));m(f,[-3.45,-1.65,n],[-5.16,-1.65,.87*t],.056)}for(const t of[-1.61,-1.04]){for(const n of[-5.17,-3.63])m(f,[n,t,-.88],[n,t,.88],.039);for(const n of[-.88,.88])m(f,[-5.17,t,n],[-3.63,t,n],.039)}for(let t=0;t<=14;t++){const n=(t/7-1)*.88;for(const i of[-5.17,-3.63])m(f,[i,-1.61,n],[i,-1.04,n],.013);m(f,[-5.17,-1.61,n],[-3.63,-1.61,n],.014);for(const i of[-1,1])m(f,[-5.17+.11*t,-1.61,.88*i],[-5.17+.11*t,-1.04,.88*i],.012)}for(const t of[-.46,0,.46])x.push(Y(s(-4.16,-1.59,t),s(-4.16,-1.07,t),.179)),f.push(Y(s(-4.16,-1.07,t),s(-4.16,-1.01,t),.189));h.push(Y(s(-.39,1.4,0),s(-.39,1.78,0),.58,.5,28)),x.push(Y(s(-.39,1.78,0),s(-.39,1.84,0),.515,.51,28));for(const[t,n]of[[1.94,2.38],[2.7,2.01]])f.push(Y(s(t,1.16,0),s(t,n,0),.045,.027)),x.push(Y(s(t,1.28,0),s(t,1.59,0),.081));B(r,Q(1.94,2.41,0,.065,.094,.065),F);for(const[t,n]of[[M,u(14409946,"PAINT",.36)],[h,u(15557410,"PAINT",.37)],[x,L],[f,k],[v,u(3160385,"METAL",.47)],[P,u(2570056,"METAL GLASS",.73,1)]])B(r,J(t),n);const A=s(-1,0,0),y=s(),c=new De;return{root:r,animate(t,n,i,a){j.uniforms.emit.value=n*1.75;const p=Math.exp(-Math.pow((t%3.2-.24)*15,2));F.uniforms.emit.value=.24+p*2,a.add(r.localToWorld(s(1.94,2.41,0)),[1,.34,.09],p,48),y.copy(i).applyQuaternion(c.copy(r.quaternion).invert()),y.x=Math.min(y.x,-.76*Math.hypot(y.y,y.z)),y.normalize(),S.forEach(e=>{e.quaternion.setFromUnitVectors(A,y),a.add(e.localToWorld(s(-.37,0,0)),[.65,.85,1],n*.46,34)}),I.forEach((e,o)=>e.rotation.x=t*(o%2?6:-6))}}}const ne=10909,oo={seabed:ne,chain:1590,prism:107,prismOff:107,angler:2140,lantern:1070,squid:3130,sounding:5250,echo:270,backlit:270,bow:42,aft:42,skin:270,comb:107,sub:12,cloud:3130,thought:4e3,landing:ne,reverse:ne,surface:0,entry:0,water:2,sun:9,whale:14,twilight:270,midnight:1280,dark:1280,jelly:1280,sonar:1280,trail:2960,fall:5250,vent:ne,tree:ne},co={id:"deepseek",supportsPreview:!0,async mount(w){w.progress(.1);const u=new Oe,r=new Ct(43,1,.04,260);let M=null;const h=$t(w,u),{u:f}=h,x=eo(u,h),v=to(u,h),P=w.params;let I=0,S=!1,_=w.mode==="preview",b=P.get("act")||"",m=0,L=0,k=0,j=_?0:1,F=!1,N=!1,T=1,z=!0,A=0,y=0,c=0,t=0,n=-10,i=0,a=0;const p=s(),e=s(),o=_t(u,h,w.quality),l=Rt(u,h,640),g=Xt(w.audio),E=Dt(w);w.progress(.48);const R=Vt(u,h,l,o.smoke,w.quality==="low"),C=Gt(u,h,l,g);let q=-1,V=!1,D=0,$=!1,pe=!1,xe=27,ye=!1;const ae={},ce=(W,ee,U)=>(ae[W]||(ae[W]=qt(w.ui,{id:"deepseek."+W,delay:.3,...ee()})),U&&ae[W].done(),ae[W]);M=Et(w,{enabled:()=>_||q>=0,yaw:1.4,pitch:[-.3,.5],zoom:[.5,1.8]});const H=new Ge(new Ue(.985,1.015,240),h.shader("varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying float r;void main(){
     float delta=abs(r-1.)/max(fwidth(r),.0001);
     gl_FragColor=vec4(.36,.79,.92,(.38*exp(-delta*delta*1.8)+.048*exp(-delta*.42))*(1.-smoothstep(4.,15.,pulse)));
    }`,{transparent:!0,depthWrite:!1,side:He}));u.add(H);const de=Ut(w,()=>!_&&!F,qe,ie);function ie(){z=!z,g.note(z?523:392),w.haptic(7)}function qe(W,ee){n=0,f.origin.value.copy(v.root.position),g.ping(),ye=!0;const U=new It;U.setFromCamera({x:W/innerWidth*2-1,y:1-ee/innerHeight*2},r),x.root.visible&&U.intersectObject(x.root,!0).length&&(t=1);for(const le of C.animals)le.root.visible&&U.intersectObject(le.root,!0).length&&C.trigger(le)}function We(W){b=W,S=!1,m=fe.clamp(oo[b]??(Number(b)||0),0,ne),j=_?0:b==="entry"?.49:1,z=!["seabed","prismOff","chain","backlit","echo","sounding","dark","jelly","trail","tree"].includes(b),P.has("lamp")&&(z=P.get("lamp")!=="0"),b==="cloud"&&(z=!1),T=+z,c=0,A=0,i=0,a=0,D=0,E.reset(),q=m===ne?b==="tree"?11:b==="vent"||b==="reverse"?0:1:-1,k=0,y=m*.008,n={sonar:9.12,seabed:8.8,sounding:9.1,echo:10.5}[b]??-10,C.reset(Number(P.get("lights"))||(b==="trail"?11:b==="tree"?15:0)),(b==="thought"||b==="landing"||b==="10909"||[4e3,1e3,200].includes(m))&&E.think(m,Math.round(m/144)),n>=0&&f.origin.value.set(3.3,b==="seabed"?-3.045:-.78,b==="seabed"?2.1:1.9),P.has("time")&&(L=Number(P.get("time")),N=!0)}We(_?"surface":P.get("depth")||b);function Ke(W,ee){S=!1,r.aspect=W/ee,h.resize()}function Me(W=0,ee=!0){const U=j,le=G(.34,.52,U),ze=d(Math.PI*U),re=Ne((1.54-r.aspect)/1.12),Je=12+re*7,Qe=.059*d(L*1.25),$e=-1.71+U*4.5+Math.min(35,m*.83),Te=G(550,760,m);r.fov=43+re*24+ze*15,r.position.set(0,Qe,Je),p.set(0,-1.2+U*1.42+ze*4,0);const te=v.root,me=x.root,et=(3.3+A)*(1-.48*re);te.position.set(et,-1.76+.98*U+.087*d(L*1.3),1.9);const Pe=fe.clamp(a/3,-1,1);te.rotation.set(.067*O(L)+.03*Math.abs(Pe),.21+.035*d(L*.47)-.16*Pe,.052*d(L*1.25)+.06*c+.09*Pe),te.scale.setScalar(.37+.025*U);const he=G(10740,ne,m);he>0&&(p.y-=.71*he,r.position.y+=.63*he,te.position.lerp(e.set(3.3*(1-.33*re),-3.75+1.785*.395,2.1),he),te.rotation.x*=1-he,te.rotation.z*=1-he);const Re=L%32,tt=1-G(2.3,8,Re)+G(26,32,Re);me.visible=m<850;const Le=oe=>s(-4.75+2.23*U+.71*O(oe*.31)+.55*d(oe*.17)-Te*4,(-6.2+4.07*tt)*(1-U)+U*(.83+.39*d(.66*oe)+.22*d(oe*.23))+Te*10,-15+8.9*U-Te*9+.6*d(oe*.21));me.position.copy(Le(L));const je=Le(L+.6).sub(me.position),ot=me.position.clone().sub(Le(L-.6)),nt=Math.atan2(je.y,4.6),st=Math.atan2(je.z,4.6),at=Math.atan2(je.z-ot.z,4.6);me.rotation.set(-.16*U+.5*at*U+.03*d(.64*L),-.29*U+.8*st,U*(.045-Te*.61)-(1-U)*.14-.9*nt),x.animate(L,d(t*Math.PI)),f.source.value.copy(te.localToWorld(s(-3.37,.57,0)));const it=G(75,225,m)*(1-G(505,720,m));f.axis.value.set(-1,-.18+.14*d(.67*L),-.62).normalize(),f.axis.value.lerp(e.set(Math.min(f.source.value.x-5.5,-6.75+2.45*d(.74*L)),.3+.76*d(.88*L),-4.2).sub(f.source.value).normalize(),it).normalize();const rt=G(70,95,m)*(1-G(126,159,m));if(f.axis.value.lerp(e.set(Math.min(-4.03,f.source.value.x-3.4),(m-107)/24,-.24).sub(f.source.value).normalize(),rt).normalize(),b==="whale"&&(r.position.set(-5,.5,2.3),p.set(-6.6,.53,-5),r.fov=38),b==="water"&&(r.position.set(0,0,12),p.set(-3,10,5),r.fov=74),["sub","bow","aft"].includes(b)){const oe={sub:[-3.8,1.28,4.3],bow:[-5.55,.21,1.21],aft:[4.75,1.56,3.42]}[b];r.position.copy(te.localToWorld(s(...oe).divideScalar(te.scale.x))),p.copy(te.position),r.fov=30}b==="seabed"&&(r.position.set(3,6.4,10),p.set(.08,-1.46,-.23),r.fov=51),b==="sounding"&&(r.position.set(1.8,2.3,11),p.set(-.68,-1.05,-1.2)),b==="skin"&&(r.position.set(-5.4,-.16,2.93),p.set(-5.9,.58,-4.2),r.fov=37),b==="vent"&&(r.position.set(.4,2.35,4.84),p.set(-1.65,2.01,-1.5),r.fov=43,f.axis.value.set(-1,.56,-.64).normalize()),b==="reverse"&&(r.position.set(-7,1,8),p.set(-1,0,0)),b==="jelly"&&(r.position.set(-2,1.25,3.4),p.set(-2.12,.42,-.72),r.fov=37),f.axis.value.lerp(e.set(-1,-.26,-.54).normalize(),G(4800,5100,m)*(1-G(5500,5910,m))).normalize(),m>10200&&b!=="vent"&&f.axis.value.lerp(e.set(-1,.55,-.8).normalize(),G(10200,10800,m)).normalize(),r.aspect<1&&["skin","jelly","sub","aft","bow","whale"].includes(b)&&(r.fov=82),r.lookAt(p),r.updateProjectionMatrix();for(const[oe,be]of Object.entries({t:L,depthM:m,surface:$e,wet:le,lamp:T*U,drift:y,pulse:n}))f[oe].value=be;if(o.update(me,U),R.update(m,q,y,L),!_){C.encounter(W,L,m,c,D,T,te);const oe={chain:[2,5.42],prism:[1,2.95],prismOff:[1,2.95],angler:[4,2.89],lantern:[3,1.63],squid:[5,4.89]}[b];if(Array.isArray(oe)){const[be,Ce]=oe;p.copy(C.animals[be].root.position),r.position.copy(p).add(s(-Ce*(be===4?.62:.24),Ce*.1,Ce)),r.fov=re>.5?87:40,r.lookAt(p),r.updateProjectionMatrix(),be>=3&&f.axis.value.subVectors(p,f.source.value).normalize()}C.trail(W,L,te.position,q,R.targets)}v.animate(L,T*U,f.axis.value,l),H.visible=n>0&&n<16,H.visible&&(H.position.copy(f.origin.value),H.scale.setScalar(n),H.quaternion.copy(r.quaternion)),l.commit(),E.update(W,m,!_&&j>.81&&!["water","whale","jelly","vent","sub","reverse","bow","aft","skin","chain","prism","prismOff","angler","lantern","squid"].includes(b)),M.apply(r,p),ee&&h.draw(r)}function _e(W){const{change:ee,hold:U}=de.read(W),le=m;if(q<0){D=Math.max(Math.abs(ee)/Math.max(W,.016),D*Math.exp(-W*5)),i=fe.clamp(i+ee,-9.35+8.47*G(10220,10650,m),2.8),a+=((i-A)*9-a*5.2)*W,A+=a*W,c=U>0?.19+.81*G(.07,1.8,U):0;const ze=17+G(0,175,m)*63+G(220,1250,m)*134;m=Math.min(ne,m+c*ze*W),y+=c*W*1.79;for(const re of[200,1e3,4e3,ne])le<re&&m>=re&&E.think(re,k);le<550&&m>=550&&g.whale(),m>=1e3&&!pe&&k>0&&m<1140&&z&&(pe=!0,ce("lamp",()=>({gesture:"double-tap",at:{x:.5,y:.5},text:"双击关灯，等它们靠近"}))),m>1500&&(xe-=W)<0&&(g.whale(.21),xe=34),m>=ne&&(q=0)}q>=0&&(c=0,A*=Math.exp(-W*1.6),b!=="vent"&&b!=="reverse"&&(q+=W),q>2&&q-W<=2&&g.whale(.7),q>3&&q-W<=3&&(z=!1),q>=8.8&&!V&&b!=="tree"&&(V=!0,g.note(880),w.complete({id:"marine-snow",name:"一粒海雪",desc:"从海面落了很多年，才到达这里"}))),n>=0&&n<32&&(n+=W*5.9),t=Math.max(0,t-W/.85),T+=(+z-T)*(1-Math.exp(-W*4))}function Ze(W){if(!F&&!(N&&S)){if(_&&!N){if(I+=W,I<1/32)return;W=I,I=0}if(N&&(W=0,S=!0),L+=W,g.update(L,G(.29,.62,j),c,Math.min(1,Math.abs(a)/2.6)),!_&&b!=="entry"){const ee=j;j=Math.min(1,j+W/4.3),ee<.4&&j>=.4&&g.dip(),j>=.96&&(k+=W,_e(W),!$&&m===0&&k>.7&&($=!0,ce("dive",()=>({gesture:"hold",at:{x:.5,y:.55},text:"按住，下潜"}))),$&&(ce("dive",()=>({}),m>25),m>25&&ce("steer",()=>({gesture:"drag-x",at:{x:.5,y:.6},text:"左右拖，转向"}),Math.abs(D)>.3),m>120&&ce("sonar",()=>({gesture:"tap",at:{x:.62,y:.45},text:"轻点，发出声呐"}),ye),ae.lamp&&ce("lamp",()=>({}),!z)))}Me(W)}}return window.__debug={goto:We,frame(W){N=!0,L=W,Me()},resume(){N=!1},toggle:ie,tap:qe,stats(){return{depth:m,entry:j,lamp:T,elapsed:k,finish:q,collected:C.glints.length,complete:V,move:A,pulse:n,quality:w.quality,...h.metrics}},step(W){for(let ee=0;ee<W*30;ee++)L+=1/30,k+=1/30,_e(1/30),Me(1/30,!1);Me()}},w.progress(1),{update:Ze,resize:Ke,enter(){_=!1,b=""},pause(){F=!0,de.cancel(),g.pause(!0)},resume(){F=!1,g.pause(!1)},dispose(){delete window.__debug,Object.values(ae).forEach(W=>W.cancel()),M.dispose(),de.dispose(),g.dispose(),h.dispose(),w.ui.replaceChildren()}}}};export{co as default};
