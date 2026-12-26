import{B as Fe,c as Q,as as nt,K as xe,F as be,f as q,Q as Ge,ad as $e,k as et,b as ye,M as he,x as Ce,S as it,G as Ae,U as rt,T as lt,i as ct,L as me,O as ft,y as He,n as dt,C as De,aB as ut,w as pt,a1 as ht,a as tt,q as mt,aL as ot,v as Pe,ae as Ie,d as Ue,X as gt,Y as Ve,V as vt,a9 as bt}from"./three--j-7zjwx.js";import{G as je}from"./GLTFLoader-DRcrD4cr.js";import{M as qe}from"./meshopt_decoder.module-BsKuVjbj.js";import{m as xt}from"./BufferGeometryUtils-BsAezCA2.js";class yt extends Fe{constructor(d,g,u,o){super();const D=[],M=[],x=[],p=new Q,z=new nt().getNormalMatrix(d.matrixWorld),k=new xe;k.makeRotationFromEuler(u),k.setPosition(g);const t=new xe;t.copy(k).invert(),a(),this.setAttribute("position",new be(D,3)),this.setAttribute("uv",new be(x,2)),M.length>0&&this.setAttribute("normal",new be(M,3));function a(){let e=[];const l=new Q,f=new Q,y=d.geometry,m=y.attributes.position,F=y.attributes.normal;if(y.index!==null){const i=y.index;for(let r=0;r<i.count;r++)l.fromBufferAttribute(m,i.getX(r)),F?(f.fromBufferAttribute(F,i.getX(r)),v(e,l,f)):v(e,l)}else for(let i=0;i<m.count;i++)l.fromBufferAttribute(m,i),F?(f.fromBufferAttribute(F,i),v(e,l,f)):v(e,l);e=S(e,p.set(1,0,0)),e=S(e,p.set(-1,0,0)),e=S(e,p.set(0,1,0)),e=S(e,p.set(0,-1,0)),e=S(e,p.set(0,0,1)),e=S(e,p.set(0,0,-1));for(let i=0;i<e.length;i++){const r=e[i];x.push(.5+r.position.x/o.x,.5+r.position.y/o.y),r.position.applyMatrix4(k),D.push(r.position.x,r.position.y,r.position.z),r.normal!==null&&M.push(r.normal.x,r.normal.y,r.normal.z)}}function v(e,l,f=null){l.applyMatrix4(d.matrixWorld),l.applyMatrix4(t),f?(f.applyNormalMatrix(z),e.push(new Re(l.clone(),f.clone()))):e.push(new Re(l.clone()))}function S(e,l){const f=[],y=.5*Math.abs(o.dot(l));for(let m=0;m<e.length;m+=3){let F=0,i,r,P,X;const H=e[m+0].position.dot(l)-y,I=e[m+1].position.dot(l)-y,W=e[m+2].position.dot(l)-y,n=H>0,E=I>0,C=W>0;switch(F=(n?1:0)+(E?1:0)+(C?1:0),F){case 0:{f.push(e[m]),f.push(e[m+1]),f.push(e[m+2]);break}case 1:{if(n&&(i=e[m+1],r=e[m+2],P=s(e[m],i,l,y),X=s(e[m],r,l,y)),E){i=e[m],r=e[m+2],P=s(e[m+1],i,l,y),X=s(e[m+1],r,l,y),f.push(P),f.push(r.clone()),f.push(i.clone()),f.push(r.clone()),f.push(P.clone()),f.push(X);break}C&&(i=e[m],r=e[m+1],P=s(e[m+2],i,l,y),X=s(e[m+2],r,l,y)),f.push(i.clone()),f.push(r.clone()),f.push(P),f.push(X),f.push(P.clone()),f.push(r.clone());break}case 2:{n||(i=e[m].clone(),r=s(i,e[m+1],l,y),P=s(i,e[m+2],l,y),f.push(i),f.push(r),f.push(P)),E||(i=e[m+1].clone(),r=s(i,e[m+2],l,y),P=s(i,e[m],l,y),f.push(i),f.push(r),f.push(P)),C||(i=e[m+2].clone(),r=s(i,e[m],l,y),P=s(i,e[m+1],l,y),f.push(i),f.push(r),f.push(P));break}}}return f}function s(e,l,f,y){const m=e.position.dot(f)-y,F=l.position.dot(f)-y,i=m/(m-F),r=new Q(e.position.x+i*(l.position.x-e.position.x),e.position.y+i*(l.position.y-e.position.y),e.position.z+i*(l.position.z-e.position.z));let P=null;return e.normal!==null&&l.normal!==null&&(P=new Q(e.normal.x+i*(l.normal.x-e.normal.x),e.normal.y+i*(l.normal.y-e.normal.y),e.normal.z+i*(l.normal.z-e.normal.z))),new Re(r,P)}}}class Re{constructor(d,g=null){this.position=d,this.normal=g}clone(){const d=this.position.clone(),g=this.normal!==null?this.normal.clone():null;return new this.constructor(d,g)}}const Qe="trees2026.spacex.decals.v1",N="#f4e8ce",pe="#b4281e",oe="#e2ac5e",ae="#0c2031",ce={snowflake:1,holly:1,gift:1,reindeer:1,merry:3.7,date:4,mission:1,number:1.8,"no-step":3.2,"remove-before-flight":6.3,stripes:3.3};function wt(h,d,g){const u=document.createElement("canvas");u.width=h==="mission"?768:512,u.height=Math.round(u.width/ce[h]);const o=u.getContext("2d");o.scale(u.width/512,u.height/512);const D=(k,t,...a)=>{o.beginPath(),o.moveTo(...a[0]);for(const v of a.slice(1))o.lineTo(...v);o.strokeStyle=k,o.lineWidth=t,o.stroke()};function M(k,t,a,v){o.beginPath(),o.arc(k,t,a,0,2*Math.PI),o.fillStyle=v,o.fill()}function x(k,t,a,v,S,s=470){o.textAlign="center",o.textBaseline="middle",o.fillStyle=S,o.font=v,o.fillText(k,t,a,s)}function p(k,t){o.fillStyle=t,o.fill(new Path2D(k))}switch(o.lineJoin="round",o.lineCap="round",h){case"snowflake":o.translate(256,256);for(let t=0;t<6;t++)D(N,16,[0,0],[0,-228]),D(N,14,[-43,-197],[0,-151],[43,-197]),D(N,14,[-67,-157],[0,-94],[67,-157]),D(N,12,[0,-98],[44,-76],[85,-49]),M(0,-225,11,N),o.rotate(Math.PI/3);break;case"holly":for(let t=0;t<2;t++)o.save(),t&&(o.translate(512,0),o.scale(-1,1)),p("M245 318Q215 220 255 174Q168 188 145 77Q87 104 24 39Q62 127 25 182Q134 171 111 262Q199 238 245 318","#174635"),D(oe,6,[60,92],[243,315]),o.restore();for(const[t,a]of[[210,322],[304,310],[266,391]])M(t,a,50,pe),M(t-12,a-17,8,N);break;case"gift":o.fillStyle=pe,o.fillRect(66,175,380,289),o.fillRect(42,133,428,86),o.fillStyle=oe,o.fillRect(226,133,60,331);for(let t=0;t<2;t++)o.translate(512,0),o.scale(-1,1),p("M256 154 C19 176 116 -128 256 154 M224 139 C151 12 106 149 224 139",oe);break;case"reindeer":p("M42 221 L106 247 Q186 211 276 229 L345 130 L365 112 L398 122 L470 155 L453 179 L386 167 Q377 233 312 309 L367 359 L395 465 L371 465 L348 386 L256 318 L170 326 L96 395 L71 470 L50 470 L69 362 L107 306 L83 272 Z",N),p("M190 300 L166 381 L204 472 L180 472 L139 390 L144 300 M317 281 L305 392 L352 459 L323 459 L273 381 L266 307 M368 130 L299 92 L335 146",N),D(N,13,[362,127],[300,61],[264,55],[241,22]),D(N,12,[325,86],[317,23]),D(N,12,[363,123],[379,63],[368,24]),D(N,10,[377,71],[414,41]),M(456,158,13,pe);break;case"mission":let k=function(t,a){const v=Array.from(t),S=Math.min(.197,2.31/v.length);v.forEach((s,e)=>{o.save(),o.translate(256,256),o.rotate((e-(v.length-1)/2)*S*(a?-1:1)),x(s,0,a?199:-197,"bold 33px sans-serif",N,33),o.restore()})};for(const[t,a]of[[249,N],[240,ae],[231,oe],[226,ae],[171,N],[166,ae]])M(256,256,t,a);o.save(),o.beginPath(),o.arc(256,256,163,0,2*Math.PI),o.clip(),M(185,558,265,oe),M(185,566,266,"#214255"),p("M156 353 Q252 293 331 144 Q292 321 156 353",N),p("M332 116 L339 139 L367 147 L339 151 L331 179 L325 151 L301 147 L326 139",oe);for(const[t,a]of[[132,213],[160,299],[221,153],[249,219],[211,261],[144,185],[360,256],[377,219]])M(t,a,3.4,N);x("15",213,214,"bold 80px sans-serif",N),x("26   DEC   2026",255,350,"bold 21px monospace",N),o.restore(),k(d.toUpperCase(),!1),k("STARSHIP",!0),M(58,256,8,oe),M(454,256,8,oe);break;case"number":x(g,256,280,"900 481px monospace",ae);break;case"merry":x("MERRY CHRISTMAS",256,277,"bold 237px Georgia,serif",N);break;case"date":o.fillStyle=ae,o.fillRect(2,51,508,410),x("26 DEC 2026",256,269,"bold 275px monospace",N,423);break;case"stripes":for(let t=0;t<5;t++)p("M0 489 L57 23 H133 L76 489 Z",t===4?pe:oe),o.translate(94,0);break;default:{const t=h==="remove-before-flight";o.fillStyle=t?pe:oe,o.fillRect(5,5,502,502),o.strokeStyle=t?N:ae,o.lineWidth=4,o.strokeRect(11,24,490,464),x(t?"REMOVE BEFORE FLIGHT":"NO STEP",256,265,"900 335px sans-serif",t?N:ae,449)}}const z=new Ce(u);return z.colorSpace=it,z.anisotropy=4,z}function kt(h,d){var k;const g=new Map;let u=0;const o=t=>new Q().fromArray(t),D=()=>[...g.values()].map(t=>({...t.data,point:[...t.data.point],normal:[...t.data.normal]}));function M(t){const a=h.parts[t.part];if(!(a!=null&&a.isMesh)||!Object.hasOwnProperty.call(ce,t.decalId))return;a.updateWorldMatrix(!0,!1);const v=a.localToWorld(o(t.point)),S=o(t.normal).normalize(),s=new Q(0,1,0).cross(S);s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize().applyAxisAngle(S,t.rotation);const e=S.clone().cross(s),l=new xe().makeBasis(s,e,S),f=new Ge().setFromRotationMatrix(l).premultiply(a.getWorldQuaternion(new Ge)),y=t.size*a.getWorldScale(new Q).x,m=new Q(y,y/ce[t.decalId],Math.max(.09,y*.46)),F=[],i=a.userData.kind==="barrel";for(const H of i?a.parent.children:[a]){if(H!==a&&(H.userData.kind!=="barrel"||Math.abs(H.position.y-a.position.y)>t.size+1.85))continue;H.updateWorldMatrix(!0,!1);const I=new yt(H,v,new $e().setFromQuaternion(f),m);if(!I.attributes.position.count){I.dispose();continue}I.applyMatrix4(H.matrixWorld.clone().invert()),F.push({part:H,geo:I})}if(!F.length)return;const r=wt(t.decalId,t.name,t.number),P=new et({map:r,roughness:.14,clearcoat:1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,side:ye,alphaTest:.035});P.forceSinglePass=!0;const X=F.map(({part:H,geo:I})=>{const W=new he(I,P);return W.name=t.id,W.renderOrder=3,W.raycast=()=>{},H.add(W),W});return g.set(t.id,{data:t,pieces:X,material:P,age:0}),t.id}function x(t){const a=g.get(t);return a?(a.pieces.forEach(v=>{v.removeFromParent(),v.geometry.dispose()}),a.material.map.dispose(),a.material.dispose(),g.delete(t)):!1}function p(){for(const t of g.keys())x(t)}const z={ids:Object.keys(ce),playerName:((k=d.params)==null?void 0:k.get("name"))||"FEILCIA",number:"S42",apply(t,a,v,S,s=1,e=0){const l=typeof a=="string"?h.parts[a]:a;if(!(!l||!Object.hasOwnProperty.call(ce,t)||!(S!=null&&S.lengthSq())||!(v!=null&&v.isVector3)||!Number.isFinite(s)||!Number.isFinite(e)||!(s>0)))return l.updateWorldMatrix(!0,!1),M({id:"decal-"+ ++u,decalId:t,part:l.name,point:l.worldToLocal(v.clone()).toArray(),normal:S.clone().transformDirection(l.matrixWorld.clone().invert()).toArray(),size:s,rotation:e,name:String(z.playerName).slice(0,14),number:String(z.number).slice(0,8)})},remove:x,list:D,serialize(){const t=JSON.stringify(D());try{localStorage.setItem(Qe,t)}catch{}return t},load(t){try{const a=t??localStorage.getItem(Qe);if(!a)return 0;const v=typeof a=="string"?JSON.parse(a):a,S=s=>Array.isArray(s)&&s.length===3&&s.every(Number.isFinite);if(!Array.isArray(v)||v.some(s=>!s||!Object.hasOwnProperty.call(ce,s.decalId)||!h.parts[s.part]||!S(s.point)||!S(s.normal)||!o(s.normal).lengthSq()||!Number.isFinite(s.rotation)||!Number.isFinite(s.size)||s.size<=0||!/^decal-\d+$/.test(s.id)||typeof s.name!="string"||typeof s.number!="string")||new Set(v.map(s=>s.id)).size!==v.length)return 0;p();for(const s of v)u=Math.max(u,Number(s.id.slice(6))),M({...s});return g.size}catch{return 0}},update(t){for(const a of g.values())if(a.age<5.5){a.age+=t;const v=q.smootherstep(a.age,0,5.5);a.material.clearcoat=1-.94*v,a.material.roughness=.14+.56*v}},dispose:p};return z}const le=Q,ne=Math.PI*2,at=`
uniform float clock, tear, baseH;
varying float flick;
vec3 fall(vec3 p,float band) {
  float h=p.y+baseH;
  float radius=length(p.xz);
  vec2 radial=p.xz/max(.001,radius);
  p.xz+=radial*(.042*sin(5.*h+clock*2.));
  flick=.62+.38*sin(h*19.52+clock*1.93);
  if(tear<0.)return p;
  // Wire, foil, bulbs and light sprites peel in the same short sections.
  // First clear the nose and the 8.76 m fin envelope, then let the
  // slipstream carry the free sections aft. Fixed-axis drift used to
  // overpower the radial motion and send lamps back through the tanks.
  float variation=.5+.5*sin(floor(band*.67)*3.41+baseH*1.43);
  float age=max(0.,tear-(124.-h)*.012-variation*.14);
  float drop=max(0.,age-.17);
  float spin=max(0.,age-.48)*(.55+.77*variation);
  float kick=max(1.8,9.9-radius)*(1.-exp(-4.4*age));
  p.xz+=radial*(kick+age*(1.65+1.6*variation));
  p.xz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*p.xz;
  p.z+=min(3.8,.8*drop*drop);
  p.y-=drop*(6.+16.*drop);
  return p;
}
`;function Mt(h,d,g,u){return h.customProgramCacheKey=()=>u,h.onBeforeCompile=o=>{Object.assign(o.uniforms,d,{baseH:{value:g}}),o.vertexShader=(u==="wire"?`attribute float branch;
`:"")+at+o.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition=instanceMatrix*mvPosition;
        vec3 pivot=instanceMatrix[3].xyz;
        mvPosition.xyz+=fall(pivot,pivot.y)-pivot;
      #else
        mvPosition.xyz=fall(mvPosition.xyz,branch);
      #endif
      mvPosition=modelViewMatrix*mvPosition;
      gl_Position=projectionMatrix*mvPosition;
    `),u==="bulb"&&(o.fragmentShader=`varying float flick;uniform float twinkle;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(1.,flick,twinkle);`))},h}function Xe(h=!1){const d=new Ae;d.name="Gold bell";const g=h?28:44,u=new me({metalness:.94,roughness:.208,color:15972677});u.onBeforeCompile=p=>{p.vertexShader=`varying float height; varying vec3 bellAxis;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
height=position.y; bellAxis=normalMatrix*vec3(0.,1.,0.);`),p.fragmentShader=`varying float height; varying vec3 bellAxis;
`+p.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      // A soft warm bounce and two narrow reflections on the turned brass.
      vec3 axis=normalize(bellAxis);
      vec3 r=reflect(-normalize(vViewPosition),normal);
      float strip=dot(r,normalize(vec3(.82,.31,.48)));
      float soft=dot(r,axis);
      float glint=exp(-17.*abs(strip-.43))+.65*exp(-11.*abs(strip+.7));
      float gold=.21+.26*smoothstep(-.42,.68,soft)+.095*sin(soft*11.);
      float rim=1.-smoothstep(.012,.037+fwidth(height),abs(height+1.193));
      totalEmissiveRadiance+=vec3(1.,.49,.062)*(gold+.32*rim)+vec3(1.,.78,.34)*glint;
    `)};const o=new me({color:8737309,metalness:.79,roughness:.35}),D=[[0,-.37],[.131,-.379],[.254,-.42],[.344,-.49],[.412,-.61],[.442,-.74],[.468,-.902],[.514,-1.012],[.584,-1.105],[.672,-1.167],[.723,-1.18],[.739,-1.214],[.727,-1.242],[.694,-1.258],[.646,-1.239],[.553,-1.154],[.463,-1.04],[.406,-.934],[.348,-.704],[.31,-.574],[.203,-.501],[0,-.466]],M=new ot(D.reverse().map(p=>new Pe(...p)),g);function x(p,z){const k=xt(z);for(const t of z)t.dispose();d.add(new he(k,p))}return x(u,[M,new Ie(.136,.036,8,20).translate(0,-.259,0),new Ue(.043,.043,.24,10).translate(0,-.062,0),new Ie(.49,.017,6,g).rotateX(Math.PI/2).translate(0,-.953,0)]),x(o,[new Ue(.036,.036,.85,8).translate(0,-.886,0),new gt(.159,16,10).translate(0,-1.327,0)]),d}function Ye(h,d=!1){return new tt({uniforms:{clock:h,gain:{value:1},post:{value:d}},vertexShader:`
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
        vec3 gold=vec3(1.,.498,.116);
        vec3 pale=vec3(1.,.855,.58);
        vec3 color;
        if(post){
          float trim=band(local.y+.424,.028)+band(local.y-.05,.022);
          float bevel=band(local.y+.375,.056);
          float strip=band(R.x+.3*R.y-.49,.17);
          color=gold*(.092+.29*soft+.22*trim+.13*bevel);
          color+=pale*(.64*reflection+.42*trim*soft+.28*grazing+.4*strip);
          color*=.53+.47*smoothstep(-.449,-.391,local.y);
          color*=.74+.26*gain;
        }else{
          // The small return facets on the rim catch a near-white highlight.
          float rim=1.-smoothstep(.019,.043,abs(local.z));
          float core=band(length(local.xy),.27);
          float cut=clamp(.48+.33*R.y-.2*R.x+.19*R.z,0.,1.);
          float sheen=band(key+.25-drift+.18*local.y,.057);
          float sweep=band(dot(local.xy,vec2(.79,.61))+.79*sin(clock*1.21)+.23*R.x,.068);
          float face=clamp(.49+.43*R.y-.35*R.x,0.,1.);
          // The dark horizon interrupts the reflected softbox across a fold.
          // Taper its width into the polished centre boss as the eye moves.
          float skyline=band(R.y+.21*R.x-.24*local.y+.14*drift,.155);
          float returnLight=band(R.x+.29*R.y+.24*local.x-.23+drift,.104);
          color=gold*(.093+1.27*cut*cut+.34*soft+.19*core+.58*rim)*(.55+.62*face);
          color*=1.-.59*skyline*(1.-rim);
          color+=pale*(.45*reflection+.08*grazing+.32*rim+1.32*sheen+.84*returnLight);
          color+=vec3(1.,.91,.66)*sweep*(.07+.58*soft+1.76*rim+1.25*core);
          color*=gain;
        }
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Ze(h){const d=new Ae;d.name="Top star";const g=[];for(const x of[-1,1])for(let p=0;p<10;p++){const z=(e,l)=>{const f=ne*(e%10)/10,y=(e%2?.51:1.21)*(l?.944:1);return[y*Math.sin(f),y*Math.cos(f),l?x*.042:0]},k=p+(x>0?1:0),t=p+(x>0?0:1),a=z(k,!0),v=z(t,!0),S=z(k,!1),s=z(t,!1);g.push(0,0,x*.36,...a,...v,...a,...S,...s,...a,...s,...v)}const u=new Fe;u.setAttribute("position",new be(g,3)),u.computeVertexNormals();const o=new he(u,Ye(h));o.position.y=1.075,d.add(o);const D=[[.01,-.51],[.442,-.467],[.482,-.446],[.482,-.414],[.462,-.396],[.405,-.378],[.388,-.352],[.387,-.323],[.333,-.302],[.203,-.14],[.133,-.05],[.123,.018],[.143,.033],[.143,.066],[.115,.086],[.098,.132],[.089,.504],[.066,.575],[.023,.703],[.001,.85]],M=new he(new ot(D.map(([x,p])=>new Pe(x,p)),32),Ye(h,!0));return d.add(M),d}function Je(h){h.removeFromParent(),h.traverse(d=>{var g,u;d.isInstancedMesh&&d.dispose(),(g=d.geometry)==null||g.dispose(),(u=d.material)==null||u.dispose()})}function zt(h,d,g){const{group:u,ship:o,booster:D,parts:M}=h,x=D.userData.height,p=[],{shine:z,lampField:k,totalHeight:t,bulbClock:a,tear:v,twinkle:S,tipGlow:s}=g,e={clock:a,tear:v,twinkle:S},[l,f,y,m]=o.userData.strand,F=t.value,i=k.value.image,r=i.getContext("2d");function P(c,b){const{width:L,height:R}=i;for(const w of c){const B=L*(Math.atan2(w.x,w.z)/ne+1)%L,A=R*(1-(w.y+b)/F);for(const U of[B-L,B,B+L]){const Y=.47*q.clamp(4.7/Math.hypot(w.x,w.z),.82,3.2);if(U<-10*Y||U>L+10*Y)continue;r.save(),r.translate(U,A),r.scale(Y,1);const V=r.createRadialGradient(0,0,0,0,0,10);V.addColorStop(0,"white"),V.addColorStop(.28,"rgba(255,255,255,.48)"),V.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=V,r.fillRect(-10,-10,20,20),r.restore()}}k.value.needsUpdate=!0}const X=d.quality==="low";let H=!1;function I(c,b,L,R=!1){return c.add(L),L.traverse(w=>{w.raycast=()=>{},w.frustumCulled=!1}),p.push({object:L,type:b,spiral:R,time:-1,seed:p.length*2.41}),L}function W(c,b,L,{lights:R=!0,foil:w=!0,offset:B=0}={}){const A=c===o?x:0,U=new Ae,Y=(G,Z=0)=>{const j=(G-l)/f*ne+B,T=q.smoothstep,re=Math.abs(Math.atan2(Math.sin(j),Math.cos(j)))*180/Math.PI;let _=G-A;const $=(Me,ze,Se)=>1-T(Math.abs(re-Me),ze,Se);let te=.085,ge=o.userData.radius;if(c===D)te+=1.25*($(59,7,23)*(1-T(_,27,30))+$(160,7,19)*(1-T(_,35,38))),te+=.21*$(180,6,13);else{_+=1.6*$(180,22,67)*T(_,.1,2.7)*(1-T(_,5,8)),te+=.22*$(167,7,22)*(1-T(_,35,37)),te+=.42*$(90,8,23)*T(_,12,15)*(1-T(_,16.3,17.6)),te+=4.18*$(90,6,33)*(1-T(_,8.65,15.1))*T(_,-.1,.8);const Me=Math.sin(j)<0,ze=T(_,40.25,43.3)*(1-T(_,45.5,47.2));Me?_-=2.52*$(98,8,82)*ze:_+=.84*$(98,6,54)*T(_,47,49.1),B!==0&&(te+=4.12*$(98,8,33)*T(_,41.8,42.35)*(1-T(_,48.7,49.3))),te+=.27*$(97,7,17)*T(_,38,39)*(1-T(_,49,50.1)),te+=.11*$(145,5,16)*T(_,40.5,41.6)*(1-T(_,42.6,43.8));const{height:Se,ogive:Be}=o.userData,ve=.26,Te=Se-Be-ve,Le=(Te*Te+(ge-ve)**2)/(2*(ge-ve))+ve,We=Math.max(0,_-Be);ge+=Math.sqrt(Le*Le-We*We)-Le,te-=.061*T(_,38,49)}const Ne=ge+y+Z+te;return new le(Ne*Math.sin(j),_,Ne*Math.cos(j))},V=Math.ceil((L-b)*6),fe=new rt(Array.from({length:V+1},(G,Z)=>Y(b+Z/V*(L-b)))),we=(G,Z)=>Mt(G,e,A,Z),Oe=new lt(fe,V,w?.073:.025,5,!1),ke=Oe.toNonIndexed();Oe.dispose();const Ee=new Float32Array(ke.attributes.position.count);for(let G=0;G<V;G++){const Z=fe.getPointAt((G+.5)/V).y;Ee.fill(Z,G*30,(G+1)*30)}ke.setAttribute("branch",new ct(Ee,1));const st=new he(ke,we(new me({color:w?10847568:4011553,metalness:.65,roughness:.38}),"wire"));U.add(st);const ie=new ft;let _e=27;const de=()=>(_e=Math.imul(1664525,_e)+1013904223>>>0)/4294967296;if(w){const G=Math.ceil((L-b)*(X?15:46)),Z=new He(new dt(.061,.21),we(new me({side:ye,metalness:.93,roughness:.22}),"foil"),G);for(let j=0;j<G;j++)ie.position.copy(fe.getPoint(j/G)),ie.rotation.set(ne*de(),ne*de(),ne*de()),ie.translateY(.045),ie.scale.y=.5+de(),ie.updateMatrix(),Z.setMatrixAt(j,ie.matrix),Z.setColorAt(j,new De(de()<.32?14672353:16367200));U.add(Z)}if(R){const G=Math.ceil((L-b)/f*m),Z=new He(new ut(.126,1),we(new pt({color:new De(3.95,1.81,.51)}),"bulb"),G),j=[];for(let ue=0;ue<G;ue++){const re=Y(b+(L-b)*ue/G,.104);Z.setMatrixAt(ue,new xe().makeTranslation(re.x,re.y,re.z)),j.push(re)}P(j,A),U.add(Z);const T=new ht(new Fe().setFromPoints(j),new tt({uniforms:{...e,baseH:{value:n(c)},pixels:{value:d.size.height*d.size.dpr}},depthWrite:!1,transparent:!0,blending:mt,vertexShader:at+`
            uniform float pixels; varying float facing;
            void main(){
              vec3 p=fall(position,position.y);
              gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
              vec3 dir=normalize(mat3(modelViewMatrix)*vec3(p.x,0.,p.z));
              vec3 eye=normalize(-(modelViewMatrix*vec4(p,1.)).xyz);
              facing=mix(smoothstep(-.28,.24,dot(dir,eye)),1.,smoothstep(.04,.72,tear-(124.-position.y-baseH)*.012));
              gl_PointSize=clamp(.88*pixels*projectionMatrix[1][1]/gl_Position.w,3.,44.);
            }`,fragmentShader:`varying float flick,facing;uniform float twinkle;
            void main(){
              float r=length(gl_PointCoord-.5)*2.;
              float a=exp(-r*6.)+.9*exp(-r*r*99.);
              gl_FragColor=vec4(1.,.58,.24,facing*.48*a*mix(1.,flick,twinkle));
            }`}));U.add(T)}return R&&(z.value=1.32),I(c,R?"lights":"tinsel",U,!0)}function n(c){return c===o?x:0}function E(c,b,L=new le(0,1,0)){u.updateWorldMatrix(!0,!0);const w=u.worldToLocal(b.clone()).y>=o.position.y?o:D;if(c==="lights"||c==="tinsel"){const A=w.worldToLocal(b.clone()),U=A.y+n(w),Y=q.clamp(U-f/2,n(w)+1,(w===o?F-1:x)-f);return W(w,Y,Y+f,{lights:c==="lights",foil:c==="tinsel",offset:Math.atan2(A.x,A.z)-(U-l)/f*ne})}if(!["star","bell"].includes(c))return;const B=c==="star"?Ze(a):Xe(X);return B.position.copy(w.worldToLocal(b.clone().addScaledVector(L,c==="bell"?.54:0))),c==="star"&&Math.abs(L.y)<.92&&B.quaternion.setFromUnitVectors(new le(0,0,1),L.clone().transformDirection(w.matrixWorld.clone().invert())),I(w,c,B)}function C(){if(H)return;H=!0,W(D,l,x),W(o,x,F-.7);for(const[L,R]of[["booster/gridfin_1",[4.005,-.25,0]],["booster/gridfin_2",[-4.005,-.25,0]],["ship/flap_aft_L",[-3.62,.04,0]],["ship/flap_fwd_R",[3.42,-.78,-.48]]]){const w=Xe(X);w.position.fromArray(R),I(M[L],"bell",w)}const c=Ze(a),b=M["ship/nose"];b.geometry.computeBoundingBox(),c.position.y=b.position.y+b.geometry.boundingBox.max.y*b.scale.y-.045;for(const L of c.children)L.position.y+=.165;c.userData.fitted=!0,I(o,"star",c),z.value=1.32}function O(c){if(!(c!=="maxq"||e.tear.value>=0)){e.tear.value=0,u.updateWorldMatrix(!0,!0);for(const b of p){if(b.spiral)continue;const L=u.worldToLocal(b.object.getWorldPosition(new le));b.delay=.045+.012*Math.max(0,124-L.y)+.043*(1+Math.sin(b.seed))}}}function J(c,b,L){const{object:R,seed:w,type:B}=c,A=B==="star";c.time<0&&(u.attach(R),c.origin=R.position.clone(),c.attitude=R.quaternion.clone(),c.radial=A?new le(-.74,0,-.67):c.origin.clone().setY(0).normalize(),c.spin=new le(.54+.3*Math.sin(w),.32,Math.cos(w)).normalize(),c.size=R.scale.clone()),c.time=b;const U=(A?6.45:4.4)*(1-Math.exp(-b*2.36)),Y=b*(A?2.7:2.1)+b*b*(A?12.4:14.9);return R.position.copy(c.origin).addScaledVector(c.radial,U+b*(A?2.4:4.4)),R.position.y-=Y,R.position.z+=b*(A?-1.5:2.8*Math.sin(w)),R.quaternion.copy(c.attitude),R.rotateOnAxis(c.spin,b*(L?.48:A?1.28+2.34*q.smoothstep(b,.33,1.21):4.53)),R.scale.copy(c.size).multiplyScalar(1-q.smoothstep(b,2.9,3.62)),b>=3.62}function ee(c){var L,R;if(!p.length)return;const b=e.clock.value+=(L=d.settings)!=null&&L.call(d).reducedMotion?c*.14:c;e.tear.value>=0&&(e.tear.value+=c,e.tear.value>2&&(z.value=0));for(let w=p.length-1;w>=0;w--){const B=p[w],{object:A,seed:U,type:Y}=B;let V=!1;if(B.spiral?V=e.tear.value>4.4:B.delay!=null&&e.tear.value>=B.delay?V=J(B,e.tear.value-B.delay,(R=d.settings)==null?void 0:R.call(d).reducedMotion):Y==="bell"&&(A.rotation.z=.073*Math.sin(b*2.16+U)+(A.userData.swing||0)),Y==="star"&&A.userData.fitted){const fe=1-q.smoothstep(B.time,0,.24);s.value=A.visible&&!V?A.scale.y*fe:0}V&&(Je(A),p.splice(w,1))}}function K(){for(const c of p)Je(c.object);p.length=0,H=!1,e.tear.value=-1,z.value=0,s.value=0,r.clearRect(0,0,i.width,i.height),k.value.needsUpdate=!0}return{place:E,dress:C,detach:O,update:ee,clear:K,dispose:K,get count(){return p.length},setIllumination(c){z.value=1.32*q.clamp(c,0,1)},setTwinkle(c){e.twinkle.value=q.clamp(c,0,1)}}}const St=`
varying vec3 hull; varying vec3 vObjectNormal;
varying vec2 cylinder;
uniform sampler2D sheet, stencil;
uniform vec2 fillLevel;
uniform vec3 tank;
uniform vec4 boundary;
uniform float pitch, tileWidth, heat, azimuth, start, shine, padLight;
uniform float stencilH, radius, stageOffset, relief;
uniform sampler2D lampField;
uniform float totalHeight, bulbClock, twinkle, tear, tipGlow;
uniform vec3 tint;
float hash21(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031,.11369,.13787));
  a += dot(a,a.yzx+19.19);
  return fract((a.x+a.y)*a.z);
}
float frostBand(float h, float lo, float hi, float f) {
  float width=clamp((hi-lo)*.094,.55,2.1);
  return smoothstep(lo-width,lo+width,h) *
    (1.-smoothstep(-width,width,h-mix(lo,hi,f))) * smoothstep(0.,.12,f);
}
// Distance to a flat face of the nearest of two offset triangular sublattices.
vec2 cellAt(vec2 p) {
  vec2 span=vec2(1.,1.7320508);
  vec2 a=mod(p+.5*span,span)-.5*span;
  vec2 b=mod(p,span)-.5*span;
  return dot(a,a)<dot(b,b) ? a : b;
}
`,Lt=`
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
float weld=(1.-smoothstep(.009,.032+aaW,seam))*.048/(.048+aaW);
float grind=1.-smoothstep(.016,.093,seam);
float film=sin(48.*seam+1.7*dirt);
diffuseColor.rgb=mix(tint,vec3(.76,.801,.86),.69)*(.91-.8*dirt-.31*weld)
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
diffuseColor.rgb*=mix(vec3(1.),vec3(1.+.15*wash,.89,.83-.22*wash),heatZone*.65);
roughnessFactor=clamp(.178+.14*dirt+.08*longStreak.b+.061*(alloy-.45),.133,.298)+.195*weld+.055*heatZone;
vec3 viewAxis=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(0.,1.,0.));
vec3 across=normalize(cross(viewAxis,normal)+vec3(.00001));
float arc=6.2831853*angle;
float lobe=sin(arc*6.+bend*.24+alloy*.6)+.53*sin(arc*19.+t*.32);
float buckle=.019*bend+.014*(alloy-.5)+.008*sin(arc*5.+t*2.);
float rollOff=1.-smoothstep(.05,.31,fwidth(x));
float ripples=(sin(arc*17.+t*1.5+alloy)*.0082+sin(arc*49.-bend)*.0041)*rollOff;
// A welded hoop slightly distorts the reflected lights next to its shoulder.
float drawIn=sin(fract(t+.5)*6.28318531)*exp(-seam*4.9)*rollOff;
normal=normalize(normal+across*((sheetData.r-.5)*.162+longStreak.r*.118+lobe*.008+ripples)
       +viewAxis*((sheetData.g-.5)*.145+buckle+.023*film*grind+.052*drawIn));
// Narrow grazing highlights from strip fixtures. Modulate only the metal;
// oxidized seams, ice and black thermal protection remain diffuse.
vec3 reflectedRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
float wall=abs(dot(normalize(reflectedRay.xz+vec2(.00001)),vec2(.8,.6)));
float stripLight=exp(-abs(wall-.71)*37.)+.38*exp(-abs(wall-.28)*57.);
float hangarLit=1.-step(-4500.,modelMatrix[3].x);
diffuseColor.rgb*=.86+.14*wall;
// The long fixtures are broken by columns and the spaces between decks.
float floorHit=h+28.*reflectedRay.y;
float gantryGap=abs(fract((floorHit-14.)/26.+.5)-.5);
float bayOcclusion=.53+.47*smoothstep(.008,.094,gantryGap);
totalEmissiveRadiance+=vec3(.85,.94,1.)*stripLight*.58*hangarLit*bayOcclusion*(1.-.52*weld);
// The PMREM blurs narrow luminaires. Integrate two fixed banks in reflection
// space, broadening the highlights with footprint, surface wear and ice.
vec2 ray=normalize(reflectedRay.xz+vec2(.00001));
float blur=clamp(length(fwidth(ray))*.39,.013,.39);
float spread=.022+roughnessFactor*roughnessFactor;
float front=length(ray-vec2(.212,-.977));
float tower=length(ray-vec2(-.942,-.335));
float beam=exp(-front/(spread+blur))*.048/(spread+blur);
float sideBeam=exp(-tower/(spread*.76+blur))*.036/(spread*.76+blur);
float cone=1.-.52*smoothstep(.28,.75,abs(reflectedRay.y));
float scatter=(1.-.67*weld)*(1.+.58*longStreak.b);
float deckBounce=smoothstep(.45,.93,-reflectedRay.y);
vec3 padReflection=(vec3(2.18,2.53,2.95)*beam+vec3(1.83,1.65,1.42)*sideBeam)*padLight*scatter*cone;
float trussHit=(h+stageOffset+20.+24.*reflectedRay.y-13.)/7.75;
float webShadow=abs(fract(trussHit+.5)-.5);
float deckReturn=1.-smoothstep(.03,.38,webShadow);
padReflection*=.69+.31*bayOcclusion+.38*deckReturn*rollOff;
padReflection+=padLight*deckBounce*vec3(.27,.275,.29)*(.24+stripLight*3.4)*scatter;
// Fine vertically welded doubler plates around the interfaces.
float approach = min(abs(h-66.8),abs(h-5.5));
#ifdef UPPER
  approach = abs(h-3.1);
#endif
float fine=1.-smoothstep(.05,.22,fwidth(x));
vec2 run = abs(fract(vec2(angle*64.,h*5.5))-.5);
float jointMark=(1.-smoothstep(.018,.074,run.x))*fine*(1.-smoothstep(1.66,2.7,approach));
float weldDots = jointMark*(1.-smoothstep(.06,.31,run.y));
diffuseColor.rgb*=1.-.29*jointMark-.45*weldDots;
roughnessFactor+=.104*jointMark;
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
  // Retain the brushed steel under the condensation. Weight the frost
  // by the amount left in the tanks, so it thins over the entire tank
  // instead of leaving a travelling opaque white ring behind.
  float rime=ice*fill*(1.-.78*weld)*clamp(.62+.86*clump+.41*longStreak.b,.14,.95);
  float wet=ice*fill*(1.-.58*weld);
  diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.058*wet),vec3(.62,.70,.755),.19*rime);
  metalnessFactor*=1.-.14*rime;
  roughnessFactor=clamp(roughnessFactor+.133*rime-.033*wet,.108,.63);
  normal=normalize(normal+across*(crystal-.5)*.045*rime);
}
totalEmissiveRadiance+=padReflection*metalnessFactor;
float lampBounce=0.;
if(shine>0.) {
  float stacked=h+stageOffset;
  // Project bulb positions onto the rolled sheet. The reflected glints
  // travel across the grain as the viewing direction changes.
  vec3 viewDir=normalize(vViewPosition);
  vec2 shift=vec2(dot(viewDir,across),dot(viewDir,viewAxis));
  vec2 lampUV=vec2(angle,stacked/totalHeight)+shift*vec2(.009,.0027);
  // Canvas gradients use white RGB even for translucent stops. Radiance is
  // carried in alpha so individual bulb reflections fade to bare metal.
  float bulb=texture2D(lampField,lampUV).a;
  float reflection=bulb*bulb*(.52-.29*dirt);
  float blink=mix(1.,.62+.38*sin(stacked*19.52+bulbClock*1.93),twinkle);
  float torn=smoothstep(.0,.32,tear-(totalHeight-stacked)*.012);
  // Follow the lit end of the two real strands. No light on a future turn.
  float lit=1.-smoothstep(shine/1.32-.01,shine/1.32+.006,stacked/totalHeight);
  float flux=lit*blink*(1.-torn)*smoothstep(0.,.04,shine);
  lampBounce=bulb*flux;
  totalEmissiveRadiance+=vec3(1.,.54,.21)*1.32*reflection*flux*(1.-.8*soot)*metalnessFactor;
}
#ifndef UPPER
  if(!gl_FrontFacing) {
    diffuseColor.rgb*=.27;
    roughnessFactor=.54;
  }
#endif
`,Rt=`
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
  #ifndef PANEL
    // Black thermal protection diffusely scatters the nearest bulbs. Retain
    // the joints and rough ceramic grain without a mirror image of the string.
    if(gl_FrontFacing)totalEmissiveRadiance+=vec3(.135,.054,.013)*lampBounce*
      (1.-.62*joint-.27*rim)*(.84+.32*shade+.48*fiber);
    #ifdef NOSE
      // Let the first visible pixels of the growing brass foot warm the
      // ceramic directly underneath it, without a through-surface sprite.
      float gap=max(0.,totalHeight-stageOffset-h-.046-.275*tipGlow);
      totalEmissiveRadiance+=vec3(.156,.065,.018)*smoothstep(0.,.29,tipGlow)*
        exp(-gap*7.1)*(1.-.6*joint-.26*rim);
    #endif
  #endif
}
`;function Ke(h){const d=document.createElement("canvas");d.width=512,d.height=112;const g=d.getContext("2d");g.fillStyle="#fff",g.font="900 63px sans-serif";for(const[u,o]of[..."SPACEX"].entries())g.fillText(o,13+u*50,64);g.fillRect(325,15,4,50),g.font="bold 53px monospace",g.fillText(h,360,62);for(let u=0;u<156;u++)Math.sin(u*7.766)>.08&&g.fillRect(15+u*3,80,2,13);return new Ce(d)}function Dt(h,d,g){h.customProgramCacheKey=()=>g?"vehicle-bell":"vehicle-hardware",h.onBeforeCompile=u=>{u.uniforms.sheet={value:d},u.vertexShader=`varying vec3 bell;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bell=position;`),u.fragmentShader=`uniform sampler2D sheet; varying vec3 bell;
`+u.fragmentShader.replace("#include <metalnessmap_fragment>",g?`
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
    `)}}function Ft(h,d,g,u){h.wrapS=h.wrapT=Ve,h.anisotropy=d.quality==="low"?1:4;const o={value:0},D={value:new Pe},M={value:0},x=document.createElement("canvas");x.width=256,x.height=1024;const p=new Ce(x);p.wrapS=Ve;const z={shine:M,lampField:{value:p},totalHeight:{value:g.userData.height+u.userData.height},bulbClock:{value:0},tear:{value:-1},twinkle:{value:.54},tipGlow:{value:0}},k=new Set,t={value:0},a={},v=[Ke("B22"),Ke("S42")];function S(s){const{kind:e,albedo:l,seam:f=0}=s.userData,y=s.parent===u,m=e==="panel",F=s.parent.userData;if(e==="hardware"||e==="engine"){if(a[e])return a[e];const r=new me({color:16777215,vertexColors:!0,roughness:e==="engine"?.43:.34,metalness:.82,side:ye});return k.add(r),Dt(r,h,e==="engine"),a[e]=r}const i=new et({vertexColors:m,metalness:.958,roughness:.28,side:ye,anisotropy:0});return k.add(i),i.defines={...i.defines},y&&(i.defines.UPPER=1),m&&(i.defines.PANEL=1),s.userData.cover&&(i.defines.COVER=1),e==="nose"&&(i.defines.NOSE=1),i.onBeforeCompile=r=>{Object.assign(r.uniforms,{sheet:{value:h},stencil:{value:v[Number(y)]},heat:o,fillLevel:D,padLight:t,...z,radius:{value:F.radius},relief:{value:F.tileRise},stencilH:{value:F.stencilHeight},stageOffset:{value:y?g.userData.height:0},tileWidth:{value:F.tile},boundary:{value:new vt(...F.limits)},tint:{value:new De(...l||[.65,.66,.68])},azimuth:{value:f/360},pitch:{value:F.pitch},start:{value:y?0:g.getObjectByName("booster/ring_00").userData.base},tank:{value:new Q(...F.tank)}}),r.vertexShader=`varying vec3 hull; varying vec3 vObjectNormal; varying vec2 cylinder;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hull=position; vObjectNormal=normal; cylinder=uv;`),r.fragmentShader=`uniform mat4 modelMatrix;
`+St+r.fragmentShader.replace("#include <normal_fragment_maps>",(m?"":Lt)+(y?Rt:"")).replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          // The stand's spotlights also illuminate nearby dark structural
          // steel. Give rolled metal a narrower, cooler direct return.
          float coated=metalnessFactor*padLight;
          reflectedLight.directSpecular*=mix(vec3(1.),vec3(.037,.045,.056),coated);
          reflectedLight.indirectSpecular*=mix(1.,.68,coated);
        `)},i}return{materialFor:S,heat:o,frost:D,lighting:z,padLight:t,dispose(){p.dispose(),k.forEach(s=>s.dispose()),h.dispose(),v.forEach(s=>s.dispose())}}}const se=h=>q.clamp(Number(h)||0,0,1),Ct=new Q(0,1,0),At=h=>new Q().fromArray(h),Pt=h=>new Q(0,0,1).applyAxisAngle(Ct,q.degToRad(h));async function Bt(h,{lod:d="high"}={}){const g=d==="low"||d==="far",u=n=>h.asset("spacex/vehicle/"+n),[o,D,M]=await Promise.all([new je().setMeshoptDecoder(qe).loadAsync(u(g?"starship-lod.glb":"starship.glb")),new bt().loadAsync(u("steel-"+(g||h.quality==="low"?1024:2048)+".webp")),new je().setMeshoptDecoder(qe).loadAsync(h.asset("spacex/collar.glb")).then(({scene:n})=>n.getObjectByName("Stringers")).catch(n=>console.warn("Booster stringers unavailable",n))]),x=o.scene;x.name="starship";const p=x.getObjectByName("booster"),z=x.getObjectByName("ship"),k=Object.create(null),t=Ft(D,h,p,z),a=new Map,v=new Set,S=new Set,s=[];x.traverse(n=>{if(!n.isMesh)return;const E=n.userData.name||n.name;n.name=E,k[E]=n;const C=n.userData;v.add(n.material),S.add(n.geometry),n.material=t.materialFor(n);const O=n.position.clone(),J=C.hinge?At(C.hinge):Pt(C.azimuth||0),ee=O.clone().setY(0).normalize();if(ee.lengthSq()||ee.copy(J),a.set(n,{pos:O,axis:J,direction:ee,rest:n.quaternion.clone()}),C.kind==="engine"){const K=Number(E.split("_").pop())+(n.parent===z?33:0);s[K]=n}}),M&&(v.add(M.material),S.add(M.geometry),M.material=k["booster/hsr"].material,p.add(M)),v.forEach(n=>n.dispose());const e=z.position.y,l=[0,1,2].map(n=>k["booster/gridfin_"+n]),f={fwdL:"fwd_L",fwdR:"fwd_R",aftL:"aft_L",aftR:"aft_R"},y=(n,E)=>{const{rest:C,axis:O}=a.get(n);n.quaternion.setFromAxisAngle(O,E).multiply(C)};let m=0,F=0;const i=k["ship/payload_door"],r=new Q,P=i.position.clone();function X(n){const[E,C,O]=i.userData.track,J=q.smootherstep(se(n),0,.42),ee=q.smootherstep(se(n),.32,1);i.rotation.x=-O*J,r.set(0,C*ee,E*J),i.position.copy(P).add(r)}function H(n,{mode:E="radial"}={}){n=se(n),M&&(M.visible=n<.014);const C=E==="axial";F=(C?49:30)*q.smootherstep(n,0,.91),z.position.y=e+m+F;for(const[O,{pos:J,direction:ee}]of a){const K=O.userData,c=O.parent===z,b=J.y/O.parent.userData.height,L=.23*(1-b)+.095*(1+ee.x),R=q.smootherstep(n,L,1),w=O.position.copy(J);if(!R)continue;const B=K.kind==="barrel"||K.kind==="nose";if(K.kind==="engine"){const A=Math.hypot(J.x,J.z);w.addScaledVector(ee,R*A*(C?.46:2.75)),w.y-=R*((C?17:10)-A*1.22)}else if(B)w.y+=R*(b*(C?24:10)+(K.kind==="nose"?5:0));else if(/shield|conduits|hsr/.test(O.name))w.y+=R*(O.name.endsWith("hsr")?C?29:15:O.name.endsWith("shield")?-4:-1);else{const A=K.kind==="panel"?17:K.kind==="door"?13:8;w.addScaledVector(ee,(C?.47:1)*A*R),w.y+=R*(b*(C?23:10)+(c&&K.forward?4:0))}}P.copy(i.position),i.position.add(r),x.updateWorldMatrix(!0,!0)}let I=!1;const W={group:x,booster:p,ship:z,parts:k,engines:s,lod:d,texture:D,setFrost(n,E){t.frost.value.set(se(n),se(E))},setHeat(n){t.heat.value=se(n)},setPadLight(n){t.padLight.value=n},setFlaps(n){for(const[E,C]of Object.entries(f))if(Number.isFinite(n[E])){const O=k["ship/flap_"+C];y(O,n[E]*O.userData.side)}},setGridFins(n){l.forEach((E,C)=>{Number.isFinite(n[C])&&y(E,n[C])})},setEngineGimbal(n,E,C){const O=s[n];return O!=null&&O.userData.tvc?(O.quaternion.setFromEuler(new $e(E,0,C)).multiply(a.get(O).rest),!0):!1},openPayloadDoor:X,separate(n){m=27*se(n)**2,z.position.y=e+m+F},explode:H,update(n){I||(W.decorations.update(n),W.decals.update(n))},dispose(){I||(I=!0,W.decorations.dispose(),W.decals.dispose(),x.removeFromParent(),t.dispose(),S.forEach(n=>n.dispose()),a.clear())}};return x.updateWorldMatrix(!0,!0),W.decals=kt(W,h),W.decorations=zt(W,h,t.lighting),W}export{Bt as createStarship};
