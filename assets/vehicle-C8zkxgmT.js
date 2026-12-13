import{u as we,V as G,al as je,e as me,F as de,j as X,Z as Ce,a0 as Be,p as Te,d as pe,h as fe,C as ke,S as Xe,G as Me,g as Je,T as Ye,B as Ze,f as se,O as Ke,I as Ae,P as $e,i as ye,ah as et,M as tt,v as ot,J as at,c as nt,aG as st,q as Ue,a1 as Fe,l as it,k as We,R as Pe,aU as rt,X as lt}from"./three-DnID9pdG.js";import{G as ct}from"./GLTFLoader-CrI2jPit.js";import{M as ft}from"./meshopt_decoder.module-BsKuVjbj.js";import"./BufferGeometryUtils-Cgc_IpKH.js";class ut extends we{constructor(h,u,d,e){super();const z=[],g=[],S=[],p=new G,A=new je().getNormalMatrix(h.matrixWorld),k=new me;k.makeRotationFromEuler(d),k.setPosition(u);const t=new me;t.copy(k).invert(),i(),this.setAttribute("position",new de(z,3)),this.setAttribute("uv",new de(S,2)),g.length>0&&this.setAttribute("normal",new de(g,3));function i(){let o=[];const r=new G,m=new G,w=h.geometry,l=w.attributes.position,M=w.attributes.normal;if(w.index!==null){const n=w.index;for(let v=0;v<n.count;v++)r.fromBufferAttribute(l,n.getX(v)),M?(m.fromBufferAttribute(M,n.getX(v)),b(o,r,m)):b(o,r)}else for(let n=0;n<l.count;n++)r.fromBufferAttribute(l,n),M?(m.fromBufferAttribute(M,n),b(o,r,m)):b(o,r);o=y(o,p.set(1,0,0)),o=y(o,p.set(-1,0,0)),o=y(o,p.set(0,1,0)),o=y(o,p.set(0,-1,0)),o=y(o,p.set(0,0,1)),o=y(o,p.set(0,0,-1));for(let n=0;n<o.length;n++){const v=o[n];S.push(.5+v.position.x/e.x,.5+v.position.y/e.y),v.position.applyMatrix4(k),z.push(v.position.x,v.position.y,v.position.z),v.normal!==null&&g.push(v.normal.x,v.normal.y,v.normal.z)}}function b(o,r,m=null){r.applyMatrix4(h.matrixWorld),r.applyMatrix4(t),m?(m.applyNormalMatrix(A),o.push(new be(r.clone(),m.clone()))):o.push(new be(r.clone()))}function y(o,r){const m=[],w=.5*Math.abs(e.dot(r));for(let l=0;l<o.length;l+=3){let M=0,n,v,P,H;const B=o[l+0].position.dot(r)-w,R=o[l+1].position.dot(r)-w,s=o[l+2].position.dot(r)-w,O=B>0,L=R>0,C=s>0;switch(M=(O?1:0)+(L?1:0)+(C?1:0),M){case 0:{m.push(o[l]),m.push(o[l+1]),m.push(o[l+2]);break}case 1:{if(O&&(n=o[l+1],v=o[l+2],P=a(o[l],n,r,w),H=a(o[l],v,r,w)),L){n=o[l],v=o[l+2],P=a(o[l+1],n,r,w),H=a(o[l+1],v,r,w),m.push(P),m.push(v.clone()),m.push(n.clone()),m.push(v.clone()),m.push(P.clone()),m.push(H);break}C&&(n=o[l],v=o[l+1],P=a(o[l+2],n,r,w),H=a(o[l+2],v,r,w)),m.push(n.clone()),m.push(v.clone()),m.push(P),m.push(H),m.push(P.clone()),m.push(v.clone());break}case 2:{O||(n=o[l].clone(),v=a(n,o[l+1],r,w),P=a(n,o[l+2],r,w),m.push(n),m.push(v),m.push(P)),L||(n=o[l+1].clone(),v=a(n,o[l+2],r,w),P=a(n,o[l],r,w),m.push(n),m.push(v),m.push(P)),C||(n=o[l+2].clone(),v=a(n,o[l],r,w),P=a(n,o[l+1],r,w),m.push(n),m.push(v),m.push(P));break}}}return m}function a(o,r,m,w){const l=o.position.dot(m)-w,M=r.position.dot(m)-w,n=l/(l-M),v=new G(o.position.x+n*(r.position.x-o.position.x),o.position.y+n*(r.position.y-o.position.y),o.position.z+n*(r.position.z-o.position.z));let P=null;return o.normal!==null&&r.normal!==null&&(P=new G(o.normal.x+n*(r.normal.x-o.normal.x),o.normal.y+n*(r.normal.y-o.normal.y),o.normal.z+n*(r.normal.z-o.normal.z))),new be(v,P)}}}class be{constructor(h,u=null){this.position=h,this.normal=u}clone(){const h=this.position.clone(),u=this.normal!==null?this.normal.clone():null;return new this.constructor(h,u)}}const Oe="trees2026.spacex.decals.v1",N="#f4e8ce",ce="#b4281e",Z="#e2ac5e",ee="#0c2031",ne={snowflake:1,holly:1,gift:1,reindeer:1,merry:3.7,date:4,mission:1,number:1.8,"no-step":3.2,"remove-before-flight":6.3,stripes:3.3};function dt(f,h,u){const d=document.createElement("canvas");d.width=f==="mission"?768:512,d.height=Math.round(d.width/ne[f]);const e=d.getContext("2d");e.scale(d.width/512,d.height/512);const z=(k,t,...i)=>{e.beginPath(),e.moveTo(...i[0]);for(const b of i.slice(1))e.lineTo(...b);e.strokeStyle=k,e.lineWidth=t,e.stroke()};function g(k,t,i,b){e.beginPath(),e.arc(k,t,i,0,2*Math.PI),e.fillStyle=b,e.fill()}function S(k,t,i,b,y,a=470){e.textAlign="center",e.textBaseline="middle",e.fillStyle=y,e.font=b,e.fillText(k,t,i,a)}function p(k,t){e.fillStyle=t,e.fill(new Path2D(k))}switch(e.lineJoin="round",e.lineCap="round",f){case"snowflake":e.translate(256,256);for(let t=0;t<6;t++)z(N,16,[0,0],[0,-228]),z(N,14,[-43,-197],[0,-151],[43,-197]),z(N,14,[-67,-157],[0,-94],[67,-157]),z(N,12,[0,-98],[44,-76],[85,-49]),g(0,-225,11,N),e.rotate(Math.PI/3);break;case"holly":for(let t=0;t<2;t++)e.save(),t&&(e.translate(512,0),e.scale(-1,1)),p("M245 318Q215 220 255 174Q168 188 145 77Q87 104 24 39Q62 127 25 182Q134 171 111 262Q199 238 245 318","#174635"),z(Z,6,[60,92],[243,315]),e.restore();for(const[t,i]of[[210,322],[304,310],[266,391]])g(t,i,50,ce),g(t-12,i-17,8,N);break;case"gift":e.fillStyle=ce,e.fillRect(66,175,380,289),e.fillRect(42,133,428,86),e.fillStyle=Z,e.fillRect(226,133,60,331);for(let t=0;t<2;t++)e.translate(512,0),e.scale(-1,1),p("M256 154 C19 176 116 -128 256 154 M224 139 C151 12 106 149 224 139",Z);break;case"reindeer":p("M42 221 L106 247 Q186 211 276 229 L345 130 L365 112 L398 122 L470 155 L453 179 L386 167 Q377 233 312 309 L367 359 L395 465 L371 465 L348 386 L256 318 L170 326 L96 395 L71 470 L50 470 L69 362 L107 306 L83 272 Z",N),p("M190 300 L166 381 L204 472 L180 472 L139 390 L144 300 M317 281 L305 392 L352 459 L323 459 L273 381 L266 307 M368 130 L299 92 L335 146",N),z(N,13,[362,127],[300,61],[264,55],[241,22]),z(N,12,[325,86],[317,23]),z(N,12,[363,123],[379,63],[368,24]),z(N,10,[377,71],[414,41]),g(456,158,13,ce);break;case"mission":let k=function(t,i){const b=Array.from(t),y=Math.min(.197,2.31/b.length);b.forEach((a,o)=>{e.save(),e.translate(256,256),e.rotate((o-(b.length-1)/2)*y*(i?-1:1)),S(a,0,i?199:-197,"bold 33px sans-serif",N,33),e.restore()})};for(const[t,i]of[[249,N],[240,ee],[231,Z],[226,ee],[171,N],[166,ee]])g(256,256,t,i);e.save(),e.beginPath(),e.arc(256,256,163,0,2*Math.PI),e.clip(),g(185,558,265,Z),g(185,566,266,"#214255"),p("M156 353 Q252 293 331 144 Q292 321 156 353",N),p("M332 116 L339 139 L367 147 L339 151 L331 179 L325 151 L301 147 L326 139",Z);for(const[t,i]of[[132,213],[160,299],[221,153],[249,219],[211,261],[144,185],[360,256],[377,219]])g(t,i,3.4,N);S("15",213,214,"bold 80px sans-serif",N),S("26   DEC   2026",255,350,"bold 21px monospace",N),e.restore(),k(h.toUpperCase(),!1),k("STARSHIP",!0),g(58,256,8,Z),g(454,256,8,Z);break;case"number":S(u,256,280,"900 481px monospace",ee);break;case"merry":S("MERRY CHRISTMAS",256,277,"bold 237px Georgia,serif",N);break;case"date":e.fillStyle=ee,e.fillRect(2,51,508,410),S("26 DEC 2026",256,269,"bold 275px monospace",N,423);break;case"stripes":for(let t=0;t<5;t++)p("M0 489 L57 23 H133 L76 489 Z",t===4?ce:Z),e.translate(94,0);break;default:{const t=f==="remove-before-flight";e.fillStyle=t?ce:Z,e.fillRect(5,5,502,502),e.strokeStyle=t?N:ee,e.lineWidth=4,e.strokeRect(11,24,490,464),S(t?"REMOVE BEFORE FLIGHT":"NO STEP",256,265,"900 335px sans-serif",t?N:ee,449)}}const A=new ke(d);return A.colorSpace=Xe,A.anisotropy=4,A}function mt(f,h){var k;const u=new Map;let d=0;const e=t=>new G().fromArray(t),z=()=>[...u.values()].map(t=>({...t.data,point:[...t.data.point],normal:[...t.data.normal]}));function g(t){const i=f.parts[t.part];if(!(i!=null&&i.isMesh)||!Object.hasOwnProperty.call(ne,t.decalId))return;i.updateWorldMatrix(!0,!1);const b=i.localToWorld(e(t.point)),y=e(t.normal).normalize(),a=new G(0,1,0).cross(y);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize().applyAxisAngle(y,t.rotation);const o=y.clone().cross(a),r=new me().makeBasis(a,o,y),m=new Ce().setFromRotationMatrix(r).premultiply(i.getWorldQuaternion(new Ce)),w=t.size*i.getWorldScale(new G).x,l=new G(w,w/ne[t.decalId],Math.max(.09,w*.46)),M=[],n=i.userData.kind==="barrel";for(const B of n?i.parent.children:[i]){if(B!==i&&(B.userData.kind!=="barrel"||Math.abs(B.position.y-i.position.y)>t.size+1.85))continue;B.updateWorldMatrix(!0,!1);const R=new ut(B,b,new Be().setFromQuaternion(m),l);if(!R.attributes.position.count){R.dispose();continue}R.applyMatrix4(B.matrixWorld.clone().invert()),M.push({part:B,geo:R})}if(!M.length)return;const v=dt(t.decalId,t.name,t.number),P=new Te({map:v,roughness:.14,clearcoat:1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,side:pe,alphaTest:.035});P.forceSinglePass=!0;const H=M.map(({part:B,geo:R})=>{const s=new fe(R,P);return s.name=t.id,s.renderOrder=3,s.raycast=()=>{},B.add(s),s});return u.set(t.id,{data:t,pieces:H,material:P,age:0}),t.id}function S(t){const i=u.get(t);return i?(i.pieces.forEach(b=>{b.removeFromParent(),b.geometry.dispose()}),i.material.map.dispose(),i.material.dispose(),u.delete(t)):!1}function p(){for(const t of u.keys())S(t)}const A={ids:Object.keys(ne),playerName:((k=h.params)==null?void 0:k.get("name"))||"FEILCIA",number:"S42",apply(t,i,b,y,a=1,o=0){const r=typeof i=="string"?f.parts[i]:i;if(!(!r||!Object.hasOwnProperty.call(ne,t)||!(y!=null&&y.lengthSq())||!(b!=null&&b.isVector3)||!Number.isFinite(a)||!Number.isFinite(o)||!(a>0)))return r.updateWorldMatrix(!0,!1),g({id:"decal-"+ ++d,decalId:t,part:r.name,point:r.worldToLocal(b.clone()).toArray(),normal:y.clone().transformDirection(r.matrixWorld.clone().invert()).toArray(),size:a,rotation:o,name:String(A.playerName).slice(0,14),number:String(A.number).slice(0,8)})},remove:S,list:z,serialize(){const t=JSON.stringify(z());try{localStorage.setItem(Oe,t)}catch{}return t},load(t){try{const i=t??localStorage.getItem(Oe);if(!i)return 0;const b=typeof i=="string"?JSON.parse(i):i,y=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);if(!Array.isArray(b)||b.some(a=>!a||!Object.hasOwnProperty.call(ne,a.decalId)||!f.parts[a.part]||!y(a.point)||!y(a.normal)||!e(a.normal).lengthSq()||!Number.isFinite(a.rotation)||!Number.isFinite(a.size)||a.size<=0||!/^decal-\d+$/.test(a.id)||typeof a.name!="string"||typeof a.number!="string")||new Set(b.map(a=>a.id)).size!==b.length)return 0;p();for(const a of b)d=Math.max(d,Number(a.id.slice(6))),g({...a});return u.size}catch{return 0}},update(t){for(const i of u.values())if(i.age<5.5){i.age+=t;const b=X.smootherstep(i.age,0,5.5);i.material.clearcoat=1-.94*b,i.material.roughness=.14+.56*b}},dispose:p};return A}const xe=G,oe=Math.PI*2,Ie=`
uniform float clock, tear, baseH;
varying float flick;
vec3 fall(vec3 p,float band) {
  float h=p.y+baseH;
  float variation=fract(79.13*sin(band*15.23));
  float age=max(0.,tear-(124.-h)*.012-variation*.19);
  float spin=age*(.87+variation);
  vec2 radial=normalize(p.xz+vec2(.001));
  p.xz+=radial*(.042*sin(5.*h+clock*2.)+age*(1.8+variation*5.));
  p.xz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*p.xz;
  p.z+=age*age*3.;
  p.y-=age*(6.+16.*age);
  flick=.62+.38*sin(h*19.52+clock*1.93);
  return p;
}
`;function pt(f,h,u,d){return f.customProgramCacheKey=()=>d,f.onBeforeCompile=e=>{Object.assign(e.uniforms,h,{baseH:{value:u}}),e.vertexShader=(d==="wire"?`attribute float branch;
`:"")+Ie+e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition=instanceMatrix*mvPosition;
        float band=instanceMatrix[3].y;
      #else
        float band=branch;
      #endif
      mvPosition.xyz=fall(mvPosition.xyz,`+(d==="foil"?"band":"floor(band*.67)")+`);
      mvPosition=modelViewMatrix*mvPosition;
      gl_Position=projectionMatrix*mvPosition;
    `),d==="bulb"&&(e.fragmentShader=`varying float flick;uniform float twinkle;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(1.,flick,twinkle);`))},f}function Ee(){const f=new Me,h=new se({metalness:.92,roughness:.255,color:15116369}),u=(z,g,S=h)=>{const p=new fe(z,S);return p.position.y=g,f.add(p),p},d=[[.036,.02],[.21,-.025],[.307,-.13],[.368,-.27],[.403,-.565],[.49,-.79],[.615,-.911],[.625,-.972],[.579,-1],[.549,-.945],[.41,-.81],[.32,-.55],[.26,-.2],[.015,-.08]];u(new st(d.map(([z,g])=>new Ue(z,g)),36),-.32),u(new Fe(.119,.032,8,24),-.207),u(new Fe(.508,.02,6,36),-1.136).rotation.x=Math.PI/2;const e=new se({color:6373675,metalness:.72,roughness:.42});return u(new it(.136,16,12),-1.33,e),u(new We(.034,.034,1.39,8),-.65,e),f}function Ne(){const f=new Me,h=[];for(let g=0;g<10;g++){const S=p=>{const A=oe*p/10,k=p%2?.51:1.21;return[k*Math.sin(A),k*Math.cos(A),0]};h.push(0,0,.36,...S(g+1),...S(g),0,0,-.36,...S(g),...S(g+1))}const u=new we;u.setAttribute("position",new de(h,3)),u.computeVertexNormals();const d=new se({color:16634999,roughness:.29,metalness:.77,emissive:16752699,emissiveIntensity:.81}),e=new fe(u,d);e.position.y=1.06,f.add(e);const z=new fe(new We(.085,.15,.59,10),d);return z.position.y=.16,f.add(z),f}function Re(f){f.removeFromParent(),f.traverse(h=>{var u,d;h.isInstancedMesh&&h.dispose(),(u=h.geometry)==null||u.dispose(),(d=h.material)==null||d.dispose()})}function ht(f,h,u){const{group:d,ship:e,booster:z,parts:g}=f,S=z.userData.height,p=[],{shine:A,lampField:k,totalHeight:t,bulbClock:i,tear:b,twinkle:y}=u,a={clock:i,tear:b,twinkle:y},[o,r,m,w]=e.userData.strand,l=t.value,M=k.value.image,n=M.getContext("2d");function v(c,F){const{width:D,height:_}=M;for(const x of c){const E=D*(Math.atan2(x.x,x.z)/oe+1)%D,Q=_*(1-(x.y+F)/l);for(const T of[E-D,E,E+D]){if(T<-7||T>D+7)continue;n.save(),n.translate(T,Q),n.scale(.47,1);const I=n.createRadialGradient(0,0,0,0,0,10);I.addColorStop(0,"white"),I.addColorStop(.28,"rgba(255,255,255,.48)"),I.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=I,n.fillRect(-10,-10,20,20),n.restore()}}k.value.needsUpdate=!0}const P=h.quality==="low";let H=!1;function B(c,F,D,_=!1){return c.add(D),D.traverse(x=>{x.raycast=()=>{},x.frustumCulled=!1}),p.push({object:D,type:F,spiral:_,time:-1,seed:p.length*2.41}),D}function R(c,F,D,{lights:_=!0,foil:x=!0,offset:E=0}={}){const Q=c===e?S:0,T=new Me,I=(U,V=0)=>{const q=(U-o)/r*oe+E,ue=X.clamp((U-S-e.userData.ogive)/(e.userData.height-e.userData.ogive),0,1),W=X.smoothstep,He=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))*180/Math.PI;let j=U-Q;const K=(Ve,qe,Qe)=>1-W(Math.abs(He-Ve),qe,Qe);let $=.085;c===z?($+=1.25*(K(59,7,23)*(1-W(j,27,30))+K(160,7,19)*(1-W(j,35,38))),$+=.21*K(180,6,13)):(j+=1.6*K(180,22,67)*W(j,.1,2.7)*(1-W(j,5,8)),$+=.22*K(167,7,22)*(1-W(j,35,37)),$+=.42*K(90,8,23)*W(j,12,15)*(1-W(j,16.3,17.6)),$+=4.37*K(90,8,39)*(1-W(j,12,16))*W(j,-.1,.8),$+=4.31*K(99,9,41)*W(j,39,42)*(1-W(j,47.7,50)));const Le=e.userData.radius*(1-.94*ue*ue)+m+V+$;return new xe(Le*Math.sin(q),j,Le*Math.cos(q))},ie=Math.ceil((D-F)*6),he=new Je(Array.from({length:ie+1},(U,V)=>I(F+V/ie*(D-F)))),ge=(U,V)=>pt(U,a,Q,V),Se=new Ye(he,ie,x?.073:.025,5,!1),ve=Se.toNonIndexed();Se.dispose();const ze=new Float32Array(ve.attributes.position.count);for(let U=0;U<ie;U++){const V=he.getPointAt((U+.5)/ie).y;ze.fill(V,U*30,(U+1)*30)}ve.setAttribute("branch",new Ze(ze,1));const Ge=new fe(ve,ge(new se({color:x?10847568:4011553,metalness:.65,roughness:.38}),"wire"));T.add(Ge);const ae=new Ke;let De=27;const re=()=>(De=Math.imul(1664525,De)+1013904223>>>0)/4294967296;if(x){const U=Math.ceil((D-F)*(P?15:46)),V=new Ae(new $e(.061,.21),ge(new se({side:pe,metalness:.93,roughness:.22}),"foil"),U);for(let q=0;q<U;q++)ae.position.copy(he.getPoint(q/U)),ae.rotation.set(oe*re(),oe*re(),oe*re()),ae.translateY(.045),ae.scale.y=.5+re(),ae.updateMatrix(),V.setMatrixAt(q,ae.matrix),V.setColorAt(q,new ye(re()<.32?14672353:16367200));T.add(V)}if(_){const U=Math.ceil((D-F)/r*w),V=new Ae(new et(.126,0),ge(new tt({color:new ye(7,3.42,1.12)}),"bulb"),U),q=[];for(let W=0;W<U;W++){const le=I(F+(D-F)*W/U,.193);V.setMatrixAt(W,new me().makeTranslation(le.x,le.y,le.z)),q.push(le)}v(q,Q),T.add(V);const ue=new ot(new we().setFromPoints(q),new at({uniforms:{...a,baseH:{value:s(c)},pixels:{value:h.size.height*h.size.dpr}},depthWrite:!1,transparent:!0,blending:nt,vertexShader:Ie+`
            uniform float pixels;
            void main(){
              vec3 p=fall(position,floor(position.y*.67));
              gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
              gl_PointSize=clamp(1.65*pixels*projectionMatrix[1][1]/gl_Position.w,6.,110.);
            }`,fragmentShader:`varying float flick;uniform float twinkle;
            void main(){
              float r=length(gl_PointCoord-.5)*2.;
              float a=exp(-r*6.)+.9*exp(-r*r*99.);
              gl_FragColor=vec4(1.,.68,.31,a*mix(1.,flick,twinkle));
            }`}));T.add(ue)}return _&&(A.value=1.32),B(c,_?"lights":"tinsel",T,!0)}function s(c){return c===e?S:0}function O(c,F,D=new xe(0,1,0)){d.updateWorldMatrix(!0,!0);const x=d.worldToLocal(F.clone()).y>=e.position.y?e:z;if(c==="lights"||c==="tinsel"){const Q=x.worldToLocal(F.clone()),T=Q.y+s(x),I=X.clamp(T-r/2,s(x)+1,(x===e?l-1:S)-r);return R(x,I,I+r,{lights:c==="lights",foil:c==="tinsel",offset:Math.atan2(Q.x,Q.z)-(T-o)/r*oe})}if(!["star","bell"].includes(c))return;const E=c==="star"?Ne():Ee();return E.position.copy(x.worldToLocal(F.clone().addScaledVector(D,c==="bell"?.54:0))),c==="star"&&Math.abs(D.y)<.92&&E.quaternion.setFromUnitVectors(new xe(0,0,1),D.clone().transformDirection(x.matrixWorld.clone().invert())),B(x,c,E)}function L(){if(H)return;H=!0,R(z,o,S),R(e,S,l-.7);for(const[F,D]of[["booster/gridfin_1",[3.73,-.2,0]],["booster/gridfin_2",[-3.73,-.2,0]],["ship/flap_aft_L",[-3.62,.04,0]],["ship/flap_fwd_R",[3.42,-.78,-.48]]]){const _=Ee();_.position.fromArray(D),B(g[F],"bell",_)}const c=Ne();c.position.y=e.userData.height,B(e,"star",c),A.value=1.32}function C(c){c==="maxq"&&a.tear.value<0&&(a.tear.value=0),d.updateWorldMatrix(!0,!0);for(const F of p){const{object:D,type:_,time:x}=F;x>=0||(c==="staging"&&_==="bell"?(d.attach(D),F.velocity=D.position.clone().setY(0).normalize().multiplyScalar(5.4),F.velocity.y=3,F.time=0):c==="reentry"&&_==="star"&&(F.time=0))}}function J(c){var D;if(!p.length)return;const F=a.clock.value+=(D=h.settings)!=null&&D.call(h).reducedMotion?c*.14:c;a.tear.value>=0&&(a.tear.value+=c,a.tear.value>2&&(A.value=0));for(let _=p.length-1;_>=0;_--){const x=p[_],{object:E,seed:Q,type:T}=x;let I=!1;x.spiral?I=a.tear.value>4.4:x.time<0?T==="bell"&&(E.rotation.z=.092*Math.sin(F*2.16+Q)):(x.time+=c,T==="bell"?(x.velocity.y-=9.81*c,E.position.addScaledVector(x.velocity,c),E.rotateX(3.8*c),E.rotateZ(2.1*c),I=x.time>6):(E.children[0].material.emissiveIntensity=1+x.time*12,E.scale.setScalar(1-X.smootherstep(x.time,.16,.94)),I=x.time>.94)),I&&(Re(E),p.splice(_,1))}}function Y(){for(const c of p)Re(c.object);p.length=0,H=!1,a.tear.value=-1,A.value=0,n.clearRect(0,0,M.width,M.height),k.value.needsUpdate=!0}return{place:O,dress:L,detach:C,update:J,clear:Y,dispose:Y,get count(){return p.length},setIllumination(c){A.value=1.32*X.clamp(c,0,1)},setTwinkle(c){a.twinkle.value=X.clamp(c,0,1)}}}const gt=`
varying vec3 hull; varying vec3 vObjectNormal;
varying vec2 cylinder;
uniform sampler2D sheet, stencil;
uniform vec2 fillLevel;
uniform vec3 tank;
uniform vec4 boundary;
uniform float pitch, tileWidth, heat, azimuth, start, shine;
uniform float stencilH, radius, stageOffset, relief;
uniform sampler2D lampField;
uniform float totalHeight, bulbClock, twinkle, tear;
uniform vec3 tint;
float hash21(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031,.11369,.13787));
  a += dot(a,a.yzx+19.19);
  return fract((a.x+a.y)*a.z);
}
float frostBand(float h, float lo, float hi, float f) {
  return smoothstep(lo-.08,lo+.28,h) * (1.-smoothstep(-.15,.13,h-mix(lo,hi,f))) * smoothstep(0.,.035,f);
}
// Distance to a flat face of the nearest of two offset triangular sublattices.
vec2 cellAt(vec2 p) {
  vec2 span=vec2(1.,1.7320508);
  vec2 a=mod(p+.5*span,span)-.5*span;
  vec2 b=mod(p,span)-.5*span;
  return dot(a,a)<dot(b,b) ? a : b;
}
`,vt=`
float h=cylinder.y;
float angle=fract(cylinder.x+.5)-.5;
float circumference=6.28318531*radius;
float x=angle*circumference;
float t=(h-start)/pitch;
vec2 coords=vec2(cylinder.x*4.+azimuth,t*.5);
vec3 sheetData=texture2D(sheet,coords).rgb;
float dirt=sheetData.b-.5;
float lengthwise=abs(fract(angle-azimuth+.5)-.5)*circumference;
float seam=min(abs(fract(t+.5)-.5)*pitch,lengthwise);
float weld=1.-smoothstep(.008,.074,seam);
float grind=1.-smoothstep(.024,.145,seam);
float film=sin(48.*seam+1.7*dirt);
diffuseColor.rgb=mix(tint,vec3(.83,.85,.87),.34)*(.98-.62*dirt-.21*weld)
  *mix(vec3(1.),vec3(1.+.108*film,.99,1.-.16*film),grind);
roughnessFactor=clamp(.299+.35*dirt+.07*(fract(azimuth*7.91)-.5),.24,.405)+.15*weld;
vec3 viewAxis=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(0.,1.,0.));
vec3 across=normalize(cross(viewAxis,normal)+vec3(.00001));
normal=normalize(normal+across*(sheetData.r-.5)*.61+viewAxis*((sheetData.g-.5)*.47+.013*sin(6.283*t)));
float soot=(1.-smoothstep(0.,4.8,h-start+1.9*dirt));
diffuseColor.rgb*=mix(vec3(1.),vec3(.32,.24,.20),soot);
roughnessFactor+=.21*soot;
// Small ink marks on two maintenance panels. No image of the corporate logo.
vec2 inkUV=vec2((angle-.373)*25.,(h-stencilH)*4.05)+.5;
float ink=texture2D(stencil,inkUV).a*clamp(1.-dirt*.95,0.,1.);
ink*=step(max(abs(inkUV.x-.5),abs(inkUV.y-.5)),.5);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.024,.03),ink);
metalnessFactor*=1.-ink;
roughnessFactor+=.27*ink;
float fill=fillLevel.x;
#ifdef UPPER
  fill=fillLevel.y;
#endif
if(fill>0.) {
  vec2 uv=vec2(x,h);
  float crystal=mix(hash21(floor(uv*296.)),.5,smoothstep(.004,.08,fwidth(h)));
  float clump=texture2D(sheet,uv*.41).b-.5;
  float smear=(texture2D(sheet,uv*.125).b-.5)*1.6;
  float plume=texture2D(sheet,uv*vec2(.049,.095)).r-.5;
  float front=h+smear+dirt*1.15+.13*crystal+clump*.67+plume*9.;
  float ice=max(frostBand(front,tank.x,tank.y-.15,fill),frostBand(front,tank.y+.1,tank.z,fill));
  ice*=1.-.42*weld;
  float wet=max(frostBand(front-.24,tank.x,tank.y,fill),frostBand(front-.24,tank.y,tank.z,fill));
  diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.24*wet),vec3(.73,.79,.81)*(.86+.21*crystal-.48*dirt+.61*clump),ice);
  metalnessFactor*=1.-.99*ice;
  roughnessFactor=mix(roughnessFactor*(1.-.33*wet),.81,ice);
  normal=normalize(normal+across*(crystal-.5)*.19*ice);
}
if(shine>0.) {
  float stacked=h+stageOffset;
  // Project bulb positions onto the rolled sheet. The reflected glints
  // travel across the grain as the viewing direction changes.
  vec3 viewDir=normalize(vViewPosition);
  vec2 shift=vec2(dot(viewDir,across),dot(viewDir,viewAxis));
  vec2 lampUV=vec2(angle,stacked/totalHeight)+shift*vec2(.009,.0027);
  // Canvas gradients use white RGB even for translucent stops. Radiance is
  // carried in alpha so individual bulb reflections fade to bare metal.
  float reflection=texture2D(lampField,lampUV).a;
  reflection*=reflection*(.84-.66*dirt);
  float blink=mix(1.,.62+.38*sin(stacked*19.52+bulbClock*1.93),twinkle);
  float torn=smoothstep(.0,.32,tear-(totalHeight-stacked)*.012);
  totalEmissiveRadiance+=vec3(1.,.54,.21)*shine*reflection*blink*(1.-torn)*(1.-.8*soot)*metalnessFactor;
}
#ifndef UPPER
  if(!gl_FrontFacing) {
    diffuseColor.rgb*=.27;
    roughnessFactor=.54;
  }
#endif
`,bt=`
#ifdef PANEL
  vec2 surface=vec2(hull.x-hull.z*.14,hull.y);
  #ifdef COVER
    surface.x=hull.z+abs(hull.x)*.38;
  #endif
  vec2 tileUV=surface/tileWidth;
  float edgeHeat=smoothstep(.12,.47,abs(vObjectNormal.y));
  float leading=max(edgeHeat,smoothstep(3.12,3.76,abs(hull.x)));
  bool tiled=diffuseColor.r<.065;
  vec3 panelData=texture2D(sheet,surface*vec2(.21,.32)).rgb-.5;
  vec3 tangent=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(1.,0.,0.));
  vec3 vertical=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(0.,1.,0.));
  if(!tiled) {
    diffuseColor.rgb*=.69-.71*panelData.b;
    normal=normalize(normal+tangent*panelData.r+vertical*panelData.g);
    roughnessFactor=clamp(.34+.43*panelData.b,.25,.48);
  }
#else
  float limit=mix(boundary.x,boundary.y,step(boundary.z,h));
  vec2 tileUV=vec2(x,h)/tileWidth;
  #ifdef NOSE
    float scale=max(.09,length(hull.xz)/radius);
    float taper=max(.15,floor((scale+.024*fract(tileUV.y/1.7320508))*10.+.5)/10.);
    tileUV.x*=taper;
  #endif
  vec2 anchor=tileUV-cellAt(tileUV);
  float edge=abs(angle)*360.-limit;
  float lastColumn=floor(boundary.x*circumference/(360.*tileWidth)+.5);
  bool tiled=abs(anchor.x)<lastColumn-.25 || length(hull.xz)>radius+relief*.38;
  #ifdef NOSE
    tiled=abs(anchor.x)*tileWidth<limit*circumference*taper/360. || h>boundary.w;
  #endif
  float leading=max(smoothstep(-21.,0.,edge),smoothstep(44.,52.,h));
  if(!gl_FrontFacing && length(hull.xz)<=radius+relief*.38) {
    tiled=false;
    diffuseColor.rgb=vec3(.085,.094,.106)*(.83-.64*dirt);
    roughnessFactor=.49;
    metalnessFactor=.71;
  }
#endif
vec2 footprint=fwidth(tileUV);
float fade=1.-smoothstep(.14,.94,max(footprint.x,footprint.y));
vec2 v=cellAt(tileUV);
vec2 id=floor((tileUV-v)*2.+.5);
vec2 av=abs(v);
float d=.5-max(av.x,dot(av,vec2(.5,.8660254)));
float width=clamp(.34*max(footprint.x,footprint.y),.002,.11);
if(tiled) {
  float shade=hash21(id);
  float variance=hash21(id+91.3);
  float miss=step(.99918,shade);
  #ifndef PANEL
    miss=max(miss,1.-step(.2,length(id-vec2(60.,139.))));
  #endif
  float fiber=texture2D(sheet,tileUV*.22).b-.5;
  float joint=(1.-smoothstep(.007-width,.007+width,d+.008*fiber))*fade;
  float lip=(1.-smoothstep(.01,.042+width,d))*fade;
  float rim=(1.-smoothstep(.026,.079,d))*fade;
  float ceramic=(.016+.018*(shade-.5)*fade+.044*step(.988,variance)*fade)*(1.+.79*fiber);
  vec3 base=vec3(.89,.95,1.06)*ceramic;
  base*=1.-.42*rim;
  vec3 felt=vec3(.36,.357,.33)*(.7+1.4*fiber);
  float pin=1.;
  for(int i=0;i<3;i++){
    float a=2.094395*float(i);
    pin*=smoothstep(.025,.047,length(v-vec2(cos(a),sin(a))*.246));
  }
  base=mix(base,felt*(.32+.68*pin),miss*fade);
  diffuseColor.rgb=mix(base,felt*.46,joint);
  roughnessFactor=.77+variance*.125;
  metalnessFactor=0.;
  if(miss>.5) {
    diffuseColor.rgb*=.44+.5*smoothstep(.0,.104,d);
    diffuseColor.rgb+=vec3(.34,.32,.27)*pin*(1.-smoothstep(.046,.093,d))*.2;
  }
  vec2 slope=sign(v)*(av.x>dot(av,vec2(.5,.8660254)) ? vec2(1.,0.) : vec2(.5,.8660254));
  slope=slope*lip*.42+vec2(shade-.5,variance-.5)*.061*fade+fiber*.108;
  #ifdef PANEL
    normal=normalize(normal+tangent*slope.x+vertical*slope.y);
  #else
    normal=normalize(normal+across*slope.x+viewAxis*slope.y);
    // A hexahedral tile bridges the bead it sits over.
    #ifndef NOSE
      if (length(hull.xz)<radius+relief*.38) {
        vec3 inward=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(hull.x,0.,hull.z));
        normal=normalize(inward*faceDirection+across*slope.x+viewAxis*slope.y);
      }
    #endif
  #endif
  float rimLight=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.);
  float streak=texture2D(sheet,tileUV*vec2(.063,.018)).b-.5;
  float k=heat*(.078+leading*(.78+.44*streak)+.41*rimLight+.046*(shade-.5)*fade+.08*joint);
  totalEmissiveRadiance=vec3(3.4*k*k,.51*k*k*k,.043*pow(max(0.,k),4.))*heat;
}
`;function _e(f){const h=document.createElement("canvas");h.width=512,h.height=112;const u=h.getContext("2d");u.fillStyle="#fff",u.font="900 63px sans-serif";for(const[d,e]of[..."SPACEX"].entries())u.fillText(e,13+d*50,64);u.fillRect(325,15,4,50),u.font="bold 53px monospace",u.fillText(f,360,62);for(let d=0;d<156;d++)Math.sin(d*7.766)>.08&&u.fillRect(15+d*3,80,2,13);return new ke(h)}function xt(f,h,u){f.customProgramCacheKey=()=>u?"vehicle-bell":"vehicle-hardware",f.onBeforeCompile=d=>{d.uniforms.sheet={value:h},d.vertexShader=`varying vec3 bell;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bell=position;`),d.fragmentShader=`uniform sampler2D sheet; varying vec3 bell;
`+d.fragmentShader.replace("#include <metalnessmap_fragment>",u?`
      #include <metalnessmap_fragment>
      float az=atan(bell.x,bell.z);
      float scale=texture2D(sheet,vec2(az*.65,bell.y*.61)).b;
      float copper=step(.0003,diffuseColor.r-diffuseColor.b);
      float inside=step(1.5,-bell.y)*copper;
      float lines=pow(.5+.5*sin(bell.y*327.+scale),5.);
      float smoke=clamp(2.*length(bell.xz)-.25,.04,1.);
      diffuseColor.rgb*=mix(.85,.50*smoke,inside)*(.64+.76*scale);
      metalnessFactor=mix(.86,.5,inside);
      roughnessFactor=mix(.43, .55,inside)+.12*scale;
      diffuseColor.rgb*=1.-.22*lines;
    `:`
      #include <metalnessmap_fragment>
      vec2 local=bell.xy+bell.z*vec2(.57,.78);
      vec3 rolled=texture2D(sheet,local*vec2(.46,.37)).rgb-.5;
      float wear=texture2D(sheet,local*.093).b-.5;
      diffuseColor.rgb*=vec3(.89,.92,.95)*(.88+rolled.b*1.3+wear*.65);
      roughnessFactor=clamp(.37+rolled.b*.78+wear*.35,.25,.57);
    `)}}function yt(f,h,u,d){f.wrapS=f.wrapT=Pe,f.anisotropy=h.quality==="low"?1:4;const e={value:0},z={value:new Ue},g={value:0},S=document.createElement("canvas");S.width=256,S.height=1024;const p=new ke(S);p.wrapS=Pe;const A={shine:g,lampField:{value:p},totalHeight:{value:u.userData.height+d.userData.height},bulbClock:{value:0},tear:{value:-1},twinkle:{value:.54}},k=new Set,t={},i=[_e("B22"),_e("S42")];function b(y){const{kind:a,albedo:o,seam:r=0}=y.userData,m=y.parent===d,w=a==="panel",l=y.parent.userData;if(a==="hardware"||a==="engine"){if(t[a])return t[a];const n=new se({color:16777215,vertexColors:!0,roughness:a==="engine"?.43:.34,metalness:.82,side:pe});return k.add(n),xt(n,f,a==="engine"),t[a]=n}const M=new Te({vertexColors:w,metalness:.915,roughness:.33,side:pe,anisotropy:w||h.quality==="low"?0:.36});return k.add(M),M.defines={...M.defines},m&&(M.defines.UPPER=1),w&&(M.defines.PANEL=1),y.userData.cover&&(M.defines.COVER=1),a==="nose"&&(M.defines.NOSE=1),M.onBeforeCompile=n=>{Object.assign(n.uniforms,{sheet:{value:f},stencil:{value:i[Number(m)]},heat:e,fillLevel:z,...A,radius:{value:l.radius},relief:{value:l.tileRise},stencilH:{value:l.stencilHeight},stageOffset:{value:m?u.userData.height:0},tileWidth:{value:l.tile},boundary:{value:new rt(...l.limits)},tint:{value:new ye(...o||[.65,.66,.68])},azimuth:{value:r/360},pitch:{value:l.pitch},start:{value:m?0:u.getObjectByName("booster/ring_00").userData.base},tank:{value:new G(...l.tank)}}),n.vertexShader=`varying vec3 hull; varying vec3 vObjectNormal; varying vec2 cylinder;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hull=position; vObjectNormal=normal; cylinder=uv;`),n.fragmentShader=`uniform mat4 modelMatrix;
`+gt+n.fragmentShader.replace("#include <normal_fragment_maps>",(w?"":vt)+(m?bt:""))},M}return{materialFor:b,heat:e,frost:z,lighting:A,dispose(){p.dispose(),k.forEach(y=>y.dispose()),f.dispose(),i.forEach(y=>y.dispose())}}}const te=f=>X.clamp(Number(f)||0,0,1),wt=new G(0,1,0),kt=f=>new G().fromArray(f),Mt=f=>new G(0,0,1).applyAxisAngle(wt,X.degToRad(f));async function Ct(f,{lod:h="high"}={}){const u=h==="low"||h==="far",d=s=>f.asset("spacex/vehicle/"+s),[e,z]=await Promise.all([new ct().setMeshoptDecoder(ft).loadAsync(d(u?"starship-lod.glb":"starship.glb")),new lt().loadAsync(d("steel-"+(u||f.quality==="low"?1024:2048)+".webp"))]),g=e.scene;g.name="starship";const S=g.getObjectByName("booster"),p=g.getObjectByName("ship"),A=Object.create(null),k=yt(z,f,S,p),t=new Map,i=new Set,b=new Set,y=[];g.traverse(s=>{if(!s.isMesh)return;const O=s.userData.name||s.name;s.name=O,A[O]=s;const L=s.userData;i.add(s.material),b.add(s.geometry),s.material=k.materialFor(s);const C=s.position.clone(),J=L.hinge?kt(L.hinge):Mt(L.azimuth||0),Y=C.clone().setY(0).normalize();if(Y.lengthSq()||Y.copy(J),t.set(s,{pos:C,axis:J,direction:Y,rest:s.quaternion.clone()}),L.kind==="engine"){const c=Number(O.split("_").pop())+(s.parent===p?33:0);y[c]=s}}),i.forEach(s=>s.dispose());const a=p.position.y,o=[0,1,2].map(s=>A["booster/gridfin_"+s]),r={fwdL:"fwd_L",fwdR:"fwd_R",aftL:"aft_L",aftR:"aft_R"},m=(s,O)=>{const{rest:L,axis:C}=t.get(s);s.quaternion.setFromAxisAngle(C,O).multiply(L)};let w=0,l=0;const M=A["ship/payload_door"],n=new G,v=M.position.clone();function P(s){const[O,L,C]=M.userData.track,J=X.smootherstep(te(s),0,.42),Y=X.smootherstep(te(s),.32,1);M.rotation.x=-C*J,n.set(0,L*Y,O*J),M.position.copy(v).add(n)}function H(s,{mode:O="radial"}={}){s=te(s);const L=O==="axial";l=(L?49:30)*X.smootherstep(s,0,.91),p.position.y=a+w+l;for(const[C,{pos:J,direction:Y}]of t){const c=C.userData,F=C.parent===p,D=J.y/C.parent.userData.height,_=.23*(1-D)+.095*(1+Y.x),x=X.smootherstep(s,_,1),E=C.position.copy(J);if(!x)continue;const Q=c.kind==="barrel"||c.kind==="nose";if(c.kind==="engine"){const T=Math.hypot(J.x,J.z);E.addScaledVector(Y,x*T*(L?.46:2.75)),E.y-=x*((L?17:10)-T*1.22)}else if(Q)E.y+=x*(D*(L?24:10)+(c.kind==="nose"?5:0));else if(/shield|conduits|hsr/.test(C.name))E.y+=x*(C.name.endsWith("hsr")?L?29:15:C.name.endsWith("shield")?-4:-1);else{const T=c.kind==="panel"?17:c.kind==="door"?13:8;E.addScaledVector(Y,(L?.47:1)*T*x),E.y+=x*(D*(L?23:10)+(F&&c.forward?4:0))}}v.copy(M.position),M.position.add(n),g.updateWorldMatrix(!0,!0)}let B=!1;const R={group:g,booster:S,ship:p,parts:A,engines:y,lod:h,texture:z,setFrost(s,O){k.frost.value.set(te(s),te(O))},setHeat(s){k.heat.value=te(s)},setFlaps(s){for(const[O,L]of Object.entries(r))if(Number.isFinite(s[O])){const C=A["ship/flap_"+L];m(C,s[O]*C.userData.side)}},setGridFins(s){o.forEach((O,L)=>{Number.isFinite(s[L])&&m(O,s[L])})},setEngineGimbal(s,O,L){const C=y[s];return C!=null&&C.userData.tvc?(C.quaternion.setFromEuler(new Be(O,0,L)).multiply(t.get(C).rest),!0):!1},openPayloadDoor:P,separate(s){w=27*te(s)**2,p.position.y=a+w+l},explode:H,update(s){B||(R.decorations.update(s),R.decals.update(s))},dispose(){B||(B=!0,R.decorations.dispose(),R.decals.dispose(),g.removeFromParent(),k.dispose(),b.forEach(s=>s.dispose()),t.clear())}};return g.updateWorldMatrix(!0,!0),R.decals=mt(R,f),R.decorations=ht(R,f,k.lighting),R}export{Ct as createStarship};
