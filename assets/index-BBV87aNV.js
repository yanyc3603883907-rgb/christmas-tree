const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lab-BFSGfT-4.js","./three-BDAF7t1u.js","./GLTFLoader-C6YvtDAh.js","./index-BlkaPnc0.js","./index-faewDxIz.css","./meshopt_decoder.module-BsKuVjbj.js","./look-BunDtz4H.js","./lab-DSCPYFcT.js","./lab-q1OhsPAr.js"])))=>i.map(i=>d[i]);
import{t as Qo,a as ts,_ as bo}from"./index-BlkaPnc0.js";import{B as rt,c as le,w as os,x as Je,F as Xe,f as se,Q as Kt,y as wa,k as Ma,b as Tt,M as be,z as Ft,S as Sa,G as Ie,J as as,T as ss,i as Eo,K as Pt,O as Aa,L as Ot,n as Fe,C as He,U as is,X as Nt,Y as go,a as pe,q as Dt,Z as Ro,v as Ae,_ as Do,d as St,$ as jo,a0 as fo,V as Fo,a1 as za,a2 as Ta,u as Ze,a3 as Da,P as rs,a4 as No,t as st,a5 as ns,a6 as La,a7 as vo,a8 as Wo,a9 as ls,aa as cs,e as fs,ab as ds,g as qo,H as Ca,r as Bo,l as ka,h as us,s as Uo,ac as At,ad as hs,I as Pa,o as Lo,N as Oa,ae as Wt,j as Ea,p as Ra,af as ps,ag as Ko,ah as Zo,ai as ms,A as gs,aj as vs,ak as xs}from"./three-BDAF7t1u.js";import{m as ja,G as Co}from"./GLTFLoader-C6YvtDAh.js";import{M as ko}from"./meshopt_decoder.module-BsKuVjbj.js";import{f as bs}from"./look-BunDtz4H.js";class ys extends rt{constructor(e,t,s,o){super();const f=[],v=[],l=[],r=new le,i=new os().getNormalMatrix(e.matrixWorld),y=new Je;y.makeRotationFromEuler(s),y.setPosition(t);const c=new Je;c.copy(y).invert(),x(),this.setAttribute("position",new Xe(f,3)),this.setAttribute("uv",new Xe(l,2)),v.length>0&&this.setAttribute("normal",new Xe(v,3));function x(){let w=[];const m=new le,S=new le,b=e.geometry,T=b.attributes.position,O=b.attributes.normal;if(b.index!==null){const n=b.index;for(let g=0;g<n.count;g++)m.fromBufferAttribute(T,n.getX(g)),O?(S.fromBufferAttribute(O,n.getX(g)),M(w,m,S)):M(w,m)}else for(let n=0;n<T.count;n++)m.fromBufferAttribute(T,n),O?(S.fromBufferAttribute(O,n),M(w,m,S)):M(w,m);w=A(w,r.set(1,0,0)),w=A(w,r.set(-1,0,0)),w=A(w,r.set(0,1,0)),w=A(w,r.set(0,-1,0)),w=A(w,r.set(0,0,1)),w=A(w,r.set(0,0,-1));for(let n=0;n<w.length;n++){const g=w[n];l.push(.5+g.position.x/o.x,.5+g.position.y/o.y),g.position.applyMatrix4(y),f.push(g.position.x,g.position.y,g.position.z),g.normal!==null&&v.push(g.normal.x,g.normal.y,g.normal.z)}}function M(w,m,S=null){m.applyMatrix4(e.matrixWorld),m.applyMatrix4(c),S?(S.applyNormalMatrix(i),w.push(new yo(m.clone(),S.clone()))):w.push(new yo(m.clone()))}function A(w,m){const S=[],b=.5*Math.abs(o.dot(m));for(let T=0;T<w.length;T+=3){let O=0,n,g,z,k;const p=w[T+0].position.dot(m)-b,P=w[T+1].position.dot(m)-b,d=w[T+2].position.dot(m)-b,u=p>0,L=P>0,D=d>0;switch(O=(u?1:0)+(L?1:0)+(D?1:0),O){case 0:{S.push(w[T]),S.push(w[T+1]),S.push(w[T+2]);break}case 1:{if(u&&(n=w[T+1],g=w[T+2],z=h(w[T],n,m,b),k=h(w[T],g,m,b)),L){n=w[T],g=w[T+2],z=h(w[T+1],n,m,b),k=h(w[T+1],g,m,b),S.push(z),S.push(g.clone()),S.push(n.clone()),S.push(g.clone()),S.push(z.clone()),S.push(k);break}D&&(n=w[T],g=w[T+1],z=h(w[T+2],n,m,b),k=h(w[T+2],g,m,b)),S.push(n.clone()),S.push(g.clone()),S.push(z),S.push(k),S.push(z.clone()),S.push(g.clone());break}case 2:{u||(n=w[T].clone(),g=h(n,w[T+1],m,b),z=h(n,w[T+2],m,b),S.push(n),S.push(g),S.push(z)),L||(n=w[T+1].clone(),g=h(n,w[T+2],m,b),z=h(n,w[T],m,b),S.push(n),S.push(g),S.push(z)),D||(n=w[T+2].clone(),g=h(n,w[T],m,b),z=h(n,w[T+1],m,b),S.push(n),S.push(g),S.push(z));break}}}return S}function h(w,m,S,b){const T=w.position.dot(S)-b,O=m.position.dot(S)-b,n=T/(T-O),g=new le(w.position.x+n*(m.position.x-w.position.x),w.position.y+n*(m.position.y-w.position.y),w.position.z+n*(m.position.z-w.position.z));let z=null;return w.normal!==null&&m.normal!==null&&(z=new le(w.normal.x+n*(m.normal.x-w.normal.x),w.normal.y+n*(m.normal.y-w.normal.y),w.normal.z+n*(m.normal.z-w.normal.z))),new yo(g,z)}}}class yo{constructor(e,t=null){this.position=e,this.normal=t}clone(){const e=this.position.clone(),t=this.normal!==null?this.normal.clone():null;return new this.constructor(e,t)}}const Jo="trees2026.spacex.decals.v1",ye="#f4e8ce",It="#b4281e",_e="#e2ac5e",vt="#0c2031",kt={snowflake:1,holly:1,gift:1,reindeer:1,merry:3.7,date:4,mission:1,number:1.8,"no-step":3.2,"remove-before-flight":6.3,stripes:3.3};function ws(a,e,t){const s=document.createElement("canvas");s.width=a==="mission"?768:512,s.height=Math.round(s.width/kt[a]);const o=s.getContext("2d");o.scale(s.width/512,s.height/512);const f=(y,c,...x)=>{o.beginPath(),o.moveTo(...x[0]);for(const M of x.slice(1))o.lineTo(...M);o.strokeStyle=y,o.lineWidth=c,o.stroke()};function v(y,c,x,M){o.beginPath(),o.arc(y,c,x,0,2*Math.PI),o.fillStyle=M,o.fill()}function l(y,c,x,M,A,h=470){o.textAlign="center",o.textBaseline="middle",o.fillStyle=A,o.font=M,o.fillText(y,c,x,h)}function r(y,c){o.fillStyle=c,o.fill(new Path2D(y))}switch(o.lineJoin="round",o.lineCap="round",a){case"snowflake":o.translate(256,256);for(let c=0;c<6;c++)f(ye,16,[0,0],[0,-228]),f(ye,14,[-43,-197],[0,-151],[43,-197]),f(ye,14,[-67,-157],[0,-94],[67,-157]),f(ye,12,[0,-98],[44,-76],[85,-49]),v(0,-225,11,ye),o.rotate(Math.PI/3);break;case"holly":for(let c=0;c<2;c++)o.save(),c&&(o.translate(512,0),o.scale(-1,1)),r("M245 318Q215 220 255 174Q168 188 145 77Q87 104 24 39Q62 127 25 182Q134 171 111 262Q199 238 245 318","#174635"),f(_e,6,[60,92],[243,315]),o.restore();for(const[c,x]of[[210,322],[304,310],[266,391]])v(c,x,50,It),v(c-12,x-17,8,ye);break;case"gift":o.fillStyle=It,o.fillRect(66,175,380,289),o.fillRect(42,133,428,86),o.fillStyle=_e,o.fillRect(226,133,60,331);for(let c=0;c<2;c++)o.translate(512,0),o.scale(-1,1),r("M256 154 C19 176 116 -128 256 154 M224 139 C151 12 106 149 224 139",_e);break;case"reindeer":r("M42 221 L106 247 Q186 211 276 229 L345 130 L365 112 L398 122 L470 155 L453 179 L386 167 Q377 233 312 309 L367 359 L395 465 L371 465 L348 386 L256 318 L170 326 L96 395 L71 470 L50 470 L69 362 L107 306 L83 272 Z",ye),r("M190 300 L166 381 L204 472 L180 472 L139 390 L144 300 M317 281 L305 392 L352 459 L323 459 L273 381 L266 307 M368 130 L299 92 L335 146",ye),f(ye,13,[362,127],[300,61],[264,55],[241,22]),f(ye,12,[325,86],[317,23]),f(ye,12,[363,123],[379,63],[368,24]),f(ye,10,[377,71],[414,41]),v(456,158,13,It);break;case"mission":let y=function(c,x){const M=Array.from(c),A=Math.min(.197,2.31/M.length);M.forEach((h,w)=>{o.save(),o.translate(256,256),o.rotate((w-(M.length-1)/2)*A*(x?-1:1)),l(h,0,x?199:-197,"bold 33px sans-serif",ye,33),o.restore()})};for(const[c,x]of[[249,ye],[240,vt],[231,_e],[226,vt],[171,ye],[166,vt]])v(256,256,c,x);o.save(),o.beginPath(),o.arc(256,256,163,0,2*Math.PI),o.clip(),v(185,558,265,_e),v(185,566,266,"#214255"),r("M156 353 Q252 293 331 144 Q292 321 156 353",ye),r("M332 116 L339 139 L367 147 L339 151 L331 179 L325 151 L301 147 L326 139",_e);for(const[c,x]of[[132,213],[160,299],[221,153],[249,219],[211,261],[144,185],[360,256],[377,219]])v(c,x,3.4,ye);l("15",213,214,"bold 80px sans-serif",ye),l("26   DEC   2026",255,350,"bold 21px monospace",ye),o.restore(),y(e.toUpperCase(),!1),y("STARSHIP",!0),v(58,256,8,_e),v(454,256,8,_e);break;case"number":l(t,256,280,"900 481px monospace",vt);break;case"merry":l("MERRY CHRISTMAS",256,277,"bold 237px Georgia,serif",ye);break;case"date":o.fillStyle=vt,o.fillRect(2,51,508,410),l("26 DEC 2026",256,269,"bold 275px monospace",ye,423);break;case"stripes":for(let c=0;c<5;c++)r("M0 489 L57 23 H133 L76 489 Z",c===4?It:_e),o.translate(94,0);break;default:{const c=a==="remove-before-flight";o.fillStyle=c?It:_e,o.fillRect(5,5,502,502),o.strokeStyle=c?ye:vt,o.lineWidth=4,o.strokeRect(11,24,490,464),l(c?"REMOVE BEFORE FLIGHT":"NO STEP",256,265,"900 335px sans-serif",c?ye:vt,449)}}const i=new Ft(s);return i.colorSpace=Sa,i.anisotropy=4,i}function Ms(a,e){var y;const t=new Map;let s=0;const o=c=>new le().fromArray(c),f=()=>[...t.values()].map(c=>({...c.data,point:[...c.data.point],normal:[...c.data.normal]}));function v(c){const x=a.parts[c.part];if(!(x!=null&&x.isMesh)||!Object.hasOwnProperty.call(kt,c.decalId))return;x.updateWorldMatrix(!0,!1);const M=x.localToWorld(o(c.point)),A=o(c.normal).normalize(),h=new le(0,1,0).cross(A);h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize().applyAxisAngle(A,c.rotation);const w=A.clone().cross(h),m=new Je().makeBasis(h,w,A),S=new Kt().setFromRotationMatrix(m).premultiply(x.getWorldQuaternion(new Kt)),b=c.size*x.getWorldScale(new le).x,T=new le(b,b/kt[c.decalId],Math.max(.09,b*.46)),O=[],n=x.userData.kind==="barrel";for(const p of n?x.parent.children:[x]){if(p!==x&&(p.userData.kind!=="barrel"||Math.abs(p.position.y-x.position.y)>c.size+1.85))continue;p.updateWorldMatrix(!0,!1);const P=new ys(p,M,new wa().setFromQuaternion(S),T);if(!P.attributes.position.count){P.dispose();continue}P.applyMatrix4(p.matrixWorld.clone().invert()),O.push({part:p,geo:P})}if(!O.length)return;const g=ws(c.decalId,c.name,c.number),z=new Ma({map:g,roughness:.14,clearcoat:1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,side:Tt,alphaTest:.035});z.forceSinglePass=!0;const k=O.map(({part:p,geo:P})=>{const d=new be(P,z);return d.name=c.id,d.renderOrder=3,d.raycast=()=>{},p.add(d),d});return t.set(c.id,{data:c,pieces:k,material:z,age:0}),c.id}function l(c){const x=t.get(c);return x?(x.pieces.forEach(M=>{M.removeFromParent(),M.geometry.dispose()}),x.material.map.dispose(),x.material.dispose(),t.delete(c)):!1}function r(){for(const c of t.keys())l(c)}const i={ids:Object.keys(kt),playerName:((y=e.params)==null?void 0:y.get("name"))||"FEILCIA",number:"S42",apply(c,x,M,A,h=1,w=0){const m=typeof x=="string"?a.parts[x]:x;if(!(!m||!Object.hasOwnProperty.call(kt,c)||!(A!=null&&A.lengthSq())||!(M!=null&&M.isVector3)||!Number.isFinite(h)||!Number.isFinite(w)||!(h>0)))return m.updateWorldMatrix(!0,!1),v({id:"decal-"+ ++s,decalId:c,part:m.name,point:m.worldToLocal(M.clone()).toArray(),normal:A.clone().transformDirection(m.matrixWorld.clone().invert()).toArray(),size:h,rotation:w,name:String(i.playerName).slice(0,14),number:String(i.number).slice(0,8)})},remove:l,list:f,serialize(){const c=JSON.stringify(f());try{localStorage.setItem(Jo,c)}catch{}return c},load(c){try{const x=c??localStorage.getItem(Jo);if(!x)return 0;const M=typeof x=="string"?JSON.parse(x):x,A=h=>Array.isArray(h)&&h.length===3&&h.every(Number.isFinite);if(!Array.isArray(M)||M.some(h=>!h||!Object.hasOwnProperty.call(kt,h.decalId)||!a.parts[h.part]||!A(h.point)||!A(h.normal)||!o(h.normal).lengthSq()||!Number.isFinite(h.rotation)||!Number.isFinite(h.size)||h.size<=0||!/^decal-\d+$/.test(h.id)||typeof h.name!="string"||typeof h.number!="string")||new Set(M.map(h=>h.id)).size!==M.length)return 0;r();for(const h of M)s=Math.max(s,Number(h.id.slice(6))),v({...h});return t.size}catch{return 0}},update(c){for(const x of t.values())if(x.age<5.5){x.age+=c;const M=se.smootherstep(x.age,0,5.5);x.material.clearcoat=1-.94*M,x.material.roughness=.14+.56*M}},dispose:r};return i}const Ct=le,wt=Math.PI*2,Fa=`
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
`;function Ss(a,e,t,s){return a.customProgramCacheKey=()=>s,a.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{baseH:{value:t}}),o.vertexShader=(s==="wire"?`attribute float branch;
`:"")+Fa+o.vertexShader.replace("#include <project_vertex>",`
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
    `),s==="bulb"&&(o.fragmentShader=`varying float flick;uniform float twinkle;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(1.,flick,twinkle);`))},a}function _o(a=!1){const e=new Ie;e.name="Gold bell";const t=a?28:44,s=new Pt({metalness:.94,roughness:.208,color:15972677});s.onBeforeCompile=r=>{r.vertexShader=`varying float height; varying vec3 bellAxis;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
height=position.y; bellAxis=normalMatrix*vec3(0.,1.,0.);`),r.fragmentShader=`varying float height; varying vec3 bellAxis;
`+r.fragmentShader.replace("#include <emissivemap_fragment>",`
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
    `)};const o=new Pt({color:8737309,metalness:.79,roughness:.35}),f=[[0,-.37],[.131,-.379],[.254,-.42],[.344,-.49],[.412,-.61],[.442,-.74],[.468,-.902],[.514,-1.012],[.584,-1.105],[.672,-1.167],[.723,-1.18],[.739,-1.214],[.727,-1.242],[.694,-1.258],[.646,-1.239],[.553,-1.154],[.463,-1.04],[.406,-.934],[.348,-.704],[.31,-.574],[.203,-.501],[0,-.466]],v=new Ro(f.reverse().map(r=>new Ae(...r)),t);function l(r,i){const y=ja(i);for(const c of i)c.dispose();e.add(new be(y,r))}return l(s,[v,new Do(.136,.036,8,20).translate(0,-.259,0),new St(.043,.043,.24,10).translate(0,-.062,0),new Do(.49,.017,6,t).rotateX(Math.PI/2).translate(0,-.953,0)]),l(o,[new St(.036,.036,.85,8).translate(0,-.886,0),new jo(.159,16,10).translate(0,-1.327,0)]),e}function $o(a,e=!1){return new pe({uniforms:{clock:a,gain:{value:1},post:{value:e}},vertexShader:`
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
      }`})}function ea(a){const e=new Ie;e.name="Top star";const t=[];for(const l of[-1,1])for(let r=0;r<10;r++){const i=(w,m)=>{const S=wt*(w%10)/10,b=(w%2?.51:1.21)*(m?.944:1);return[b*Math.sin(S),b*Math.cos(S),m?l*.042:0]},y=r+(l>0?1:0),c=r+(l>0?0:1),x=i(y,!0),M=i(c,!0),A=i(y,!1),h=i(c,!1);t.push(0,0,l*.36,...x,...M,...x,...A,...h,...x,...h,...M)}const s=new rt;s.setAttribute("position",new Xe(t,3)),s.computeVertexNormals();const o=new be(s,$o(a));o.position.y=1.075,e.add(o);const f=[[.01,-.51],[.442,-.467],[.482,-.446],[.482,-.414],[.462,-.396],[.405,-.378],[.388,-.352],[.387,-.323],[.333,-.302],[.203,-.14],[.133,-.05],[.123,.018],[.143,.033],[.143,.066],[.115,.086],[.098,.132],[.089,.504],[.066,.575],[.023,.703],[.001,.85]],v=new be(new Ro(f.map(([l,r])=>new Ae(l,r)),32),$o(a,!0));return e.add(v),e}function ta(a){a.removeFromParent(),a.traverse(e=>{var t,s;e.isInstancedMesh&&e.dispose(),(t=e.geometry)==null||t.dispose(),(s=e.material)==null||s.dispose()})}function As(a,e,t){const{group:s,ship:o,booster:f,parts:v}=a,l=f.userData.height,r=[],{shine:i,lampField:y,totalHeight:c,bulbClock:x,tear:M,twinkle:A,tipGlow:h}=t,w={clock:x,tear:M,twinkle:A},[m,S,b,T]=o.userData.strand,O=c.value,n=y.value.image,g=n.getContext("2d");function z(E,N){const{width:q,height:R}=n;for(const G of E){const Y=q*(Math.atan2(G.x,G.z)/wt+1)%q,X=R*(1-(G.y+N)/O);for(const ee of[Y-q,Y,Y+q]){const J=.47*se.clamp(4.7/Math.hypot(G.x,G.z),.82,3.2);if(ee<-10*J||ee>q+10*J)continue;g.save(),g.translate(ee,X),g.scale(J,1);const te=g.createRadialGradient(0,0,0,0,0,10);te.addColorStop(0,"white"),te.addColorStop(.28,"rgba(255,255,255,.48)"),te.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=te,g.fillRect(-10,-10,20,20),g.restore()}}y.value.needsUpdate=!0}const k=e.quality==="low";let p=!1;function P(E,N,q,R=!1){return E.add(q),q.traverse(G=>{G.raycast=()=>{},G.frustumCulled=!1}),r.push({object:q,type:N,spiral:R,time:-1,seed:r.length*2.41}),q}function d(E,N,q,{lights:R=!0,foil:G=!0,offset:Y=0}={}){const X=E===o?l:0,ee=new Ie,J=(he,U=0)=>{const Q=(he-m)/S*wt+Y,K=se.smoothstep,ge=Math.abs(Math.atan2(Math.sin(Q),Math.cos(Q)))*180/Math.PI;let B=he-X;const V=(Se,Le,Lt)=>1-K(Math.abs(ge-Se),Le,Lt);let $=.085,Z=o.userData.radius;if(E===f)$+=1.25*(V(59,7,23)*(1-K(B,27,30))+V(160,7,19)*(1-K(B,35,38))),$+=.21*V(180,6,13);else{B+=1.6*V(180,22,67)*K(B,.1,2.7)*(1-K(B,5,8)),$+=.22*V(167,7,22)*(1-K(B,35,37)),$+=.42*V(90,8,23)*K(B,12,15)*(1-K(B,16.3,17.6)),$+=4.18*V(90,6,33)*(1-K(B,8.65,15.1))*K(B,-.1,.8);const Se=Math.sin(Q)<0,Le=K(B,40.25,43.3)*(1-K(B,45.5,47.2));Se?B-=2.52*V(98,8,82)*Le:B+=.84*V(98,6,54)*K(B,47,49.1),Y!==0&&($+=4.12*V(98,8,33)*K(B,41.8,42.35)*(1-K(B,48.7,49.3))),$+=.27*V(97,7,17)*K(B,38,39)*(1-K(B,49,50.1)),$+=.11*V(145,5,16)*K(B,40.5,41.6)*(1-K(B,42.6,43.8));const{height:Lt,ogive:Ut}=o.userData,gt=.26,$t=Lt-Ut-gt,Ht=($t*$t+(Z-gt)**2)/(2*(Z-gt))+gt,eo=Math.max(0,B-Ut);Z+=Math.sqrt(Ht*Ht-eo*eo)-Ht,$-=.061*K(B,38,49)}const ce=Z+b+U+$;return new Ct(ce*Math.sin(Q),B,ce*Math.cos(Q))},te=Math.ceil((q-N)*6),xe=new as(Array.from({length:te+1},(he,U)=>J(N+U/te*(q-N)))),fe=(he,U)=>Ss(he,w,X,U),Te=new ss(xe,te,G?.073:.025,5,!1),oe=Te.toNonIndexed();Te.dispose();const me=new Float32Array(oe.attributes.position.count);for(let he=0;he<te;he++){const U=xe.getPointAt((he+.5)/te).y;me.fill(U,he*30,(he+1)*30)}oe.setAttribute("branch",new Eo(me,1));const Re=new be(oe,fe(new Pt({color:G?10847568:4011553,metalness:.65,roughness:.38}),"wire"));ee.add(Re);const De=new Aa;let Ve=27;const qe=()=>(Ve=Math.imul(1664525,Ve)+1013904223>>>0)/4294967296;if(G){const he=Math.ceil((q-N)*(k?15:46)),U=new Ot(new Fe(.061,.21),fe(new Pt({side:Tt,metalness:.93,roughness:.22}),"foil"),he);for(let Q=0;Q<he;Q++)De.position.copy(xe.getPoint(Q/he)),De.rotation.set(wt*qe(),wt*qe(),wt*qe()),De.translateY(.045),De.scale.y=.5+qe(),De.updateMatrix(),U.setMatrixAt(Q,De.matrix),U.setColorAt(Q,new He(qe()<.32?14672353:16367200));ee.add(U)}if(R){const he=Math.ceil((q-N)/S*T),U=new Ot(new is(.126,1),fe(new Nt({color:new He(3.95,1.81,.51)}),"bulb"),he),Q=[];for(let de=0;de<he;de++){const ge=J(N+(q-N)*de/he,.104);U.setMatrixAt(de,new Je().makeTranslation(ge.x,ge.y,ge.z)),Q.push(ge)}z(Q,X),ee.add(U);const K=new go(new rt().setFromPoints(Q),new pe({uniforms:{...w,baseH:{value:u(E)},pixels:{value:e.size.height*e.size.dpr}},depthWrite:!1,transparent:!0,blending:Dt,vertexShader:Fa+`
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
            }`}));ee.add(K)}return R&&(i.value=1.32),P(E,R?"lights":"tinsel",ee,!0)}function u(E){return E===o?l:0}function L(E,N,q=new Ct(0,1,0)){s.updateWorldMatrix(!0,!0);const G=s.worldToLocal(N.clone()).y>=o.position.y?o:f;if(E==="lights"||E==="tinsel"){const X=G.worldToLocal(N.clone()),ee=X.y+u(G),J=se.clamp(ee-S/2,u(G)+1,(G===o?O-1:l)-S);return d(G,J,J+S,{lights:E==="lights",foil:E==="tinsel",offset:Math.atan2(X.x,X.z)-(ee-m)/S*wt})}if(!["star","bell"].includes(E))return;const Y=E==="star"?ea(x):_o(k);return Y.position.copy(G.worldToLocal(N.clone().addScaledVector(q,E==="bell"?.54:0))),E==="star"&&Math.abs(q.y)<.92&&Y.quaternion.setFromUnitVectors(new Ct(0,0,1),q.clone().transformDirection(G.matrixWorld.clone().invert())),P(G,E,Y)}function D(){if(p)return;p=!0,d(f,m,l),d(o,l,O-.7);for(const[q,R]of[["booster/gridfin_1",[4.005,-.25,0]],["booster/gridfin_2",[-4.005,-.25,0]],["ship/flap_aft_L",[-3.62,.04,0]],["ship/flap_fwd_R",[3.42,-.78,-.48]]]){const G=_o(k);G.position.fromArray(R),P(v[q],"bell",G)}const E=ea(x),N=v["ship/nose"];N.geometry.computeBoundingBox(),E.position.y=N.position.y+N.geometry.boundingBox.max.y*N.scale.y-.045;for(const q of E.children)q.position.y+=.165;E.userData.fitted=!0,P(o,"star",E),i.value=1.32}function C(E){if(!(E!=="maxq"||w.tear.value>=0)){w.tear.value=0,s.updateWorldMatrix(!0,!0);for(const N of r){if(N.spiral)continue;const q=s.worldToLocal(N.object.getWorldPosition(new Ct));N.delay=.045+.012*Math.max(0,124-q.y)+.043*(1+Math.sin(N.seed))}}}function j(E,N,q){const{object:R,seed:G,type:Y}=E,X=Y==="star";E.time<0&&(s.attach(R),E.origin=R.position.clone(),E.attitude=R.quaternion.clone(),E.radial=X?new Ct(-.74,0,-.67):E.origin.clone().setY(0).normalize(),E.spin=new Ct(.54+.3*Math.sin(G),.32,Math.cos(G)).normalize(),E.size=R.scale.clone()),E.time=N;const ee=(X?6.45:4.4)*(1-Math.exp(-N*2.36)),J=N*(X?2.7:2.1)+N*N*(X?12.4:14.9);return R.position.copy(E.origin).addScaledVector(E.radial,ee+N*(X?2.4:4.4)),R.position.y-=J,R.position.z+=N*(X?-1.5:2.8*Math.sin(G)),R.quaternion.copy(E.attitude),R.rotateOnAxis(E.spin,N*(q?.48:X?1.28+2.34*se.smoothstep(N,.33,1.21):4.53)),R.scale.copy(E.size).multiplyScalar(1-se.smoothstep(N,2.9,3.62)),N>=3.62}function F(E){var q,R;if(!r.length)return;const N=w.clock.value+=(q=e.settings)!=null&&q.call(e).reducedMotion?E*.14:E;w.tear.value>=0&&(w.tear.value+=E,w.tear.value>2&&(i.value=0));for(let G=r.length-1;G>=0;G--){const Y=r[G],{object:X,seed:ee,type:J}=Y;let te=!1;if(Y.spiral?te=w.tear.value>4.4:Y.delay!=null&&w.tear.value>=Y.delay?te=j(Y,w.tear.value-Y.delay,(R=e.settings)==null?void 0:R.call(e).reducedMotion):J==="bell"&&(X.rotation.z=.073*Math.sin(N*2.16+ee)+(X.userData.swing||0)),J==="star"&&X.userData.fitted){const xe=1-se.smoothstep(Y.time,0,.24);h.value=X.visible&&!te?X.scale.y*xe:0}te&&(ta(X),r.splice(G,1))}}function W(){for(const E of r)ta(E.object);r.length=0,p=!1,w.tear.value=-1,i.value=0,h.value=0,g.clearRect(0,0,n.width,n.height),y.value.needsUpdate=!0}return{place:L,dress:D,detach:C,update:F,clear:W,dispose:W,get count(){return r.length},setIllumination(E){i.value=1.32*se.clamp(E,0,1)},setTwinkle(E){w.twinkle.value=se.clamp(E,0,1)}}}const zs=`
varying vec3 hull; varying vec3 vObjectNormal;
varying vec2 cylinder;
uniform sampler2D sheet, stencil;
uniform vec2 fillLevel;
uniform vec3 tank;
uniform vec4 boundary;
uniform float pitch, tileWidth, heat, start, shine, padLight;
uniform bool flapCover;
uniform float stencilH, radius, stageOffset, relief;
uniform sampler2D lampField;
uniform float totalHeight, bulbClock, twinkle, tear, tipGlow;
#ifndef PANEL
varying vec4 plate;
#endif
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
`,Ts=`
vec3 tint=plate.rgb;
float azimuth=plate.w;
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
`,Ds=`
#ifdef PANEL
  vec2 surface=vec2(hull.x-hull.z*.14,hull.y);
  if(flapCover)surface.x=hull.z+abs(hull.x)*.38;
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
`;function oa(a){const e=document.createElement("canvas");e.width=512,e.height=112;const t=e.getContext("2d");t.fillStyle="#fff",t.font="900 63px sans-serif";for(const[s,o]of[..."SPACEX"].entries())t.fillText(o,13+s*50,64);t.fillRect(325,15,4,50),t.font="bold 53px monospace",t.fillText(a,360,62);for(let s=0;s<156;s++)Math.sin(s*7.766)>.08&&t.fillRect(15+s*3,80,2,13);return new Ft(e)}function Ls(a,e,t){a.customProgramCacheKey=()=>"vehicle-machined",a.onBeforeCompile=s=>{s.uniforms.sheet={value:e},s.uniforms.engineBell={value:t},s.vertexShader=`varying vec3 bell;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bell=position;`),s.fragmentShader=`uniform bool engineBell; uniform sampler2D sheet; varying vec3 bell;
`+s.fragmentShader.replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      if(engineBell){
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
      } else {
        vec2 local=bell.xy+bell.z*vec2(.57,.78);
        vec3 rolled=texture2D(sheet,local*vec2(.46,.37)).rgb-.5;
        float wear=texture2D(sheet,local*.093).b-.5;
        diffuseColor.rgb*=vec3(.89,.92,.95)*(.88+rolled.b*1.3+wear*.65);
        roughnessFactor=clamp(.37+rolled.b*.78+wear*.35,.25,.57);
      }
    `)}}function Cs(a,e,t,s){a.wrapS=a.wrapT=fo,a.anisotropy=e.quality==="low"?1:4;const o={value:0},f={value:new Ae},v={value:0},l=document.createElement("canvas");l.width=256,l.height=1024;const r=new Ft(l);r.wrapS=fo;const i={shine:v,lampField:{value:r},totalHeight:{value:t.userData.height+s.userData.height},bulbClock:{value:0},tear:{value:-1},twinkle:{value:.54},tipGlow:{value:0}},y=new Set,c={value:0},x={},M=[oa("B22"),oa("S42")];function A(h){const{kind:w,albedo:m,seam:S=0}=h.userData,b=h.parent===s,T=w==="panel",O=h.parent.userData;if(w==="hardware"||w==="engine"){if(x[w])return x[w];const g=new Pt({color:16777215,vertexColors:!0,roughness:w==="engine"?.43:.34,metalness:.82,side:Tt});return y.add(g),Ls(g,a,w==="engine"),x[w]=g}const n=new Ma({vertexColors:T,metalness:.958,roughness:.28,side:Tt,anisotropy:0});if(y.add(n),n.defines={...n.defines},b&&(n.defines.UPPER=1),T&&(n.defines.PANEL=1),w==="nose"&&(n.defines.NOSE=1),!T){const g=new Eo(new Float32Array(4*h.geometry.attributes.position.count),4),z=m||[.65,.66,.68];for(let k=0;k<g.count;k++)g.setXYZW(k,z[0],z[1],z[2],S/360);h.geometry.setAttribute("course",g)}return n.customProgramCacheKey=()=>"vehicle-sheet",n.onBeforeCompile=g=>{Object.assign(g.uniforms,{sheet:{value:a},stencil:{value:M[Number(b)]},heat:o,fillLevel:f,padLight:c,...i,radius:{value:O.radius},relief:{value:O.tileRise},stencilH:{value:O.stencilHeight},stageOffset:{value:b?t.userData.height:0},tileWidth:{value:O.tile},boundary:{value:new Fo(...O.limits)},flapCover:{value:!!h.userData.cover},pitch:{value:O.pitch},start:{value:b?0:t.getObjectByName("booster/ring_00").userData.base},tank:{value:new le(...O.tank)}}),g.vertexShader=(T?"":`attribute vec4 course; varying vec4 plate;
`)+`varying vec3 hull; varying vec3 vObjectNormal; varying vec2 cylinder;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(T?"":"plate=course; ")+"hull=position; vObjectNormal=normal; cylinder=uv;"),g.fragmentShader=`uniform mat4 modelMatrix;
`+zs+g.fragmentShader.replace("#include <normal_fragment_maps>",(T?"":Ts)+(b?Ds:"")).replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          // The stand's spotlights also illuminate nearby dark structural
          // steel. Give rolled metal a narrower, cooler direct return.
          float coated=metalnessFactor*padLight;
          reflectedLight.directSpecular*=mix(vec3(1.),vec3(.037,.045,.056),coated);
          reflectedLight.indirectSpecular*=mix(1.,.68,coated);
        `)},n}return{materialFor:A,heat:o,frost:f,lighting:i,padLight:c,dispose(){r.dispose(),y.forEach(h=>h.dispose()),a.dispose(),M.forEach(h=>h.dispose())}}}const xt=a=>se.clamp(Number(a)||0,0,1),ks=new le(0,1,0),Ps=a=>new le().fromArray(a),Os=a=>new le(0,0,1).applyAxisAngle(ks,se.degToRad(a));async function Na(a,{lod:e="high"}={}){const t=e==="low"||e==="far",s=u=>a.asset("spacex/vehicle/"+u),[o,f,v]=await Promise.all([new Co().setMeshoptDecoder(ko).loadAsync(s(t?"starship-lod.glb":"starship.glb")),new za().loadAsync(s("steel-"+(t||a.quality==="low"?1024:2048)+".webp")),new Co().setMeshoptDecoder(ko).loadAsync(a.asset("spacex/collar.glb")).then(({scene:u})=>u.getObjectByName("Stringers")).catch(u=>console.warn("Booster stringers unavailable",u))]),l=o.scene;l.name="starship";const r=l.getObjectByName("booster"),i=l.getObjectByName("ship"),y=Object.create(null),c=Cs(f,a,r,i),x=new Map,M=new Set,A=new Set,h=[];l.traverse(u=>{if(!u.isMesh)return;const L=u.userData.name||u.name;u.name=L,y[L]=u;const D=u.userData;M.add(u.material),A.add(u.geometry),u.material=c.materialFor(u);const C=u.position.clone(),j=D.hinge?Ps(D.hinge):Os(D.azimuth||0),F=C.clone().setY(0).normalize();if(F.lengthSq()||F.copy(j),x.set(u,{pos:C,axis:j,direction:F,rest:u.quaternion.clone()}),D.kind==="engine"){const W=Number(L.split("_").pop())+(u.parent===i?33:0);h[W]=u}}),v&&(M.add(v.material),A.add(v.geometry),v.material=y["booster/hsr"].material,r.add(v)),M.forEach(u=>u.dispose());const w=i.position.y,m=[0,1,2].map(u=>y["booster/gridfin_"+u]),S={fwdL:"fwd_L",fwdR:"fwd_R",aftL:"aft_L",aftR:"aft_R"},b=(u,L)=>{const{rest:D,axis:C}=x.get(u);u.quaternion.setFromAxisAngle(C,L).multiply(D)};let T=0,O=0;const n=y["ship/payload_door"],g=new le,z=n.position.clone();function k(u){const[L,D,C]=n.userData.track,j=se.smootherstep(xt(u),0,.42),F=se.smootherstep(xt(u),.32,1);n.rotation.x=-C*j,g.set(0,D*F,L*j),n.position.copy(z).add(g)}function p(u,{mode:L="radial"}={}){u=xt(u),v&&(v.visible=u<.014);const D=L==="axial";O=(D?49:30)*se.smootherstep(u,0,.91),i.position.y=w+T+O;for(const[C,{pos:j,direction:F}]of x){const W=C.userData,E=C.parent===i,N=j.y/C.parent.userData.height,q=.23*(1-N)+.095*(1+F.x),R=se.smootherstep(u,q,1),G=C.position.copy(j);if(!R)continue;const Y=W.kind==="barrel"||W.kind==="nose";if(W.kind==="engine"){const X=Math.hypot(j.x,j.z);G.addScaledVector(F,R*X*(D?.46:2.75)),G.y-=R*((D?17:10)-X*1.22)}else if(Y)G.y+=R*(N*(D?24:10)+(W.kind==="nose"?5:0));else if(/shield|conduits|hsr/.test(C.name))G.y+=R*(C.name.endsWith("hsr")?D?29:15:C.name.endsWith("shield")?-4:-1);else{const X=W.kind==="panel"?17:W.kind==="door"?13:8;G.addScaledVector(F,(D?.47:1)*X*R),G.y+=R*(N*(D?23:10)+(E&&W.forward?4:0))}}z.copy(n.position),n.position.add(g),l.updateWorldMatrix(!0,!0)}let P=!1;const d={group:l,booster:r,ship:i,parts:y,engines:h,lod:e,texture:f,setFrost(u,L){c.frost.value.set(xt(u),xt(L))},setHeat(u){c.heat.value=xt(u)},setPadLight(u){c.padLight.value=u},setFlaps(u){for(const[L,D]of Object.entries(S))if(Number.isFinite(u[L])){const C=y["ship/flap_"+D];b(C,u[L]*C.userData.side)}},setGridFins(u){m.forEach((L,D)=>{Number.isFinite(u[D])&&b(L,u[D])})},setEngineGimbal(u,L,D){const C=h[u];return C!=null&&C.userData.tvc?(C.quaternion.setFromEuler(new wa(L,0,D)).multiply(x.get(C).rest),!0):!1},openPayloadDoor:k,separate(u){T=27*xt(u)**2,i.position.y=w+T+O},explode:p,update(u){P||(d.decorations.update(u),d.decals.update(u))},dispose(){P||(P=!0,d.decorations.dispose(),d.decals.dispose(),l.removeFromParent(),c.dispose(),A.forEach(u=>u.dispose()),x.clear())}};return l.updateWorldMatrix(!0,!0),d.decals=Ms(d,a),d.decorations=As(d,a,c.lighting),d}const gr=Object.freeze(Object.defineProperty({__proto__:null,createStarship:Na},Symbol.toStringTag,{value:"Module"}));function Wa(a,e,t){t.updateMatrixWorld(),t.coordinateSystem!==a.coordinateSystem&&(t.coordinateSystem=a.coordinateSystem,t.updateCoordinateSystem()),e.updateMatrixWorld();const s=new Je,o=t.children.map(i=>new La().setFromProjectionMatrix(s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse))),f=new Ie;e.traverseVisible(i=>{!t.layers.test(i.layers)||!(i.isMesh||i.isLine||i.isPoints||i.isSprite)||(!i.frustumCulled||o.some(y=>i.isSprite?y.intersectsSprite(i):y.intersectsObject(i)))&&f.children.push(i)});const v=a.getRenderTarget(),l=a.getActiveCubeFace(),r=a.getActiveMipmapLevel();try{a.setRenderTarget(t.renderTarget,0),a.compile(f,t.children[0],e)}finally{a.setRenderTarget(v,l,r)}}function Es(a){const e=a.renderer,t=new Ta(a.quality==="low"?64:128,{type:Ze}),s=new Da(.1,175,t),o=new rs(e),f=new Map,v={a:{value:null},b:{value:null},phase:{value:0}},l=new be(new Fe(2,2),new pe({uniforms:v,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D a,b; uniform float phase; void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),phase);}"}));l.frustumCulled=!1;const r=new No;let i;function y(x,M,A){if(!f.has(x)){A?s.position.copy(A):s.position.setScalar(0),x==="hangar"&&a.quality==="low"&&Wa(e,M,s),s.update(e,M);const h=o.fromCubemap(t.texture);h.texture.name="Gulf / "+x,f.set(x,h)}return f.get(x).texture}function c(x,M,A){if(i&&v.a.value===x&&v.b.value===M&&v.phase.value===A)return i.texture;i||(i=new st(x.image.width,x.image.height,{type:Ze,depthBuffer:!1}),i.texture.mapping=ns);const h=e.getRenderTarget();v.a.value=x,v.b.value=M,v.phase.value=A;try{e.setRenderTarget(i),e.render(l,r)}finally{e.setRenderTarget(h)}return i.texture}return{take:y,dissolve:c,has:x=>f.has(x),dispose(){for(const x of f.values())x.dispose();t.dispose(),o.dispose(),i==null||i.dispose(),l.geometry.dispose(),l.material.dispose()}}}function Rs(a,e,t,s){let o,f,v=0;const l=new le(10,1.25,-119);return{prepare(r,i,y){if(v>=6||!e.visible)return;const c=Math.abs(i.position.z+119)<=20;if(!c&&i.position.z>-2e3)return;const x=a.renderer;if(!o){const T=a.profile.post&&x.extensions.has("EXT_color_buffer_float");o=new Ta(T?256:128,{type:T?Ze:ls,generateMipmaps:!0,minFilter:Wo,magFilter:vo}),f=new Da(.18,440,o),f.position.copy(l),f.updateMatrixWorld(),f.coordinateSystem=x.coordinateSystem,f.updateCoordinateSystem()}const M=t.visible,A=y.value,h=x.getRenderTarget(),w=x.getActiveCubeFace(),m=x.getActiveMipmapLevel(),S=x.shadowMap.autoUpdate,b=x.shadowMap.needsUpdate;x.shadowMap.autoUpdate=x.shadowMap.needsUpdate=!1,y.value=0,e.visible=t.visible=!1;try{v===0&&a.quality==="low"&&Wa(x,r,f);do o.texture.generateMipmaps=v===5,x.setRenderTarget(o,v),x.render(r,f.children[v]),v++;while((c||!a.profile.post)&&v<6);v===6&&(s.street.value=o.texture,s.hasStreet.value=1)}finally{x.setRenderTarget(h,w,m),x.shadowMap.autoUpdate=S,x.shadowMap.needsUpdate=b,e.visible=!0,t.visible=M,y.value=A}},dispose(){o==null||o.dispose()}}}const js=`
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
  }`,ie=se.lerp,dt=a=>se.clamp(a,0,1),we=(a,e,t)=>se.smoothstep(a,e,t),ze=-2.015,Pe=2.094,to=[{x:-1.405,r:.369,well:.407},{x:1.405,r:.407,well:.452}],aa=.089,nt=0,sa=1,Be=2,Ge=3,Ne=4,ia=5,ra=6,Fs=7,$e=8,na=9,Ns=10,bt=11,yt=[[ze,.897,.665,.598,.67],[-1.962,.932,.701,.642,.68],[-1.75,.98,.805,.774,.718],[-1.44,.996,.882,.865,.751],[-1.17,.982,.906,.908,.766],[-1.055,.971,.915,.947,.767],[-.68,.945,.934,1.179,.724],[-.34,.94,.951,1.37,.678],[-.115,.942,.965,1.432,.665],[.2,.953,.985,1.45,.661],[.56,.976,1.009,1.41,.675],[.92,.997,1.029,1.338,.698],[1.26,1.009,1.041,1.245,.728],[1.58,1.008,1.041,1.155,.766],[1.916,.97,1.028,1.068,.816],[Pe,.925,1.013,1.018,.857]];function lt(a,e){let t=1;for(;t<yt.length-1&&a>yt[t][0];)t++;const s=yt[Math.max(0,t-2)],o=yt[t-1],f=yt[t],v=yt[Math.min(yt.length-1,t+1)],l=f[0]-o[0],r=dt((a-o[0])/l),i=(f[e]-s[e])/(f[0]-s[0])*l,y=(v[e]-o[e])/(v[0]-o[0])*l;return ie(o[e],f[e],r*r*(3-2*r))+r*(1-r)*((1-r)*i-r*y)}function la(a){const e=[],t=[],s=[],o=(p,P)=>Array.from({length:p+1},(d,u)=>P(u/p));function f(p,P,d,u){const L=Array.isArray(P)?P.length-1:P,D=Array.isArray(d)?d.length-1:d,C=e.length/3;for(let j=0;j<=L;j++)for(let F=0;F<=D;F++){const W=Array.isArray(P)?P[j]:j/L,E=Array.isArray(d)?d[F]:F/D;if(e.push(...u(W,E)),t.push(p),j&&F){const N=C+j*(D+1)+F,q=N-D-1;s.push(q-1,q,N,q-1,N,N-1)}}}const v=a?64:16,l=a?80:20,r=(p,P,d)=>f(p,P,1,(u,L)=>d(u)[L]),i=(p,P)=>p+(p===ze?-.197:aa)*(1-Math.pow(Math.abs(P),4)),y=p=>lt(p,2),c=p=>.301-.055*(1-we(p,ze,-1.83))+.068*we(p,-1.05,1.17)+.107*we(p,1.04,Pe),x=p=>.141+.058*we(p,-.31,Pe)+.081*we(p,1.8,Pe),M=(p,P)=>(p<0?.061:-.045)*(1-we(P,x(p),c(p)+.14)),A=(p,P)=>{const d=1-we(Math.abs(Math.abs(p)-1.405),.08,.84),u=we(p,ze,ze+.21)*(1-we(p,Pe-.16,Pe)),L=-.046*(1-P)**2+(.022-.009*d)*Math.sin(Math.PI*P)+.0135*Math.sin(2*Math.PI*P)*(1-.8*d);return lt(p,1)+u*L-.016*(1-u)*(1-P)},h=(p,P)=>A(p,dt((P-c(p))/(y(p)-c(p)))),w=(p,P,d,u=0)=>{const L=we(p,ze,ze+.16)*(1-we(p,Pe-.16,Pe)),D=1-dt((P-x(p))/(c(p)-x(p)));return[p+(1-L)*M(p,P),P,d*(h(p,P)-(.022+.032*L)*D*D+u)]},m=-1.09,S=-.053,b=p=>ie(.532,.72,dt((p-ze)/(m-ze))),T=(p,P,d)=>{const u=P<.72?P/.72:(P-.72)/.28,L=lt(p,1),D=y(p),C=lt(p,3),j=lt(p,4),F=we(p,-1.17,-.48)*(1-we(p,1.22,1.91)),W=C-.036*F+.006,E=P<.72?ie(C,W,u*u):ie(W,D,u)+(.009+.017*F)*Math.sin(u*Math.PI),N=P<.72?j*u:ie(j,L,u),q=ie(C,D,(N/L)**4),R=b(p),Y=we(p,ze,-1.72)*(1-we(p,-1.41,m))*(.036*we(P,R-.04,R+.075)*(1-we(P,R+.075,1))-.012*we(P,.25,R)*(1-we(P,R,R+.06))),X=-.197*(1-(N/lt(ze,1))**4)*(1-dt((p-ze)/.74))**4+aa*(1-(N/lt(Pe,1))**4)*dt((p-1.48)/(Pe-1.48))**4;return[p+X,ie(q,E,we(p,ze,-1.36)*(1-we(p,1.6,Pe)))+Y,d*N]},[O,n]=to,g=[[ze,O.x-O.well],[O.x+O.well,n.x-n.well],[n.x+n.well,Pe]],z=[];for(const[p,[P,d]]of g.entries()){const u=a?p===1?32:11:p===1?9:3;if(z.push(...o(u,L=>[ie(P,d,L),c(ie(P,d,L))])),p<to.length){const{x:L,r:D,well:C}=to[p];z.push(...o(a?48:13,j=>{const F=Math.PI*j,W=L-C*Math.cos(F);return[W,Math.max(c(W),D+C*Math.sin(F))]}))}}for(const p of[-1,1]){f(nt,z,a?16:4,([d,u],L)=>w(d,ie(u,y(d),L),p));for(const[d,u]of g){f(Be,a?20:5,6,(L,D)=>{const C=ie(d,u,L);return w(C,ie(x(C),c(C),D),p)});for(const L of[d,u])L!==ze&&L!==Pe&&f(Be,1,6,(D,C)=>{const j=w(L,ie(x(L),c(L),C),p);return j[2]=ie(p*.659,j[2],D),j});a&&r($e,30,L=>[0,1].map(D=>{const C=ie(d,u,L);return w(C,c(C)+.006*D,p,.002)}))}for(const d of[!1,!0])f(nt,a?32:7,a?14:4,(u,L)=>{const D=ie(ze,m,u),C=b(D);return T(D,d?ie(C,1,L):C*L,p)});for(const[d,u,L]of[[m,S,sa],[S,Pe,nt]]){const D=(a?27:7)*(u===Pe?2:1);f(L,D,a?14:4,(C,j)=>T(ie(d,u,C),.72*j,p)),f(nt,D,a?10:3,(C,j)=>T(ie(d,u,C),.72+.28*j,p))}const P=(d,u,L=.007)=>{const D=ie(-.965,1.19,d),C=dt((D-.52)/.67),j=1-dt((D+.965)/.235),F=.107+.14*C**2+.829*j**3,W=.951-.163*we(D,-.84,.67)-.54*(.5*C+.5*C**2),E=T(D,.72+.28*ie(F,W,u),p);return E[1]+=L*.63,E[2]+=L*p,E};if(f(sa,v,a?6:2,(d,u)=>P(d,u)),a){for(const d of[0,1])r($e,v,u=>[0,1].map(L=>P(u,d+(d?1:-1)*L*.043,.01)));r(Fs,v,d=>[0,1].map(u=>P(d,1.043+u*.016,.012))),r(Be,12,d=>[0,1].map(u=>P(.733-.045*d+u*.022,d,.012))),r($e,30,d=>[0,1].map(u=>{const L=T(ie(m,S,d),.72+.013*u,p);return L[1]+=.004,L}));for(const d of[m,S])r($e,20,u=>[0,1].map(L=>{const D=T(d+(L-.5)*.017,u*.72,p);return D[1]+=.004,D}));for(const d of[-1,1])r(bt,36,u=>[0,1].map(L=>{const D=(d<0?-.93+.037*u:.342+.195*u+.016*Math.sin(u*Math.PI))+L*.014;return w(D,ie(c(D),y(D)+.005,u),p,.005)})),r(bt,8,u=>[0,1].map(L=>{const D=(d<0?-.893:.537)+L*.014,C=T(D,.72+.28*ie(d<0?.927:.756,1,u),p);return C[1]+=.003,C[2]+=.005*p,C}));r(na,8,d=>[0,1].map(u=>w(-1.881+.03*d+.011*u,.318+.185*d,p,.0035))),r(ra,8,d=>[0,1].map(u=>{const L=ie(2.002,Pe,d);return w(L,c(L)+.013+.013*u,p,.004)})),r(Be,8,d=>[0,1].map(u=>w(-1.031+.097*d,.808+.033*u+.009*d,p,.006))),r(bt,8,d=>[0,1].map(u=>w(-1.025+.077*d,.816+.014*u+.01*d,p,.007))),r(bt,32,d=>[0,1].map(u=>{const L=ie(ze,m,d),D=T(L,b(L)-u*.014,p);return D[1]+=.002+.006*u,D})),r(bt,10,d=>[0,1].map(u=>{const L=ie(ze,-1.596,d);return w(L,.653+.159*d+.009*u,p,.004)}))}for(const{x:d,r:u,well:L}of to){const D=(W,E,N)=>[d+W*Math.cos(E),u+W*Math.sin(E),p*N],C=(W,E,N)=>{const q=W*Math.PI,R=d+E*Math.cos(q);return w(R,Math.max(c(R),u+E*Math.sin(q)),p,N)};r(nt,l,W=>[C(W,L-.001,-.003),C(W,L+.011,.001)]),r(Be,l,W=>[C(W,L-.011,-.012),C(W,L+.001,-.002)]),f($e,l,1,(W,E)=>D(E*(L+.008),W*Math.PI,.715)),r($e,l,W=>[D(L-.011,W*Math.PI,.71),C(W,L-.011,-.011)]);for(const W of[d-L,d+L])c(W)<u&&f($e,1,1,(E,N)=>[W,ie(c(W),u,N),p*ie(.71,h(W,ie(c(W),u,N)),E)]);const j=a?[[0,.727,Be],[.342,.727,Ge],[.362,.743,Ge],[.372,.768,Ge],[.375,.799,Ge],[.375,.904,Ge],[.371,.931,Ge],[.361,.948,Ge],[.349,.959,Ge],[.341,.958,Ge],[.338,.955,Be],[.337,.962,Ne],[.332,.97,Ne],[.327,.972,Ne],[.321,.971,Ne],[.316,.973,Ne],[.258,.977,Ne],[.254,.976,Ne],[.251,.974,Ne],[.035,.983,Ne],[.01,.984,Ne],[0,.984,Ne]]:[[0,.728,Be],[.375,.728,Ge],[.375,.948,Ge],[.337,.961,Ge],[.332,.972,Ne],[.254,.976,Ne],[.035,.983,Ne],[0,.984,Ne]],F=(W,E,N)=>{const q=D(E*u/.369,W*2*Math.PI,N);return q[1]=Math.max(1e-4,q[1]),q};for(let W=1;W<j.length;W++){const[E,N]=j[W-1],[q,R,G]=j[W];r(G,l,Y=>[F(Y,E,N),F(Y,q,R)])}}}for(const p of[!0,!1]){const P=p?ze:Pe,d=D=>p?.56+.076*Math.abs(D)**3:.91+.017*Math.abs(D)**2,u=(D,C,j=0)=>{const F=w(P,C,1);return[F[0]+i(P,D)-P+(p?-1:1)*j,C,F[2]*D]},L=(D,C,j,F,W,E=0,N=v,q=1)=>f(D,N,q,(R,G)=>{const Y=ie(C,j,R);return u(Y,ie(F(Y),W(Y),G),E)});if(L(Be,-1,1,()=>x(P),()=>c(P),0,v,6),L(nt,-1,1,()=>c(P),D=>d(D)-.022,0,v,a?9:3),L(nt,-1,1,D=>d(D)-.022,D=>d(D)+.022),L(nt,-1,1,D=>d(D)+.022,D=>ie(lt(P,3),y(P),Math.abs(D)**4)+.001),L($e,-1,1,D=>d(D)-.022-.025*we(Math.abs(D),.69,.95),D=>d(D)+.021,.006),L(p?ia:ra,-.976,.976,D=>d(D)-.006,D=>d(D)+.01,.009),p){f(Be,v,6,(D,C)=>u((D*2-1)*ie(.756,.666,C),ie(.202,.303,C),.011)),L(bt,-.756,.756,()=>.194,()=>.203,.013);for(const D of[-1,1]){for(let C=0;C<5;C++)L(ia,D*(.755+C*.04),D*(.789+C*.04),j=>d(j)-.032,j=>d(j)-.012,.011,4);L(na,D*.96,D*.98,C=>d(C)-.033,C=>d(C)+.005,.011,4)}if(a)for(let D=0;D<4;D++)L(bt,-.659,.659,()=>.218+D*.022,()=>.223+D*.022,.014)}if(a){let j=function(F,W,E){for(let N=0;N<F.length;N++)for(let q=0;q<15;q++)if(C[F[N]][q]==="1"){const R=N*4-2*F.length+.5;f($e,1,1,(G,Y)=>u((p?1:-1)*(R+q%3+G)*W,D+E-(Math.floor(q/3)+Y)*W*1.52,.026))}};const D=p?.456:.62;f(Be,8,1,(F,W)=>u((F-.5)*.376,D+(W-.5)*.16,.015)),f(Ns,8,1,(F,W)=>u((F-.5)*.358,D+(W-.5)*.148,.022));const C={T:"111010010010010",X:"101101010101101","-":"000000111000000",2:"111001111100111",0:"111101101101111",6:"111100111101111",E:"111100110100111",A:"010101111101101",S:"111100111001111"};j("TX-2026",.011,.026),j("TEXAS",.004,.065)}f(Be,v,1,(D,C)=>{const j=u(2*D-1,x(P));return[ie(P+M(P,x(P)),j[0],C),j[1],j[2]]})}f(Be,a?48:12,1,(p,P)=>{const d=ie(ze,Pe,p);return[w(d,x(d),1)[0],x(d),(P-.5)*1.366]});for(const[p,P]of g)for(const d of[-1,1])f(Be,a?20:5,1,(u,L)=>{const D=ie(p,P,u),C=w(D,x(D),d);return[C[0],C[1],ie(d*.683,C[2],L)]});const k=new rt;return k.setAttribute("position",new Xe(e,3)),k.setAttribute("finish",new Xe(t,1)),k.setIndex(s),k.computeVertexNormals(),k}const Ws=`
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
  }`;function qs(a,e,t){const s={street:{value:null},hasStreet:{value:0}},o=new pe({side:Tt,vertexShader:Ws,fragmentShader:js,uniforms:s}),f=new be(la(!0),o);f.name="Cybercab • service road",e.add(f);const v=new Ot(la(!1),o,15);v.name="Cybercab • staff lot";const l=new Je;for(let r=0;r<15;r++)v.setMatrixAt(r,l.makeRotationY(r%4===1?Math.PI+.14:.14).setPosition(-207+14*r+3,0,-62));return a.add(v),Rs(t,e,v,s)}const I=(a=0,e=0,t=0)=>new le(a,e,t),et=2*Math.PI,Mt=se.clamp;function it(a){return()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296}function je(a,e,t=0,s=0,o=0){const f=new Ie;return f.name=e,f.position.set(t,s,o),a.add(f),f}function Bs(a,e){const t={box:new fs,rod:new St(1,1,1,e?5:8,1,!0),drum:new St(1,1,1,e?16:36),cap:new jo(1,e?12:28,e?6:12),scrub:new cs(1,0),cone:new St(.1,1,1,6)},s=[],o=[],f=new Aa,v=I(0,1,0),l=I(),r=it(142);function i(M,A=0){const h=new Map;function w(g,z,k,p,P,d,u,L,D,C="steel"){const j=g+C;h.has(j)||h.set(j,{shape:g,mat:C,items:[]}),f.position.set(k,p,P),f.scale.set(d,u,L),D!=null&&D.isQuaternion?f.quaternion.copy(D):Array.isArray(D)?f.rotation.set(...D):f.rotation.set(0,D||0,0),f.updateMatrix(),h.get(j).items.push([f.matrix.clone(),new He(z).multiplyScalar(.91+r()*.16)])}function m(...g){w("box",...g)}function S(g,z,k,p,P,d,u,L){w("drum",g,z,k,p,P,d,P,L,u)}function b(g,z,k,p=.1,P="rod",d){l.subVectors(k,z);const u=l.length();if(u<1e-4)return;const L=new Kt().setFromUnitVectors(v,l.normalize());w(P,g,(z.x+k.x)/2,(z.y+k.y)/2,(z.z+k.z)/2,p,u,p,L,d)}function T(g,z,...k){for(let p=1;p<k.length;p++)b(g,I(...k[p-1]),I(...k[p]),z)}function O(g,z,k=1.05,p=12166007){const P=Math.ceil(g.distanceTo(z)/2.25);for(let d=0;d<=P;d++){const u=g.clone().lerp(z,d/P);m(p,u.x,u.y+k/2,u.z,.062,k,.062)}for(const d of[.51*k,k])b(p,g.clone().addScaledVector(v,d),z.clone().addScaledVector(v,d),.034)}function n(){for(const{shape:g,mat:z,items:k}of h.values()){const p=new Ot(t[g],a[z],k.length);p.name=M.name+" / "+g+" "+z,k.forEach(([P,d],u)=>{p.setMatrixAt(u,P),p.setColorAt(u,d)}),p.castShadow=!A&&z!=="lamp",p.receiveShadow=z!=="lamp",M.add(p),A&&s.push({mesh:p,range:A})}h.clear()}return{box:m,rod:b,pipe:T,drum:S,part:w,rail:O,finish:n}}function y(M,A,h,w=1,m=0){o.push({x:M,y:A,z:h,size:w,kind:m})}function c(M,A=!1){for(const{mesh:h,range:w}of s){if(A){h.visible=!1;continue}let m=h.parent;for(l.set(0,0,0);m;)l.add(m.position),m=m.parent;h.visible=l.distanceTo(M.position)<w}}return{batch:i,lamp:y,lamps:o,low:e,lod:c,detail:(M,A)=>s.push({mesh:M,range:A}),materials:a,dispose(){Object.values(t).forEach(M=>M.dispose())}}}function Us(){const e=new Uint8Array(1048576),t=it(190871),s=Float32Array.from({length:512*512},t);function o(v,l,r){let i=v/r,y=l/r;const c=i|0,x=y|0,M=512/r-1;i-=c,y-=x,i=i*i*(3-2*i),y=y*y*(3-2*y);const A=x*512,h=(x+1&M)*512,w=c+1&M;return((1-i)*s[A+c]+i*s[A+w])*(1-y)+y*((1-i)*s[h+c]+i*s[h+w])}for(let v=0;v<512;v++)for(let l=0;l<512;l++){const r=(l+v*512)*4;e[r]=255*s[r/4],e[r+1]=255*o(l,v,8),e[r+2]=255*(.45*o(l,v,32)+.26*o(l,v,16)+.15*o(l,v,8)+.09*o(l,v,4)+.05*o(l,v,2)),e[r+3]=255*o(l,v,2)}const f=new ka(e,512,512);return f.wrapS=f.wrapT=fo,f.generateMipmaps=!0,f.minFilter=Wo,f.magFilter=vo,f.needsUpdate=!0,f}const ca={blue:[[.86,-.095,.5],1850468,6848157,16758917,.29,.39,.83,4806512,.27],dawn:[[.86,.036,.5],4750248,16759436,16768187,2.85,.94,.22,8423321,1.19],day:[[.58,.79,-.35],3301783,12899546,16774108,3.55,.89,0,8427946,.41],dusk:[[-.91,.079,.41],3422560,16484450,16755828,1.98,.46,.87,6053492,1.7],night:[[.86,-.29,.5],527640,2500916,10205427,.14,.065,1,1911096,.004]},Zt=`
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
`,Hs=Zt+`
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
}`;function Is(a,e){const t=Us(),{renderer:s}=a,o={};for(const z of["solar","shore","zenith","sunlight","airTint","clockTime","cloudTime","sunPower","workLight","haze","night","capture","field"])o[z]={value:0};o.field.value=t;const f=new be(new jo(1,32,16),new pe({side:ds,depthWrite:!1,uniforms:o,vertexShader:`varying vec3 ray;
    void main(){ray=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;}`,fragmentShader:Hs}));f.name="Gulf sky",f.frustumCulled=!1,f.renderOrder=50,e.add(f);const v=new qo,l=new Ca(13097197,9012346);v.castShadow=a.profile.shadows,v.shadow.mapSize.setScalar(Math.min(2048,a.profile.shadowMap)),Object.assign(v.shadow.camera,{left:-130,right:130,bottom:-130,top:130,near:10,far:610}),v.shadow.camera.updateProjectionMatrix(),v.shadow.normalBias=.19,v.shadow.bias=-23e-5,v.shadow.autoUpdate=!1,v.target.position.set(-38,53,0),e.add(l,v,v.target);const r=[];function i(z,k,p,P,d,u){const L=new us(14675455,0,175,u,.83,2);L.position.set(z,k,p),L.target.position.set(0,P,0),e.add(L,L.target),r.push({light:L,power:d})}i(29,23,-35,103,12600,.39),a.quality!=="low"&&i(-18.86,59,-7.26,42,1350,.56);const y=I(),c=Es(a),x=new Bo;x.add(f.clone());let M,A,h,w;function m(z){z!==A&&(A&&A.environment===M&&(A.environment=h),A=z,A&&(h=A.environment,A.environment=M))}const S=Object.fromEntries(Object.entries(ca).map(([z,[k,p,P,d,u,L,D,C,j]])=>[z,{solar:I(...k).normalize(),shore:new He(P),zenith:new He(p),sunlight:new He(d),airTint:new He(C),sunPower:u,workLight:D,haze:j,night:z==="night"?1:z==="blue"?.55:0,ambient:L}]));for(const z of["solar","shore","zenith","sunlight","airTint"])o[z].value=S.night[z].clone();function b(z,k=z,p=0){for(const P of["solar","shore","zenith","sunlight","airTint"])o[P].value.copy(z[P]).lerp(k[P],p);o.solar.value.normalize();for(const P of["sunPower","workLight","haze","night"])o[P].value=se.lerp(z[P],k[P],p);l.intensity=se.lerp(z.ambient,k.ambient,p)}function T(z){c.has(z)||b(S[z]||S.dawn),o.capture.value=z==="space"?2:1;try{return c.take(z,x)}finally{o.capture.value=0}}function O(z){const k=se.clamp(z,0,1),p=T("space");return k<=0?p:c.dissolve(p,T("dawn"),k)}function n(z){if(w===z)return!1;w=z;let k=z,p=z,P=0;if(typeof z=="number"){const D=se.clamp(z,0,1);k=D<.6?"night":"blue",p=D<.6?"blue":"dawn",P=D<.6?D/.6:(D-.6)/.4}else!Object.hasOwnProperty.call(ca,z)&&z!=="space"&&(k=p="dawn");const d=M;M=P<=0?T(k):P>=1?T(p):c.dissolve(T(k),T(p),P),b(S[k]||S.dawn,S[p]||S.dawn,P);for(const{light:D,power:C}of r)D.intensity=C*o.workLight.value**2;const u=o.solar.value,L=typeof z=="number"||z==="night"||z==="blue"?S.dawn.solar:u;return v.shadow.intensity=.84*se.smoothstep(u.y,.001,.036),y.equals(L)||(y.copy(L),v.shadow.needsUpdate=!0),v.position.copy(v.target.position).addScaledVector(L,310),v.color.copy(o.sunlight.value),v.intensity=o.sunPower.value,A&&A.environment===d&&(A.environment=M),!0}function g(z,k=z){o.clockTime.value=z,o.cloudTime.value=k;let p=e;for(;p.parent;)p=p.parent;p.isScene&&m(p)}return{u:o,sun:v,update:g,aloft:O,setTimeOfDay:n,attach:m,probes:c,get environment(){return M},dispose(){m(null),c.dispose(),t.dispose(),v.shadow.dispose()}}}function Gs(a){const e=`varying vec3 vSite; varying vec2 vRolled;
`,t=`
    vec4 site=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      site=instanceMatrix*site;
    #endif
    // Keep galvanizing, oxide trails and worn edges fixed to the local
    // steelwork when the traveller lifts or either catch arm turns.
    vRolled=vec2(site.x*.87+site.z*.63,site.y);
    vSite=(modelMatrix*site).xyz;`;function s(o,f,v){const l=new Pt({roughness:o,metalness:f,fog:!1});return l.customProgramCacheKey=()=>"site-finish",l.onBeforeCompile=r=>{Object.assign(r.uniforms,a),r.uniforms.siteFinish={value:v==="frost"?2:v==="steel"?1:0},r.vertexShader=e+r.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+t),r.fragmentShader=`uniform int siteFinish;
`+e+Zt+r.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec3 p=vSite;
          vec2 st=vRolled;
          vec4 grit=texture2D(field,st*vec2(.047,.008));
          float marks=grit.g*.44+grit.b*.32+grit.r*.24;
          diffuseColor.rgb*=.71+marks*.57;
          roughnessFactor=clamp(roughnessFactor+(marks-.5)*.34,.09,.98);
          float rime=0.;
          if(siteFinish==2){
            float level=19.+6.*sin(floor((p.x+184.)/16.)*4.1);
            float frostGrain=texture2D(field,st*vec2(.024,.032)).b;
            rime=smoothstep(.24,.79,.68*frostGrain+.32*grit.b+.17*(grit.g-.5)+clamp((level-p.y)*.038,-.19,.21));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.855,.89),rime);
            roughnessFactor=mix(roughnessFactor,.78,rime);
          } else if(siteFinish==1){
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
            roughnessFactor=clamp(roughnessFactor+.18*runs+.16*(grit2.r-.48),.17,.92);
          }
        `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-.96*rime;`).replace("#include <opaque_fragment>",`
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
        `)},l}return{steel:s(.57,.46,"steel"),frost:s(.31,.64,"frost"),bare:s(.265,.89,"bare"),lamp:new Nt({color:new He(3.1,3.52,4.2)})}}const _=6448746,re=10067355,ae=3159097,tt=2302760,Yt=8736821,ct=14260808,Ue=12040627,Ho=8946554,qa=20,ut=-25,Xs=-17.35,fa=15.5,Oe=[-1,1];function Vs(a,e){const t=je(a,"OLIT",ut),s=e.batch(t),o=e.batch(t,580);s.box(Ho,0,6.3,0,15.4,12.6,15.4);for(const m of Oe){s.box(ae,0,4,m*7.72,8,7,.16);for(let S=0;S<13;S++)o.box(_,0,.85+.51*S,m*7.83,7.85,.08,.12);for(let S=-3;S<=3;S++)o.box(7565161,S*2.18,10.25,m*7.71,.05,4.6,.06);o.box(re,0,7.65,m*8,8.9,.23,.88);for(const S of[-5.7,5.7])o.box(ae,S,.54,m*7.78,.59,1.08,.57),o.box(ct,S,1.02,m*7.78,.62,.18,.59);for(const S of Oe){const b=m*6.45,T=S*6.45;s.box(_,b,76,T,1.25,128,1.25),s.box(re,b+m*.63,76,T,.12,128,1.42),s.box(_,b,13.2,T,1.9,2.1,1.9);for(let O=0;O<=8;O++)s.box(ae,b,13+fa*O,T,1.53,.74,1.53)}s.box(ae,7.3,76,m*5.94,.7,130,.88),s.box(re,7.72,76,m*5.94,.14,130,.33),s.pipe(re,.14,[8.08,9,m*6.28],[8.08,141,m*6.28]),s.pipe(ae,.11,[7.97,9,m*5.54],[7.97,141,m*5.54])}s.box(ae,-3.7,75,-2.4,3.2,125,4.55);for(let m=0;m<11;m++){const S=-4.7+m*.89,b=m%3===0?.38:.21;s.pipe(m%4===0?ae:Ue,b,[-9,3+m*.44,S],[-5.8,3+m*.44,S],[-5.8,135,S]);for(let T=0;T<16;T++)o.box(ae,-5.8,14+T*7.75,S,.92,.21,.91)}for(let m=0;m<8;m++){const S=13+fa*m;for(let b=0;b<4;b++){const T=(O,n,g=6.46)=>[I(O,S+n,g),I(-g,S+n,O),I(-O,S+n,-g),I(g,S+n,-O)][b];s.rod(_,T(-6.45,0),T(6.45,0),.38),s.rod(re,T(-6.45,7.75),T(6.45,7.75),.21);for(const O of Oe)s.rod(_,T(O*6.45,.1),T(0,7.75),.36),s.rod(_,T(0,7.75),T(O*6.45,15.4),.36),o.rod(ae,T(O*6.45,7.75),T(O*3.22,11.6),.105),o.rod(re,T(O*6.45,7.75),T(O*3.22,3.9),.105);for(const O of[0,7.75]){const n=T(0,O,5.32);s.box(m%3?_:ae,n.x,n.y,n.z,12,.31,2.24,b*Math.PI/2),o.rail(T(-5.85,O+.18,6.67),T(5.85,O+.18,6.67),1,re)}}for(let b=0;b<4;b++){const T=S+b*3.875,O=b%2?1:-1;s.rod(ae,I(-3,T,O*3),I(-3,T+3.875,-O*3),.61,"box"),o.rod(re,I(-2.5,T+1,O*3),I(-2.5,T+4.875,-O*3),.065)}for(const b of Oe){const T=S+(m%3===0?7.35:-.55);s.box(_,0,S+7.75,b*6.47,1.34,1.48,.81),s.box(_,6.47*b,S+7.75,0,.81,1.48,1.34),o.box(re,4.61,T+.42,b*7.39,4.08,.16,1.78),o.rail(I(2.6,T+.51,b*8.21),I(6.62,T+.51,b*8.21),1.1,_);for(const O of[2.72,6.54])o.rod(_,I(O,T-1.32,b*6.12),I(O,T+.34,b*8.1),.09);s.box(tt,6.12,T,b*6.99,1.28,.65,.48),m!==1&&m!==5&&e.lamp(ut+6.14,T,b*7.26,m%3===0?3.5:1.56,1),b===1&&m%2===0&&e.lamp(ut-4,S+2,b*4,1.46,0),b<0&&m!==3&&e.lamp(ut-7.3,S-.5,b*5.5,1.3,0)}}s.box(ae,0,137.1,0,14.45,1,14.45);for(const m of Oe)s.box(_,2.5,139.2,m*5.6,11,2.9,2.7),s.drum(tt,7.48,139.55,m*5.84,1.37,1.96,void 0,[Math.PI/2,0,0]),o.rail(I(-7,137.6,m*7),I(7,137.6,m*7)),e.lamp(ut+7,141,m*6,1.94,2);s.box(_,-3,139.5,0,6.8,4.5,9),s.box(re,-3,141.9,0,7,.32,9.4),s.pipe(re,.16,[-5,142,3],[-5,146,3]),e.lamp(ut-5,146,3,2.35,2),s.box(ct,-5,143,-3,1,3.5,1),s.box(ct,-.2,144.2,-3,14,.54,.53),s.rod(ae,I(-5,145.6,-3),I(6.4,144.4,-3),.07),s.rod(ae,I(6.6,144,-3),I(6.6,141.7,-3),.046),s.finish(),o.finish();const f=je(t,"Carriage",Xs-ut),v=e.batch(f);for(const m of Oe){v.box(ae,1.12,-3,m*6.05,2.14,12,1.82),v.box(_,2.15,-3,m*6.05,.31,11.4,2.15);for(const S of[-8,-6.6,.8,2])v.drum(re,.45,S,m*6.05,.6,2.2,void 0,[Math.PI/2,0,0]),v.drum(tt,.45,S,m*6.05,.35,2.44,void 0,[Math.PI/2,0,0]);v.rod(_,I(.98,-8,m*5.7),I(3.3,-1,m*5.7),.65)}for(const m of[-6.7,.25])v.box(_,1.6,m,0,2.54,1.24,12.4),v.box(ae,1.6,m+.66,0,3.12,.24,12.9);for(const m of Oe){for(let S=0;S<3;S++)v.rod(re,I(.94,-6.16,m*(1.6+S*.53)),I(.94,.32,m*(1.6+S*.53)),.19);v.rod(ae,I(2,-6.43,0),I(2,.14,m*5.56),.4),v.box(ct,2.4,-5.66,m*6.09,.22,.52,1.99)}v.finish();const l=je(f,"Slew",2.55),r=Oe.map(m=>{const S=je(l,m===1?"South arm":"North arm",0,0,m*4.85),b=e.batch(S),T=e.batch(S,490);b.drum(ae,0,-1,0,1.29,5.8),b.drum(re,0,1.98,0,1.06,.26);const O=(g,z,k)=>I(g*4.15,k?-4.78+g*.47:-.5,m*(z?3.62-g*.41:0));for(let g=0;g<=7;g++)for(let z=0;z<2;z++)b.rod(_,O(g,z,0),O(g,z,1),.295,"box","bare"),b.rod(_,O(g,0,z),O(g,1,z),.244,"box","bare"),g!==7&&(b.rod(re,O(g,z,g%2),O(g+1,z,1-g%2),.154,"rod","bare"),b.rod(ae,O(g,g%2,z),O(g+1,1-g%2,z),.103));const n=e.batch(je(S,"Stand-in chords"));for(let g=0;g<2;g++)for(let z=0;z<2;z++)n.rod(_,O(0,g,z),O(7,g,z),g?.46:.37,"box");n.finish(),b.box(ae,15,-.31,m*.21,28.5,.42,.89),b.box(Ue,15,-.049,0,28.6,.098,.51);for(const g of[6,11,19,25]){b.box(_,g,.1,m*.98,2.6,.7,1.18),b.box(ct,g,.47,m*.98,1.2,.12,.82),T.rod(re,I(g-.9,.18,m*.92),I(g+1,.18,m*.92),.17),T.box(ae,g,.126,m*1.586,2.36,.48,.088),T.box(Ue,g,.119,m*1.651,1.69,.201,.061);for(const z of Oe)T.box(_,g+z*.96,.118,m*1.662,.174,.391,.103),T.box(ae,g+z*.444,.539,m*.98,.097,.045,.73)}b.box(ae,28.9,-.61,m*.35,.48,1.33,1.72),b.box(ct,29.16,-.67,m*.35,.13,.72,1.68),T.pipe(re,.092,[2,-1.38,m*3.52],[22,-1.38,m*1.67],[28,-.85,m*.9]);for(let g=0;g<7;g++){const z=1.1+g*4.1;T.box(_,z,-.34,m*.51,.22,.49,1.54),T.box(tt,z,.09,m*.61,.47,.18,.49);const k=3.62-z*.41/4.15;T.box(ae,z,-.91,m*(k+.055),.176,.97,.258),T.box(g%3===0?ct:re,z,-1.152,m*(k+.176),.19,.334,.086)}for(const g of[0,.47])T.pipe(Ue,.1,[1.5,-2.88,m*(1.38+g)],[8.3,-2.14,m*(1.38+g)],[19,-1.7,m*(.89+g)]);return b.finish(),T.finish(),S}),i=je(t,"Ship QD hinge",6.75,qa+75.3,7.9),y=e.batch(i),c=I(12.6,0,-7.9);y.drum(_,0,-1,0,1.58,7.55);for(const m of Oe){const S=(b,T)=>c.clone().multiplyScalar(b/5).add(I(m*.65,T,m*1.1));for(const b of[-2,.6])y.rod(_,S(0,b),S(5,b),.35);for(let b=0;b<5;b++)y.rod(re,S(b,b%2?-2:.6),S(b+1,b%2?.6:-2),.24);y.rod(Ue,S(0,-.4),S(5,-.4),.34)}y.box(ae,12.1,-.7,.58-7.9,2.35,3.3,3.96);for(const m of Oe){const S=-7.32+m*2.019;y.box(_,12.1,-.7,S,2.13,3.1,.09),y.box(tt,12.1,-.7,S+m*.08,1.71,2.74,.076);for(let b=0;b<6;b++)y.box(b===0?ct:re,12.1,-1.81+b*.447,S+m*.145,1.64,.115,.144);for(const b of[11.17,13.03])for(let T=-1.99;T<.85;T+=.696)y.box(ae,b,T,S+m*.06,.112,.097,.1)}for(const m of[-1,0,1]){const S=m*.6;y.pipe(Ue,.14,[.4,-2.3,S],[3,-2.75,-1.84+S],[9,-2.75,-5.46+S],[12,-1.74,-7.4+S]),y.box(re,12.1,-.72,-7.24+S,2.42,3.35,.11)}y.finish();const x=je(i,"QD plate",12.65,0,-7.9),M=e.batch(x);M.box(re,0,0,0,1.45,2,2.48);for(const m of Oe)M.drum(ae,.68,0,m*.56,.44,.18,void 0,[0,0,Math.PI/2]);M.finish();const A={height:57,open:.55,swing:0};function h({height:m=A.height,open:S=A.open,swing:b=A.swing}={}){A.height=f.position.y=Mt(m,22,134),A.open=Mt(S,0,1),A.swing=l.rotation.y=Mt(b,-1.32,1.32),r.forEach((T,O)=>T.rotation.y=-Oe[O]*A.open*.82)}function w(m={}){const S=Mt(typeof m=="number"?m:m.open??m.swing??(m.connected===!1?1:0),0,1);x.position.x=12.65-1.4*Mt(S*5,0,1),i.rotation.y=-1.57*se.smoothstep(S,.19,1)}return h(),w(),{tower:t,setChopsticks:h,setQDArm:w,arms:r,carriage:f,qdArm:i}}function Ys(a,e){const t=je(a,"OLM / Pad 1"),s=e.batch(t),o=e.batch(t,375),f=(l,r,i)=>I(Math.sin(l)*r,i,Math.cos(l)*r);function v(l,r,i,y,c,x=48,M=s){for(let A=0;A<x;A++){const h=et*A/x,w=f(h,l,r);M.box(c,w.x,r,w.z,2*l*Math.tan(Math.PI/x)*1.006,y,i,h)}}s.drum(tt,0,.19,0,13.2,.38),s.drum(_,0,.46,0,8,.3);for(let l=-12;l<=12;l++){const r=Math.sqrt(160-l*l);s.box(Math.abs(l)<6?3881271:5524807,l,.64,0,.96,.22,2*r);for(let i=-r+.4;i<r;i+=.76)o.box(tt,l,.76,i,.15,.03,.21)}for(let l=0;l<6;l++){const r=et*(l+.5)/6,i=f(r,10,1.18);s.box(Ho,i.x,1.18,i.z,5.8,2.36,6.1,r),s.rod(6182480,i,f(r,7.8,15.9),2.18,"drum"),s.rod(ae,f(r,9.7,3.15),f(r,7.78,16.1),2.27,"drum"),s.rod(_,f(r,9.9,2.37),f(r,9.69,3.18),2.42,"drum");for(let c=0;c<6;c++){const x=3.52+c*1.87,M=9.7-(x-3.15)*.148;o.rod(c%2?4340790:3421495,f(r,M,x),f(r,M-.032,x+.19),2.315,"drum");for(const A of Oe){const h=r+A*.095;o.rod(_,f(h,M+2.28,x),f(h,M+2.25,x+.18),.284,"drum")}}const y=f(r,9.81,2.44);for(let c=0;c<16;c++){const x=f(c*et/16,2.61,0).add(y);o.box(ae,x.x,2.43,x.z,.39,.13,.38,r),o.drum(Yt,x.x,2.58,x.z,.118,.25)}for(let c=0;c<4;c++){const x=4.3+c*1.94;o.rod(c%2?re:_,f(r-.21,9.67,x),f(r-.28,9.2,x+.9),.135),o.rod(ae,f(r-.28,9.2,x+.9),f(r-.21,9.67,x+1.94),.135)}for(const c of Oe){s.rod(Ue,f(r+c*.095,12,1.95),f(r+c*.112,10,15.22),.19);const x=r+c*.112;for(const A of[3.4,6.5,9.6,12.7]){const h=12-.152*(A-1.95);o.rod(7760993,f(x,h,A),f(x,h-.08,A+.54),.276,"drum"),o.rod(ae,f(x,h-.03,A+.21),f(x,h-.055,A+.36),.31,"drum")}o.rod(5327169,f(r+c*.155,11.84,3),f(r+c*.155,10,14),.075);for(let A=0;A<11;A++){const h=3.26+A*.94,w=9.69-(h-3.15)*.148,m=f(r+c*.172,w+1.56,h);o.box(8351841,m.x,h,m.z,.129,.106,.21,r)}const M=f(r+c*.28,10.2,.91);s.box(_,M.x,.93,M.z,1.88,.45,4,r+c*.28),o.rod(re,f(r+c*.28,12,1.35),f(r+c*.28,8.3,1.35),.23)}e.lamp(i.x,13.35,i.z,1.68,l%2)}v(7.15,16.91,4.34,4.7,4933959),v(7.2,14.3,5.09,.67,tt),v(7.2,19.47,4.18,.49,7433833);for(let l=0;l<24;l++){const r=et*l/24,i=(y,c,x,M,A,h,w=s)=>{const m=f(r,y,c);w.box(h,m.x,c,m.z,x,M,A,r)};i(5.95,19.88,1.06,.45,1.54,ae),i(5.61,20.31,.83,.74,.72,_),i(6.41,20.18,.64,.47,1.74,re),i(9.56,16.88,1.76,3.64,.7,l%5===0?Yt:_),i(9.97,17,.92,1.25,.18,ae,o),i(10.13,14.87,.17,1.73,.18,Ue,o),i(6.75,13.56,.42,1.06,4.4,_),i(10.98,14.78,.077,1.07,.082,re,o),i(7.31,12.99,.86,.14,4.84,4472377,o),i(5.12,15.96,.96,2.74,.39,4471349,o),o.rod(_,f(r,8,13.49),f(r,10.81,14.12),.139),o.rod(Yt,f(r,5.2,13.8),f(r,9.5,13.1),.112),o.rod(re,f(r,10.1,15.14),f(r,10.1,18.84),.085)}for(let l=0;l<20;l++){const r=l*et/20,i=f(r,5.46,21.27),y=f(r,4.96,22.32);s.box(ae,i.x,i.y,i.z,.36,2.16,.45,r),s.box(_,y.x,y.y,y.z,.31,.192,1.08,r)}v(10,18.91,.33,.29,tt),v(10.05,15.67,.22,.21,re),v(10.5,14.17,1.31,.16,_),v(8.66,13.14,.23,.23,Yt,48,o),v(9.39,13.61,.29,.33,7761252,48,o);for(const l of[14.74,15.26])v(11,l,.085,.085,Ue,48,o);for(const l of Oe)s.pipe(_,.43,[-29,2,l*10],[-12,2,l*10],[-9,2,l*7],[-6,14,l*7]);return s.box(_,-10.7,17,0,3.8,6.1,5.38),s.finish(),o.finish(),t}function Qs(a,e){const t=je(a,"Tank farm",-133,0,16),s=e.batch(t),o=e.batch(t,700),f=[],v=it(456),l=(r,i,y)=>{f.push(I(r-133+.68,i,y+16)),s.pipe(re,.21,[r,i-5,y],[r,i,y],[r+.68,i,y]),s.box(ae,r,i-1.25,y,.67,.45,.61)};s.box(Ho,0,.5,0,111,1,91);for(let r=0;r<6;r++){const i=-43+r*16,y=17+r%2*2,c=r<2?24:30;s.drum(ae,i,2,y,6.68,2.3),s.drum(13883350,i,c/2+3,y,6.22,c,"frost"),s.part("cap",13553612,i,c+3,y,6.21,1.51,6.21,0,"frost"),s.drum(_,i,c+4.63,y,1.56,.31);for(let x=0;x<=4;x++)s.drum(x%2===0?re:Ue,i,3.05+x*c/4,y,6.29,.17);for(let x=0;x<22;x++){const M=x*et/22;o.rod(re,I(i+5.8*Math.sin(M),c+3,y+5.8*Math.cos(M)),I(i+5.8*Math.sin(M),c+4.84,y+5.8*Math.cos(M)),.068),o.rod(re,I(i+5.8*Math.sin(M),c+4.84,y+5.8*Math.cos(M)),I(i+5.8*Math.sin(M+et/22),c+4.84,y+5.8*Math.cos(M+et/22)),.061)}for(let x=0;x<4;x++){const M=i+x*.59-1,A=i+[-1.3,-.45,.403,1.28][x];s.pipe(x===0?_:Ue,.154,[M,1,4],[M,2.3,5.9],[A,2.3,y-7.7],[A,3.62,y-6.38],[A,c-1.58,y-6.38]);for(let h=5;h<c-2;h+=4)o.box(_,A,h,y-6.38,.365,.17,.38),x||o.box(_,i,h,y-6.66,3.85,.149,.095)}for(const x of Oe){o.pipe(re,.12,[i+x*1.35,1,y+6.46],[i+x*1.35,c+3.55,y+6.46],[i+x*1.35,c+4.7,y+2]);for(let M=2;M<c+3;M+=3)o.box(_,i,M,y+6.36,3.23,.16,.59)}l(i+.3,c+6,y),e.lamp(i-133,c+4.8,y+10,1.48,1),e.lamp(i-133,6,21,2.29,0)}for(let r=0;r<12;r++){const i=-46+r*8,y=-24;s.drum(13553866,i,5,y,3.19,24,"frost",[Math.PI/2,0,0]);for(const c of Oe)s.part("cap",Ue,i,5,y+c*12,3.19,3.19,1.65,0,"frost"),s.box(_,i,2,y+c*7,5,2.25,1.22),s.drum(re,i,5,y+c*7,3.24,.26,void 0,[Math.PI/2,0,0]);for(let c=0;c<3;c++){const x=i+c*.69;s.pipe(c===1?re:_,.193,[x,5,-11],[x,5,-7+c],[x,1,-7+c]),s.box(c===2?Yt:ae,x,3.3,-7+c,.61,.54,.56)}r%3===0&&l(i,11,-9),e.lamp(i-133,9.2,-22,1.5,r%2)}for(let r=0;r<14;r++){const i=r*.65-3,y=r%3*.94+2.45;s.pipe(r%4===0?ae:Ue,.24,[-54,y,i],[81,y,i],[85,y,i-5],[101,y,i-5]);for(let c=-50;c<=96;c+=7)o.box(_,c,y,i,.26,.63,.65)}for(let r=-54;r<100;r+=7){for(const i of[-3.68,5.91])s.box(_,r,2.5,i,.31,5,.4);s.box(re,r,4.99,1,.41,.36,10.17),s.box(ae,r,1.72,1,.35,.36,10.17)}for(let r=0;r<45;r++){const i=-54+v()*109;s.box(r%4?re:ae,i,2.85,29+v()*13,1+v()*4,1+v()*6,2+v()*5)}return s.finish(),o.finish(),{tankFarm:t,ventPoints:f}}function Ks(a,e){const t=document.createElement("canvas");t.width=t.height=e.low?512:1024;const s=t.getContext("2d"),o=t.width/512;s.scale(o,o),s.translate(320,192),s.fillStyle="#fff",s.fillRect(-320,-192,512,512);function f(h,w,m,S,b=.58){s.save(),s.translate(h,w),s.scale(m,S);const T=s.createRadialGradient(0,0,0,0,0,1);T.addColorStop(0,"rgba(0,0,0,"+b+")"),T.addColorStop(.47,"rgba(0,0,0,"+b*.75+")"),T.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=T,s.fillRect(-1,-1,2,2),s.restore()}f(0,0,24,24,.83),f(-25,0,20,20,.82);for(let h=-1;h<=8;h++)f(49-42*h,h%2?67:-56,14,8),f(49-42*h,-77,3,3);const v=je(a,"Pipe sleepers • yard equipment"),l=e.batch(v),r=e.batch(v,620),i=it(17421),y=9537919,c=10395545,x=3750713,M=11425839;for(const[h,w,m,S]of[[-52,40,27,14],[43,26,18,14],[-78,-34,13,21],[-213,12,20,55],[-116,73,63,9],[18,-53,24,8]]){l.box(y,h,.24,w,m,.48,S),f(h,w,m*.85,S*.89);const b=Math.ceil(m*S/23);for(let T=0;T<b;T++){const O=h+(i()-.5)*(m-3),n=w+(i()-.5)*(S-3),g=1.44+i()*3;if(T%5===1)l.drum(c,O,1.13+g*.5,n,1.05,g),l.drum(x,O,.8,n,1.12,.68),l.drum(x,O,g+1.18,n,.41,.38);else{const z=[6777189,13551287,8619394,10123354][T%4];l.box(z,O,.52+g*.38,n,2.02,g*.76,2.86),r.box(x,O,.55+g*.64,n+1.47,1.32,.42,.082),r.box(c,O,.57+g*.76,n,2.23,.14,3.01)}}for(const T of[-1,1]){for(let O=0;O<4;O++)l.box(O!==0?c:x,h,1.1+O*.47,w+T*S*.5,m+.7,.29,.31);for(let O=0;O<m;O+=5)l.box(x,h-m/2+O,1.58,w+T*S*.5,.31,3.16,.35)}e.lamp(h,4.2,w+S*.47,1.4+i(),h<0?1:0)}for(const[h,w,m,S]of[[-22,31,77,1.58],[-76,33,52,1.68],[-138,-43,103,1.26],[-98,58,100,1.26]]){for(let b=0;b<5;b++){const T=S+.46*(b%2),O=w+b*.64;l.pipe(b===1?x:c,.245,[h-m/2,T,O],[h-1,T,O],[h+1,T+1.35,O],[h+5,T+1.35,O],[h+7,T,O],[h+m/2,T,O])}for(let b=0;b<m;b+=4.75)l.box(y,h-m/2+b,S*.38,w+1.28,.48,S*.76,3.61),f(h-m/2+b,w+1.3,6,4,.35)}for(let h=0;h<6;h++){const w=-45+h*3.2;l.pipe(h%2?x:c,.34,[w,1,29],[w,5,19],[w,5,8],[-28,5,6])}for(const h of[-58,29,-216]){const w=h===29?-35:52;l.drum(y,h,1.5,w,1.02,3),l.rod(5462101,I(h,0,w),I(h,23,w),.27),l.box(x,h,23,w,3.1,1.37,1.12);for(const m of[-1.1,0,1.1])r.box(c,h+m,23,w-.65,.87,.94,.22),e.lamp(h+m,22.84,w-.84,1.94,1);f(h,w,4,4)}for(let h=0;h<15;h++){const w=-207+h*14+3,m=-62;f(w,m,3.32,1.56,.91),f(w,m,5.4,3,.33)}for(let h=0;h<3;h++){const w=-2+17*h;for(let m=0;m<5;m++)r.box(h%2?c:M,w+m*2.78,.69,51,.13,1.38,.18);l.box(y,w+6,.41,51,12.9,.82,.9),f(w+6,51,12,2.32)}for(let h=0;h<(e.low?105:314);h++){const w=i()*988-530,m=(h%2?1:-1)*(138+i()*47),S=.29+i()*.94;l.part("scrub",h%3?6316352:5986108,w,-.15,m,1.7+i()*6,S,1+i()*3);for(let b=0;b<5;b++)r.box(7498049,w+i()*4,S*.38,m+i()*2,.16,S*1.36,.19,[.11,0,.29])}l.finish(),r.finish();const A=new Ft(t);return A.flipY=!1,A}const Zs=Zt+`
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
}`;function Js(a,e,t,s){const{renderer:o}=a,f=Ks(e,t),v=a.profile.post?new st(512,256,{type:Ze}):null,l=new Uo,r=new Je,i={value:0},y=new be(new Fe(48e3,48e3),new pe({lights:a.profile.shadows,uniforms:{...At.clone(hs.lights),...s,contactMask:{value:f},mirror:{value:(v==null?void 0:v.texture)||null},projectMirror:{value:r},mirrored:i},vertexShader:`
      #include <shadowmap_pars_vertex>
      varying vec3 world; void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(world,1.);
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Zs}));y.name="Boca Chica tidal flats",y.rotation.x=-Math.PI/2,e.add(y),y.receiveShadow=a.profile.shadows;const c=je(e,"SH 4"),x=[],M=[],A=t.batch(c),h=t.batch(c,690),w=t.batch(c,218),m=it(881);for(let k=0;k<4;k++){const p=k*17-16;h.drum(5328459,p,3.08,-130,.081,6.16),h.box(4210498,p,6.19,-130,1.15,.21,.29),h.box(k===2?13098735:16764831,p,6.08,-129.87,1.05,.09,.16,0,"lamp"),h.box(7498338,p,.23,-130,.46,.46,.46)}for(const k of[-22,6,35]){h.box(5525061,k,2.1,-146,21,4.2,8.5),h.box(7629923,k,4.32,-146,21.2,.28,9);for(let p=0;p<10;p++){const P=k-9+p*2;h.box(3422264,P,2,-141.65,1.96,3.96,.2),(p+3*k)%4!==0&&h.box(p%3?7430992:4876410,P,2.63,-141.52,1.81,.48,.12,0,"lamp")}}for(let k=-85;k<=105;k+=13)h.box(12039336,k,.46,-110.83,.105,.92,.072),h.box(3422268,k,.756,-110.83,.109,.18,.08),h.box(10044692,k,.77,-110.88,.082,.062,.018,0,"lamp");for(let k=-1;k<=8;k++){const p=49-42*k,P=k===0?62:p;if(A.box(6446937,P,6.5,-77,.44,13,.44),A.box(5591893,P,13,-77,1.27,.47,.43),h.box(3684665,P,.43,-77,.53,.86,.56),h.box(11114621,P,12.74,-77,1.18,.055,.4,0,"lamp"),t.lamp(P,12.67,-77,1.7+m()*1.3,0),k<6)for(let u=0;u<6;u++){const L=p-3-m()*32;t.lamp(L,1.7+m()*3.2,-67-m()*9,.72+m()*1.34,u%3===0?1:0)}const d=k%2?67:-56;x.push([p,0,d]),A.box(9539464,p,2.56,d,11.8,5.12,6.78),A.box(4737867,p,5.21,d,12.3,.42,7.13),A.box(3553080,p+1,2.21,d-3.43,4.71,4.37,.14);for(let u=0;u<4;u++){const L=p+(u<2?-1:1)*(8.3+3.82*(u%2)),D=d+(m()-.5)*4,C=2.81,j=4.12+m()*1.25;A.box(u%3?8751500:5200221,L,1.22,D,C,2.4,j),M.push([L,1.22,D,C,2.4,j])}t.lamp(p+3,5.38,d-3.64,2,1)}for(let k=-4915;k<335;k+=55)if(A.box(6181444,k,6,-103,.32,12,.33),A.box(6181444,k,11.25,-103,.22,.21,3.1),!(k<-400))for(const P of[-1,1])for(let d=0;d<8;d++){const u=L=>I(k+L*55,11.6-1.15*Math.sin(L*Math.PI),-103+P*1.35);w.rod(3486517,u(d/8),u((d+1)/8),.056)}for(let k=-250;k<=94;k+=4)h.box(5856088,k,1.39,-93,.091,2.78,.091);for(const k of[.39,2.2,2.55])h.rod(6777184,I(-250,k,-93),I(94,k,-93),.047);for(let k=-240;k<86;k+=.39)h.rod(6512472,I(k,.18,-93),I(k+1.69,2.22,-93),.012);A.box(7435627,1360,2,-9390,2260,5,1560);for(let k=0;k<56;k++){const p=560+m()*1700,P=-8700-m()*1320,d=9+Math.pow(m(),2)*91;A.box(8879216,p,d*.5,P,12+m()*27,d,22+m()*32)}const S=je(e,"Isla Blanca",1285,0,-4898),b=t.batch(S,1650);for(let k=0;k<29;k++){const p=(k-14)*9+m()*2,P=m()*17,d=k%3?3618099:8943975;b.box(d,p,.94,P,4.6,.87,1.88),b.box(2632233,p-.37,1.6,P,2.6,.52,1.76),b.box(d,p-.37,1.89,P,2.67,.11,1.79),b.box(d,p-.03,1.6,P-.91,.12,.52,.09);for(const u of[-1,1])b.drum(2499873,p+u*1.52,.58,P,.41,2.04,void 0,[Math.PI/2,0,0]),b.rod(d,I(p-.37+u*1.32,1.85,P-.88),I(p-.37+u*1.66,1.35,P-.88),.086,"box");if(k%3===1){b.part("cone",4936018,p+2.4,2.46,P+3,2.57,.92,2.59);for(const u of[-1,1])for(const L of[-1,1])b.box(3419430,p+2.4+u*1.46,1.13,P+3+L*1.46,.07,2,.07)}for(let u=0;u<4;u++){const L=p+m()*7-2,D=P+m()*4-6,C=1.43+m()*.38,j=u%3?3090726:4733488;b.part("scrub",j,L,C*.69+.17,D,.273,C*.31,.209);for(const F of[-1,1]){b.rod(2565666,I(L+F*.125,.16,D),I(L+F*.075,C*.53+.17,D),.087);const W=(k+u)%3===1;b.rod(j,I(L+F*.197,C*.81+.17,D),I(L+F*.269,C*(W?.74:.52)+.17,D+.05),.071),W&&b.rod(j,I(L+F*.269,C*.74+.17,D+.05),I(L+F*.12,C+.19,D+.26),.064)}b.part("scrub",4667699,L,C+.089,D,.142,.186,.153)}}b.box(7627587,0,-.12,-82,385,.57,224);const T=it(928);for(let k=0;k<(t.low?120:330);k++){const p=T()*156-53,P=-12-T()*55,d=.19+.24*Math.sin(p*.72+P*.09)+T()*.43;if(!(d<.12)){b.part("scrub",k%3?5590068:7496264,p,.08,P,1.6+T()*3,d,1.6);for(let u=0;u<6;u++){const L=p+T()*2-1;b.rod(6838073,I(L,.19,P),I(L+.27,d+.13+T()*.38,P),.045,"box")}}}b.finish(),A.finish(),h.finish(),w.finish();const O=I(),n=I();let g=-1;function z(k,p,P,d){const u=p.position.y,L=Math.sin(p.fov*Math.PI/360),D=se.smoothstep,C=v&&p.position.x>-4500?D(u,.1,.68)*(1-D(u,48,74))*(1-D(p.getWorldDirection(O).y,L-.09,L)):0,j=i.value>0;if(i.value=C,!C)return;const F=s.roadLight.value>.5&&Math.abs(p.position.z+119)<18,W=p.position.distanceToSquared(n);if(!F&&!d&&j&&P>=g&&P-g<(W>4e-4?.05:.12)&&W<4&&Math.abs(p.fov-l.fov)<.5)return;g=P,l.copy(p,!1),l.layers.set(0),p.getWorldDirection(O),O.y*=-1,l.position.y*=-1,l.up.set(0,1,0).applyQuaternion(p.quaternion),l.up.y*=-1,l.lookAt(n.copy(l.position).add(O)),n.copy(p.position),l.updateMatrixWorld(),r.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);const E=o.getRenderTarget(),N=o.shadowMap,q=N.autoUpdate,R=N.needsUpdate;N.autoUpdate=N.needsUpdate=!1,y.visible=!1;try{t.lod(p,!0),o.setRenderTarget(v),o.render(k,l)}finally{t.lod(p),o.setRenderTarget(E),y.visible=!0,N.autoUpdate=q,N.needsUpdate=R}}return{reflect:z,horizon:c,services:x,cabinets:M,dispose(){f.dispose(),v==null||v.dispose()}}}const oo=13816525,ke=11317680,Me=5856608,We=12830402,Ye=14985024,Gt=-4800,Xt=-60;function da(a,e,t,s,o,f,v,l=!1){const r=document.createElement("canvas");r.width=512,r.height=256;const i=r.getContext("2d");i.fillStyle=l?"#d6aa5c":"#1c252b",i.font="bold 186px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText(e,256,139,490);const y=new Ft(r);y.colorSpace=Sa,y.anisotropy=4;const c=new be(new Fe(f,v),new Nt({map:y,transparent:!0,depthWrite:!1}));c.position.set(t,s,o),l&&(c.rotation.x=-Math.PI/2),a.add(c)}function _s(a,e,t){const s=je(a,"Mega Bay 1",Gt,0,Xt),o=e.batch(s);for(const n of[-1,1]){o.box(oo,n*36,43,0,1.6,86,97),o.box(oo,n*26,43,48,20,86,1),o.box(ke,n*16,38,48,.77,76,1.24),o.box(4409161,n*36.9,81,0,.42,6,97.3),o.box(ke,n*103,10,-25,94,20,163);for(let g=0;g<11;g++)o.box(ke,n*(65+g*7),4.9,56.8,4,9.8,.57),o.box(We,n*(65+g*7),20.4,30,2.3,1.28,3.8)}o.box(oo,0,81,48,33,10,1.24),o.box(oo,0,43,-48,72,86,1.58),o.box(7041398,0,86,0,73,1.3,98),o.finish();const f=[-1,1].map(n=>{const g=je(s,"Sliding leaf",n*8,0,49.1),z=e.batch(g);z.box(7831170,0,37.99,0,15.98,75.98,.56);for(let k=0;k<35;k++)z.box(9278615,0,1.6+k*2.1,.33,16,.115,.12);z.box(ke,-n*7.85,38,.36,.3,76,.21);for(let k=0;k<6;k++)z.box(14005879,n*6.87,.65+1.12*k,.33,.14,.72,.14);return z.finish(),g});for(const n of[-1,1]){o.box(We,n*24.9,43,48.83,1.02,86,.7);for(let g=0;g<19;g++)o.box(ke,n*(17.22+g*.97),43,48.54,.11,85.96,.14);o.box(16771789,n*12,76.43,49.34,3,.24,.52,0,"lamp"),e.lamp(Gt+n*12,76.33,Xt+49.67,2.2,1),o.box(Me,n*24,75.6,49.92,16,.7,1.85);for(const g of[13,37,62])o.box(Me,n*33.8,g,49.3,2.1,.8,1.3),o.box(13022872,n*33.8,g-.44,49.62,1.98,.14,.74,0,"lamp"),e.lamp(Gt+n*33.8,g-.54,Xt+50.1,3,3);for(let g=0;g<5;g++)o.drum(Ye,n*(16.92+g*2.65),.99,51.8,.32,1.85),o.drum(Me,n*(16.92+g*2.65),1.29,51.8,.325,.32),o.box(ke,n*32.8,2.1,51.9+g*1.9,.22,4,.22)}o.finish();function v(n){f.forEach((g,z)=>g.position.x=(2*z-1)*(8+16*n))}v(1);const l=new be(new Fe(320,195),new pe({uniforms:t,vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D field;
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
    }`}));l.rotation.x=-Math.PI/2,l.position.set(0,.065,146.5),s.add(l);const r=je(s,"Assembly floor"),i=e.batch(r,260),y=document.createElement("canvas");y.width=y.height=e.low?512:1024;const c=y.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,y.width,y.height),c.scale(y.width/72,y.height/98),c.translate(36,49);function x(n,g,z,k){c.save(),c.translate(n,g),c.scale(z,k);const p=c.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,"rgba(0,0,0,.88)"),p.addColorStop(.44,"rgba(0,0,0,.62)"),p.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=p,c.fillRect(-1,-1,2,2),c.restore()}const M=new Ft(y),A=je(r,"Transport stands"),h=e.batch(A);for(const n of[-8,8]){const g=n<0?3.436:1.02,z=n<0?5.62:4.49;for(let k=0;k<24;k++){const p=Math.PI*k/12,P=I(n+z*Math.sin(p),g,-8+z*Math.cos(p));h.box(5526611,P.x,g-.125,P.z,z*.264,.25,.39,p),k%3===0&&(x(P.x,P.z,1.04,1.04),h.box(Me,P.x,(g-.17)/2,P.z,.38,g-.33,.36,p),h.box(4409160,P.x,.15,P.z,.77,.14,.74,p),n<0&&h.box(ke,n+5.04*Math.sin(p),g-.086,-8+5.04*Math.cos(p),.31,.172,1.26,p))}}h.finish();const w=new be(new Fe(72,98),new pe({uniforms:{...t,contactMap:{value:M}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D field,contactMap;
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
    }`}));w.rotation.x=-Math.PI/2,w.position.y=.08,r.add(w);for(const n of[-1,1]){for(let d=0;d<10;d++){const u=-45+d*10,L=n*33;if(i.box(ke,L,42,u,1.45,84,1.51),i.box(We,L-n*.78,42,u,.18,84,1.93),i.box(Ye,L-n*.78,1.83,u,.21,3.66,1.96),d!==9){for(let D=0;D<8;D++){const C=D*10.2;for(const j of[0,5])i.box(ke,n*34,C+j,u+5,.56,.28,10);i.rod(ke,I(L,C,u),I(L,C+10.2,u+10),.26,"box"),i.rod(We,I(L,C,u+10),I(L,C+10.2,u),.21,"box")}for(let D=14;D<80;D+=26)i.box(Me,n*31.4,D,u+5,3,.67,10),i.rail(I(n*30,D+.37,u),I(n*30,D+.37,u+10),1.17,We),(d+Math.floor(D/25))%3===1&&(i.box(10263705,n*30.61,D-.51,u+5,.46,.12,5,0,"lamp"),e.lamp(Gt+n*30.23,D-.7,Xt+u+5,1.65,3));for(const D of[30,57,80])i.box(ke,n*29.5,D,u+5,1.23,1.63,10),i.rod(Me,I(n*32,D-3,u),I(n*29.5,D,u),.38,"box");for(const D of[8,22]){i.box(14013385,n*D,84.7,u+5,7.8,.28,9.41,0,"lamp");for(const C of[-1.3,1.3])i.box(We,n*D+C,84.5,u+5,.12,.15,9.6)}}}for(let d=0;d<13;d++){const u=n*(d*2.68+1.34);i.box(We,u,43,-47.1,.24,86,.29)}for(let d=0;d<5;d++){i.box(ke,n*19,4.4+9*d,-46.6,29,.32,.55),i.box(Me,n*18,5.88+d*9,-46.35,28,2,.6);for(let u=0;u<10;u++){const L=n*(6+2.65*u),D=5.88+d*9;i.box(u%4?6583163:We,L,D,-45.97,2.32,1.6,.09),(u+2*d+(n>0?1:0))%7===0&&(i.box(8881268,L,D+.31,-45.9,2.22,.81,.06,0,"lamp"),i.box(Me,L+.48,D,-45.82,.08,1.61,.12))}}i.box(Me,n*15,4.52,-45.82,12.2,9,.49),i.box(ke,n*15,4.46,-45.44,11.4,8.9,.41);for(let d=0;d<19;d++)i.box(We,n*15,.3+d*.45,-45.18,11.4,.042,.29);da(r,n===1?"02":"01",n*10.6,12.6,-44.9,9,4.7),da(r,n===1?"02":"01",n*3.23,.16,17,5.6,5.3,!0);for(const d of[-26,3]){const u=n*(d>0?21:17),L=d>0?4:6;for(const D of[-3.86,3.86])for(const C of[-4.4,4.4])i.box(ke,u+D,L*2.04,d+C,.31,L*4.08,.31),i.box(Me,u+D,.51,d+C,.83,.86,.92),x(u+D,d+C,1.3,1.38);for(let D=0;D<L;D++){const C=4.02*(D+1);i.box(ke,u,C,d,8.18,.42,9.3),i.box(Ye,u,C,d+4.68,8.2,.23,.1),i.rail(I(u-4,C+.24,d+4.61),I(u+4,C+.24,d+4.61),1.14,Ye),i.rail(I(u-4*n,C+.24,d-4.5),I(u-4*n,C+.24,d+4.5),1.14,Ye),i.rod(We,I(u+3.8*n,C,d-4.3),I(u-3.8*n,C-4,d-4.3),.14),i.rod(Me,I(u-3*n,C,d-3),I(u+3*n,C-4,d-3),.45,"box"),D%3===0&&i.box(11446947,u,C-.29,d+3,.38,.1,1.7,0,"lamp")}}for(const d of[15.96,27.63])i.box(Ye,d*n,.113,0,.139,.043,92);for(let d=0;d<11;d++)i.box(14538950,11.9*n,.121,-38+d*8,7.94,.043,.127);for(let d=0;d<24;d++)i.box(Ye,n*21,.128,10+d*.65,.21,.05,1.72,.82);const g=n>0?[[14,11],[17,13],[25,-16],[23,21],[11,19],[13.7,-34]]:[[12,13],[23,16],[21,19],[24,-29],[26,-18],[13,27]];for(const[d,[u,L]]of g.entries()){const D=n*u;x(D,L,1.93,1.18),i.box(d%3?5068894:10438449,D,.92,L,1.86,1.21,1.03);for(let j=0;j<4;j++)i.box(We,D,.64+j*.23,L+.54,1.52,.047,.061);for(const j of[-1,1])i.drum(Me,D+j*.68,.264,L,.184,.98,void 0,[Math.PI/2,0,0]);i.box(Me,D,1.56,L,1.94,.096,1.11),d%3===1&&(i.box(We,D-.19,1.83,L,.82,.46,.6),i.box(Me,D-.19,2.08,L,.89,.11,.67));const C=[];for(let j=0;j<=24;j++){const F=j/24;C.push([D+n*(.94+2.17*F+1.27*Math.sin(5.6*F)),.13,L+.2+2.52*F])}i.pipe(2698025,.046,...C)}const z=n*(n>0?18:15),k=n>0?22:-13;x(z,k,2.16,3.6);const p=12876343;for(const d of[-1,1])i.drum(2500649,z,.485,k+d*1.39,.405,2.35,void 0,[0,0,Math.PI/2]);i.box(p,z,.94,k,2.09,.81,3.93),i.box(Me,z,1.39,k,1.95,.18,3.7);const P=n>0?4.35:8.4;for(let d=0;d<4;d++)for(const u of[-1,1])for(const L of[-1,1]){const D=C=>I(z+u*.75,1.54+(P-1.54)*(d+C)/4,k+L*(C?1.51:-1.51));i.rod(L>0?p:6581621,D(0),D(1),.19,"box")}i.box(p,z,P,k,2.32,.28,4.07);for(const d of[-1,1])i.rail(I(z+d*1.12,P+.14,k-2),I(z+d*1.12,P+.14,k+2),1.27,p),i.rail(I(z-1.12,P+.14,k+2*d),I(z+1.12,P+.14,k+2*d),1.27,p);for(let d=0;d<5;d++){const u=n*(2.61+.31*d);i.pipe(d===0?9061169:We,d===0?.16:.098,[u,1,-45.82],[u,18+d*.37,-45.82],[u+n*1.2,19.2+d*.37,-45.82],[n*31.2,19.2+d*.37,-45.82])}for(const d of[1.53,4.9,8.27,11.64,15.01])i.box(Me,3.25*n,d,-45.78,1.82,.18,.51);i.box(We,3.22*n,1.4,-45.28,2.23,2.61,.85);for(let d=0;d<6;d++){const u=(9.25+d*2.3)*n;i.drum(Ye,u,.62,-43.65,.14,1.23),i.drum(Me,u,.97,-43.65,.145,.19)}}for(let n=-4;n<=4;n++){const g=n*10;for(const z of[79.8,84.3])i.box(ke,0,z,g,68,.56,.62);for(let z=0;z<16;z++)i.rod(We,I(-32+z*4,z%2?80:84,g),I(-28+z*4,z%2?84:80,g),.21)}for(const[n,g,z]of[[32,-19,-5],[59,5,13]]){for(const p of[-1.58,1.58]){i.box(11761961,0,n,g+p,61.3,2.58,1.16);for(let P=-10;P<=10;P++)i.box(8803888,P*2.84,n,g+p+.61,.12,2.51,.16);i.box(Ye,0,n+1.27,g+p,61.6,.16,1.4),i.box(Me,0,n-1.34,g+p,61.6,.22,1.41),i.rail(I(-30,n+1.36,g+p),I(30,n+1.36,g+p),1.1,Ye)}i.box(ke,z,n+1.25,g,6.6,2.42,6.01);for(const p of[-1,1])i.rod(Me,I(z+p*1.5,n,g),I(z+p*.72,n-12,g),.093),i.rod(Me,I(z+p*.9,n,g),I(z+p*.31,n-12,g),.06);i.box(Ye,z,n-12,g,2.56,1.24,1.33);for(let p=-2;p<=2;p++)i.box(Me,z+p*.44,n-12,g+.69,.21,1.08,.038,[0,0,-.49]);for(const p of[-1,1])i.drum(ke,z+p,n-11.66,g,.59,1.14,void 0,[Math.PI/2,0,0]);const k=new be(new Do(.76,.17,8,22,5.02),e.materials.steel);k.position.set(z,n-13.33,g),k.rotation.z=1.4,r.add(k)}i.finish();const m=e.batch(r);for(const n of[-1,1])for(const g of[9,25,41,57])m.box(Me,n*21,g,47,3.8,14,.74),m.box(n<0?15394521:12109006,n*21,g,46.53,3.4,13.6,.17,0,"lamp");if(m.finish(),!e.low){const n=new be(new Fe(67,80),new pe({uniforms:t,transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform sampler2D field;uniform float clockTime;
      void main(){
        float a=q.x+.11*(1.-q.y);
        float grain=texture2D(field,vec2(a*.46,q.y*.027+clockTime*.0007)).b;
        float broad=exp(-abs(abs(a-.5)-.245)*16.);
        float flux=broad*(.03+.16*grain)*smoothstep(0.,.65,q.y)*(1.-smoothstep(.84,1.,q.y));
        gl_FragColor=vec4(.88,.95,1.,flux);
      }`}));n.position.set(0,40,2),r.add(n)}const S=new rt,b=[],T=it(2626);for(let n=0;n<(e.low?170:860);n++)b.push(T()*60-30,T()*67+1,T()*79-37);S.setAttribute("position",new Xe(b,3));const O=new go(S,new pe({uniforms:t,transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`uniform float clockTime; varying float strength;
    void main(){
      vec3 p=position;
      p.x+=.43*sin(clockTime*.35+p.y);
      p.y+=.64*sin(p.x+clockTime*.18);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      strength=.18*exp(-abs(abs(p.x)-11.)*.24);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(68./max(1.,-eye.z),1.,3.);
    }`,fragmentShader:`varying float strength;
    void main(){ gl_FragColor=vec4(.91,.94,1.,strength*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5)))); }`}));return r.add(O),{megaBay:s,interior:r,supports:A,openDoor:v,bayCenter:I(Gt,.12,Xt),contactMap:M}}function $s(a,e,t,s){const o=it(781);function f(l,r,i){const y=new Pa,c=new Fe(1,1);y.index=c.index,y.setAttribute("position",c.attributes.position),y.setAttribute("uv",c.attributes.uv),y.instanceCount=r.length,y.setAttribute("anchor",new Lo(new Float32Array(r.flatMap(A=>[A.x,A.y,A.z])),3)),y.setAttribute("info",new Lo(new Float32Array(r.flatMap(A=>[A.size,A.kind,o()])),3));const x=new pe({uniforms:t,depthWrite:!1,transparent:!0,blending:i?Oa:Dt,vertexShader:Zt+`
        attribute vec3 anchor,info; uniform float cabX;
        varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec3 p=anchor;
          st=uv;meta=info;
          vec2 sz=vec2(info.x*5.);
          ${i?`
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
        }`,fragmentShader:Zt+`
        uniform float roadLight; varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec2 d=st-.5;
          float r=length(d);
          ${i?`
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
        }`}),M=new be(y,x);return M.frustumCulled=!1,M.name=l,M.renderOrder=i?4:5,a.add(M),M}for(const l of e.lamps.slice())l.kind===1&&l.y>18&&l.size>3&&e.lamp(l.x,l.y,l.z,11,4);for(const l of[-1,1])e.lamp(131.73,.66,-119+l*.65,.46,5);f("Luminaires",e.lamps,!1);const v=[];for(const l of s.filter((r,i)=>i%3===0))for(let r=0;r<(e.low?8:20);r++)v.push({...l,size:.85+o()*.4,kind:s.indexOf(l)});return f("Cold manifold bleed",v,!0)}function ei(a,e,t){const s=new rt,o=it(5409),f=[],v=[];for(let y=-11;y<=11;y++){const c=Math.sqrt(160-y*y);for(let x=-c+.4;x<c;x+=.76)for(let M=0;M<(e.low?2:5);M++)f.push(y,.78,x),v.push(o(),o(),o())}s.setAttribute("position",new Xe(f,3)),s.setAttribute("phase",new Xe(v,3));const l={value:0},r=new pe({uniforms:{...t,flow:l},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 phase;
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
      }`}),i=new go(s,r);return i.name="Deluge spray",i.visible=!1,a.add(i),y=>{l.value=se.clamp(y,0,1),i.visible=l.value>0}}const pt=(a,e,t,s=.23)=>({from:a,to:e,fov:t,near:s}),Io=()=>pt([1480,6.25,-5280],[-31,65,0],2.13,9),ti=()=>pt([1414,5.55,-5315],[-31,63,0],3.06,8),Ba=()=>pt([-15.66,135.88,-6.44],[-3,87,3],67,.18),uo=()=>pt([2.55,1.82,-17.7],[-2.4,22.8,0],91,.17),Ua=()=>pt([86,1.72,-124],[-19,61,0],53,.23),oi=()=>pt([251,12,-443],[-65,52,0],25.7,.9),ua=()=>pt([-4796.1,3.8,-28],[-4802,15,-79],59,.18),ai=(a=0)=>{const e=a*.019+3.66;return pt([-40+Math.sin(e)*397,140+Math.sin(a*.065)*5,-Math.cos(e)*397],[-40,57,0],30,.91)},wo={beachLongLens:Io,islaBlanca:ti,towerCam:Ba,padCam:uo,roadside:Ua,panorama:oi,droneOrbit:ai,bayInterior:ua,baynterior:ua};function si(a,e){const t=a.renderer,s=new Bo,o=new No(-1,1,1,-1,0,1),f=new st(1,1,{type:Ze}),v={exposed:{value:f.texture},field:{value:e},pitch:{value:new Ae},time:{value:0},shakeAir:{value:0},guard:{value:0},aspect:{value:1},pixel:{value:new Ae}},l=new be(new Fe(2,2),new pe({uniforms:v,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`}));l.frustumCulled=!1,s.add(l);function r(i,y,c,x,M){const A=t.getRenderTarget();if(!a.profile.post||A){t.render(i,y);return}const{width:h,height:w}=t.domElement,m=Math.min(1,2048/Math.max(h,w));f.setSize(Math.max(1,Math.round(h*m)),Math.max(1,Math.round(w*m))),v.pitch.value.set(1/f.width,1/f.height),v.pixel.value.set(t.getPixelRatio()/h,t.getPixelRatio()/w),v.time.value=c,v.shakeAir.value=x*(a.quality==="high"?1.4:.8),v.guard.value=M,v.aspect.value=y.aspect;try{t.setRenderTarget(f),t.render(i,y)}finally{t.setRenderTarget(A)}t.render(s,o)}return{render:r,uniforms:v,dispose(){f.dispose(),l.material.dispose(),l.geometry.dispose()}}}function ii(a,e){const t=new Uo(36,a.size.width/a.size.height,.2,18e3),s=si(a,e);let o="droneOrbit",f=0,v=null,l=0,r=0;const i=[],y=I(),c=I(),x=I(),M=I(0,20,0);function A(b){var k;const T=(k=a.settings)==null?void 0:k.call(a).reducedMotion;f+=b;const O=wo[o](T?0:f);x.fromArray(O.from),c.fromArray(O.to);const n=t.aspect<1;n&&(o==="droneOrbit"||o==="panorama")&&(c.x=-17),n&&(o==="beachLongLens"||o==="islaBlanca")&&(c.x=-15),n&&o==="roadside"&&(c.x=-10),!T&&o==="roadside"&&(x.x+=.042*Math.sin(f*1.67),c.y+=.23*Math.sin(f*1.98)+.05*Math.cos(f*7),c.x+=.17*Math.sin(f*1.3)+.047*Math.sin(f*5.3));let g=O.fov*(n&&O.fov>25?1.13:1),z=O.near;if(l=o==="beachLongLens"&&!T?1:0,r=o==="padCam"?1:0,v){const p=v,P=se.smootherstep(f,p.start,p.start+p.sec);x.lerp(p.eye,1-P),c.lerp(p.aim,1-P),g=Math.exp(se.lerp(Math.log(p.fov),Math.log(g),P)),z=Math.min(z,p.near),l=se.lerp(p.air,l,P),r=se.lerp(p.guard,r,P),P>=1&&(v=null)}t.position.copy(x),y.copy(c);for(let p=i.length-1;p>=0;p--){const P=i[p],d=f-P.start;if(d>3){i.splice(p,1);continue}if(d<0||T)continue;const u=d*P.freq*et,L=P.gain*x.distanceTo(c)*Math.tan(g*Math.PI/360)*.032*Math.exp(-d*1.94);c.x+=L*Math.sin(u*.741),c.y+=L*(Math.sin(u)+Math.sin(u*1.75)*.45),c.z+=L*Math.cos(u*1.26)}t.lookAt(c),t.near=z,t.fov=g,t.updateProjectionMatrix(),t.updateMatrixWorld()}function h(b,T=1){return Object.prototype.hasOwnProperty.call(wo,b)?(v=T>0?{sec:T,start:f,eye:t.position.clone(),aim:y.clone(),fov:t.fov,near:t.near,air:l,guard:r}:null,o=b,A(0),!0):!1}function w(b){return h(b,0)}function m(b=1,T=12){const O=t.position.distanceTo(M)/343;return i.push({start:f+O,gain:Mt(b,0,6),freq:Mt(T,1,55)}),O}function S(b,T){t.aspect=b/Math.max(1,T),A(0)}return A(0),{camera:t,presets:wo,cut:w,blend:h,shake:m,resize:S,update:A,post:s,get name(){return o},render(b){s.render(b,t,f,l,r)},dispose:s.dispose}}function ri(a){const e=a.asset("spacex/gantry.glb");return new Co().setMeshoptDecoder(ko).loadAsync(e)}function ni({scene:a},e,t,s,o,f){const v=new Set,l=e.materials.steel.clone();l.roughness=.345,l.metalness=.71,l.vertexColors=!0,l.onBeforeCompile=e.materials.steel.onBeforeCompile,l.customProgramCacheKey=()=>"gantry-zinc";const r=new Je;function i(M,A,h,w){const m=a.getObjectByName(A);v.add(m.material);const S=w?new Ot(m.geometry,l,w.length):m;return w&&w.forEach(([b,T,O,n=1,g=1,z=1],k)=>{S.setMatrixAt(k,r.makeScale(n,g,z).setPosition(b,T,O))}),S.material=l,S.name=A,S.receiveShadow=!0,M.add(S),h&&e.detail(S,h),S}i(t.tower,"TowerDeck",e.low?198:360,Array.from({length:8},(M,A)=>[0,13+A*15.5,0])),i(t.carriage,"Rollers",172);for(const[M,A]of["NorthArm","SouthArm"].entries())i(t.arms[M],A,0),t.arms[M].getObjectByName("Stand-in chords").visible=!1;const y=i(t.tower,"Hoist",325),c=()=>{y.position.y=t.carriage.position.y+2.73,y.scale.y=139.55-y.position.y},x=t.setChopsticks;t.setChopsticks=M=>{x(M),c()},c(),i(t.qdArm,"Coupling",190),i(s.tankFarm,"Manifold",420,Array.from({length:6},(M,A)=>[-43+A*16,A<2?27:33,17+A%2*2])),i(o.interior,"Hangar",180,Array.from({length:9},(M,A)=>[0,0,-40+10*A])),i(f.horizon,"Services",e.low?198:390,f.services),i(f.horizon,"Cabinet",e.low?138:211,f.cabinets),v.forEach(M=>M.dispose())}class li extends Ie{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}}async function ci(a,{timeOfDay:e="dawn"}={}){var d,u,L;const t=ri(a).catch(D=>console.warn("Starbase fittings unavailable",D)),s=new li;s.name="Starbase • Boca Chica";const o=Is(a,s),f=Gs(o.u),v=Bs(f,a.quality==="low"),l=Vs(s,v),r=Ys(s,v),i=Qs(s,v),y=_s(s,v,o.u);o.u.roadLight={value:0},o.u.cabX={value:134};const c=Js(a,s,v,o.u);(d=a.startMark)==null||d.call(a,"yard");const x=await t;if(x)try{ni(x,v,l,i,y,c)}catch(D){console.warn("Starbase fittings unavailable",D)}(u=a.startMark)==null||u.call(a,"fittings");const M=new Ie;M.name="SH 4 / night shift",M.position.set(134,0,-119);const A=qs(s,M,a);s.add(M),M.visible=!1;const h=$s(s,v,o.u,i.ventPoints),w=ei(r,v,o.u),m=ii(a,o.u.field.value);(L=a.startMark)==null||L.call(a,"traffic");let S=!0,b=!1,T=0,O=!1;const n=D=>C=>{D(C),O=!0};function g(D){o.setTimeOfDay(D)&&typeof D!="number"&&(S=!0)}g(e);function z(D,C,j,F){b||(T=C??T+D,O&&o.sun.shadow.intensity>0&&(o.sun.shadow.needsUpdate=!0,O=!1),o.u.roadLight.value=M.visible?1:0,o.u.cabX.value=M.position.x,m.update(D),o.update(T,F),v.lod(j??m.camera))}function k(D,C=m.camera,j=!1){o.attach(D),j||v.lod(C),A.prepare(D,C,o.u.roadLight),c.reflect(D,C,T,S),S=!1}function p(D){k(D),m.render(D)}function P(){if(b)return;b=!0,A.dispose(),c.dispose(),m.dispose(),o.dispose(),y.contactMap.dispose();const D=new Set(Object.values(f)),C=new Set;s.traverse(j=>{j.geometry&&C.add(j.geometry),j.material&&D.add(j.material),j.isInstancedMesh&&j.dispose()}),C.forEach(j=>j.dispose()),D.forEach(j=>{var F;(F=j.map)==null||F.dispose(),j.dispose()}),s.removeFromParent(),s.clear()}return{group:s,traffic:M,...l,olm:r,...i,...y,ventMist:h,setDeluge:w,setChopsticks:n(l.setChopsticks),setQDArm:n(l.setQDArm),setTimeOfDay:g,padCenter:I(0,qa,0),towerTop:I(ut-5,146,3),cameras:m,update:z,prepare:k,render:p,dispose:P,get environment(){return o.environment},get fogColor(){return o.u.airTint.value},aloft:o.aloft,probes:o.probes,sun:o.sun,steel:f.bare}}const Ha=3.3,ot={title:3.4,megabay:62,rollout:Ha+22,decorate:54,countdown:42,liftoff:68,staging:20,catch:64,orbit:38,reentry:72,end:1/0},Mo=Object.keys(ot),H=(a,e=0,t=1)=>se.smoothstep(a,e,t),ue=se.lerp,Ce=se.clamp;function no(a,e,t=1){if(a<=e[0][0])return e[0][t];for(let s=1;s<e.length;s++){const o=e[s-1],f=e[s];if(a<=f[0])return ue(o[t],f[t],(a-o[0])/(f[0]-o[0]))}return e[e.length-1][t]}const ha={countdown:[[0,-2133],[22,-170],[29,-30],[32,-10],[42,0]],liftoff:[[0,0],[21,21],[39,57],[42,60],[68,151]],staging:[[0,151],[5,156],[10,161],[20,165]],catch:[[0,165],[12,221],[22,335],[27,389],[50,412],[59,415],[64,420]],reentry:[[0,79846],[34,80720],[42,80974],[46,81013],[50,81136],[64,81150],[72,81158]]},pa=[[0,0,0],[2,0,0],[5,20,.008],[10,104,.106],[18,266,.5],[26,414,1.22],[38,694,3.15],[59,1310,9.1],[85,2040,19.8],[120,3490,40],[156,5179,67],[161,5235,70]],fi=[[161,5235,70],[165,5170,72],[211,1742,93],[221,1900,95],[246,2020,96],[335,3870,32],[372,2700,10],[389,1261,1.98],[397,247,.58],[403,135,.3],[408,60,.15],[412,26,.068],[415,0,.045]],di=[[161,5235,70],[221,7350,97],[335,12676,134],[407,16569,144],[507,26500,173],[2101,26442,275],[77618,26434,251],[79350,26853,117],[79846,26732,85],[79938,26432,75],[80173,22991,69],[80412,17692,58],[80640,7918,42],[80974,1110,21],[81013,748,16],[81136,333,.94],[81140,288,.6],[81145,160,.21],[81149,32,.077],[81150,0,.073]],ui=[[-2133,"PROP LOAD"],[-1300,"ENGINE CHILL"],[-130,"LOAD COMPLETE"],[-30,"GO FOR LAUNCH"],[-10,"WATER DELUGE"],[-3,"ENGINE START"],[0,"IGNITION"],[2,"LIFTOFF"],[21,"ASCENT"],[56,"MAX-Q"],[62,"ASCENT"],[156,"MECO"],[160,"STAGE SEP"],[165,"BOOSTBACK"],[221,"COAST"],[270,"DESCENT"],[389,"LANDING BURN"],[412,"CATCH"],[79846,"ENTRY"],[80173,"PEAK HEATING"],[80640,"DESCENT"],[80974,"TRANSONIC"],[81013,"SUBSONIC"],[81136,"LANDING BURN"],[81138,"FLIP"],[81143,"APPROACH"],[81150,"SHIP CATCH"]];function hi(a,e){if(!ha[a])return null;const t=no(e,ha[a]),s=l=>[no(t,l),no(t,l,2)];let o="";for(const l of ui)t>=l[0]&&(o=l[1]);const f=t<0?0:t<.34?Math.ceil(33*t/.34):t<156?33:t<165?3:t<211?13:t<221?3:t<389?0:t<397?13:t<415?3:0,v=t<161?0:t<479?6:t<507?3:t<81136?0:t<81145?3:t<81149?2:t<81150?1:0;return{met:t,event:o,bn:f,sn:v,b:s(t<161?pa:fi),s:s(t<161?pa:di)}}const at={pad:26/343,road:2+150/343,beach:5484/343},zt=8,Et=38;function pi(a){return{time:0,seed:a,pitch:0,roll:0,dx:0,dy:0,drag:!1,stickX:0,stickY:0,tiltX:0,tiltY:0,stress:0,sum:0,grade:"",sensor:!1}}function mi(a,e){const t=Ce(e-zt,0,Et-zt);for(;a.time<t-1e-8;){const s=Math.min(t-a.time,.016666666666666666),o=a.time+=s,f=a.seed,v=a.drag?a.dx:a.tiltX,l=a.drag?a.dy:a.tiltY,r=1-Math.exp(-s*6);a.stickX+=(v-a.stickX)*r,a.stickY+=(l-a.stickY)*r;const i=5.2*Math.sin(o*1.03+f)+3.3*Math.cos(o*1.71-f)+1.5*Math.sin(o*3.9),y=4.5*Math.sin(o*.86-f)+2.5*Math.cos(o*1.9+f)+1.4*Math.sin(o*3.1);a.roll=Ce(a.roll+(i+15*a.stickX-.79*a.roll)*s,-21,21),a.pitch=Ce(a.pitch+(y+12*a.stickY-.82*a.pitch)*s,-16,16);const c=Math.hypot(a.roll/16,a.pitch/12);a.stress=H(c,.09,1),a.sum+=c*c*s}if(t===Et-zt&&!a.grade){const s=Math.sqrt(a.sum/30);a.grade=s<.215?"SMOOTH":s<.58?"BUMPY":"ROUGH"}}function gi(a,e){let t=!1,s="",o=null,f=-1/0;const v=Math.PI/180,l=w=>Math.sign(w)*Ce((Math.abs(w)-.018)*3.8,0,1);let r,i,y;const c=()=>e.entry&&e.t<Et&&a.settings().gyro&&window.DeviceOrientationEvent;function x(){t&&window.removeEventListener("deviceorientation",M),t=!1,o=null,e.entry&&Object.assign(e.entry,{tiltX:0,tiltY:0,drag:!1,sensor:!1})}function M({beta:w,gamma:m}){var d;if(!Number.isFinite(w)||!Number.isFinite(m)||!c())return;const S=((d=window.screen.orientation)==null?void 0:d.angle)??window.orientation??0;S!==r&&(r=S,i=Math.cos(S*v),y=Math.sin(S*v));const b=w*v,T=m*v,O=Math.cos(b),n=Math.sin(T)*O,g=Math.sin(b),z=n*i+g*y,k=g*i-n*y,p=Math.atan2(k,O*Math.cos(T));(!o||o.angle!==S)&&(o={x:z,pitch:p,angle:S});const P=p-o.pitch;e.entry.tiltX=l(z-o.x),e.entry.tiltY=l(-Math.atan2(Math.sin(P),Math.cos(P))),e.entry.sensor=!0,f=e.t}function A(){const w=c();if(!w||s==="denied"){t&&x();return}w.requestPermission&&s!=="granted"||(t||(t=!0,window.addEventListener("deviceorientation",M)),e.t-f>1.6&&e.entry.sensor&&(o=null,Object.assign(e.entry,{sensor:!1,tiltX:0,tiltY:0})))}async function h(){const w=c();if(!(!(w!=null&&w.requestPermission)||s)){s="pending";try{s=await w.requestPermission()}catch{s="denied"}}}return{sync:A,reset:x,request:h,get needsTap(){var w;return!!((w=c())!=null&&w.requestPermission)&&!s}}}const ht=34,Ia=3.28,Ga=110-64.88,Go=184,Xa=16,ma=[[27,1940,350],[31,610,234],[33,249,118],[ht,Go,Xa]];function vi(a){const e=a<31?0:a<33?1:2,[t,s,o]=ma[e],[f,v,l]=ma[e+1],r=f-t,i=Ce((a-t)/r,0,1),y=v-s,c=(o+l)*r+2*y,x=(2*o+l)*r+3*y;return{h:s+i*(-o*r+i*(x-i*c)),v:o+i*(3*c*i-2*x)/r}}function xi(){return{age:0,idle:0,h:Go,v:Xa,x:4.4,vx:0,target:4.4,fin:0,held:!1,auto:!1,fuel:Ia,power:0,result:"",impact:0,after:0}}function lo(a,e,t=0){!a||a.result||(a.idle=0,a.auto=!1,a.held=e,a.target=Ce(a.target+t*.06,-8,8))}function bi(a,e){return a>=5||Math.abs(e)>=6?"HARD CATCH":Math.abs(e)>=2?"CATCH OFFSET":"CATCH"}function So(a,e){for(;e>1e-8;){if(a.result){a.after+=e;break}const t=Math.min(1/90,e);e-=t,a.age+=t,a.held||(a.idle+=t),a.idle>=15&&(a.auto=!0,a.target=0);const s=t*.45,o=a.target-a.x,f=Ce(13*o-4*a.vx,-14,14);a.fin+=(Ce(f*.065,-.56,.56)-a.fin)*(1-Math.exp(-t*9)),a.vx+=(f-2.5*a.vx)*s,a.x=Ce(a.x+a.vx*s,-8,8);const v=9.81*(1-a.v*Math.abs(a.v)/441),l=15+1.45*Ce((a.h-70)/80,0,1),r=Math.min(l,2.35+1.91*Math.sqrt(a.h)),i=(v+6*(a.v-r))/26;a.power=(a.auto||a.held)&&a.fuel>0?Ce(i,.06,1):0,a.fuel=Math.max(0,a.fuel-a.power*s),a.v+=(v-26*a.power)*s,a.h-=a.v*s,a.h<=0&&(a.result=bi(a.v,a.x),a.impact=a.v,a.power=a.v=a.h=a.fin=0,a.held=!1)}}function yi(a,e,t,s=!1){if(a.act!=="catch"||a.t<ht)return;let o=a.landing;o?So(o,e):(a.landing=o=xi(),s&&lo(o,!0),t&&a.t>=59?(So(o,40),o.after=a.t-59):So(o,a.t-ht)),a.t=o.result?59+o.after:ht+(59-ht)*(1-o.h/Go)}function co({landing:a,t:e}){return a?ht+a.age+a.after:e}const Ao=a=>String(a).padStart(2,"0");function wi(a){const e=Math.abs(Math.floor(a));return"T"+(a<0?"-":"+")+Ao(Math.floor(e/3600))+":"+Ao(Math.floor(e/60)%60)+":"+Ao(e%60)}function ft(a,e){a.hidden!==e&&(a.hidden=e)}function Qe(a,e){const t=String(e);a.textContent!==t&&(a.firstChild?a.firstChild.nodeValue=t:a.textContent=t)}const Mi={snowflake:'<path d="M12 1v22M2.5 6.5l19 11m0-11l-19 11M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-1-1-5M21 13l-5 1 1 5M17 5l-1 5 5 1M7 19l1-5-5-1"/>',gift:'<path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C-1 6 9-4 12 8c13-2 3-12 0 0" stroke="#efab88"/>',holly:'<path d="M11 14Q3 13 2 4q9 0 9 10m1 0Q14 5 22 6q-2 9-10 8" fill="#77987f"/><circle cx="10" cy="17" r="3" fill="#c25244"/><circle cx="16" cy="16" r="2.5" fill="#ad4539"/>',date:'<text x="1" y="18" font-size="17" fill="currentColor" stroke="none">26</text>'};function Si(a){let e="";return a.forEach((t,s)=>{for(let o=0;o<t;o++){const f=2*Math.PI*o/t+s*.16;e+='<circle cx="'+(15+Math.sin(f)*[3,7.6,12][s])+'" cy="'+(15+Math.cos(f)*[3,7.6,12][s])+'" r="'+(a.length===2?1.85:1.35)+'"/>'}}),'<svg viewBox="0 0 30 30">'+e+"</svg>"}function Ai(a){const e=document.createElement("div");e.className="flight26",a.quality==="low"&&e.classList.add("flight-low"),a.ui.append(e);function t(C,j="",F=e){const W=document.createElement("div");return W.className=C,W.innerHTML=j,F.append(W),W}const s=t("curtain"),o=t("slug","<b>STARSHIP</b><small>FLIGHT 26 · 26 DEC 2026</small>"),f=t("tape hide-in-immersive");function v(C,j){const F=t("side "+C,Si(j)+"<section>SPEED <b></b> km/h<br>ALTITUDE <b></b> km</section>",f),[W,E]=F.querySelectorAll("b"),N=F.querySelectorAll("circle");let q=-1;return(R,G)=>{Qe(W,Math.round(R[0])),Qe(E,R[1]<1?R[1].toFixed(1):Math.round(R[1])),q!==G&&(q=G,N.forEach((Y,X)=>Y.style.opacity=X<G?"1":".25"))}}const l=v("heavy",[3,10,20]),r=v("ship",[3,3]),i=t("met","<div></div><small></small>",f),y=t("cue"),c=t("tag"),x=t("return","它回来了。"),M=t("station","",f),A=t("trim","<div><i></i></div><b></b>"),h=A.querySelector("i"),w=t("approach",'<span>ALT <b></b> m</span><span>DESC <b></b> m/s</span><span class="offset">OFFSET <b></b> m<em><u></u><s></s></em></span><span>FUEL <i></i></span>'),m=w.querySelector("em"),S=m.querySelector("u"),b=m.querySelector("s"),T=w.querySelectorAll("b"),O=w.querySelector("i"),n=document.createElement("button");n.className="again",n.textContent="再来一次",n.hidden=!0,e.append(n);const g=t("stamps"),z=t("ghost");for(const[C,j]of Object.entries(Mi)){const F=t("stamp",'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.4" fill="none">'+j+"</svg>",g);F.dataset.id=C}const k=new WeakMap;function p(C,j){k.get(C)!==j&&(C.style.opacity=j,k.set(C,j))}let P,d,u=-1,L,D;return{retry(C){n.onclick=C},pick(C,j){var F;if(!g.hidden)return(F=[...g.children].find(W=>{const E=W.getBoundingClientRect();return C>=E.left&&C<=E.right&&j>=E.top-7&&j<=E.bottom+7}))==null?void 0:F.dataset.id},drag(C,j,F){z.hidden=!C,C&&(z.dataset.id!==C&&(z.dataset.id=C,z.innerHTML=g.querySelector('[data-id="'+C+'"]').innerHTML),z.style.transform="translate("+(j-16)+"px,"+(F-32)+"px)")},draw(C){const{act:j,t:F,hud:W,focus:E,landing:N,step:q}=C;if(ft(e,j==="preview"||j==="arrival"),e.hidden)return;if(ft(g,!(j==="megabay")||!!E),ft(o,j!=="title"),j==="title"){const fe=H(F,.1,.94)*(1-H(F,2.5,3.4));p(o,fe),o.style.transform="translateY("+(1-fe)*5+"px)"}const G=["megabay","rollout","decorate","orbit","reentry"].includes(j);p(s,j==="title"?1:Math.max(G&&!C.walkedIn?1-H(F,0,.65):0,["rollout","orbit","catch","megabay"].includes(j)?H(F,ot[j]-.55,ot[j]):0)),p(x,j==="end"?H(F,2,4):0);let Y=(E==null?void 0:E.text)||"";if(ft(w,!N||!!N.result),ft(n,(N==null?void 0:N.result)!=="HARD CATCH"),N)if(w.hidden){const fe=N.impact>=5?N.impact.toFixed(1)+" m/s":Math.abs(N.x).toFixed(1)+" m";Y=N.result+(N.result==="CATCH"?"":" · "+fe)}else{const fe=Math.floor(N.age*15);(a.quality!=="low"||d!==N||fe!==u||N.h<2)&&(d=N,u=fe,Qe(T[0],N.h.toFixed(1)),Qe(T[1],N.v.toFixed(1)),Qe(T[2],Math.abs(N.x)<.05?"0.0":(N.x>0?"+":"")+N.x.toFixed(1))),L!==N.target&&(L=N.target,S.style.transform="translateX("+N.target*4+"px)"),b.style.transform="translateX("+N.x*4+"px)",m.classList.toggle("aligned",Math.abs(N.x)<2),D!==N.fuel&&(D=N.fuel,O.style.transform="scaleX("+N.fuel/Ia+")"),w.classList.toggle("burn",N.power>0),Y=N.auto?"AUTO LAND":""}const X=C.entry;ft(A,!X||F<zt||F>=Et),A.hidden||(h.style.transform="translate("+X.roll*1.84+"px,"+-X.pitch*1.32+"px)",Qe(A.lastChild,"AOA "+Math.round(60+X.pitch)+"°")),X!=null&&X.grade&&F<43?(Y=X.grade,p(c,H(F,38,38.55)*(1-H(F,42,43)))):p(c,1),Qe(c,Y);let ee="",J=0;function te(fe,Te,oe){ee=fe,J=H(F,Te,Te+.7)*(1-H(F,oe-1,oe))}if(j==="catch"&&te("超重助推器 · 返回发射塔",.8,6.5),j==="reentry"&&te("星舰 · 一小时后回家",.8,5.8),j==="decorate"&&C.bare&&te("保持原样。轻点箭身，重新挂上。",C.bareAt,C.bareAt+4.5),ft(M,!C.feed),C.feed&&(Qe(M,C.feed.name),p(M,.67+.33*C.feed.flash),M.style.color=C.feed.flash>.42?"#ffdfb2":"#fff"),X!=null&&X.needsTap&&!X.drag&&te("轻点启用倾斜，也可直接拖动。",6,13),y.classList.toggle("landing",!!N),y.classList.toggle("hold",j==="countdown"),Qe(y,ee),p(y,J*.78),ft(f,!W||!!N||!!X&&F>=zt&&F<43),f.hidden)return;const xe=j+Math.floor(F*(j==="liftoff"&&F<1?30:6));xe!==P&&(P=xe,Qe(i.firstChild,wi(W.met)),Qe(i.lastChild,W.event),l(W.b,W.bn),r(W.s,W.sn)),p(f,["countdown","reentry"].includes(j)?H(F,0,.6):1),f.classList.toggle("single",j==="reentry")},dispose(){e.remove()}}}function zi(a){const e=a.userData,t=a.name.split("/")[1],s=t.replaceAll("_"," ").toUpperCase();return e.kind==="engine"?(e.vacuum?"RAPTOR VACUUM":"RAPTOR 3")+" · "+(a.name.startsWith("ship")?"6 ENGINES":"33 ENGINES"):e.kind==="barrel"?s+" · Ø 9 m":t.startsWith("gridfin")?"GRID FIN · 1 OF 3":t.startsWith("flap")?(e.forward?"FORWARD":"AFT")+" FLAP · 1 OF 2":t==="hsr"?"HOT STAGING RING · Ø 9 m":t==="payload_door"?"PAYLOAD DOOR · 0.86 m":t==="nose"?"NOSE CONE · 13.67 m":t.startsWith("catch")?"CATCH PIN · 39 m":s+" · "+(a.name.startsWith("ship")?"SHIP 52.1 m":"SUPER HEAVY 72.3 m")}function Ti(a,e,t,s){var b;const{ship:o,booster:f,group:v}=t,l=e.bayCenter.clone().setY(0),r=new He;e.interior.traverse(T=>{if(!T.instanceColor||T.name.includes("lamp"))return;const O=new Je;for(let n=0;n<T.count;n++){T.getColorAt(n,r),T.getMatrixAt(n,O);const[,g,z]=O.elements.slice(12,15);g>44&&g<63&&Math.abs(z-5)<3.2&&Math.abs(O.elements[12])<30&&(O.elements[14]-=39,T.setMatrixAt(n,O)),r.r>1.55*r.b&&O.elements[13]>.35&&(r.lerp(new He().setScalar(r.g),.41),T.setColorAt(n,r))}T.instanceColor.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0});for(const T of e.interior.children)((b=T.geometry)==null?void 0:b.type)==="TorusGeometry"&&T.position.z===5&&(T.position.z-=39);const i=e.interior.children.find(T=>{var O,n;return(n=(O=T.material)==null?void 0:O.uniforms)==null?void 0:n.field}),y=new Ae(-8,8);if(i){const T=i.material;T.uniforms.stands={value:y},T.fragmentShader=`uniform vec2 stands;
`+T.fragmentShader.replace("gl_FragColor=vec4(c,1.);",`
      vec2 foot=vec2(min(abs(p.x-stands.x),abs(p.x-stands.y)),p.y-8.);
      float contact=smoothstep(3.8,8.1,length(foot));
      float stain=texture2D(field,p*vec2(.087,.046)).g;
      c*=vec3(1.41,1.42,1.45)*(.87+.27*stain)*(.17+.83*contact);
      float trace=exp(-pow(abs(foot.x*.23),3.)) * exp(-abs(foot.y)*.064);
      c=mix(c,c*.29,trace*(.3+.7*stain));
      float slick=texture2D(field,p*vec2(.029,.066)).b;
      float oil=smoothstep(.6,.7,slick+.12*(stain-.5))*smoothstep(6.,13.,abs(p.x));
      c*=1.-.42*oil;
      vec2 lift=p.x>0.?vec2(18.,-22.):vec2(-15.,13.);
      c*=.3+.7*smoothstep(.4,2.9,length((p-lift)*vec2(1.,.68)));
      gl_FragColor=vec4(c,1.);
    `)}const c=e.group.parent;v.visible=!1,e.update(0,0,{position:l});let x;try{x=e.probes.take("hangar",c,l.clone().add(new le(0,24,-8)))}finally{v.visible=!0}const M=new Ie;s.add(M);const A=new be(new Fe(70,42),new Nt({color:461584,transparent:!0,depthWrite:!1}));A.position.z=-6.8,A.visible=!1,A.renderOrder=21,s.add(A);const h=new Wt(15069951,0,12);s.add(h),h.position.set(-1.6,1.5,-1.4);function w(T){T.focus&&(T.focus.object.visible=!0),T.focus=null,M.clear(),h.intensity=0,A.visible=!1}function m(T,O){w(T);const n=new be(O.geometry,O.material);n.rotation.copy(O.rotation);for(const p of O.children)p.name.startsWith("decal-")&&n.add(p.clone(!1));const g=new Ea().setFromObject(n),z=g.getSize(new le);n.position.copy(g.getCenter(new le)).negate();const k=s.worldToLocal(O.localToWorld(n.position.clone().negate()));O.visible=!1,M.add(n),T.focus={start:k,text:zi(O),object:O,at:T.t,size:Math.max(...z.toArray()),turn:0}}function S(T,O){const{yaw:n,tilt:g,t:z,spread:k,focus:p}=T,P=s.aspect<1;v.position.copy(l),t.explode(k);const d=1-.38*k;v.scale.setScalar(d),e.supports.visible=k<.025,f.position.set(-8/d,1.02/d+10*k,-8/d),o.position.set(8/d,1.02/d+10*k,-8/d),f.rotation.y=n+.45,o.rotation.y=n+2.22;const u=.12*Math.sin(n)+.08,L=l.clone().add(new le(Math.sin(u)*49,10.3+g*12,44)),D=l.clone().add(new le(0,27.3+g*14,-8)),C=T.ink?z-T.ink.at:10,j=H(C,0,.8)*(1-H(C,3.4,4.6));j&&D.lerp(T.ink.point,j);const F=T.act==="arrival",W=F?H(z,.12,3.8):1,E=a.settings().reducedMotion?1:W;e.openDoor(F?H(z,.63,2.89):1),L.z+=112*(1-E),L.y+=5*(1-E),L.x+=12*(1-E),D.y+=11*(1-E);const N=E*(.45+.55*E);if(O(L,D,ue(P?54:46,ue(P?83:75,P?24:16,j),N),0,p?.24:1.15),p){const q=z-p.at,R=H(q,0,.76);M.position.copy(p.start).lerp(new le(0,.16,-3.6),R),M.rotation.set(.33*R,p.turn+.21*q,.09*R),M.scale.setScalar(ue(d,(P?1.96:3.34)/p.size,R)),h.intensity=15*R,A.visible=!0,A.material.opacity=.82*R,q>9&&w(T)}}return{show:S,select:m,reset:w,env:x,dispose(){M.clear(),h.removeFromParent(),A.geometry.dispose(),A.material.dispose()}}}function Di(a){const e=new Map,t=[];for(const s of Object.values(a.parts)){if(!["barrel","engine"].includes(s.userData.kind))continue;const o=s.parent.name+"-"+(s.userData.kind==="engine"?s.geometry.uuid:"shell");e.has(o)||e.set(o,[]),e.get(o).push(s)}for(const s of e.values()){if(s.length<2)continue;const o=s[0];let f;if(o.userData.kind==="engine")f=new Ot(o.geometry,o.material,s.length),s.forEach((v,l)=>{v.updateMatrix(),f.setMatrixAt(l,v.matrix)});else{const v=s.map(l=>(l.updateMatrix(),l.geometry.clone().applyMatrix4(l.matrix)));f=new be(ja(v),o.material),v.forEach(l=>l.dispose())}s[0].parent.add(f),t.push({parts:s,batch:f})}return{set(s,o=!1){for(const{parts:f,batch:v}of t){v.visible=s&&!(o&&v.isInstancedMesh);for(const l of f)l.layers.set(s?3:0)}},dispose(){for(const{batch:s}of t)s.removeFromParent(),s.isInstancedMesh?s.dispose():s.geometry.dispose()}}}function Li(a){const e=a.decorations;let t=[],s=0,o=[],f=0;function v(){e.clear(),t=[],s=0,o=[],f=0}function l(){const x=new Set;a.group.traverse(M=>x.add(M)),e.dress(),e.setTwinkle(.27),a.group.traverse(M=>{if(x.has(M)||!x.has(M.parent))return;const A=M.children.some(S=>S.isPoints),h=!A&&M.parent===a.ship,w=A?1:h?4:3;h&&(M.rotation.y=-1.47,M.children[0].material.uniforms.gain.value=1);const m=M.children.map(S=>{const b=S.isInstancedMesh?S.count:S.geometry.attributes.position.count;return{m:S,count:b,bulb:S.isPoints||S.material.isMeshBasicMaterial}});t.push({o:M,step:w,members:m,anchor:M.position.clone(),order:t.filter(S=>S.step===w).length})})}function r(){if(!t.length){l(),e.setIllumination(0);const x=new Set;for(const{o:M,members:A}of t){M.visible=!1;for(const{m:h}of A){const w=h.material.type+"-"+h.material.customProgramCacheKey()+"-"+(h.material.vertexShader||"");x.has(w)||(x.add(w),o.push(h))}}}}function i(){return r(),o.splice(0)}function y(x){r(),o.length&&(x.act==="decorate"||x.t>=f)&&(x.preload=o.shift(),f=x.t+.16)}function c(x,M,A){var T;const{act:h,t:w,step:m,mark:S}=x;if(x.preload=null,!x.bare&&(h==="rollout"&&w>4.93||h==="decorate"&&!m&&w>.15)&&y(x),["title","preview","arrival","megabay","rollout"].includes(h))return;if(h==="decorate"&&!m){a.update(M);return}if(t.length||l(),x.bare){for(const{o:O}of t)O.visible=!1;e.setIllumination(0),a.update(M);return}if(h==="decorate"||h==="countdown"||h==="liftoff"&&w<40){const O=h==="decorate"?m:4,n=h==="decorate"?Math.max(0,w-S):8;e.setIllumination(O<2?0:O===2?H(n,.04,2.16):1);for(const{o:g,step:z,members:k,anchor:p,order:P}of t){if(g.visible=O>=z,g.visible&&z>1){const d=z===4,u=O>z?8:n-(d?.05:P*.23),L=d?1.37:.85,D=H(u,0,L),C=Math.max(0,u-L),j=Math.exp(-C*3.8)*Math.sin(C*10.6),F=x.quiet?0:1;g.visible=u>0,g.position.copy(p);const W=H(u,0,d?1.37:.68);if(g.scale.setScalar(Math.max(1e-4,W*(1+.056*j*F))),d){g.rotation.y=-1.47+F*((1-D)*.92+.11*j),g.rotation.z=0,g.scale.x*=.32+.68*H(u,.22,1.28),g.children[1].material.uniforms.gain.value=.3+.7*H(u,.47,1.32);const E=H(u,1.21,1.96);g.children[0].material.uniforms.gain.value=.72+.28*E+F*.37*E*Math.exp(-((u-1.91)**2)/.08)}else{const E=p.x<0?-1:1;g.scale.y*=.65+.35*D,g.userData.swing=F*E*(.52*(1-D)+.51*Math.exp(-C*2.19)*Math.sin(C*9.25))}}if(z===1)for(const{m:d,count:u,bulb:L}of k){const D=L?2:1,C=O<D?0:O>D||h!=="decorate"?1:H(n,0,D===1?2.43:2.17),j=g.parent===a.ship?.57:0,F=g.parent===a.ship?1:.57,W=Math.min(1,Math.max(0,(C-j)/(F-j)));d.isInstancedMesh?d.count=Math.floor(u*W):d.geometry.setDrawRange(0,d.isPoints?Math.floor(u*W):30*Math.floor(u*W/30)),(T=d.material.uniforms)!=null&&T.pixels&&(d.material.uniforms.pixels.value=x.pixels)}}}const b=["staging","catch","orbit","reentry","end"].includes(h);if(!s&&(b||h==="liftoff"&&w>=40)){const O=b?6:w-40;!A&&M>O&&e.update(M-O),e.detach("maxq"),s=1,M=O}a.update(M)}return{clear:v,show:c,prime:i}}const Ci=["PAD","LONG LENS","TOWER","ONBOARD"],ao=(...a)=>new le(...a);function Xo(a){return a.act==="countdown"&&a.t>=32||a.act==="liftoff"||a.act==="staging"}const Va=a=>a.t+(a.act==="countdown"?-42:a.act==="liftoff"?0:68);function Ya({act:a,t:e}){return a==="countdown"?[e<39?2:1]:a==="staging"?e<7||e>=13.6?[2]:[4,"STAGE SEP"]:e<1.9?[1]:e<5.8?[1,"ROADSIDE"]:e<9.2?[3,"AERIAL"]:e<36||e>=55?[2]:[2,e<45?"TRACKING":"MAX-Q"]}function ki(a,e){var s;if(!Xo(a))return;const t=(s=a.feed)!=null&&s.manual?a.feed.index:Ya(a)[0];a.override={index:1+(t-1+e+4)%4,at:Va(a)},Qa(a)}function Qa(a){var l;if(!Xo(a)){a.override=a.feed=null;return}const e=Va(a);a.override&&e-a.override.at>=8&&(a.override=null);const[t,s]=a.override?[a.override.index]:Ya(a),o=s?"AUTO · "+s:"CAM "+t+" · "+Ci[t-1],f=!!a.override,v=((l=a.feed)==null?void 0:l.name)===o&&f===a.feed.manual?a.feed.cut:e;a.feed={index:t,manual:f,name:o,cut:v,flash:1-H(e-v,0,.55),extra:s}}function Pi(a,e,t,s){var h,w;const{index:o,manual:f,extra:v}=a.feed,{t:l,space:r,hud:i}=a,y=t.group.position.y,c=a.act==="staging",x=e.aspect<1;if(!f&&v)return;if(o===4){const m=c&&l>=10,S=m?t.ship:t.booster;S.updateWorldMatrix(!0,!1);const b=(z,k,p)=>ao(z,k,p).applyMatrix4(S.matrixWorld),T=m?26:37,n=((m?(h=i==null?void 0:i.s)==null?void 0:h[1]:(w=i==null?void 0:i.b)==null?void 0:w[1])??0)>1.5&&!m,g=n?b(x?5:9,T+70,-2):b(x?7:14,0,-3);return s(b(6.4,T,-1.4),g,x?90:69,0,.09),e.up.copy(ao(0,0,n?-1:1).transformDirection(S.matrixWorld)),e.lookAt(g),e.updateMatrixWorld(),a.lens=2,r&&(a.downlink=!0),i.met>=0?.0036:36e-5}if(o===2){if(f){const m=Io();if(r)s([124,-342,-1350],[0,0,0],(c?8.8:7.7)*(x?1.72:1),0,48);else{const S=H(y,24,230);s(m.from,[-14+S*14,y+56-67*S,0],2.08+S*1.83,0,55)}}return a.warp=r?ao(0,0,0):ao(0,y,0),i.met>at.beach?82e-6:0}if(o===1&&(a.lens=1),!f)return;const M=o===3,A=M?Ba():uo();if(r)s(M?[-510,-398,231]:[85,-644,-218],[0,0,0],(M?14:12)*(x?1.73:1),M?-.12:.05,10);else if(M){const m=H(y,20,137);s([-9.8,A.from[1]+3,-15.75],[0,96+m*(y-74),1],Math.max(1.1,58/(1+Math.max(0,y-120)/68)),-.17,.16)}else s(A.from,[-2.4,y+6,0],Math.max(3,87/(1+(y-20)/46)),0,A.near);return i.met>(M?.4:at.pad)?.0017:0}const ho=2*Math.PI,ne=(a,e,t)=>se.smoothstep(t,a,e),po=a=>a-Math.floor(a);function Ee(a){let e=Math.imul(a^1234567,73244475);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}const qt=a=>Object.fromEntries(Object.entries(a).map(([e,t])=>[e,{value:t}])),Bt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function Oi(a){const e=new Set;a.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),(t.isInstancedMesh||t.isLight)&&e.add(t)});for(const t of e)t.dispose();a.removeFromParent(),a.clear()}function mt(a,e,t){const s=new Ie;s.name="vfx/"+a;const o=[],f=[];let v=!0,l=0;const r={object3d:s,parameters:e,add(i){return o.push(i),s.add(i.object3d),i},onDispose(i){f.push(i)},start(){return l=0,s.visible=!0,r},stop(){return s.visible=!1,r.pass&&(r.pass.enabled=!1),r},set(i,y){return e[i]=y,r},setDepthTexture(i){return e.depth=i,o.forEach(y=>y.setDepthTexture(i)),r},update(i=0,y,c){!v||!s.visible||(l=Number.isFinite(y)?y:l+i,t(l,c,i))},dispose(){v&&(v=!1,o.forEach(i=>i.dispose()),f.forEach(i=>i()),Oi(s))}};return r}let Ke,ga=0;function Jt(a){if(!Ke){const t=new Uint8Array(262144);for(let s=0;s<t.length;s++)t[s]=Ee(s)*256;Ke=new ka(t,256,256),Ke.wrapS=Ke.wrapT=fo,Ke.magFilter=vo,Ke.minFilter=Wo,Ke.generateMipmaps=!0,Ke.needsUpdate=!0}return ga++,a.onDispose(()=>{--ga||(Ke.dispose(),Ke=null)}),Ke}const _t=`
  uniform sampler2D field;
  vec3 rnd(vec2 p) { return texture2D(field, (p+.5)/256.).rgb; }
  float fbm(vec2 p) {
    return dot(vec3(rnd(p).r, rnd(2.17*p).g, rnd(5.41*p).b),vec3(.56,.29,.15));
  }
`;function Rt(a,e,t,s,o,f=1){const v=new Pa;v.index=e.index;for(const[r,i]of Object.entries(e.attributes))v.setAttribute(r,i);for(const[r,i]of Object.entries(s)){const y=new Lo(new Float32Array(t*i),i);y.setUsage(Ra),v.setAttribute(r,y)}v.instanceCount=t;const l=new be(v,new pe({transparent:!0,depthWrite:!1,blending:Dt,...o}));return l.frustumCulled=!1,l.renderOrder=f,a.add(l),l}function Ei(a=!1){return(a?[[3,1.05,.65,.32],[3,3.08,1.2,.04]]:[[3,1.1,.65,-.5],[10,2.5,.65,-.2],[20,4.4,.65,0]]).flatMap(([t,s,o,f],v)=>Array.from({length:t},(l,r)=>{const i=!a&&!v?[0,.3,-.3][r]*ho:(r+(v?.5:0))*ho/t;return{x:Math.sin(i)*s,z:Math.cos(i)*s,y:f,radius:o,ring:v}}))}const Ri=`
  attribute vec4 nozzle;
  attribute vec4 state;
  uniform float vacuum, cluster;
  varying vec4 data;
  varying vec3 n, view, ray, engineAxis;
  void main(){
    float h=.5-position.y;
    float merged=nozzle.w;
    float radius=nozzle.z;
    float lengthM=state.y;
    float width=radius*(.98+h*(.85+vacuum*1.6));
    if(merged>.5){
      width=radius*(1.12+h*1.73)+vacuum*lengthM*(.30*h+.121*sin(3.14159*h));
      width+=cluster*radius*(.42+.73*h)*smoothstep(0.,15.,h*lengthM);
      width*=1.+(1.-vacuum)*(.048*sin(6.28318*h*lengthM/(10.+h*4.))+.091*h*sin(39.*h+state.w));
    }
    vec3 p=vec3(nozzle.x+width*position.x,-h*lengthM,nozzle.y+width*position.z);
    if(merged>.5) p.xz+=(1.-vacuum)*radius*h*h*vec2(.26*sin(28.*h-state.w)+.31*sin(15.*h-state.w*.62),.47*cos(22.*h-state.w));
    else p.y+=state.w;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    view=-mv.xyz;
    engineAxis=normalMatrix[1];
    n=normalMatrix*vec3(position.x,0.,position.z);
    ray=vec3(position.x,h,position.z);
    data=vec4(state.x,state.z,merged,lengthM);
    gl_Position=projectionMatrix*mv;
  }`,ji=`
  ${_t}
  varying vec4 data;
  varying vec3 n, view, ray, engineAxis;
  uniform float time, vacuum, cluster, ignition;
  void main(){
    float h=ray.y;
    vec3 sight=normalize(view);
    vec3 axis=normalize(engineAxis);
    float axialAngle=abs(dot(sight,axis));
    // Project onto the cross-section before computing optical path. An
    // oblique camera must not turn the central plume into two empty rails.
    float mu=dot(sight,normalize(n));
    float edge=sqrt(max(.0,1.-mu*mu/max(.025,1.-axialAngle*axialAngle)));
    float seed=data.y;
    vec2 p=vec2((ray.x+ray.z*.61)*5.+seed,h*26.-time*21.);
    float f=fbm(p);
    float jitter=f-.5;
    float r=edge+jitter*(.1+h*.59);
    float mask=(1.-smoothstep(.49,.99,r))*(1.-smoothstep(.43,1.,h+jitter*.36));
    mask*=1.-smoothstep(.78,1.,edge);
    vec3 col;
    float coverage=1.;
    if(data.z<.5){
      float phase=(h*data.w*2.86/(1.+h*.25)+seed*.1);
      float wave=cos(phase-abs(r)*2.8);
      float diamonds=pow(max(0.,wave),4.)*(1.-.94*vacuum);
      float core=1.-smoothstep(.34,.69,r+.18*h-.09*wave);
      vec3 hot=mix(vec3(.29,.28,1.),vec3(1.6,1.85,2.1),core);
      col=mix(vec3(1.,.19,.035),hot,1.-smoothstep(.61,.86,r));
      col*= (.28+1.36*exp(-h*9.)+.85*diamonds)*(.59+.66*f)*mask;
      col*=1.-smoothstep(.23,.91,h+.25*jitter);
      col*=mix(1.,.155*exp(-h*4.4),vacuum);
      float join=smoothstep(.5,8.8,h*data.w);
      col*=mix(1.,.60-.31*join,cluster);
      col+=cluster*vec3(.83,.68,1.19)*mask*(.45+f)*(.24+join)*(1.-smoothstep(6.,12.,h*data.w));
      col+=vec3(3.9,3.15,2.65)*ignition*mask*exp(-h*4.2)*(.65+f);
      #ifdef TONE_MAPPING
        // On the direct path, each bell gets display mapped *before*
        // additive blending. Limit exposure where several bells overlap.
        col*=mix(.35+.08*vacuum,.103,cluster);
        coverage=mix(1.,.72-.59*join,cluster);
      #endif
    }else{
      float v=h+jitter*.2;
      vec3 column=vec3(0.);
      // Landing and throttle-down. The individual jets stay visible at
      // the roots, then break into pockets where they entrain air.
      if(cluster<1. && vacuum<1.){
        float axial=smoothstep(.0,.14,h);
        float core=1.-smoothstep(.05,.63,r+.47*h);
        vec3 inner=mix(vec3(1.15,.39,.15),vec3(.61,.73,1.),1.-smoothstep(.08,.38,v));
        column=mix(vec3(.92,.21,.052),inner,core)*(.34+2.75*core);
        column*=exp(-max(0.,v)*3.55)*(.036+2.4*f*f)*mask*axial;
      }
      // Dense launch exhaust. Keep the shock cells nearly stationary in metres
      // while the hotter gas streams through them. Vary the width at the edge
      // so the compression bands still read when the centre clips to white.
      if(cluster>0.){
        float y=h*data.w;
        float phase=6.28318*y/(9.6+.029*y)+.11*sin(36.*time);
        float ripple=cos(phase+2.4*edge*edge);
        float cell=pow(max(0.,ripple),3.);
        // The separate bells feed a translucent mixing layer. The short
        // white-pink shock train gives way to convected, broken wisps.
        float shear=fbm(p*vec2(1.36,.36)+vec2(1.6*jitter,time*-2.4))-.5;
        float turbulent=(.72*jitter+shear)*(.16+1.37*h);
        float radial=max(0.,edge+turbulent+.046*ripple*(1.-h));
        float thickness=1.-smoothstep(.52,.985,edge+.13*shear);
        float core=1.-smoothstep(.19-.2*h,.65-.4*h,radial);
        float fringe=1.-smoothstep(.12,.95,radial);
        float burn=smoothstep(2.6,9.,y)*(1.-smoothstep(.28,.99,h+.41*shear+.24*jitter));
        float shock=cell*(1.-smoothstep(.16,.83,h));
        vec3 shell=mix(vec3(.64,.20,.66),vec3(1.08,.38,.16),smoothstep(.19,.71,h));
        vec3 flame=shell*fringe*(.72+shock);
        flame+=vec3(1.95,1.23,1.65)*core*(1.+1.97*shock);
        flame+=vec3(.97,.78,1.34)*fringe*exp(-y*.08);
        flame*=thickness*burn*max(.03,.84+.92*jitter+1.52*shear)*exp(-1.7*h);
        column=mix(column,flame,cluster);
      }
      #ifdef TONE_MAPPING
        column*=mix(.7,.46,cluster);
      #endif
      col=column;
      // The high-altitude fan costs three texture reads. Skip it entirely
      // while on the pad, lifting off, or braking near the ground.
      if(vacuum>0.){
        float veil=exp(-abs(r-.68+.29*h)*16.)*.37;
        float cell=exp(-abs(v*.86+.33*r*r-.36)*18.);
        float strands=fbm(vec2(p.x*4.5+1.8*jitter,p.y*.46));
        float shell=pow(1.-min(1.,abs(r)),1.55)+veil*.26;
        vec3 fan=mix(vec3(.36,.39,.78),vec3(.94,.60,.49),clamp(.87-r+v*.32,0.,1.));
        fan*=(shell+.1*cell)*(.105+strands*strands*.32)*exp(-h*4.5)*smoothstep(0.,.018,h)*mask;
        fan*=(.92+.69*jitter)*(1.-smoothstep(.66,.99,edge));
        col=mix(col,fan,vacuum);
      }
      // Near-axial views see the optical depth down the exhaust column.
      // The usual silhouette mask tends to zero in this direction.
      float axialView=smoothstep(.82,.995,axialAngle)*(1.-smoothstep(.44,1.,edge+.16*jitter));
      col+=axialView*mix(vec3(3.,1.13,.29),vec3(.83,.49,.42),vacuum)
        *(.4+f)*exp(-h*5.3)*smoothstep(.01,.09,h)*(1.-smoothstep(.36,.89,h));
    }
    gl_FragColor=vec4(max(col*data.x,vec3(0.)),1.);
    ${Bt}
    gl_FragColor.rgb*=coverage;
  }`;function mo(a,e={}){const t={altitude:0,throttle:1,brightness:1,light:1,flash:1,ship:!1,maxLength:1/0,...e},o=(t.nozzles??Ei(t.ship)).map((c,x)=>({...c,delay:c.delay??.083*(c.ring??0)+.117*Ee(x),seed:Ee(x+27),rim:Math.hypot(c.x,c.z)+c.radius})),f=[];let v=0;for(const c of[...o].sort((x,M)=>x.rim-M.rim))(!f.length||c.rim-v>1e-5)&&(f.push({width:c.rim-v,level:0}),v=c.rim),c.band=f[f.length-1];const l=new Wt(16757362,0,160,2),r=mt("plume",t,c=>{var n;const x=ne(2200,38e3,t.altitude),M=1+.056*Math.sin(c*64)+.035*Math.sin(c*142),{nozzle:A,state:h}=y.geometry.attributes,w=Math.max(0,t.maxLength??1/0);for(const g of f)g.level=0;let m=0,S=0;for(let g=0;g<o.length;g++){const z=o[g],k=ne(z.delay,z.delay+.13,c)*t.throttle*(((n=t.levels)==null?void 0:n[g])??1)*(g<(t.count??o.length)?1:0);if(k<=0)continue;S+=k,z.band.level=Math.max(z.band.level,k),A.setXYZW(m,z.x,z.z,z.radius,0);const p=k*t.brightness*(1+.09*Math.sin(c*81+g));h.setXYZW(m,p,Math.min(w,(13+9*z.seed)*(1+.36*x)*Math.sqrt(k)),z.seed*50,z.y??0),m++}const b=t.ship?0:1-x,T=b*ne(13,26,S),O=b*t.flash*(1-ne(.24,.86,c));if(m&&w>0){let g=0,z=0;for(let p=f.length-1;p>=0;p--)z=Math.min(1,Math.max(z,f[p].level)),g+=f[p].width*z*(2-z);const k=Math.min(w,(34+Math.sqrt(S)*13+x*91+51*T)*ne(0,.42,c));A.setXYZW(m,0,0,g,1),h.setXYZW(m,Math.min(1,S*.27)*M*t.brightness,k,9,c*8.3),m++}y.geometry.instanceCount=m,y.visible=m>0&&w>0,h.needsUpdate=A.needsUpdate=!0,i.vacuum.value=x,i.cluster.value=T,i.ignition.value=O,i.time.value=c,l.position.set(.28*Math.cos(c*11),-4.5,.3*Math.sin(c*8)),l.color.setRGB(1,.34+.15*M,.19+.12*M),l.intensity=t.light*S*(185+260*T+550*O)*M}),i=qt({field:Jt(r),vacuum:0,time:0,cluster:0,ignition:0}),y=Rt(r.object3d,new St(1,1,1,16,32,!0),o.length+1,{nozzle:4,state:4},{vertexShader:Ri,fragmentShader:ji,uniforms:i,side:ps});return r.object3d.add(l),r.light=l,r}const Qt=new Map;function Fi(a,e){const t=a.asset("spacex/vfx/scatter.webp");if(!Qt.has(t)){const o=new za().load(t);o.flipY=!1,Qt.set(t,{texture:o,refs:0})}const s=Qt.get(t);return s.refs++,e.onDispose(()=>{--s.refs||(s.texture.dispose(),Qt.delete(t))}),s.texture}function Ni(){return Array.from(Qt.values()).some(a=>!a.texture.image)}const Wi=`
  attribute vec4 centerSize, shape, light;
  varying vec4 vShape, vLight;
  varying vec2 vUv;
  varying vec3 vView;
  varying float groundFade;
  #ifdef ON_GROUND
    varying vec3 toFire;
    varying vec2 radial;
    varying vec3 jetRay;
    #ifdef CHEAP
      varying vec3 padLocal;
    #endif
    uniform float radius, time, jet;
  #endif
  void main(){
    vec4 p = modelViewMatrix * vec4(centerSize.xyz,1.);
    vec3 up=normalize(modelViewMatrix[1].xyz);
    vec2 q = position.xy * vec2(1.,mix(shape.x,.95,smoothstep(.74,.99,abs(up.z))));
    float c=cos(shape.y),s=sin(shape.y);
    vec2 delta=mat2(c,s,-s,c) * q * centerSize.w;
    float scale=length(modelMatrix[0].xyz);
    p.xy += delta*scale;
    groundFade=(centerSize.y+dot(delta,up.xy))/centerSize.w;
    #ifdef ON_GROUND
      // Curl the lower part of the card onto the pad. Preserve its original
      // height for extinction. This also works without a scene depth texture.
      float foot=.5*(sqrt(groundFade*groundFade+.0036)-groundFade);
      vec3 outward=vec3(0.,0.,1.)-up*up.z;
      p.xyz+=(up+outward*1.34)*foot*centerSize.w*scale;
      // Nearest bright section of the vertical exhaust, in camera space.
      float y=clamp(centerSize.y,5.*radius,(15.+min(100.,2.1*pow(max(time-.8,0.),2.)))*radius);
      toFire=((modelViewMatrix*vec4(0.,y,0.,1.)).xyz-p.xyz)/
             max(.001,scale*radius);
      // Closest point on the projected exhaust axis, in view metres.
      vec3 axis=modelViewMatrix[3].xyz;
      #ifdef CHEAP
        padLocal=((p.xyz-axis)*mat3(modelViewMatrix))/max(.0001,scale*scale);
      #endif
      vec3 tip=axis+up*max(jet,.1);
      vec2 start=axis.xy/max(.1,abs(axis.z)),to=tip.xy/max(.1,abs(tip.z));
      vec2 ray=p.xy/max(.1,-p.z);
      vec2 line=to-start;
      float along=clamp(dot(ray-start,line)/max(dot(line,line),1e-8),0.,1.);
      jetRay=vec3((ray-mix(start,to,along))*abs(axis.z),along*jet);
      radial=delta*2./centerSize.w;
    #endif
    vView = p.xyz;
    vUv = vec2(uv.x,1.-uv.y);
    vShape = vec4(shape.zw,centerSize.w,shape.x);
    vLight = light;
    gl_Position = projectionMatrix * p;
  }`,qi=`
  ${_t}
  uniform sampler2D atlas, sceneDepth;
  uniform float time, ambient;
  uniform vec2 clipPlanes;
  varying vec4 vShape, vLight;
  varying vec2 vUv;
  varying vec3 vView;
  varying float groundFade;
  #ifdef ON_GROUND
    varying vec3 toFire;
    varying vec2 radial;
    varying vec3 jetRay;
    #ifdef CHEAP
      varying vec3 padLocal;
    #endif
  #endif
  void main(){
    #ifdef ON_GROUND
      if(groundFade<-.33) discard;
    #endif
    vec2 uv = vUv;
    if(vLight.w<0.) uv.x=1.-uv.x;
    float tile=floor(vShape.y+.5);
    #ifndef CHEAP
      vec2 drift = vec2(.29,.65)*time + tile*8.;
      uv += (rnd(uv*7.+drift).rg-.5)*.047+(rnd(uv*25.-drift).rg-.5)*.013;
    #endif
    vec2 coord = (clamp(uv,.021,.979)+vec2(mod(tile,4.),floor(tile/4.)))*.25;
    vec3 d = texture2D(atlas,coord).rgb;
    if(d.r<.003) discard;
    float alpha=clamp(vShape.x*d.r,0.,.997);
    vec2 border=smoothstep(vec2(.0),vec2(.074),min(vUv,1.-vUv));
    alpha*=border.x*border.y;
    #ifdef ON_GROUND
      alpha*=smoothstep(-.33,.028,groundFade);
      #ifdef CHEAP
        // Low has no depth prepass. Fold onto the nearest of the six sloping
        // OLM legs (starbase/pad.js) and soften the card where it meets steel.
        if(time<2. && padLocal.y<16.){
          vec2 q=abs(padLocal.xz);
          vec2 dir=q.x>1.73205*q.y ? vec2(1.,0.) : vec2(.5,.8660254);
          vec2 gap=q-dir*(10.-.14946*clamp(padLocal.y-1.18,0.,14.72));
          float nearLeg=1.-smoothstep(5.06,12.25,dot(gap,gap));
          alpha*=1.-.94*nearLeg*(1.-smoothstep(14.,16.,padLocal.y))*(1.-smoothstep(1.,2.,time));
        }
      #endif
    #endif
    if(clipPlanes.y>0.){
      float z=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).x;
      float distanceToScene = clipPlanes.x*clipPlanes.y / (clipPlanes.y-z*(clipPlanes.y-clipPlanes.x));
      float softness=max(.24,vShape.z*.14);
      #ifdef ON_GROUND
        softness*=mix(.07,1.,smoothstep(-.08,.16,groundFade));
      #endif
      alpha *= smoothstep(0.,softness,distanceToScene+vView.z);
    }
    float sky = clamp(d.g/d.r,0.,1.);
    float side = clamp(d.b/d.r,0.,1.);
    vec3 tint = mix(vec3(.76,.84,1.),vec3(.62,.394,.215),vLight.x);
    vec3 sun = tint * (.055+.66*sky+.09*side) * ambient;
    float scatter = (.13+.68*side+.12*sky)*exp(-1.75*uv.x);
    vec3 lamp = vec3(1.,.61,.32)*vLight.z*(.08+sky*.47+side*.43);
    vec3 glow = vec3(1.,.255,.061)*vLight.y*scatter*(1.+.076*sin(53.*time));
    #ifdef ON_GROUND
      // Approximate the facing hemisphere of each puff, breaking up the
      // terminator with the baked lateral transmittance and top shadow.
      float d2=dot(toFire,toFire);
      vec3 N=normalize(vec3(radial+(vec2(.48-side,sky-.48))*.43,
                            sqrt(max(.06,1.-dot(radial,radial)))));
      float facing=max(0.,dot(N,toFire)*inversesqrt(1.+d2));
      // A cylindrical source in a scattering medium. The atlas stores
      // transmission, so dense interiors still receive indirect orange light.
      float falloff=1./(1.+d2*.00047);
      // Let the plume show through smoke behind it. Only apply this inside
      // the projected shaft, and fade it out as the source recedes.
      float behind=smoothstep(-8.,12.,toFire.z);
      float shaft=1.-smoothstep(4.,12.,length(toFire.xy));
      alpha*=1.-behind*shaft*smoothstep(.0,.55,vLight.y);
      float hot=(1.-smoothstep(3.,10.,length(jetRay.xy)))*smoothstep(21.,42.,jetRay.z);
      alpha*=1.-.96*hot*smoothstep(.045,.41,vLight.y);
      float eddy=0.;
      #ifndef CHEAP
        vec2 curl=uv*13.+vec2(tile,time*.47);
        eddy=rnd(curl+1.7*rnd(curl*.45).rg).b-.5;
      #endif
      float interior=.08+.26*d.r+.35*side*side;
      float diffuse=interior+1.1*facing*(.18+.82*side);
      diffuse*=max(.26,1.+.57*eddy+.44*(sky-.46));
      float energy=6.8*vLight.y*falloff*falloff*diffuse*(1.+.032*sin(time*53.));
      energy*=1.-.95*smoothstep(135.,235.,sqrt(d2));
      energy*=.49+.51*smoothstep(-.12,.17,groundFade);
      glow=vec3(1.,.235+.192*smoothstep(1.,6.,energy),.048+.113*smoothstep(2.,7.,energy))*energy;
      // Forward scattering where the visible white core disappears into steam.
      float spill=exp(-length(jetRay.xy)*.066)*smoothstep(.03,.5,vLight.y);
      glow+=vec3(2.8,1.29,.19)*spill*smoothstep(6.,23.,jetRay.z);
      float skylight=ambient*mix(.24,1.,smoothstep(.55,1.8,ambient));
      sun=mix(vec3(.82,.91,1.),vec3(.57,.35,.17),vLight.x)*
          (.049+1.05*sky+.116*side)*skylight*(1.+.58*eddy)/(1.+energy*1.52);
    #endif
    gl_FragColor = vec4(sun+glow+lamp,alpha);
    ${Bt}
  }`;function xo(a,e,t,s=5){const o=a.quality==="low",f=Math.ceil(t*a.profile.particles),v=qt({field:Jt(e),atlas:Fi(a,e),time:0,ambient:1,radius:1,jet:0,sceneDepth:null,clipPlanes:new Ae}),l=e.parameters.ground?new Fe(1,1,3,8):new Fe(1,1),r=Rt(e.object3d,l,f,{centerSize:4,shape:4,light:4},{vertexShader:Wi,fragmentShader:qi,uniforms:v,defines:{...o?{CHEAP:1}:{},...e.parameters.ground?{ON_GROUND:1}:{}},blending:Oa},s),i=r.geometry,y=i.attributes,c=Array.from({length:f},(A,h)=>({i:h,r:Ee(h+101),s:Ee(h+411),q:Ee(h+756),k:Ee(h+981),tile:Math.floor(Ee(h+511)*16),x:0,y:0,z:0,angle:0,size:1,aspect:1,alpha:0,dust:0,fire:0,lamp:0,mirror:null})),x=new Je,M=[];return(A,h,w,m=1)=>{r.updateWorldMatrix(!0,!1),h&&(h.updateWorldMatrix(!0,!1),x.multiplyMatrices(h.matrixWorldInverse,r.matrixWorld));const S=x.elements;v.time.value=A,v.ambient.value=m,v.radius.value=e.parameters.radius??1,v.jet.value=e.parameters.jet??0,v.sceneDepth.value=e.parameters.depth??null,h!=null&&h.isPerspectiveCamera&&v.sceneDepth.value?v.clipPlanes.value.set(h.near,h.far):v.clipPlanes.value.set(0,0),M.length=0;for(const b of c)if(b.alpha=0,w(b,f),!(b.alpha<.002||b.size<=.01)){if(b.depth=S[2]*b.x+S[6]*b.y+S[10]*b.z+S[14],e.parameters.ground){if(b.depth>=0)continue;b.alpha*=se.smoothstep(-b.depth,.04*b.size,.38*b.size)}M.push(b)}M.sort((b,T)=>b.depth-T.depth),M.forEach((b,T)=>{y.centerSize.setXYZW(T,b.x,b.y,b.z,b.size),y.shape.setXYZW(T,b.aspect,b.angle,b.alpha,b.tile),y.light.setXYZW(T,b.dust,b.fire,b.lamp,b.mirror??S[0]*b.x+S[8]*b.z)}),y.centerSize.needsUpdate=y.shape.needsUpdate=y.light.needsUpdate=!0,i.instanceCount=M.length,r.visible=M.length>0}}const Ka=a=>4.1*Math.max(0,a-.29)**2;function Bi(a,e={}){const t={height:4,intensity:1,...e},s=new Wt(16768441,0,58),o=mt("hotstaging",t,(i,y,c)=>{const x=t.gap??Ka(i),M=ne(0,.135,i)*(1-ne(.36,1.46,i))*t.intensity;l.energy.value=M,l.clock.value=i,r.visible=M>.001,s.intensity=M*(1850+74*Math.sin(63*i));const A=Math.cos(t.tip??0),h=Math.abs(Math.sin(t.tip??0)),w=Math.max(0,36.3*A+4.65*h-36.3,-36.55*A+5.3*h-36.3),m=Math.max(0,x-w-.025);f.object3d.position.y=t.height/2+x,f.set("maxLength",m),f.set("throttle",ne(.14,1.14,i)*t.intensity).set("light",.26+.74*ne(1.22,3.4,i)),f.set("brightness",ne(.36,1.69,i)*ne(.025,2.8,m)*.7),f.update(c,i,y),f.light.position.y=-Math.min(4.5,.46+.55*m),v(i,y,S=>{const b=i-.53*S.k;if(b<=0)return;const T=S.i*2.39996,O=4.4+b*(9+S.s*17);S.x=O*Math.cos(T),S.y=b*(S.q-.82)*9-2.1*b*b,S.z=O*Math.sin(T),S.size=4.2+b*(10+S.k*16),S.angle=(S.s-.5)*.54,S.aspect=.48+S.r*.37,S.alpha=ne(0,.24,b)*(1-ne(.15,2.54,b))*.052*(1-.78*ne(.65,1.53,i)),S.lamp=M*1.67,S.fire=M*1.66},1.37)});o.object3d.add(s);const f=o.add(mo(a,{ship:!0,altitude:67e3})),v=xo(a,o,52),l=qt({field:Jt(o),energy:0,clock:0}),r=Rt(o.object3d,new Fe(1,1),32,{spray:4},{uniforms:l,side:Tt,forceSinglePass:!0,vertexShader:`
      attribute vec4 spray;
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        v=uv;
        seed=spray.w;
        float h=uv.y;
        float dist=h*spray.y*sqrt(energy)*(.95+.04*sin(53.*clock+seed));
        vec3 dir=vec3(cos(spray.x),0.,sin(spray.x));
        vec3 p=dir*(4.13+dist);
        p.y=dist*spray.z;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec3 sideways=cross(normalize(mv.xyz),normalMatrix*dir);
        // A thin mouth keeps each exit inside the open band. Gradually
        // collapse end-on cards instead of flipping a full-width quad.
        mv.xyz+=sideways*inversesqrt(.012+dot(sideways,sideways))*position.x*(1.45+1.46*dist);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      ${_t}
      uniform float clock,energy;
      varying vec2 v;
      varying float seed;
      void main(){
        float f=fbm(vec2(v.x*4.+seed,v.y*11.-clock*13.));
        float x=abs(v.x-.5)*2.;
        float a=(1.-smoothstep(.08,.97,x+(f-.5)*.58))*(1.-smoothstep(.66,1.,x));
        float falloff=exp(-v.y*5.4)*(1.-smoothstep(.15,.85,v.y+.24*(.5-f)));
        falloff*=.37+1.24*f;
        vec3 color=mix(vec3(.91,.36,.28),vec3(1.32,1.02,.82),exp(-v.y*7.));
        #ifdef TONE_MAPPING
          color*=.27;
        #endif
        gl_FragColor=vec4(color*energy*falloff*a*f*1.4,1.);
        ${Bt}
      }`},2);for(let i=0;i<32;i++)r.geometry.attributes.spray.setXYZW(i,ho*(i+.5)/32,10+Ee(i)*13,(Ee(i+59)-.63)*.47,Ee(i+26)*100);return o}const ve=(...a)=>new le(...a),va=a=>a.isVector3?a:ve(...a),xa=Math.PI/2,Po=38.955,Za=112,Ui=110,Hi=[[46,2600],[50,940],[54,600],[59,210],[63,77],[64,Za-Po]],so=a=>Ce(.36+a,.035,.88),Vt=[[[-47,39,38],[0,27,0]],[[-6.5,19,3.3],[-4,42,10]],[[13,48,10],[2,13,1]],[[25,36,54],[0,25,0]],[[-69,26,40],[0,23,0]]];function Ii(a,e,t,s,o,f,v,l){const{booster:r,ship:i,group:y}=o,c=new Ca(12770303,7824467),x=new qo(16772311),M=new Wt(16752206,0,120);e.add(c,x,M,t);const A=new be(new St(4.5,4.5,1,12),new Nt({color:7567745}));A.visible=!1,e.add(A);function h(){const E=r.visible?i.visible?124.4:72.3:52.1;A.scale.y=E,A.position.copy(y.position),A.position.y+=E/2,A.visible=!0,y.visible=!1;try{s.prepare(e,t,!0)}finally{y.visible=!0,A.visible=!1}}const w=s.group.getObjectByName("Boca Chica tidal flats");let m=!1,S=!1,b=0,T,O,n,g;const z=ve(),k=ve(),p=new Kt;let P,d,u,L,D;const C={fwdL:null,fwdR:null,aftL:null,aftR:null};function j(E,N,q,R){E===C.fwdL&&N===C.fwdR&&q===C.aftL&&R===C.aftR||(C.fwdL=E,C.fwdR=N,C.aftL=q,C.aftR=R,o.setFlaps(C))}function F(E,N,q,R=0,G=.24){N.isVector3?W.aim.copy(N):W.aim.fromArray(N),E.isVector3?t.position.copy(E):t.position.fromArray(E),t.up.set(0,1,0),P!==R||!z.equals(t.position)||!k.equals(W.aim)?(t.lookAt(W.aim),t.rotateZ(R),z.copy(t.position),k.copy(W.aim),P=R,p.copy(t.quaternion)):t.quaternion.copy(p),(t.fov!==q||t.near!==G||d!==t.aspect||u!==t.far||L!==t.zoom||D!==t.filmOffset||t.view)&&(t.near=G,t.fov=q,d=t.aspect,u=t.far,L=t.zoom,D=t.filmOffset,t.updateProjectionMatrix())}function W(E,N){const{act:q,t:R,hud:G}=E;S=t.aspect<1,m=a.settings().reducedMotion;const Y=m?0:R,X=G==null?void 0:G.met;E.lens=0,E.downlink=!1,E.guide=null,E.warp=null,E.bloom=.24,E.exposure=1;const ee=q==="preview",J=q==="megabay"||q==="arrival";E.space=q==="orbit"||q==="staging"||q==="liftoff"&&R>=24||q==="catch"&&R<27||q==="reentry"&&R<46;const te=!J&&!E.space,xe=q==="countdown"?H(R,0,32):["catch","reentry","end","liftoff"].includes(q)?1:0;s.setTimeOfDay(E.space?"space":xe),s.group.visible=te||J,w.visible=!J,s.megaBay.visible=J,s.sun.visible=!J,e.environment=J?v.env:s.environment,e.environmentIntensity=J?1.18:E.space?.93:ue(.36,.66,xe),x.position.set(-52,31,-35),J&&x.position.set(-60,65,16),x.color.setHex(J?14807039:16772050),x.intensity=J?.92:E.space?3:ue(.19,.54,xe),c.intensity=J?1.15:E.space?.54:ue(.27,.46,xe),M.position.set(13,25,-12),M.color.setHex(16752206),M.intensity=te?1350*(1-xe):0,b=0;let fe=61,Te=.83,oe=0,me=1,Re=0,De=0,Ve=.08,qe=.11,he=0;E.quiet=m;let U=0,Q=0,K=0,de=0;if(y.scale.setScalar(1),y.position.set(0,te?20:0,0),y.rotation.set(0,te?xa:0,0),r.position.set(0,0,0),r.rotation.set(0,0,0),i.position.set(0,72.3,0),i.rotation.set(0,0,0),r.visible=i.visible=!0,o.openPayloadDoor(0),f.start(),ee)i.visible=!1,fe=108,Te=.38,F([-850,13,-2810],S?[-16,58,0]:[-58,56,0],S?4.5:4.12,0,38),E.warp=ve(-31,71,0),E.bloom=.47,E.exposure=1.01;else if(J)v.show(E,F);else if(q==="rollout"){const B=R-Ha;if(B<0)i.visible=!1,F([61.13-Y*2.1,2.3,-92],[-10,57,0],S?63:59);else{const V=H(B,0,8),$=H(B,13,19.7);oe=1.29*(1-H(B,8,12.96)),fe=ue(76,133.95,V)-$*(133.95-92.3-Po),Te=H(B,19.8,22)*.67;const Z=14.8*(Math.cos(oe)-1),ce=-14.8*Math.sin(oe);i.position.set(-ce,fe-Po-20,Z),i.rotation.y=oe,M.position.set(34,111,12),M.color.setHex(16768438),M.intensity=1780,c.intensity=.36,B<12.8?F([146.48+(m?0:B*.81),146,52],[-6,76+V*22,-10],S?49:41):F([-9.8,139,-15.75],[0,98,1],47,-.17,.12)}}else if(q==="decorate"){me=0;const B=[0,9,21,32,44].filter(eo=>eo<=R).length-1;B>E.step&&(E.step=B,E.mark=[0,9,21,32,44][B]);const V=E.step,$=H(R-E.mark,.05,2.46),Z=[50,66,85,85,144],ce=H(R-E.mark,1.82,6.73),Se=V===3?ue(85,144,ce):V===4?144:V<1?50:ue(Z[V-1],Z[V],$),Le=H(R,46.1,51.2),Lt=Se+.75*Math.sin(Y*.26),Ut=V===3?1-ce:0,gt=H(Se,110,143),$t=ve(-9-Ut*4,Lt+2.2-gt*3.65,-28+6*Ut+gt*4).lerp(ve(-84,7,-316),Le),Ht=ve(0,Lt,0).lerp(ve(-12,69,0),Le);F($t,Ht,ue(43-12*H(Se,112,142),31,Le)),M.position.set(17,38,-14),M.intensity=ue(54,260,Le),E.bloom=.137,E.exposure=1.04}else if(q==="countdown"){if(U=H(R,0,28),me=H(R,38,41.8),Re=H(R,32,35),f.use("mist",R,{rate:H(R,0,6)}),Re&&f.use("steam",X,{water:Re,ambient:1}),R<8){const B=m?1:H(R,0,5.4);F(ve(-84,7,-316).lerp(ve(-34,56+Y*2,-108),B),ve(-12,69,0).lerp(ve(0,68+Y*2,0),B),ue(31,36,B))}else if(R<27.5)F([-112,5,-342],[-12,67,0],29);else if(R<32)F([-259,172,316],[-2,64,0],30);else if(R<39)F([1480,6.25,-5280],[-17,70,0],2.18,0,40);else{const B=uo(),V=m?1:H(R,39,41.62);F(ve(14,4,-51).lerp(va(B.from),V),ve(0,26,0).lerp(va(B.to),V),ue(49,B.fov,V),0,B.near)}E.exposure=ue(1.04,.94,xe),E.bloom=ue(.22,.145,xe)}else if(q==="liftoff"){U=1-H(X,6,115);const B=G.b[1]*1e3,V=te?B+20:0;if(y.position.y=V,Re=1-H(R,9,19),f.use("main",X,{altitude:B,count:33,throttle:1,light:1,brightness:ue(1,1.14,H(R,5,10))}),te){f.use("steam",X,{water:Re,power:1.12,ambient:1+.26*H(R,0,.42),jet:V}),R<5.28&&f.use("sparks",R),R<1.9&&f.use("mist",ot.countdown+R,{rate:1-H(R,0,1.9)});const $=1-H(R,0,.16);if(E.exposure=.84-.26*(1-H(R,0,1.3))+.36*$,E.bloom=.065+.08*$+.085*H(R,1.76,2.28),R<1.9){const Z=uo();F(Z.from,Z.to,Z.fov,0,Z.near),b=R>at.pad?.0018:0}else if(R<5.8){const Z=Ua();F(Z.from,[-12+.18*Math.sin(Y*2),68+B*.51+.24*Math.sin(Y*2.6),0],60),b=R>at.road?.0015:0}else if(R<9.2)F([-227,191,381],[-8,63+B*.67,0],35);else{const Z=Io(),ce=H(R,11,21);F(Z.from,[-9,V+12-113*ce,0],3.75+3.03*ce,0,120),E.warp=ve(0,V,0),b=R>at.beach?94e-6:0}}else{const $=H(R,24,68),Z=H(R,55,68);if(De=ue(.97,.084,$),y.rotation.z=-.13-.9*$,R>=55&&y.rotateY(Math.PI-.35),y.position.copy(ve(0,-68-2*Z,0).applyQuaternion(y.quaternion)),R<36)F([47,0,544],[0,-4,0],24,-.02);else if(R<45){const ce=H(R,40.28,42.4),Se=H(R,40.02,42.05),Le=ve(0,ue(51,-9,ce),0).applyQuaternion(y.quaternion);F([47,31-17*ce,-74-15*Se],Le,(S?51:28)+Se*12,.07)}else R<55?F([11,-64,44],[-33,-52,0],55,.32):F([5*(1-Z),Z,530+33*Z],[0,0,0],19-2*Z,S?.83+.04*Z:0)}}else if(q==="staging"){const B=R-10,V=Ka(B*.64),$=H(R,12.7,20)*2.84;De=.084,y.rotation.z=-1.03,y.rotateY(Math.PI-.35),y.position.copy(ve(0,-70,0).applyQuaternion(y.quaternion)),i.position.y+=V,r.rotation.z=$,r.position.copy(ve(0,-36,0).applyQuaternion(r.quaternion)).add(ve(0,36,0));const Z=H(R,0,1.6);let ce=null;R>=4.56&&R<5&&(ce=W.shutdown??(W.shutdown=new Float32Array(33).fill(1)),ce.fill(1-H(R,4.69,5),3,13),ce.fill(1-H(R,4.56,4.87),13)),f.use("main",R+151,{altitude:G.b[1]*1e3,count:R<5?33:3,levels:ce,throttle:1,brightness:ue(1.14,1,Z),light:ue(1,.28,Z)}),B>=0&&f.use("sep",B*.64,{gap:V,tip:$}),R<7?F([0,1,563],[0,0,0],17,S?.87:0):R<13.6?F([4,2,98],[0,0,0],S?52:32,-.08):F([0,0,587],[14,8,0],ue(17,22,H(R,14,20)),S?.89:0)}else if(q==="catch"){i.visible=!1;const B=E.landing;if(de=.23*H(R,11,17)*(1-H(R,37,46)),R<27)De=.09+.82*H(R,13,27),y.rotation.z=1.81*(1-H(R,8,21))+.09,y.position.copy(ve(0,-36,0).applyQuaternion(y.quaternion)),R<12.8&&f.use("return",X-165),R<13?F([18,30,-415],[0,0,0],17):R<22?F([15,37,36],[0,10,0],56,.25):F([60,-344,530],[0,0,0],20);else{const V=Ga;if(fe=Ui,!B)y.position.set(ue(16,-4.4,H(R,27,ht)),G.b[1]*1e3,0),f.use("land",X-389,{height:y.position.y}),R<32.6&&F([-89,15,-788],[0,y.position.y+20,0],ue(17,10,H(R,28,32.6)),0,12);else{const $=B.result==="HARD CATCH",Z=$?1.04:B.result==="CATCH OFFSET"?.29:.056,ce=m?0:Z*Math.exp(-B.after*4)*Math.sin(B.after*19);fe-=ce,y.position.set(-B.x,V+B.h-ce,0),Te=.68*H(B.h,0,17),B.power>0&&(f.use("main",B.age+1,{count:3,altitude:y.position.y,throttle:.56+.44*B.power,brightness:1.16,light:1}),E.warp=y.position.clone()),B.result&&(f.use("vent",B.after,{rate:H(B.after,0,.61)*(1-H(B.after,2.6,5))}),$&&B.after<1&&f.use("contact",B.after),b=m?0:Z*.009*Math.exp(-B.after*5))}if(R>=32.6){const $=B?B.h:y.position.y-V,Z=1-H($,4,32),ce=119+.95*$-50*Z,Se=ve(-5,84+$*.62+22*Z,0);F(Se.clone().add(ve(-.38*ce,.36*ce,-ce)),Se,(S?56:46)-Z*(S?0:14),0,1)}}}else if(q==="orbit"){r.visible=!1,i.position.y=0,o.openPayloadDoor(H(R,.6,4)*(1-H(R,22,28)));const B=m?1:H(R,3,21),V=E.yaw+.54-.37*B,$=S?Math.max(104,49/t.aspect):ue(38,87,B),Z=ve(S?-15:ue(-3,-12,B),ue(35.6,26,B),-6);F(Z.clone().add(ve($*Math.sin(V),-4+E.tilt*32,-$*Math.cos(V))),Z,S?69:42,-.07),Ve=.15+.07*B,qe=-.14,E.bloom=.32,E.exposure=1,x.intensity=1.52,x.position.set(-86,59,-21),e.environmentIntensity=.91,c.intensity=.35}else if(q==="reentry"&&R<46){r.visible=!1,i.position.y=0;const B=E.entry,V=1-H(R,38,41),$=B.stress*V,Z=B.pitch*V*Math.PI/180,ce=B.roll*V*Math.PI/180,Se=B.stickX*V*.31,Le=B.stickY*V*.29;j(so(Le+Se),so(Le-Se),so(-Le+Se),so(-Le-Se)),K=null,Q=H(R,1,13)*(1-H(R,32,45)),b=26e-5+.0045*$,f.use("heat",R,{heat:Q*(1.67+$*.96),stress:$,metal:H(R,4,19)*(1-H(R,30,49))*(.54+.48*$)}),Q*=.33+.48*H(R,23,34),x.intensity=1.16,E.exposure=.82,E.bloom=.27,he=H(R,18,42),Ve=-.42+.76*he,qe=.27*Math.sin(Y*.079),R<15||R>=29?(y.rotation.set(Z,ce,0,"YXZ"),y.position.set(0,-26,0).applyQuaternion(y.quaternion).y+=26):(qe+=ce,Ve-=Z*.9),R<15?F(...Vt[0],S?62:34,S?.12:1.33):R<24?(F(...Vt[1],49,-.86,.06),S&&t.rotateY(.177)):R<29?F(...Vt[2],61,-.74):R<38?F(...Vt[3],S?60:33,S?.09:1.32):F(...Vt[4],40,S?.34:1.36)}else{const B=q==="end"?8+R:R-64,V=q==="end"?72:R,$=1-H(V,52,56.7),Z=no(V,Hi);if(r.visible=!1,i.position.y=0,y.rotation.set($*1.41,xa,0,"YXZ"),y.position.set(70*$,Z,0),fe=Za,Te=.85*(1-H(V,60.3,63.94)),Q=.24*(1-H(V,46,59)),K=$*.48,V>=50&&V<64&&f.use("upper",V-50,{count:G.sn,throttle:1,altitude:Z,brightness:.99}),B>=0&&B<14&&f.use("residual",B,{rate:H(B,0,1)*(1-H(B,6,14))},Z+5),V<57)F([14,Z-55,-262],[35*$,Z+12,0],S?37:26);else if(q==="reentry")F([-108,83,-202],[-8,94+Math.max(0,Z-82)*.85,0],26);else{const ce=H(Y,0,14);F([-258-47*ce,99,-228],S?[-12,74,0]:[38,75,-39],ue(25,27,ce))}}if(E.feed&&(b=Pi(E,t,o,F)??b,E.downlink&&(De=0,he=.94,Ve=1.21,qe=.32),E.feed.manual&&E.feed.index!==2&&(E.warp=null)),b&&!m){const V=q==="reentry"||q==="catch"?co(E)*.32:R;t.rotateX(b*(Math.sin(V*66)+.6*Math.sin(V*113))),t.rotateY(b*Math.sin(V*49))}t.updateMatrixWorld(),te&&((fe!==T||Te!==O||oe!==n)&&(s.setChopsticks({height:fe,open:Te,swing:oe}),T=fe,O=Te,n=oe),me!==g&&(s.setQDArm(me),g=me),s.setDeluge(Re)),i.visible&&K!==null&&j(K,K*.94,K*.76,K*.8);const ge=E.landing?E.landing.fin*H(E.landing.h,1.4,5):null;if(r.visible&&o.setGridFins(ge!=null?[ge,-ge,ge*.6]:[de*Math.sin(R),de*Math.sin(R+.7),de*Math.cos(R)]),o.setPadLight(te?1-xe:0),o.setFrost(U,U*.96),o.setHeat(Q),l.update(E,t,E.pixels,De,Ve,qe,he),E.space){const B=H(De,.17,.98);B>0&&(e.environment=s.aloft(B*.78))}else{s.traffic.visible=ee||q==="rollout",ee?s.traffic.position.x=134-Y%54*11.4:q==="rollout"&&(s.traffic.position.x=27-Y*8.7);const B=q==="countdown"?54+R+xe*175:q==="liftoff"?271+R:q==="catch"?590+co(E):q==="reentry"?850+R:q==="end"?922+R:R,V=q==="liftoff"?ot.decorate+ot.countdown+R:q==="countdown"?ot.decorate+R:q==="megabay"?3.8+R:co(E);s.update(N,V,t,B),te&&h(),J&&(e.environment=v.env)}}return W.dispose=()=>{A.material.dispose(),A.geometry.dispose()},W.aim=new le,W}class Vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Gi=new No(-1,1,1,-1,0,1);class Xi extends rt{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}}const Vi=new Xi;class Yo{constructor(e){this._mesh=new be(Vi,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gi)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Yi={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Qi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class jt extends Vo{constructor(e,t,s,o){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new He(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let f=Math.round(this.resolution.x/2),v=Math.round(this.resolution.y/2);this.renderTargetBright=new st(f,v,{type:Ze}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const x=new st(f,v,{type:Ze});x.texture.name="UnrealBloomPass.h"+c,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);const M=new st(f,v,{type:Ze});M.texture.name="UnrealBloomPass.v"+c,M.texture.generateMipmaps=!1,this.renderTargetsVertical.push(M),f=Math.round(f/2),v=Math.round(v/2)}const l=Qi;this.highPassUniforms=At.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pe({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[3,5,7,9,11];f=Math.round(this.resolution.x/2),v=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ae(1/f,1/v),f=Math.round(f/2),v=Math.round(v/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const i=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=i,this.bloomTintColors=[new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const y=Yi;this.copyUniforms=At.clone(y.uniforms),this.blendMaterial=new pe({uniforms:this.copyUniforms,vertexShader:y.vertexShader,fragmentShader:y.fragmentShader,blending:Dt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new He,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new Yo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(s,o);for(let f=0;f<this.nMips;f++)this.renderTargetsHorizontal[f].setSize(s,o),this.renderTargetsVertical[f].setSize(s,o),this.separableBlurMaterials[f].uniforms.invSize.value=new Ae(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,t,s,o,f){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const v=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),f&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this.fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=jt.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=jt.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[r];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,f&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=v}getSeperableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new pe({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new pe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}jt.BlurDirectionX=new Ae(1,0);jt.BlurDirectionY=new Ae(0,1);class Ja extends Vo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof pe?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=At.clone(e.uniforms),this.material=new pe({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Yo(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const io={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},ro={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},zo={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Ae(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class Ki extends Vo{constructor(e,t){super(),this.edgesRT=new st(e,t,{depthBuffer:!1,type:Ze}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new st(e,t,{depthBuffer:!1,type:Ze}),this.weightsRT.texture.name="SMAAPass.weights";const s=this,o=new Image;o.src=this.getAreaTexture(),o.onload=function(){s.areaTexture.needsUpdate=!0},this.areaTexture=new Ko,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=o,this.areaTexture.minFilter=vo,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;const f=new Image;f.src=this.getSearchTexture(),f.onload=function(){s.searchTexture.needsUpdate=!0},this.searchTexture=new Ko,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=f,this.searchTexture.magFilter=Zo,this.searchTexture.minFilter=Zo,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=At.clone(io.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new pe({defines:Object.assign({},io.defines),uniforms:this.uniformsEdges,vertexShader:io.vertexShader,fragmentShader:io.fragmentShader}),this.uniformsWeights=At.clone(ro.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new pe({defines:Object.assign({},ro.defines),uniforms:this.uniformsWeights,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader}),this.uniformsBlend=At.clone(zo.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new pe({uniforms:this.uniformsBlend,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this.fsQuad=new Yo(null)}render(e,t,s){this.uniformsEdges.tDiffuse.value=s.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=s.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}}function To(a,e={}){const t={ports:[[0,0,0,7,1]],wind:2.1,ambient:.72,warm:.72,rate:1,...e},s=[0,0,0],o=mt("venting",t,(v,l)=>{f(v,l,(r,i)=>{const y=r.i%t.ports.length,c=t.ports[y],x=c[3]??7,M=c[4]??1;r.mirror=-x;const A=po((r.i-y)/i+v/6+r.r*.017),h=A*A*6,w=v-h,m=(.86+.14*Math.sin(w*2+y))*(1-Math.exp(-2.8*h)),S=Math.sin(w*3),b=t.sample?(t.sample(w,y,s),s):c;r.x=b[0]+M*(x*.68*m+t.wind*h+(r.s-.5)*h*.68),r.y=b[1]+M*(S*h*.24-h*(.58+h*.44)+(r.k-.5)*h*.75),r.z=b[2]+M*(r.q-.5)*(.13+h*1.37),r.size=M*(.56+h*(1.28+1.32*r.q)),r.aspect=.65+.34*r.r,r.angle=-.17*Math.sign(x)+A*(r.s-.5),r.alpha=ne(0,.018,h)*(1-ne(.23,1,A))*(.55+.37*m)*t.rate,r.lamp=t.warm*(.45+r.r*.62)*(1-.48*A)},t.ambient)}),f=xo(a,o,t.ports.length*73);return o}function _a(a,e={}){const t={ground:!0,radius:1,wind:2.2,power:1,ambient:.55,duration:10,water:1,...e},s=mt("groundcloud",t,(f,v)=>{const l=t.power*ne(0,.37,f)*(1-ne(6.4,12,f)),r=t.radius;o(f,v,(i,y)=>{const{i:c,r:x,s:M,q:A,k:h}=i,w=c*2.39996,m=Math.sin(w),S=Math.cos(w);if(i.mirror=-m,c%7===0&&f<2){const d=po(f*.72+M);i.size=(3+d*12)*t.radius,i.x=m*(3+d*14)*t.radius,i.z=S*(3+d*14)*t.radius,i.y=(1.1+2.4*Math.sin(d*Math.PI))*r,i.aspect=.55,i.angle=i.dust=0,i.alpha=ne(-4,-2,f)*(1-ne(.3,2,f))*Math.sin(d*Math.PI)*t.water,i.fire=l;return}if(c%7===0||c%11===2){const d=po(.48*f+M),u=(8+d*(56+40*A))*r;i.size=(27+d*80)*r,i.x=m*u+t.wind*d,i.z=S*u*.74;const L=ne(.1,.78,Math.abs(m));i.y=i.size*(.074+.07*A+.09*L),i.aspect=.44+.22*h+.18*L,i.angle=(h-.5)*.36-m*d*.16,i.alpha=(t.opacity??1)*ne(c%7===0?2:.14,c%7===0?2.7:.94,f)*(1-ne(t.duration-2,t.duration+2,f))*Math.sin(d*Math.PI),i.fire=l,i.dust=.09;return}const b=c%4===1,T=(c/y)**2*t.duration+(b?.46:0)+.28*h,O=f-T;if(O<=0)return;const n=ne(.14,.84,Math.abs(m)),z=(4+(.72+.49*A)*(.67+.33*n)*(b?1.22:1)*(99*Math.log1p(.74*O)+O*3.8))*r,k=O*.88+h*ho,p=(9+38*Math.sqrt(O)+O*1.6)*(.73+.53*x)*r;i.size=p,i.x=m*z+t.wind*O,i.z=S*z*(.52+.18*n);const P=.31+.69*n;i.x+=m*p*.085*Math.sin(k),i.y=p*(b?.055:(.121+.196*M+.075*Math.sin(k))*P),i.angle=(M-.5)*.28+Math.cos(k)*(b?.04:.27)*m,i.aspect=b?.31:(.83+.39*A)*P,i.size*=.93+.09*Math.cos(k*.55),a.quality==="low"&&(i.size*=1.29,i.aspect/=1.29),i.alpha=(t.opacity??1)*ne(0,.57,O)*(1-ne(14+M*7,39+h*10,O))*(b?.66:.92)*(.76+.47*h)*(.61+.39*n),i.fire=l*(b?.44:1)*(.65+.62*h),i.dust=b?.85:.08*x},t.ambient)}),o=xo(a,s,224);return s}function $a(a,e={}){const t={strength:1,length:46,radius:9,...e},s=new le,o=s.clone();let f=!0;const v=mt("heathaze",t,(c,x)=>{var h,w,m;if(l.lens.value=t.lens||0,t.lens){l.strength.value=0,r.enabled=!0;return}if(r.enabled=f&&t.strength>0&&a.quality!=="low"&&!((h=a.settings)!=null&&h.call(a).reducedMotion),!r.enabled||!x)return;x.updateWorldMatrix(!0,!1),v.object3d.updateWorldMatrix(!0,!1),t.center?s.copy(t.center):s.setFromMatrixPosition(v.object3d.matrixWorld),t.end?o.copy(t.end):o.set(0,-t.length,0).applyMatrix4(v.object3d.matrixWorld);const M=-s.applyMatrix4(x.matrixWorldInverse).z;if(M<x.near){r.enabled=!1;return}s.applyMatrix4(x.projectionMatrix),o.project(x),l.segment.value.set(s.x,s.y,o.x,o.y).multiplyScalar(.5).addScalar(.5),l.radius.value=t.radius*x.projectionMatrix.elements[5]*.5/M;const A=((w=a.renderer)==null?void 0:w.domElement.clientHeight)||((m=a.size)==null?void 0:m.height)||390;l.strength.value=t.strength*(a.quality==="mid"?.8:1.4)/A,l.opaque.value=t.depth||null,l.depthGate.value.set(x.near,x.far,t.depth?M-t.radius:0),l.time.value=c}),l=qt({field:Jt(v),tDiffuse:null,time:0,segment:new Fo,radius:0,strength:0,lens:0,opaque:null,depthGate:new le}),r=new Ja(new pe({depthTest:!1,depthWrite:!1,uniforms:l,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      ${_t}
      varying vec2 vUv;
      uniform vec4 segment;
      uniform float radius, strength, time,lens;
      uniform sampler2D tDiffuse, opaque;
      uniform vec3 depthGate;
      void main(){
        vec2 size=vec2(textureSize(tDiffuse,0));
        vec2 aspect=vec2(size.x/size.y,1.);
        if(lens>.5){
          vec2 p=vUv-.5;
          float r=dot(p,p);
          bool frost=lens>1.5;
          vec2 uv=vUv+p*(r-.5)*(frost?.61:.10);
          vec3 c=texture2D(tDiffuse,uv).rgb;
          vec2 g=p*aspect*219.;
          vec3 dirt=rnd(g);
          float edge=smoothstep(.1,.44,r+.07*dirt.r);
          float fog=smoothstep(.45,.91,fbm(g*.18)+.16*dirt.r);
          float fleck=smoothstep(.79,.94,dirt.g);
          float film=frost?edge*(fog*.29+fleck*.18):(.07+edge)*(.22*fog+.51*fleck);
          c=mix(c,frost?vec3(.68,.81,.93):vec3(.17,.11,.074),film);
          gl_FragColor=vec4(c*(1.-r*.68),1.);
          return;
        }
        vec2 ab=(segment.zw-segment.xy)*aspect, ap=(vUv-segment.xy)*aspect;
        float h=clamp(dot(ap,ab)/max(dot(ab,ab),.00001),0.,1.);
        float d=length(ap-ab*h);
        float mask=(1.-smoothstep(.0,radius*(1.+1.3*h),d));
        vec2 q=vUv*aspect*vec2(42.,67.)-vec2(1.4,time*7.);
        vec2 offset=(rnd(q).rg-.5)+.41*(rnd(q*2.64).gb-.5);
        if(depthGate.z>0.){
          float z=texture2D(opaque,vUv).r;
          float dist=depthGate.x*depthGate.y/(depthGate.y-z*(depthGate.y-depthGate.x));
          mask*=smoothstep(depthGate.z,depthGate.z+1.,dist);
        }
        gl_FragColor=texture2D(tDiffuse,vUv+offset*mask*strength/aspect);
      }`})),i=v.start,y=v.stop;return v.start=()=>(f=!0,i()),v.stop=()=>(f=r.enabled=!1,y()),v.pass=r,v.onDispose(()=>r.dispose()),v}function ba(a,e={}){const t={phase:"return",landingAt:224,cutoff:26,engineCount:13,...e},s=new Float32Array(33).fill(1);let o=!0;const f=mt("boostback",t,(y,c,x)=>{const M=t.phase==="landing"||y>=t.landingAt,A=t.phase==="landing"?y:M?y-t.landingAt:y,h=M?t.cutoff:56,w=A-h,m=(t.throttle??1)*(1-ne(-.14,.13,w)),S=A<(M?8:46)?t.engineCount:3,b=!M&&A>=0,T=ne(0,.84,A);b&&s.fill(T*(1-ne(45.24,46,A)),3),v.set("count",t.count??S).set("throttle",m).set("levels",b?s:null).set("light",b?.28+.72*T:1).set("altitude",t.altitude??(M?120:72e3+4e3*T)).set("brightness",M?1.18:1-.32*T),v.update(x,b?171+A:A,c);const O=t.height??16+.72*Math.max(0,-w)**2,n=A-h+8;l.object3d.visible=M&&n>=-1&&w<30,l.object3d.visible&&(l.object3d.position.y=-O,l.set("power",m*.26),l.update(x,n,c)),r.set("strength",M?ne(-9,-4,w)*(1-ne(0,3.3,w)):.1*m),r.update(x,A,c);const g=w>-.12&&w<3.1+4;!g&&!o||(o=g,i(A,c,z=>{const k=po(z.s+A/4),p=k*4;z.x=(z.q-.5)*4+p*1.5,z.y=-.46-3.8*(1-Math.exp(-p))+.55*p*p,z.z=(z.r-.5)*5,z.size=1.45+p*4,z.alpha=ne(-.12,.18,w-p)*(1-ne(.5,3.1,w-p))*(1-k)*.42,z.lamp=M?.4:.08},.74))}),v=f.add(mo()),l=f.add(_a(a,{duration:7,opacity:.48,radius:.15,water:0,ambient:.46})),r=f.add($a(a,{length:33,radius:6})),i=xo(a,f,53);return f.pass=r.pass,f}function Oo(a,e={}){const t={mode:"launch",intensity:1,...e},s=Math.ceil((t.mode==="contact"?230:t.mode==="reentry"?198:550)*a.profile.particles),o=qt({clock:0,intensity:1,stress:0}),f=mt("debris",t,l=>{o.clock.value=l,o.stress.value=t.stress??0,o.intensity.value=t.intensity,v.visible=t.intensity>0&&l>=0&&(t.mode==="reentry"||l<7)}),v=Rt(f.object3d,new Fe(1,1),s,{seed:4},{uniforms:o,defines:{[t.mode.toUpperCase()]:1},vertexShader:`
      attribute vec4 seed;
      uniform float clock,intensity,stress;
      varying vec2 v;
      varying vec3 rgb;
      void main(){
        v=uv*2.-1.;
        float a=seed.x*6.283185, r=seed.y, s=seed.z, q=seed.w;
        vec3 radial=vec3(cos(a),0.,sin(a));
        float age=clock-2.8*q*q;
        vec3 start=radial*(3.+r*2.);
        vec3 velocity=radial*(9.+32.*s)+vec3(0.,3.+r*r*16.,0.);
        float width=.012+.046*s;
        float life=.48+r*2.;
        float shutter=.011;
        rgb=mix(vec3(.13,.087,.042),vec3(5.,1.3,.19),step(.79,s));
        #ifdef CONTACT
          age=clock-.16*q;
          life=.49+.46*s;
          start=vec3(sign(r-.5)*5.1,65.19,.13);
          velocity=vec3(sign(r-.5)*(1.5+6.*s),7.*s-1.,cos(a)*10.);
          rgb=vec3(6.,2.7,.5);
          width=.052+.059*q;
          shutter=.041;
        #endif
        #ifdef WATER
          velocity=radial*(4.+s*16.)+vec3(0.,6.+r*15.,0.);
          width*=2.;
          rgb=vec3(.32,.42,.48);
          age=clock-q*.74;
          life=3.;
        #endif
        #ifdef REENTRY
          age=mod(clock+q*1.8,1.8);
          if(q>.12+.88*stress)age=-1.;
          float tile=sign(r-.5);
          start=vec3(tile*4.42,4.+s*36.,1.15);
          if(s>.68)start=vec3(tile*5.3,42.+q*3.,.2);
          velocity=vec3(tile*(4.+s*12.),-46.-s*56.,1.8-r*11.);
          width=.044+.071*r;
          life=.12+.31*s;
          shutter=.024;
          rgb=vec3(6.,1.4,.38);
        #endif
        if(age<0. || age>life) {gl_Position=vec4(-2.,-2.,-2.,1.);return;}
        vec3 p=start+age*(velocity-vec3(0.,4.905*age,0.));
        vec4 head=modelViewMatrix*vec4(p,1.);
        vec2 delta=(modelViewMatrix*vec4(velocity-vec3(0.,9.81*age,0.),0.)).xy*shutter;
        vec2 n=normalize(delta+vec2(.0001));
        head.xy+=vec2(n.y,-n.x)*width*v.x+v.y*(delta+n*width);
        rgb*=intensity*(1.-smoothstep(.16,1.,age/life));
        gl_Position=projectionMatrix*head;
      }`,fragmentShader:`
      varying vec2 v;
      varying vec3 rgb;
      void main(){
        gl_FragColor=vec4(rgb*max(0.,1.-dot(v,v)),1.);
        ${Bt}
      }`},4);for(let l=0;l<s;l++)v.geometry.attributes.seed.setXYZW(l,Ee(l),Ee(l+981),Ee(l+2027),Ee(l+12));return f}const es=`
  ${_t}
  uniform float clock, heat, metal, stress;
  vec3 plasma(float h, float distanceFromEdge) {
    vec3 near=mix(vec3(3.35,1.51,.61),vec3(1.86,.31,.15),smoothstep(.02,.41,distanceFromEdge));
    vec3 tint=mix(near,vec3(.67,.085,.37),smoothstep(.29,1.,distanceFromEdge));
    return mix(tint,vec3(2.76,1.64,1.24),stress*.74)*h;
  }
`,Zi=`
  attribute float layer;
  varying vec3 axisView;
  varying vec3 local, N, V;
  varying float offset;
  uniform float clock,heat,metal;
  void main(){
    if(layer<.1 && metal<=0.){
      gl_Position=vec4(0.,0.,-2.,1.);
      return;
    }
    local=position;
    offset=layer;
    float wave=.083*sin(local.y*1.17+clock*18.)+.15*sin(local.x*2.+local.y*.63+clock*11.);
    vec3 outward=local.y>51.99?vec3(0.,1.,0.):normal;
    vec3 p=position+outward*(.055+layer*(.41+.52*heat+wave));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    V=-mv.xyz;
    N=normalMatrix*outward;
    axisView=normalize(normalMatrix[1]);
    gl_Position=projectionMatrix*mv;
  }`,Ji=`
  varying vec3 axisView;
  ${es}
  varying vec3 local, N, V;
  varying float offset;
  void main(){
    float a=atan(local.x,local.z);
    vec3 view=normalize(V);
    float mu=abs(dot(normalize(N),view));
    // A camera looking along the hull sees grazing angles even on the
    // centreline. Evaluate the rim in the transverse plane on the barrel.
    float axial=dot(view,axisView);
    mu/=mix(sqrt(max(.012,1.-axial*axial)),1.,smoothstep(34.,45.,local.y));
    float flow=fbm(vec2(a*12.,local.y*.42+clock*13.));
    float incidence=smoothstep(.2,3.9,local.z+.74*max(local.y-45.,0.));
    // A tangent ray traverses a varying thickness of gas. Let density
    // fall to zero at the outer boundary instead of outlining the mesh.
    float path=mu+.18*(flow-.5);
    float edge;
    vec3 gas;
    if(offset<.1){
      edge=1.-smoothstep(.05,.57,path);
      gas=mix(vec3(2.13,.61,.17),vec3(3.26,2.23,1.81),stress)*metal;
    }else{
      edge=smoothstep(.02,.46,path)*(1.-smoothstep(.32,.84,path));
      gas=plasma(heat,.09+.31*offset-.12*path)*(.53+flow*.48);
      gas*=mix(.57,.18,smoothstep(.52,.93,offset));
      gas*=.58+.68*fbm(vec2(a*6.,local.y*.22+clock*6.));
    }
    float glow=incidence*edge*(.11+1.61*flow*flow)*smoothstep(0.,3.,local.y);
    #ifdef TONE_MAPPING
      glow*=.48;
    #endif
    gl_FragColor=vec4(glow*gas,1.);
    ${Bt}
  }`,_i=`
  attribute vec4 from, to;
  attribute vec3 velocity;
  varying vec2 st;
  varying vec3 info;
  varying vec3 point, eyeRay;
  uniform float clock;
  void main(){
    st=uv;
    float f=uv.y;
    vec3 p=mix(from.xyz,to.xyz,uv.x);
    float k=to.w;
    float len=length(velocity)*f;
    p+=velocity*f;
    p.x+=sin(k+f*7.)*f*3.9;
    p.z+=f*(1.8*sin(k+uv.x*4.+f*14.-clock*3.)+.85*sin(f*31.-clock*6.));
    point=p;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    eyeRay=mv.xyz*mat3(modelViewMatrix);
    info=vec3(from.w,k,len);
    gl_Position=projectionMatrix*mv;
  }`,$i=`
  ${es}
  varying vec2 st;
  varying vec3 info;
  varying vec3 point, eyeRay;
  void main(){
    float flap=step(1.1,info.x);
    float len=info.z;
    vec2 q=vec2(st.x*(22.-flap*15.)+info.y,len*.116-clock*7.6);
    float warp=fbm(q*.51)-.5;
    float f=fbm(q+vec2(1.8*warp,0.));
    float filament=rnd(vec2(q.x*2.7+warp,q.y*.8)).g;
    float edge=smoothstep(0.,.24,st.x)*(1.-smoothstep(.76,1.,st.x));
    float d=st.y;
    float fall=(1.-smoothstep(.02,.81,d+(f-.5)*.32));
    float streak=(.045+f*f*1.16+filament*.16)*(.72+.55*rnd(q*vec2(4.,2.1)).b);
    // Project in model space. The normalisation of the eye ray cancels
    // between numerator and denominator. Scale the grazing limit as well.
    float den=max(.001*dot(eyeRay,eyeRay),dot(eyeRay.xz,eyeRay.xz));
    vec3 foot=point-eyeRay*(dot(point.xz,eyeRay.xz)/max(1.e-10,den));
    float taper=max(foot.y-35.,0.);
    float radius=max(.1,4.5-.014*taper*taper);
    float body=smoothstep(-1.,.5,foot.y)*(1.-smoothstep(51.,52.,foot.y));
    float clear=mix(1.,smoothstep(radius-.32,radius+.32,length(foot.xz)),body);
    // After the derivative-dependent texture reads, skip the plasma and
    // tone mapping where the sheet is fully masked. Additive black is inert.
    if(clear*fall<=0.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
    float skin=exp(-len*1.45)*flap;
    float veil=exp(-d*2.6)*max(.01,.32+warp*(.34+.43*stress));
    vec3 color=plasma(heat,min(1.,.27+d*1.7+warp*.3))*veil*streak;
    #ifdef TONE_MAPPING
      color*=.42;
    #endif
    color+=vec3(2.9,.88,.3)*metal*skin;
    gl_FragColor=vec4(color*info.x*edge*fall*clear,1.);
    ${Bt}
  }`;function er(a,e={}){const t={duration:15,intensity:1,...e},s=mt("reentry",t,(b,T,O)=>{const n=(t.heat??ne(0,4,b)*(1-ne(.59*t.duration,t.duration,b)))*t.intensity,g=(t.metal??t.heat??ne(.76,5,b)*(1-ne(.76*t.duration,t.duration+2,b)))*t.intensity;if(o.heat.value=n,o.metal.value=g,o.clock.value=b,o.stress.value=t.stress??0,S.set("intensity",g*n*(.16+.83*o.stress.value)).set("stress",o.stress.value).update(O,b,T),c.visible=A.visible=n>0||g>0,c.geometry.instanceCount=n>0?3:1,t.parts&&A.visible){let z=!1;for(const{i:k,flap:p,a:P,b:d,rotation:u,pivot:L}of w){const D=p.position;u.equals(p.quaternion)&&L.equals(D)||(u.copy(p.quaternion),L.copy(D),z=!0,m.fromArray(P).sub(D).applyQuaternion(p.quaternion).add(D),h.from.setXYZ(k,m.x,m.y,m.z),m.fromArray(d).sub(D).applyQuaternion(p.quaternion).add(D),h.to.setXYZ(k,m.x,m.y,m.z))}z&&(h.from.needsUpdate=h.to.needsUpdate=!0)}for(const z of x)z.intensity=(g*3+n*4)*(1+.08*Math.sin(46*b))}),o=qt({clock:0,heat:0,metal:0,stress:0,field:Jt(s)}),f=[[4.5,0],[4.5,2],[4.5,16],[4.5,34],[4.42,37],[4.15,40],[3.72,43],[3,46],[2.02,49],[.72,51.52],[.26,51.94],[0,52]],v=new Ro(f.map(b=>new Ae(...b)),64),l=v.attributes.position,r=v.index.array,i=[],y=b=>l.getZ(b)+.74*Math.max(l.getY(b)-45,0)>.19;for(let b=0;b<r.length;b+=3)(y(r[b])||y(r[b+1])||y(r[b+2]))&&i.push(r[b],r[b+1],r[b+2]);v.setIndex(i);const c=Rt(s.object3d,v,3,{layer:1},{uniforms:o,vertexShader:Zi,fragmentShader:Ji},2);c.geometry.attributes.layer.set([0,.42,.94]);const x=[],M=[[[0,-3,5.5],[0,39,5.55],[-1,-134,-17],.82],[[0,31,5.03],[0,49,2.81],[.1,-84,-32],.73],[[0,46,3.58],[0,52.6,-.3],[0,-68,-42],.94],[[-1,41,4.2],[-1,52.2,-.42],[1,-78,-22],.66],[[-3.6,4,2.8],[-3.6,41,2.6],[-6,-117,-29],.31],[[3.6,4,2.8],[3.6,41,2.6],[6,-117,-29],.31],[[0,-1,4.73],[0,-1,-4.7],[0,-124,-60],.91],[[-2,0,4.5],[-2,0,-3.94],[0,-91,-25],.56]];for(const b of[-1,1]){M.push([[4*b,15.45,.48],[8.58*b,8.54,.47],[b*6,-49,-26],1.53],[[8.48*b,9.56,.42],[8.48*b,-.64,.45],[b*8,-66,-19],1.66],[[2*b,49,.31],[7.71*b,43.36,.42],[b*4,-41,-17],1.81],[[7.58*b,43.79,.46],[7.58*b,40.91,.46],[b*5,-47,-30],1.42]);const T=new Wt(16739133,0,17);T.position.set(b*6,44,3),s.object3d.add(T),x.push(T)}const A=Rt(s.object3d,new Fe(1,1,6,32),M.length,{from:4,to:4,velocity:3},{uniforms:o,vertexShader:_i,fragmentShader:$i,forceSinglePass:!0,side:Tt},3),h=A.geometry.attributes,w=[],m=new le;M.forEach(([b,T,O,n],g)=>{if(t.parts&&g>=8){const z=t.parts["ship/flap_"+(g%4<2?"aft":"fwd")+"_"+(g<12?"L":"R")];w.push({i:g,flap:z,a:b,b:T,rotation:new Kt,pivot:new le})}h.from.setXYZW(g,...b,n),h.to.setXYZW(g,...T,13.5*g),h.velocity.setXYZ(g,...O)});const S=s.add(Oo(a,{mode:"reentry"}));return s}function tr(a,e,t){const s=[],o=[],f=new Ie,v=t?new qo(0,0):null;a.traverse(y=>{y.isPointLight&&s.push(y)}),e.group.traverse(y=>{if(!y.isDirectionalLight&&!y.isHemisphereLight&&!y.isSpotLight)return;const c=new y.constructor;c.intensity=0,c.castShadow=y.castShadow,c.shadow&&(c.shadow.autoUpdate=!1,c.shadow.needsUpdate=!1),f.add(c)});const l=Array.from({length:3},()=>new Wt(0,0,1));a.add(...l,f),v&&a.add(v),i();function r(y,c=!e.sun.visible){v&&(v.visible=!y&&c);let x=0;for(const M of s){if(!M.visible)continue;let A=M.parent;for(;A&&A.visible&&A!==a;)A=A.parent;A===a&&(M.intensity!==0?x++:(M.visible=!1,o.push(M)))}for(let M=0;M<l.length;M++)l[M].visible=M<l.length-x;f.visible=y}function i(){v&&(v.visible=!1);for(const y of o)y.visible=!0;o.length=0,l[0].visible=!0,l[1].visible=l[2].visible=f.visible=!1}return{begin:r,end:i,dispose(){i(),a.remove(...l,f),v==null||v.removeFromParent(),v==null||v.dispose()}}}function or(a,e,t,s,o,f,v){const l=[],r=new Set;let i=!1;function y(A,h=!1){if(!A||!(A.isMesh||A.isPoints)||!A.layers.isEnabled(0)&&!A.layers.isEnabled(3))return;const w=A.material;if(!(w!=null&&w.isMeshStandardMaterial)&&!(h&&(w!=null&&w.isShaderMaterial||w!=null&&w.isMeshBasicMaterial)))return;const m=[w.type,w.vertexShader,w.customProgramCacheKey(),JSON.stringify(w.defines),!!A.isInstancedMesh,!!A.instanceColor,w.vertexColors,!!w.map,!!w.normalMap,w.side].join("/");r.has(m)||(r.add(m),l.push(A))}function c(){var A;l.length=0,r.clear(),y(f.parts["ship/nose"]),f.ship.traverse(h=>{h.userData.kind!=="barrel"&&h.userData.kind!=="engine"&&y(h)}),s.traffic.traverse(h=>y(h,!0));for(const h of e.children)(A=h.material)!=null&&A.isMeshBasicMaterial&&y(h,!0);for(const h of["Cybercab • staff lot","Deluge spray","Boca Chica tidal flats"]){const w=s.group.getObjectByName(h);w&&y(w,!0)}f.booster.traverse(h=>{h.userData.kind!=="barrel"&&h.userData.kind!=="engine"&&y(h)}),s.group.traverse(h=>{var w;(h.isInstancedMesh||(w=h.material)!=null&&w.vertexColors)&&y(h)})}function x(A,h=[],w=new Ie){if(A)c();else{for(const b of Object.values(f.parts))y(b);s.megaBay.traverse(y)}w.children.push(...l,...h),w.children=[...new Set(w.children)],l.length=0,r.clear();const m=e.environment,S=s.sun.visible;s.sun.visible=A,e.environment=A?s.environment:o.env;try{return a.compileAsync(w,t,e)}finally{s.sun.visible=S,e.environment=m}}function M(A){if(A.preload&&a.compile(A.preload,t,e),v&&!i&&["megabay","rollout","decorate"].includes(A.act)){i=!0;const h=new be(new rt,v);a.compile(h,t),h.geometry.dispose()}}return{submit:M,prepare:x}}function ar(a,e){const t=a.getDrawingBufferSize(new Ae),s=t.clone().multiplyScalar(Math.min(1,Math.sqrt(e/(t.x*t.y)))).round().max(new Ae(1,1)),o=()=>new st(s.x,s.y,{type:Ze,depthTexture:new vs(s.x,s.y)}),f=o(),v=o(),l=new jt(s.clone().multiplyScalar(.5),.16,.46,1.32);l.highPassUniforms.smoothWidth.value=.44;const r=new Ki(s.x,s.y);r.renderToScreen=r.clear=!0,r.materialBlend.depthTest=r.materialBlend.depthWrite=!1;const i=new Ja(new pe({depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{tDiffuse:{value:null}},vertexShader:`
      varying vec2 filmUV;
      void main(){ filmUV=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      #include <tonemapping_pars_fragment>
      uniform sampler2D tDiffuse;
      varying vec2 filmUV;
      void main(){
        vec2 q=filmUV-.5;
        vec3 c=ACESFilmicToneMapping(max(vec3(0.),texture2D(tDiffuse,filmUV).rgb));
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
        c*=1.-.27*smoothstep(.11,.54,dot(q,q));
        c+=grain*.063*c*(1.-c);
        // Three's SMAA expects display-referred colours and linearises
        // the two opposite samples itself at the final blend.
        gl_FragColor=sRGBTransferOETF(vec4(clamp(c,0.,1.),1.));
      }`}));return{a:f,b:v,draw(y){l.strength=y*.52,l.render(a,v,f),i.render(a,v,f),r.render(a,null,v)},resize(y){a.getDrawingBufferSize(t);const c=Math.min(1,Math.sqrt(y/(t.x*t.y))),x=Math.max(1,Math.round(t.x*c)),M=Math.max(1,Math.round(t.y*c));if(!(x===s.x&&M===s.y)){s.set(x,M);for(const A of[f,v,r])A.setSize(x,M);l.setSize(Math.ceil(.5*x),Math.ceil(.5*M))}},dispose(){l.materialHighPassFilter.dispose();for(const y of[f,v,l,i,r])y.dispose()}}}function sr(a,e,t,s,o,f,v){const l=a.renderer,r={autoClear:l.autoClear,toneMapping:l.toneMapping,toneMappingExposure:l.toneMappingExposure},i=l.shadowMap.enabled,y=l.info.autoReset,c={calls:0,triangles:0},x=a.profile.post&&l.extensions.has("EXT_color_buffer_float"),M=$a(a,{radius:16,length:115}),A=tr(e,s,a.quality==="low"&&!a.profile.shadows),h=or(l,e,t,s,f,v,x?M.pass.material:null),w=a.quality==="high"?2073600:12e5,m=a.quality==="high"?104e4:76e4,S=x?ar(l,m):null;let b=m,T=0,O=0,n=0;function g(d,u){var L;if(S){if(u>0&&(T++,u>.022&&O++,T===72)){const D=S.a.width*S.a.height,C=b;if(O>=24){n=0;const j=Math.min(66e4,d.width*d.height*.74);b=Math.min(C,Math.max(j,Math.round(D*.76)))}else O<3&&b<w?++n>=10&&(b=Math.min(w,Math.round(b*1.16)),n=0):n=0;b!==C&&S.resize(b),T=O=0}d.pixels=S.a.height,(((L=c.resolution)==null?void 0:L[0])!==S.a.width||c.resolution[1]!==S.a.height)&&(c.resolution=[S.a.width,S.a.height])}}l.autoClear=!0,l.shadowMap.enabled=a.profile.shadows,l.toneMapping=x?ms:gs,t.layers.enable(1);function z(d,u,L){const D=l.getRenderTarget(),C=t.layers.mask;try{if(d.act==="title")return;if(l.toneMappingExposure=d.exposure,!x){u.update(L,t),A.begin(d.space),h.submit(d),u.warm(l,t,e,d),o.warm(l,t,e,d),l.render(e,t);return}const{a:j,b:F}=S,W=d.warp&&!a.settings().reducedMotion,E=W||d.lens,N=E?F:j,q=E?j:F;if(u.depth(q.depthTexture),u.update(L,t),l.setRenderTarget(N),A.begin(d.space),t.layers.set(1),u.warm(l,t,e,d),t.layers.set(0),h.submit(d),o.warm(l,t,e,d),l.render(e,t),l.autoClear=!1,u.live&&(l.setRenderTarget(q),l.copyTextureToTexture(N.depthTexture,q.depthTexture),l.setRenderTarget(N),t.layers.set(1),l.render(e,t),t.layers.mask=C),E){const R=d.act==="preview";M.set("lens",d.lens).set("center",d.warp).set("radius",R?89:21).set("strength",W?R?.66:1:0).update(L,co(d),t),M.pass.render(l,j,F)}S.draw(d.bloom)}finally{A.end(),l.autoClear=!0,l.setRenderTarget(D),t.layers.mask=C,c.calls=l.info.render.calls,c.triangles=l.info.render.triangles,l.info.autoReset=y}}function k(d=!1,u){const L=l.getRenderTarget();try{return S&&l.setRenderTarget(S.a),A.begin(!1,!d),h.prepare(d,u)}finally{A.end(),l.setRenderTarget(L)}}async function p(d,u,L){var W,E,N,q;if(u(),(W=a.startMark)==null||W.call(a,d+":pose"),a.quality==="low"){const R=new Ie,G=new La().setFromProjectionMatrix(new Je().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));e.updateMatrixWorld(),e.traverseVisible(ee=>{!ee.layers.isEnabled(0)||!(ee.isMesh||ee.isPoints||ee.isLine)||(!ee.frustumCulled||G.intersectsObject(ee))&&R.children.push(ee)});const Y=t.layers.mask;let X;try{t.layers.set(0),A.begin(!1),X=d==="rollout"?l.compileAsync(R,t,e):h.prepare(d==="preview",L,R)}finally{A.end(),t.layers.mask=Y}if(await X,(E=a.startMark)==null||E.call(a,d+":linked"),((N=a.isCurrent)==null?void 0:N.call(a))===!1)return}const D=l.getRenderTarget(),C=t.layers.mask,j=l.getScissor(new Fo),F=l.getScissorTest();try{t.layers.set(0),A.begin(!1),S?l.setRenderTarget(S.a):(l.setScissorTest(!0),l.setScissor(0,0,1,1)),l.render(e,t),(q=a.startMark)==null||q.call(a,d+":draw")}finally{S||(l.setScissor(j),l.setScissorTest(F)),A.end(),l.setRenderTarget(D),t.layers.mask=C}}async function P(){var L;const d=l.getContext(),u=d.fenceSync(d.SYNC_GPU_COMMANDS_COMPLETE,0);if(u)try{d.flush();for(let D=0;D<8&&(await new Promise(C=>requestAnimationFrame(C)),!(((L=a.isCurrent)==null?void 0:L.call(a))===!1||d.isContextLost()||d.clientWaitSync(u,0,0)!==d.TIMEOUT_EXPIRED));D++);}finally{d.deleteSync(u)}}return{render:z,stats:c,pace:g,prepare:k,primeView:p,finishWarmup:P,begin(){l.info.autoReset=!1,l.info.reset()},resize(){T=O=n=0,b=m,S==null||S.resize(b)},dispose(){S==null||S.dispose(),M.dispose(),A.dispose(),Object.assign(l,r),l.shadowMap.enabled=i,l.info.autoReset=y}}}function ir(a,e,t){const s={};function o(c,x,M,A){const h=x(a,A);return M.add(h.object3d),h.object3d.traverse(w=>{(w.isMesh||w.isPoints)&&w.layers.set(1)}),s[c]=h.stop(),h.object3d}o("main",mo,t.booster),o("upper",mo,t.ship,{ship:!0}),o("mist",To,e,{ports:[[4.3,63,-1,8,1.3],[4.3,118,-1,11,1.1],[-4,96,2,-8,1.25],[3,21,-3,4,1.8]],warm:.22}),o("residual",To,e,{ports:[[3,0,-2,6,1.2],[-3,1,1,-5,1.4]],warm:.18}),o("steam",_a,e,{ambient:.31}),o("sparks",Oo,e),o("contact",Oo,t.booster,{mode:"contact"}),o("vent",To,t.booster,{ports:[[4.9,65,0,3,1.7],[-4.9,65,0,-3,1.7]],ambient:1.2,warm:.04}),o("sep",Bi,t.group).position.y=70.3,o("return",ba,t.booster),o("land",ba,t.booster,{phase:"landing"}),o("heat",er,t.ship,{parts:t.parts});const f=new Map,v=["mist","steam","sparks","main","sep","upper","return","land","vent","contact"],l=["heat","residual"];let r=1,i="";function y(c,x,M,A){const h=A.act==="orbit",w=h?l:v;if(!w.length||!h&&!["rollout","decorate","countdown","liftoff","staging"].includes(A.act)||(i!==A.act&&(i=A.act,r=1),A.t<r))return;r=A.t+(h?1.3:A.act==="rollout"||A.act==="decorate"?2.4:A.t<25?1:.16);const m=s[w.shift()].object3d,S=new Ie;m.traverse(b=>{(b.isMesh||b.isPoints)&&S.children.push(b)}),c.compile(S,x,M)}return{warm:y,get live(){return f.size>0},start(){for(const c of f.keys())c.stop();f.clear()},use(c,x,M={},A){const h=s[c];c==="main"&&h.set("levels",null),h.object3d.visible=!0,A!=null&&(h.object3d.position.y=A);for(const w in M)h.set(w,M[w]);f.set(h,x)},update(c,x){for(const[M,A]of f)M.update(c,A,x)},depth(c){for(const x of f.keys())x.setDepthTexture(c)},dispose(){Object.values(s).forEach(c=>c.dispose())}}}function rr(a,e){const t={field:{value:e},phase:{value:0},height:{value:0},day:{value:0},aspect:{value:1},roll:{value:0},air:{value:0}},s=new be(new Fe(2,2),new pe({uniforms:t,depthTest:!0,depthWrite:!1,vertexShader:`varying vec2 screen;
      uniform float aspect,roll;
      void main(){
        float c=cos(roll),s=sin(roll);
        screen=mat2(c,-s,s,c)*(position.xy*vec2(aspect,1.)*.5);
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:`
      uniform sampler2D field;
      varying vec2 screen;
      uniform float phase, height, day, air;
      float n(vec2 p){return texture2D(field,p).b;}
      float cloud(vec2 p){
        vec2 w=texture2D(field,p*.31).rg;
        p+=.058*w;
        return .53*n(p)+.29*n(2.61*p)+.13*n(7.45*p)+.05*n(p*21.);
      }
      float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.123,.103,.091));q+=dot(q,q.yzx+31.4);return fract((q.x+q.y)*q.z);}
      vec3 planet(vec2 p){
        float d=3.6-length(p-vec2(.18,height-3.6));
        vec3 col=vec3(.00042,.00066,.0017);
        float sun=smoothstep(-1.15,1.2,p.x+.17);
        vec3 blue=mix(vec3(.016,.073,.23),vec3(.17,.50,1.16),sun);
        col+=blue*(.44*exp(-abs(d)*30.)+.35*exp(-abs(d)*175.));
        if(d>0.){
          vec2 uv=vec2(p.x*.41+phase,sqrt(d)*.91);
          vec2 q=uv*vec2(.8,1.3);
          float coast=cloud(q*.85);
          float land=smoothstep(.48,.53,coast);
          float cover=cloud(uv*vec2(1.1,2.3)+vec2(.47,.28));
          float mist=smoothstep(.43,.75,cover);
          vec3 water=mix(vec3(.0015,.005,.016),vec3(.008,.057,.17),day);
          water=mix(water,water.bgr*vec3(.34,.91,.72),land*.55);
          vec3 surface=mix(water,vec3(.57,.67,.84)*(.018+day),mist*mist);
          if(day<1.){
            vec2 grid=q*850.;
            float city=pow(smoothstep(.49,.82,cloud(uv*1.49-vec2(.15))),3.);
            float roads=1.-smoothstep(.0,.04,abs(fract(grid.x*.031+grid.y*.022+coast)-.5));
            float lamp=pow(hash(floor(grid)),6.)+.38*roads;
            float town=land*city*(.052+lamp)*(.9-.75*mist);
            surface+=vec3(1.,.47,.112)*town*(1.-day)*2.75;
          }
          surface=mix(blue*.92,surface,1.-exp(-d*8.));
          col=mix(col,surface,smoothstep(0.,.005,d));
        }
        return col;
      }
      void main(){
        // The whole frame shares a single air value. At either end of the
        // dissolve, skip the invisible layer and all its noise samples.
        float fog=smoothstep(.001,.08,air);
        vec3 col=vec3(0.);
        if(fog<1.) col=planet(screen);
        if(fog>0.){
          vec3 atmosphere=mix(vec3(.009,.023,.052),vec3(.15,.27,.49),air);
          col=mix(col,atmosphere*(.9-.43*screen.y+.16*cloud(screen*.5)),fog);
        }
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));s.frustumCulled=!1,s.renderOrder=100;const o=154,f=new rt,v=new Eo(new Float32Array(o*3),3).setUsage(Ra);f.setAttribute("position",v),f.setAttribute("seed",new Xe(Array.from({length:o},(c,x)=>Ee(x+301)),1));const l=new go(f,new pe({uniforms:{clock:{value:0},pixels:{value:1}},transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`
      attribute float seed; uniform float pixels,clock;varying float light;
      void main(){
        light=.6+.27*sin(seed*81.+clock*.69)+.48*seed;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(pixels*projectionMatrix[1][1]*(1.22+seed*.78)/gl_Position.w,6.,58.);
      }`,fragmentShader:`
      varying float light;
      void main(){
        float r=length(gl_PointCoord-.5);
        vec3 c=vec3(1.,.49,.15)*(.56*exp(-10.*r)+4.7*exp(-320.*r*r))*light;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));l.frustumCulled=!1,l.renderOrder=8,a.add(s,l);function r(c,x,M,A=0,h=.08,w=.1,m=0){const{act:S,t:b,yaw:T,tilt:O}=c;if(s.visible=c.space,l.visible=S==="orbit",!s.visible||(t.air.value=A,t.phase.value=b*9e-4+T*.032,t.aspect.value=x.aspect,t.height.value=h-O*.25,t.roll.value=w,t.day.value=m,!l.visible))return;l.material.uniforms.clock.value=b,l.material.uniforms.pixels.value=M;let n=0;for(let g=0;g<o;g++){const z=g/(o-1),k=b-4-13*z;if(k<0)break;n++;const p=z*49+b*.039,P=(1-z)**.83*11*(.81+.23*Ee(235+g)),d=H(k,.72,11.7),u=-(29+P*Math.sin(p)),L=9+33*z+Ee(g)*.79;v.setXYZ(g,ue(0,u,d),ue(35.72,L,d)-Math.sin(d*Math.PI)*3,-4.56-6*H(k,0,3)+d*(P*Math.cos(p)*.64-2))}v.needsUpdate=!0,f.setDrawRange(0,n)}let i=!0;function y(c,x,M,A){!i||A.act!=="countdown"&&A.act!=="liftoff"||(i=!1,c.compile(s,x,M))}return{update:r,warm:y,dispose(){for(const c of[s,l])c.removeFromParent(),c.material.dispose(),c.geometry.dispose()}}}function nr(a,e,t,s,o,f,v,l){const r=a.canvas,i=new Map,y=new xs,c=Object.values(t.parts);y.layers.enable(3);let x=0;function M(n,g){const z=a.reserved.r;return n>=innerWidth-z&&g>=innerHeight-z||Math.hypot(n-innerWidth+z,g-innerHeight+z)<=z}function A(n){e.bare=!!n;try{localStorage.setItem("trees2026.spacex.bare",n?"1":"0")}catch{}e.bareAt=e.t,a.haptic(n?10:7)}function h(n,g){const z=r.getBoundingClientRect();return y.setFromCamera({x:(n-z.left)/z.width*2-1,y:1-(g-z.top)/z.height*2},s),y.intersectObjects(c,!1)[0]}function w(){const[n,g]=i.values();return Math.hypot(n.x-g.x,n.y-g.y)}function m(n){if(e.act==="preview"||e.act==="arrival")return;const{clientX:g,clientY:z,pointerId:k}=n;if(M(g,z))return;if(i.size>=(e.act==="megabay"?2:1)){if(!e.entry&&!e.landing)for(const P of i.values())P.multi=!0;return}const p=e.act==="megabay"?o.pick(g,z):null;i.set(k,{x:g,y:z,x0:g,y0:z,stamp:p,start:n.timeStamp,live:Xo(e)});try{r.setPointerCapture(k)}catch{}if(e.landing&&lo(e.landing,!0),p&&o.drag(p,g,z),i.size===2){x=w();for(const P of i.values())P.multi=!0;e.focus&&f.reset(e),o.drag(null)}e.act==="countdown"&&e.t>=32&&(e.held=!0,a.haptic(12))}function S(n){const g=i.get(n.pointerId);if(!g)return;const z=n.clientX,k=n.clientY,p=z-g.x,P=k-g.y;(Math.hypot(z-g.x0,k-g.y0)>=12||M(z,k))&&(g.moved=!0),g.x=z,g.y=k;const d=e.act;if(i.size===2){const u=w();d==="megabay"&&(e.targetSpread=Ce(e.targetSpread+(u-x)/113,0,1),x=u);return}if(!g.multi)if(e.entry&&e.t>=zt&&e.t<Et&&!M(z,k)){const u=e.entry;u.drag=!0,u.dx=Ce((z-g.x0)/79,-1,1),u.dy=Ce((g.y0-k)/63,-1,1)}else g.stamp?o.drag(g.stamp,z,k):e.landing&&!M(z,k)?lo(e.landing,!0,p):e.focus?e.focus.turn+=p*.012:(d==="megabay"||d==="orbit")&&(e.yaw+=p*.008,d==="orbit"&&(e.yaw=Ce(e.yaw,-1.15,.99)),e.tilt=Ce(e.tilt+P*.004,-.74,.84))}function b(n){const g=i.get(n.pointerId);if(!g||(e.entry&&(e.entry.drag=!1),e.landing&&lo(e.landing,!1),i.delete(n.pointerId),o.drag(null),e.held=e.held&&i.size>0,g.multi||n.type!=="pointerup"))return;const z=n.clientX,k=n.clientY,p=z-g.x0,P=k-g.y0,d=!g.moved&&Math.hypot(p,P)<12,{act:u,t:L}=e;if(e.entry&&d&&!M(z,k)&&l.request(),g.live&&d&&!M(z,k)&&n.timeStamp-g.start<320)ki(e,z<innerWidth/2?-1:1);else if(u==="megabay"){if(g.stamp){const D=h(z,k);if(!D)return;const C=D.face.normal.clone().transformDirection(D.object.matrixWorld),j=t.decals.list();j.length>=8&&t.decals.remove(j[0].id),t.decals.apply(g.stamp,D.object,D.point,C,3.55)&&(a.haptic(6),e.ink={at:L,point:D.point})}else if(P<-58&&-P>1.6*Math.abs(p))v("rollout");else if(d)if(e.focus)f.reset(e);else{const D=h(z,k);D&&f.select(e,D.object)}}else if(u==="decorate"&&P>58&&P>1.6*Math.abs(p))A(!e.bare);else if(u==="decorate"&&d&&e.bare)h(z,k)&&A(!1);else if(u==="decorate"&&d&&e.step<4){const D=h(z,k);if(!D||e.step>0&&L-e.mark<2.5||e.step===3&&D.object.userData.kind!=="nose")return;e.step++,e.mark=L,e.step===4&&(e.mark=e.t=44),a.haptic(7)}else u==="orbit"&&d&&L>1?v("reentry"):u==="end"&&d&&e.completed&&v("title")}function T(n){e.act==="megabay"&&(n.preventDefault(),e.targetSpread=Ce(e.targetSpread-n.deltaY/700,0,1))}const O={pointerdown:m,pointermove:S,pointerup:b,pointercancel:b,lostpointercapture:b,wheel:T};for(const n in O)r.addEventListener(n,O[n]);return{get holding(){const n=i.values().next().value;return!!n&&!n.multi&&(e.act!=="countdown"||!n.moved)},clear(){e.landing&&(e.landing.held=!1),i.clear(),o.drag(null),e.held=!1},dispose(){for(const n in O)r.removeEventListener(n,O[n])}}}function lr(a){const e=a.audio.context;if(!e)return{update(){},dispose(){},pause(){}};const t={},s=new Set;for(const d of["sfx","ambience"])t[d]=e.createGain(),t[d].connect(a.audio.bus(d));const o=e.createBuffer(1,Math.floor(e.sampleRate*3.73),e.sampleRate),f=o.getChannelData(0);for(let d=0;d<f.length;d++)f[d]=Math.random()*2-1;const v=a.quality==="low"?Array.from({length:6},()=>{const d=e.sampleRate,u=Math.round(.005*d),L=e.createBuffer(1,Math.ceil(.18*d),d),D=L.getChannelData(0);for(let C=0;C<5;C++){const j=Math.round(.017*C*d),F=Math.floor((.026+Math.random()*.083)*d),W=.16+Math.random()*.34,E=Math.pow(1e-5/W,1/(F-u));let N=W;for(let q=0;q<F;q++)D[j+q]+=f[q]*(q<u?W*q/u:N),q>=u&&(N*=E)}return L}):null;function l(d,u,L,D=1,C=o){const j=u?e.createOscillator():e.createBufferSource();u?j.frequency.value=u:(j.buffer=C,j.loop=C===o,j.playbackRate.value=D);const F=e.createGain();if(F.gain.value=0,L){const W=e.createBiquadFilter();W.type=L<0?"bandpass":"lowpass",W.frequency.value=Math.abs(L),W.Q.value=L<0?1.4:.63,j.connect(W).connect(F)}else j.connect(F);return F.connect(t[d]),s.add(j),j.onended=()=>{s.delete(j),j.disconnect(),F.disconnect()},{node:j,level:F.gain}}function r(d,u,L,D){const{node:C,level:j}=l(d,u,L,D);C.start();let F=0,W=.19;return(E,N=.19)=>{E===F&&W===N||(F=E,W=N,j.setTargetAtTime(E,e.currentTime,N))}}const i=r("ambience",0,840,.81),y=r("ambience",0,-244,1.1),c=r("ambience",59),x=r("sfx",0,136,.67),M=r("sfx",0,-244,1.4),A=r("sfx",0,1220,.93),h=r("sfx",89),w=r("sfx",0,-730,1.18),m=r("sfx",0,-2850,.78),S=r("sfx",38),b=r("ambience",119.2),T=new Set;function O(d,u,L,D=0,C=0,j="sfx",F=.005){const{node:W,level:E}=l(j,d,C),N=e.currentTime+D;E.setValueAtTime(0,N),E.linearRampToValueAtTime(u,N+F),E.exponentialRampToValueAtTime(1e-5,N+L),W.start(N),W.stop(N+L+.02),T.add(W),W.addEventListener("ended",()=>T.delete(W))}function n(){for(const d of T)d.stop();T.clear()}let g="",z=-1,k=0;function p(d){var xe,fe,Te;if(!a.audio.unlocked)return;const{t:u,act:L,armed:D}=d;if(g!==L||u<z){(L==="title"||L==="orbit"||u<z&&g===L)&&n(),z=u>.25?u-.08:-1,g=L;for(const oe of Object.values(t))oe.gain.setTargetAtTime(1,e.currentTime,.09)}const C=oe=>z<oe&&u>=oe,j=L==="liftoff",F=L==="countdown",W=L==="catch",E=L==="reentry",N=L==="decorate"||L==="rollout"||F,q=L==="preview"||L==="arrival",R=L==="arrival"?H(u,.3,3.35):0,G=q||N||j&&u<24||W&&u>27||E&&u>46||L==="end",Y=L==="megabay",X=N||Y||q,ee=d.lens===2;if(i(G&&!ee?(.068+.025*Math.sin(u*.81)+.013*Math.sin(u*.37))*(1-R):0),y(G&&!ee?(.135+.047*Math.sin(u*.41))*(1-.58*R):Y?.06:0),c(X?.013:0),b(X?.004:0),N&&C(1.7+Math.floor(u/4)*4))for(let oe=0;oe<3;oe++)O(3860+oe*17,.0018,.118,oe*.155,0,"ambience",.023);let J=0,te=!1;if(j){const oe=d.feed||{index:u>=9.2?2:1};te=oe.index===2;const me=te?at.beach:ee?0:oe.index===3?.42:oe.extra?at.road:at.pad,Re=me===at.road,De=H(u-me,0,Re?.14:.37);J=(Re?.13+.87*De:De)*(1-H(u,te?20:6,te?33:26))*(te?.64:oe.index===3?.76:1),Re&&C(me)&&O(0,.44,.82,0,195),C(me)&&a.haptic(te?34:56)}if(ee&&!F&&(J=L==="staging"&&u>5&&u<10?.12:.63),h(ee?J*(.057+.016*Math.sin(u*34)):0,.052),w(ee?J*(.21+.25*H(u,2,19)):0,.083),F&&u>=32&&Math.floor(z)<Math.floor(u)&&O(u>=41?442:295,D?.045:.027,.37),L==="staging"&&(!((xe=d.feed)!=null&&xe.manual)||ee)&&C(10)&&(O(0,.93,1.7,0,211),O(86,.067,1.2)),W&&(C(0)&&O(0,.49,2.7,0,121),C(29)&&(O(0,.68,.45,0,340),O(0,.52,.74,.16,213)),u>=27&&u<59)){const oe=d.landing;J=oe?oe.power>0?.21+oe.power*.33:0:.59}if(E&&(J=u>=50&&u<64?.35:H(u,0,20)*(1-H(u,32,47))*(.31+.34*(((fe=d.entry)==null?void 0:fe.stress)||0))),W&&C(59)||E&&C(64)){O(0,.88,1.3,0,419);for(const oe of[141,357,629,1282])O(oe,4.3/oe,2.78,.05);((Te=d.landing)==null?void 0:Te.result)==="HARD CATCH"?(O(0,.6,.42,.11,1670),O(97,.081,.85,.07),a.haptic(47)):a.haptic(22)}if(x(J*1.43,.073),M(J*(te?.135:.38),.092),S(F&&d.held?.033*H(u-d.pressTime,0,1.2):J*.068,.097),A(J*(te?.032:ee?.086:.22),.088),J>.21&&e.currentTime>=k&&(!E||u>=50)){k=e.currentTime+.04+.16*Math.random();const oe=te?230:ee?512:1130;if(v){const{node:me,level:Re}=l("sfx",0,oe,1,v[Math.floor(Math.random()*v.length)]);Re.value=J,T.add(me),me.addEventListener("ended",()=>T.delete(me)),me.start()}else for(let me=0;me<5;me++)O(0,J*(.16+Math.random()*.34),.026+Math.random()*.083,me*.017,oe)}m(F?.026*H(u,0,6):W&&u>59||E&&u>64?.048:0),z=u}function P(){n(),g="";for(const d of Object.values(t))d.gain.setTargetAtTime(0,e.currentTime,.018)}return{update:p,pause:P,dispose(){for(const d of s)d.stop(),d.disconnect();for(const d of Object.values(t))d.disconnect();s.clear(),T.clear()}}}async function cr(a){var oe,me,Re,De,Ve,qe,he;const{params:e}=a,t=e.get("quality"),s=e.get("startProfile")==="1"?U=>performance.mark("spacex:"+U):null,o={...a,startMark:s};Object.hasOwnProperty.call(Qo,t)&&Object.assign(o,{quality:t,profile:Qo[t]});const f=new Bo,v=new Uo(42,1,.24,18e3);s==null||s("mount"),o.progress(.08);let l=0;const r=U=>Q=>(s==null||s(U),++l===1&&o.progress(.52),Q),i=await Promise.allSettled([Na(o,{lod:o.quality==="low"?"low":"high"}).then(r("vehicle")),ci(o,{timeOfDay:"night"}).then(r("site"))]),y=i.find(U=>U.status==="rejected");if(y||((oe=o.isCurrent)==null?void 0:oe.call(o))===!1){for(const U of i)U.status==="fulfilled"&&U.value.dispose();if(y)throw y.reason;return{dispose(){}}}const[{value:c},{value:x}]=i;f.add(x.group,c.group);const M=Ai(o),A=Ti(o,x,c,v),h=Di(c),w=Li(c);s==null||s("hangar");const m=ir(o,f,c),S=rr(f,x.group.getObjectByName("Gulf sky").material.uniforms.field.value);s==null||s("effects");const b=Ii(o,f,v,x,c,m,A,S),T=sr(o,f,v,x,S,A,c),O=lr(o);s==null||s("post"),o.progress(.88);const n={bare:!1,bareAt:-9};try{n.bare=localStorage.getItem("trees2026.spacex.bare")==="1"}catch{}e.has("bare")&&(n.bare=e.get("bare")==="1");let g=null,z=!1,k=!1,p=e.has("t"),P=!0,d=!0,u=0;const L=gi(o,n),D=nr(o,n,c,v,M,A,X,L),C={};let j="";const F=new Ea,W=new le;function E(U,Q=0){return F.setFromObject(U),F.getCenter(W),W.y+=Q,W.project(v),{x:se.clamp((W.x+1)/2,.1,.9),y:se.clamp((1-W.y)/2,.12,.85)}}function N(U,Q,K){return C[U]||(C[U]=ts(o.ui,{id:"spacex."+U,delay:.3,...Q()})),K&&!C[U].learned&&C[U].done(),C[U]}const q=U=>!C[U]||C[U].learned;function R(){var ge,B,V,$,Z,ce,Se;const{act:U,t:Q}=n;if(U!==j){Object.values(C).forEach(Le=>Le.cancel());for(const Le in C)delete C[Le];j=U}U==="megabay"&&Q>1.5&&(N("part",()=>({gesture:"tap",at:E(c.booster,10),text:"点一个零件，拆开看"}),!!n.focus),(q("part")&&C.part&&Q>3||Q>16)&&N("decal",()=>({gesture:"drag-right",at:{x:.09,y:.92},textBelow:!1,text:"从这里拖一张贴花到箭上"}),!!n.ink),(C.decal&&q("decal")||Q>30)&&N("exit",()=>({gesture:"swipe-up",at:{x:.5,y:.55},text:"向上滑，推出机库"}),!1)),U==="decorate"&&Q>1&&!n.bare&&N("decorate",()=>({gesture:"tap",at:E(c.group,20),text:"点箭身，挂上灯"}),n.step>=1),U==="countdown"&&Q>=32&&Q<36.6&&N("cam",()=>({gesture:"tap",at:{x:.84,y:.45},text:"点两侧，切换机位"}),!!((ge=n.feed)!=null&&ge.manual)),U==="countdown"&&Q>=36.6&&((B=C.cam)==null||B.cancel(),Q<41.3?N("ignite",()=>({gesture:"hold",at:{x:.21,y:.54},text:"按住画面，点火"}),!!n.armed):(V=C.ignite)==null||V.cancel()),(U==="liftoff"||U==="staging")&&Q>2&&N("cam",()=>({gesture:"tap",at:{x:.84,y:.45},text:"点两侧，切换机位"}),!!(($=n.feed)!=null&&$.manual));const K=n.landing;K&&!K.result&&!K.auto&&K.h>12?(N("land-hold",()=>({gesture:"hold",at:{x:.23,y:.5},text:"按住，点火减速"}),!!K.held),q("land-hold")&&N("land-steer",()=>({gesture:"drag-x",at:{x:.23,y:.5},text:"按住横拖，让偏差归零"}),K.held&&Math.abs(K.target)<2)):K&&((Z=C["land-hold"])==null||Z.cancel(),(ce=C["land-steer"])==null||ce.cancel());const de=n.entry;if(de&&Q>=zt&&Q<Et){if(de.needsTap&&!de.drag)return;N("entry",()=>({gesture:de.sensor?"tilt":"drag-x",at:{x:.19,y:.21},text:de.sensor?"倾斜手机，让三角回中":"反向拖动，让三角回中"}),Math.hypot(de.stickX,de.stickY)>.075)}else(Se=C.entry)==null||Se.cancel()}const G=new Set(["preview","rollout","decorate","countdown","liftoff","staging","end"]),Y=bs(o,{enabled:()=>G.has(n.act)&&!n.landing&&!n.entry,yaw:1.25,pitch:[-.18,.42],zoom:[.45,1.9],floor:()=>n.space?null:2.5,limits:()=>n.act==="preview"?{yaw:.32,pitch:[0,.16],zoom:[.85,1.1]}:{}});function X(U,Q=0,K=!1){K||(n.override=n.feed=null),!Mo.includes(U)&&U!=="preview"&&U!=="arrival"&&(U="title"),(!K||!G.has(U))&&Y.reset(),U!=="arrival"&&(g==null||g.remove(),g=null),D.clear(),L.reset(),A.reset(n),n.entry=U==="reentry"?pi(e.has("seed")?Number(e.get("seed"))||0:Math.random()*6.28):null,c.explode(0);const de=n.act==="preview"&&U==="arrival"||n.act==="arrival"&&U==="megabay";return!K&&!de&&w.clear(),Object.assign(n,{act:U,walkedIn:!1,depart:!1,t:Ce(Number(Q)||0,0,ot[U]??1/0),yaw:0,tilt:0,focus:null,spread:0,targetSpread:0,step:0,mark:0,landing:null,retry:!1,held:!1,armed:!1,ack:!1,pressTime:null,completed:!1,ink:null}),h.set(U!=="megabay"&&U!=="arrival",U==="preview"),P=d=!0,U}M.retry(()=>{var U;((U=n.landing)==null?void 0:U.result)==="HARD CATCH"&&(X("catch",ht),n.retry=!0)});function ee(U,Q,K){v.aspect=U/Q,Object.assign(n,{width:U,height:Q,pixels:Q*K}),T.resize(),P=!0}function J(){k||n.act!=="preview"||(p=!1,n.depart=!0,P=!0)}function te(){const U=document.createElement("canvas");U.width=o.canvas.width,U.height=o.canvas.height,U.getContext("2d").drawImage(o.canvas,0,0),U.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform-origin:40% 55%",o.ui.append(U),g=U,n.depart=!1,X("arrival")}function xe(U,Q=0){if(Y.active&&(P=!0),k||z||p&&!P)return;p&&(U=0),T.pace(n,U),n.t+=U+Q,yi(n,U+Q,d,D.holding),n.act==="arrival"&&n.t>=3.8&&(X("megabay"),n.walkedIn=!0),!p&&n.t>=ot[n.act]&&X(Mo[Mo.indexOf(n.act)+1],0,!0);const{act:K,t:de}=n;K==="countdown"&&de>=32&&(n.held=D.holding,n.held||(n.pressTime=null),n.held&&n.pressTime==null&&(n.pressTime=de),n.held&&de-n.pressTime>.42&&!n.armed&&(n.ack=n.armed=!0,o.haptic(22))),n.hud=hi(K,de);const ge=n.landing;if(K==="catch"&&de>=27){const{h:B,v:V}=ge||vi(de);n.hud.b=[3.6*V,(Ga+B)*.001]}if(ge&&(n.hud.bn=ge.power>0?3:0,n.hud.event=ge.result||(ge.auto?"AUTO LAND":ge.power?"LANDING BURN":"DESCENT")),n.entry&&(L.sync(),n.entry.needsTap=L.needsTap,mi(n.entry,de)),Qa(n),n.spread=se.damp(n.spread,n.targetSpread,7,U),K!=="title"&&(T.begin(),b(n,U),Y.apply(v,b.aim),w.show(n,d?U:U+Q,d),T.render(n,m,U)),R(),M.draw(n),p||O.update(n),K==="end"&&de>=4&&!n.completed&&(n.completed=!0,o.complete({id:"bell",name:"一枚铃铛",desc:"升空时跟着灯带从栅格舵上飘落的那枚"})),g){const B=se.smoothstep(de,.12,1.3);g.style.opacity=1-B,o.settings().reducedMotion||(g.style.transform="translateX("+7*B+"%) scale("+(1+.16*B)+")"),B>=1&&(g.remove(),g=null)}K==="preview"&&n.depart&&te(),u===0&&(s==null||s("frame")),u++,d=!1,P=Ni()}function fe(){var U;if(!k){k=!0,g==null||g.remove(),g=null;for(const Q of Object.values(C))Q.cancel();L.reset(),Y.dispose(),D.dispose(),O.dispose(),M.dispose(),A.reset(n),A.dispose(),b.dispose(),m.dispose(),S.dispose(),h.dispose(),T.dispose(),c.dispose(),x.dispose(),((U=window.__debug)==null?void 0:U.spacex)===Te&&delete window.__debug.spacex,f.clear()}}const Te={enter:J,state:n,scene:f,camera:v,vehicle:c,base:x,goto(U,Q){return p=Q!=null,X(U,Q)},seek(U){p=!0,X(n.act,U)},freeze(){p=!0},play(){p=!1},step(U=0){p=!0,P=!0,xe(0,Math.max(0,U))},get ready(){return u>0&&!P},stats:()=>({...T.stats,frames:u,quality:o.quality,act:n.act,t:n.t})};X(o.mode==="preview"?"preview":e.get("act"),e.get("t"));try{const U=o.quality==="low",Q=U&&n.act==="preview";if(["preview","title","arrival","megabay"].includes(n.act)){if(o.progress(.91),Q||await T.prepare(),((me=o.isCurrent)==null?void 0:me.call(o))===!1)return{dispose:fe};if(n.act==="preview")try{await T.primeView("arrival",()=>{h.set(!1),v.aspect=o.size.width/o.size.height,b({...n,act:"arrival",t:0,pixels:o.size.height*o.size.dpr},0)})}finally{h.set(!0,!0)}}if(["preview","title","arrival","megabay","rollout","decorate","countdown"].includes(n.act)){if(((Re=o.isCurrent)==null?void 0:Re.call(o))===!1)return{dispose:fe};o.progress(.96);const K=U&&!n.bare?w.prime():[];if(Q||await T.prepare(!0,K),((De=o.isCurrent)==null?void 0:De.call(o))===!1)return{dispose:fe};if(Q){const de=ge=>T.primeView(ge,()=>{h.set(!0,ge==="preview"),b({...n,act:ge,t:0,pixels:o.size.height*o.size.dpr},0)},K);try{if(await de("preview"),((Ve=o.isCurrent)==null?void 0:Ve.call(o))===!1)return{dispose:fe};await de("rollout"),((qe=o.isCurrent)==null?void 0:qe.call(o))!==!1&&await T.finishWarmup()}finally{h.set(!0,!0)}}}}catch(U){console.warn("Flight warm-up unavailable",U)}return((he=o.isCurrent)==null?void 0:he.call(o))===!1?{dispose:fe}:(window.__debug??(window.__debug={}),window.__debug.spacex=Te,s==null||s("ready"),o.progress(1),{enter:J,update:U=>xe(U),resize:ee,dispose:fe,pause(){z=!0,L.reset(),D.clear(),O.pause()},resume(){z=!1,P=!0}})}const ya={vehicle:()=>bo(()=>import("./lab-BFSGfT-4.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url),starbase:()=>bo(()=>import("./lab-DSCPYFcT.js"),__vite__mapDeps([7,3,1,4,2,5,6]),import.meta.url),vfx:()=>bo(()=>import("./lab-q1OhsPAr.js"),__vite__mapDeps([8,1,3,4,2,5,6]),import.meta.url)},fr={id:"spacex",supportsPreview:!0,async mount(a){const e=a.params.get("lab");return e&&ya[e]?(await ya[e]()).mount(a):cr(a)}},vr=Object.freeze(Object.defineProperty({__proto__:null,default:fr},Symbol.toStringTag,{value:"Module"}));export{Yo as F,ci as a,_t as b,Na as c,Ei as d,mt as e,Oo as f,xo as g,$a as h,Oi as i,ba as j,Ka as k,To as l,Bi as m,Jt as n,Bt as o,er as p,mo as q,Ee as r,ne as s,ho as t,qt as u,_a as v,Ni as w,gr as x,vr as y};
