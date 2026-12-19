import{B as Pe,V as H,an as ot,r as ge,F as pe,M as Y,Q as Ie,a8 as Ye,z as Je,b as ve,c as re,n as Ae,S as at,G as xe,v as nt,u as st,s as it,t as ae,O as rt,o as Ue,P as lt,C as Ce,ak as ct,m as ft,U as ut,a as Ke,h as dt,w as Fe,d as he,aI as $e,l as Re,T as Ve,R as Ge,aw as mt,a4 as pt}from"./three-C4c8NXVH.js";import{G as ht}from"./GLTFLoader-CwT7DVPd.js";import{M as gt}from"./meshopt_decoder.module-BsKuVjbj.js";import"./BufferGeometryUtils-DuJ1Prg-.js";class vt extends Pe{constructor(g,m,l,e){super();const w=[],h=[],M=[],c=new H,L=new ot().getNormalMatrix(g.matrixWorld),z=new ge;z.makeRotationFromEuler(l),z.setPosition(m);const t=new ge;t.copy(z).invert(),n(),this.setAttribute("position",new pe(w,3)),this.setAttribute("uv",new pe(M,2)),h.length>0&&this.setAttribute("normal",new pe(h,3));function n(){let o=[];const r=new H,d=new H,b=g.geometry,u=b.attributes.position,S=b.attributes.normal;if(b.index!==null){const s=b.index;for(let y=0;y<s.count;y++)r.fromBufferAttribute(u,s.getX(y)),S?(d.fromBufferAttribute(S,s.getX(y)),v(o,r,d)):v(o,r)}else for(let s=0;s<u.count;s++)r.fromBufferAttribute(u,s),S?(d.fromBufferAttribute(S,s),v(o,r,d)):v(o,r);o=k(o,c.set(1,0,0)),o=k(o,c.set(-1,0,0)),o=k(o,c.set(0,1,0)),o=k(o,c.set(0,-1,0)),o=k(o,c.set(0,0,1)),o=k(o,c.set(0,0,-1));for(let s=0;s<o.length;s++){const y=o[s];M.push(.5+y.position.x/e.x,.5+y.position.y/e.y),y.position.applyMatrix4(z),w.push(y.position.x,y.position.y,y.position.z),y.normal!==null&&h.push(y.normal.x,y.normal.y,y.normal.z)}}function v(o,r,d=null){r.applyMatrix4(g.matrixWorld),r.applyMatrix4(t),d?(d.applyNormalMatrix(L),o.push(new De(r.clone(),d.clone()))):o.push(new De(r.clone()))}function k(o,r){const d=[],b=.5*Math.abs(e.dot(r));for(let u=0;u<o.length;u+=3){let S=0,s,y,R,q;const W=o[u+0].position.dot(r)-b,E=o[u+1].position.dot(r)-b,i=o[u+2].position.dot(r)-b,N=W>0,F=E>0,P=i>0;switch(S=(N?1:0)+(F?1:0)+(P?1:0),S){case 0:{d.push(o[u]),d.push(o[u+1]),d.push(o[u+2]);break}case 1:{if(N&&(s=o[u+1],y=o[u+2],R=a(o[u],s,r,b),q=a(o[u],y,r,b)),F){s=o[u],y=o[u+2],R=a(o[u+1],s,r,b),q=a(o[u+1],y,r,b),d.push(R),d.push(y.clone()),d.push(s.clone()),d.push(y.clone()),d.push(R.clone()),d.push(q);break}P&&(s=o[u],y=o[u+1],R=a(o[u+2],s,r,b),q=a(o[u+2],y,r,b)),d.push(s.clone()),d.push(y.clone()),d.push(R),d.push(q),d.push(R.clone()),d.push(y.clone());break}case 2:{N||(s=o[u].clone(),y=a(s,o[u+1],r,b),R=a(s,o[u+2],r,b),d.push(s),d.push(y),d.push(R)),F||(s=o[u+1].clone(),y=a(s,o[u+2],r,b),R=a(s,o[u],r,b),d.push(s),d.push(y),d.push(R)),P||(s=o[u+2].clone(),y=a(s,o[u],r,b),R=a(s,o[u+1],r,b),d.push(s),d.push(y),d.push(R));break}}}return d}function a(o,r,d,b){const u=o.position.dot(d)-b,S=r.position.dot(d)-b,s=u/(u-S),y=new H(o.position.x+s*(r.position.x-o.position.x),o.position.y+s*(r.position.y-o.position.y),o.position.z+s*(r.position.z-o.position.z));let R=null;return o.normal!==null&&r.normal!==null&&(R=new H(o.normal.x+s*(r.normal.x-o.normal.x),o.normal.y+s*(r.normal.y-o.normal.y),o.normal.z+s*(r.normal.z-o.normal.z))),new De(y,R)}}}class De{constructor(g,m=null){this.position=g,this.normal=m}clone(){const g=this.position.clone(),m=this.normal!==null?this.normal.clone():null;return new this.constructor(g,m)}}const He="trees2026.spacex.decals.v1",_="#f4e8ce",ue="#b4281e",K="#e2ac5e",ee="#0c2031",ie={snowflake:1,holly:1,gift:1,reindeer:1,merry:3.7,date:4,mission:1,number:1.8,"no-step":3.2,"remove-before-flight":6.3,stripes:3.3};function xt(f,g,m){const l=document.createElement("canvas");l.width=f==="mission"?768:512,l.height=Math.round(l.width/ie[f]);const e=l.getContext("2d");e.scale(l.width/512,l.height/512);const w=(z,t,...n)=>{e.beginPath(),e.moveTo(...n[0]);for(const v of n.slice(1))e.lineTo(...v);e.strokeStyle=z,e.lineWidth=t,e.stroke()};function h(z,t,n,v){e.beginPath(),e.arc(z,t,n,0,2*Math.PI),e.fillStyle=v,e.fill()}function M(z,t,n,v,k,a=470){e.textAlign="center",e.textBaseline="middle",e.fillStyle=k,e.font=v,e.fillText(z,t,n,a)}function c(z,t){e.fillStyle=t,e.fill(new Path2D(z))}switch(e.lineJoin="round",e.lineCap="round",f){case"snowflake":e.translate(256,256);for(let t=0;t<6;t++)w(_,16,[0,0],[0,-228]),w(_,14,[-43,-197],[0,-151],[43,-197]),w(_,14,[-67,-157],[0,-94],[67,-157]),w(_,12,[0,-98],[44,-76],[85,-49]),h(0,-225,11,_),e.rotate(Math.PI/3);break;case"holly":for(let t=0;t<2;t++)e.save(),t&&(e.translate(512,0),e.scale(-1,1)),c("M245 318Q215 220 255 174Q168 188 145 77Q87 104 24 39Q62 127 25 182Q134 171 111 262Q199 238 245 318","#174635"),w(K,6,[60,92],[243,315]),e.restore();for(const[t,n]of[[210,322],[304,310],[266,391]])h(t,n,50,ue),h(t-12,n-17,8,_);break;case"gift":e.fillStyle=ue,e.fillRect(66,175,380,289),e.fillRect(42,133,428,86),e.fillStyle=K,e.fillRect(226,133,60,331);for(let t=0;t<2;t++)e.translate(512,0),e.scale(-1,1),c("M256 154 C19 176 116 -128 256 154 M224 139 C151 12 106 149 224 139",K);break;case"reindeer":c("M42 221 L106 247 Q186 211 276 229 L345 130 L365 112 L398 122 L470 155 L453 179 L386 167 Q377 233 312 309 L367 359 L395 465 L371 465 L348 386 L256 318 L170 326 L96 395 L71 470 L50 470 L69 362 L107 306 L83 272 Z",_),c("M190 300 L166 381 L204 472 L180 472 L139 390 L144 300 M317 281 L305 392 L352 459 L323 459 L273 381 L266 307 M368 130 L299 92 L335 146",_),w(_,13,[362,127],[300,61],[264,55],[241,22]),w(_,12,[325,86],[317,23]),w(_,12,[363,123],[379,63],[368,24]),w(_,10,[377,71],[414,41]),h(456,158,13,ue);break;case"mission":let z=function(t,n){const v=Array.from(t),k=Math.min(.197,2.31/v.length);v.forEach((a,o)=>{e.save(),e.translate(256,256),e.rotate((o-(v.length-1)/2)*k*(n?-1:1)),M(a,0,n?199:-197,"bold 33px sans-serif",_,33),e.restore()})};for(const[t,n]of[[249,_],[240,ee],[231,K],[226,ee],[171,_],[166,ee]])h(256,256,t,n);e.save(),e.beginPath(),e.arc(256,256,163,0,2*Math.PI),e.clip(),h(185,558,265,K),h(185,566,266,"#214255"),c("M156 353 Q252 293 331 144 Q292 321 156 353",_),c("M332 116 L339 139 L367 147 L339 151 L331 179 L325 151 L301 147 L326 139",K);for(const[t,n]of[[132,213],[160,299],[221,153],[249,219],[211,261],[144,185],[360,256],[377,219]])h(t,n,3.4,_);M("15",213,214,"bold 80px sans-serif",_),M("26   DEC   2026",255,350,"bold 21px monospace",_),e.restore(),z(g.toUpperCase(),!1),z("STARSHIP",!0),h(58,256,8,K),h(454,256,8,K);break;case"number":M(m,256,280,"900 481px monospace",ee);break;case"merry":M("MERRY CHRISTMAS",256,277,"bold 237px Georgia,serif",_);break;case"date":e.fillStyle=ee,e.fillRect(2,51,508,410),M("26 DEC 2026",256,269,"bold 275px monospace",_,423);break;case"stripes":for(let t=0;t<5;t++)c("M0 489 L57 23 H133 L76 489 Z",t===4?ue:K),e.translate(94,0);break;default:{const t=f==="remove-before-flight";e.fillStyle=t?ue:K,e.fillRect(5,5,502,502),e.strokeStyle=t?_:ee,e.lineWidth=4,e.strokeRect(11,24,490,464),M(t?"REMOVE BEFORE FLIGHT":"NO STEP",256,265,"900 335px sans-serif",t?_:ee,449)}}const L=new Ae(l);return L.colorSpace=at,L.anisotropy=4,L}function bt(f,g){var z;const m=new Map;let l=0;const e=t=>new H().fromArray(t),w=()=>[...m.values()].map(t=>({...t.data,point:[...t.data.point],normal:[...t.data.normal]}));function h(t){const n=f.parts[t.part];if(!(n!=null&&n.isMesh)||!Object.hasOwnProperty.call(ie,t.decalId))return;n.updateWorldMatrix(!0,!1);const v=n.localToWorld(e(t.point)),k=e(t.normal).normalize(),a=new H(0,1,0).cross(k);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize().applyAxisAngle(k,t.rotation);const o=k.clone().cross(a),r=new ge().makeBasis(a,o,k),d=new Ie().setFromRotationMatrix(r).premultiply(n.getWorldQuaternion(new Ie)),b=t.size*n.getWorldScale(new H).x,u=new H(b,b/ie[t.decalId],Math.max(.09,b*.46)),S=[],s=n.userData.kind==="barrel";for(const W of s?n.parent.children:[n]){if(W!==n&&(W.userData.kind!=="barrel"||Math.abs(W.position.y-n.position.y)>t.size+1.85))continue;W.updateWorldMatrix(!0,!1);const E=new vt(W,v,new Ye().setFromQuaternion(d),u);if(!E.attributes.position.count){E.dispose();continue}E.applyMatrix4(W.matrixWorld.clone().invert()),S.push({part:W,geo:E})}if(!S.length)return;const y=xt(t.decalId,t.name,t.number),R=new Je({map:y,roughness:.14,clearcoat:1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,side:ve,alphaTest:.035});R.forceSinglePass=!0;const q=S.map(({part:W,geo:E})=>{const i=new re(E,R);return i.name=t.id,i.renderOrder=3,i.raycast=()=>{},W.add(i),i});return m.set(t.id,{data:t,pieces:q,material:R,age:0}),t.id}function M(t){const n=m.get(t);return n?(n.pieces.forEach(v=>{v.removeFromParent(),v.geometry.dispose()}),n.material.map.dispose(),n.material.dispose(),m.delete(t)):!1}function c(){for(const t of m.keys())M(t)}const L={ids:Object.keys(ie),playerName:((z=g.params)==null?void 0:z.get("name"))||"FEILCIA",number:"S42",apply(t,n,v,k,a=1,o=0){const r=typeof n=="string"?f.parts[n]:n;if(!(!r||!Object.hasOwnProperty.call(ie,t)||!(k!=null&&k.lengthSq())||!(v!=null&&v.isVector3)||!Number.isFinite(a)||!Number.isFinite(o)||!(a>0)))return r.updateWorldMatrix(!0,!1),h({id:"decal-"+ ++l,decalId:t,part:r.name,point:r.worldToLocal(v.clone()).toArray(),normal:k.clone().transformDirection(r.matrixWorld.clone().invert()).toArray(),size:a,rotation:o,name:String(L.playerName).slice(0,14),number:String(L.number).slice(0,8)})},remove:M,list:w,serialize(){const t=JSON.stringify(w());try{localStorage.setItem(He,t)}catch{}return t},load(t){try{const n=t??localStorage.getItem(He);if(!n)return 0;const v=typeof n=="string"?JSON.parse(n):n,k=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);if(!Array.isArray(v)||v.some(a=>!a||!Object.hasOwnProperty.call(ie,a.decalId)||!f.parts[a.part]||!k(a.point)||!k(a.normal)||!e(a.normal).lengthSq()||!Number.isFinite(a.rotation)||!Number.isFinite(a.size)||a.size<=0||!/^decal-\d+$/.test(a.id)||typeof a.name!="string"||typeof a.number!="string")||new Set(v.map(a=>a.id)).size!==v.length)return 0;c();for(const a of v)l=Math.max(l,Number(a.id.slice(6))),h({...a});return m.size}catch{return 0}},update(t){for(const n of m.values())if(n.age<5.5){n.age+=t;const v=Y.smootherstep(n.age,0,5.5);n.material.clearcoat=1-.94*v,n.material.roughness=.14+.56*v}},dispose:c};return L}const Le=H,oe=Math.PI*2,et=`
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
`;function yt(f,g,m,l){return f.customProgramCacheKey=()=>l,f.onBeforeCompile=e=>{Object.assign(e.uniforms,g,{baseH:{value:m}}),e.vertexShader=(l==="wire"?`attribute float branch;
`:"")+et+e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition=instanceMatrix*mvPosition;
        float band=instanceMatrix[3].y;
      #else
        float band=branch;
      #endif
      mvPosition.xyz=fall(mvPosition.xyz,`+(l==="foil"?"band":"floor(band*.67)")+`);
      mvPosition=modelViewMatrix*mvPosition;
      gl_Position=projectionMatrix*mvPosition;
    `),l==="bulb"&&(e.fragmentShader=`varying float flick;uniform float twinkle;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(1.,flick,twinkle);`))},f}function qe(){const f=new xe,g=new ae({metalness:.92,roughness:.255,color:15116369}),m=(w,h,M=g)=>{const c=new re(w,M);return c.position.y=h,f.add(c),c},l=[[.036,.02],[.21,-.025],[.307,-.13],[.368,-.27],[.403,-.565],[.49,-.79],[.615,-.911],[.625,-.972],[.579,-1],[.549,-.945],[.41,-.81],[.32,-.55],[.26,-.2],[.015,-.08]];m(new $e(l.map(([w,h])=>new Re(w,h)),36),-.32),m(new Ve(.119,.032,8,24),-.207),m(new Ve(.508,.02,6,36),-1.136).rotation.x=Math.PI/2;const e=new ae({color:6373675,metalness:.72,roughness:.42});return m(new Fe(.136,16,12),-1.33,e),m(new he(.034,.034,1.39,8),-.65,e),f}function wt(){const f=new xe,g=new ae({color:14593362,metalness:.82,roughness:.3,emissive:7880722}),m=new ae({color:15083539,roughness:.56,emissive:16716546,emissiveIntensity:.86}),l=(h,M,c=g)=>{const L=new re(h,c);L.position.y=M,f.add(L)},e=new Fe(.66,48,20),w=e.attributes.position;for(let h=0;h<w.count;h++){const M=Math.atan2(w.getX(h),w.getZ(h)),c=1-.042*Math.cos(M*12);w.setXYZ(h,w.getX(h)*c,w.getY(h)*.9,w.getZ(h)*c)}e.computeVertexNormals(),l(e,-.95,m),l(new he(.032,.032,1.72,8),-.77);for(const h of[-.395,-1.505])l(new he(.29,.29,.14,24),h);return l(new he(.036,.091,.49,12),-1.83,m),l(new Fe(.085,10,8),-1.65),f}function Qe(f,g=!1){return new Ke({uniforms:{clock:f,gain:{value:1},post:{value:g}},vertexShader:`
      varying vec3 eye,n,local;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        eye=-v.xyz;
        local=position;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      uniform float clock,gain;
      uniform bool post;
      varying vec3 eye,n,local;
      float band(float x,float radius){
        x/=radius;
        return exp(-x*x);
      }
      void main(){
        vec3 N=normalize(n),V=normalize(eye);
        vec3 R=reflect(-V,N);
        float grazing=1.-max(0.,dot(N,V));
        float drift=.093*sin(clock*1.26);
        float key=dot(R,vec3(.81,.56,.16));
        float soft=band(key+.24-drift,.38);
        float reflection=band(key+.26-drift,.091)+.68*band(R.x-.68+.14*R.y,.15);
        vec3 gold=vec3(1.,.558,.16);
        vec3 pale=vec3(1.,.855,.58);
        vec3 color;
        if(post){
          float trim=band(local.y+.41,.017)+band(local.y-.05,.018);
          color=gold*(.058+.094*soft+.075*trim);
          color+=pale*(.25*reflection+.23*trim*soft+.088*grazing);
          color*=.74+.26*gain;
        }else{
          // The small return facets on the rim catch a near-white highlight.
          float rim=1.-smoothstep(.019,.043,abs(local.z));
          float core=band(length(local.xy),.27);
          float cut=clamp(.48+.33*R.y-.2*R.x+.19*R.z,0.,1.);
          float sheen=band(key+.25-drift+.18*local.y,.061);
          float sweep=band(dot(local.xy,vec2(.79,.61))+.79*sin(clock*1.21)+.23*R.x,.053);
          float face=clamp(.49+.43*R.y-.35*R.x,0.,1.);
          color=gold*(.15+.99*cut*cut+.38*soft+.27*core+.56*rim)*(.61+.58*face);
          color+=pale*(.68*reflection+.13*grazing+.28*rim+1.02*sheen);
          color+=vec3(1.,.944,.79)*sweep*(.18+.84*soft+1.56*rim+.83*core);
          color*=gain;
        }
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function je(f){const g=new xe,m=[];for(const M of[-1,1])for(let c=0;c<10;c++){const L=(o,r)=>{const d=oe*(o%10)/10,b=(o%2?.51:1.21)*(r?.944:1);return[b*Math.sin(d),b*Math.cos(d),r?M*.042:0]},z=c+(M>0?1:0),t=c+(M>0?0:1),n=L(z,!0),v=L(t,!0),k=L(z,!1),a=L(t,!1);m.push(0,0,M*.36,...n,...v,...n,...k,...a,...n,...a,...v)}const l=new Pe;l.setAttribute("position",new pe(m,3)),l.computeVertexNormals();const e=new re(l,Qe(f));e.position.y=1.075,g.add(e);const w=[[.01,-.51],[.462,-.46],[.478,-.446],[.478,-.414],[.462,-.396],[.397,-.36],[.203,-.14],[.133,-.05],[.123,.018],[.143,.033],[.143,.066],[.115,.086],[.081,.132],[.071,.504],[.055,.575],[.023,.703],[.001,.85]],h=new re(new $e(w.map(([M,c])=>new Re(M,c)),32),Qe(f,!0));return g.add(h),g}function Ze(f){f.removeFromParent(),f.traverse(g=>{var m,l;g.isInstancedMesh&&g.dispose(),(m=g.geometry)==null||m.dispose(),(l=g.material)==null||l.dispose()})}function kt(f,g,m){const{group:l,ship:e,booster:w,parts:h}=f,M=w.userData.height,c=[],{shine:L,lampField:z,totalHeight:t,bulbClock:n,tear:v,twinkle:k}=m,a={clock:n,tear:v,twinkle:k},[o,r,d,b]=e.userData.strand,u=t.value,S=z.value.image,s=S.getContext("2d");function y(p,C){const{width:D,height:B}=S;for(const x of p){const A=D*(Math.atan2(x.x,x.z)/oe+1)%D,j=B*(1-(x.y+C)/u);for(const T of[A-D,A,A+D]){if(T<-7||T>D+7)continue;s.save(),s.translate(T,j),s.scale(.47,1);const V=s.createRadialGradient(0,0,0,0,0,10);V.addColorStop(0,"white"),V.addColorStop(.28,"rgba(255,255,255,.48)"),V.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=V,s.fillRect(-10,-10,20,20),s.restore()}}z.value.needsUpdate=!0}const R=g.quality==="low";let q=!1;function W(p,C,D,B=!1){return p.add(D),D.traverse(x=>{x.raycast=()=>{},x.frustumCulled=!1}),c.push({object:D,type:C,spiral:B,time:-1,seed:c.length*2.41}),D}function E(p,C,D,{lights:B=!0,foil:x=!0,offset:A=0}={}){const j=p===e?M:0,T=new xe,V=(U,Q=0)=>{const G=(U-o)/r*oe+A,I=Y.smoothstep,se=Math.abs(Math.atan2(Math.sin(G),Math.cos(G)))*180/Math.PI;let O=U-j;const J=(ke,Me,ze)=>1-I(Math.abs(se-ke),Me,ze);let $=.085,de=e.userData.radius;if(p===w)$+=1.25*(J(59,7,23)*(1-I(O,27,30))+J(160,7,19)*(1-I(O,35,38))),$+=.21*J(180,6,13);else{O+=1.6*J(180,22,67)*I(O,.1,2.7)*(1-I(O,5,8)),$+=.22*J(167,7,22)*(1-I(O,35,37)),$+=.42*J(90,8,23)*I(O,12,15)*(1-I(O,16.3,17.6)),$+=4.18*J(90,6,33)*(1-I(O,8.65,15.1))*I(O,-.1,.8);const ke=Math.sin(G)<0,Me=I(O,40.25,43.3)*(1-I(O,45.5,47.2));ke?O-=2.52*J(98,8,82)*Me:O+=.84*J(98,6,54)*I(O,47,49.1),A!==0&&($+=4.12*J(98,8,33)*I(O,41.8,42.35)*(1-I(O,48.7,49.3))),$+=.27*J(97,7,17)*I(O,38,39)*(1-I(O,49,50.1));const{height:ze,ogive:We}=e.userData,me=.26,Be=ze-We-me,Se=(Be*Be+(de-me)**2)/(2*(de-me))+me,Te=Math.max(0,O-We);de+=Math.sqrt(Se*Se-Te*Te)-Se,$-=.175*I(O,38,49)}const Oe=de+d+Q+$;return new Le(Oe*Math.sin(G),O,Oe*Math.cos(G))},le=Math.ceil((D-C)*6),be=new nt(Array.from({length:le+1},(U,Q)=>V(C+Q/le*(D-C)))),ye=(U,Q)=>yt(U,a,j,Q),Ne=new st(be,le,x?.073:.025,5,!1),we=Ne.toNonIndexed();Ne.dispose();const _e=new Float32Array(we.attributes.position.count);for(let U=0;U<le;U++){const Q=be.getPointAt((U+.5)/le).y;_e.fill(Q,U*30,(U+1)*30)}we.setAttribute("branch",new it(_e,1));const tt=new re(we,ye(new ae({color:x?10847568:4011553,metalness:.65,roughness:.38}),"wire"));T.add(tt);const ne=new rt;let Ee=27;const ce=()=>(Ee=Math.imul(1664525,Ee)+1013904223>>>0)/4294967296;if(x){const U=Math.ceil((D-C)*(R?15:46)),Q=new Ue(new lt(.061,.21),ye(new ae({side:ve,metalness:.93,roughness:.22}),"foil"),U);for(let G=0;G<U;G++)ne.position.copy(be.getPoint(G/U)),ne.rotation.set(oe*ce(),oe*ce(),oe*ce()),ne.translateY(.045),ne.scale.y=.5+ce(),ne.updateMatrix(),Q.setMatrixAt(G,ne.matrix),Q.setColorAt(G,new Ce(ce()<.32?14672353:16367200));T.add(Q)}if(B){const U=Math.ceil((D-C)/r*b),Q=new Ue(new ct(.126,0),ye(new ft({color:new Ce(3.95,1.81,.51)}),"bulb"),U),G=[];for(let fe=0;fe<U;fe++){const se=V(C+(D-C)*fe/U,.104);Q.setMatrixAt(fe,new ge().makeTranslation(se.x,se.y,se.z)),G.push(se)}y(G,j),T.add(Q);const I=new ut(new Pe().setFromPoints(G),new Ke({uniforms:{...a,baseH:{value:i(p)},pixels:{value:g.size.height*g.size.dpr}},depthWrite:!1,transparent:!0,blending:dt,vertexShader:et+`
            uniform float pixels; varying float facing;
            void main(){
              vec3 p=fall(position,floor(position.y*.67));
              gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
              vec3 dir=normalize(mat3(modelViewMatrix)*vec3(p.x,0.,p.z));
              vec3 eye=normalize(-(modelViewMatrix*vec4(p,1.)).xyz);
              facing=tear<0.?smoothstep(-.28,.24,dot(dir,eye)):1.;
              gl_PointSize=clamp(.88*pixels*projectionMatrix[1][1]/gl_Position.w,3.,44.);
            }`,fragmentShader:`varying float flick,facing;uniform float twinkle;
            void main(){
              float r=length(gl_PointCoord-.5)*2.;
              float a=exp(-r*6.)+.9*exp(-r*r*99.);
              gl_FragColor=vec4(1.,.58,.24,facing*.48*a*mix(1.,flick,twinkle));
            }`}));T.add(I)}return B&&(L.value=1.32),W(p,B?"lights":"tinsel",T,!0)}function i(p){return p===e?M:0}function N(p,C,D=new Le(0,1,0)){l.updateWorldMatrix(!0,!0);const x=l.worldToLocal(C.clone()).y>=e.position.y?e:w;if(p==="lights"||p==="tinsel"){const j=x.worldToLocal(C.clone()),T=j.y+i(x),V=Y.clamp(T-r/2,i(x)+1,(x===e?u-1:M)-r);return E(x,V,V+r,{lights:p==="lights",foil:p==="tinsel",offset:Math.atan2(j.x,j.z)-(T-o)/r*oe})}if(!["star","bell"].includes(p))return;const A=p==="star"?je(n):qe();return A.position.copy(x.worldToLocal(C.clone().addScaledVector(D,p==="bell"?.54:0))),p==="star"&&Math.abs(D.y)<.92&&A.quaternion.setFromUnitVectors(new Le(0,0,1),D.clone().transformDirection(x.matrixWorld.clone().invert())),W(x,p,A)}function F(){if(q)return;q=!0,E(w,o,M),E(e,M,u-.7);for(const[D,B]of[["booster/gridfin_1",[3.73,-.2,0]],["booster/gridfin_2",[-3.73,-.2,0]],["ship/flap_aft_L",[-3.62,.04,0]],["ship/flap_fwd_R",[3.42,-.78,-.48]]]){const x=D.endsWith("_1")||D.endsWith("fwd_R")?wt():qe();x.position.fromArray(B),W(h[D],"bell",x)}const p=je(n),C=h["ship/nose"];C.geometry.computeBoundingBox(),p.position.y=C.position.y+C.geometry.boundingBox.max.y*C.scale.y-.045,W(e,"star",p),L.value=1.32}function P(p){p==="maxq"&&a.tear.value<0&&(a.tear.value=0),l.updateWorldMatrix(!0,!0);for(const C of c){const{object:D,type:B,time:x}=C;x>=0||(p==="staging"&&B==="bell"?(l.attach(D),C.velocity=D.position.clone().setY(0).normalize().multiplyScalar(5.4),C.velocity.y=3,C.time=0):p==="reentry"&&B==="star"&&(C.time=0))}}function Z(p){var D;if(!c.length)return;const C=a.clock.value+=(D=g.settings)!=null&&D.call(g).reducedMotion?p*.14:p;a.tear.value>=0&&(a.tear.value+=p,a.tear.value>2&&(L.value=0));for(let B=c.length-1;B>=0;B--){const x=c[B],{object:A,seed:j,type:T}=x;let V=!1;x.spiral?V=a.tear.value>4.4:x.time<0?T==="bell"&&(A.rotation.z=.073*Math.sin(C*2.16+j)+(A.userData.swing||0)):(x.time+=p,T==="bell"?(x.velocity.y-=9.81*p,A.position.addScaledVector(x.velocity,p),A.rotateX(3.8*p),A.rotateZ(2.1*p),V=x.time>6):(A.children[0].material.uniforms.gain.value=1+x.time*12,A.scale.setScalar(1-Y.smootherstep(x.time,.16,.94)),V=x.time>.94)),V&&(Ze(A),c.splice(B,1))}}function X(){for(const p of c)Ze(p.object);c.length=0,q=!1,a.tear.value=-1,L.value=0,s.clearRect(0,0,S.width,S.height),z.value.needsUpdate=!0}return{place:N,dress:F,detach:P,update:Z,clear:X,dispose:X,get count(){return c.length},setIllumination(p){L.value=1.32*Y.clamp(p,0,1)},setTwinkle(p){a.twinkle.value=Y.clamp(p,0,1)}}}const Mt=`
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
`,zt=`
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
float aaW=min(.21,fwidth(h)*.59);
float weld=(1.-smoothstep(.007,.042+aaW,seam))*.044/(.044+aaW);
float grind=1.-smoothstep(.024,.145,seam);
float film=sin(48.*seam+1.7*dirt);
diffuseColor.rgb=mix(tint,vec3(.83,.85,.87),.34)*(.98-.62*dirt-.21*weld)
  *mix(vec3(1.),vec3(1.+.108*film,.99,1.-.16*film),grind);
// Rolled steel is polished in bands. Welding pulls each course slightly
// out of round and leaves a straw/blue heat-affected zone on either side.
float courseID=floor(t);
float alloy=hash21(vec2(courseID,stageOffset));
float bend=sin(6.2831853*fract(t));
vec3 longStreak=texture2D(sheet,vec2(angle*9.+azimuth,t*.047+courseID*.21)).rgb-.5;
float heatZone=exp(-seam*11.)*(1.-weld)*smoothstep(.04,.24,1.-aaW*4.);
float wash=sin(seam*40.+dirt*2.35);
diffuseColor.rgb*=mix(vec3(.949,.964,.973),vec3(1.02,1.012,.997),alloy);
diffuseColor.rgb*=1.+longStreak.b*.115;
diffuseColor.rgb*=mix(vec3(1.),vec3(1.+.15*wash,.89,.83-.22*wash),heatZone*.86);
roughnessFactor=clamp(.228+.105*dirt+.064*longStreak.b+.048*(alloy-.45),.18,.32)+.15*weld+.043*heatZone;
vec3 viewAxis=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(0.,1.,0.));
vec3 across=normalize(cross(viewAxis,normal)+vec3(.00001));
float arc=6.2831853*angle;
float lobe=sin(arc*6.+bend*.24+alloy*.6)+.53*sin(arc*19.+t*.32);
float buckle=.017*bend+.007*(alloy-.5)+.008*sin(arc*5.+t*2.);
normal=normalize(normal+across*((sheetData.r-.5)*.19+longStreak.r*.082+lobe*.011)
       +viewAxis*((sheetData.g-.5)*.16+buckle+.016*film*grind));
// Narrow grazing highlights from strip fixtures. Modulate only the metal;
// oxidized seams, ice and black thermal protection remain diffuse.
vec3 reflectedRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
float wall=abs(dot(normalize(reflectedRay.xz+vec2(.00001)),vec2(.8,.6)));
float stripLight=exp(-abs(wall-.71)*37.)+.38*exp(-abs(wall-.28)*57.);
float hangarLit=1.-step(-4500.,modelMatrix[3].x);
diffuseColor.rgb*=.86+.14*wall;
totalEmissiveRadiance+=vec3(.85,.94,1.)*stripLight*(.053+.39*hangarLit)*(1.-.52*weld)*(1.-.6*fillLevel.x);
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
  reflection*=reflection*(.44-.29*dirt);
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
`,St=`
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
  totalEmissiveRadiance=vec3(0.);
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
`;function Xe(f){const g=document.createElement("canvas");g.width=512,g.height=112;const m=g.getContext("2d");m.fillStyle="#fff",m.font="900 63px sans-serif";for(const[l,e]of[..."SPACEX"].entries())m.fillText(e,13+l*50,64);m.fillRect(325,15,4,50),m.font="bold 53px monospace",m.fillText(f,360,62);for(let l=0;l<156;l++)Math.sin(l*7.766)>.08&&m.fillRect(15+l*3,80,2,13);return new Ae(g)}function Dt(f,g,m){f.customProgramCacheKey=()=>m?"vehicle-bell":"vehicle-hardware",f.onBeforeCompile=l=>{l.uniforms.sheet={value:g},l.vertexShader=`varying vec3 bell;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bell=position;`),l.fragmentShader=`uniform sampler2D sheet; varying vec3 bell;
`+l.fragmentShader.replace("#include <metalnessmap_fragment>",m?`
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
    `)}}function Lt(f,g,m,l){f.wrapS=f.wrapT=Ge,f.anisotropy=g.quality==="low"?1:4;const e={value:0},w={value:new Re},h={value:0},M=document.createElement("canvas");M.width=256,M.height=1024;const c=new Ae(M);c.wrapS=Ge;const L={shine:h,lampField:{value:c},totalHeight:{value:m.userData.height+l.userData.height},bulbClock:{value:0},tear:{value:-1},twinkle:{value:.54}},z=new Set,t={},n=[Xe("B22"),Xe("S42")];function v(k){const{kind:a,albedo:o,seam:r=0}=k.userData,d=k.parent===l,b=a==="panel",u=k.parent.userData;if(a==="hardware"||a==="engine"){if(t[a])return t[a];const s=new ae({color:16777215,vertexColors:!0,roughness:a==="engine"?.43:.34,metalness:.82,side:ve});return z.add(s),Dt(s,f,a==="engine"),t[a]=s}const S=new Je({vertexColors:b,metalness:.915,roughness:.33,side:ve,anisotropy:b||g.quality==="low"?0:.54});return z.add(S),S.defines={...S.defines},d&&(S.defines.UPPER=1),b&&(S.defines.PANEL=1),k.userData.cover&&(S.defines.COVER=1),a==="nose"&&(S.defines.NOSE=1),S.onBeforeCompile=s=>{Object.assign(s.uniforms,{sheet:{value:f},stencil:{value:n[Number(d)]},heat:e,fillLevel:w,...L,radius:{value:u.radius},relief:{value:u.tileRise},stencilH:{value:u.stencilHeight},stageOffset:{value:d?m.userData.height:0},tileWidth:{value:u.tile},boundary:{value:new mt(...u.limits)},tint:{value:new Ce(...o||[.65,.66,.68])},azimuth:{value:r/360},pitch:{value:u.pitch},start:{value:d?0:m.getObjectByName("booster/ring_00").userData.base},tank:{value:new H(...u.tank)}}),s.vertexShader=`varying vec3 hull; varying vec3 vObjectNormal; varying vec2 cylinder;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hull=position; vObjectNormal=normal; cylinder=uv;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+Mt+s.fragmentShader.replace("#include <normal_fragment_maps>",(b?"":zt)+(d?St:""))},S}return{materialFor:v,heat:e,frost:w,lighting:L,dispose(){c.dispose(),z.forEach(k=>k.dispose()),f.dispose(),n.forEach(k=>k.dispose())}}}const te=f=>Y.clamp(Number(f)||0,0,1),Ct=new H(0,1,0),Ft=f=>new H().fromArray(f),Pt=f=>new H(0,0,1).applyAxisAngle(Ct,Y.degToRad(f));async function Et(f,{lod:g="high"}={}){const m=g==="low"||g==="far",l=i=>f.asset("spacex/vehicle/"+i),[e,w]=await Promise.all([new ht().setMeshoptDecoder(gt).loadAsync(l(m?"starship-lod.glb":"starship.glb")),new pt().loadAsync(l("steel-"+(m||f.quality==="low"?1024:2048)+".webp"))]),h=e.scene;h.name="starship";const M=h.getObjectByName("booster"),c=h.getObjectByName("ship"),L=Object.create(null),z=Lt(w,f,M,c),t=new Map,n=new Set,v=new Set,k=[];h.traverse(i=>{if(!i.isMesh)return;const N=i.userData.name||i.name;i.name=N,L[N]=i;const F=i.userData;n.add(i.material),v.add(i.geometry),i.material=z.materialFor(i);const P=i.position.clone(),Z=F.hinge?Ft(F.hinge):Pt(F.azimuth||0),X=P.clone().setY(0).normalize();if(X.lengthSq()||X.copy(Z),t.set(i,{pos:P,axis:Z,direction:X,rest:i.quaternion.clone()}),F.kind==="engine"){const p=Number(N.split("_").pop())+(i.parent===c?33:0);k[p]=i}}),n.forEach(i=>i.dispose());const a=c.position.y,o=[0,1,2].map(i=>L["booster/gridfin_"+i]),r={fwdL:"fwd_L",fwdR:"fwd_R",aftL:"aft_L",aftR:"aft_R"},d=(i,N)=>{const{rest:F,axis:P}=t.get(i);i.quaternion.setFromAxisAngle(P,N).multiply(F)};let b=0,u=0;const S=L["ship/payload_door"],s=new H,y=S.position.clone();function R(i){const[N,F,P]=S.userData.track,Z=Y.smootherstep(te(i),0,.42),X=Y.smootherstep(te(i),.32,1);S.rotation.x=-P*Z,s.set(0,F*X,N*Z),S.position.copy(y).add(s)}function q(i,{mode:N="radial"}={}){i=te(i);const F=N==="axial";u=(F?49:30)*Y.smootherstep(i,0,.91),c.position.y=a+b+u;for(const[P,{pos:Z,direction:X}]of t){const p=P.userData,C=P.parent===c,D=Z.y/P.parent.userData.height,B=.23*(1-D)+.095*(1+X.x),x=Y.smootherstep(i,B,1),A=P.position.copy(Z);if(!x)continue;const j=p.kind==="barrel"||p.kind==="nose";if(p.kind==="engine"){const T=Math.hypot(Z.x,Z.z);A.addScaledVector(X,x*T*(F?.46:2.75)),A.y-=x*((F?17:10)-T*1.22)}else if(j)A.y+=x*(D*(F?24:10)+(p.kind==="nose"?5:0));else if(/shield|conduits|hsr/.test(P.name))A.y+=x*(P.name.endsWith("hsr")?F?29:15:P.name.endsWith("shield")?-4:-1);else{const T=p.kind==="panel"?17:p.kind==="door"?13:8;A.addScaledVector(X,(F?.47:1)*T*x),A.y+=x*(D*(F?23:10)+(C&&p.forward?4:0))}}y.copy(S.position),S.position.add(s),h.updateWorldMatrix(!0,!0)}let W=!1;const E={group:h,booster:M,ship:c,parts:L,engines:k,lod:g,texture:w,setFrost(i,N){z.frost.value.set(te(i),te(N))},setHeat(i){z.heat.value=te(i)},setFlaps(i){for(const[N,F]of Object.entries(r))if(Number.isFinite(i[N])){const P=L["ship/flap_"+F];d(P,i[N]*P.userData.side)}},setGridFins(i){o.forEach((N,F)=>{Number.isFinite(i[F])&&d(N,i[F])})},setEngineGimbal(i,N,F){const P=k[i];return P!=null&&P.userData.tvc?(P.quaternion.setFromEuler(new Ye(N,0,F)).multiply(t.get(P).rest),!0):!1},openPayloadDoor:R,separate(i){b=27*te(i)**2,c.position.y=a+b+u},explode:q,update(i){W||(E.decorations.update(i),E.decals.update(i))},dispose(){W||(W=!0,E.decorations.dispose(),E.decals.dispose(),h.removeFromParent(),z.dispose(),v.forEach(i=>i.dispose()),t.clear())}};return h.updateWorldMatrix(!0,!0),E.decals=bt(E,f),E.decorations=kt(E,f,z.lighting),E}export{Et as createStarship};
