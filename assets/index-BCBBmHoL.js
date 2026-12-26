const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./film-DZYQrpTI.js","./three-4vE498-u.js","./index-DYBlyiF9.js","./index-faewDxIz.css","./GLTFLoader-DVq6gHLm.js","./meshopt_decoder.module-BsKuVjbj.js","./look-C7GPqI3e.js","./lab-CQrV7nIT.js","./lab-D6q9e8zE.js","./lab-DhswMjPY.js"])))=>i.map(i=>d[i]);
import{t as Uo,_ as oo,a as Va}from"./index-DYBlyiF9.js";import{B as it,c as ce,w as Xa,x as Ye,F as Ge,f as ae,Q as Bt,y as pa,k as ua,b as St,M as ve,z as _t,S as ha,G as Ue,J as Ya,T as $a,i as Ao,K as Ct,O as ma,L as Tt,n as je,C as Qe,U as Qa,X as Xt,Y as po,a as Pe,q as Dt,Z as Po,v as ht,_ as yo,d as kt,$ as Co,a0 as io,V as To,a1 as ga,a2 as va,u as Ht,a3 as xa,P as Za,a4 as Do,t as Lo,a5 as Ka,a6 as ba,a7 as Ro,a8 as _o,a9 as Ja,aa as es,e as ts,ab as os,g as Fo,H as ya,r as jo,l as wa,h as as,s as qo,ac as Ma,ad as ss,I as za,o as wo,N as ka,ae as Ft,j as Sa,p as Aa,af as ns,ag as is,A as rs,ah as ls}from"./three-4vE498-u.js";import{m as Pa,G as Mo}from"./GLTFLoader-DVq6gHLm.js";import{M as zo}from"./meshopt_decoder.module-BsKuVjbj.js";import{f as cs}from"./look-C7GPqI3e.js";class fs extends it{constructor(o,e,i,a){super();const f=[],w=[],m=[],n=new ce,s=new Xa().getNormalMatrix(o.matrixWorld),M=new Ye;M.makeRotationFromEuler(i),M.setPosition(e);const l=new Ye;l.copy(M).invert(),y(),this.setAttribute("position",new Ge(f,3)),this.setAttribute("uv",new Ge(m,2)),w.length>0&&this.setAttribute("normal",new Ge(w,3));function y(){let b=[];const u=new ce,A=new ce,h=o.geometry,P=h.attributes.position,L=h.attributes.normal;if(h.index!==null){const v=h.index;for(let x=0;x<v.count;x++)u.fromBufferAttribute(P,v.getX(x)),L?(A.fromBufferAttribute(L,v.getX(x)),z(b,u,A)):z(b,u)}else for(let v=0;v<P.count;v++)u.fromBufferAttribute(P,v),L?(A.fromBufferAttribute(L,v),z(b,u,A)):z(b,u);b=k(b,n.set(1,0,0)),b=k(b,n.set(-1,0,0)),b=k(b,n.set(0,1,0)),b=k(b,n.set(0,-1,0)),b=k(b,n.set(0,0,1)),b=k(b,n.set(0,0,-1));for(let v=0;v<b.length;v++){const x=b[v];m.push(.5+x.position.x/a.x,.5+x.position.y/a.y),x.position.applyMatrix4(M),f.push(x.position.x,x.position.y,x.position.z),x.normal!==null&&w.push(x.normal.x,x.normal.y,x.normal.z)}}function z(b,u,A=null){u.applyMatrix4(o.matrixWorld),u.applyMatrix4(l),A?(A.applyNormalMatrix(s),b.push(new ho(u.clone(),A.clone()))):b.push(new ho(u.clone()))}function k(b,u){const A=[],h=.5*Math.abs(a.dot(u));for(let P=0;P<b.length;P+=3){let L=0,v,x,c,T;const g=b[P+0].position.dot(u)-h,R=b[P+1].position.dot(u)-h,p=b[P+2].position.dot(u)-h,r=g>0,C=R>0,S=p>0;switch(L=(r?1:0)+(C?1:0)+(S?1:0),L){case 0:{A.push(b[P]),A.push(b[P+1]),A.push(b[P+2]);break}case 1:{if(r&&(v=b[P+1],x=b[P+2],c=d(b[P],v,u,h),T=d(b[P],x,u,h)),C){v=b[P],x=b[P+2],c=d(b[P+1],v,u,h),T=d(b[P+1],x,u,h),A.push(c),A.push(x.clone()),A.push(v.clone()),A.push(x.clone()),A.push(c.clone()),A.push(T);break}S&&(v=b[P],x=b[P+1],c=d(b[P+2],v,u,h),T=d(b[P+2],x,u,h)),A.push(v.clone()),A.push(x.clone()),A.push(c),A.push(T),A.push(c.clone()),A.push(x.clone());break}case 2:{r||(v=b[P].clone(),x=d(v,b[P+1],u,h),c=d(v,b[P+2],u,h),A.push(v),A.push(x),A.push(c)),C||(v=b[P+1].clone(),x=d(v,b[P+2],u,h),c=d(v,b[P],u,h),A.push(v),A.push(x),A.push(c)),S||(v=b[P+2].clone(),x=d(v,b[P],u,h),c=d(v,b[P+1],u,h),A.push(v),A.push(x),A.push(c));break}}}return A}function d(b,u,A,h){const P=b.position.dot(A)-h,L=u.position.dot(A)-h,v=P/(P-L),x=new ce(b.position.x+v*(u.position.x-b.position.x),b.position.y+v*(u.position.y-b.position.y),b.position.z+v*(u.position.z-b.position.z));let c=null;return b.normal!==null&&u.normal!==null&&(c=new ce(b.normal.x+v*(u.normal.x-b.normal.x),b.normal.y+v*(u.normal.y-b.normal.y),b.normal.z+v*(u.normal.z-b.normal.z))),new ho(x,c)}}}class ho{constructor(o,e=null){this.position=o,this.normal=e}clone(){const o=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(o,e)}}const Wo="trees2026.spacex.decals.v1",xe="#f4e8ce",Et="#b4281e",$e="#e2ac5e",xt="#0c2031",Pt={snowflake:1,holly:1,gift:1,reindeer:1,merry:3.7,date:4,mission:1,number:1.8,"no-step":3.2,"remove-before-flight":6.3,stripes:3.3};function ds(t,o,e){const i=document.createElement("canvas");i.width=t==="mission"?768:512,i.height=Math.round(i.width/Pt[t]);const a=i.getContext("2d");a.scale(i.width/512,i.height/512);const f=(M,l,...y)=>{a.beginPath(),a.moveTo(...y[0]);for(const z of y.slice(1))a.lineTo(...z);a.strokeStyle=M,a.lineWidth=l,a.stroke()};function w(M,l,y,z){a.beginPath(),a.arc(M,l,y,0,2*Math.PI),a.fillStyle=z,a.fill()}function m(M,l,y,z,k,d=470){a.textAlign="center",a.textBaseline="middle",a.fillStyle=k,a.font=z,a.fillText(M,l,y,d)}function n(M,l){a.fillStyle=l,a.fill(new Path2D(M))}switch(a.lineJoin="round",a.lineCap="round",t){case"snowflake":a.translate(256,256);for(let l=0;l<6;l++)f(xe,16,[0,0],[0,-228]),f(xe,14,[-43,-197],[0,-151],[43,-197]),f(xe,14,[-67,-157],[0,-94],[67,-157]),f(xe,12,[0,-98],[44,-76],[85,-49]),w(0,-225,11,xe),a.rotate(Math.PI/3);break;case"holly":for(let l=0;l<2;l++)a.save(),l&&(a.translate(512,0),a.scale(-1,1)),n("M245 318Q215 220 255 174Q168 188 145 77Q87 104 24 39Q62 127 25 182Q134 171 111 262Q199 238 245 318","#174635"),f($e,6,[60,92],[243,315]),a.restore();for(const[l,y]of[[210,322],[304,310],[266,391]])w(l,y,50,Et),w(l-12,y-17,8,xe);break;case"gift":a.fillStyle=Et,a.fillRect(66,175,380,289),a.fillRect(42,133,428,86),a.fillStyle=$e,a.fillRect(226,133,60,331);for(let l=0;l<2;l++)a.translate(512,0),a.scale(-1,1),n("M256 154 C19 176 116 -128 256 154 M224 139 C151 12 106 149 224 139",$e);break;case"reindeer":n("M42 221 L106 247 Q186 211 276 229 L345 130 L365 112 L398 122 L470 155 L453 179 L386 167 Q377 233 312 309 L367 359 L395 465 L371 465 L348 386 L256 318 L170 326 L96 395 L71 470 L50 470 L69 362 L107 306 L83 272 Z",xe),n("M190 300 L166 381 L204 472 L180 472 L139 390 L144 300 M317 281 L305 392 L352 459 L323 459 L273 381 L266 307 M368 130 L299 92 L335 146",xe),f(xe,13,[362,127],[300,61],[264,55],[241,22]),f(xe,12,[325,86],[317,23]),f(xe,12,[363,123],[379,63],[368,24]),f(xe,10,[377,71],[414,41]),w(456,158,13,Et);break;case"mission":let M=function(l,y){const z=Array.from(l),k=Math.min(.197,2.31/z.length);z.forEach((d,b)=>{a.save(),a.translate(256,256),a.rotate((b-(z.length-1)/2)*k*(y?-1:1)),m(d,0,y?199:-197,"bold 33px sans-serif",xe,33),a.restore()})};for(const[l,y]of[[249,xe],[240,xt],[231,$e],[226,xt],[171,xe],[166,xt]])w(256,256,l,y);a.save(),a.beginPath(),a.arc(256,256,163,0,2*Math.PI),a.clip(),w(185,558,265,$e),w(185,566,266,"#214255"),n("M156 353 Q252 293 331 144 Q292 321 156 353",xe),n("M332 116 L339 139 L367 147 L339 151 L331 179 L325 151 L301 147 L326 139",$e);for(const[l,y]of[[132,213],[160,299],[221,153],[249,219],[211,261],[144,185],[360,256],[377,219]])w(l,y,3.4,xe);m("15",213,214,"bold 80px sans-serif",xe),m("26   DEC   2026",255,350,"bold 21px monospace",xe),a.restore(),M(o.toUpperCase(),!1),M("STARSHIP",!0),w(58,256,8,$e),w(454,256,8,$e);break;case"number":m(e,256,280,"900 481px monospace",xt);break;case"merry":m("MERRY CHRISTMAS",256,277,"bold 237px Georgia,serif",xe);break;case"date":a.fillStyle=xt,a.fillRect(2,51,508,410),m("26 DEC 2026",256,269,"bold 275px monospace",xe,423);break;case"stripes":for(let l=0;l<5;l++)n("M0 489 L57 23 H133 L76 489 Z",l===4?Et:$e),a.translate(94,0);break;default:{const l=t==="remove-before-flight";a.fillStyle=l?Et:$e,a.fillRect(5,5,502,502),a.strokeStyle=l?xe:xt,a.lineWidth=4,a.strokeRect(11,24,490,464),m(l?"REMOVE BEFORE FLIGHT":"NO STEP",256,265,"900 335px sans-serif",l?xe:xt,449)}}const s=new _t(i);return s.colorSpace=ha,s.anisotropy=4,s}function ps(t,o){var M;const e=new Map;let i=0;const a=l=>new ce().fromArray(l),f=()=>[...e.values()].map(l=>({...l.data,point:[...l.data.point],normal:[...l.data.normal]}));function w(l){const y=t.parts[l.part];if(!(y!=null&&y.isMesh)||!Object.hasOwnProperty.call(Pt,l.decalId))return;y.updateWorldMatrix(!0,!1);const z=y.localToWorld(a(l.point)),k=a(l.normal).normalize(),d=new ce(0,1,0).cross(k);d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize().applyAxisAngle(k,l.rotation);const b=k.clone().cross(d),u=new Ye().makeBasis(d,b,k),A=new Bt().setFromRotationMatrix(u).premultiply(y.getWorldQuaternion(new Bt)),h=l.size*y.getWorldScale(new ce).x,P=new ce(h,h/Pt[l.decalId],Math.max(.09,h*.46)),L=[],v=y.userData.kind==="barrel";for(const g of v?y.parent.children:[y]){if(g!==y&&(g.userData.kind!=="barrel"||Math.abs(g.position.y-y.position.y)>l.size+1.85))continue;g.updateWorldMatrix(!0,!1);const R=new fs(g,z,new pa().setFromQuaternion(A),P);if(!R.attributes.position.count){R.dispose();continue}R.applyMatrix4(g.matrixWorld.clone().invert()),L.push({part:g,geo:R})}if(!L.length)return;const x=ds(l.decalId,l.name,l.number),c=new ua({map:x,roughness:.14,clearcoat:1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,side:St,alphaTest:.035});c.forceSinglePass=!0;const T=L.map(({part:g,geo:R})=>{const p=new ve(R,c);return p.name=l.id,p.renderOrder=3,p.raycast=()=>{},g.add(p),p});return e.set(l.id,{data:l,pieces:T,material:c,age:0}),l.id}function m(l){const y=e.get(l);return y?(y.pieces.forEach(z=>{z.removeFromParent(),z.geometry.dispose()}),y.material.map.dispose(),y.material.dispose(),e.delete(l)):!1}function n(){for(const l of e.keys())m(l)}const s={ids:Object.keys(Pt),playerName:((M=o.params)==null?void 0:M.get("name"))||"FEILCIA",number:"S42",apply(l,y,z,k,d=1,b=0){const u=typeof y=="string"?t.parts[y]:y;if(!(!u||!Object.hasOwnProperty.call(Pt,l)||!(k!=null&&k.lengthSq())||!(z!=null&&z.isVector3)||!Number.isFinite(d)||!Number.isFinite(b)||!(d>0)))return u.updateWorldMatrix(!0,!1),w({id:"decal-"+ ++i,decalId:l,part:u.name,point:u.worldToLocal(z.clone()).toArray(),normal:k.clone().transformDirection(u.matrixWorld.clone().invert()).toArray(),size:d,rotation:b,name:String(s.playerName).slice(0,14),number:String(s.number).slice(0,8)})},remove:m,list:f,serialize(){const l=JSON.stringify(f());try{localStorage.setItem(Wo,l)}catch{}return l},load(l){try{const y=l??localStorage.getItem(Wo);if(!y)return 0;const z=typeof y=="string"?JSON.parse(y):y,k=d=>Array.isArray(d)&&d.length===3&&d.every(Number.isFinite);if(!Array.isArray(z)||z.some(d=>!d||!Object.hasOwnProperty.call(Pt,d.decalId)||!t.parts[d.part]||!k(d.point)||!k(d.normal)||!a(d.normal).lengthSq()||!Number.isFinite(d.rotation)||!Number.isFinite(d.size)||d.size<=0||!/^decal-\d+$/.test(d.id)||typeof d.name!="string"||typeof d.number!="string")||new Set(z.map(d=>d.id)).size!==z.length)return 0;n();for(const d of z)i=Math.max(i,Number(d.id.slice(6))),w({...d});return e.size}catch{return 0}},update(l){for(const y of e.values())if(y.age<5.5){y.age+=l;const z=ae.smootherstep(y.age,0,5.5);y.material.clearcoat=1-.94*z,y.material.roughness=.14+.56*z}},dispose:n};return s}const At=ce,Mt=Math.PI*2,Ca=`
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
`;function us(t,o,e,i){return t.customProgramCacheKey=()=>i,t.onBeforeCompile=a=>{Object.assign(a.uniforms,o,{baseH:{value:e}}),a.vertexShader=(i==="wire"?`attribute float branch;
`:"")+Ca+a.vertexShader.replace("#include <project_vertex>",`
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
    `),i==="bulb"&&(a.fragmentShader=`varying float flick;uniform float twinkle;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(1.,flick,twinkle);`))},t}function Go(t=!1){const o=new Ue;o.name="Gold bell";const e=t?28:44,i=new Ct({metalness:.94,roughness:.208,color:15972677});i.onBeforeCompile=n=>{n.vertexShader=`varying float height; varying vec3 bellAxis;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
height=position.y; bellAxis=normalMatrix*vec3(0.,1.,0.);`),n.fragmentShader=`varying float height; varying vec3 bellAxis;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`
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
    `)};const a=new Ct({color:8737309,metalness:.79,roughness:.35}),f=[[0,-.37],[.131,-.379],[.254,-.42],[.344,-.49],[.412,-.61],[.442,-.74],[.468,-.902],[.514,-1.012],[.584,-1.105],[.672,-1.167],[.723,-1.18],[.739,-1.214],[.727,-1.242],[.694,-1.258],[.646,-1.239],[.553,-1.154],[.463,-1.04],[.406,-.934],[.348,-.704],[.31,-.574],[.203,-.501],[0,-.466]],w=new Po(f.reverse().map(n=>new ht(...n)),e);function m(n,s){const M=Pa(s);for(const l of s)l.dispose();o.add(new ve(M,n))}return m(i,[w,new yo(.136,.036,8,20).translate(0,-.259,0),new kt(.043,.043,.24,10).translate(0,-.062,0),new yo(.49,.017,6,e).rotateX(Math.PI/2).translate(0,-.953,0)]),m(a,[new kt(.036,.036,.85,8).translate(0,-.886,0),new Co(.159,16,10).translate(0,-1.327,0)]),o}function Bo(t,o=!1){return new Pe({uniforms:{clock:t,gain:{value:1},post:{value:o}},vertexShader:`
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
      }`})}function Ho(t){const o=new Ue;o.name="Top star";const e=[];for(const m of[-1,1])for(let n=0;n<10;n++){const s=(b,u)=>{const A=Mt*(b%10)/10,h=(b%2?.51:1.21)*(u?.944:1);return[h*Math.sin(A),h*Math.cos(A),u?m*.042:0]},M=n+(m>0?1:0),l=n+(m>0?0:1),y=s(M,!0),z=s(l,!0),k=s(M,!1),d=s(l,!1);e.push(0,0,m*.36,...y,...z,...y,...k,...d,...y,...d,...z)}const i=new it;i.setAttribute("position",new Ge(e,3)),i.computeVertexNormals();const a=new ve(i,Bo(t));a.position.y=1.075,o.add(a);const f=[[.01,-.51],[.442,-.467],[.482,-.446],[.482,-.414],[.462,-.396],[.405,-.378],[.388,-.352],[.387,-.323],[.333,-.302],[.203,-.14],[.133,-.05],[.123,.018],[.143,.033],[.143,.066],[.115,.086],[.098,.132],[.089,.504],[.066,.575],[.023,.703],[.001,.85]],w=new ve(new Po(f.map(([m,n])=>new ht(m,n)),32),Bo(t,!0));return o.add(w),o}function Vo(t){t.removeFromParent(),t.traverse(o=>{var e,i;o.isInstancedMesh&&o.dispose(),(e=o.geometry)==null||e.dispose(),(i=o.material)==null||i.dispose()})}function hs(t,o,e){const{group:i,ship:a,booster:f,parts:w}=t,m=f.userData.height,n=[],{shine:s,lampField:M,totalHeight:l,bulbClock:y,tear:z,twinkle:k,tipGlow:d}=e,b={clock:y,tear:z,twinkle:k},[u,A,h,P]=a.userData.strand,L=l.value,v=M.value.image,x=v.getContext("2d");function c(_,O){const{width:N,height:F}=v;for(const B of _){const Y=N*(Math.atan2(B.x,B.z)/Mt+1)%N,V=F*(1-(B.y+O)/L);for(const ee of[Y-N,Y,Y+N]){const X=.47*ae.clamp(4.7/Math.hypot(B.x,B.z),.82,3.2);if(ee<-10*X||ee>N+10*X)continue;x.save(),x.translate(ee,V),x.scale(X,1);const te=x.createRadialGradient(0,0,0,0,0,10);te.addColorStop(0,"white"),te.addColorStop(.28,"rgba(255,255,255,.48)"),te.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=te,x.fillRect(-10,-10,20,20),x.restore()}}M.value.needsUpdate=!0}const T=o.quality==="low";let g=!1;function R(_,O,N,F=!1){return _.add(N),N.traverse(B=>{B.raycast=()=>{},B.frustumCulled=!1}),n.push({object:N,type:O,spiral:F,time:-1,seed:n.length*2.41}),N}function p(_,O,N,{lights:F=!0,foil:B=!0,offset:Y=0}={}){const V=_===a?m:0,ee=new Ue,X=(pe,ye=0)=>{const ge=(pe-u)/A*Mt+Y,U=ae.smoothstep,ne=Math.abs(Math.atan2(Math.sin(ge),Math.cos(ge)))*180/Math.PI;let I=pe-V;const H=(ze,Ce,Ze)=>1-U(Math.abs(ne-ze),Ce,Ze);let $=.085,Q=a.userData.radius;if(_===f)$+=1.25*(H(59,7,23)*(1-U(I,27,30))+H(160,7,19)*(1-U(I,35,38))),$+=.21*H(180,6,13);else{I+=1.6*H(180,22,67)*U(I,.1,2.7)*(1-U(I,5,8)),$+=.22*H(167,7,22)*(1-U(I,35,37)),$+=.42*H(90,8,23)*U(I,12,15)*(1-U(I,16.3,17.6)),$+=4.18*H(90,6,33)*(1-U(I,8.65,15.1))*U(I,-.1,.8);const ze=Math.sin(ge)<0,Ce=U(I,40.25,43.3)*(1-U(I,45.5,47.2));ze?I-=2.52*H(98,8,82)*Ce:I+=.84*H(98,6,54)*U(I,47,49.1),Y!==0&&($+=4.12*H(98,8,33)*U(I,41.8,42.35)*(1-U(I,48.7,49.3))),$+=.27*H(97,7,17)*U(I,38,39)*(1-U(I,49,50.1)),$+=.11*H(145,5,16)*U(I,40.5,41.6)*(1-U(I,42.6,43.8));const{height:Ze,ogive:Ke}=a.userData,vt=.26,Qt=Ze-Ke-vt,Ot=(Qt*Qt+(Q-vt)**2)/(2*(Q-vt))+vt,Zt=Math.max(0,I-Ke);Q+=Math.sqrt(Ot*Ot-Zt*Zt)-Ot,$-=.061*U(I,38,49)}const le=Q+h+ye+$;return new At(le*Math.sin(ge),I,le*Math.cos(ge))},te=Math.ceil((N-O)*6),he=new Ya(Array.from({length:te+1},(pe,ye)=>X(O+ye/te*(N-O)))),Me=(pe,ye)=>us(pe,b,V,ye),ue=new $a(he,te,B?.073:.025,5,!1),J=ue.toNonIndexed();ue.dispose();const de=new Float32Array(J.attributes.position.count);for(let pe=0;pe<te;pe++){const ye=he.getPointAt((pe+.5)/te).y;de.fill(ye,pe*30,(pe+1)*30)}J.setAttribute("branch",new Ao(de,1));const _e=new ve(J,Me(new Ct({color:B?10847568:4011553,metalness:.65,roughness:.38}),"wire"));ee.add(_e);const Se=new ma;let Be=27;const Ee=()=>(Be=Math.imul(1664525,Be)+1013904223>>>0)/4294967296;if(B){const pe=Math.ceil((N-O)*(T?15:46)),ye=new Tt(new je(.061,.21),Me(new Ct({side:St,metalness:.93,roughness:.22}),"foil"),pe);for(let ge=0;ge<pe;ge++)Se.position.copy(he.getPoint(ge/pe)),Se.rotation.set(Mt*Ee(),Mt*Ee(),Mt*Ee()),Se.translateY(.045),Se.scale.y=.5+Ee(),Se.updateMatrix(),ye.setMatrixAt(ge,Se.matrix),ye.setColorAt(ge,new Qe(Ee()<.32?14672353:16367200));ee.add(ye)}if(F){const pe=Math.ceil((N-O)/A*P),ye=new Tt(new Qa(.126,1),Me(new Xt({color:new Qe(3.95,1.81,.51)}),"bulb"),pe),ge=[];for(let Z=0;Z<pe;Z++){const ne=X(O+(N-O)*Z/pe,.104);ye.setMatrixAt(Z,new Ye().makeTranslation(ne.x,ne.y,ne.z)),ge.push(ne)}c(ge,V),ee.add(ye);const U=new po(new it().setFromPoints(ge),new Pe({uniforms:{...b,baseH:{value:r(_)},pixels:{value:o.size.height*o.size.dpr}},depthWrite:!1,transparent:!0,blending:Dt,vertexShader:Ca+`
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
            }`}));ee.add(U)}return F&&(s.value=1.32),R(_,F?"lights":"tinsel",ee,!0)}function r(_){return _===a?m:0}function C(_,O,N=new At(0,1,0)){i.updateWorldMatrix(!0,!0);const B=i.worldToLocal(O.clone()).y>=a.position.y?a:f;if(_==="lights"||_==="tinsel"){const V=B.worldToLocal(O.clone()),ee=V.y+r(B),X=ae.clamp(ee-A/2,r(B)+1,(B===a?L-1:m)-A);return p(B,X,X+A,{lights:_==="lights",foil:_==="tinsel",offset:Math.atan2(V.x,V.z)-(ee-u)/A*Mt})}if(!["star","bell"].includes(_))return;const Y=_==="star"?Ho(y):Go(T);return Y.position.copy(B.worldToLocal(O.clone().addScaledVector(N,_==="bell"?.54:0))),_==="star"&&Math.abs(N.y)<.92&&Y.quaternion.setFromUnitVectors(new At(0,0,1),N.clone().transformDirection(B.matrixWorld.clone().invert())),R(B,_,Y)}function S(){if(g)return;g=!0,p(f,u,m),p(a,m,L-.7);for(const[N,F]of[["booster/gridfin_1",[4.005,-.25,0]],["booster/gridfin_2",[-4.005,-.25,0]],["ship/flap_aft_L",[-3.62,.04,0]],["ship/flap_fwd_R",[3.42,-.78,-.48]]]){const B=Go(T);B.position.fromArray(F),R(w[N],"bell",B)}const _=Ho(y),O=w["ship/nose"];O.geometry.computeBoundingBox(),_.position.y=O.position.y+O.geometry.boundingBox.max.y*O.scale.y-.045;for(const N of _.children)N.position.y+=.165;_.userData.fitted=!0,R(a,"star",_),s.value=1.32}function D(_){if(!(_!=="maxq"||b.tear.value>=0)){b.tear.value=0,i.updateWorldMatrix(!0,!0);for(const O of n){if(O.spiral)continue;const N=i.worldToLocal(O.object.getWorldPosition(new At));O.delay=.045+.012*Math.max(0,124-N.y)+.043*(1+Math.sin(O.seed))}}}function q(_,O,N){const{object:F,seed:B,type:Y}=_,V=Y==="star";_.time<0&&(i.attach(F),_.origin=F.position.clone(),_.attitude=F.quaternion.clone(),_.radial=V?new At(-.74,0,-.67):_.origin.clone().setY(0).normalize(),_.spin=new At(.54+.3*Math.sin(B),.32,Math.cos(B)).normalize(),_.size=F.scale.clone()),_.time=O;const ee=(V?6.45:4.4)*(1-Math.exp(-O*2.36)),X=O*(V?2.7:2.1)+O*O*(V?12.4:14.9);return F.position.copy(_.origin).addScaledVector(_.radial,ee+O*(V?2.4:4.4)),F.position.y-=X,F.position.z+=O*(V?-1.5:2.8*Math.sin(B)),F.quaternion.copy(_.attitude),F.rotateOnAxis(_.spin,O*(N?.48:V?1.28+2.34*ae.smoothstep(O,.33,1.21):4.53)),F.scale.copy(_.size).multiplyScalar(1-ae.smoothstep(O,2.9,3.62)),O>=3.62}function j(_){var N,F;if(!n.length)return;const O=b.clock.value+=(N=o.settings)!=null&&N.call(o).reducedMotion?_*.14:_;b.tear.value>=0&&(b.tear.value+=_,b.tear.value>2&&(s.value=0));for(let B=n.length-1;B>=0;B--){const Y=n[B],{object:V,seed:ee,type:X}=Y;let te=!1;if(Y.spiral?te=b.tear.value>4.4:Y.delay!=null&&b.tear.value>=Y.delay?te=q(Y,b.tear.value-Y.delay,(F=o.settings)==null?void 0:F.call(o).reducedMotion):X==="bell"&&(V.rotation.z=.073*Math.sin(O*2.16+ee)+(V.userData.swing||0)),X==="star"&&V.userData.fitted){const he=1-ae.smoothstep(Y.time,0,.24);d.value=V.visible&&!te?V.scale.y*he:0}te&&(Vo(V),n.splice(B,1))}}function E(){for(const _ of n)Vo(_.object);n.length=0,g=!1,b.tear.value=-1,s.value=0,d.value=0,x.clearRect(0,0,v.width,v.height),M.value.needsUpdate=!0}return{place:C,dress:S,detach:D,update:j,clear:E,dispose:E,get count(){return n.length},setIllumination(_){s.value=1.32*ae.clamp(_,0,1)},setTwinkle(_){b.twinkle.value=ae.clamp(_,0,1)}}}const ms=`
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
`,gs=`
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
`,vs=`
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
`;function Xo(t){const o=document.createElement("canvas");o.width=512,o.height=112;const e=o.getContext("2d");e.fillStyle="#fff",e.font="900 63px sans-serif";for(const[i,a]of[..."SPACEX"].entries())e.fillText(a,13+i*50,64);e.fillRect(325,15,4,50),e.font="bold 53px monospace",e.fillText(t,360,62);for(let i=0;i<156;i++)Math.sin(i*7.766)>.08&&e.fillRect(15+i*3,80,2,13);return new _t(o)}function xs(t,o,e){t.customProgramCacheKey=()=>"vehicle-machined",t.onBeforeCompile=i=>{i.uniforms.sheet={value:o},i.uniforms.engineBell={value:e},i.vertexShader=`varying vec3 bell;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bell=position;`),i.fragmentShader=`uniform bool engineBell; uniform sampler2D sheet; varying vec3 bell;
`+i.fragmentShader.replace("#include <metalnessmap_fragment>",`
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
    `)}}function bs(t,o,e,i){t.wrapS=t.wrapT=io,t.anisotropy=o.quality==="low"?1:4;const a={value:0},f={value:new ht},w={value:0},m=document.createElement("canvas");m.width=256,m.height=1024;const n=new _t(m);n.wrapS=io;const s={shine:w,lampField:{value:n},totalHeight:{value:e.userData.height+i.userData.height},bulbClock:{value:0},tear:{value:-1},twinkle:{value:.54},tipGlow:{value:0}},M=new Set,l={value:0},y={},z=[Xo("B22"),Xo("S42")];function k(d){const{kind:b,albedo:u,seam:A=0}=d.userData,h=d.parent===i,P=b==="panel",L=d.parent.userData;if(b==="hardware"||b==="engine"){if(y[b])return y[b];const x=new Ct({color:16777215,vertexColors:!0,roughness:b==="engine"?.43:.34,metalness:.82,side:St});return M.add(x),xs(x,t,b==="engine"),y[b]=x}const v=new ua({vertexColors:P,metalness:.958,roughness:.28,side:St,anisotropy:0});if(M.add(v),v.defines={...v.defines},h&&(v.defines.UPPER=1),P&&(v.defines.PANEL=1),b==="nose"&&(v.defines.NOSE=1),!P){const x=new Ao(new Float32Array(4*d.geometry.attributes.position.count),4),c=u||[.65,.66,.68];for(let T=0;T<x.count;T++)x.setXYZW(T,c[0],c[1],c[2],A/360);d.geometry.setAttribute("course",x)}return v.customProgramCacheKey=()=>"vehicle-sheet",v.onBeforeCompile=x=>{Object.assign(x.uniforms,{sheet:{value:t},stencil:{value:z[Number(h)]},heat:a,fillLevel:f,padLight:l,...s,radius:{value:L.radius},relief:{value:L.tileRise},stencilH:{value:L.stencilHeight},stageOffset:{value:h?e.userData.height:0},tileWidth:{value:L.tile},boundary:{value:new To(...L.limits)},flapCover:{value:!!d.userData.cover},pitch:{value:L.pitch},start:{value:h?0:e.getObjectByName("booster/ring_00").userData.base},tank:{value:new ce(...L.tank)}}),x.vertexShader=(P?"":`attribute vec4 course; varying vec4 plate;
`)+`varying vec3 hull; varying vec3 vObjectNormal; varying vec2 cylinder;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(P?"":"plate=course; ")+"hull=position; vObjectNormal=normal; cylinder=uv;"),x.fragmentShader=`uniform mat4 modelMatrix;
`+ms+x.fragmentShader.replace("#include <normal_fragment_maps>",(P?"":gs)+(h?vs:"")).replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          // The stand's spotlights also illuminate nearby dark structural
          // steel. Give rolled metal a narrower, cooler direct return.
          float coated=metalnessFactor*padLight;
          reflectedLight.directSpecular*=mix(vec3(1.),vec3(.037,.045,.056),coated);
          reflectedLight.indirectSpecular*=mix(1.,.68,coated);
        `)},v}return{materialFor:k,heat:a,frost:f,lighting:s,padLight:l,dispose(){n.dispose(),M.forEach(d=>d.dispose()),t.dispose(),z.forEach(d=>d.dispose())}}}const bt=t=>ae.clamp(Number(t)||0,0,1),ys=new ce(0,1,0),ws=t=>new ce().fromArray(t),Ms=t=>new ce(0,0,1).applyAxisAngle(ys,ae.degToRad(t));async function Ta(t,{lod:o="high"}={}){const e=o==="low"||o==="far",i=r=>t.asset("spacex/vehicle/"+r),[a,f,w]=await Promise.all([new Mo().setMeshoptDecoder(zo).loadAsync(i(e?"starship-lod.glb":"starship.glb")),new ga().loadAsync(i("steel-"+(e||t.quality==="low"?1024:2048)+".webp")),new Mo().setMeshoptDecoder(zo).loadAsync(t.asset("spacex/collar.glb")).then(({scene:r})=>r.getObjectByName("Stringers")).catch(r=>console.warn("Booster stringers unavailable",r))]),m=a.scene;m.name="starship";const n=m.getObjectByName("booster"),s=m.getObjectByName("ship"),M=Object.create(null),l=bs(f,t,n,s),y=new Map,z=new Set,k=new Set,d=[];m.traverse(r=>{if(!r.isMesh)return;const C=r.userData.name||r.name;r.name=C,M[C]=r;const S=r.userData;z.add(r.material),k.add(r.geometry),r.material=l.materialFor(r);const D=r.position.clone(),q=S.hinge?ws(S.hinge):Ms(S.azimuth||0),j=D.clone().setY(0).normalize();if(j.lengthSq()||j.copy(q),y.set(r,{pos:D,axis:q,direction:j,rest:r.quaternion.clone()}),S.kind==="engine"){const E=Number(C.split("_").pop())+(r.parent===s?33:0);d[E]=r}}),w&&(z.add(w.material),k.add(w.geometry),w.material=M["booster/hsr"].material,n.add(w)),z.forEach(r=>r.dispose());const b=s.position.y,u=[0,1,2].map(r=>M["booster/gridfin_"+r]),A={fwdL:"fwd_L",fwdR:"fwd_R",aftL:"aft_L",aftR:"aft_R"},h=(r,C)=>{const{rest:S,axis:D}=y.get(r);r.quaternion.setFromAxisAngle(D,C).multiply(S)};let P=0,L=0;const v=M["ship/payload_door"],x=new ce,c=v.position.clone();function T(r){const[C,S,D]=v.userData.track,q=ae.smootherstep(bt(r),0,.42),j=ae.smootherstep(bt(r),.32,1);v.rotation.x=-D*q,x.set(0,S*j,C*q),v.position.copy(c).add(x)}function g(r,{mode:C="radial"}={}){r=bt(r),w&&(w.visible=r<.014);const S=C==="axial";L=(S?49:30)*ae.smootherstep(r,0,.91),s.position.y=b+P+L;for(const[D,{pos:q,direction:j}]of y){const E=D.userData,_=D.parent===s,O=q.y/D.parent.userData.height,N=.23*(1-O)+.095*(1+j.x),F=ae.smootherstep(r,N,1),B=D.position.copy(q);if(!F)continue;const Y=E.kind==="barrel"||E.kind==="nose";if(E.kind==="engine"){const V=Math.hypot(q.x,q.z);B.addScaledVector(j,F*V*(S?.46:2.75)),B.y-=F*((S?17:10)-V*1.22)}else if(Y)B.y+=F*(O*(S?24:10)+(E.kind==="nose"?5:0));else if(/shield|conduits|hsr/.test(D.name))B.y+=F*(D.name.endsWith("hsr")?S?29:15:D.name.endsWith("shield")?-4:-1);else{const V=E.kind==="panel"?17:E.kind==="door"?13:8;B.addScaledVector(j,(S?.47:1)*V*F),B.y+=F*(O*(S?23:10)+(_&&E.forward?4:0))}}c.copy(v.position),v.position.add(x),m.updateWorldMatrix(!0,!0)}let R=!1;const p={group:m,booster:n,ship:s,parts:M,engines:d,lod:o,texture:f,setFrost(r,C){l.frost.value.set(bt(r),bt(C))},setHeat(r){l.heat.value=bt(r)},setPadLight(r){l.padLight.value=r},setFlaps(r){for(const[C,S]of Object.entries(A))if(Number.isFinite(r[C])){const D=M["ship/flap_"+S];h(D,r[C]*D.userData.side)}},setGridFins(r){u.forEach((C,S)=>{Number.isFinite(r[S])&&h(C,r[S])})},setEngineGimbal(r,C,S){const D=d[r];return D!=null&&D.userData.tvc?(D.quaternion.setFromEuler(new pa(C,0,S)).multiply(y.get(D).rest),!0):!1},openPayloadDoor:T,separate(r){P=27*bt(r)**2,s.position.y=b+P+L},explode:g,update(r){R||(p.decorations.update(r),p.decals.update(r))},dispose(){R||(R=!0,p.decorations.dispose(),p.decals.dispose(),m.removeFromParent(),l.dispose(),k.forEach(r=>r.dispose()),y.clear())}};return m.updateWorldMatrix(!0,!0),p.decals=ps(p,t),p.decorations=hs(p,t,l.lighting),p}const li=Object.freeze(Object.defineProperty({__proto__:null,createStarship:Ta},Symbol.toStringTag,{value:"Module"}));function Da(t,o,e){e.updateMatrixWorld(),e.coordinateSystem!==t.coordinateSystem&&(e.coordinateSystem=t.coordinateSystem,e.updateCoordinateSystem()),o.updateMatrixWorld();const i=new Ye,a=e.children.map(s=>new ba().setFromProjectionMatrix(i.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse))),f=new Ue;o.traverseVisible(s=>{!e.layers.test(s.layers)||!(s.isMesh||s.isLine||s.isPoints||s.isSprite)||(!s.frustumCulled||a.some(M=>s.isSprite?M.intersectsSprite(s):M.intersectsObject(s)))&&f.children.push(s)});const w=t.getRenderTarget(),m=t.getActiveCubeFace(),n=t.getActiveMipmapLevel();try{t.setRenderTarget(e.renderTarget,0),t.compile(f,e.children[0],o)}finally{t.setRenderTarget(w,m,n)}}function zs(t){const o=t.renderer,e=new va(t.quality==="low"?64:128,{type:Ht}),i=new xa(.1,175,e),a=new Za(o),f=new Map,w={a:{value:null},b:{value:null},phase:{value:0}},m=new ve(new je(2,2),new Pe({uniforms:w,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D a,b; uniform float phase; void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),phase);}"}));m.frustumCulled=!1;const n=new Do;let s;function M(y,z,k){if(!f.has(y)){k?i.position.copy(k):i.position.setScalar(0),y==="hangar"&&t.quality==="low"&&Da(o,z,i),i.update(o,z);const d=a.fromCubemap(e.texture);d.texture.name="Gulf / "+y,f.set(y,d)}return f.get(y).texture}function l(y,z,k){if(s&&w.a.value===y&&w.b.value===z&&w.phase.value===k)return s.texture;s||(s=new Lo(y.image.width,y.image.height,{type:Ht,depthBuffer:!1}),s.texture.mapping=Ka);const d=o.getRenderTarget();w.a.value=y,w.b.value=z,w.phase.value=k;try{o.setRenderTarget(s),o.render(m,n)}finally{o.setRenderTarget(d)}return s.texture}return{take:M,dissolve:l,has:y=>f.has(y),dispose(){for(const y of f.values())y.dispose();e.dispose(),a.dispose(),s==null||s.dispose(),m.geometry.dispose(),m.material.dispose()}}}function ks(t,o,e,i){let a,f,w=0;const m=new ce(10,1.25,-119);return{prepare(n,s,M){if(w>=6||!o.visible)return;const l=Math.abs(s.position.z+119)<=20;if(!l&&s.position.z>-2e3)return;const y=t.renderer;if(!a){const P=t.profile.post&&y.extensions.has("EXT_color_buffer_float");a=new va(P?256:128,{type:P?Ht:Ja,generateMipmaps:!0,minFilter:_o,magFilter:Ro}),f=new xa(.18,440,a),f.position.copy(m),f.updateMatrixWorld(),f.coordinateSystem=y.coordinateSystem,f.updateCoordinateSystem()}const z=e.visible,k=M.value,d=y.getRenderTarget(),b=y.getActiveCubeFace(),u=y.getActiveMipmapLevel(),A=y.shadowMap.autoUpdate,h=y.shadowMap.needsUpdate;y.shadowMap.autoUpdate=y.shadowMap.needsUpdate=!1,M.value=0,o.visible=e.visible=!1;try{w===0&&t.quality==="low"&&Da(y,n,f);do a.texture.generateMipmaps=w===5,y.setRenderTarget(a,w),y.render(n,f.children[w]),w++;while((l||!t.profile.post)&&w<6);w===6&&(i.street.value=a.texture,i.hasStreet.value=1)}finally{y.setRenderTarget(d,b,u),y.shadowMap.autoUpdate=A,y.shadowMap.needsUpdate=h,o.visible=!0,e.visible=z,M.value=k}},dispose(){a==null||a.dispose()}}}const Ss=`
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
  }`,se=ae.lerp,dt=t=>ae.clamp(t,0,1),be=(t,o,e)=>ae.smoothstep(t,o,e),ke=-2.015,De=2.094,Kt=[{x:-1.405,r:.369,well:.407},{x:1.405,r:.407,well:.452}],Yo=.089,rt=0,$o=1,Ne=2,We=3,qe=4,Qo=5,Zo=6,As=7,Je=8,Ko=9,Ps=10,yt=11,wt=[[ke,.897,.665,.598,.67],[-1.962,.932,.701,.642,.68],[-1.75,.98,.805,.774,.718],[-1.44,.996,.882,.865,.751],[-1.17,.982,.906,.908,.766],[-1.055,.971,.915,.947,.767],[-.68,.945,.934,1.179,.724],[-.34,.94,.951,1.37,.678],[-.115,.942,.965,1.432,.665],[.2,.953,.985,1.45,.661],[.56,.976,1.009,1.41,.675],[.92,.997,1.029,1.338,.698],[1.26,1.009,1.041,1.245,.728],[1.58,1.008,1.041,1.155,.766],[1.916,.97,1.028,1.068,.816],[De,.925,1.013,1.018,.857]];function lt(t,o){let e=1;for(;e<wt.length-1&&t>wt[e][0];)e++;const i=wt[Math.max(0,e-2)],a=wt[e-1],f=wt[e],w=wt[Math.min(wt.length-1,e+1)],m=f[0]-a[0],n=dt((t-a[0])/m),s=(f[o]-i[o])/(f[0]-i[0])*m,M=(w[o]-a[o])/(w[0]-a[0])*m;return se(a[o],f[o],n*n*(3-2*n))+n*(1-n)*((1-n)*s-n*M)}function Jo(t){const o=[],e=[],i=[],a=(g,R)=>Array.from({length:g+1},(p,r)=>R(r/g));function f(g,R,p,r){const C=Array.isArray(R)?R.length-1:R,S=Array.isArray(p)?p.length-1:p,D=o.length/3;for(let q=0;q<=C;q++)for(let j=0;j<=S;j++){const E=Array.isArray(R)?R[q]:q/C,_=Array.isArray(p)?p[j]:j/S;if(o.push(...r(E,_)),e.push(g),q&&j){const O=D+q*(S+1)+j,N=O-S-1;i.push(N-1,N,O,N-1,O,O-1)}}}const w=t?64:16,m=t?80:20,n=(g,R,p)=>f(g,R,1,(r,C)=>p(r)[C]),s=(g,R)=>g+(g===ke?-.197:Yo)*(1-Math.pow(Math.abs(R),4)),M=g=>lt(g,2),l=g=>.301-.055*(1-be(g,ke,-1.83))+.068*be(g,-1.05,1.17)+.107*be(g,1.04,De),y=g=>.141+.058*be(g,-.31,De)+.081*be(g,1.8,De),z=(g,R)=>(g<0?.061:-.045)*(1-be(R,y(g),l(g)+.14)),k=(g,R)=>{const p=1-be(Math.abs(Math.abs(g)-1.405),.08,.84),r=be(g,ke,ke+.21)*(1-be(g,De-.16,De)),C=-.046*(1-R)**2+(.022-.009*p)*Math.sin(Math.PI*R)+.0135*Math.sin(2*Math.PI*R)*(1-.8*p);return lt(g,1)+r*C-.016*(1-r)*(1-R)},d=(g,R)=>k(g,dt((R-l(g))/(M(g)-l(g)))),b=(g,R,p,r=0)=>{const C=be(g,ke,ke+.16)*(1-be(g,De-.16,De)),S=1-dt((R-y(g))/(l(g)-y(g)));return[g+(1-C)*z(g,R),R,p*(d(g,R)-(.022+.032*C)*S*S+r)]},u=-1.09,A=-.053,h=g=>se(.532,.72,dt((g-ke)/(u-ke))),P=(g,R,p)=>{const r=R<.72?R/.72:(R-.72)/.28,C=lt(g,1),S=M(g),D=lt(g,3),q=lt(g,4),j=be(g,-1.17,-.48)*(1-be(g,1.22,1.91)),E=D-.036*j+.006,_=R<.72?se(D,E,r*r):se(E,S,r)+(.009+.017*j)*Math.sin(r*Math.PI),O=R<.72?q*r:se(q,C,r),N=se(D,S,(O/C)**4),F=h(g),Y=be(g,ke,-1.72)*(1-be(g,-1.41,u))*(.036*be(R,F-.04,F+.075)*(1-be(R,F+.075,1))-.012*be(R,.25,F)*(1-be(R,F,F+.06))),V=-.197*(1-(O/lt(ke,1))**4)*(1-dt((g-ke)/.74))**4+Yo*(1-(O/lt(De,1))**4)*dt((g-1.48)/(De-1.48))**4;return[g+V,se(N,_,be(g,ke,-1.36)*(1-be(g,1.6,De)))+Y,p*O]},[L,v]=Kt,x=[[ke,L.x-L.well],[L.x+L.well,v.x-v.well],[v.x+v.well,De]],c=[];for(const[g,[R,p]]of x.entries()){const r=t?g===1?32:11:g===1?9:3;if(c.push(...a(r,C=>[se(R,p,C),l(se(R,p,C))])),g<Kt.length){const{x:C,r:S,well:D}=Kt[g];c.push(...a(t?48:13,q=>{const j=Math.PI*q,E=C-D*Math.cos(j);return[E,Math.max(l(E),S+D*Math.sin(j))]}))}}for(const g of[-1,1]){f(rt,c,t?16:4,([p,r],C)=>b(p,se(r,M(p),C),g));for(const[p,r]of x){f(Ne,t?20:5,6,(C,S)=>{const D=se(p,r,C);return b(D,se(y(D),l(D),S),g)});for(const C of[p,r])C!==ke&&C!==De&&f(Ne,1,6,(S,D)=>{const q=b(C,se(y(C),l(C),D),g);return q[2]=se(g*.659,q[2],S),q});t&&n(Je,30,C=>[0,1].map(S=>{const D=se(p,r,C);return b(D,l(D)+.006*S,g,.002)}))}for(const p of[!1,!0])f(rt,t?32:7,t?14:4,(r,C)=>{const S=se(ke,u,r),D=h(S);return P(S,p?se(D,1,C):D*C,g)});for(const[p,r,C]of[[u,A,$o],[A,De,rt]]){const S=(t?27:7)*(r===De?2:1);f(C,S,t?14:4,(D,q)=>P(se(p,r,D),.72*q,g)),f(rt,S,t?10:3,(D,q)=>P(se(p,r,D),.72+.28*q,g))}const R=(p,r,C=.007)=>{const S=se(-.965,1.19,p),D=dt((S-.52)/.67),q=1-dt((S+.965)/.235),j=.107+.14*D**2+.829*q**3,E=.951-.163*be(S,-.84,.67)-.54*(.5*D+.5*D**2),_=P(S,.72+.28*se(j,E,r),g);return _[1]+=C*.63,_[2]+=C*g,_};if(f($o,w,t?6:2,(p,r)=>R(p,r)),t){for(const p of[0,1])n(Je,w,r=>[0,1].map(C=>R(r,p+(p?1:-1)*C*.043,.01)));n(As,w,p=>[0,1].map(r=>R(p,1.043+r*.016,.012))),n(Ne,12,p=>[0,1].map(r=>R(.733-.045*p+r*.022,p,.012))),n(Je,30,p=>[0,1].map(r=>{const C=P(se(u,A,p),.72+.013*r,g);return C[1]+=.004,C}));for(const p of[u,A])n(Je,20,r=>[0,1].map(C=>{const S=P(p+(C-.5)*.017,r*.72,g);return S[1]+=.004,S}));for(const p of[-1,1])n(yt,36,r=>[0,1].map(C=>{const S=(p<0?-.93+.037*r:.342+.195*r+.016*Math.sin(r*Math.PI))+C*.014;return b(S,se(l(S),M(S)+.005,r),g,.005)})),n(yt,8,r=>[0,1].map(C=>{const S=(p<0?-.893:.537)+C*.014,D=P(S,.72+.28*se(p<0?.927:.756,1,r),g);return D[1]+=.003,D[2]+=.005*g,D}));n(Ko,8,p=>[0,1].map(r=>b(-1.881+.03*p+.011*r,.318+.185*p,g,.0035))),n(Zo,8,p=>[0,1].map(r=>{const C=se(2.002,De,p);return b(C,l(C)+.013+.013*r,g,.004)})),n(Ne,8,p=>[0,1].map(r=>b(-1.031+.097*p,.808+.033*r+.009*p,g,.006))),n(yt,8,p=>[0,1].map(r=>b(-1.025+.077*p,.816+.014*r+.01*p,g,.007))),n(yt,32,p=>[0,1].map(r=>{const C=se(ke,u,p),S=P(C,h(C)-r*.014,g);return S[1]+=.002+.006*r,S})),n(yt,10,p=>[0,1].map(r=>{const C=se(ke,-1.596,p);return b(C,.653+.159*p+.009*r,g,.004)}))}for(const{x:p,r,well:C}of Kt){const S=(E,_,O)=>[p+E*Math.cos(_),r+E*Math.sin(_),g*O],D=(E,_,O)=>{const N=E*Math.PI,F=p+_*Math.cos(N);return b(F,Math.max(l(F),r+_*Math.sin(N)),g,O)};n(rt,m,E=>[D(E,C-.001,-.003),D(E,C+.011,.001)]),n(Ne,m,E=>[D(E,C-.011,-.012),D(E,C+.001,-.002)]),f(Je,m,1,(E,_)=>S(_*(C+.008),E*Math.PI,.715)),n(Je,m,E=>[S(C-.011,E*Math.PI,.71),D(E,C-.011,-.011)]);for(const E of[p-C,p+C])l(E)<r&&f(Je,1,1,(_,O)=>[E,se(l(E),r,O),g*se(.71,d(E,se(l(E),r,O)),_)]);const q=t?[[0,.727,Ne],[.342,.727,We],[.362,.743,We],[.372,.768,We],[.375,.799,We],[.375,.904,We],[.371,.931,We],[.361,.948,We],[.349,.959,We],[.341,.958,We],[.338,.955,Ne],[.337,.962,qe],[.332,.97,qe],[.327,.972,qe],[.321,.971,qe],[.316,.973,qe],[.258,.977,qe],[.254,.976,qe],[.251,.974,qe],[.035,.983,qe],[.01,.984,qe],[0,.984,qe]]:[[0,.728,Ne],[.375,.728,We],[.375,.948,We],[.337,.961,We],[.332,.972,qe],[.254,.976,qe],[.035,.983,qe],[0,.984,qe]],j=(E,_,O)=>{const N=S(_*r/.369,E*2*Math.PI,O);return N[1]=Math.max(1e-4,N[1]),N};for(let E=1;E<q.length;E++){const[_,O]=q[E-1],[N,F,B]=q[E];n(B,m,Y=>[j(Y,_,O),j(Y,N,F)])}}}for(const g of[!0,!1]){const R=g?ke:De,p=S=>g?.56+.076*Math.abs(S)**3:.91+.017*Math.abs(S)**2,r=(S,D,q=0)=>{const j=b(R,D,1);return[j[0]+s(R,S)-R+(g?-1:1)*q,D,j[2]*S]},C=(S,D,q,j,E,_=0,O=w,N=1)=>f(S,O,N,(F,B)=>{const Y=se(D,q,F);return r(Y,se(j(Y),E(Y),B),_)});if(C(Ne,-1,1,()=>y(R),()=>l(R),0,w,6),C(rt,-1,1,()=>l(R),S=>p(S)-.022,0,w,t?9:3),C(rt,-1,1,S=>p(S)-.022,S=>p(S)+.022),C(rt,-1,1,S=>p(S)+.022,S=>se(lt(R,3),M(R),Math.abs(S)**4)+.001),C(Je,-1,1,S=>p(S)-.022-.025*be(Math.abs(S),.69,.95),S=>p(S)+.021,.006),C(g?Qo:Zo,-.976,.976,S=>p(S)-.006,S=>p(S)+.01,.009),g){f(Ne,w,6,(S,D)=>r((S*2-1)*se(.756,.666,D),se(.202,.303,D),.011)),C(yt,-.756,.756,()=>.194,()=>.203,.013);for(const S of[-1,1]){for(let D=0;D<5;D++)C(Qo,S*(.755+D*.04),S*(.789+D*.04),q=>p(q)-.032,q=>p(q)-.012,.011,4);C(Ko,S*.96,S*.98,D=>p(D)-.033,D=>p(D)+.005,.011,4)}if(t)for(let S=0;S<4;S++)C(yt,-.659,.659,()=>.218+S*.022,()=>.223+S*.022,.014)}if(t){let q=function(j,E,_){for(let O=0;O<j.length;O++)for(let N=0;N<15;N++)if(D[j[O]][N]==="1"){const F=O*4-2*j.length+.5;f(Je,1,1,(B,Y)=>r((g?1:-1)*(F+N%3+B)*E,S+_-(Math.floor(N/3)+Y)*E*1.52,.026))}};const S=g?.456:.62;f(Ne,8,1,(j,E)=>r((j-.5)*.376,S+(E-.5)*.16,.015)),f(Ps,8,1,(j,E)=>r((j-.5)*.358,S+(E-.5)*.148,.022));const D={T:"111010010010010",X:"101101010101101","-":"000000111000000",2:"111001111100111",0:"111101101101111",6:"111100111101111",E:"111100110100111",A:"010101111101101",S:"111100111001111"};q("TX-2026",.011,.026),q("TEXAS",.004,.065)}f(Ne,w,1,(S,D)=>{const q=r(2*S-1,y(R));return[se(R+z(R,y(R)),q[0],D),q[1],q[2]]})}f(Ne,t?48:12,1,(g,R)=>{const p=se(ke,De,g);return[b(p,y(p),1)[0],y(p),(R-.5)*1.366]});for(const[g,R]of x)for(const p of[-1,1])f(Ne,t?20:5,1,(r,C)=>{const S=se(g,R,r),D=b(S,y(S),p);return[D[0],D[1],se(p*.683,D[2],C)]});const T=new it;return T.setAttribute("position",new Ge(o,3)),T.setAttribute("finish",new Ge(e,1)),T.setIndex(i),T.computeVertexNormals(),T}const Cs=`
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
  }`;function Ts(t,o,e){const i={street:{value:null},hasStreet:{value:0}},a=new Pe({side:St,vertexShader:Cs,fragmentShader:Ss,uniforms:i}),f=new ve(Jo(!0),a);f.name="Cybercab • service road",o.add(f);const w=new Tt(Jo(!1),a,15);w.name="Cybercab • staff lot";const m=new Ye;for(let n=0;n<15;n++)w.setMatrixAt(n,m.makeRotationY(n%4===1?Math.PI+.14:.14).setPosition(-207+14*n+3,0,-62));return t.add(w),ks(e,o,w,i)}const G=(t=0,o=0,e=0)=>new ce(t,o,e),et=2*Math.PI,zt=ae.clamp;function nt(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296}function Fe(t,o,e=0,i=0,a=0){const f=new Ue;return f.name=o,f.position.set(e,i,a),t.add(f),f}function Ds(t,o){const e={box:new ts,rod:new kt(1,1,1,o?5:8,1,!0),drum:new kt(1,1,1,o?16:36),cap:new Co(1,o?12:28,o?6:12),scrub:new es(1,0),cone:new kt(.1,1,1,6)},i=[],a=[],f=new ma,w=G(0,1,0),m=G(),n=nt(142);function s(z,k=0){const d=new Map;function b(x,c,T,g,R,p,r,C,S,D="steel"){const q=x+D;d.has(q)||d.set(q,{shape:x,mat:D,items:[]}),f.position.set(T,g,R),f.scale.set(p,r,C),S!=null&&S.isQuaternion?f.quaternion.copy(S):Array.isArray(S)?f.rotation.set(...S):f.rotation.set(0,S||0,0),f.updateMatrix(),d.get(q).items.push([f.matrix.clone(),new Qe(c).multiplyScalar(.91+n()*.16)])}function u(...x){b("box",...x)}function A(x,c,T,g,R,p,r,C){b("drum",x,c,T,g,R,p,R,C,r)}function h(x,c,T,g=.1,R="rod",p){m.subVectors(T,c);const r=m.length();if(r<1e-4)return;const C=new Bt().setFromUnitVectors(w,m.normalize());b(R,x,(c.x+T.x)/2,(c.y+T.y)/2,(c.z+T.z)/2,g,r,g,C,p)}function P(x,c,...T){for(let g=1;g<T.length;g++)h(x,G(...T[g-1]),G(...T[g]),c)}function L(x,c,T=1.05,g=12166007){const R=Math.ceil(x.distanceTo(c)/2.25);for(let p=0;p<=R;p++){const r=x.clone().lerp(c,p/R);u(g,r.x,r.y+T/2,r.z,.062,T,.062)}for(const p of[.51*T,T])h(g,x.clone().addScaledVector(w,p),c.clone().addScaledVector(w,p),.034)}function v(){for(const{shape:x,mat:c,items:T}of d.values()){const g=new Tt(e[x],t[c],T.length);g.name=z.name+" / "+x+" "+c,T.forEach(([R,p],r)=>{g.setMatrixAt(r,R),g.setColorAt(r,p)}),g.castShadow=!k&&c!=="lamp",g.receiveShadow=c!=="lamp",z.add(g),k&&i.push({mesh:g,range:k})}d.clear()}return{box:u,rod:h,pipe:P,drum:A,part:b,rail:L,finish:v}}function M(z,k,d,b=1,u=0){a.push({x:z,y:k,z:d,size:b,kind:u})}function l(z,k=!1){for(const{mesh:d,range:b}of i){if(k){d.visible=!1;continue}let u=d.parent;for(m.set(0,0,0);u;)m.add(u.position),u=u.parent;d.visible=m.distanceTo(z.position)<b}}return{batch:s,lamp:M,lamps:a,low:o,lod:l,detail:(z,k)=>i.push({mesh:z,range:k}),materials:t,dispose(){Object.values(e).forEach(z=>z.dispose())}}}function Ls(){const o=new Uint8Array(1048576),e=nt(190871),i=Float32Array.from({length:512*512},e);function a(w,m,n){let s=w/n,M=m/n;const l=s|0,y=M|0,z=512/n-1;s-=l,M-=y,s=s*s*(3-2*s),M=M*M*(3-2*M);const k=y*512,d=(y+1&z)*512,b=l+1&z;return((1-s)*i[k+l]+s*i[k+b])*(1-M)+M*((1-s)*i[d+l]+s*i[d+b])}for(let w=0;w<512;w++)for(let m=0;m<512;m++){const n=(m+w*512)*4;o[n]=255*i[n/4],o[n+1]=255*a(m,w,8),o[n+2]=255*(.45*a(m,w,32)+.26*a(m,w,16)+.15*a(m,w,8)+.09*a(m,w,4)+.05*a(m,w,2)),o[n+3]=255*a(m,w,2)}const f=new wa(o,512,512);return f.wrapS=f.wrapT=io,f.generateMipmaps=!0,f.minFilter=_o,f.magFilter=Ro,f.needsUpdate=!0,f}const ea={blue:[[.86,-.095,.5],1850468,6848157,16758917,.29,.39,.83,4806512,.27],dawn:[[.86,.036,.5],4750248,16759436,16768187,2.85,.94,.22,8423321,1.19],day:[[.58,.79,-.35],3301783,12899546,16774108,3.55,.89,0,8427946,.41],dusk:[[-.91,.079,.41],3422560,16484450,16755828,1.98,.46,.87,6053492,1.7],night:[[.86,-.29,.5],527640,2500916,10205427,.14,.065,1,1911096,.004]},Vt=`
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
`,Rs=Vt+`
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
}`;function _s(t,o){const e=Ls(),{renderer:i}=t,a={};for(const c of["solar","shore","zenith","sunlight","airTint","clockTime","cloudTime","sunPower","workLight","haze","night","capture","field"])a[c]={value:0};a.field.value=e;const f=new ve(new Co(1,32,16),new Pe({side:os,depthWrite:!1,uniforms:a,vertexShader:`varying vec3 ray;
    void main(){ray=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;}`,fragmentShader:Rs}));f.name="Gulf sky",f.frustumCulled=!1,f.renderOrder=50,o.add(f);const w=new Fo,m=new ya(13097197,9012346);w.castShadow=t.profile.shadows,w.shadow.mapSize.setScalar(Math.min(2048,t.profile.shadowMap)),Object.assign(w.shadow.camera,{left:-130,right:130,bottom:-130,top:130,near:10,far:610}),w.shadow.camera.updateProjectionMatrix(),w.shadow.normalBias=.19,w.shadow.bias=-23e-5,w.shadow.autoUpdate=!1,w.target.position.set(-38,53,0),o.add(m,w,w.target);const n=[];function s(c,T,g,R,p,r){const C=new as(14675455,0,175,r,.83,2);C.position.set(c,T,g),C.target.position.set(0,R,0),o.add(C,C.target),n.push({light:C,power:p})}s(29,23,-35,103,12600,.39),t.quality!=="low"&&s(-18.86,59,-7.26,42,1350,.56);const M=G(),l=zs(t),y=new jo;y.add(f.clone());let z,k,d,b;function u(c){c!==k&&(k&&k.environment===z&&(k.environment=d),k=c,k&&(d=k.environment,k.environment=z))}const A=Object.fromEntries(Object.entries(ea).map(([c,[T,g,R,p,r,C,S,D,q]])=>[c,{solar:G(...T).normalize(),shore:new Qe(R),zenith:new Qe(g),sunlight:new Qe(p),airTint:new Qe(D),sunPower:r,workLight:S,haze:q,night:c==="night"?1:c==="blue"?.55:0,ambient:C}]));for(const c of["solar","shore","zenith","sunlight","airTint"])a[c].value=A.night[c].clone();function h(c,T=c,g=0){for(const R of["solar","shore","zenith","sunlight","airTint"])a[R].value.copy(c[R]).lerp(T[R],g);a.solar.value.normalize();for(const R of["sunPower","workLight","haze","night"])a[R].value=ae.lerp(c[R],T[R],g);m.intensity=ae.lerp(c.ambient,T.ambient,g)}function P(c){l.has(c)||h(A[c]||A.dawn),a.capture.value=c==="space"?2:1;try{return l.take(c,y)}finally{a.capture.value=0}}function L(c){const T=ae.clamp(c,0,1),g=P("space");return T<=0?g:l.dissolve(g,P("dawn"),T)}function v(c){if(b===c)return!1;b=c;let T=c,g=c,R=0;if(typeof c=="number"){const S=ae.clamp(c,0,1);T=S<.6?"night":"blue",g=S<.6?"blue":"dawn",R=S<.6?S/.6:(S-.6)/.4}else!Object.hasOwnProperty.call(ea,c)&&c!=="space"&&(T=g="dawn");const p=z;z=R<=0?P(T):R>=1?P(g):l.dissolve(P(T),P(g),R),h(A[T]||A.dawn,A[g]||A.dawn,R);for(const{light:S,power:D}of n)S.intensity=D*a.workLight.value**2;const r=a.solar.value,C=typeof c=="number"||c==="night"||c==="blue"?A.dawn.solar:r;return w.shadow.intensity=.84*ae.smoothstep(r.y,.001,.036),M.equals(C)||(M.copy(C),w.shadow.needsUpdate=!0),w.position.copy(w.target.position).addScaledVector(C,310),w.color.copy(a.sunlight.value),w.intensity=a.sunPower.value,k&&k.environment===p&&(k.environment=z),!0}function x(c,T=c){a.clockTime.value=c,a.cloudTime.value=T;let g=o;for(;g.parent;)g=g.parent;g.isScene&&u(g)}return{u:a,sun:w,update:x,aloft:L,setTimeOfDay:v,attach:u,probes:l,get environment(){return z},dispose(){u(null),l.dispose(),e.dispose(),w.shadow.dispose()}}}function Fs(t){const o=`varying vec3 vSite; varying vec2 vRolled;
`,e=`
    vec4 site=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      site=instanceMatrix*site;
    #endif
    // Keep galvanizing, oxide trails and worn edges fixed to the local
    // steelwork when the traveller lifts or either catch arm turns.
    vRolled=vec2(site.x*.87+site.z*.63,site.y);
    vSite=(modelMatrix*site).xyz;`;function i(a,f,w){const m=new Ct({roughness:a,metalness:f,fog:!1});return m.customProgramCacheKey=()=>"site-finish",m.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.uniforms.siteFinish={value:w==="frost"?2:w==="steel"?1:0},n.vertexShader=o+n.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+e),n.fragmentShader=`uniform int siteFinish;
`+o+Vt+n.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
        `)},m}return{steel:i(.57,.46,"steel"),frost:i(.31,.64,"frost"),bare:i(.265,.89,"bare"),lamp:new Xt({color:new Qe(3.1,3.52,4.2)})}}const K=6448746,ie=10067355,oe=3159097,tt=2302760,Wt=8736821,ct=14260808,Ie=12040627,Oo=8946554,La=20,pt=-25,js=-17.35,ta=15.5,Le=[-1,1];function qs(t,o){const e=Fe(t,"OLIT",pt),i=o.batch(e),a=o.batch(e,580);i.box(Oo,0,6.3,0,15.4,12.6,15.4);for(const u of Le){i.box(oe,0,4,u*7.72,8,7,.16);for(let A=0;A<13;A++)a.box(K,0,.85+.51*A,u*7.83,7.85,.08,.12);for(let A=-3;A<=3;A++)a.box(7565161,A*2.18,10.25,u*7.71,.05,4.6,.06);a.box(ie,0,7.65,u*8,8.9,.23,.88);for(const A of[-5.7,5.7])a.box(oe,A,.54,u*7.78,.59,1.08,.57),a.box(ct,A,1.02,u*7.78,.62,.18,.59);for(const A of Le){const h=u*6.45,P=A*6.45;i.box(K,h,76,P,1.25,128,1.25),i.box(ie,h+u*.63,76,P,.12,128,1.42),i.box(K,h,13.2,P,1.9,2.1,1.9);for(let L=0;L<=8;L++)i.box(oe,h,13+ta*L,P,1.53,.74,1.53)}i.box(oe,7.3,76,u*5.94,.7,130,.88),i.box(ie,7.72,76,u*5.94,.14,130,.33),i.pipe(ie,.14,[8.08,9,u*6.28],[8.08,141,u*6.28]),i.pipe(oe,.11,[7.97,9,u*5.54],[7.97,141,u*5.54])}i.box(oe,-3.7,75,-2.4,3.2,125,4.55);for(let u=0;u<11;u++){const A=-4.7+u*.89,h=u%3===0?.38:.21;i.pipe(u%4===0?oe:Ie,h,[-9,3+u*.44,A],[-5.8,3+u*.44,A],[-5.8,135,A]);for(let P=0;P<16;P++)a.box(oe,-5.8,14+P*7.75,A,.92,.21,.91)}for(let u=0;u<8;u++){const A=13+ta*u;for(let h=0;h<4;h++){const P=(L,v,x=6.46)=>[G(L,A+v,x),G(-x,A+v,L),G(-L,A+v,-x),G(x,A+v,-L)][h];i.rod(K,P(-6.45,0),P(6.45,0),.38),i.rod(ie,P(-6.45,7.75),P(6.45,7.75),.21);for(const L of Le)i.rod(K,P(L*6.45,.1),P(0,7.75),.36),i.rod(K,P(0,7.75),P(L*6.45,15.4),.36),a.rod(oe,P(L*6.45,7.75),P(L*3.22,11.6),.105),a.rod(ie,P(L*6.45,7.75),P(L*3.22,3.9),.105);for(const L of[0,7.75]){const v=P(0,L,5.32);i.box(u%3?K:oe,v.x,v.y,v.z,12,.31,2.24,h*Math.PI/2),a.rail(P(-5.85,L+.18,6.67),P(5.85,L+.18,6.67),1,ie)}}for(let h=0;h<4;h++){const P=A+h*3.875,L=h%2?1:-1;i.rod(oe,G(-3,P,L*3),G(-3,P+3.875,-L*3),.61,"box"),a.rod(ie,G(-2.5,P+1,L*3),G(-2.5,P+4.875,-L*3),.065)}for(const h of Le){const P=A+(u%3===0?7.35:-.55);i.box(K,0,A+7.75,h*6.47,1.34,1.48,.81),i.box(K,6.47*h,A+7.75,0,.81,1.48,1.34),a.box(ie,4.61,P+.42,h*7.39,4.08,.16,1.78),a.rail(G(2.6,P+.51,h*8.21),G(6.62,P+.51,h*8.21),1.1,K);for(const L of[2.72,6.54])a.rod(K,G(L,P-1.32,h*6.12),G(L,P+.34,h*8.1),.09);i.box(tt,6.12,P,h*6.99,1.28,.65,.48),u!==1&&u!==5&&o.lamp(pt+6.14,P,h*7.26,u%3===0?3.5:1.56,1),h===1&&u%2===0&&o.lamp(pt-4,A+2,h*4,1.46,0),h<0&&u!==3&&o.lamp(pt-7.3,A-.5,h*5.5,1.3,0)}}i.box(oe,0,137.1,0,14.45,1,14.45);for(const u of Le)i.box(K,2.5,139.2,u*5.6,11,2.9,2.7),i.drum(tt,7.48,139.55,u*5.84,1.37,1.96,void 0,[Math.PI/2,0,0]),a.rail(G(-7,137.6,u*7),G(7,137.6,u*7)),o.lamp(pt+7,141,u*6,1.94,2);i.box(K,-3,139.5,0,6.8,4.5,9),i.box(ie,-3,141.9,0,7,.32,9.4),i.pipe(ie,.16,[-5,142,3],[-5,146,3]),o.lamp(pt-5,146,3,2.35,2),i.box(ct,-5,143,-3,1,3.5,1),i.box(ct,-.2,144.2,-3,14,.54,.53),i.rod(oe,G(-5,145.6,-3),G(6.4,144.4,-3),.07),i.rod(oe,G(6.6,144,-3),G(6.6,141.7,-3),.046),i.finish(),a.finish();const f=Fe(e,"Carriage",js-pt),w=o.batch(f);for(const u of Le){w.box(oe,1.12,-3,u*6.05,2.14,12,1.82),w.box(K,2.15,-3,u*6.05,.31,11.4,2.15);for(const A of[-8,-6.6,.8,2])w.drum(ie,.45,A,u*6.05,.6,2.2,void 0,[Math.PI/2,0,0]),w.drum(tt,.45,A,u*6.05,.35,2.44,void 0,[Math.PI/2,0,0]);w.rod(K,G(.98,-8,u*5.7),G(3.3,-1,u*5.7),.65)}for(const u of[-6.7,.25])w.box(K,1.6,u,0,2.54,1.24,12.4),w.box(oe,1.6,u+.66,0,3.12,.24,12.9);for(const u of Le){for(let A=0;A<3;A++)w.rod(ie,G(.94,-6.16,u*(1.6+A*.53)),G(.94,.32,u*(1.6+A*.53)),.19);w.rod(oe,G(2,-6.43,0),G(2,.14,u*5.56),.4),w.box(ct,2.4,-5.66,u*6.09,.22,.52,1.99)}w.finish();const m=Fe(f,"Slew",2.55),n=Le.map(u=>{const A=Fe(m,u===1?"South arm":"North arm",0,0,u*4.85),h=o.batch(A),P=o.batch(A,490);h.drum(oe,0,-1,0,1.29,5.8),h.drum(ie,0,1.98,0,1.06,.26);const L=(x,c,T)=>G(x*4.15,T?-4.78+x*.47:-.5,u*(c?3.62-x*.41:0));for(let x=0;x<=7;x++)for(let c=0;c<2;c++)h.rod(K,L(x,c,0),L(x,c,1),.295,"box","bare"),h.rod(K,L(x,0,c),L(x,1,c),.244,"box","bare"),x!==7&&(h.rod(ie,L(x,c,x%2),L(x+1,c,1-x%2),.154,"rod","bare"),h.rod(oe,L(x,x%2,c),L(x+1,1-x%2,c),.103));const v=o.batch(Fe(A,"Stand-in chords"));for(let x=0;x<2;x++)for(let c=0;c<2;c++)v.rod(K,L(0,x,c),L(7,x,c),x?.46:.37,"box");v.finish(),h.box(oe,15,-.31,u*.21,28.5,.42,.89),h.box(Ie,15,-.049,0,28.6,.098,.51);for(const x of[6,11,19,25]){h.box(K,x,.1,u*.98,2.6,.7,1.18),h.box(ct,x,.47,u*.98,1.2,.12,.82),P.rod(ie,G(x-.9,.18,u*.92),G(x+1,.18,u*.92),.17),P.box(oe,x,.126,u*1.586,2.36,.48,.088),P.box(Ie,x,.119,u*1.651,1.69,.201,.061);for(const c of Le)P.box(K,x+c*.96,.118,u*1.662,.174,.391,.103),P.box(oe,x+c*.444,.539,u*.98,.097,.045,.73)}h.box(oe,28.9,-.61,u*.35,.48,1.33,1.72),h.box(ct,29.16,-.67,u*.35,.13,.72,1.68),P.pipe(ie,.092,[2,-1.38,u*3.52],[22,-1.38,u*1.67],[28,-.85,u*.9]);for(let x=0;x<7;x++){const c=1.1+x*4.1;P.box(K,c,-.34,u*.51,.22,.49,1.54),P.box(tt,c,.09,u*.61,.47,.18,.49);const T=3.62-c*.41/4.15;P.box(oe,c,-.91,u*(T+.055),.176,.97,.258),P.box(x%3===0?ct:ie,c,-1.152,u*(T+.176),.19,.334,.086)}for(const x of[0,.47])P.pipe(Ie,.1,[1.5,-2.88,u*(1.38+x)],[8.3,-2.14,u*(1.38+x)],[19,-1.7,u*(.89+x)]);return h.finish(),P.finish(),A}),s=Fe(e,"Ship QD hinge",6.75,La+75.3,7.9),M=o.batch(s),l=G(12.6,0,-7.9);M.drum(K,0,-1,0,1.58,7.55);for(const u of Le){const A=(h,P)=>l.clone().multiplyScalar(h/5).add(G(u*.65,P,u*1.1));for(const h of[-2,.6])M.rod(K,A(0,h),A(5,h),.35);for(let h=0;h<5;h++)M.rod(ie,A(h,h%2?-2:.6),A(h+1,h%2?.6:-2),.24);M.rod(Ie,A(0,-.4),A(5,-.4),.34)}M.box(oe,12.1,-.7,.58-7.9,2.35,3.3,3.96);for(const u of Le){const A=-7.32+u*2.019;M.box(K,12.1,-.7,A,2.13,3.1,.09),M.box(tt,12.1,-.7,A+u*.08,1.71,2.74,.076);for(let h=0;h<6;h++)M.box(h===0?ct:ie,12.1,-1.81+h*.447,A+u*.145,1.64,.115,.144);for(const h of[11.17,13.03])for(let P=-1.99;P<.85;P+=.696)M.box(oe,h,P,A+u*.06,.112,.097,.1)}for(const u of[-1,0,1]){const A=u*.6;M.pipe(Ie,.14,[.4,-2.3,A],[3,-2.75,-1.84+A],[9,-2.75,-5.46+A],[12,-1.74,-7.4+A]),M.box(ie,12.1,-.72,-7.24+A,2.42,3.35,.11)}M.finish();const y=Fe(s,"QD plate",12.65,0,-7.9),z=o.batch(y);z.box(ie,0,0,0,1.45,2,2.48);for(const u of Le)z.drum(oe,.68,0,u*.56,.44,.18,void 0,[0,0,Math.PI/2]);z.finish();const k={height:57,open:.55,swing:0};function d({height:u=k.height,open:A=k.open,swing:h=k.swing}={}){k.height=f.position.y=zt(u,22,134),k.open=zt(A,0,1),k.swing=m.rotation.y=zt(h,-1.32,1.32),n.forEach((P,L)=>P.rotation.y=-Le[L]*k.open*.82)}function b(u={}){const A=zt(typeof u=="number"?u:u.open??u.swing??(u.connected===!1?1:0),0,1);y.position.x=12.65-1.4*zt(A*5,0,1),s.rotation.y=-1.57*ae.smoothstep(A,.19,1)}return d(),b(),{tower:e,setChopsticks:d,setQDArm:b,arms:n,carriage:f,qdArm:s}}function Os(t,o){const e=Fe(t,"OLM / Pad 1"),i=o.batch(e),a=o.batch(e,375),f=(m,n,s)=>G(Math.sin(m)*n,s,Math.cos(m)*n);function w(m,n,s,M,l,y=48,z=i){for(let k=0;k<y;k++){const d=et*k/y,b=f(d,m,n);z.box(l,b.x,n,b.z,2*m*Math.tan(Math.PI/y)*1.006,M,s,d)}}i.drum(tt,0,.19,0,13.2,.38),i.drum(K,0,.46,0,8,.3);for(let m=-12;m<=12;m++){const n=Math.sqrt(160-m*m);i.box(Math.abs(m)<6?3881271:5524807,m,.64,0,.96,.22,2*n);for(let s=-n+.4;s<n;s+=.76)a.box(tt,m,.76,s,.15,.03,.21)}for(let m=0;m<6;m++){const n=et*(m+.5)/6,s=f(n,10,1.18);i.box(Oo,s.x,1.18,s.z,5.8,2.36,6.1,n),i.rod(6182480,s,f(n,7.8,15.9),2.18,"drum"),i.rod(oe,f(n,9.7,3.15),f(n,7.78,16.1),2.27,"drum"),i.rod(K,f(n,9.9,2.37),f(n,9.69,3.18),2.42,"drum");for(let l=0;l<6;l++){const y=3.52+l*1.87,z=9.7-(y-3.15)*.148;a.rod(l%2?4340790:3421495,f(n,z,y),f(n,z-.032,y+.19),2.315,"drum");for(const k of Le){const d=n+k*.095;a.rod(K,f(d,z+2.28,y),f(d,z+2.25,y+.18),.284,"drum")}}const M=f(n,9.81,2.44);for(let l=0;l<16;l++){const y=f(l*et/16,2.61,0).add(M);a.box(oe,y.x,2.43,y.z,.39,.13,.38,n),a.drum(Wt,y.x,2.58,y.z,.118,.25)}for(let l=0;l<4;l++){const y=4.3+l*1.94;a.rod(l%2?ie:K,f(n-.21,9.67,y),f(n-.28,9.2,y+.9),.135),a.rod(oe,f(n-.28,9.2,y+.9),f(n-.21,9.67,y+1.94),.135)}for(const l of Le){i.rod(Ie,f(n+l*.095,12,1.95),f(n+l*.112,10,15.22),.19);const y=n+l*.112;for(const k of[3.4,6.5,9.6,12.7]){const d=12-.152*(k-1.95);a.rod(7760993,f(y,d,k),f(y,d-.08,k+.54),.276,"drum"),a.rod(oe,f(y,d-.03,k+.21),f(y,d-.055,k+.36),.31,"drum")}a.rod(5327169,f(n+l*.155,11.84,3),f(n+l*.155,10,14),.075);for(let k=0;k<11;k++){const d=3.26+k*.94,b=9.69-(d-3.15)*.148,u=f(n+l*.172,b+1.56,d);a.box(8351841,u.x,d,u.z,.129,.106,.21,n)}const z=f(n+l*.28,10.2,.91);i.box(K,z.x,.93,z.z,1.88,.45,4,n+l*.28),a.rod(ie,f(n+l*.28,12,1.35),f(n+l*.28,8.3,1.35),.23)}o.lamp(s.x,13.35,s.z,1.68,m%2)}w(7.15,16.91,4.34,4.7,4933959),w(7.2,14.3,5.09,.67,tt),w(7.2,19.47,4.18,.49,7433833);for(let m=0;m<24;m++){const n=et*m/24,s=(M,l,y,z,k,d,b=i)=>{const u=f(n,M,l);b.box(d,u.x,l,u.z,y,z,k,n)};s(5.95,19.88,1.06,.45,1.54,oe),s(5.61,20.31,.83,.74,.72,K),s(6.41,20.18,.64,.47,1.74,ie),s(9.56,16.88,1.76,3.64,.7,m%5===0?Wt:K),s(9.97,17,.92,1.25,.18,oe,a),s(10.13,14.87,.17,1.73,.18,Ie,a),s(6.75,13.56,.42,1.06,4.4,K),s(10.98,14.78,.077,1.07,.082,ie,a),s(7.31,12.99,.86,.14,4.84,4472377,a),s(5.12,15.96,.96,2.74,.39,4471349,a),a.rod(K,f(n,8,13.49),f(n,10.81,14.12),.139),a.rod(Wt,f(n,5.2,13.8),f(n,9.5,13.1),.112),a.rod(ie,f(n,10.1,15.14),f(n,10.1,18.84),.085)}for(let m=0;m<20;m++){const n=m*et/20,s=f(n,5.46,21.27),M=f(n,4.96,22.32);i.box(oe,s.x,s.y,s.z,.36,2.16,.45,n),i.box(K,M.x,M.y,M.z,.31,.192,1.08,n)}w(10,18.91,.33,.29,tt),w(10.05,15.67,.22,.21,ie),w(10.5,14.17,1.31,.16,K),w(8.66,13.14,.23,.23,Wt,48,a),w(9.39,13.61,.29,.33,7761252,48,a);for(const m of[14.74,15.26])w(11,m,.085,.085,Ie,48,a);for(const m of Le)i.pipe(K,.43,[-29,2,m*10],[-12,2,m*10],[-9,2,m*7],[-6,14,m*7]);return i.box(K,-10.7,17,0,3.8,6.1,5.38),i.finish(),a.finish(),e}function Es(t,o){const e=Fe(t,"Tank farm",-133,0,16),i=o.batch(e),a=o.batch(e,700),f=[],w=nt(456),m=(n,s,M)=>{f.push(G(n-133+.68,s,M+16)),i.pipe(ie,.21,[n,s-5,M],[n,s,M],[n+.68,s,M]),i.box(oe,n,s-1.25,M,.67,.45,.61)};i.box(Oo,0,.5,0,111,1,91);for(let n=0;n<6;n++){const s=-43+n*16,M=17+n%2*2,l=n<2?24:30;i.drum(oe,s,2,M,6.68,2.3),i.drum(13883350,s,l/2+3,M,6.22,l,"frost"),i.part("cap",13553612,s,l+3,M,6.21,1.51,6.21,0,"frost"),i.drum(K,s,l+4.63,M,1.56,.31);for(let y=0;y<=4;y++)i.drum(y%2===0?ie:Ie,s,3.05+y*l/4,M,6.29,.17);for(let y=0;y<22;y++){const z=y*et/22;a.rod(ie,G(s+5.8*Math.sin(z),l+3,M+5.8*Math.cos(z)),G(s+5.8*Math.sin(z),l+4.84,M+5.8*Math.cos(z)),.068),a.rod(ie,G(s+5.8*Math.sin(z),l+4.84,M+5.8*Math.cos(z)),G(s+5.8*Math.sin(z+et/22),l+4.84,M+5.8*Math.cos(z+et/22)),.061)}for(let y=0;y<4;y++){const z=s+y*.59-1,k=s+[-1.3,-.45,.403,1.28][y];i.pipe(y===0?K:Ie,.154,[z,1,4],[z,2.3,5.9],[k,2.3,M-7.7],[k,3.62,M-6.38],[k,l-1.58,M-6.38]);for(let d=5;d<l-2;d+=4)a.box(K,k,d,M-6.38,.365,.17,.38),y||a.box(K,s,d,M-6.66,3.85,.149,.095)}for(const y of Le){a.pipe(ie,.12,[s+y*1.35,1,M+6.46],[s+y*1.35,l+3.55,M+6.46],[s+y*1.35,l+4.7,M+2]);for(let z=2;z<l+3;z+=3)a.box(K,s,z,M+6.36,3.23,.16,.59)}m(s+.3,l+6,M),o.lamp(s-133,l+4.8,M+10,1.48,1),o.lamp(s-133,6,21,2.29,0)}for(let n=0;n<12;n++){const s=-46+n*8,M=-24;i.drum(13553866,s,5,M,3.19,24,"frost",[Math.PI/2,0,0]);for(const l of Le)i.part("cap",Ie,s,5,M+l*12,3.19,3.19,1.65,0,"frost"),i.box(K,s,2,M+l*7,5,2.25,1.22),i.drum(ie,s,5,M+l*7,3.24,.26,void 0,[Math.PI/2,0,0]);for(let l=0;l<3;l++){const y=s+l*.69;i.pipe(l===1?ie:K,.193,[y,5,-11],[y,5,-7+l],[y,1,-7+l]),i.box(l===2?Wt:oe,y,3.3,-7+l,.61,.54,.56)}n%3===0&&m(s,11,-9),o.lamp(s-133,9.2,-22,1.5,n%2)}for(let n=0;n<14;n++){const s=n*.65-3,M=n%3*.94+2.45;i.pipe(n%4===0?oe:Ie,.24,[-54,M,s],[81,M,s],[85,M,s-5],[101,M,s-5]);for(let l=-50;l<=96;l+=7)a.box(K,l,M,s,.26,.63,.65)}for(let n=-54;n<100;n+=7){for(const s of[-3.68,5.91])i.box(K,n,2.5,s,.31,5,.4);i.box(ie,n,4.99,1,.41,.36,10.17),i.box(oe,n,1.72,1,.35,.36,10.17)}for(let n=0;n<45;n++){const s=-54+w()*109;i.box(n%4?ie:oe,s,2.85,29+w()*13,1+w()*4,1+w()*6,2+w()*5)}return i.finish(),a.finish(),{tankFarm:e,ventPoints:f}}function Ns(t,o){const e=document.createElement("canvas");e.width=e.height=o.low?512:1024;const i=e.getContext("2d"),a=e.width/512;i.scale(a,a),i.translate(320,192),i.fillStyle="#fff",i.fillRect(-320,-192,512,512);function f(d,b,u,A,h=.58){i.save(),i.translate(d,b),i.scale(u,A);const P=i.createRadialGradient(0,0,0,0,0,1);P.addColorStop(0,"rgba(0,0,0,"+h+")"),P.addColorStop(.47,"rgba(0,0,0,"+h*.75+")"),P.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=P,i.fillRect(-1,-1,2,2),i.restore()}f(0,0,24,24,.83),f(-25,0,20,20,.82);for(let d=-1;d<=8;d++)f(49-42*d,d%2?67:-56,14,8),f(49-42*d,-77,3,3);const w=Fe(t,"Pipe sleepers • yard equipment"),m=o.batch(w),n=o.batch(w,620),s=nt(17421),M=9537919,l=10395545,y=3750713,z=11425839;for(const[d,b,u,A]of[[-52,40,27,14],[43,26,18,14],[-78,-34,13,21],[-213,12,20,55],[-116,73,63,9],[18,-53,24,8]]){m.box(M,d,.24,b,u,.48,A),f(d,b,u*.85,A*.89);const h=Math.ceil(u*A/23);for(let P=0;P<h;P++){const L=d+(s()-.5)*(u-3),v=b+(s()-.5)*(A-3),x=1.44+s()*3;if(P%5===1)m.drum(l,L,1.13+x*.5,v,1.05,x),m.drum(y,L,.8,v,1.12,.68),m.drum(y,L,x+1.18,v,.41,.38);else{const c=[6777189,13551287,8619394,10123354][P%4];m.box(c,L,.52+x*.38,v,2.02,x*.76,2.86),n.box(y,L,.55+x*.64,v+1.47,1.32,.42,.082),n.box(l,L,.57+x*.76,v,2.23,.14,3.01)}}for(const P of[-1,1]){for(let L=0;L<4;L++)m.box(L!==0?l:y,d,1.1+L*.47,b+P*A*.5,u+.7,.29,.31);for(let L=0;L<u;L+=5)m.box(y,d-u/2+L,1.58,b+P*A*.5,.31,3.16,.35)}o.lamp(d,4.2,b+A*.47,1.4+s(),d<0?1:0)}for(const[d,b,u,A]of[[-22,31,77,1.58],[-76,33,52,1.68],[-138,-43,103,1.26],[-98,58,100,1.26]]){for(let h=0;h<5;h++){const P=A+.46*(h%2),L=b+h*.64;m.pipe(h===1?y:l,.245,[d-u/2,P,L],[d-1,P,L],[d+1,P+1.35,L],[d+5,P+1.35,L],[d+7,P,L],[d+u/2,P,L])}for(let h=0;h<u;h+=4.75)m.box(M,d-u/2+h,A*.38,b+1.28,.48,A*.76,3.61),f(d-u/2+h,b+1.3,6,4,.35)}for(let d=0;d<6;d++){const b=-45+d*3.2;m.pipe(d%2?y:l,.34,[b,1,29],[b,5,19],[b,5,8],[-28,5,6])}for(const d of[-58,29,-216]){const b=d===29?-35:52;m.drum(M,d,1.5,b,1.02,3),m.rod(5462101,G(d,0,b),G(d,23,b),.27),m.box(y,d,23,b,3.1,1.37,1.12);for(const u of[-1.1,0,1.1])n.box(l,d+u,23,b-.65,.87,.94,.22),o.lamp(d+u,22.84,b-.84,1.94,1);f(d,b,4,4)}for(let d=0;d<15;d++){const b=-207+d*14+3,u=-62;f(b,u,3.32,1.56,.91),f(b,u,5.4,3,.33)}for(let d=0;d<3;d++){const b=-2+17*d;for(let u=0;u<5;u++)n.box(d%2?l:z,b+u*2.78,.69,51,.13,1.38,.18);m.box(M,b+6,.41,51,12.9,.82,.9),f(b+6,51,12,2.32)}for(let d=0;d<(o.low?105:314);d++){const b=s()*988-530,u=(d%2?1:-1)*(138+s()*47),A=.29+s()*.94;m.part("scrub",d%3?6316352:5986108,b,-.15,u,1.7+s()*6,A,1+s()*3);for(let h=0;h<5;h++)n.box(7498049,b+s()*4,A*.38,u+s()*2,.16,A*1.36,.19,[.11,0,.29])}m.finish(),n.finish();const k=new _t(e);return k.flipY=!1,k}const Is=Vt+`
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
}`;function Us(t,o,e,i){const{renderer:a}=t,f=Ns(o,e),w=t.profile.post?new Lo(512,256,{type:Ht}):null,m=new qo,n=new Ye,s={value:0},M=new ve(new je(48e3,48e3),new Pe({lights:t.profile.shadows,uniforms:{...Ma.clone(ss.lights),...i,contactMask:{value:f},mirror:{value:(w==null?void 0:w.texture)||null},projectMirror:{value:n},mirrored:s},vertexShader:`
      #include <shadowmap_pars_vertex>
      varying vec3 world; void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(world,1.);
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Is}));M.name="Boca Chica tidal flats",M.rotation.x=-Math.PI/2,o.add(M),M.receiveShadow=t.profile.shadows;const l=Fe(o,"SH 4"),y=[],z=[],k=e.batch(l),d=e.batch(l,690),b=e.batch(l,218),u=nt(881);for(let T=0;T<4;T++){const g=T*17-16;d.drum(5328459,g,3.08,-130,.081,6.16),d.box(4210498,g,6.19,-130,1.15,.21,.29),d.box(T===2?13098735:16764831,g,6.08,-129.87,1.05,.09,.16,0,"lamp"),d.box(7498338,g,.23,-130,.46,.46,.46)}for(const T of[-22,6,35]){d.box(5525061,T,2.1,-146,21,4.2,8.5),d.box(7629923,T,4.32,-146,21.2,.28,9);for(let g=0;g<10;g++){const R=T-9+g*2;d.box(3422264,R,2,-141.65,1.96,3.96,.2),(g+3*T)%4!==0&&d.box(g%3?7430992:4876410,R,2.63,-141.52,1.81,.48,.12,0,"lamp")}}for(let T=-85;T<=105;T+=13)d.box(12039336,T,.46,-110.83,.105,.92,.072),d.box(3422268,T,.756,-110.83,.109,.18,.08),d.box(10044692,T,.77,-110.88,.082,.062,.018,0,"lamp");for(let T=-1;T<=8;T++){const g=49-42*T,R=T===0?62:g;if(k.box(6446937,R,6.5,-77,.44,13,.44),k.box(5591893,R,13,-77,1.27,.47,.43),d.box(3684665,R,.43,-77,.53,.86,.56),d.box(11114621,R,12.74,-77,1.18,.055,.4,0,"lamp"),e.lamp(R,12.67,-77,1.7+u()*1.3,0),T<6)for(let r=0;r<6;r++){const C=g-3-u()*32;e.lamp(C,1.7+u()*3.2,-67-u()*9,.72+u()*1.34,r%3===0?1:0)}const p=T%2?67:-56;y.push([g,0,p]),k.box(9539464,g,2.56,p,11.8,5.12,6.78),k.box(4737867,g,5.21,p,12.3,.42,7.13),k.box(3553080,g+1,2.21,p-3.43,4.71,4.37,.14);for(let r=0;r<4;r++){const C=g+(r<2?-1:1)*(8.3+3.82*(r%2)),S=p+(u()-.5)*4,D=2.81,q=4.12+u()*1.25;k.box(r%3?8751500:5200221,C,1.22,S,D,2.4,q),z.push([C,1.22,S,D,2.4,q])}e.lamp(g+3,5.38,p-3.64,2,1)}for(let T=-4915;T<335;T+=55)if(k.box(6181444,T,6,-103,.32,12,.33),k.box(6181444,T,11.25,-103,.22,.21,3.1),!(T<-400))for(const R of[-1,1])for(let p=0;p<8;p++){const r=C=>G(T+C*55,11.6-1.15*Math.sin(C*Math.PI),-103+R*1.35);b.rod(3486517,r(p/8),r((p+1)/8),.056)}for(let T=-250;T<=94;T+=4)d.box(5856088,T,1.39,-93,.091,2.78,.091);for(const T of[.39,2.2,2.55])d.rod(6777184,G(-250,T,-93),G(94,T,-93),.047);for(let T=-240;T<86;T+=.39)d.rod(6512472,G(T,.18,-93),G(T+1.69,2.22,-93),.012);k.box(7435627,1360,2,-9390,2260,5,1560);for(let T=0;T<56;T++){const g=560+u()*1700,R=-8700-u()*1320,p=9+Math.pow(u(),2)*91;k.box(8879216,g,p*.5,R,12+u()*27,p,22+u()*32)}const A=Fe(o,"Isla Blanca",1285,0,-4898),h=e.batch(A,1650);for(let T=0;T<29;T++){const g=(T-14)*9+u()*2,R=u()*17,p=T%3?3618099:8943975;h.box(p,g,.94,R,4.6,.87,1.88),h.box(2632233,g-.37,1.6,R,2.6,.52,1.76),h.box(p,g-.37,1.89,R,2.67,.11,1.79),h.box(p,g-.03,1.6,R-.91,.12,.52,.09);for(const r of[-1,1])h.drum(2499873,g+r*1.52,.58,R,.41,2.04,void 0,[Math.PI/2,0,0]),h.rod(p,G(g-.37+r*1.32,1.85,R-.88),G(g-.37+r*1.66,1.35,R-.88),.086,"box");if(T%3===1){h.part("cone",4936018,g+2.4,2.46,R+3,2.57,.92,2.59);for(const r of[-1,1])for(const C of[-1,1])h.box(3419430,g+2.4+r*1.46,1.13,R+3+C*1.46,.07,2,.07)}for(let r=0;r<4;r++){const C=g+u()*7-2,S=R+u()*4-6,D=1.43+u()*.38,q=r%3?3090726:4733488;h.part("scrub",q,C,D*.69+.17,S,.273,D*.31,.209);for(const j of[-1,1]){h.rod(2565666,G(C+j*.125,.16,S),G(C+j*.075,D*.53+.17,S),.087);const E=(T+r)%3===1;h.rod(q,G(C+j*.197,D*.81+.17,S),G(C+j*.269,D*(E?.74:.52)+.17,S+.05),.071),E&&h.rod(q,G(C+j*.269,D*.74+.17,S+.05),G(C+j*.12,D+.19,S+.26),.064)}h.part("scrub",4667699,C,D+.089,S,.142,.186,.153)}}h.box(7627587,0,-.12,-82,385,.57,224);const P=nt(928);for(let T=0;T<(e.low?120:330);T++){const g=P()*156-53,R=-12-P()*55,p=.19+.24*Math.sin(g*.72+R*.09)+P()*.43;if(!(p<.12)){h.part("scrub",T%3?5590068:7496264,g,.08,R,1.6+P()*3,p,1.6);for(let r=0;r<6;r++){const C=g+P()*2-1;h.rod(6838073,G(C,.19,R),G(C+.27,p+.13+P()*.38,R),.045,"box")}}}h.finish(),k.finish(),d.finish(),b.finish();const L=G(),v=G();let x=-1;function c(T,g,R,p){const r=g.position.y,C=Math.sin(g.fov*Math.PI/360),S=ae.smoothstep,D=w&&g.position.x>-4500?S(r,.1,.68)*(1-S(r,48,74))*(1-S(g.getWorldDirection(L).y,C-.09,C)):0,q=s.value>0;if(s.value=D,!D)return;const j=i.roadLight.value>.5&&Math.abs(g.position.z+119)<18,E=g.position.distanceToSquared(v);if(!j&&!p&&q&&R>=x&&R-x<(E>4e-4?.05:.12)&&E<4&&Math.abs(g.fov-m.fov)<.5)return;x=R,m.copy(g,!1),m.layers.set(0),g.getWorldDirection(L),L.y*=-1,m.position.y*=-1,m.up.set(0,1,0).applyQuaternion(g.quaternion),m.up.y*=-1,m.lookAt(v.copy(m.position).add(L)),v.copy(g.position),m.updateMatrixWorld(),n.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);const _=a.getRenderTarget(),O=a.shadowMap,N=O.autoUpdate,F=O.needsUpdate;O.autoUpdate=O.needsUpdate=!1,M.visible=!1;try{e.lod(g,!0),a.setRenderTarget(w),a.render(T,m)}finally{e.lod(g),a.setRenderTarget(_),M.visible=!0,O.autoUpdate=N,O.needsUpdate=F}}return{reflect:c,horizon:l,services:y,cabinets:z,dispose(){f.dispose(),w==null||w.dispose()}}}const Jt=13816525,Te=11317680,we=5856608,Oe=12830402,He=14985024,Nt=-4800,It=-60;function oa(t,o,e,i,a,f,w,m=!1){const n=document.createElement("canvas");n.width=512,n.height=256;const s=n.getContext("2d");s.fillStyle=m?"#d6aa5c":"#1c252b",s.font="bold 186px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(o,256,139,490);const M=new _t(n);M.colorSpace=ha,M.anisotropy=4;const l=new ve(new je(f,w),new Xt({map:M,transparent:!0,depthWrite:!1}));l.position.set(e,i,a),m&&(l.rotation.x=-Math.PI/2),t.add(l)}function Ws(t,o,e){const i=Fe(t,"Mega Bay 1",Nt,0,It),a=o.batch(i);for(const v of[-1,1]){a.box(Jt,v*36,43,0,1.6,86,97),a.box(Jt,v*26,43,48,20,86,1),a.box(Te,v*16,38,48,.77,76,1.24),a.box(4409161,v*36.9,81,0,.42,6,97.3),a.box(Te,v*103,10,-25,94,20,163);for(let x=0;x<11;x++)a.box(Te,v*(65+x*7),4.9,56.8,4,9.8,.57),a.box(Oe,v*(65+x*7),20.4,30,2.3,1.28,3.8)}a.box(Jt,0,81,48,33,10,1.24),a.box(Jt,0,43,-48,72,86,1.58),a.box(7041398,0,86,0,73,1.3,98),a.finish();const f=[-1,1].map(v=>{const x=Fe(i,"Sliding leaf",v*8,0,49.1),c=o.batch(x);c.box(7831170,0,37.99,0,15.98,75.98,.56);for(let T=0;T<35;T++)c.box(9278615,0,1.6+T*2.1,.33,16,.115,.12);c.box(Te,-v*7.85,38,.36,.3,76,.21);for(let T=0;T<6;T++)c.box(14005879,v*6.87,.65+1.12*T,.33,.14,.72,.14);return c.finish(),x});for(const v of[-1,1]){a.box(Oe,v*24.9,43,48.83,1.02,86,.7);for(let x=0;x<19;x++)a.box(Te,v*(17.22+x*.97),43,48.54,.11,85.96,.14);a.box(16771789,v*12,76.43,49.34,3,.24,.52,0,"lamp"),o.lamp(Nt+v*12,76.33,It+49.67,2.2,1),a.box(we,v*24,75.6,49.92,16,.7,1.85);for(const x of[13,37,62])a.box(we,v*33.8,x,49.3,2.1,.8,1.3),a.box(13022872,v*33.8,x-.44,49.62,1.98,.14,.74,0,"lamp"),o.lamp(Nt+v*33.8,x-.54,It+50.1,3,3);for(let x=0;x<5;x++)a.drum(He,v*(16.92+x*2.65),.99,51.8,.32,1.85),a.drum(we,v*(16.92+x*2.65),1.29,51.8,.325,.32),a.box(Te,v*32.8,2.1,51.9+x*1.9,.22,4,.22)}a.finish();function w(v){f.forEach((x,c)=>x.position.x=(2*c-1)*(8+16*v))}w(1);const m=new ve(new je(320,195),new Pe({uniforms:e,vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D field;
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
    }`}));m.rotation.x=-Math.PI/2,m.position.set(0,.065,146.5),i.add(m);const n=Fe(i,"Assembly floor"),s=o.batch(n,260),M=document.createElement("canvas");M.width=M.height=o.low?512:1024;const l=M.getContext("2d");l.fillStyle="#fff",l.fillRect(0,0,M.width,M.height),l.scale(M.width/72,M.height/98),l.translate(36,49);function y(v,x,c,T){l.save(),l.translate(v,x),l.scale(c,T);const g=l.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,"rgba(0,0,0,.88)"),g.addColorStop(.44,"rgba(0,0,0,.62)"),g.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=g,l.fillRect(-1,-1,2,2),l.restore()}const z=new _t(M),k=Fe(n,"Transport stands"),d=o.batch(k);for(const v of[-8,8]){const x=v<0?3.436:1.02,c=v<0?5.62:4.49;for(let T=0;T<24;T++){const g=Math.PI*T/12,R=G(v+c*Math.sin(g),x,-8+c*Math.cos(g));d.box(5526611,R.x,x-.125,R.z,c*.264,.25,.39,g),T%3===0&&(y(R.x,R.z,1.04,1.04),d.box(we,R.x,(x-.17)/2,R.z,.38,x-.33,.36,g),d.box(4409160,R.x,.15,R.z,.77,.14,.74,g),v<0&&d.box(Te,v+5.04*Math.sin(g),x-.086,-8+5.04*Math.cos(g),.31,.172,1.26,g))}}d.finish();const b=new ve(new je(72,98),new Pe({uniforms:{...e,contactMap:{value:z}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D field,contactMap;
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
    }`}));b.rotation.x=-Math.PI/2,b.position.y=.08,n.add(b);for(const v of[-1,1]){for(let p=0;p<10;p++){const r=-45+p*10,C=v*33;if(s.box(Te,C,42,r,1.45,84,1.51),s.box(Oe,C-v*.78,42,r,.18,84,1.93),s.box(He,C-v*.78,1.83,r,.21,3.66,1.96),p!==9){for(let S=0;S<8;S++){const D=S*10.2;for(const q of[0,5])s.box(Te,v*34,D+q,r+5,.56,.28,10);s.rod(Te,G(C,D,r),G(C,D+10.2,r+10),.26,"box"),s.rod(Oe,G(C,D,r+10),G(C,D+10.2,r),.21,"box")}for(let S=14;S<80;S+=26)s.box(we,v*31.4,S,r+5,3,.67,10),s.rail(G(v*30,S+.37,r),G(v*30,S+.37,r+10),1.17,Oe),(p+Math.floor(S/25))%3===1&&(s.box(10263705,v*30.61,S-.51,r+5,.46,.12,5,0,"lamp"),o.lamp(Nt+v*30.23,S-.7,It+r+5,1.65,3));for(const S of[30,57,80])s.box(Te,v*29.5,S,r+5,1.23,1.63,10),s.rod(we,G(v*32,S-3,r),G(v*29.5,S,r),.38,"box");for(const S of[8,22]){s.box(14013385,v*S,84.7,r+5,7.8,.28,9.41,0,"lamp");for(const D of[-1.3,1.3])s.box(Oe,v*S+D,84.5,r+5,.12,.15,9.6)}}}for(let p=0;p<13;p++){const r=v*(p*2.68+1.34);s.box(Oe,r,43,-47.1,.24,86,.29)}for(let p=0;p<5;p++){s.box(Te,v*19,4.4+9*p,-46.6,29,.32,.55),s.box(we,v*18,5.88+p*9,-46.35,28,2,.6);for(let r=0;r<10;r++){const C=v*(6+2.65*r),S=5.88+p*9;s.box(r%4?6583163:Oe,C,S,-45.97,2.32,1.6,.09),(r+2*p+(v>0?1:0))%7===0&&(s.box(8881268,C,S+.31,-45.9,2.22,.81,.06,0,"lamp"),s.box(we,C+.48,S,-45.82,.08,1.61,.12))}}s.box(we,v*15,4.52,-45.82,12.2,9,.49),s.box(Te,v*15,4.46,-45.44,11.4,8.9,.41);for(let p=0;p<19;p++)s.box(Oe,v*15,.3+p*.45,-45.18,11.4,.042,.29);oa(n,v===1?"02":"01",v*10.6,12.6,-44.9,9,4.7),oa(n,v===1?"02":"01",v*3.23,.16,17,5.6,5.3,!0);for(const p of[-26,3]){const r=v*(p>0?21:17),C=p>0?4:6;for(const S of[-3.86,3.86])for(const D of[-4.4,4.4])s.box(Te,r+S,C*2.04,p+D,.31,C*4.08,.31),s.box(we,r+S,.51,p+D,.83,.86,.92),y(r+S,p+D,1.3,1.38);for(let S=0;S<C;S++){const D=4.02*(S+1);s.box(Te,r,D,p,8.18,.42,9.3),s.box(He,r,D,p+4.68,8.2,.23,.1),s.rail(G(r-4,D+.24,p+4.61),G(r+4,D+.24,p+4.61),1.14,He),s.rail(G(r-4*v,D+.24,p-4.5),G(r-4*v,D+.24,p+4.5),1.14,He),s.rod(Oe,G(r+3.8*v,D,p-4.3),G(r-3.8*v,D-4,p-4.3),.14),s.rod(we,G(r-3*v,D,p-3),G(r+3*v,D-4,p-3),.45,"box"),S%3===0&&s.box(11446947,r,D-.29,p+3,.38,.1,1.7,0,"lamp")}}for(const p of[15.96,27.63])s.box(He,p*v,.113,0,.139,.043,92);for(let p=0;p<11;p++)s.box(14538950,11.9*v,.121,-38+p*8,7.94,.043,.127);for(let p=0;p<24;p++)s.box(He,v*21,.128,10+p*.65,.21,.05,1.72,.82);const x=v>0?[[14,11],[17,13],[25,-16],[23,21],[11,19],[13.7,-34]]:[[12,13],[23,16],[21,19],[24,-29],[26,-18],[13,27]];for(const[p,[r,C]]of x.entries()){const S=v*r;y(S,C,1.93,1.18),s.box(p%3?5068894:10438449,S,.92,C,1.86,1.21,1.03);for(let q=0;q<4;q++)s.box(Oe,S,.64+q*.23,C+.54,1.52,.047,.061);for(const q of[-1,1])s.drum(we,S+q*.68,.264,C,.184,.98,void 0,[Math.PI/2,0,0]);s.box(we,S,1.56,C,1.94,.096,1.11),p%3===1&&(s.box(Oe,S-.19,1.83,C,.82,.46,.6),s.box(we,S-.19,2.08,C,.89,.11,.67));const D=[];for(let q=0;q<=24;q++){const j=q/24;D.push([S+v*(.94+2.17*j+1.27*Math.sin(5.6*j)),.13,C+.2+2.52*j])}s.pipe(2698025,.046,...D)}const c=v*(v>0?18:15),T=v>0?22:-13;y(c,T,2.16,3.6);const g=12876343;for(const p of[-1,1])s.drum(2500649,c,.485,T+p*1.39,.405,2.35,void 0,[0,0,Math.PI/2]);s.box(g,c,.94,T,2.09,.81,3.93),s.box(we,c,1.39,T,1.95,.18,3.7);const R=v>0?4.35:8.4;for(let p=0;p<4;p++)for(const r of[-1,1])for(const C of[-1,1]){const S=D=>G(c+r*.75,1.54+(R-1.54)*(p+D)/4,T+C*(D?1.51:-1.51));s.rod(C>0?g:6581621,S(0),S(1),.19,"box")}s.box(g,c,R,T,2.32,.28,4.07);for(const p of[-1,1])s.rail(G(c+p*1.12,R+.14,T-2),G(c+p*1.12,R+.14,T+2),1.27,g),s.rail(G(c-1.12,R+.14,T+2*p),G(c+1.12,R+.14,T+2*p),1.27,g);for(let p=0;p<5;p++){const r=v*(2.61+.31*p);s.pipe(p===0?9061169:Oe,p===0?.16:.098,[r,1,-45.82],[r,18+p*.37,-45.82],[r+v*1.2,19.2+p*.37,-45.82],[v*31.2,19.2+p*.37,-45.82])}for(const p of[1.53,4.9,8.27,11.64,15.01])s.box(we,3.25*v,p,-45.78,1.82,.18,.51);s.box(Oe,3.22*v,1.4,-45.28,2.23,2.61,.85);for(let p=0;p<6;p++){const r=(9.25+p*2.3)*v;s.drum(He,r,.62,-43.65,.14,1.23),s.drum(we,r,.97,-43.65,.145,.19)}}for(let v=-4;v<=4;v++){const x=v*10;for(const c of[79.8,84.3])s.box(Te,0,c,x,68,.56,.62);for(let c=0;c<16;c++)s.rod(Oe,G(-32+c*4,c%2?80:84,x),G(-28+c*4,c%2?84:80,x),.21)}for(const[v,x,c]of[[32,-19,-5],[59,5,13]]){for(const g of[-1.58,1.58]){s.box(11761961,0,v,x+g,61.3,2.58,1.16);for(let R=-10;R<=10;R++)s.box(8803888,R*2.84,v,x+g+.61,.12,2.51,.16);s.box(He,0,v+1.27,x+g,61.6,.16,1.4),s.box(we,0,v-1.34,x+g,61.6,.22,1.41),s.rail(G(-30,v+1.36,x+g),G(30,v+1.36,x+g),1.1,He)}s.box(Te,c,v+1.25,x,6.6,2.42,6.01);for(const g of[-1,1])s.rod(we,G(c+g*1.5,v,x),G(c+g*.72,v-12,x),.093),s.rod(we,G(c+g*.9,v,x),G(c+g*.31,v-12,x),.06);s.box(He,c,v-12,x,2.56,1.24,1.33);for(let g=-2;g<=2;g++)s.box(we,c+g*.44,v-12,x+.69,.21,1.08,.038,[0,0,-.49]);for(const g of[-1,1])s.drum(Te,c+g,v-11.66,x,.59,1.14,void 0,[Math.PI/2,0,0]);const T=new ve(new yo(.76,.17,8,22,5.02),o.materials.steel);T.position.set(c,v-13.33,x),T.rotation.z=1.4,n.add(T)}s.finish();const u=o.batch(n);for(const v of[-1,1])for(const x of[9,25,41,57])u.box(we,v*21,x,47,3.8,14,.74),u.box(v<0?15394521:12109006,v*21,x,46.53,3.4,13.6,.17,0,"lamp");if(u.finish(),!o.low){const v=new ve(new je(67,80),new Pe({uniforms:e,transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform sampler2D field;uniform float clockTime;
      void main(){
        float a=q.x+.11*(1.-q.y);
        float grain=texture2D(field,vec2(a*.46,q.y*.027+clockTime*.0007)).b;
        float broad=exp(-abs(abs(a-.5)-.245)*16.);
        float flux=broad*(.03+.16*grain)*smoothstep(0.,.65,q.y)*(1.-smoothstep(.84,1.,q.y));
        gl_FragColor=vec4(.88,.95,1.,flux);
      }`}));v.position.set(0,40,2),n.add(v)}const A=new it,h=[],P=nt(2626);for(let v=0;v<(o.low?170:860);v++)h.push(P()*60-30,P()*67+1,P()*79-37);A.setAttribute("position",new Ge(h,3));const L=new po(A,new Pe({uniforms:e,transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`uniform float clockTime; varying float strength;
    void main(){
      vec3 p=position;
      p.x+=.43*sin(clockTime*.35+p.y);
      p.y+=.64*sin(p.x+clockTime*.18);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      strength=.18*exp(-abs(abs(p.x)-11.)*.24);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(68./max(1.,-eye.z),1.,3.);
    }`,fragmentShader:`varying float strength;
    void main(){ gl_FragColor=vec4(.91,.94,1.,strength*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5)))); }`}));return n.add(L),{megaBay:i,interior:n,supports:k,openDoor:w,bayCenter:G(Nt,.12,It),contactMap:z}}function Gs(t,o,e,i){const a=nt(781);function f(m,n,s){const M=new za,l=new je(1,1);M.index=l.index,M.setAttribute("position",l.attributes.position),M.setAttribute("uv",l.attributes.uv),M.instanceCount=n.length,M.setAttribute("anchor",new wo(new Float32Array(n.flatMap(k=>[k.x,k.y,k.z])),3)),M.setAttribute("info",new wo(new Float32Array(n.flatMap(k=>[k.size,k.kind,a()])),3));const y=new Pe({uniforms:e,depthWrite:!1,transparent:!0,blending:s?ka:Dt,vertexShader:Vt+`
        attribute vec3 anchor,info; uniform float cabX;
        varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec3 p=anchor;
          st=uv;meta=info;
          vec2 sz=vec2(info.x*5.);
          ${s?`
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
        }`,fragmentShader:Vt+`
        uniform float roadLight; varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec2 d=st-.5;
          float r=length(d);
          ${s?`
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
        }`}),z=new ve(M,y);return z.frustumCulled=!1,z.name=m,z.renderOrder=s?4:5,t.add(z),z}for(const m of o.lamps.slice())m.kind===1&&m.y>18&&m.size>3&&o.lamp(m.x,m.y,m.z,11,4);for(const m of[-1,1])o.lamp(131.73,.66,-119+m*.65,.46,5);f("Luminaires",o.lamps,!1);const w=[];for(const m of i.filter((n,s)=>s%3===0))for(let n=0;n<(o.low?8:20);n++)w.push({...m,size:.85+a()*.4,kind:i.indexOf(m)});return f("Cold manifold bleed",w,!0)}function Bs(t,o,e){const i=new it,a=nt(5409),f=[],w=[];for(let M=-11;M<=11;M++){const l=Math.sqrt(160-M*M);for(let y=-l+.4;y<l;y+=.76)for(let z=0;z<(o.low?2:5);z++)f.push(M,.78,y),w.push(a(),a(),a())}i.setAttribute("position",new Ge(f,3)),i.setAttribute("phase",new Ge(w,3));const m={value:0},n=new Pe({uniforms:{...e,flow:m},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 phase;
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
      }`}),s=new po(i,n);return s.name="Deluge spray",s.visible=!1,t.add(s),M=>{m.value=ae.clamp(M,0,1),s.visible=m.value>0}}const mt=(t,o,e,i=.23)=>({from:t,to:o,fov:e,near:i}),Eo=()=>mt([1480,6.25,-5280],[-31,65,0],2.13,9),Hs=()=>mt([1414,5.55,-5315],[-31,63,0],3.06,8),Ra=()=>mt([-15.66,135.88,-6.44],[-3,87,3],67,.18),ro=()=>mt([2.55,1.82,-17.7],[-2.4,22.8,0],91,.17),_a=()=>mt([86,1.72,-124],[-19,61,0],53,.23),Vs=()=>mt([251,12,-443],[-65,52,0],25.7,.9),aa=()=>mt([-4796.1,3.8,-28],[-4802,15,-79],59,.18),Xs=(t=0)=>{const o=t*.019+3.66;return mt([-40+Math.sin(o)*397,140+Math.sin(t*.065)*5,-Math.cos(o)*397],[-40,57,0],30,.91)},mo={beachLongLens:Eo,islaBlanca:Hs,towerCam:Ra,padCam:ro,roadside:_a,panorama:Vs,droneOrbit:Xs,bayInterior:aa,baynterior:aa};function Ys(t,o){const e=t.renderer,i=new jo,a=new Do(-1,1,1,-1,0,1),f=new Lo(1,1,{type:Ht}),w={exposed:{value:f.texture},field:{value:o},pitch:{value:new ht},time:{value:0},shakeAir:{value:0},guard:{value:0},aspect:{value:1},pixel:{value:new ht}},m=new ve(new je(2,2),new Pe({uniforms:w,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`}));m.frustumCulled=!1,i.add(m);function n(s,M,l,y,z){const k=e.getRenderTarget();if(!t.profile.post||k){e.render(s,M);return}const{width:d,height:b}=e.domElement,u=Math.min(1,2048/Math.max(d,b));f.setSize(Math.max(1,Math.round(d*u)),Math.max(1,Math.round(b*u))),w.pitch.value.set(1/f.width,1/f.height),w.pixel.value.set(e.getPixelRatio()/d,e.getPixelRatio()/b),w.time.value=l,w.shakeAir.value=y*(t.quality==="high"?1.4:.8),w.guard.value=z,w.aspect.value=M.aspect;try{e.setRenderTarget(f),e.render(s,M)}finally{e.setRenderTarget(k)}e.render(i,a)}return{render:n,uniforms:w,dispose(){f.dispose(),m.material.dispose(),m.geometry.dispose()}}}function $s(t,o){const e=new qo(36,t.size.width/t.size.height,.2,18e3),i=Ys(t,o);let a="droneOrbit",f=0,w=null,m=0,n=0;const s=[],M=G(),l=G(),y=G(),z=G(0,20,0);function k(h){var T;const P=(T=t.settings)==null?void 0:T.call(t).reducedMotion;f+=h;const L=mo[a](P?0:f);y.fromArray(L.from),l.fromArray(L.to);const v=e.aspect<1;v&&(a==="droneOrbit"||a==="panorama")&&(l.x=-17),v&&(a==="beachLongLens"||a==="islaBlanca")&&(l.x=-15),v&&a==="roadside"&&(l.x=-10),!P&&a==="roadside"&&(y.x+=.042*Math.sin(f*1.67),l.y+=.23*Math.sin(f*1.98)+.05*Math.cos(f*7),l.x+=.17*Math.sin(f*1.3)+.047*Math.sin(f*5.3));let x=L.fov*(v&&L.fov>25?1.13:1),c=L.near;if(m=a==="beachLongLens"&&!P?1:0,n=a==="padCam"?1:0,w){const g=w,R=ae.smootherstep(f,g.start,g.start+g.sec);y.lerp(g.eye,1-R),l.lerp(g.aim,1-R),x=Math.exp(ae.lerp(Math.log(g.fov),Math.log(x),R)),c=Math.min(c,g.near),m=ae.lerp(g.air,m,R),n=ae.lerp(g.guard,n,R),R>=1&&(w=null)}e.position.copy(y),M.copy(l);for(let g=s.length-1;g>=0;g--){const R=s[g],p=f-R.start;if(p>3){s.splice(g,1);continue}if(p<0||P)continue;const r=p*R.freq*et,C=R.gain*y.distanceTo(l)*Math.tan(x*Math.PI/360)*.032*Math.exp(-p*1.94);l.x+=C*Math.sin(r*.741),l.y+=C*(Math.sin(r)+Math.sin(r*1.75)*.45),l.z+=C*Math.cos(r*1.26)}e.lookAt(l),e.near=c,e.fov=x,e.updateProjectionMatrix(),e.updateMatrixWorld()}function d(h,P=1){return Object.prototype.hasOwnProperty.call(mo,h)?(w=P>0?{sec:P,start:f,eye:e.position.clone(),aim:M.clone(),fov:e.fov,near:e.near,air:m,guard:n}:null,a=h,k(0),!0):!1}function b(h){return d(h,0)}function u(h=1,P=12){const L=e.position.distanceTo(z)/343;return s.push({start:f+L,gain:zt(h,0,6),freq:zt(P,1,55)}),L}function A(h,P){e.aspect=h/Math.max(1,P),k(0)}return k(0),{camera:e,presets:mo,cut:b,blend:d,shake:u,resize:A,update:k,post:i,get name(){return a},render(h){i.render(h,e,f,m,n)},dispose:i.dispose}}function Qs(t){const o=t.asset("spacex/gantry.glb");return new Mo().setMeshoptDecoder(zo).loadAsync(o)}function Zs({scene:t},o,e,i,a,f){const w=new Set,m=o.materials.steel.clone();m.roughness=.345,m.metalness=.71,m.vertexColors=!0,m.onBeforeCompile=o.materials.steel.onBeforeCompile,m.customProgramCacheKey=()=>"gantry-zinc";const n=new Ye;function s(z,k,d,b){const u=t.getObjectByName(k);w.add(u.material);const A=b?new Tt(u.geometry,m,b.length):u;return b&&b.forEach(([h,P,L,v=1,x=1,c=1],T)=>{A.setMatrixAt(T,n.makeScale(v,x,c).setPosition(h,P,L))}),A.material=m,A.name=k,A.receiveShadow=!0,z.add(A),d&&o.detail(A,d),A}s(e.tower,"TowerDeck",o.low?198:360,Array.from({length:8},(z,k)=>[0,13+k*15.5,0])),s(e.carriage,"Rollers",172);for(const[z,k]of["NorthArm","SouthArm"].entries())s(e.arms[z],k,0),e.arms[z].getObjectByName("Stand-in chords").visible=!1;const M=s(e.tower,"Hoist",325),l=()=>{M.position.y=e.carriage.position.y+2.73,M.scale.y=139.55-M.position.y},y=e.setChopsticks;e.setChopsticks=z=>{y(z),l()},l(),s(e.qdArm,"Coupling",190),s(i.tankFarm,"Manifold",420,Array.from({length:6},(z,k)=>[-43+k*16,k<2?27:33,17+k%2*2])),s(a.interior,"Hangar",180,Array.from({length:9},(z,k)=>[0,0,-40+10*k])),s(f.horizon,"Services",o.low?198:390,f.services),s(f.horizon,"Cabinet",o.low?138:211,f.cabinets),w.forEach(z=>z.dispose())}class Ks extends Ue{updateMatrixWorld(o){this.visible&&super.updateMatrixWorld(o)}}async function Js(t,{timeOfDay:o="dawn"}={}){var p,r,C;const e=Qs(t).catch(S=>console.warn("Starbase fittings unavailable",S)),i=new Ks;i.name="Starbase • Boca Chica";const a=_s(t,i),f=Fs(a.u),w=Ds(f,t.quality==="low"),m=qs(i,w),n=Os(i,w),s=Es(i,w),M=Ws(i,w,a.u);a.u.roadLight={value:0},a.u.cabX={value:134};const l=Us(t,i,w,a.u);(p=t.startMark)==null||p.call(t,"yard");const y=await e;if(y)try{Zs(y,w,m,s,M,l)}catch(S){console.warn("Starbase fittings unavailable",S)}(r=t.startMark)==null||r.call(t,"fittings");const z=new Ue;z.name="SH 4 / night shift",z.position.set(134,0,-119);const k=Ts(i,z,t);i.add(z),z.visible=!1;const d=Gs(i,w,a.u,s.ventPoints),b=Bs(n,w,a.u),u=$s(t,a.u.field.value);(C=t.startMark)==null||C.call(t,"traffic");let A=!0,h=!1,P=0,L=!1;const v=S=>D=>{S(D),L=!0};function x(S){a.setTimeOfDay(S)&&typeof S!="number"&&(A=!0)}x(o);function c(S,D,q,j){h||(P=D??P+S,L&&a.sun.shadow.intensity>0&&(a.sun.shadow.needsUpdate=!0,L=!1),a.u.roadLight.value=z.visible?1:0,a.u.cabX.value=z.position.x,u.update(S),a.update(P,j),w.lod(q??u.camera))}function T(S,D=u.camera,q=!1){a.attach(S),q||w.lod(D),k.prepare(S,D,a.u.roadLight),l.reflect(S,D,P,A),A=!1}function g(S){T(S),u.render(S)}function R(){if(h)return;h=!0,k.dispose(),l.dispose(),u.dispose(),a.dispose(),M.contactMap.dispose();const S=new Set(Object.values(f)),D=new Set;i.traverse(q=>{q.geometry&&D.add(q.geometry),q.material&&S.add(q.material),q.isInstancedMesh&&q.dispose()}),D.forEach(q=>q.dispose()),S.forEach(q=>{var j;(j=q.map)==null||j.dispose(),q.dispose()}),i.removeFromParent(),i.clear()}return{group:i,traffic:z,...m,olm:n,...s,...M,ventMist:d,setDeluge:b,setChopsticks:v(m.setChopsticks),setQDArm:v(m.setQDArm),setTimeOfDay:x,padCenter:G(0,La,0),towerTop:G(pt-5,146,3),cameras:u,update:c,prepare:T,render:g,dispose:R,get environment(){return a.environment},get fogColor(){return a.u.airTint.value},aloft:a.aloft,probes:a.probes,sun:a.sun,steel:f.bare}}const Fa=3.3,ot={title:3.4,megabay:62,rollout:Fa+22,decorate:54,countdown:42,liftoff:68,staging:20,catch:64,orbit:38,reentry:72,end:1/0},go=Object.keys(ot),W=(t,o=0,e=1)=>ae.smoothstep(t,o,e),fe=ae.lerp,Ae=ae.clamp;function ao(t,o,e=1){if(t<=o[0][0])return o[0][e];for(let i=1;i<o.length;i++){const a=o[i-1],f=o[i];if(t<=f[0])return fe(a[e],f[e],(t-a[0])/(f[0]-a[0]))}return o[o.length-1][e]}const sa={countdown:[[0,-2133],[22,-170],[29,-30],[32,-10],[42,0]],liftoff:[[0,0],[21,21],[39,57],[42,60],[68,151]],staging:[[0,151],[5,156],[10,161],[20,165]],catch:[[0,165],[12,221],[22,335],[27,389],[50,412],[59,415],[64,420]],reentry:[[0,79846],[34,80720],[42,80974],[46,81013],[50,81136],[64,81150],[72,81158]]},na=[[0,0,0],[2,0,0],[5,20,.008],[10,104,.106],[18,266,.5],[26,414,1.22],[38,694,3.15],[59,1310,9.1],[85,2040,19.8],[120,3490,40],[156,5179,67],[161,5235,70]],en=[[161,5235,70],[165,5170,72],[211,1742,93],[221,1900,95],[246,2020,96],[335,3870,32],[372,2700,10],[389,1261,1.98],[397,247,.58],[403,135,.3],[408,60,.15],[412,26,.068],[415,0,.045]],tn=[[161,5235,70],[221,7350,97],[335,12676,134],[407,16569,144],[507,26500,173],[2101,26442,275],[77618,26434,251],[79350,26853,117],[79846,26732,85],[79938,26432,75],[80173,22991,69],[80412,17692,58],[80640,7918,42],[80974,1110,21],[81013,748,16],[81136,333,.94],[81140,288,.6],[81145,160,.21],[81149,32,.077],[81150,0,.073]],on=[[-2133,"PROP LOAD"],[-1300,"ENGINE CHILL"],[-130,"LOAD COMPLETE"],[-30,"GO FOR LAUNCH"],[-10,"WATER DELUGE"],[-3,"ENGINE START"],[0,"IGNITION"],[2,"LIFTOFF"],[21,"ASCENT"],[56,"MAX-Q"],[62,"ASCENT"],[156,"MECO"],[160,"STAGE SEP"],[165,"BOOSTBACK"],[221,"COAST"],[270,"DESCENT"],[389,"LANDING BURN"],[412,"CATCH"],[79846,"ENTRY"],[80173,"PEAK HEATING"],[80640,"DESCENT"],[80974,"TRANSONIC"],[81013,"SUBSONIC"],[81136,"LANDING BURN"],[81138,"FLIP"],[81143,"APPROACH"],[81150,"SHIP CATCH"]];function an(t,o){if(!sa[t])return null;const e=ao(o,sa[t]),i=m=>[ao(e,m),ao(e,m,2)];let a="";for(const m of on)e>=m[0]&&(a=m[1]);const f=e<0?0:e<.34?Math.ceil(33*e/.34):e<156?33:e<165?3:e<211?13:e<221?3:e<389?0:e<397?13:e<415?3:0,w=e<161?0:e<479?6:e<507?3:e<81136?0:e<81145?3:e<81149?2:e<81150?1:0;return{met:e,event:a,bn:f,sn:w,b:i(e<161?na:en),s:i(e<161?na:tn)}}const at={pad:26/343,road:2+150/343,beach:5484/343},st=8,Lt=38;function sn(t){return{time:0,seed:t,pitch:0,roll:0,dx:0,dy:0,drag:!1,stickX:0,stickY:0,tiltX:0,tiltY:0,stress:0,sum:0,grade:"",sensor:!1}}function nn(t,o){const e=Ae(o-st,0,Lt-st);for(;t.time<e-1e-8;){const i=Math.min(e-t.time,.016666666666666666),a=t.time+=i,f=t.seed,w=t.drag?t.dx:t.tiltX,m=t.drag?t.dy:t.tiltY,n=1-Math.exp(-i*6);t.stickX+=(w-t.stickX)*n,t.stickY+=(m-t.stickY)*n;const s=5.2*Math.sin(a*1.03+f)+3.3*Math.cos(a*1.71-f)+1.5*Math.sin(a*3.9),M=4.5*Math.sin(a*.86-f)+2.5*Math.cos(a*1.9+f)+1.4*Math.sin(a*3.1);t.roll=Ae(t.roll+(s+15*t.stickX-.79*t.roll)*i,-21,21),t.pitch=Ae(t.pitch+(M+12*t.stickY-.82*t.pitch)*i,-16,16);const l=Math.hypot(t.roll/16,t.pitch/12);t.stress=W(l,.09,1),t.sum+=l*l*i}if(e===Lt-st&&!t.grade){const i=Math.sqrt(t.sum/30);t.grade=i<.215?"SMOOTH":i<.58?"BUMPY":"ROUGH"}}function rn(t,o){let e=!1,i="",a=null,f=-1/0;const w=Math.PI/180,m=b=>Math.sign(b)*Ae((Math.abs(b)-.018)*3.8,0,1);let n,s,M;const l=()=>o.entry&&o.t<Lt&&t.settings().gyro&&window.DeviceOrientationEvent;function y(){e&&window.removeEventListener("deviceorientation",z),e=!1,a=null,o.entry&&Object.assign(o.entry,{tiltX:0,tiltY:0,drag:!1,sensor:!1})}function z({beta:b,gamma:u}){var p;if(!Number.isFinite(b)||!Number.isFinite(u)||!l())return;const A=((p=window.screen.orientation)==null?void 0:p.angle)??window.orientation??0;A!==n&&(n=A,s=Math.cos(A*w),M=Math.sin(A*w));const h=b*w,P=u*w,L=Math.cos(h),v=Math.sin(P)*L,x=Math.sin(h),c=v*s+x*M,T=x*s-v*M,g=Math.atan2(T,L*Math.cos(P));(!a||a.angle!==A)&&(a={x:c,pitch:g,angle:A});const R=g-a.pitch;o.entry.tiltX=m(c-a.x),o.entry.tiltY=m(-Math.atan2(Math.sin(R),Math.cos(R))),o.entry.sensor=!0,f=o.t}function k(){const b=l();if(!b||i==="denied"){e&&y();return}b.requestPermission&&i!=="granted"||(e||(e=!0,window.addEventListener("deviceorientation",z)),o.t-f>1.6&&o.entry.sensor&&(a=null,Object.assign(o.entry,{sensor:!1,tiltX:0,tiltY:0})))}async function d(){const b=l();if(!(!(b!=null&&b.requestPermission)||i)){i="pending";try{i=await b.requestPermission()}catch{i="denied"}}}return{sync:k,reset:y,request:d,get needsTap(){var b;return!!((b=l())!=null&&b.requestPermission)&&!i}}}const ut=34,ja=3.28,qa=110-64.88,No=184,Oa=16,ia=[[27,1940,350],[31,610,234],[33,249,118],[ut,No,Oa]];function ln(t){const o=t<31?0:t<33?1:2,[e,i,a]=ia[o],[f,w,m]=ia[o+1],n=f-e,s=Ae((t-e)/n,0,1),M=w-i,l=(a+m)*n+2*M,y=(2*a+m)*n+3*M;return{h:i+s*(-a*n+s*(y-s*l)),v:a+s*(3*l*s-2*y)/n}}function cn(){return{age:0,idle:0,h:No,v:Oa,x:4.4,vx:0,target:4.4,fin:0,held:!1,auto:!1,fuel:ja,power:0,result:"",impact:0,after:0}}function so(t,o,e=0){!t||t.result||(t.idle=0,t.auto=!1,t.held=o,t.target=Ae(t.target+e*.06,-8,8))}function fn(t,o){return t>=5||Math.abs(o)>=6?"HARD CATCH":Math.abs(o)>=2?"CATCH OFFSET":"CATCH"}function vo(t,o){for(;o>1e-8;){if(t.result){t.after+=o;break}const e=Math.min(1/90,o);o-=e,t.age+=e,t.held||(t.idle+=e),t.idle>=15&&(t.auto=!0,t.target=0);const i=e*.45,a=t.target-t.x,f=Ae(13*a-4*t.vx,-14,14);t.fin+=(Ae(f*.065,-.56,.56)-t.fin)*(1-Math.exp(-e*9)),t.vx+=(f-2.5*t.vx)*i,t.x=Ae(t.x+t.vx*i,-8,8);const w=9.81*(1-t.v*Math.abs(t.v)/441),m=15+1.45*Ae((t.h-70)/80,0,1),n=Math.min(m,2.35+1.91*Math.sqrt(t.h)),s=(w+6*(t.v-n))/26;t.power=(t.auto||t.held)&&t.fuel>0?Ae(s,.06,1):0,t.fuel=Math.max(0,t.fuel-t.power*i),t.v+=(w-26*t.power)*i,t.h-=t.v*i,t.h<=0&&(t.result=fn(t.v,t.x),t.impact=t.v,t.power=t.v=t.h=t.fin=0,t.held=!1)}}function dn(t,o,e,i=!1){if(t.act!=="catch"||t.t<ut)return;let a=t.landing;a?vo(a,o):(t.landing=a=cn(),i&&so(a,!0),e&&t.t>=59?(vo(a,40),a.after=t.t-59):vo(a,t.t-ut)),t.t=a.result?59+a.after:ut+(59-ut)*(1-a.h/No)}function no({landing:t,t:o}){return t?ut+t.age+t.after:o}const xo=t=>String(t).padStart(2,"0");function pn(t){return t.auto?"自动回收中，按住画面可接手":t.fuel<=0?"燃料耗尽，左右拖动让圆点居中":t.held?Math.abs(t.target)>=2?t.target>0?"保持按住，向左拖动让圆点居中":"保持按住，向右拖动让圆点居中":Math.abs(t.x)<2?"已对准，继续按住减速":"保持按住，等待圆点回中":"按住点火减速，左右拖动让圆点居中"}function un(t){return t.needsTap&&!t.drag?"轻点启用倾斜，或反向拖动让三角标居中":t.sensor&&!t.drag?"反向倾斜手机，让三角标居中":"反向拖动，让三角标居中"}function hn(t){const o=Math.abs(Math.floor(t));return"T"+(t<0?"-":"+")+xo(Math.floor(o/3600))+":"+xo(Math.floor(o/60)%60)+":"+xo(o%60)}function ft(t,o){t.hidden!==o&&(t.hidden=o)}function Ve(t,o){const e=String(o);t.textContent!==e&&(t.firstChild?t.firstChild.nodeValue=e:t.textContent=e)}const mn={snowflake:'<path d="M12 1v22M2.5 6.5l19 11m0-11l-19 11M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-1-1-5M21 13l-5 1 1 5M17 5l-1 5 5 1M7 19l1-5-5-1"/>',gift:'<path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C-1 6 9-4 12 8c13-2 3-12 0 0" stroke="#efab88"/>',holly:'<path d="M11 14Q3 13 2 4q9 0 9 10m1 0Q14 5 22 6q-2 9-10 8" fill="#77987f"/><circle cx="10" cy="17" r="3" fill="#c25244"/><circle cx="16" cy="16" r="2.5" fill="#ad4539"/>',date:'<text x="1" y="18" font-size="17" fill="currentColor" stroke="none">26</text>'};function gn(t){let o="";return t.forEach((e,i)=>{for(let a=0;a<e;a++){const f=2*Math.PI*a/e+i*.16;o+='<circle cx="'+(15+Math.sin(f)*[3,7.6,12][i])+'" cy="'+(15+Math.cos(f)*[3,7.6,12][i])+'" r="'+(t.length===2?1.85:1.35)+'"/>'}}),'<svg viewBox="0 0 30 30">'+o+"</svg>"}function vn(t){const o=document.createElement("div");o.className="flight26",t.quality==="low"&&o.classList.add("flight-low"),t.ui.append(o);function e(D,q="",j=o){const E=document.createElement("div");return E.className=D,E.innerHTML=q,j.append(E),E}const i=e("curtain"),a=e("slug","<b>STARSHIP</b><small>FLIGHT 26 · 26 DEC 2026</small>"),f=e("tape hide-in-immersive");function w(D,q){const j=e("side "+D,gn(q)+"<section>SPEED <b></b> km/h<br>ALTITUDE <b></b> km</section>",f),[E,_]=j.querySelectorAll("b"),O=j.querySelectorAll("circle");let N=-1;return(F,B)=>{Ve(E,Math.round(F[0])),Ve(_,F[1]<1?F[1].toFixed(1):Math.round(F[1])),N!==B&&(N=B,O.forEach((Y,V)=>Y.style.opacity=V<B?"1":".25"))}}const m=w("heavy",[3,10,20]),n=w("ship",[3,3]),s=e("met","<div></div><small></small>",f),M=e("cue"),l=e("tag"),y=e("return","它回来了。"),z=e("station","",f),k=e("trim","<div><i></i></div><b></b>"),d=k.querySelector("i"),b=e("approach",'<span>ALT <b></b> m</span><span>DESC <b></b> m/s</span><span class="offset">OFFSET <b></b> m<em><u></u><s></s></em></span><span>FUEL <i></i></span>'),u=b.querySelector("em"),A=u.querySelector("u"),h=u.querySelector("s"),P=b.querySelectorAll("b"),L=b.querySelector("i"),v=document.createElement("button");v.className="again",v.textContent="再来一次",v.hidden=!0,o.append(v);const x=e("stamps"),c=e("ghost");for(const[D,q]of Object.entries(mn)){const j=e("stamp",'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.4" fill="none">'+q+"</svg>",x);j.dataset.id=D}const T=new WeakMap;function g(D,q){T.get(D)!==q&&(D.style.opacity=q,T.set(D,q))}let R,p,r=-1,C,S;return{retry(D){v.onpointerup=q=>{if(q.pointerType!=="touch"||!q.isPrimary)return;const j=v.getBoundingClientRect();q.clientX>=j.left&&q.clientX<=j.right&&q.clientY>=j.top&&q.clientY<=j.bottom&&D()},v.onclick=D},pick(D,q){var j;if(!x.hidden)return(j=[...x.children].find(E=>{const _=E.getBoundingClientRect();return D>=_.left&&D<=_.right&&q>=_.top-7&&q<=_.bottom+7}))==null?void 0:j.dataset.id},drag(D,q,j){c.hidden=!D,D&&(c.dataset.id!==D&&(c.dataset.id=D,c.innerHTML=x.querySelector('[data-id="'+D+'"]').innerHTML),c.style.transform="translate("+(q-16)+"px,"+(j-32)+"px)")},draw(D){const{act:q,t:j,hud:E,focus:_,landing:O,step:N}=D;if(ft(o,q==="preview"||q==="arrival"),o.hidden)return;if(ft(x,!(q==="megabay")||!!_),ft(a,q!=="title"),q==="title"){const ue=W(j,.1,.94)*(1-W(j,2.5,3.4));g(a,ue),a.style.transform="translateY("+(1-ue)*5+"px)"}const B=["megabay","rollout","decorate","orbit","reentry"].includes(q);g(i,q==="title"?1:Math.max(B&&!D.walkedIn?1-W(j,0,.65):0,["rollout","orbit","catch","megabay"].includes(q)?W(j,ot[q]-.55,ot[q]):0)),g(y,q==="end"?W(j,2,4):0);let Y=(_==null?void 0:_.text)||"";if(ft(b,!O||!!O.result),ft(v,(O==null?void 0:O.result)!=="HARD CATCH"),O)if(b.hidden){const ue=O.impact>=5?O.impact.toFixed(1)+" m/s":Math.abs(O.x).toFixed(1)+" m";Y=O.result+(O.result==="CATCH"?"":" · "+ue)}else{const ue=Math.floor(O.age*15);(t.quality!=="low"||p!==O||ue!==r||O.h<2)&&(p=O,r=ue,Ve(P[0],O.h.toFixed(1)),Ve(P[1],O.v.toFixed(1)),Ve(P[2],Math.abs(O.x)<.05?"0.0":(O.x>0?"+":"")+O.x.toFixed(1))),C!==O.target&&(C=O.target,A.style.transform="translateX("+O.target*4+"px)"),h.style.transform="translateX("+O.x*4+"px)",u.classList.toggle("aligned",Math.abs(O.x)<2),S!==O.fuel&&(S=O.fuel,L.style.transform="scaleX("+O.fuel/ja+")"),b.classList.toggle("burn",O.power>0),Y=""}const V=D.entry;ft(k,!V||j<st||j>=Lt),k.hidden||(d.style.transform="translate("+V.roll*1.84+"px,"+-V.pitch*1.32+"px)",Ve(k.lastChild,"AOA "+Math.round(60+V.pitch)+"°")),V!=null&&V.grade&&j<43?(Y=V.grade,g(l,W(j,38,38.55)*(1-W(j,42,43)))):g(l,1),Ve(l,Y);let ee="",X=0;function te(ue,J,de){ee=ue,X=W(j,J,J+.7)*(1-W(j,de-1,de))}q==="catch"&&te("超重助推器 · 返回发射塔",.8,6.5),q==="reentry"&&te("星舰 · 一小时后回家",.8,5.8),q==="decorate"&&D.bare&&te("保持原样。轻点箭身，重新挂上。",D.bareAt,D.bareAt+4.5),ft(z,!D.feed),D.feed&&(Ve(z,D.feed.name),g(z,.67+.33*D.feed.flash),z.style.color=D.feed.flash>.42?"#ffdfb2":"#fff"),V!=null&&V.needsTap&&!V.drag&&j<st&&te("轻点启用倾斜，也可直接拖动。",6,st+1);const he=!b.hidden||!k.hidden;if(he&&(ee=b.hidden?un(V):pn(O),X=1),M.classList.toggle("steering",he),M.classList.toggle("trim-cue",!k.hidden),M.classList.toggle("hold",q==="countdown"),Ve(M,ee),g(M,he?1:X*.78),ft(f,!E||!!O||!!V&&j>=st&&j<43),f.hidden)return;const Me=q+Math.floor(j*(q==="liftoff"&&j<1?30:6));Me!==R&&(R=Me,Ve(s.firstChild,hn(E.met)),Ve(s.lastChild,E.event),m(E.b,E.bn),n(E.s,E.sn)),g(f,["countdown","reentry"].includes(q)?W(j,0,.6):1),f.classList.toggle("single",q==="reentry")},dispose(){o.remove()}}}function xn(t){const o=t.userData,e=t.name.split("/")[1],i=e.replaceAll("_"," ").toUpperCase();return o.kind==="engine"?(o.vacuum?"RAPTOR VACUUM":"RAPTOR 3")+" · "+(t.name.startsWith("ship")?"6 ENGINES":"33 ENGINES"):o.kind==="barrel"?i+" · Ø 9 m":e.startsWith("gridfin")?"GRID FIN · 1 OF 3":e.startsWith("flap")?(o.forward?"FORWARD":"AFT")+" FLAP · 1 OF 2":e==="hsr"?"HOT STAGING RING · Ø 9 m":e==="payload_door"?"PAYLOAD DOOR · 0.86 m":e==="nose"?"NOSE CONE · 13.67 m":e.startsWith("catch")?"CATCH PIN · 39 m":i+" · "+(t.name.startsWith("ship")?"SHIP 52.1 m":"SUPER HEAVY 72.3 m")}function bn(t,o,e,i){var h;const{ship:a,booster:f,group:w}=e,m=o.bayCenter.clone().setY(0),n=new Qe;o.interior.traverse(P=>{if(!P.instanceColor||P.name.includes("lamp"))return;const L=new Ye;for(let v=0;v<P.count;v++){P.getColorAt(v,n),P.getMatrixAt(v,L);const[,x,c]=L.elements.slice(12,15);x>44&&x<63&&Math.abs(c-5)<3.2&&Math.abs(L.elements[12])<30&&(L.elements[14]-=39,P.setMatrixAt(v,L)),n.r>1.55*n.b&&L.elements[13]>.35&&(n.lerp(new Qe().setScalar(n.g),.41),P.setColorAt(v,n))}P.instanceColor.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0});for(const P of o.interior.children)((h=P.geometry)==null?void 0:h.type)==="TorusGeometry"&&P.position.z===5&&(P.position.z-=39);const s=o.interior.children.find(P=>{var L,v;return(v=(L=P.material)==null?void 0:L.uniforms)==null?void 0:v.field}),M=new ht(-8,8);if(s){const P=s.material;P.uniforms.stands={value:M},P.fragmentShader=`uniform vec2 stands;
`+P.fragmentShader.replace("gl_FragColor=vec4(c,1.);",`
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
    `)}const l=o.group.parent;w.visible=!1,o.update(0,0,{position:m});let y;try{y=o.probes.take("hangar",l,m.clone().add(new ce(0,24,-8)))}finally{w.visible=!0}const z=new Ue;i.add(z);const k=new ve(new je(70,42),new Xt({color:461584,transparent:!0,depthWrite:!1}));k.position.z=-6.8,k.visible=!1,k.renderOrder=21,i.add(k);const d=new Ft(15069951,0,12);i.add(d),d.position.set(-1.6,1.5,-1.4);function b(P){P.focus&&(P.focus.object.visible=!0),P.focus=null,z.clear(),d.intensity=0,k.visible=!1}function u(P,L){b(P);const v=new ve(L.geometry,L.material);v.rotation.copy(L.rotation);for(const g of L.children)g.name.startsWith("decal-")&&v.add(g.clone(!1));const x=new Sa().setFromObject(v),c=x.getSize(new ce);v.position.copy(x.getCenter(new ce)).negate();const T=i.worldToLocal(L.localToWorld(v.position.clone().negate()));L.visible=!1,z.add(v),P.focus={start:T,text:xn(L),object:L,at:P.t,size:Math.max(...c.toArray()),turn:0}}function A(P,L){const{yaw:v,tilt:x,t:c,spread:T,focus:g}=P,R=i.aspect<1;w.position.copy(m),e.explode(T);const p=1-.38*T;w.scale.setScalar(p),o.supports.visible=T<.025,f.position.set(-8/p,1.02/p+10*T,-8/p),a.position.set(8/p,1.02/p+10*T,-8/p),f.rotation.y=v+.45,a.rotation.y=v+2.22;const r=.12*Math.sin(v)+.08,C=m.clone().add(new ce(Math.sin(r)*49,10.3+x*12,44)),S=m.clone().add(new ce(0,27.3+x*14,-8)),D=P.ink?c-P.ink.at:10,q=W(D,0,.8)*(1-W(D,3.4,4.6));q&&S.lerp(P.ink.point,q);const j=P.act==="arrival",E=j?W(c,.12,3.8):1,_=t.settings().reducedMotion?1:E;o.openDoor(j?W(c,.63,2.89):1),C.z+=112*(1-_),C.y+=5*(1-_),C.x+=12*(1-_),S.y+=11*(1-_);const O=_*(.45+.55*_);if(L(C,S,fe(R?54:46,fe(R?83:75,R?24:16,q),O),0,g?.24:1.15),g){const N=c-g.at,F=W(N,0,.76);z.position.copy(g.start).lerp(new ce(0,.16,-3.6),F),z.rotation.set(.33*F,g.turn+.21*N,.09*F),z.scale.setScalar(fe(p,(R?1.96:3.34)/g.size,F)),d.intensity=15*F,k.visible=!0,k.material.opacity=.82*F,N>9&&b(P)}}return{show:A,select:u,reset:b,env:y,dispose(){z.clear(),d.removeFromParent(),k.geometry.dispose(),k.material.dispose()}}}function yn(t){const o=new Map,e=[];for(const i of Object.values(t.parts)){if(!["barrel","engine"].includes(i.userData.kind))continue;const a=i.parent.name+"-"+(i.userData.kind==="engine"?i.geometry.uuid:"shell");o.has(a)||o.set(a,[]),o.get(a).push(i)}for(const i of o.values()){if(i.length<2)continue;const a=i[0];let f;if(a.userData.kind==="engine")f=new Tt(a.geometry,a.material,i.length),i.forEach((w,m)=>{w.updateMatrix(),f.setMatrixAt(m,w.matrix)});else{const w=i.map(m=>(m.updateMatrix(),m.geometry.clone().applyMatrix4(m.matrix)));f=new ve(Pa(w),a.material),w.forEach(m=>m.dispose())}i[0].parent.add(f),e.push({parts:i,batch:f})}return{set(i,a=!1){for(const{parts:f,batch:w}of e){w.visible=i&&!(a&&w.isInstancedMesh);for(const m of f)m.layers.set(i?3:0)}},dispose(){for(const{batch:i}of e)i.removeFromParent(),i.isInstancedMesh?i.dispose():i.geometry.dispose()}}}function wn(t){const o=t.decorations;let e=[],i=0,a=[],f=0;function w(){o.clear(),e=[],i=0,a=[],f=0}function m(){const y=new Set;t.group.traverse(z=>y.add(z)),o.dress(),o.setTwinkle(.27),t.group.traverse(z=>{if(y.has(z)||!y.has(z.parent))return;const k=z.children.some(A=>A.isPoints),d=!k&&z.parent===t.ship,b=k?1:d?4:3;d&&(z.rotation.y=-1.47,z.children[0].material.uniforms.gain.value=1);const u=z.children.map(A=>{const h=A.isInstancedMesh?A.count:A.geometry.attributes.position.count;return{m:A,count:h,bulb:A.isPoints||A.material.isMeshBasicMaterial}});e.push({o:z,step:b,members:u,anchor:z.position.clone(),order:e.filter(A=>A.step===b).length})})}function n(){if(!e.length){m(),o.setIllumination(0);const y=new Set;for(const{o:z,members:k}of e){z.visible=!1;for(const{m:d}of k){const b=d.material.type+"-"+d.material.customProgramCacheKey()+"-"+(d.material.vertexShader||"");y.has(b)||(y.add(b),a.push(d))}}}}function s(){return n(),a.splice(0)}function M(y){n(),a.length&&(y.act==="decorate"||y.t>=f)&&(y.preload=a.shift(),f=y.t+.16)}function l(y,z,k){var P;const{act:d,t:b,step:u,mark:A}=y;if(y.preload=null,!y.bare&&(d==="rollout"&&b>4.93||d==="decorate"&&!u&&b>.15)&&M(y),["title","preview","arrival","megabay","rollout"].includes(d))return;if(d==="decorate"&&!u){t.update(z);return}if(e.length||m(),y.bare){for(const{o:L}of e)L.visible=!1;o.setIllumination(0),t.update(z);return}if(d==="decorate"||d==="countdown"||d==="liftoff"&&b<40){const L=d==="decorate"?u:4,v=d==="decorate"?Math.max(0,b-A):8;o.setIllumination(L<2?0:L===2?W(v,.04,2.16):1);for(const{o:x,step:c,members:T,anchor:g,order:R}of e){if(x.visible=L>=c,x.visible&&c>1){const p=c===4,r=L>c?8:v-(p?.05:R*.23),C=p?1.37:.85,S=W(r,0,C),D=Math.max(0,r-C),q=Math.exp(-D*3.8)*Math.sin(D*10.6),j=y.quiet?0:1;x.visible=r>0,x.position.copy(g);const E=W(r,0,p?1.37:.68);if(x.scale.setScalar(Math.max(1e-4,E*(1+.056*q*j))),p){x.rotation.y=-1.47+j*((1-S)*.92+.11*q),x.rotation.z=0,x.scale.x*=.32+.68*W(r,.22,1.28),x.children[1].material.uniforms.gain.value=.3+.7*W(r,.47,1.32);const _=W(r,1.21,1.96);x.children[0].material.uniforms.gain.value=.72+.28*_+j*.37*_*Math.exp(-((r-1.91)**2)/.08)}else{const _=g.x<0?-1:1;x.scale.y*=.65+.35*S,x.userData.swing=j*_*(.52*(1-S)+.51*Math.exp(-D*2.19)*Math.sin(D*9.25))}}if(c===1)for(const{m:p,count:r,bulb:C}of T){const S=C?2:1,D=L<S?0:L>S||d!=="decorate"?1:W(v,0,S===1?2.43:2.17),q=x.parent===t.ship?.57:0,j=x.parent===t.ship?1:.57,E=Math.min(1,Math.max(0,(D-q)/(j-q)));p.isInstancedMesh?p.count=Math.floor(r*E):p.geometry.setDrawRange(0,p.isPoints?Math.floor(r*E):30*Math.floor(r*E/30)),(P=p.material.uniforms)!=null&&P.pixels&&(p.material.uniforms.pixels.value=y.pixels)}}}const h=["staging","catch","orbit","reentry","end"].includes(d);if(!i&&(h||d==="liftoff"&&b>=40)){const L=h?6:b-40;!k&&z>L&&o.update(z-L),o.detach("maxq"),i=1,z=L}t.update(z)}return{clear:w,show:l,prime:s}}const Mn=["PAD","LONG LENS","TOWER","ONBOARD"],eo=(...t)=>new ce(...t);function Io(t){return t.act==="countdown"&&t.t>=32||t.act==="liftoff"||t.act==="staging"}const Ea=t=>t.t+(t.act==="countdown"?-42:t.act==="liftoff"?0:68);function Na({act:t,t:o}){return t==="countdown"?[o<39?2:1]:t==="staging"?o<7||o>=13.6?[2]:[4,"STAGE SEP"]:o<1.9?[1]:o<5.8?[1,"ROADSIDE"]:o<9.2?[3,"AERIAL"]:o<36||o>=55?[2]:[2,o<45?"TRACKING":"MAX-Q"]}function zn(t,o){var i;if(!Io(t))return;const e=(i=t.feed)!=null&&i.manual?t.feed.index:Na(t)[0];t.override={index:1+(e-1+o+4)%4,at:Ea(t)},Ia(t)}function Ia(t){var m;if(!Io(t)){t.override=t.feed=null;return}const o=Ea(t);t.override&&o-t.override.at>=8&&(t.override=null);const[e,i]=t.override?[t.override.index]:Na(t),a=i?"AUTO · "+i:"CAM "+e+" · "+Mn[e-1],f=!!t.override,w=((m=t.feed)==null?void 0:m.name)===a&&f===t.feed.manual?t.feed.cut:o;t.feed={index:e,manual:f,name:a,cut:w,flash:1-W(o-w,0,.55),extra:i}}function kn(t,o,e,i){var d,b;const{index:a,manual:f,extra:w}=t.feed,{t:m,space:n,hud:s}=t,M=e.group.position.y,l=t.act==="staging",y=o.aspect<1;if(!f&&w)return;if(a===4){const u=l&&m>=10,A=u?e.ship:e.booster;A.updateWorldMatrix(!0,!1);const h=(c,T,g)=>eo(c,T,g).applyMatrix4(A.matrixWorld),P=u?26:37,v=((u?(d=s==null?void 0:s.s)==null?void 0:d[1]:(b=s==null?void 0:s.b)==null?void 0:b[1])??0)>1.5&&!u,x=v?h(y?5:9,P+70,-2):h(y?7:14,0,-3);return i(h(6.4,P,-1.4),x,y?90:69,0,.09),o.up.copy(eo(0,0,v?-1:1).transformDirection(A.matrixWorld)),o.lookAt(x),o.updateMatrixWorld(),t.lens=2,n&&(t.downlink=!0),s.met>=0?.0036:36e-5}if(a===2){if(f){const u=Eo();if(n)i([124,-342,-1350],[0,0,0],(l?8.8:7.7)*(y?1.72:1),0,48);else{const A=W(M,24,230);i(u.from,[-14+A*14,M+56-67*A,0],2.08+A*1.83,0,55)}}return t.warp=n?eo(0,0,0):eo(0,M,0),s.met>at.beach?82e-6:0}if(a===1&&(t.lens=1),!f)return;const z=a===3,k=z?Ra():ro();if(n)i(z?[-510,-398,231]:[85,-644,-218],[0,0,0],(z?14:12)*(y?1.73:1),z?-.12:.05,10);else if(z){const u=W(M,20,137);i([-9.8,k.from[1]+3,-15.75],[0,96+u*(M-74),1],Math.max(1.1,58/(1+Math.max(0,M-120)/68)),-.17,.16)}else i(k.from,[-2.4,M+6,0],Math.max(3,87/(1+(M-20)/46)),0,k.near);return s.met>(z?.4:at.pad)?.0017:0}const lo=2*Math.PI,re=(t,o,e)=>ae.smoothstep(e,t,o),co=t=>t-Math.floor(t);function Re(t){let o=Math.imul(t^1234567,73244475);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/4294967296}const jt=t=>Object.fromEntries(Object.entries(t).map(([o,e])=>[o,{value:e}])),qt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function Sn(t){const o=new Set;t.traverse(e=>{e.geometry&&o.add(e.geometry),e.material&&o.add(e.material),(e.isInstancedMesh||e.isLight)&&o.add(e)});for(const e of o)e.dispose();t.removeFromParent(),t.clear()}function gt(t,o,e){const i=new Ue;i.name="vfx/"+t;const a=[],f=[];let w=!0,m=0;const n={object3d:i,parameters:o,add(s){return a.push(s),i.add(s.object3d),s},onDispose(s){f.push(s)},start(){return m=0,i.visible=!0,n},stop(){return i.visible=!1,n.pass&&(n.pass.enabled=!1),n},set(s,M){return o[s]=M,n},setDepthTexture(s){return o.depth=s,a.forEach(M=>M.setDepthTexture(s)),n},update(s=0,M,l){!w||!i.visible||(m=Number.isFinite(M)?M:m+s,e(m,l,s))},dispose(){w&&(w=!1,a.forEach(s=>s.dispose()),f.forEach(s=>s()),Sn(i))}};return n}let Xe,ra=0;function Yt(t){if(!Xe){const e=new Uint8Array(262144);for(let i=0;i<e.length;i++)e[i]=Re(i)*256;Xe=new wa(e,256,256),Xe.wrapS=Xe.wrapT=io,Xe.magFilter=Ro,Xe.minFilter=_o,Xe.generateMipmaps=!0,Xe.needsUpdate=!0}return ra++,t.onDispose(()=>{--ra||(Xe.dispose(),Xe=null)}),Xe}const $t=`
  uniform sampler2D field;
  vec3 rnd(vec2 p) { return texture2D(field, (p+.5)/256.).rgb; }
  float fbm(vec2 p) {
    return dot(vec3(rnd(p).r, rnd(2.17*p).g, rnd(5.41*p).b),vec3(.56,.29,.15));
  }
`;function Rt(t,o,e,i,a,f=1){const w=new za;w.index=o.index;for(const[n,s]of Object.entries(o.attributes))w.setAttribute(n,s);for(const[n,s]of Object.entries(i)){const M=new wo(new Float32Array(e*s),s);M.setUsage(Aa),w.setAttribute(n,M)}w.instanceCount=e;const m=new ve(w,new Pe({transparent:!0,depthWrite:!1,blending:Dt,...a}));return m.frustumCulled=!1,m.renderOrder=f,t.add(m),m}function An(t=!1){return(t?[[3,1.05,.65,.32],[3,3.08,1.2,.04]]:[[3,1.1,.65,-.5],[10,2.5,.65,-.2],[20,4.4,.65,0]]).flatMap(([e,i,a,f],w)=>Array.from({length:e},(m,n)=>{const s=!t&&!w?[0,.3,-.3][n]*lo:(n+(w?.5:0))*lo/e;return{x:Math.sin(s)*i,z:Math.cos(s)*i,y:f,radius:a,ring:w}}))}const Pn=`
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
  }`,Cn=`
  ${$t}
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
    ${qt}
    gl_FragColor.rgb*=coverage;
  }`;function fo(t,o={}){const e={altitude:0,throttle:1,brightness:1,light:1,flash:1,ship:!1,maxLength:1/0,...o},a=(e.nozzles??An(e.ship)).map((l,y)=>({...l,delay:l.delay??.083*(l.ring??0)+.117*Re(y),seed:Re(y+27),rim:Math.hypot(l.x,l.z)+l.radius})),f=[];let w=0;for(const l of[...a].sort((y,z)=>y.rim-z.rim))(!f.length||l.rim-w>1e-5)&&(f.push({width:l.rim-w,level:0}),w=l.rim),l.band=f[f.length-1];const m=new Ft(16757362,0,160,2),n=gt("plume",e,l=>{var v;const y=re(2200,38e3,e.altitude),z=1+.056*Math.sin(l*64)+.035*Math.sin(l*142),{nozzle:k,state:d}=M.geometry.attributes,b=Math.max(0,e.maxLength??1/0);for(const x of f)x.level=0;let u=0,A=0;for(let x=0;x<a.length;x++){const c=a[x],T=re(c.delay,c.delay+.13,l)*e.throttle*(((v=e.levels)==null?void 0:v[x])??1)*(x<(e.count??a.length)?1:0);if(T<=0)continue;A+=T,c.band.level=Math.max(c.band.level,T),k.setXYZW(u,c.x,c.z,c.radius,0);const g=T*e.brightness*(1+.09*Math.sin(l*81+x));d.setXYZW(u,g,Math.min(b,(13+9*c.seed)*(1+.36*y)*Math.sqrt(T)),c.seed*50,c.y??0),u++}const h=e.ship?0:1-y,P=h*re(13,26,A),L=h*e.flash*(1-re(.24,.86,l));if(u&&b>0){let x=0,c=0;for(let g=f.length-1;g>=0;g--)c=Math.min(1,Math.max(c,f[g].level)),x+=f[g].width*c*(2-c);const T=Math.min(b,(34+Math.sqrt(A)*13+y*91+51*P)*re(0,.42,l));k.setXYZW(u,0,0,x,1),d.setXYZW(u,Math.min(1,A*.27)*z*e.brightness,T,9,l*8.3),u++}M.geometry.instanceCount=u,M.visible=u>0&&b>0,d.needsUpdate=k.needsUpdate=!0,s.vacuum.value=y,s.cluster.value=P,s.ignition.value=L,s.time.value=l,m.position.set(.28*Math.cos(l*11),-4.5,.3*Math.sin(l*8)),m.color.setRGB(1,.34+.15*z,.19+.12*z),m.intensity=e.light*A*(185+260*P+550*L)*z}),s=jt({field:Yt(n),vacuum:0,time:0,cluster:0,ignition:0}),M=Rt(n.object3d,new kt(1,1,1,16,32,!0),a.length+1,{nozzle:4,state:4},{vertexShader:Pn,fragmentShader:Cn,uniforms:s,side:ns});return n.object3d.add(m),n.light=m,n}const Gt=new Map;function Tn(t,o){const e=t.asset("spacex/vfx/scatter.webp");if(!Gt.has(e)){const a=new ga().load(e);a.flipY=!1,Gt.set(e,{texture:a,refs:0})}const i=Gt.get(e);return i.refs++,o.onDispose(()=>{--i.refs||(i.texture.dispose(),Gt.delete(e))}),i.texture}function Dn(){return Array.from(Gt.values()).some(t=>!t.texture.image)}const Ln=`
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
  }`,Rn=`
  ${$t}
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
    ${qt}
  }`;function uo(t,o,e,i=5){const a=t.quality==="low",f=Math.ceil(e*t.profile.particles),w=jt({field:Yt(o),atlas:Tn(t,o),time:0,ambient:1,radius:1,jet:0,sceneDepth:null,clipPlanes:new ht}),m=o.parameters.ground?new je(1,1,3,8):new je(1,1),n=Rt(o.object3d,m,f,{centerSize:4,shape:4,light:4},{vertexShader:Ln,fragmentShader:Rn,uniforms:w,defines:{...a?{CHEAP:1}:{},...o.parameters.ground?{ON_GROUND:1}:{}},blending:ka},i),s=n.geometry,M=s.attributes,l=Array.from({length:f},(k,d)=>({i:d,r:Re(d+101),s:Re(d+411),q:Re(d+756),k:Re(d+981),tile:Math.floor(Re(d+511)*16),x:0,y:0,z:0,angle:0,size:1,aspect:1,alpha:0,dust:0,fire:0,lamp:0,mirror:null})),y=new Ye,z=[];return(k,d,b,u=1)=>{n.updateWorldMatrix(!0,!1),d&&(d.updateWorldMatrix(!0,!1),y.multiplyMatrices(d.matrixWorldInverse,n.matrixWorld));const A=y.elements;w.time.value=k,w.ambient.value=u,w.radius.value=o.parameters.radius??1,w.jet.value=o.parameters.jet??0,w.sceneDepth.value=o.parameters.depth??null,d!=null&&d.isPerspectiveCamera&&w.sceneDepth.value?w.clipPlanes.value.set(d.near,d.far):w.clipPlanes.value.set(0,0),z.length=0;for(const h of l)if(h.alpha=0,b(h,f),!(h.alpha<.002||h.size<=.01)){if(h.depth=A[2]*h.x+A[6]*h.y+A[10]*h.z+A[14],o.parameters.ground){if(h.depth>=0)continue;h.alpha*=ae.smoothstep(-h.depth,.04*h.size,.38*h.size)}z.push(h)}z.sort((h,P)=>h.depth-P.depth),z.forEach((h,P)=>{M.centerSize.setXYZW(P,h.x,h.y,h.z,h.size),M.shape.setXYZW(P,h.aspect,h.angle,h.alpha,h.tile),M.light.setXYZW(P,h.dust,h.fire,h.lamp,h.mirror??A[0]*h.x+A[8]*h.z)}),M.centerSize.needsUpdate=M.shape.needsUpdate=M.light.needsUpdate=!0,s.instanceCount=z.length,n.visible=z.length>0}}const Ua=t=>4.1*Math.max(0,t-.29)**2;function _n(t,o={}){const e={height:4,intensity:1,...o},i=new Ft(16768441,0,58),a=gt("hotstaging",e,(s,M,l)=>{const y=e.gap??Ua(s),z=re(0,.135,s)*(1-re(.36,1.46,s))*e.intensity;m.energy.value=z,m.clock.value=s,n.visible=z>.001,i.intensity=z*(1850+74*Math.sin(63*s));const k=Math.cos(e.tip??0),d=Math.abs(Math.sin(e.tip??0)),b=Math.max(0,36.3*k+4.65*d-36.3,-36.55*k+5.3*d-36.3),u=Math.max(0,y-b-.025);f.object3d.position.y=e.height/2+y,f.set("maxLength",u),f.set("throttle",re(.14,1.14,s)*e.intensity).set("light",.26+.74*re(1.22,3.4,s)),f.set("brightness",re(.36,1.69,s)*re(.025,2.8,u)*.7),f.update(l,s,M),f.light.position.y=-Math.min(4.5,.46+.55*u),w(s,M,A=>{const h=s-.53*A.k;if(h<=0)return;const P=A.i*2.39996,L=4.4+h*(9+A.s*17);A.x=L*Math.cos(P),A.y=h*(A.q-.82)*9-2.1*h*h,A.z=L*Math.sin(P),A.size=4.2+h*(10+A.k*16),A.angle=(A.s-.5)*.54,A.aspect=.48+A.r*.37,A.alpha=re(0,.24,h)*(1-re(.15,2.54,h))*.052*(1-.78*re(.65,1.53,s)),A.lamp=z*1.67,A.fire=z*1.66},1.37)});a.object3d.add(i);const f=a.add(fo(t,{ship:!0,altitude:67e3})),w=uo(t,a,52),m=jt({field:Yt(a),energy:0,clock:0}),n=Rt(a.object3d,new je(1,1),32,{spray:4},{uniforms:m,side:St,forceSinglePass:!0,vertexShader:`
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
      ${$t}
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
        ${qt}
      }`},2);for(let s=0;s<32;s++)n.geometry.attributes.spray.setXYZW(s,lo*(s+.5)/32,10+Re(s)*13,(Re(s+59)-.63)*.47,Re(s+26)*100);return a}const me=(...t)=>new ce(...t),la=t=>t.isVector3?t:me(...t),ca=Math.PI/2,ko=38.955,Wa=112,Fn=110,jn=[[46,2600],[50,940],[54,600],[59,210],[63,77],[64,Wa-ko]],to=t=>Ae(.36+t,.035,.88),Ut=[[[-47,39,38],[0,27,0]],[[-6.5,19,3.3],[-4,42,10]],[[13,48,10],[2,13,1]],[[25,36,54],[0,25,0]],[[-69,26,40],[0,23,0]]];function qn(t,o,e,i,a,f,w,m){const{booster:n,ship:s,group:M}=a,l=new ya(12770303,7824467),y=new Fo(16772311),z=new Ft(16752206,0,120);o.add(l,y,z,e);const k=new ve(new kt(4.5,4.5,1,12),new Xt({color:7567745}));k.visible=!1,o.add(k);function d(){const _=n.visible?s.visible?124.4:72.3:52.1;k.scale.y=_,k.position.copy(M.position),k.position.y+=_/2,k.visible=!0,M.visible=!1;try{i.prepare(o,e,!0)}finally{M.visible=!0,k.visible=!1}}const b=i.group.getObjectByName("Boca Chica tidal flats");let u=!1,A=!1,h=0,P,L,v,x;const c=me(),T=me(),g=new Bt;let R,p,r,C,S;const D={fwdL:null,fwdR:null,aftL:null,aftR:null};function q(_,O,N,F){_===D.fwdL&&O===D.fwdR&&N===D.aftL&&F===D.aftR||(D.fwdL=_,D.fwdR=O,D.aftL=N,D.aftR=F,a.setFlaps(D))}function j(_,O,N,F=0,B=.24){O.isVector3?E.aim.copy(O):E.aim.fromArray(O),_.isVector3?e.position.copy(_):e.position.fromArray(_),e.up.set(0,1,0),R!==F||!c.equals(e.position)||!T.equals(E.aim)?(e.lookAt(E.aim),e.rotateZ(F),c.copy(e.position),T.copy(E.aim),R=F,g.copy(e.quaternion)):e.quaternion.copy(g),(e.fov!==N||e.near!==B||p!==e.aspect||r!==e.far||C!==e.zoom||S!==e.filmOffset||e.view)&&(e.near=B,e.fov=N,p=e.aspect,r=e.far,C=e.zoom,S=e.filmOffset,e.updateProjectionMatrix())}function E(_,O){const{act:N,t:F,hud:B}=_;A=e.aspect<1,u=t.settings().reducedMotion;const Y=u?0:F,V=B==null?void 0:B.met;_.lens=0,_.downlink=!1,_.guide=null,_.warp=null,_.bloom=.24,_.exposure=1;const ee=N==="preview",X=N==="megabay"||N==="arrival";_.space=N==="orbit"||N==="staging"||N==="liftoff"&&F>=24||N==="catch"&&F<27||N==="reentry"&&F<46;const te=!X&&!_.space,he=N==="countdown"?W(F,0,32):["catch","reentry","end","liftoff"].includes(N)?1:0;i.setTimeOfDay(_.space?"space":he),i.group.visible=te||X,b.visible=!X,i.megaBay.visible=X,i.sun.visible=!X,o.environment=X?w.env:i.environment,o.environmentIntensity=X?1.18:_.space?.93:fe(.36,.66,he),y.position.set(-52,31,-35),X&&y.position.set(-60,65,16),y.color.setHex(X?14807039:16772050),y.intensity=X?.92:_.space?3:fe(.19,.54,he),l.intensity=X?1.15:_.space?.54:fe(.27,.46,he),z.position.set(13,25,-12),z.color.setHex(16752206),z.intensity=te?1350*(1-he):0,h=0;let Me=61,ue=.83,J=0,de=1,_e=0,Se=0,Be=.08,Ee=.11,pe=0;_.quiet=u;let ye=0,ge=0,U=0,Z=0;if(M.scale.setScalar(1),M.position.set(0,te?20:0,0),M.rotation.set(0,te?ca:0,0),n.position.set(0,0,0),n.rotation.set(0,0,0),s.position.set(0,72.3,0),s.rotation.set(0,0,0),n.visible=s.visible=!0,a.openPayloadDoor(0),f.start(),ee)s.visible=!1,Me=108,ue=.38,j([-850,13,-2810],A?[-16,58,0]:[-58,56,0],A?4.5:4.12,0,38),_.warp=me(-31,71,0),_.bloom=.47,_.exposure=1.01;else if(X)w.show(_,j);else if(N==="rollout"){const I=F-Fa;if(I<0)s.visible=!1,j([61.13-Y*2.1,2.3,-92],[-10,57,0],A?63:59);else{const H=W(I,0,8),$=W(I,13,19.7);J=1.29*(1-W(I,8,12.96)),Me=fe(76,133.95,H)-$*(133.95-92.3-ko),ue=W(I,19.8,22)*.67;const Q=14.8*(Math.cos(J)-1),le=-14.8*Math.sin(J);s.position.set(-le,Me-ko-20,Q),s.rotation.y=J,z.position.set(34,111,12),z.color.setHex(16768438),z.intensity=1780,l.intensity=.36,I<12.8?j([146.48+(u?0:I*.81),146,52],[-6,76+H*22,-10],A?49:41):j([-9.8,139,-15.75],[0,98,1],47,-.17,.12)}}else if(N==="decorate"){de=0;const I=[0,9,21,32,44].filter(Zt=>Zt<=F).length-1;I>_.step&&(_.step=I,_.mark=[0,9,21,32,44][I]);const H=_.step,$=W(F-_.mark,.05,2.46),Q=[50,66,85,85,144],le=W(F-_.mark,1.82,6.73),ze=H===3?fe(85,144,le):H===4?144:H<1?50:fe(Q[H-1],Q[H],$),Ce=W(F,46.1,51.2),Ze=ze+.75*Math.sin(Y*.26),Ke=H===3?1-le:0,vt=W(ze,110,143),Qt=me(-9-Ke*4,Ze+2.2-vt*3.65,-28+6*Ke+vt*4).lerp(me(-84,7,-316),Ce),Ot=me(0,Ze,0).lerp(me(-12,69,0),Ce);j(Qt,Ot,fe(43-12*W(ze,112,142),31,Ce)),z.position.set(17,38,-14),z.intensity=fe(54,260,Ce),_.bloom=.137,_.exposure=1.04}else if(N==="countdown"){if(ye=W(F,0,28),de=W(F,38,41.8),_e=W(F,32,35),f.use("mist",F,{rate:W(F,0,6)}),_e&&f.use("steam",V,{water:_e,ambient:1}),F<8){const I=u?1:W(F,0,5.4);j(me(-84,7,-316).lerp(me(-34,56+Y*2,-108),I),me(-12,69,0).lerp(me(0,68+Y*2,0),I),fe(31,36,I))}else if(F<27.5)j([-112,5,-342],[-12,67,0],29);else if(F<32)j([-259,172,316],[-2,64,0],30);else if(F<39)j([1480,6.25,-5280],[-17,70,0],2.18,0,40);else{const I=ro(),H=u?1:W(F,39,41.62);j(me(14,4,-51).lerp(la(I.from),H),me(0,26,0).lerp(la(I.to),H),fe(49,I.fov,H),0,I.near)}_.exposure=fe(1.04,.94,he),_.bloom=fe(.22,.145,he)}else if(N==="liftoff"){ye=1-W(V,6,115);const I=B.b[1]*1e3,H=te?I+20:0;if(M.position.y=H,_e=1-W(F,9,19),f.use("main",V,{altitude:I,count:33,throttle:1,light:1,brightness:fe(1,1.14,W(F,5,10))}),te){f.use("steam",V,{water:_e,power:1.12,ambient:1+.26*W(F,0,.42),jet:H}),F<5.28&&f.use("sparks",F),F<1.9&&f.use("mist",ot.countdown+F,{rate:1-W(F,0,1.9)});const $=1-W(F,0,.16);if(_.exposure=.84-.26*(1-W(F,0,1.3))+.36*$,_.bloom=.065+.08*$+.085*W(F,1.76,2.28),F<1.9){const Q=ro();j(Q.from,Q.to,Q.fov,0,Q.near),h=F>at.pad?.0018:0}else if(F<5.8){const Q=_a();j(Q.from,[-12+.18*Math.sin(Y*2),68+I*.51+.24*Math.sin(Y*2.6),0],60),h=F>at.road?.0015:0}else if(F<9.2)j([-227,191,381],[-8,63+I*.67,0],35);else{const Q=Eo(),le=W(F,11,21);j(Q.from,[-9,H+12-113*le,0],3.75+3.03*le,0,120),_.warp=me(0,H,0),h=F>at.beach?94e-6:0}}else{const $=W(F,24,68),Q=W(F,55,68);if(Se=fe(.97,.084,$),M.rotation.z=-.13-.9*$,F>=55&&M.rotateY(Math.PI-.35),M.position.copy(me(0,-68-2*Q,0).applyQuaternion(M.quaternion)),F<36)j([47,0,544],[0,-4,0],24,-.02);else if(F<45){const le=W(F,40.28,42.4),ze=W(F,40.02,42.05),Ce=me(0,fe(51,-9,le),0).applyQuaternion(M.quaternion);j([47,31-17*le,-74-15*ze],Ce,(A?51:28)+ze*12,.07)}else F<55?j([11,-64,44],[-33,-52,0],55,.32):j([5*(1-Q),Q,530+33*Q],[0,0,0],19-2*Q,A?.83+.04*Q:0)}}else if(N==="staging"){const I=F-10,H=Ua(I*.64),$=W(F,12.7,20)*2.84;Se=.084,M.rotation.z=-1.03,M.rotateY(Math.PI-.35),M.position.copy(me(0,-70,0).applyQuaternion(M.quaternion)),s.position.y+=H,n.rotation.z=$,n.position.copy(me(0,-36,0).applyQuaternion(n.quaternion)).add(me(0,36,0));const Q=W(F,0,1.6);let le=null;F>=4.56&&F<5&&(le=E.shutdown??(E.shutdown=new Float32Array(33).fill(1)),le.fill(1-W(F,4.69,5),3,13),le.fill(1-W(F,4.56,4.87),13)),f.use("main",F+151,{altitude:B.b[1]*1e3,count:F<5?33:3,levels:le,throttle:1,brightness:fe(1.14,1,Q),light:fe(1,.28,Q)}),I>=0&&f.use("sep",I*.64,{gap:H,tip:$}),F<7?j([0,1,563],[0,0,0],17,A?.87:0):F<13.6?j([4,2,98],[0,0,0],A?52:32,-.08):j([0,0,587],[14,8,0],fe(17,22,W(F,14,20)),A?.89:0)}else if(N==="catch"){s.visible=!1;const I=_.landing;if(Z=.23*W(F,11,17)*(1-W(F,37,46)),F<27)Se=.09+.82*W(F,13,27),M.rotation.z=1.81*(1-W(F,8,21))+.09,M.position.copy(me(0,-36,0).applyQuaternion(M.quaternion)),F<12.8&&f.use("return",V-165),F<13?j([18,30,-415],[0,0,0],17):F<22?j([15,37,36],[0,10,0],56,.25):j([60,-344,530],[0,0,0],20);else{const H=qa;if(Me=Fn,!I)M.position.set(fe(16,-4.4,W(F,27,ut)),B.b[1]*1e3,0),f.use("land",V-389,{height:M.position.y}),F<32.6&&j([-89,15,-788],[0,M.position.y+20,0],fe(17,10,W(F,28,32.6)),0,12);else{const $=I.result==="HARD CATCH",Q=$?1.04:I.result==="CATCH OFFSET"?.29:.056,le=u?0:Q*Math.exp(-I.after*4)*Math.sin(I.after*19);Me-=le,M.position.set(-I.x,H+I.h-le,0),ue=.68*W(I.h,0,17),I.power>0&&(f.use("main",I.age+1,{count:3,altitude:M.position.y,throttle:.56+.44*I.power,brightness:1.16,light:1}),_.warp=M.position.clone()),I.result&&(f.use("vent",I.after,{rate:W(I.after,0,.61)*(1-W(I.after,2.6,5))}),$&&I.after<1&&f.use("contact",I.after),h=u?0:Q*.009*Math.exp(-I.after*5))}if(F>=32.6){const $=I?I.h:M.position.y-H,Q=1-W($,4,32),le=119+.95*$-50*Q,ze=me(-5,84+$*.62+22*Q,0);j(ze.clone().add(me(-.38*le,.36*le,-le)),ze,(A?56:46)-Q*(A?0:14),0,1)}}}else if(N==="orbit"){n.visible=!1,s.position.y=0,a.openPayloadDoor(W(F,.6,4)*(1-W(F,22,28)));const I=u?1:W(F,3,21),H=_.yaw+.54-.37*I,$=A?Math.max(104,49/e.aspect):fe(38,87,I),Q=me(A?-15:fe(-3,-12,I),fe(35.6,26,I),-6);j(Q.clone().add(me($*Math.sin(H),-4+_.tilt*32,-$*Math.cos(H))),Q,A?69:42,-.07),Be=.15+.07*I,Ee=-.14,_.bloom=.32,_.exposure=1,y.intensity=1.52,y.position.set(-86,59,-21),o.environmentIntensity=.91,l.intensity=.35}else if(N==="reentry"&&F<46){n.visible=!1,s.position.y=0;const I=_.entry,H=1-W(F,38,41),$=I.stress*H,Q=I.pitch*H*Math.PI/180,le=I.roll*H*Math.PI/180,ze=I.stickX*H*.31,Ce=I.stickY*H*.29;q(to(Ce+ze),to(Ce-ze),to(-Ce+ze),to(-Ce-ze)),U=null,ge=W(F,1,13)*(1-W(F,32,45)),h=26e-5+.0045*$,f.use("heat",F,{heat:ge*(1.67+$*.96),stress:$,metal:W(F,4,19)*(1-W(F,30,49))*(.54+.48*$)}),ge*=.33+.48*W(F,23,34),y.intensity=1.16,_.exposure=.82,_.bloom=.27,pe=W(F,18,42),Be=-.42+.76*pe,Ee=.27*Math.sin(Y*.079),F<15||F>=29?(M.rotation.set(Q,le,0,"YXZ"),M.position.set(0,-26,0).applyQuaternion(M.quaternion).y+=26):(Ee+=le,Be-=Q*.9),F<15?j(...Ut[0],A?62:34,A?.12:1.33):F<24?(j(...Ut[1],49,-.86,.06),A&&e.rotateY(.177)):F<29?j(...Ut[2],61,-.74):F<38?j(...Ut[3],A?60:33,A?.09:1.32):j(...Ut[4],40,A?.34:1.36)}else{const I=N==="end"?8+F:F-64,H=N==="end"?72:F,$=1-W(H,52,56.7),Q=ao(H,jn);if(n.visible=!1,s.position.y=0,M.rotation.set($*1.41,ca,0,"YXZ"),M.position.set(70*$,Q,0),Me=Wa,ue=.85*(1-W(H,60.3,63.94)),ge=.24*(1-W(H,46,59)),U=$*.48,H>=50&&H<64&&f.use("upper",H-50,{count:B.sn,throttle:1,altitude:Q,brightness:.99}),I>=0&&I<14&&f.use("residual",I,{rate:W(I,0,1)*(1-W(I,6,14))},Q+5),H<57)j([14,Q-55,-262],[35*$,Q+12,0],A?37:26);else if(N==="reentry")j([-108,83,-202],[-8,94+Math.max(0,Q-82)*.85,0],26);else{const le=W(Y,0,14);j([-258-47*le,99,-228],A?[-12,74,0]:[38,75,-39],fe(25,27,le))}}if(_.feed&&(h=kn(_,e,a,j)??h,_.downlink&&(Se=0,pe=.94,Be=1.21,Ee=.32),_.feed.manual&&_.feed.index!==2&&(_.warp=null)),h&&!u){const H=N==="reentry"||N==="catch"?no(_)*.32:F;e.rotateX(h*(Math.sin(H*66)+.6*Math.sin(H*113))),e.rotateY(h*Math.sin(H*49))}e.updateMatrixWorld(),te&&((Me!==P||ue!==L||J!==v)&&(i.setChopsticks({height:Me,open:ue,swing:J}),P=Me,L=ue,v=J),de!==x&&(i.setQDArm(de),x=de),i.setDeluge(_e)),s.visible&&U!==null&&q(U,U*.94,U*.76,U*.8);const ne=_.landing?_.landing.fin*W(_.landing.h,1.4,5):null;if(n.visible&&a.setGridFins(ne!=null?[ne,-ne,ne*.6]:[Z*Math.sin(F),Z*Math.sin(F+.7),Z*Math.cos(F)]),a.setPadLight(te?1-he:0),a.setFrost(ye,ye*.96),a.setHeat(ge),m.update(_,e,_.pixels,Se,Be,Ee,pe),_.space){const I=W(Se,.17,.98);I>0&&(o.environment=i.aloft(I*.78))}else{i.traffic.visible=ee||N==="rollout",ee?i.traffic.position.x=134-Y%54*11.4:N==="rollout"&&(i.traffic.position.x=27-Y*8.7);const I=N==="countdown"?54+F+he*175:N==="liftoff"?271+F:N==="catch"?590+no(_):N==="reentry"?850+F:N==="end"?922+F:F,H=N==="liftoff"?ot.decorate+ot.countdown+F:N==="countdown"?ot.decorate+F:N==="megabay"?3.8+F:no(_);i.update(O,H,e,I),te&&d(),X&&(o.environment=w.env)}}return E.dispose=()=>{k.material.dispose(),k.geometry.dispose()},E.aim=new ce,E}function bo(t,o={}){const e={ports:[[0,0,0,7,1]],wind:2.1,ambient:.72,warm:.72,rate:1,...o},i=[0,0,0],a=gt("venting",e,(w,m)=>{f(w,m,(n,s)=>{const M=n.i%e.ports.length,l=e.ports[M],y=l[3]??7,z=l[4]??1;n.mirror=-y;const k=co((n.i-M)/s+w/6+n.r*.017),d=k*k*6,b=w-d,u=(.86+.14*Math.sin(b*2+M))*(1-Math.exp(-2.8*d)),A=Math.sin(b*3),h=e.sample?(e.sample(b,M,i),i):l;n.x=h[0]+z*(y*.68*u+e.wind*d+(n.s-.5)*d*.68),n.y=h[1]+z*(A*d*.24-d*(.58+d*.44)+(n.k-.5)*d*.75),n.z=h[2]+z*(n.q-.5)*(.13+d*1.37),n.size=z*(.56+d*(1.28+1.32*n.q)),n.aspect=.65+.34*n.r,n.angle=-.17*Math.sign(y)+k*(n.s-.5),n.alpha=re(0,.018,d)*(1-re(.23,1,k))*(.55+.37*u)*e.rate,n.lamp=e.warm*(.45+n.r*.62)*(1-.48*k)},e.ambient)}),f=uo(t,a,e.ports.length*73);return a}function Ga(t,o={}){const e={ground:!0,radius:1,wind:2.2,power:1,ambient:.55,duration:10,water:1,...o},i=gt("groundcloud",e,(f,w)=>{const m=e.power*re(0,.37,f)*(1-re(6.4,12,f)),n=e.radius;a(f,w,(s,M)=>{const{i:l,r:y,s:z,q:k,k:d}=s,b=l*2.39996,u=Math.sin(b),A=Math.cos(b);if(s.mirror=-u,l%7===0&&f<2){const p=co(f*.72+z);s.size=(3+p*12)*e.radius,s.x=u*(3+p*14)*e.radius,s.z=A*(3+p*14)*e.radius,s.y=(1.1+2.4*Math.sin(p*Math.PI))*n,s.aspect=.55,s.angle=s.dust=0,s.alpha=re(-4,-2,f)*(1-re(.3,2,f))*Math.sin(p*Math.PI)*e.water,s.fire=m;return}if(l%7===0||l%11===2){const p=co(.48*f+z),r=(8+p*(56+40*k))*n;s.size=(27+p*80)*n,s.x=u*r+e.wind*p,s.z=A*r*.74;const C=re(.1,.78,Math.abs(u));s.y=s.size*(.074+.07*k+.09*C),s.aspect=.44+.22*d+.18*C,s.angle=(d-.5)*.36-u*p*.16,s.alpha=(e.opacity??1)*re(l%7===0?2:.14,l%7===0?2.7:.94,f)*(1-re(e.duration-2,e.duration+2,f))*Math.sin(p*Math.PI),s.fire=m,s.dust=.09;return}const h=l%4===1,P=(l/M)**2*e.duration+(h?.46:0)+.28*d,L=f-P;if(L<=0)return;const v=re(.14,.84,Math.abs(u)),c=(4+(.72+.49*k)*(.67+.33*v)*(h?1.22:1)*(99*Math.log1p(.74*L)+L*3.8))*n,T=L*.88+d*lo,g=(9+38*Math.sqrt(L)+L*1.6)*(.73+.53*y)*n;s.size=g,s.x=u*c+e.wind*L,s.z=A*c*(.52+.18*v);const R=.31+.69*v;s.x+=u*g*.085*Math.sin(T),s.y=g*(h?.055:(.121+.196*z+.075*Math.sin(T))*R),s.angle=(z-.5)*.28+Math.cos(T)*(h?.04:.27)*u,s.aspect=h?.31:(.83+.39*k)*R,s.size*=.93+.09*Math.cos(T*.55),t.quality==="low"&&(s.size*=1.29,s.aspect/=1.29),s.alpha=(e.opacity??1)*re(0,.57,L)*(1-re(14+z*7,39+d*10,L))*(h?.66:.92)*(.76+.47*d)*(.61+.39*v),s.fire=m*(h?.44:1)*(.65+.62*d),s.dust=h?.85:.08*y},e.ambient)}),a=uo(t,i,224);return i}class On{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const En=new Do(-1,1,1,-1,0,1);class Nn extends it{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}}const In=new Nn;class Un{constructor(o){this._mesh=new ve(In,o)}dispose(){this._mesh.geometry.dispose()}render(o){o.render(this._mesh,En)}get material(){return this._mesh.material}set material(o){this._mesh.material=o}}class Wn extends On{constructor(o,e){super(),this.textureID=e!==void 0?e:"tDiffuse",o instanceof Pe?(this.uniforms=o.uniforms,this.material=o):o&&(this.uniforms=Ma.clone(o.uniforms),this.material=new Pe({name:o.name!==void 0?o.name:"unspecified",defines:Object.assign({},o.defines),uniforms:this.uniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader})),this.fsQuad=new Un(this.material)}render(o,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(o.setRenderTarget(null),this.fsQuad.render(o)):(o.setRenderTarget(e),this.clear&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),this.fsQuad.render(o))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ba(t,o={}){const e={strength:1,length:46,radius:9,...o},i=new ce,a=i.clone();let f=!0;const w=gt("heathaze",e,(l,y)=>{var d,b,u;if(m.lens.value=e.lens||0,e.lens){m.strength.value=0,n.enabled=!0;return}if(n.enabled=f&&e.strength>0&&t.quality!=="low"&&!((d=t.settings)!=null&&d.call(t).reducedMotion),!n.enabled||!y)return;y.updateWorldMatrix(!0,!1),w.object3d.updateWorldMatrix(!0,!1),e.center?i.copy(e.center):i.setFromMatrixPosition(w.object3d.matrixWorld),e.end?a.copy(e.end):a.set(0,-e.length,0).applyMatrix4(w.object3d.matrixWorld);const z=-i.applyMatrix4(y.matrixWorldInverse).z;if(z<y.near){n.enabled=!1;return}i.applyMatrix4(y.projectionMatrix),a.project(y),m.segment.value.set(i.x,i.y,a.x,a.y).multiplyScalar(.5).addScalar(.5),m.radius.value=e.radius*y.projectionMatrix.elements[5]*.5/z;const k=((b=t.renderer)==null?void 0:b.domElement.clientHeight)||((u=t.size)==null?void 0:u.height)||390;m.strength.value=e.strength*(t.quality==="mid"?.8:1.4)/k,m.opaque.value=e.depth||null,m.depthGate.value.set(y.near,y.far,e.depth?z-e.radius:0),m.time.value=l}),m=jt({field:Yt(w),tDiffuse:null,time:0,segment:new To,radius:0,strength:0,lens:0,opaque:null,depthGate:new ce}),n=new Wn(new Pe({depthTest:!1,depthWrite:!1,uniforms:m,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      ${$t}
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
      }`})),s=w.start,M=w.stop;return w.start=()=>(f=!0,s()),w.stop=()=>(f=n.enabled=!1,M()),w.pass=n,w.onDispose(()=>n.dispose()),w}function fa(t,o={}){const e={phase:"return",landingAt:224,cutoff:26,engineCount:13,...o},i=new Float32Array(33).fill(1);let a=!0;const f=gt("boostback",e,(M,l,y)=>{const z=e.phase==="landing"||M>=e.landingAt,k=e.phase==="landing"?M:z?M-e.landingAt:M,d=z?e.cutoff:56,b=k-d,u=(e.throttle??1)*(1-re(-.14,.13,b)),A=k<(z?8:46)?e.engineCount:3,h=!z&&k>=0,P=re(0,.84,k);h&&i.fill(P*(1-re(45.24,46,k)),3),w.set("count",e.count??A).set("throttle",u).set("levels",h?i:null).set("light",h?.28+.72*P:1).set("altitude",e.altitude??(z?120:72e3+4e3*P)).set("brightness",z?1.18:1-.32*P),w.update(y,h?171+k:k,l);const L=e.height??16+.72*Math.max(0,-b)**2,v=k-d+8;m.object3d.visible=z&&v>=-1&&b<30,m.object3d.visible&&(m.object3d.position.y=-L,m.set("power",u*.26),m.update(y,v,l)),n.set("strength",z?re(-9,-4,b)*(1-re(0,3.3,b)):.1*u),n.update(y,k,l);const x=b>-.12&&b<3.1+4;!x&&!a||(a=x,s(k,l,c=>{const T=co(c.s+k/4),g=T*4;c.x=(c.q-.5)*4+g*1.5,c.y=-.46-3.8*(1-Math.exp(-g))+.55*g*g,c.z=(c.r-.5)*5,c.size=1.45+g*4,c.alpha=re(-.12,.18,b-g)*(1-re(.5,3.1,b-g))*(1-T)*.42,c.lamp=z?.4:.08},.74))}),w=f.add(fo()),m=f.add(Ga(t,{duration:7,opacity:.48,radius:.15,water:0,ambient:.46})),n=f.add(Ba(t,{length:33,radius:6})),s=uo(t,f,53);return f.pass=n.pass,f}function So(t,o={}){const e={mode:"launch",intensity:1,...o},i=Math.ceil((e.mode==="contact"?230:e.mode==="reentry"?198:550)*t.profile.particles),a=jt({clock:0,intensity:1,stress:0}),f=gt("debris",e,m=>{a.clock.value=m,a.stress.value=e.stress??0,a.intensity.value=e.intensity,w.visible=e.intensity>0&&m>=0&&(e.mode==="reentry"||m<7)}),w=Rt(f.object3d,new je(1,1),i,{seed:4},{uniforms:a,defines:{[e.mode.toUpperCase()]:1},vertexShader:`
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
        ${qt}
      }`},4);for(let m=0;m<i;m++)w.geometry.attributes.seed.setXYZW(m,Re(m),Re(m+981),Re(m+2027),Re(m+12));return f}const Ha=`
  ${$t}
  uniform float clock, heat, metal, stress;
  vec3 plasma(float h, float distanceFromEdge) {
    vec3 near=mix(vec3(3.35,1.51,.61),vec3(1.86,.31,.15),smoothstep(.02,.41,distanceFromEdge));
    vec3 tint=mix(near,vec3(.67,.085,.37),smoothstep(.29,1.,distanceFromEdge));
    return mix(tint,vec3(2.76,1.64,1.24),stress*.74)*h;
  }
`,Gn=`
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
  }`,Bn=`
  varying vec3 axisView;
  ${Ha}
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
    ${qt}
  }`,Hn=`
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
  }`,Vn=`
  ${Ha}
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
    ${qt}
  }`;function Xn(t,o={}){const e={duration:15,intensity:1,...o},i=gt("reentry",e,(h,P,L)=>{const v=(e.heat??re(0,4,h)*(1-re(.59*e.duration,e.duration,h)))*e.intensity,x=(e.metal??e.heat??re(.76,5,h)*(1-re(.76*e.duration,e.duration+2,h)))*e.intensity;if(a.heat.value=v,a.metal.value=x,a.clock.value=h,a.stress.value=e.stress??0,A.set("intensity",x*v*(.16+.83*a.stress.value)).set("stress",a.stress.value).update(L,h,P),l.visible=k.visible=v>0||x>0,l.geometry.instanceCount=v>0?3:1,e.parts&&k.visible){let c=!1;for(const{i:T,flap:g,a:R,b:p,rotation:r,pivot:C}of b){const S=g.position;r.equals(g.quaternion)&&C.equals(S)||(r.copy(g.quaternion),C.copy(S),c=!0,u.fromArray(R).sub(S).applyQuaternion(g.quaternion).add(S),d.from.setXYZ(T,u.x,u.y,u.z),u.fromArray(p).sub(S).applyQuaternion(g.quaternion).add(S),d.to.setXYZ(T,u.x,u.y,u.z))}c&&(d.from.needsUpdate=d.to.needsUpdate=!0)}for(const c of y)c.intensity=(x*3+v*4)*(1+.08*Math.sin(46*h))}),a=jt({clock:0,heat:0,metal:0,stress:0,field:Yt(i)}),f=[[4.5,0],[4.5,2],[4.5,16],[4.5,34],[4.42,37],[4.15,40],[3.72,43],[3,46],[2.02,49],[.72,51.52],[.26,51.94],[0,52]],w=new Po(f.map(h=>new ht(...h)),64),m=w.attributes.position,n=w.index.array,s=[],M=h=>m.getZ(h)+.74*Math.max(m.getY(h)-45,0)>.19;for(let h=0;h<n.length;h+=3)(M(n[h])||M(n[h+1])||M(n[h+2]))&&s.push(n[h],n[h+1],n[h+2]);w.setIndex(s);const l=Rt(i.object3d,w,3,{layer:1},{uniforms:a,vertexShader:Gn,fragmentShader:Bn},2);l.geometry.attributes.layer.set([0,.42,.94]);const y=[],z=[[[0,-3,5.5],[0,39,5.55],[-1,-134,-17],.82],[[0,31,5.03],[0,49,2.81],[.1,-84,-32],.73],[[0,46,3.58],[0,52.6,-.3],[0,-68,-42],.94],[[-1,41,4.2],[-1,52.2,-.42],[1,-78,-22],.66],[[-3.6,4,2.8],[-3.6,41,2.6],[-6,-117,-29],.31],[[3.6,4,2.8],[3.6,41,2.6],[6,-117,-29],.31],[[0,-1,4.73],[0,-1,-4.7],[0,-124,-60],.91],[[-2,0,4.5],[-2,0,-3.94],[0,-91,-25],.56]];for(const h of[-1,1]){z.push([[4*h,15.45,.48],[8.58*h,8.54,.47],[h*6,-49,-26],1.53],[[8.48*h,9.56,.42],[8.48*h,-.64,.45],[h*8,-66,-19],1.66],[[2*h,49,.31],[7.71*h,43.36,.42],[h*4,-41,-17],1.81],[[7.58*h,43.79,.46],[7.58*h,40.91,.46],[h*5,-47,-30],1.42]);const P=new Ft(16739133,0,17);P.position.set(h*6,44,3),i.object3d.add(P),y.push(P)}const k=Rt(i.object3d,new je(1,1,6,32),z.length,{from:4,to:4,velocity:3},{uniforms:a,vertexShader:Hn,fragmentShader:Vn,forceSinglePass:!0,side:St},3),d=k.geometry.attributes,b=[],u=new ce;z.forEach(([h,P,L,v],x)=>{if(e.parts&&x>=8){const c=e.parts["ship/flap_"+(x%4<2?"aft":"fwd")+"_"+(x<12?"L":"R")];b.push({i:x,flap:c,a:h,b:P,rotation:new Bt,pivot:new ce})}d.from.setXYZW(x,...h,v),d.to.setXYZW(x,...P,13.5*x),d.velocity.setXYZ(x,...L)});const A=i.add(So(t,{mode:"reentry"}));return i}function Yn(t,o,e){const i=[],a=[],f=new Ue,w=e?new Fo(0,0):null;t.traverse(M=>{M.isPointLight&&i.push(M)}),o.group.traverse(M=>{if(!M.isDirectionalLight&&!M.isHemisphereLight&&!M.isSpotLight)return;const l=new M.constructor;l.intensity=0,l.castShadow=M.castShadow,l.shadow&&(l.shadow.autoUpdate=!1,l.shadow.needsUpdate=!1),f.add(l)});const m=Array.from({length:3},()=>new Ft(0,0,1));t.add(...m,f),w&&t.add(w),s();function n(M,l=!o.sun.visible){w&&(w.visible=!M&&l);let y=0;for(const z of i){if(!z.visible)continue;let k=z.parent;for(;k&&k.visible&&k!==t;)k=k.parent;k===t&&(z.intensity!==0?y++:(z.visible=!1,a.push(z)))}for(let z=0;z<m.length;z++)m[z].visible=z<m.length-y;f.visible=M}function s(){w&&(w.visible=!1);for(const M of a)M.visible=!0;a.length=0,m[0].visible=!0,m[1].visible=m[2].visible=f.visible=!1}return{begin:n,end:s,dispose(){s(),t.remove(...m,f),w==null||w.removeFromParent(),w==null||w.dispose()}}}function $n(t,o,e,i,a,f,w){const m=[],n=new Set;let s=!1;function M(k,d=!1){if(!k||!(k.isMesh||k.isPoints)||!k.layers.isEnabled(0)&&!k.layers.isEnabled(3))return;const b=k.material;if(!(b!=null&&b.isMeshStandardMaterial)&&!(d&&(b!=null&&b.isShaderMaterial||b!=null&&b.isMeshBasicMaterial)))return;const u=[b.type,b.vertexShader,b.customProgramCacheKey(),JSON.stringify(b.defines),!!k.isInstancedMesh,!!k.instanceColor,b.vertexColors,!!b.map,!!b.normalMap,b.side].join("/");n.has(u)||(n.add(u),m.push(k))}function l(){var k;m.length=0,n.clear(),M(f.parts["ship/nose"]),f.ship.traverse(d=>{d.userData.kind!=="barrel"&&d.userData.kind!=="engine"&&M(d)}),i.traffic.traverse(d=>M(d,!0));for(const d of o.children)(k=d.material)!=null&&k.isMeshBasicMaterial&&M(d,!0);for(const d of["Cybercab • staff lot","Deluge spray","Boca Chica tidal flats"]){const b=i.group.getObjectByName(d);b&&M(b,!0)}f.booster.traverse(d=>{d.userData.kind!=="barrel"&&d.userData.kind!=="engine"&&M(d)}),i.group.traverse(d=>{var b;(d.isInstancedMesh||(b=d.material)!=null&&b.vertexColors)&&M(d)})}function y(k,d=[],b=new Ue){if(k)l();else{for(const h of Object.values(f.parts))M(h);i.megaBay.traverse(M)}b.children.push(...m,...d),b.children=[...new Set(b.children)],m.length=0,n.clear();const u=o.environment,A=i.sun.visible;i.sun.visible=k,o.environment=k?i.environment:a.env;try{return t.compileAsync(b,e,o)}finally{i.sun.visible=A,o.environment=u}}function z(k){if(k.preload&&t.compile(k.preload,e,o),w&&!s&&["megabay","rollout","decorate"].includes(k.act)){s=!0;const d=new ve(new it,w);t.compile(d,e),d.geometry.dispose()}}return{submit:z,prepare:y}}function Qn(t,o,e,i,a,f,w,m){const n=t.renderer,s={autoClear:n.autoClear,toneMapping:n.toneMapping,toneMappingExposure:n.toneMappingExposure},M=n.shadowMap.enabled,l=n.info.autoReset,y={calls:0,triangles:0},z=!!m,k=Ba(t,{radius:16,length:115}),d=Yn(o,i,t.quality==="low"&&!t.profile.shadows),b=$n(n,o,e,i,f,w,z?k.pass.material:null),u=t.quality==="high"?2073600:12e5,A=t.quality==="high"?104e4:76e4,h=z?m(n,A):null;let P=A,L=0,v=0,x=0;function c(r,C){var S;if(h){if(C>0&&(L++,C>.022&&v++,L===72)){const D=h.a.width*h.a.height,q=P;if(v>=24){x=0;const j=Math.min(66e4,r.width*r.height*.74);P=Math.min(q,Math.max(j,Math.round(D*.76)))}else v<3&&P<u?++x>=10&&(P=Math.min(u,Math.round(P*1.16)),x=0):x=0;P!==q&&h.resize(P),L=v=0}r.pixels=h.a.height,(((S=y.resolution)==null?void 0:S[0])!==h.a.width||y.resolution[1]!==h.a.height)&&(y.resolution=[h.a.width,h.a.height])}}n.autoClear=!0,n.shadowMap.enabled=t.profile.shadows,n.toneMapping=z?is:rs,e.layers.enable(1);function T(r,C,S){const D=n.getRenderTarget(),q=e.layers.mask;try{if(r.act==="title")return;if(n.toneMappingExposure=r.exposure,!z){C.update(S,e),d.begin(r.space),b.submit(r),C.warm(n,e,o,r),a.warm(n,e,o,r),n.render(o,e);return}const{a:j,b:E}=h,_=r.warp&&!t.settings().reducedMotion,O=_||r.lens,N=O?E:j,F=O?j:E;if(C.depth(F.depthTexture),C.update(S,e),n.setRenderTarget(N),d.begin(r.space),e.layers.set(1),C.warm(n,e,o,r),e.layers.set(0),b.submit(r),a.warm(n,e,o,r),n.render(o,e),n.autoClear=!1,C.live&&(n.setRenderTarget(F),n.copyTextureToTexture(N.depthTexture,F.depthTexture),n.setRenderTarget(N),e.layers.set(1),n.render(o,e),e.layers.mask=q),O){const B=r.act==="preview";k.set("lens",r.lens).set("center",r.warp).set("radius",B?89:21).set("strength",_?B?.66:1:0).update(S,no(r),e),k.pass.render(n,j,E)}h.draw(r.bloom)}finally{d.end(),n.autoClear=!0,n.setRenderTarget(D),e.layers.mask=q,y.calls=n.info.render.calls,y.triangles=n.info.render.triangles,n.info.autoReset=l}}function g(r=!1,C){const S=n.getRenderTarget();try{return h&&n.setRenderTarget(h.a),d.begin(!1,!r),b.prepare(r,C)}finally{d.end(),n.setRenderTarget(S)}}async function R(r,C,S){var _,O,N,F;if(C(),(_=t.startMark)==null||_.call(t,r+":pose"),t.quality==="low"){const B=new Ue,Y=new ba().setFromProjectionMatrix(new Ye().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));o.updateMatrixWorld(),o.traverseVisible(X=>{!X.layers.isEnabled(0)||!(X.isMesh||X.isPoints||X.isLine)||(!X.frustumCulled||Y.intersectsObject(X))&&B.children.push(X)});const V=e.layers.mask;let ee;try{e.layers.set(0),d.begin(!1),ee=r==="rollout"?n.compileAsync(B,e,o):b.prepare(r==="preview",S,B)}finally{d.end(),e.layers.mask=V}if(await ee,(O=t.startMark)==null||O.call(t,r+":linked"),((N=t.isCurrent)==null?void 0:N.call(t))===!1)return}const D=n.getRenderTarget(),q=e.layers.mask,j=n.getScissor(new To),E=n.getScissorTest();try{e.layers.set(0),d.begin(!1),h?n.setRenderTarget(h.a):(n.setScissorTest(!0),n.setScissor(0,0,1,1)),n.render(o,e),(F=t.startMark)==null||F.call(t,r+":draw")}finally{h||(n.setScissor(j),n.setScissorTest(E)),d.end(),n.setRenderTarget(D),e.layers.mask=q}}async function p(){var S;const r=n.getContext(),C=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);if(C)try{r.flush();for(let D=0;D<8&&(await new Promise(q=>requestAnimationFrame(q)),!(((S=t.isCurrent)==null?void 0:S.call(t))===!1||r.isContextLost()||r.clientWaitSync(C,0,0)!==r.TIMEOUT_EXPIRED));D++);}finally{r.deleteSync(C)}}return{render:T,stats:y,pace:c,prepare:g,primeView:R,finishWarmup:p,begin(){n.info.autoReset=!1,n.info.reset()},resize(){L=v=x=0,P=A,h==null||h.resize(P)},dispose(){h==null||h.dispose(),k.dispose(),d.dispose(),Object.assign(n,s),n.shadowMap.enabled=M,n.info.autoReset=l}}}function Zn(t,o,e){const i={};function a(l,y,z,k){const d=y(t,k);return z.add(d.object3d),d.object3d.traverse(b=>{(b.isMesh||b.isPoints)&&b.layers.set(1)}),i[l]=d.stop(),d.object3d}a("main",fo,e.booster),a("upper",fo,e.ship,{ship:!0}),a("mist",bo,o,{ports:[[4.3,63,-1,8,1.3],[4.3,118,-1,11,1.1],[-4,96,2,-8,1.25],[3,21,-3,4,1.8]],warm:.22}),a("residual",bo,o,{ports:[[3,0,-2,6,1.2],[-3,1,1,-5,1.4]],warm:.18}),a("steam",Ga,o,{ambient:.31}),a("sparks",So,o),a("contact",So,e.booster,{mode:"contact"}),a("vent",bo,e.booster,{ports:[[4.9,65,0,3,1.7],[-4.9,65,0,-3,1.7]],ambient:1.2,warm:.04}),a("sep",_n,e.group).position.y=70.3,a("return",fa,e.booster),a("land",fa,e.booster,{phase:"landing"}),a("heat",Xn,e.ship,{parts:e.parts});const f=new Map,w=["mist","steam","sparks","main","sep","upper","return","land","vent","contact"],m=["heat","residual"];let n=1,s="";function M(l,y,z,k){const d=k.act==="orbit",b=d?m:w;if(!b.length||!d&&!["rollout","decorate","countdown","liftoff","staging"].includes(k.act)||(s!==k.act&&(s=k.act,n=1),k.t<n))return;n=k.t+(d?1.3:k.act==="rollout"||k.act==="decorate"?2.4:k.t<25?1:.16);const u=i[b.shift()].object3d,A=new Ue;u.traverse(h=>{(h.isMesh||h.isPoints)&&A.children.push(h)}),l.compile(A,y,z)}return{warm:M,get live(){return f.size>0},start(){for(const l of f.keys())l.stop();f.clear()},use(l,y,z={},k){const d=i[l];l==="main"&&d.set("levels",null),d.object3d.visible=!0,k!=null&&(d.object3d.position.y=k);for(const b in z)d.set(b,z[b]);f.set(d,y)},update(l,y){for(const[z,k]of f)z.update(l,k,y)},depth(l){for(const y of f.keys())y.setDepthTexture(l)},dispose(){Object.values(i).forEach(l=>l.dispose())}}}function Kn(t,o){const e={field:{value:o},phase:{value:0},height:{value:0},day:{value:0},aspect:{value:1},roll:{value:0},air:{value:0}},i=new ve(new je(2,2),new Pe({uniforms:e,depthTest:!0,depthWrite:!1,vertexShader:`varying vec2 screen;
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
      }`}));i.frustumCulled=!1,i.renderOrder=100;const a=154,f=new it,w=new Ao(new Float32Array(a*3),3).setUsage(Aa);f.setAttribute("position",w),f.setAttribute("seed",new Ge(Array.from({length:a},(l,y)=>Re(y+301)),1));const m=new po(f,new Pe({uniforms:{clock:{value:0},pixels:{value:1}},transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`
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
      }`}));m.frustumCulled=!1,m.renderOrder=8,t.add(i,m);function n(l,y,z,k=0,d=.08,b=.1,u=0){const{act:A,t:h,yaw:P,tilt:L}=l;if(i.visible=l.space,m.visible=A==="orbit",!i.visible||(e.air.value=k,e.phase.value=h*9e-4+P*.032,e.aspect.value=y.aspect,e.height.value=d-L*.25,e.roll.value=b,e.day.value=u,!m.visible))return;m.material.uniforms.clock.value=h,m.material.uniforms.pixels.value=z;let v=0;for(let x=0;x<a;x++){const c=x/(a-1),T=h-4-13*c;if(T<0)break;v++;const g=c*49+h*.039,R=(1-c)**.83*11*(.81+.23*Re(235+x)),p=W(T,.72,11.7),r=-(29+R*Math.sin(g)),C=9+33*c+Re(x)*.79;w.setXYZ(x,fe(0,r,p),fe(35.72,C,p)-Math.sin(p*Math.PI)*3,-4.56-6*W(T,0,3)+p*(R*Math.cos(g)*.64-2))}w.needsUpdate=!0,f.setDrawRange(0,v)}let s=!0;function M(l,y,z,k){!s||k.act!=="countdown"&&k.act!=="liftoff"||(s=!1,l.compile(i,y,z))}return{update:n,warm:M,dispose(){for(const l of[i,m])l.removeFromParent(),l.material.dispose(),l.geometry.dispose()}}}function Jn(t,o,e,i,a,f,w,m){const n=t.canvas,s=new Map,M=new ls,l=Object.values(e.parts);M.layers.enable(3);let y=0;function z(v,x){const c=t.reserved.r;return v>=innerWidth-c&&x>=innerHeight-c||Math.hypot(v-innerWidth+c,x-innerHeight+c)<=c}function k(v){o.bare=!!v;try{localStorage.setItem("trees2026.spacex.bare",v?"1":"0")}catch{}o.bareAt=o.t,t.haptic(v?10:7)}function d(v,x){const c=n.getBoundingClientRect();return M.setFromCamera({x:(v-c.left)/c.width*2-1,y:1-(x-c.top)/c.height*2},i),M.intersectObjects(l,!1)[0]}function b(){const[v,x]=s.values();return Math.hypot(v.x-x.x,v.y-x.y)}function u(v){if(o.act==="preview"||o.act==="arrival")return;const{clientX:x,clientY:c,pointerId:T}=v;if(z(x,c))return;if(s.size>=(o.act==="megabay"?2:1)){if(!o.entry&&!o.landing)for(const R of s.values())R.multi=!0;return}const g=o.act==="megabay"?a.pick(x,c):null;s.set(T,{x,y:c,x0:x,y0:c,stamp:g,start:v.timeStamp,live:Io(o)});try{n.setPointerCapture(T)}catch{}if(o.landing&&so(o.landing,!0),g&&a.drag(g,x,c),s.size===2){y=b();for(const R of s.values())R.multi=!0;o.focus&&f.reset(o),a.drag(null)}o.act==="countdown"&&o.t>=32&&(o.held=!0,t.haptic(12))}function A(v){const x=s.get(v.pointerId);if(!x)return;const c=v.clientX,T=v.clientY,g=c-x.x,R=T-x.y;(Math.hypot(c-x.x0,T-x.y0)>=12||z(c,T))&&(x.moved=!0),x.x=c,x.y=T;const p=o.act;if(s.size===2){const r=b();p==="megabay"&&(o.targetSpread=Ae(o.targetSpread+(r-y)/113,0,1),y=r);return}if(!x.multi)if(o.entry&&o.t>=st&&o.t<Lt&&!z(c,T)){const r=o.entry;r.drag=!0,r.dx=Ae((c-x.x0)/79,-1,1),r.dy=Ae((x.y0-T)/63,-1,1)}else x.stamp?a.drag(x.stamp,c,T):o.landing&&!z(c,T)?so(o.landing,!0,g):o.focus?o.focus.turn+=g*.012:(p==="megabay"||p==="orbit")&&(o.yaw+=g*.008,p==="orbit"&&(o.yaw=Ae(o.yaw,-1.15,.99)),o.tilt=Ae(o.tilt+R*.004,-.74,.84))}function h(v){const x=s.get(v.pointerId);if(!x||(o.entry&&(o.entry.drag=!1),o.landing&&so(o.landing,!1),s.delete(v.pointerId),a.drag(null),o.held=o.held&&s.size>0,x.multi||v.type!=="pointerup"))return;const c=v.clientX,T=v.clientY,g=c-x.x0,R=T-x.y0,p=!x.moved&&Math.hypot(g,R)<12,{act:r,t:C}=o;if(o.entry&&p&&!z(c,T)&&m.request(),x.live&&p&&!z(c,T)&&v.timeStamp-x.start<320)zn(o,c<innerWidth/2?-1:1);else if(r==="megabay"){if(x.stamp){const S=d(c,T);if(!S)return;const D=S.face.normal.clone().transformDirection(S.object.matrixWorld),q=e.decals.list();q.length>=8&&e.decals.remove(q[0].id),e.decals.apply(x.stamp,S.object,S.point,D,3.55)&&(t.haptic(6),o.ink={at:C,point:S.point})}else if(R<-58&&-R>1.6*Math.abs(g))w("rollout");else if(p)if(o.focus)f.reset(o);else{const S=d(c,T);S&&f.select(o,S.object)}}else if(r==="decorate"&&R>58&&R>1.6*Math.abs(g))k(!o.bare);else if(r==="decorate"&&p&&o.bare)d(c,T)&&k(!1);else if(r==="decorate"&&p&&o.step<4){const S=d(c,T);if(!S||o.step>0&&C-o.mark<2.5||o.step===3&&S.object.userData.kind!=="nose")return;o.step++,o.mark=C,o.step===4&&(o.mark=o.t=44),t.haptic(7)}else r==="orbit"&&p&&C>1?w("reentry"):r==="end"&&p&&o.completed&&w("title")}function P(v){o.act==="megabay"&&(v.preventDefault(),o.targetSpread=Ae(o.targetSpread-v.deltaY/700,0,1))}const L={pointerdown:u,pointermove:A,pointerup:h,pointercancel:h,lostpointercapture:h,wheel:P};for(const v in L)n.addEventListener(v,L[v]);return{get holding(){const v=s.values().next().value;return!!v&&!v.multi&&(o.act!=="countdown"||!v.moved)},clear(){o.landing&&(o.landing.held=!1),s.clear(),a.drag(null),o.held=!1},dispose(){for(const v in L)n.removeEventListener(v,L[v])}}}function ei(t){const o=t.audio.context;if(!o)return{update(){},dispose(){},pause(){}};const e={},i=new Set;for(const p of["sfx","ambience"])e[p]=o.createGain(),e[p].connect(t.audio.bus(p));const a=o.createBuffer(1,Math.floor(o.sampleRate*3.73),o.sampleRate),f=a.getChannelData(0);for(let p=0;p<f.length;p++)f[p]=Math.random()*2-1;const w=t.quality==="low"?Array.from({length:6},()=>{const p=o.sampleRate,r=Math.round(.005*p),C=o.createBuffer(1,Math.ceil(.18*p),p),S=C.getChannelData(0);for(let D=0;D<5;D++){const q=Math.round(.017*D*p),j=Math.floor((.026+Math.random()*.083)*p),E=.16+Math.random()*.34,_=Math.pow(1e-5/E,1/(j-r));let O=E;for(let N=0;N<j;N++)S[q+N]+=f[N]*(N<r?E*N/r:O),N>=r&&(O*=_)}return C}):null;function m(p,r,C,S=1,D=a){const q=r?o.createOscillator():o.createBufferSource();r?q.frequency.value=r:(q.buffer=D,q.loop=D===a,q.playbackRate.value=S);const j=o.createGain();if(j.gain.value=0,C){const E=o.createBiquadFilter();E.type=C<0?"bandpass":"lowpass",E.frequency.value=Math.abs(C),E.Q.value=C<0?1.4:.63,q.connect(E).connect(j)}else q.connect(j);return j.connect(e[p]),i.add(q),q.onended=()=>{i.delete(q),q.disconnect(),j.disconnect()},{node:q,level:j.gain}}function n(p,r,C,S){const{node:D,level:q}=m(p,r,C,S);D.start();let j=0,E=.19;return(_,O=.19)=>{_===j&&E===O||(j=_,E=O,q.setTargetAtTime(_,o.currentTime,O))}}const s=n("ambience",0,840,.81),M=n("ambience",0,-244,1.1),l=n("ambience",59),y=n("sfx",0,136,.67),z=n("sfx",0,-244,1.4),k=n("sfx",0,1220,.93),d=n("sfx",89),b=n("sfx",0,-730,1.18),u=n("sfx",0,-2850,.78),A=n("sfx",38),h=n("ambience",119.2),P=new Set;function L(p,r,C,S=0,D=0,q="sfx",j=.005){const{node:E,level:_}=m(q,p,D),O=o.currentTime+S;_.setValueAtTime(0,O),_.linearRampToValueAtTime(r,O+j),_.exponentialRampToValueAtTime(1e-5,O+C),E.start(O),E.stop(O+C+.02),P.add(E),E.addEventListener("ended",()=>P.delete(E))}function v(){for(const p of P)p.stop();P.clear()}let x="",c=-1,T=0;function g(p){var he,Me,ue;if(!t.audio.unlocked)return;const{t:r,act:C,armed:S}=p;if(x!==C||r<c){(C==="title"||C==="orbit"||r<c&&x===C)&&v(),c=r>.25?r-.08:-1,x=C;for(const J of Object.values(e))J.gain.setTargetAtTime(1,o.currentTime,.09)}const D=J=>c<J&&r>=J,q=C==="liftoff",j=C==="countdown",E=C==="catch",_=C==="reentry",O=C==="decorate"||C==="rollout"||j,N=C==="preview"||C==="arrival",F=C==="arrival"?W(r,.3,3.35):0,B=N||O||q&&r<24||E&&r>27||_&&r>46||C==="end",Y=C==="megabay",V=O||Y||N,ee=p.lens===2;if(s(B&&!ee?(.068+.025*Math.sin(r*.81)+.013*Math.sin(r*.37))*(1-F):0),M(B&&!ee?(.135+.047*Math.sin(r*.41))*(1-.58*F):Y?.06:0),l(V?.013:0),h(V?.004:0),O&&D(1.7+Math.floor(r/4)*4))for(let J=0;J<3;J++)L(3860+J*17,.0018,.118,J*.155,0,"ambience",.023);let X=0,te=!1;if(q){const J=p.feed||{index:r>=9.2?2:1};te=J.index===2;const de=te?at.beach:ee?0:J.index===3?.42:J.extra?at.road:at.pad,_e=de===at.road,Se=W(r-de,0,_e?.14:.37);X=(_e?.13+.87*Se:Se)*(1-W(r,te?20:6,te?33:26))*(te?.64:J.index===3?.76:1),_e&&D(de)&&L(0,.44,.82,0,195),D(de)&&t.haptic(te?34:56)}if(ee&&!j&&(X=C==="staging"&&r>5&&r<10?.12:.63),d(ee?X*(.057+.016*Math.sin(r*34)):0,.052),b(ee?X*(.21+.25*W(r,2,19)):0,.083),j&&r>=32&&Math.floor(c)<Math.floor(r)&&L(r>=41?442:295,S?.045:.027,.37),C==="staging"&&(!((he=p.feed)!=null&&he.manual)||ee)&&D(10)&&(L(0,.93,1.7,0,211),L(86,.067,1.2)),E&&(D(0)&&L(0,.49,2.7,0,121),D(29)&&(L(0,.68,.45,0,340),L(0,.52,.74,.16,213)),r>=27&&r<59)){const J=p.landing;X=J?J.power>0?.21+J.power*.33:0:.59}if(_&&(X=r>=50&&r<64?.35:W(r,0,20)*(1-W(r,32,47))*(.31+.34*(((Me=p.entry)==null?void 0:Me.stress)||0))),E&&D(59)||_&&D(64)){L(0,.88,1.3,0,419);for(const J of[141,357,629,1282])L(J,4.3/J,2.78,.05);((ue=p.landing)==null?void 0:ue.result)==="HARD CATCH"?(L(0,.6,.42,.11,1670),L(97,.081,.85,.07),t.haptic(47)):t.haptic(22)}if(y(X*1.43,.073),z(X*(te?.135:.38),.092),A(j&&p.held?.033*W(r-p.pressTime,0,1.2):X*.068,.097),k(X*(te?.032:ee?.086:.22),.088),X>.21&&o.currentTime>=T&&(!_||r>=50)){T=o.currentTime+.04+.16*Math.random();const J=te?230:ee?512:1130;if(w){const{node:de,level:_e}=m("sfx",0,J,1,w[Math.floor(Math.random()*w.length)]);_e.value=X,P.add(de),de.addEventListener("ended",()=>P.delete(de)),de.start()}else for(let de=0;de<5;de++)L(0,X*(.16+Math.random()*.34),.026+Math.random()*.083,de*.017,J)}u(j?.026*W(r,0,6):E&&r>59||_&&r>64?.048:0),c=r}function R(){v(),x="";for(const p of Object.values(e))p.gain.setTargetAtTime(0,o.currentTime,.018)}return{update:g,pause:R,dispose(){for(const p of i)p.stop(),p.disconnect();for(const p of Object.values(e))p.disconnect();i.clear(),P.clear()}}}async function ti(t){var _e,Se,Be,Ee,pe,ye,ge;const{params:o}=t,e=o.get("quality"),i=o.get("startProfile")==="1"?U=>performance.mark("spacex:"+U):null,a={...t,startMark:i};Object.hasOwnProperty.call(Uo,e)&&Object.assign(a,{quality:e,profile:Uo[e]});const f=new jo,w=new qo(42,1,.24,18e3);i==null||i("mount"),a.progress(.08);let m=0;const n=U=>Z=>(i==null||i(U),++m===1&&a.progress(.52),Z),s=a.profile.post&&a.renderer.extensions.has("EXT_color_buffer_float"),M=await Promise.allSettled([s?oo(()=>import("./film-DZYQrpTI.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url):null,Ta(a,{lod:a.quality==="low"?"low":"high"}).then(n("vehicle")),Js(a,{timeOfDay:"night"}).then(n("site"))]),l=M.find(U=>U.status==="rejected");if(l||((_e=a.isCurrent)==null?void 0:_e.call(a))===!1){for(const U of M.slice(1))U.status==="fulfilled"&&U.value.dispose();if(l)throw l.reason;return{dispose(){}}}const[{value:y},{value:z},{value:k}]=M;f.add(k.group,z.group);const d=vn(a),b=bn(a,k,z,w),u=yn(z),A=wn(z);i==null||i("hangar");const h=Zn(a,f,z),P=Kn(f,k.group.getObjectByName("Gulf sky").material.uniforms.field.value);i==null||i("effects");const L=qn(a,f,w,k,z,h,b,P),v=Qn(a,f,w,k,P,b,z,y==null?void 0:y.film),x=ei(a);i==null||i("post"),a.progress(.88);const c={bare:!1,bareAt:-9};try{c.bare=localStorage.getItem("trees2026.spacex.bare")==="1"}catch{}o.has("bare")&&(c.bare=o.get("bare")==="1");let T=null,g=!1,R=!1,p=o.has("t"),r=!0,C=!0,S=0;const D=rn(a,c),q=Jn(a,c,z,w,d,b,X,D),j={};let E="";const _=new Sa,O=new ce;function N(U,Z=0){return _.setFromObject(U),_.getCenter(O),O.y+=Z,O.project(w),{x:ae.clamp((O.x+1)/2,.1,.9),y:ae.clamp((1-O.y)/2,.12,.85)}}function F(U,Z,ne){return j[U]||(j[U]=Va(a.ui,{id:"spacex."+U,delay:.3,...Z()})),ne&&!j[U].learned&&j[U].done(),j[U]}const B=U=>!j[U]||j[U].learned;function Y(){var H,$,Q,le,ze,Ce,Ze;const{act:U,t:Z}=c;if(U!==E){Object.values(j).forEach(Ke=>Ke.cancel());for(const Ke in j)delete j[Ke];E=U}U==="megabay"&&Z>1.5&&(F("part",()=>({gesture:"tap",at:N(z.booster,10),text:"点一个零件，拆开看"}),!!c.focus),(B("part")&&j.part&&Z>3||Z>16)&&F("decal",()=>({gesture:"drag-right",at:{x:.09,y:.92},textBelow:!1,text:"从这里拖一张贴花到箭上"}),!!c.ink),(j.decal&&B("decal")||Z>30)&&F("exit",()=>({gesture:"swipe-up",at:{x:.5,y:.55},text:"向上滑，推出机库"}),!1)),U==="decorate"&&Z>1&&!c.bare&&F("decorate",()=>({gesture:"tap",at:N(z.group,20),text:"点箭身，挂上灯"}),c.step>=1),U==="countdown"&&Z>=32&&Z<36.6&&F("cam",()=>({gesture:"tap",at:{x:.84,y:.45},text:"点两侧，切换机位"}),!!((H=c.feed)!=null&&H.manual)),U==="countdown"&&Z>=36.6&&(($=j.cam)==null||$.cancel(),Z<41.3?F("ignite",()=>({gesture:"hold",at:{x:.21,y:.54},text:"按住画面，点火"}),!!c.armed):(Q=j.ignite)==null||Q.cancel()),(U==="liftoff"||U==="staging")&&Z>2&&F("cam",()=>({gesture:"tap",at:{x:.84,y:.45},text:"点两侧，切换机位"}),!!((le=c.feed)!=null&&le.manual));const ne=c.landing;ne&&!ne.result&&!ne.auto&&ne.h>12?(F("land-hold",()=>({gesture:"hold",at:{x:.23,y:.5}}),!!ne.held),B("land-hold")&&F("land-steer",()=>({gesture:"drag-x",at:{x:.23,y:.5}}),ne.held&&Math.abs(ne.target)<2)):ne&&((ze=j["land-hold"])==null||ze.cancel(),(Ce=j["land-steer"])==null||Ce.cancel());const I=c.entry;if(I&&Z>=st&&Z<Lt){if(I.needsTap&&!I.drag)return;F("entry",()=>({gesture:I.sensor?"tilt":"drag-x",at:{x:.19,y:.21}}),Math.hypot(I.stickX,I.stickY)>.075)}else(Ze=j.entry)==null||Ze.cancel()}const V=new Set(["preview","rollout","decorate","countdown","liftoff","staging","end"]),ee=cs(a,{enabled:()=>V.has(c.act)&&!c.landing&&!c.entry,yaw:1.25,pitch:[-.18,.42],zoom:[.45,1.9],floor:()=>c.space?null:2.5,limits:()=>c.act==="preview"?{yaw:.32,pitch:[0,.16],zoom:[.85,1.1]}:{}});function X(U,Z=0,ne=!1){ne||(c.override=c.feed=null),!go.includes(U)&&U!=="preview"&&U!=="arrival"&&(U="title"),(!ne||!V.has(U))&&ee.reset(),U!=="arrival"&&(T==null||T.remove(),T=null),q.clear(),D.reset(),b.reset(c),c.entry=U==="reentry"?sn(o.has("seed")?Number(o.get("seed"))||0:Math.random()*6.28):null,z.explode(0);const I=c.act==="preview"&&U==="arrival"||c.act==="arrival"&&U==="megabay";return!ne&&!I&&A.clear(),Object.assign(c,{act:U,walkedIn:!1,depart:!1,t:Ae(Number(Z)||0,0,ot[U]??1/0),yaw:0,tilt:0,focus:null,spread:0,targetSpread:0,step:0,mark:0,landing:null,retry:!1,held:!1,armed:!1,ack:!1,pressTime:null,completed:!1,ink:null}),u.set(U!=="megabay"&&U!=="arrival",U==="preview"),r=C=!0,U}d.retry(()=>{var U;((U=c.landing)==null?void 0:U.result)==="HARD CATCH"&&(X("catch",ut),c.retry=!0)});function te(U,Z,ne){w.aspect=U/Z,Object.assign(c,{width:U,height:Z,pixels:Z*ne}),v.resize(),r=!0}function he(){R||c.act!=="preview"||(p=!1,c.depart=!0,r=!0)}function Me(){const U=document.createElement("canvas");U.width=a.canvas.width,U.height=a.canvas.height,U.getContext("2d").drawImage(a.canvas,0,0),U.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform-origin:40% 55%",a.ui.append(U),T=U,c.depart=!1,X("arrival")}function ue(U,Z=0){if(ee.active&&(r=!0),R||g||p&&!r)return;p&&(U=0),v.pace(c,U),c.t+=U+Z,dn(c,U+Z,C,q.holding),c.act==="arrival"&&c.t>=3.8&&(X("megabay"),c.walkedIn=!0),!p&&c.t>=ot[c.act]&&X(go[go.indexOf(c.act)+1],0,!0);const{act:ne,t:I}=c;ne==="countdown"&&I>=32&&(c.held=q.holding,c.held||(c.pressTime=null),c.held&&c.pressTime==null&&(c.pressTime=I),c.held&&I-c.pressTime>.42&&!c.armed&&(c.ack=c.armed=!0,a.haptic(22))),c.hud=an(ne,I);const H=c.landing;if(ne==="catch"&&I>=27){const{h:$,v:Q}=H||ln(I);c.hud.b=[3.6*Q,(qa+$)*.001]}if(H&&(c.hud.bn=H.power>0?3:0,c.hud.event=H.result||(H.auto?"AUTO LAND":H.power?"LANDING BURN":"DESCENT")),c.entry&&(D.sync(),c.entry.needsTap=D.needsTap,nn(c.entry,I)),Ia(c),c.spread=ae.damp(c.spread,c.targetSpread,7,U),ne!=="title"&&(v.begin(),L(c,U),ee.apply(w,L.aim),A.show(c,C?U:U+Z,C),v.render(c,h,U)),Y(),d.draw(c),p||x.update(c),ne==="end"&&I>=4&&!c.completed&&(c.completed=!0,a.complete({id:"bell",name:"一枚铃铛",desc:"升空时跟着灯带从栅格舵上飘落的那枚"})),T){const $=ae.smoothstep(I,.12,1.3);T.style.opacity=1-$,a.settings().reducedMotion||(T.style.transform="translateX("+7*$+"%) scale("+(1+.16*$)+")"),$>=1&&(T.remove(),T=null)}ne==="preview"&&c.depart&&Me(),S===0&&(i==null||i("frame")),S++,C=!1,r=Dn()}function J(){var U;if(!R){R=!0,T==null||T.remove(),T=null;for(const Z of Object.values(j))Z.cancel();D.reset(),ee.dispose(),q.dispose(),x.dispose(),d.dispose(),b.reset(c),b.dispose(),L.dispose(),h.dispose(),P.dispose(),u.dispose(),v.dispose(),z.dispose(),k.dispose(),((U=window.__debug)==null?void 0:U.spacex)===de&&delete window.__debug.spacex,f.clear()}}const de={enter:he,state:c,scene:f,camera:w,vehicle:z,base:k,goto(U,Z){return p=Z!=null,X(U,Z)},seek(U){p=!0,X(c.act,U)},freeze(){p=!0},play(){p=!1},step(U=0){p=!0,r=!0,ue(0,Math.max(0,U))},get ready(){return S>0&&!r},stats:()=>({...v.stats,frames:S,quality:a.quality,act:c.act,t:c.t})};X(a.mode==="preview"?"preview":o.get("act"),o.get("t"));try{const U=a.quality==="low",Z=U&&c.act==="preview";if(["preview","title","arrival","megabay"].includes(c.act)){if(a.progress(.91),Z||await v.prepare(),((Se=a.isCurrent)==null?void 0:Se.call(a))===!1)return{dispose:J};if(c.act==="preview")try{await v.primeView("arrival",()=>{u.set(!1),w.aspect=a.size.width/a.size.height,L({...c,act:"arrival",t:0,pixels:a.size.height*a.size.dpr},0)})}finally{u.set(!0,!0)}}if(["preview","title","arrival","megabay","rollout","decorate","countdown"].includes(c.act)){if(((Be=a.isCurrent)==null?void 0:Be.call(a))===!1)return{dispose:J};a.progress(.96);const ne=U&&!c.bare?A.prime():[];if(Z||await v.prepare(!0,ne),((Ee=a.isCurrent)==null?void 0:Ee.call(a))===!1)return{dispose:J};if(Z){const I=H=>v.primeView(H,()=>{u.set(!0,H==="preview"),L({...c,act:H,t:0,pixels:a.size.height*a.size.dpr},0)},ne);try{if(await I("preview"),((pe=a.isCurrent)==null?void 0:pe.call(a))===!1)return{dispose:J};await I("rollout"),((ye=a.isCurrent)==null?void 0:ye.call(a))!==!1&&await v.finishWarmup()}finally{u.set(!0,!0)}}}}catch(U){console.warn("Flight warm-up unavailable",U)}return((ge=a.isCurrent)==null?void 0:ge.call(a))===!1?{dispose:J}:(window.__debug??(window.__debug={}),window.__debug.spacex=de,i==null||i("ready"),a.progress(1),{enter:he,update:U=>ue(U),resize:te,dispose:J,pause(){g=!0,D.reset(),q.clear(),x.pause()},resume(){g=!1,r=!0}})}const da={vehicle:()=>oo(()=>import("./lab-CQrV7nIT.js"),__vite__mapDeps([7,1,4,2,3,5,6]),import.meta.url),starbase:()=>oo(()=>import("./lab-D6q9e8zE.js"),__vite__mapDeps([8,2,1,3,4,5,6]),import.meta.url),vfx:()=>oo(()=>import("./lab-DhswMjPY.js"),__vite__mapDeps([9,1,2,3,4,5,6]),import.meta.url)},oi={id:"spacex",supportsPreview:!0,async mount(t){const o=t.params.get("lab");return o&&da[o]?(await da[o]()).mount(t):ti(t)}},ci=Object.freeze(Object.defineProperty({__proto__:null,default:oi},Symbol.toStringTag,{value:"Module"}));export{Un as F,On as P,Wn as S,Js as a,$t as b,Ta as c,An as d,gt as e,So as f,uo as g,Ba as h,Sn as i,fa as j,Ua as k,bo as l,_n as m,Yt as n,qt as o,Xn as p,fo as q,Re as r,re as s,lo as t,jt as u,Ga as v,Dn as w,li as x,ci as y};
