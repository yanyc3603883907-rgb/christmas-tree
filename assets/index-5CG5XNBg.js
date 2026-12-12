import{j as fe,ag as _e,k as Pe,l as Ae,O as Fe,V as qe,G as pe,I as Ie,h as ae,Y as Ge,i as N,w as Oe,x as le,y as Re,z as Be,g as Q,P as $,E as X,ab as Se,a8 as he,aP as Ee,as as Ve,r as We,H as Ue,aa as Te,M as je,m as Ne,R as Qe,L as Xe,n as He,at as $e,e as Ke,C as ue,ac as Ce,d as Ye,aQ as Ze,a0 as Je,c as me,t as De,F as xe,u as ke,S as eo,ai as oo,a1 as be,am as to,p as ve}from"./three-Vwxo1729.js";const S=(L=0,P=0,M=0)=>new qe(L,P,M),H=2*Math.PI,ee=N.clamp;function K(L){return()=>(L=Math.imul(1664525,L)+1013904223>>>0)/4294967296}function V(L,P,M=0,r=0,c=0){const l=new pe;return l.name=P,l.position.set(M,r,c),L.add(l),l}function ao(L,P){const M={box:new Ae,rod:new fe(1,1,1,P?5:8,1,!0),drum:new fe(1,1,1,P?16:36),cap:new Pe(1,P?12:28,P?6:12),scrub:new _e(1,0),cone:new fe(.1,1,1,6)},r=[],c=[],l=new Fe,b=S(0,1,0),i=S(),t=K(142);function e(d,j=0){const C=new Map;function g(o,m,a,x,h,v,f,w,k,_="steel"){const F=o+_;C.has(F)||C.set(F,{shape:o,mat:_,items:[]}),l.position.set(a,x,h),l.scale.set(v,f,w),k!=null&&k.isQuaternion?l.quaternion.copy(k):Array.isArray(k)?l.rotation.set(...k):l.rotation.set(0,k||0,0),l.updateMatrix(),C.get(F).items.push([l.matrix.clone(),new ae(m).multiplyScalar(.91+t()*.16)])}function T(...o){g("box",...o)}function n(o,m,a,x,h,v,f,w){g("drum",o,m,a,x,h,v,h,w,f)}function p(o,m,a,x=.1,h="rod",v){i.subVectors(a,m);const f=i.length();if(f<1e-4)return;const w=new Ge().setFromUnitVectors(b,i.normalize());g(h,o,(m.x+a.x)/2,(m.y+a.y)/2,(m.z+a.z)/2,x,f,x,w,v)}function y(o,m,...a){for(let x=1;x<a.length;x++)p(o,S(...a[x-1]),S(...a[x]),m)}function z(o,m,a=1.05,x=12166007){const h=Math.ceil(o.distanceTo(m)/2.25);for(let v=0;v<=h;v++){const f=o.clone().lerp(m,v/h);T(x,f.x,f.y+a/2,f.z,.062,a,.062)}for(const v of[.51*a,a])p(x,o.clone().addScaledVector(b,v),m.clone().addScaledVector(b,v),.034)}function D(){for(const{shape:o,mat:m,items:a}of C.values()){const x=new Ie(M[o],L[m],a.length);x.name=d.name+" / "+o+" "+m,a.forEach(([h,v],f)=>{x.setMatrixAt(f,h),x.setColorAt(f,v)}),x.castShadow=!j&&m!=="lamp",x.receiveShadow=m!=="lamp",d.add(x),j&&r.push({mesh:x,range:j})}C.clear()}return{box:T,rod:p,pipe:y,drum:n,part:g,rail:z,finish:D}}function u(d,j,C,g=1,T=0){c.push({x:d,y:j,z:C,size:g,kind:T})}function s(d,j=!1){for(const{mesh:C,range:g}of r){if(j){C.visible=!1;continue}let T=C.parent;for(i.set(0,0,0);T;)i.add(T.position),T=T.parent;C.visible=i.distanceTo(d.position)<g}}return{batch:e,lamp:u,lamps:c,low:P,lod:s,materials:L,dispose(){Object.values(M).forEach(d=>d.dispose())}}}function ro(L){const P=L.renderer,M=new Oe(L.quality==="low"?64:128,{type:le}),r=new Re(.1,175,M),c=new Be(P),l=new Map,b={a:{value:null},b:{value:null},phase:{value:0}},i=new Q(new $(2,2),new X({uniforms:b,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D a,b; uniform float phase; void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),phase);}"}));i.frustumCulled=!1;const t=new Se;let e;function u(d,j,C){if(!l.has(d)){C?r.position.copy(C):r.position.setScalar(0),r.update(P,j);const g=c.fromCubemap(M.texture);g.texture.name="Gulf / "+d,l.set(d,g)}return l.get(d).texture}function s(d,j,C){e||(e=new he(d.image.width,d.image.height,{type:le,depthBuffer:!1}),e.texture.mapping=Ee);const g=P.getRenderTarget();b.a.value=d,b.b.value=j,b.phase.value=C;try{P.setRenderTarget(e),P.render(i,t)}finally{P.setRenderTarget(g)}return e.texture}return{take:u,dissolve:s,has:d=>l.has(d),dispose(){for(const d of l.values())d.dispose();M.dispose(),c.dispose(),e==null||e.dispose(),i.geometry.dispose(),i.material.dispose()}}}function no(){const P=new Uint8Array(1048576),M=K(190871),r=Float32Array.from({length:512*512},M);function c(b,i,t){let e=b/t,u=i/t;const s=e|0,d=u|0,j=512/t-1;e-=s,u-=d,e=e*e*(3-2*e),u=u*u*(3-2*u);const C=d*512,g=(d+1&j)*512,T=s+1&j;return((1-e)*r[C+s]+e*r[C+T])*(1-u)+u*((1-e)*r[g+s]+e*r[g+T])}for(let b=0;b<512;b++)for(let i=0;i<512;i++){const t=(i+b*512)*4;P[t]=255*r[t/4],P[t+1]=255*c(i,b,8),P[t+2]=255*(.45*c(i,b,32)+.26*c(i,b,16)+.15*c(i,b,8)+.09*c(i,b,4)+.05*c(i,b,2)),P[t+3]=255*c(i,b,2)}const l=new Ne(P,512,512);return l.wrapS=l.wrapT=Qe,l.generateMipmaps=!0,l.minFilter=Xe,l.magFilter=He,l.needsUpdate=!0,l}const ye={blue:[[.86,-.095,.5],1850468,6848157,16758917,.29,.39,.83,4806512,.27],dawn:[[.86,.036,.5],4750248,16759436,16768187,2.85,.94,.22,8423321,1.19],day:[[.58,.79,-.35],3301783,12899546,16774108,3.55,.89,0,8427946,.41],dusk:[[-.91,.079,.41],3422560,16484450,16755828,1.98,.46,.87,6053492,1.7],night:[[.86,-.29,.5],527640,2500916,10205427,.14,.065,1,1911096,.004]},ie=`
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
`,so=ie+`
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
    c+=workLight*(vec3(.022,.035,.054)+vec3(1.58,1.85,2.33)*white*exp(-abs(d.y+.11)*2.6)
       +vec3(2.22,.89,.21)*amber*exp(-abs(d.y+.3)*3.));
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
}`;function io(L,P){const M=no(),{renderer:r}=L,c={};for(const a of["solar","shore","zenith","sunlight","airTint","clockTime","cloudTime","sunPower","workLight","haze","night","capture","field"])c[a]={value:0};c.field.value=M;const l=new Q(new Pe(1,32,16),new X({side:Ve,depthWrite:!1,uniforms:c,vertexShader:`varying vec3 ray;
    void main(){ray=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;}`,fragmentShader:so}));l.name="Gulf sky",l.frustumCulled=!1,l.renderOrder=50,P.add(l);const b=new We,i=new Ue(13097197,9012346);b.castShadow=L.profile.shadows,b.shadow.mapSize.setScalar(Math.min(2048,L.profile.shadowMap)),Object.assign(b.shadow.camera,{left:-130,right:130,bottom:-130,top:130,near:10,far:610}),b.shadow.camera.updateProjectionMatrix(),b.shadow.normalBias=.19,b.shadow.bias=-23e-5,b.shadow.autoUpdate=!1,b.target.position.set(-38,53,0),P.add(i,b,b.target);const t=[];function e(a,x,h,v,f,w){const k=new $e(14675455,0,175,w,.83,2);k.position.set(a,x,h),k.target.position.set(0,v,0),P.add(k,k.target),t.push({light:k,power:f})}e(29,23,-35,103,12600,.39),L.quality!=="low"&&e(-18.86,59,-7.26,42,1350,.56);let u=-2;const s=ro(L),d=new Te;d.add(l.clone());let j,C,g,T;function n(a){a!==C&&(C&&C.environment===j&&(C.environment=g),C=a,C&&(g=C.environment,C.environment=j))}const p=Object.fromEntries(Object.entries(ye).map(([a,[x,h,v,f,w,k,_,F,O]])=>[a,{solar:S(...x).normalize(),shore:new ae(v),zenith:new ae(h),sunlight:new ae(f),airTint:new ae(F),sunPower:w,workLight:_,haze:O,night:a==="night"?1:a==="blue"?.55:0,ambient:k}]));for(const a of["solar","shore","zenith","sunlight","airTint"])c[a].value=p.night[a].clone();function y(a,x=a,h=0){for(const v of["solar","shore","zenith","sunlight","airTint"])c[v].value.copy(a[v]).lerp(x[v],h);c.solar.value.normalize();for(const v of["sunPower","workLight","haze","night"])c[v].value=N.lerp(a[v],x[v],h);i.intensity=N.lerp(a.ambient,x.ambient,h)}function z(a){s.has(a)||y(p[a]||p.dawn),c.capture.value=a==="space"?2:1;try{return s.take(a,d)}finally{c.capture.value=0}}function D(a){const x=N.clamp(a,0,1),h=z("space");return x<=0?h:s.dissolve(h,z("dawn"),x)}function o(a){if(T===a)return!1;T=a;let x=a,h=a,v=0;if(typeof a=="number"){const k=N.clamp(a,0,1);x=k<.6?"night":"blue",h=k<.6?"blue":"dawn",v=k<.6?k/.6:(k-.6)/.4}else!Object.hasOwnProperty.call(ye,a)&&a!=="space"&&(x=h="dawn");const f=j;j=v<=0?z(x):v>=1?z(h):s.dissolve(z(x),z(h),v),y(p[x]||p.dawn,p[h]||p.dawn,v);for(const{light:k,power:_}of t)k.intensity=_*c.workLight.value**2;const w=c.solar.value;return(typeof a!="number"||v===1||w.y>0&&Math.abs(w.y-u)>.008)&&(b.shadow.needsUpdate=!0,u=w.y),b.position.copy(b.target.position).addScaledVector(w,310),b.color.copy(c.sunlight.value),b.intensity=c.sunPower.value,C&&C.environment===f&&(C.environment=j),!0}function m(a,x=a){c.clockTime.value=a,c.cloudTime.value=x;let h=P;for(;h.parent;)h=h.parent;h.isScene&&n(h)}return{u:c,sun:b,update:m,aloft:D,setTimeOfDay:o,attach:n,probes:s,get environment(){return j},dispose(){n(null),s.dispose(),M.dispose(),b.shadow.dispose()}}}function co(L){const P=`varying vec3 vSite;
`,M=`
    vec4 site=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      site=instanceMatrix*site;
    #endif
    vSite=(modelMatrix*site).xyz;`;function r(c,l,b){const i=new Ke({roughness:c,metalness:l,fog:!1});return i.customProgramCacheKey=()=>b,i.onBeforeCompile=t=>{Object.assign(t.uniforms,L),t.vertexShader=P+t.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+M),t.fragmentShader=P+ie+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          vec3 p=vSite;
          vec2 st=vec2(p.x*.87+p.z*.63,p.y);
          vec4 grit=texture2D(field,st*vec2(.047,.008));
          float marks=grit.g*.44+grit.b*.32+grit.r*.24;
          diffuseColor.rgb*=.71+marks*.57;
          roughnessFactor=clamp(roughnessFactor+(marks-.5)*.34,.09,.98);
          ${b==="frost"?`
            float level=19.+6.*sin(floor((p.x+184.)/16.)*4.1);
            float frostGrain=texture2D(field,st*vec2(.024,.032)).b;
            float rime=smoothstep(.24,.79,.68*frostGrain+.32*grit.b+.17*(grit.g-.5)+clamp((level-p.y)*.038,-.19,.21));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.855,.89),rime);
            roughnessFactor=mix(roughnessFactor,.78,rime);
            `:b==="steel"?`
            float oxide=smoothstep(.68,.83,marks)*smoothstep(.55,.84,grit.b);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.085,.038),oxide*.54);
            float pad=(1.-smoothstep(11.,15.,length(p.xz)))*(1.-smoothstep(13.,19.,p.y));
            vec4 grit2=texture2D(field,st*vec2(.173,.061));
            diffuseColor.rgb*=1.+pad*(grit2.b*.71+grit2.g*.28+grit2.r*.31-.79);
            diffuseColor.rgb+=pad*vec3(.054,.021,.009)*smoothstep(.52,.79,grit2.b);
            roughnessFactor+=pad*.14;`:""}
        `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(b==="frost"?"metalnessFactor*=1.-.96*rime;":"")).replace("#include <opaque_fragment>",`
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
            outgoingLight+=workLight*diffuseColor.rgb*local*(.1+.9*facing);
            if(tower>.1){
              float beam=pow(max(0.,dot(worldNormal,normalize(vec3(.32,.07,-1.)))),18.);
              outgoingLight+=workLight*lum*tower*beam*(.023+.47*falloff);
            }
          } else {
            float high=clamp(p.y/55.,0.,1.);
            vec3 bounce=mix(vec3(.91,.89,.84),vec3(.89,.94,1.),high);
            outgoingLight=outgoingLight*.13+diffuseColor.rgb*(.41+.64*facing)*bounce*(.66+high*.5);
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
        `)},i}return{steel:r(.57,.46,"steel"),frost:r(.31,.64,"frost"),bare:r(.265,.89,"bare"),lamp:new je({color:new ae(3.1,3.52,4.2)})}}const A=6448746,I=10067355,q=3159097,Z=2302760,se=8736821,te=14260808,W=12040627,ge=8946554,Le=20,Y=-25,lo=-17.35,we=15.5,B=[-1,1];function fo(L,P){const M=V(L,"OLIT",Y),r=P.batch(M),c=P.batch(M,580);r.box(ge,0,6.3,0,15.4,12.6,15.4);for(const n of B){r.box(q,0,4,n*7.72,8,7,.16);for(let p=0;p<13;p++)c.box(A,0,.85+.51*p,n*7.83,7.85,.08,.12);for(let p=-3;p<=3;p++)c.box(7565161,p*2.18,10.25,n*7.71,.05,4.6,.06);c.box(I,0,7.65,n*8,8.9,.23,.88);for(const p of[-5.7,5.7])c.box(q,p,.54,n*7.78,.59,1.08,.57),c.box(te,p,1.02,n*7.78,.62,.18,.59);for(const p of B){const y=n*6.45,z=p*6.45;r.box(A,y,76,z,1.25,128,1.25),r.box(I,y+n*.63,76,z,.12,128,1.42),r.box(A,y,13.2,z,1.9,2.1,1.9);for(let D=0;D<=8;D++)r.box(q,y,13+we*D,z,1.53,.74,1.53)}r.box(q,7.3,76,n*5.94,.7,130,.88),r.box(I,7.72,76,n*5.94,.14,130,.33),r.pipe(I,.14,[8.08,9,n*6.28],[8.08,141,n*6.28]),r.pipe(q,.11,[7.97,9,n*5.54],[7.97,141,n*5.54])}r.box(q,-3.7,75,-2.4,3.2,125,4.55);for(let n=0;n<11;n++){const p=-4.7+n*.89,y=n%3===0?.38:.21;r.pipe(n%4===0?q:W,y,[-9,3+n*.44,p],[-5.8,3+n*.44,p],[-5.8,135,p]);for(let z=0;z<16;z++)c.box(q,-5.8,14+z*7.75,p,.92,.21,.91)}for(let n=0;n<8;n++){const p=13+we*n;for(let y=0;y<4;y++){const z=(D,o,m=6.46)=>[S(D,p+o,m),S(-m,p+o,D),S(-D,p+o,-m),S(m,p+o,-D)][y];r.rod(A,z(-6.45,0),z(6.45,0),.38),r.rod(I,z(-6.45,7.75),z(6.45,7.75),.21);for(const D of B)r.rod(A,z(D*6.45,.1),z(0,7.75),.36),r.rod(A,z(0,7.75),z(D*6.45,15.4),.36),c.rod(q,z(D*6.45,7.75),z(D*3.22,11.6),.105),c.rod(I,z(D*6.45,7.75),z(D*3.22,3.9),.105);for(const D of[0,7.75]){const o=z(0,D,5.32);r.box(n%3?A:q,o.x,o.y,o.z,12,.31,2.24,y*Math.PI/2),c.rail(z(-5.85,D+.18,6.67),z(5.85,D+.18,6.67),1,I)}}for(let y=0;y<4;y++){const z=p+y*3.875,D=y%2?1:-1;r.rod(q,S(-3,z,D*3),S(-3,z+3.875,-D*3),.61,"box"),c.rod(I,S(-2.5,z+1,D*3),S(-2.5,z+4.875,-D*3),.065)}for(const y of B){const z=p+(n%3===0?7.35:-.55);r.box(A,0,p+7.75,y*6.47,1.34,1.48,.81),r.box(A,6.47*y,p+7.75,0,.81,1.48,1.34),c.box(I,4.61,z+.42,y*7.39,4.08,.16,1.78),c.rail(S(2.6,z+.51,y*8.21),S(6.62,z+.51,y*8.21),1.1,A);for(const D of[2.72,6.54])c.rod(A,S(D,z-1.32,y*6.12),S(D,z+.34,y*8.1),.09);r.box(Z,6.12,z,y*6.99,1.28,.65,.48),n!==1&&n!==5&&P.lamp(Y+6.14,z,y*7.26,n%3===0?3.5:1.56,1),y===1&&n%2===0&&P.lamp(Y-4,p+2,y*4,1.46,0),y<0&&n!==3&&P.lamp(Y-7.3,p-.5,y*5.5,1.3,0)}}r.box(q,0,137.1,0,14.45,1,14.45);for(const n of B)r.box(A,2.5,139.2,n*5.6,11,2.9,2.7),r.drum(Z,7.48,139.55,n*5.84,1.37,1.96,void 0,[Math.PI/2,0,0]),c.rail(S(-7,137.6,n*7),S(7,137.6,n*7)),P.lamp(Y+7,141,n*6,1.94,2);r.box(A,-3,139.5,0,6.8,4.5,9),r.box(I,-3,141.9,0,7,.32,9.4),r.pipe(I,.16,[-5,142,3],[-5,146,3]),P.lamp(Y-5,146,3,2.35,2),r.box(te,-5,143,-3,1,3.5,1),r.box(te,-.2,144.2,-3,14,.54,.53),r.rod(q,S(-5,145.6,-3),S(6.4,144.4,-3),.07),r.rod(q,S(6.6,144,-3),S(6.6,141.7,-3),.046),r.finish(),c.finish();const l=V(M,"Carriage",lo-Y),b=P.batch(l);for(const n of B){b.box(q,1.12,-3,n*6.05,2.14,12,1.82),b.box(A,2.15,-3,n*6.05,.31,11.4,2.15);for(const p of[-8,-6.6,.8,2])b.drum(I,.45,p,n*6.05,.6,2.2,void 0,[Math.PI/2,0,0]),b.drum(Z,.45,p,n*6.05,.35,2.44,void 0,[Math.PI/2,0,0]);b.rod(A,S(.98,-8,n*5.7),S(3.3,-1,n*5.7),.65)}for(const n of[-6.7,.25])b.box(A,1.6,n,0,2.54,1.24,12.4),b.box(q,1.6,n+.66,0,3.12,.24,12.9);for(const n of B){for(let p=0;p<3;p++)b.rod(I,S(.94,-6.16,n*(1.6+p*.53)),S(.94,.32,n*(1.6+p*.53)),.19);b.rod(q,S(2,-6.43,0),S(2,.14,n*5.56),.4),b.box(te,2.4,-5.66,n*6.09,.22,.52,1.99)}b.finish();const i=V(l,"Slew",2.55),t=B.map(n=>{const p=V(i,n===1?"South arm":"North arm",0,0,n*4.85),y=P.batch(p),z=P.batch(p,490);y.drum(q,0,-1,0,1.29,5.8),y.drum(I,0,1.98,0,1.06,.26);const D=(o,m,a)=>S(o*4.15,a?-4.78+o*.47:-.5,n*(m?3.62-o*.41:0));for(let o=0;o<=7;o++)for(let m=0;m<2;m++)y.rod(A,D(o,m,0),D(o,m,1),.23),y.rod(A,D(o,0,m),D(o,1,m),.19),o!==7&&(y.rod(I,D(o,m,o%2),D(o+1,m,1-o%2),.21),y.rod(q,D(o,o%2,m),D(o+1,1-o%2,m),.14));for(let o=0;o<2;o++)for(let m=0;m<2;m++)y.rod(A,D(0,o,m),D(7,o,m),o?.32:.25);y.box(q,15,-.31,n*.21,28.5,.42,.89),y.box(W,15,-.049,0,28.6,.098,.51);for(const o of[6,11,19,25])y.box(A,o,.1,n*.98,2.6,.7,1.18),y.box(te,o,.47,n*.98,1.2,.12,.82),z.rod(I,S(o-.9,.18,n*.92),S(o+1,.18,n*.92),.17);y.box(q,28.9,-.61,n*.35,.48,1.33,1.72),y.box(te,29.16,-.67,n*.35,.13,.72,1.68),z.pipe(I,.092,[2,-1.38,n*3.52],[22,-1.38,n*1.67],[28,-.85,n*.9]);for(let o=0;o<7;o++){const m=1.1+o*4.1;z.box(A,m,-.34,n*.51,.22,.49,1.54),z.box(Z,m,.09,n*.61,.47,.18,.49)}for(const o of[0,.47])z.pipe(W,.1,[1.5,-2.88,n*(1.38+o)],[8.3,-2.14,n*(1.38+o)],[19,-1.7,n*(.89+o)]);return y.finish(),z.finish(),p}),e=V(M,"Ship QD hinge",6.75,Le+75.3,7.9),u=P.batch(e),s=S(12.6,0,-7.9);u.drum(A,0,-1,0,1.58,7.55);for(const n of B){const p=(y,z)=>s.clone().multiplyScalar(y/5).add(S(n*.65,z,n*1.1));for(const y of[-2,.6])u.rod(A,p(0,y),p(5,y),.35);for(let y=0;y<5;y++)u.rod(I,p(y,y%2?-2:.6),p(y+1,y%2?.6:-2),.24);u.rod(W,p(0,-.4),p(5,-.4),.34)}u.box(q,12.1,-.7,.58-7.9,2.35,3.3,3.96);for(const n of[-1,0,1]){const p=n*.6;u.pipe(W,.14,[.4,-2.3,p],[3,-2.75,-1.84+p],[9,-2.75,-5.46+p],[12,-1.74,-7.4+p]),u.box(I,12.1,-.72,-7.24+p,2.42,3.35,.11)}u.finish();const d=V(e,"QD plate",12.65,0,-7.9),j=P.batch(d);j.box(I,0,0,0,1.45,2,2.48);for(const n of B)j.drum(q,.68,0,n*.56,.44,.18,void 0,[0,0,Math.PI/2]);j.finish();const C={height:57,open:.55,swing:0};function g({height:n=C.height,open:p=C.open,swing:y=C.swing}={}){C.height=l.position.y=ee(n,22,134),C.open=ee(p,0,1),C.swing=i.rotation.y=ee(y,-1.32,1.32),t.forEach((z,D)=>z.rotation.y=-B[D]*C.open*.82)}function T(n={}){const p=ee(typeof n=="number"?n:n.open??n.swing??(n.connected===!1?1:0),0,1);d.position.x=12.65-1.4*ee(p*5,0,1),e.rotation.y=-1.57*N.smoothstep(p,.19,1)}return g(),T(),{tower:M,setChopsticks:g,setQDArm:T,arms:t,carriage:l,qdArm:e}}function po(L,P){const M=V(L,"OLM / Pad 1"),r=P.batch(M),c=P.batch(M,375),l=(i,t,e)=>S(Math.sin(i)*t,e,Math.cos(i)*t);function b(i,t,e,u,s,d=48,j=r){for(let C=0;C<d;C++){const g=H*C/d,T=l(g,i,t);j.box(s,T.x,t,T.z,2*i*Math.tan(Math.PI/d)*1.006,u,e,g)}}r.drum(Z,0,.19,0,13.2,.38),r.drum(A,0,.46,0,8,.3);for(let i=-12;i<=12;i++){const t=Math.sqrt(160-i*i);r.box(Math.abs(i)<6?3881271:5524807,i,.64,0,.96,.22,2*t);for(let e=-t+.4;e<t;e+=.76)c.box(Z,i,.76,e,.15,.03,.21)}for(let i=0;i<6;i++){const t=H*(i+.5)/6,e=l(t,10,1.18);r.box(ge,e.x,1.18,e.z,5.8,2.36,6.1,t),r.rod(6182480,e,l(t,7.8,15.9),2.18,"drum"),r.rod(q,l(t,9.7,3.15),l(t,7.78,16.1),2.27,"drum"),r.rod(A,l(t,9.9,2.37),l(t,9.69,3.18),2.42,"drum");for(let s=0;s<6;s++){const d=3.52+s*1.87,j=9.7-(d-3.15)*.148;c.rod(s%2?4340790:3421495,l(t,j,d),l(t,j-.032,d+.19),2.315,"drum");for(const C of B){const g=t+C*.095;c.rod(A,l(g,j+2.28,d),l(g,j+2.25,d+.18),.284,"drum")}}const u=l(t,9.81,2.44);for(let s=0;s<16;s++){const d=l(s*H/16,2.61,0).add(u);c.box(q,d.x,2.43,d.z,.39,.13,.38,t),c.drum(se,d.x,2.58,d.z,.118,.25)}for(let s=0;s<4;s++){const d=4.3+s*1.94;c.rod(s%2?I:A,l(t-.21,9.67,d),l(t-.28,9.2,d+.9),.135),c.rod(q,l(t-.28,9.2,d+.9),l(t-.21,9.67,d+1.94),.135)}for(const s of B){r.rod(W,l(t+s*.095,12,1.95),l(t+s*.112,10,15.22),.19);const d=t+s*.112;for(const C of[3.4,6.5,9.6,12.7]){const g=12-.152*(C-1.95);c.rod(7760993,l(d,g,C),l(d,g-.08,C+.54),.276,"drum"),c.rod(q,l(d,g-.03,C+.21),l(d,g-.055,C+.36),.31,"drum")}c.rod(5327169,l(t+s*.155,11.84,3),l(t+s*.155,10,14),.075);for(let C=0;C<11;C++){const g=3.26+C*.94,T=9.69-(g-3.15)*.148,n=l(t+s*.172,T+1.56,g);c.box(8351841,n.x,g,n.z,.129,.106,.21,t)}const j=l(t+s*.28,10.2,.91);r.box(A,j.x,.93,j.z,1.88,.45,4,t+s*.28),c.rod(I,l(t+s*.28,12,1.35),l(t+s*.28,8.3,1.35),.23)}P.lamp(e.x,13.35,e.z,1.68,i%2)}b(7.15,16.91,4.34,4.7,4933959),b(7.2,14.3,5.09,.67,Z),b(7.2,19.47,4.18,.49,7433833);for(let i=0;i<24;i++){const t=H*i/24,e=(u,s,d,j,C,g,T=r)=>{const n=l(t,u,s);T.box(g,n.x,s,n.z,d,j,C,t)};e(5.95,19.88,1.06,.45,1.54,q),e(5.61,20.31,.83,.74,.72,A),e(6.41,20.18,.64,.47,1.74,I),e(9.56,16.88,1.76,3.64,.7,i%5===0?se:A),e(9.97,17,.92,1.25,.18,q,c),e(10.13,14.87,.17,1.73,.18,W,c),e(6.75,13.56,.42,1.06,4.4,A),e(10.98,14.78,.077,1.07,.082,I,c),e(7.31,12.99,.86,.14,4.84,4472377,c),e(5.12,15.96,.96,2.74,.39,4471349,c),c.rod(A,l(t,8,13.49),l(t,10.81,14.12),.139),c.rod(se,l(t,5.2,13.8),l(t,9.5,13.1),.112),c.rod(I,l(t,10.1,15.14),l(t,10.1,18.84),.085)}for(let i=0;i<20;i++){const t=i*H/20,e=l(t,5.46,21.27),u=l(t,4.96,22.32);r.box(q,e.x,e.y,e.z,.36,2.16,.45,t),r.box(A,u.x,u.y,u.z,.31,.192,1.08,t)}b(10,18.91,.33,.29,Z),b(10.05,15.67,.22,.21,I),b(10.5,14.17,1.31,.16,A),b(8.66,13.14,.23,.23,se,48,c),b(9.39,13.61,.29,.33,7761252,48,c);for(const i of[14.74,15.26])b(11,i,.085,.085,W,48,c);for(const i of B)r.pipe(A,.43,[-29,2,i*10],[-12,2,i*10],[-9,2,i*7],[-6,14,i*7]);return r.box(A,-10.7,17,0,3.8,6.1,5.38),r.finish(),c.finish(),M}function mo(L,P){const M=V(L,"Tank farm",-133,0,16),r=P.batch(M),c=P.batch(M,700),l=[],b=K(456),i=(t,e,u)=>{l.push(S(t-133+.68,e,u+16)),r.pipe(I,.21,[t,e-5,u],[t,e,u],[t+.68,e,u]),r.box(q,t,e-1.25,u,.67,.45,.61)};r.box(ge,0,.5,0,111,1,91);for(let t=0;t<6;t++){const e=-43+t*16,u=17+t%2*2,s=t<2?24:30;r.drum(q,e,2,u,6.68,2.3),r.drum(13883350,e,s/2+3,u,6.22,s,"frost"),r.part("cap",13553612,e,s+3,u,6.21,1.51,6.21,0,"frost"),r.drum(A,e,s+4.63,u,1.56,.31);for(let d=0;d<=4;d++)r.drum(d%2===0?I:W,e,3.05+d*s/4,u,6.29,.17);for(let d=0;d<22;d++){const j=d*H/22;c.rod(I,S(e+5.8*Math.sin(j),s+3,u+5.8*Math.cos(j)),S(e+5.8*Math.sin(j),s+4.84,u+5.8*Math.cos(j)),.068),c.rod(I,S(e+5.8*Math.sin(j),s+4.84,u+5.8*Math.cos(j)),S(e+5.8*Math.sin(j+H/22),s+4.84,u+5.8*Math.cos(j+H/22)),.061)}for(let d=0;d<4;d++){const j=e+d*.59-1;r.pipe(d===0?A:W,.13,[j,1,4],[j,s+3.48,10+t%2*2],[j,s+4.7,u])}for(const d of B){c.pipe(I,.12,[e+d*1.35,1,u+6.46],[e+d*1.35,s+3.55,u+6.46],[e+d*1.35,s+4.7,u+2]);for(let j=2;j<s+3;j+=3)c.box(A,e,j,u+6.36,3.23,.16,.59)}i(e+.3,s+6,u),P.lamp(e-133,s+4.8,u+10,1.48,1),P.lamp(e-133,6,21,2.29,0)}for(let t=0;t<12;t++){const e=-46+t*8,u=-24;r.drum(13553866,e,5,u,3.19,24,"frost",[Math.PI/2,0,0]);for(const s of B)r.part("cap",W,e,5,u+s*12,3.19,3.19,1.65,0,"frost"),r.box(A,e,2,u+s*7,5,2.25,1.22),r.drum(I,e,5,u+s*7,3.24,.26,void 0,[Math.PI/2,0,0]);for(let s=0;s<3;s++){const d=e+s*.69;r.pipe(s===1?I:A,.193,[d,5,-11],[d,5,-7+s],[d,1,-7+s]),r.box(s===2?se:q,d,3.3,-7+s,.61,.54,.56)}t%3===0&&i(e,11,-9),P.lamp(e-133,9.2,-22,1.5,t%2)}for(let t=0;t<14;t++){const e=t*.65-3,u=t%3*.94+2.45;r.pipe(t%4===0?q:W,.24,[-54,u,e],[81,u,e],[85,u,e-5],[101,u,e-5]);for(let s=-50;s<=96;s+=7)c.box(A,s,u,e,.26,.63,.65)}for(let t=-54;t<100;t+=7){for(const e of[-3.68,5.91])r.box(A,t,2.5,e,.31,5,.4);r.box(I,t,4.99,1,.41,.36,10.17),r.box(q,t,1.72,1,.35,.36,10.17)}for(let t=0;t<45;t++){const e=-54+b()*109;r.box(t%4?I:q,e,2.85,29+b()*13,1+b()*4,1+b()*6,2+b()*5)}return r.finish(),c.finish(),{tankFarm:M,ventPoints:l}}function xo(L,P){const M=document.createElement("canvas");M.width=M.height=P.low?512:1024;const r=M.getContext("2d"),c=M.width/512;r.scale(c,c),r.translate(320,192),r.fillStyle="#fff",r.fillRect(-320,-192,512,512);function l(g,T,n,p,y=.58){r.save(),r.translate(g,T),r.scale(n,p);const z=r.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,"rgba(0,0,0,"+y+")"),z.addColorStop(.47,"rgba(0,0,0,"+y*.75+")"),z.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=z,r.fillRect(-1,-1,2,2),r.restore()}l(0,0,24,24,.83),l(-25,0,20,20,.82);for(let g=-1;g<=8;g++)l(49-42*g,g%2?67:-56,14,8),l(49-42*g,-77,3,3);const b=V(L,"Pipe sleepers • yard equipment"),i=P.batch(b),t=P.batch(b,620),e=K(17421),u=9537919,s=10395545,d=3750713,j=11425839;for(const[g,T,n,p]of[[-52,40,27,14],[43,26,18,14],[-78,-34,13,21],[-213,12,20,55],[-116,73,63,9],[18,-53,24,8]]){i.box(u,g,.24,T,n,.48,p),l(g,T,n*.85,p*.89);const y=Math.ceil(n*p/23);for(let z=0;z<y;z++){const D=g+(e()-.5)*(n-3),o=T+(e()-.5)*(p-3),m=1.44+e()*3;if(z%5===1)i.drum(s,D,1.13+m*.5,o,1.05,m),i.drum(d,D,.8,o,1.12,.68),i.drum(d,D,m+1.18,o,.41,.38);else{const a=[6777189,13551287,8619394,10123354][z%4];i.box(a,D,.52+m*.38,o,2.02,m*.76,2.86),t.box(d,D,.55+m*.64,o+1.47,1.32,.42,.082),t.box(s,D,.57+m*.76,o,2.23,.14,3.01)}}for(const z of[-1,1]){for(let D=0;D<4;D++)i.box(D!==0?s:d,g,1.1+D*.47,T+z*p*.5,n+.7,.29,.31);for(let D=0;D<n;D+=5)i.box(d,g-n/2+D,1.58,T+z*p*.5,.31,3.16,.35)}P.lamp(g,4.2,T+p*.47,1.4+e(),g<0?1:0)}for(const[g,T,n,p]of[[-22,31,77,1.58],[-76,33,52,1.68],[-138,-43,103,1.26],[-98,58,100,1.26]]){for(let y=0;y<5;y++){const z=p+.46*(y%2),D=T+y*.64;i.pipe(y===1?d:s,.245,[g-n/2,z,D],[g-1,z,D],[g+1,z+1.35,D],[g+5,z+1.35,D],[g+7,z,D],[g+n/2,z,D])}for(let y=0;y<n;y+=4.75)i.box(u,g-n/2+y,p*.38,T+1.28,.48,p*.76,3.61),l(g-n/2+y,T+1.3,6,4,.35)}for(let g=0;g<6;g++){const T=-45+g*3.2;i.pipe(g%2?d:s,.34,[T,1,29],[T,5,19],[T,5,8],[-28,5,6])}for(const g of[-58,29,-216]){const T=g===29?-35:52;i.drum(u,g,1.5,T,1.02,3),i.rod(5462101,S(g,0,T),S(g,23,T),.27),i.box(d,g,23,T,3.1,1.37,1.12);for(const n of[-1.1,0,1.1])t.box(s,g+n,23,T-.65,.87,.94,.22),P.lamp(g+n,22.84,T-.84,1.94,1);l(g,T,4,4)}for(let g=0;g<15;g++){const T=-207+g*14+e()*7,n=-64+e()*4;i.box(g%4?14078921:j,T,1.01,n,4.66,1.05,1.89),i.box(d,T+.56,1.78,n,2.34,.73,1.79),i.box(s,T+.56,2.21,n,2.5,.13,1.91);for(const p of[-1,1])t.box(d,T+p*1.55,.53,n,.94,.87,2.12);l(T,n,5.83,3.71)}for(let g=0;g<3;g++){const T=-2+17*g;for(let n=0;n<5;n++)t.box(g%2?s:j,T+n*2.78,.69,51,.13,1.38,.18);i.box(u,T+6,.41,51,12.9,.82,.9),l(T+6,51,12,2.32)}for(let g=0;g<(P.low?105:314);g++){const T=e()*988-530,n=(g%2?1:-1)*(138+e()*47),p=.29+e()*.94;i.part("scrub",g%3?6316352:5986108,T,-.15,n,1.7+e()*6,p,1+e()*3);for(let y=0;y<5;y++)t.box(7498049,T+e()*4,p*.38,n+e()*2,.16,p*1.36,.19,[.11,0,.29])}i.finish(),t.finish();const C=new ue(M);return C.flipY=!1,C}const ho=ie+`
uniform sampler2D mirror;
uniform sampler2D contactMask;
uniform mat4 projectMirror;
uniform float mirrored;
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
  float ripple=texture2D(field,p*vec2(.008,.079)+clockTime*vec2(.001,-.003)).g-.5;
  ripple+=.83*(texture2D(field,p*vec2(.001,.008)+clockTime*.00056).g-.5);
  ripple+=.54*(texture2D(field,p*vec2(.027,.35)-clockTime*.008).r-.5);
  vec2 wind=world.xz*vec2(.004,.003)+vec2(.008,-.011)*clockTime;
  vec3 chop=texture2D(field,wind).rgb;
  ripple+=basin*(chop.b+chop.g-1.)*.83;
  float fres=pow(clamp(1.-v.y,0.,1.),4.);
  vec3 reflection=mix(zenith,shore,.11+.62*fres);
  if(mirrored>.5){
    vec4 projected=projectMirror*vec4(world,1.);
    vec2 coord=.5+.5*projected.xy/projected.w;
    coord.y+=ripple*(.012+.046*water+.13*basin);
    coord.x+=(grain-.5)*.004+basin*(chop.b-.5)*.033;
    vec2 border=min(coord,1.-coord);
    reflection=mix(reflection,texture2D(mirror,coord).rgb,smoothstep(.0,.03,min(border.x,border.y)));
  }
  vec3 sunR=reflect(-solar,normalize(vec3(.04*(small.g-.5),1.,.095*ripple)));
  float flash=pow(max(0.,dot(v,sunR)),145.);
  float light=.26+sunPower*solar.y*.36;
  vec3 lit=mix(vec3(.57,.68,.78),sunlight,.65);
  vec3 soilLight=land*lit*light*mix(1.,.075,night);
  float spot=exp(-length(p+vec2(5.,0.))*.025);
  float pump=exp(-length(p+vec2(133.,-13.))*.017);
  float edge=length(vec2(p.x-clamp(7.+42.*floor((p.x+14.)/42.),-287.,91.),p.y+77.));
  float amber=exp(-edge*.103);
  soilLight+=workLight*land*(vec3(1.,.39,.111)*(amber*2.23+pump*.9)+vec3(.78,.88,1.)*spot*1.6);
  float wet=smoothstep(.42,.68,dirt+grain*.22);
  soilLight=mix(soilLight,reflection,.35*wet*(fieldPad+.53*tarmac)*(.15+fres*.82));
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
}`;function uo(L,P,M,r){const{renderer:c}=L,l=xo(P,M),b=L.profile.post?new he(512,256,{type:le}):null,i=new Ce,t=new Ye,e={value:0},u=new Q(new $(48e3,48e3),new X({uniforms:{...r,contactMask:{value:l},mirror:{value:(b==null?void 0:b.texture)||null},projectMirror:{value:t},mirrored:e},vertexShader:`varying vec3 world; void main(){
      world=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:ho}));u.name="Boca Chica tidal flats",u.rotation.x=-Math.PI/2,P.add(u);const s=new Q(new $(460,260),new Ze({opacity:.49,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));s.position.set(-52,.035,0),s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.visible=L.profile.shadows,P.add(s);const d=V(P,"SH 4"),j=M.batch(d),C=M.batch(d,690),g=M.batch(d,218),T=K(881);for(let a=-1;a<=8;a++){const x=49-42*a;if(j.rod(6974309,S(x,0,-77),S(x,13,-77),.186),j.box(5591893,x,13,-77,2,.71,.54),M.lamp(x,12.68,-77,2.5+T()*1.9,0),a<6)for(let v=0;v<6;v++){const f=x-3-T()*32;M.lamp(f,1.7+T()*3.2,-67-T()*9,.72+T()*1.34,v%3===0?1:0)}const h=a%2?67:-56;j.box(9539464,x,2.56,h,11.8,5.12,6.78),j.box(4737867,x,5.21,h,12.3,.42,7.13),j.box(3553080,x+1,2.21,h-3.43,4.71,4.37,.14);for(let v=0;v<8;v++){const f=x-13+T()*31,w=h+T()*12-6;j.box(v%3?10986912:5724246,f,1.25,w,1+T()*3,2.4,1.7+T()*3)}M.lamp(x+3,5.38,h-3.64,2,1)}for(let a=-4915;a<335;a+=55)if(j.box(6181444,a,6,-103,.32,12,.33),j.box(6181444,a,11.25,-103,.22,.21,3.1),!(a<-400))for(const h of[-1,1])for(let v=0;v<8;v++){const f=w=>S(a+w*55,11.6-1.15*Math.sin(w*Math.PI),-103+h*1.35);g.rod(3486517,f(v/8),f((v+1)/8),.056)}for(let a=-250;a<=94;a+=4)C.box(5856088,a,1.39,-93,.091,2.78,.091);for(const a of[.39,2.2,2.55])C.rod(6777184,S(-250,a,-93),S(94,a,-93),.047);for(let a=-240;a<86;a+=.39)C.rod(6512472,S(a,.18,-93),S(a+1.69,2.22,-93),.012);j.box(7435627,1360,2,-9390,2260,5,1560);for(let a=0;a<56;a++){const x=560+T()*1700,h=-8700-T()*1320,v=9+Math.pow(T(),2)*91;j.box(8879216,x,v*.5,h,12+T()*27,v,22+T()*32)}const n=V(P,"Isla Blanca",1285,0,-4898),p=M.batch(n,1650);for(let a=0;a<29;a++){const x=(a-14)*9+T()*2,h=T()*17,v=a%3?3618099:8943975;p.box(v,x,.94,h,4.6,.87,1.88),p.box(2632233,x-.37,1.6,h,2.6,.52,1.76),p.box(v,x-.37,1.89,h,2.67,.11,1.79),p.box(v,x-.03,1.6,h-.91,.12,.52,.09);for(const f of[-1,1])p.drum(2499873,x+f*1.52,.58,h,.41,2.04,void 0,[Math.PI/2,0,0]),p.rod(v,S(x-.37+f*1.32,1.85,h-.88),S(x-.37+f*1.66,1.35,h-.88),.086,"box");if(a%3===1){p.part("cone",4936018,x+2.4,2.46,h+3,2.57,.92,2.59);for(const f of[-1,1])for(const w of[-1,1])p.box(3419430,x+2.4+f*1.46,1.13,h+3+w*1.46,.07,2,.07)}for(let f=0;f<4;f++){const w=x+T()*7-2,k=h+T()*4-6,_=1.43+T()*.38,F=f%3?3090726:4733488;p.part("scrub",F,w,_*.69+.17,k,.273,_*.31,.209);for(const O of[-1,1]){p.rod(2565666,S(w+O*.125,.16,k),S(w+O*.075,_*.53+.17,k),.087);const oe=(a+f)%3===1;p.rod(F,S(w+O*.197,_*.81+.17,k),S(w+O*.269,_*(oe?.74:.52)+.17,k+.05),.071),oe&&p.rod(F,S(w+O*.269,_*.74+.17,k+.05),S(w+O*.12,_+.19,k+.26),.064)}p.part("scrub",4667699,w,_+.089,k,.142,.186,.153)}}p.box(7627587,0,-.12,-82,385,.57,224);const y=K(928);for(let a=0;a<(M.low?120:330);a++){const x=y()*156-53,h=-12-y()*55,v=.19+.24*Math.sin(x*.72+h*.09)+y()*.43;if(!(v<.12)){p.part("scrub",a%3?5590068:7496264,x,.08,h,1.6+y()*3,v,1.6);for(let f=0;f<6;f++){const w=x+y()*2-1;p.rod(6838073,S(w,.19,h),S(w+.27,v+.13+y()*.38,h),.045,"box")}}}p.finish(),j.finish(),C.finish(),g.finish();const z=S(),D=S();let o=-1;function m(a,x,h,v){if(!(b&&x.position.y<74&&x.position.y>.1&&x.position.x>-4500&&x.getWorldDirection(z).y<Math.sin(x.fov*Math.PI/360))){e.value=0;return}if(!v&&e.value&&h>=o&&h-o<.12&&x.position.distanceToSquared(D)<4&&Math.abs(x.fov-i.fov)<.5)return;o=h,i.copy(x,!1),i.layers.set(0),x.getWorldDirection(z),z.y*=-1,i.position.y*=-1,i.up.set(0,1,0).applyQuaternion(x.quaternion),i.up.y*=-1,i.lookAt(D.copy(i.position).add(z)),D.copy(x.position),i.updateMatrixWorld(),t.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);const w=c.getRenderTarget(),k=s.visible;u.visible=s.visible=!1;try{M.lod(x,!0),c.setRenderTarget(b),c.render(a,i),e.value=1}finally{M.lod(x),c.setRenderTarget(w),u.visible=!0,s.visible=k}}return{reflect:m,dispose(){l.dispose(),b==null||b.dispose()}}}const ce=13816525,R=11317680,G=5856608,E=12830402,U=14985024,re=-4800,ne=-60;function Me(L,P,M,r,c,l,b,i=!1){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d");e.fillStyle=i?"#d6aa5c":"#1c252b",e.font="bold 186px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(P,256,139,490);const u=new ue(t);u.colorSpace=eo,u.anisotropy=4;const s=new Q(new $(l,b),new je({map:u,transparent:!0,depthWrite:!1}));s.position.set(M,r,c),i&&(s.rotation.x=-Math.PI/2),L.add(s)}function go(L,P,M){const r=V(L,"Mega Bay 1",re,0,ne),c=P.batch(r);for(const o of[-1,1]){c.box(ce,o*36,43,0,1.6,86,97),c.box(ce,o*26,43,48,20,86,1),c.box(R,o*16,38,48,.77,76,1.24),c.box(4409161,o*36.9,81,0,.42,6,97.3),c.box(R,o*103,10,-25,94,20,163);for(let m=0;m<11;m++)c.box(R,o*(65+m*7),4.9,56.8,4,9.8,.57),c.box(E,o*(65+m*7),20.4,30,2.3,1.28,3.8)}c.box(ce,0,81,48,33,10,1.24),c.box(ce,0,43,-48,72,86,1.58),c.box(7041398,0,86,0,73,1.3,98),c.finish();const l=[-1,1].map(o=>{const m=V(r,"Sliding leaf",o*8,0,49.1),a=P.batch(m);a.box(7831170,0,37.99,0,15.98,75.98,.56);for(let x=0;x<35;x++)a.box(9278615,0,1.6+x*2.1,.33,16,.115,.12);a.box(R,-o*7.85,38,.36,.3,76,.21);for(let x=0;x<6;x++)a.box(14005879,o*6.87,.65+1.12*x,.33,.14,.72,.14);return a.finish(),m});for(const o of[-1,1]){c.box(E,o*24.9,43,48.83,1.02,86,.7);for(let m=0;m<19;m++)c.box(R,o*(17.22+m*.97),43,48.54,.11,85.96,.14);c.box(16771789,o*12,76.43,49.34,3,.24,.52,0,"lamp"),P.lamp(re+o*12,76.33,ne+49.67,2.2,1),c.box(G,o*24,75.6,49.92,16,.7,1.85);for(const m of[13,37,62])c.box(G,o*33.8,m,49.3,2.1,.8,1.3),c.box(13022872,o*33.8,m-.44,49.62,1.98,.14,.74,0,"lamp"),P.lamp(re+o*33.8,m-.54,ne+50.1,3,3);for(let m=0;m<5;m++)c.drum(U,o*(16.92+m*2.65),.99,51.8,.32,1.85),c.drum(G,o*(16.92+m*2.65),1.29,51.8,.325,.32),c.box(R,o*32.8,2.1,51.9+m*1.9,.22,4,.22)}c.finish();function b(o){l.forEach((m,a)=>m.position.x=(2*a-1)*(8+16*o))}b(1);const i=new Q(new $(320,195),new X({uniforms:M,vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D field;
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
    }`}));i.rotation.x=-Math.PI/2,i.position.set(0,.065,146.5),r.add(i);const t=V(r,"Assembly floor"),e=P.batch(t,260),u=document.createElement("canvas");u.width=u.height=P.low?512:1024;const s=u.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,u.width,u.height),s.scale(u.width/72,u.height/98),s.translate(36,49);function d(o,m,a,x){s.save(),s.translate(o,m),s.scale(a,x);const h=s.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,"rgba(0,0,0,.88)"),h.addColorStop(.44,"rgba(0,0,0,.62)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.fillRect(-1,-1,2,2),s.restore()}const j=new ue(u),C=V(t,"Transport stands"),g=P.batch(C);for(const o of[-8,8]){const m=o<0?3.436:1.02,a=o<0?5.62:4.49;for(let x=0;x<24;x++){const h=Math.PI*x/12,v=S(o+a*Math.sin(h),m,-8+a*Math.cos(h));g.box(5526611,v.x,m-.125,v.z,a*.264,.25,.39,h),x%3===0&&(d(v.x,v.z,1.04,1.04),g.box(G,v.x,(m-.17)/2,v.z,.38,m-.33,.36,h),g.box(4409160,v.x,.15,v.z,.77,.14,.74,h),o<0&&g.box(R,o+5.04*Math.sin(h),m-.086,-8+5.04*Math.cos(h),.31,.172,1.26,h))}}g.finish();const T=new Q(new $(72,98),new X({uniforms:{...M,contactMap:{value:j}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform sampler2D field,contactMap;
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
    }`}));T.rotation.x=-Math.PI/2,T.position.y=.08,t.add(T);for(const o of[-1,1]){for(let f=0;f<10;f++){const w=-45+f*10,k=o*33;if(e.box(R,k,42,w,1.45,84,1.51),e.box(E,k-o*.78,42,w,.18,84,1.93),e.box(U,k-o*.78,1.83,w,.21,3.66,1.96),f!==9){for(let _=0;_<8;_++){const F=_*10.2;for(const O of[0,5])e.box(R,o*34,F+O,w+5,.56,.28,10);e.rod(R,S(k,F,w),S(k,F+10.2,w+10),.26,"box"),e.rod(E,S(k,F,w+10),S(k,F+10.2,w),.21,"box")}for(let _=14;_<80;_+=26)e.box(G,o*31.4,_,w+5,3,.67,10),e.rail(S(o*30,_+.37,w),S(o*30,_+.37,w+10),1.17,E),(f+Math.floor(_/25))%3===1&&(e.box(10263705,o*30.61,_-.51,w+5,.46,.12,5,0,"lamp"),P.lamp(re+o*30.23,_-.7,ne+w+5,1.65,3));for(const _ of[30,57,80])e.box(R,o*29.5,_,w+5,1.23,1.63,10),e.rod(G,S(o*32,_-3,w),S(o*29.5,_,w),.38,"box");for(const _ of[8,22]){e.box(14013385,o*_,84.7,w+5,7.8,.28,9.41,0,"lamp");for(const F of[-1.3,1.3])e.box(E,o*_+F,84.5,w+5,.12,.15,9.6)}}}for(let f=0;f<13;f++){const w=o*(f*2.68+1.34);e.box(E,w,43,-47.1,.24,86,.29)}for(let f=0;f<5;f++){e.box(R,o*19,4.4+9*f,-46.6,29,.32,.55),e.box(G,o*18,5.88+f*9,-46.35,28,2,.6);for(let w=0;w<10;w++){const k=o*(6+2.65*w),_=5.88+f*9;e.box(w%4?6583163:E,k,_,-45.97,2.32,1.6,.09),(w+2*f+(o>0?1:0))%7===0&&(e.box(8881268,k,_+.31,-45.9,2.22,.81,.06,0,"lamp"),e.box(G,k+.48,_,-45.82,.08,1.61,.12))}}e.box(G,o*15,4.52,-45.82,12.2,9,.49),e.box(R,o*15,4.46,-45.44,11.4,8.9,.41);for(let f=0;f<19;f++)e.box(E,o*15,.3+f*.45,-45.18,11.4,.042,.29);Me(t,o===1?"02":"01",o*10.6,12.6,-44.9,9,4.7),Me(t,o===1?"02":"01",o*3.23,.16,17,5.6,5.3,!0);for(const f of[-26,3]){const w=o*(f>0?21:17),k=f>0?4:6;for(const _ of[-3.86,3.86])for(const F of[-4.4,4.4])e.box(R,w+_,k*2.04,f+F,.31,k*4.08,.31),e.box(G,w+_,.51,f+F,.83,.86,.92),d(w+_,f+F,1.3,1.38);for(let _=0;_<k;_++){const F=4.02*(_+1);e.box(R,w,F,f,8.18,.42,9.3),e.box(U,w,F,f+4.68,8.2,.23,.1),e.rail(S(w-4,F+.24,f+4.61),S(w+4,F+.24,f+4.61),1.14,U),e.rail(S(w-4*o,F+.24,f-4.5),S(w-4*o,F+.24,f+4.5),1.14,U),e.rod(E,S(w+3.8*o,F,f-4.3),S(w-3.8*o,F-4,f-4.3),.14),e.rod(G,S(w-3*o,F,f-3),S(w+3*o,F-4,f-3),.45,"box"),_%3===0&&e.box(11446947,w,F-.29,f+3,.38,.1,1.7,0,"lamp")}}for(const f of[15.96,27.63])e.box(U,f*o,.113,0,.139,.043,92);for(let f=0;f<11;f++)e.box(14538950,11.9*o,.121,-38+f*8,7.94,.043,.127);for(let f=0;f<24;f++)e.box(U,o*21,.128,10+f*.65,.21,.05,1.72,.82);const m=o>0?[[14,11],[17,13],[25,-16],[23,21],[11,19],[13.7,-34]]:[[12,13],[23,16],[21,19],[24,-29],[26,-18],[13,27]];for(const[f,[w,k]]of m.entries()){const _=o*w;d(_,k,1.93,1.18),e.box(f%3?5068894:10438449,_,.92,k,1.86,1.21,1.03);for(let O=0;O<4;O++)e.box(E,_,.64+O*.23,k+.54,1.52,.047,.061);for(const O of[-1,1])e.drum(G,_+O*.68,.264,k,.184,.98,void 0,[Math.PI/2,0,0]);e.box(G,_,1.56,k,1.94,.096,1.11),f%3===1&&(e.box(E,_-.19,1.83,k,.82,.46,.6),e.box(G,_-.19,2.08,k,.89,.11,.67));const F=[];for(let O=0;O<=24;O++){const oe=O/24;F.push([_+o*(.94+2.17*oe+1.27*Math.sin(5.6*oe)),.13,k+.2+2.52*oe])}e.pipe(2698025,.046,...F)}const a=o*(o>0?18:15),x=o>0?22:-13;d(a,x,2.16,3.6);const h=12876343;for(const f of[-1,1])e.drum(2500649,a,.485,x+f*1.39,.405,2.35,void 0,[0,0,Math.PI/2]);e.box(h,a,.94,x,2.09,.81,3.93),e.box(G,a,1.39,x,1.95,.18,3.7);const v=o>0?4.35:8.4;for(let f=0;f<4;f++)for(const w of[-1,1])for(const k of[-1,1]){const _=F=>S(a+w*.75,1.54+(v-1.54)*(f+F)/4,x+k*(F?1.51:-1.51));e.rod(k>0?h:6581621,_(0),_(1),.19,"box")}e.box(h,a,v,x,2.32,.28,4.07);for(const f of[-1,1])e.rail(S(a+f*1.12,v+.14,x-2),S(a+f*1.12,v+.14,x+2),1.27,h),e.rail(S(a-1.12,v+.14,x+2*f),S(a+1.12,v+.14,x+2*f),1.27,h);for(let f=0;f<5;f++){const w=o*(2.61+.31*f);e.pipe(f===0?9061169:E,f===0?.16:.098,[w,1,-45.82],[w,18+f*.37,-45.82],[w+o*1.2,19.2+f*.37,-45.82],[o*31.2,19.2+f*.37,-45.82])}for(const f of[1.53,4.9,8.27,11.64,15.01])e.box(G,3.25*o,f,-45.78,1.82,.18,.51);e.box(E,3.22*o,1.4,-45.28,2.23,2.61,.85);for(let f=0;f<6;f++){const w=(9.25+f*2.3)*o;e.drum(U,w,.62,-43.65,.14,1.23),e.drum(G,w,.97,-43.65,.145,.19)}}for(let o=-4;o<=4;o++){const m=o*10;for(const a of[79.8,84.3])e.box(R,0,a,m,68,.56,.62);for(let a=0;a<16;a++)e.rod(E,S(-32+a*4,a%2?80:84,m),S(-28+a*4,a%2?84:80,m),.21)}for(const[o,m,a]of[[32,-19,-5],[59,5,13]]){for(const h of[-1.58,1.58]){e.box(11761961,0,o,m+h,61.3,2.58,1.16);for(let v=-10;v<=10;v++)e.box(8803888,v*2.84,o,m+h+.61,.12,2.51,.16);e.box(U,0,o+1.27,m+h,61.6,.16,1.4),e.box(G,0,o-1.34,m+h,61.6,.22,1.41),e.rail(S(-30,o+1.36,m+h),S(30,o+1.36,m+h),1.1,U)}e.box(R,a,o+1.25,m,6.6,2.42,6.01);for(const h of[-1,1])e.rod(G,S(a+h*1.5,o,m),S(a+h*.72,o-12,m),.093),e.rod(G,S(a+h*.9,o,m),S(a+h*.31,o-12,m),.06);e.box(U,a,o-12,m,2.56,1.24,1.33);for(let h=-2;h<=2;h++)e.box(G,a+h*.44,o-12,m+.69,.21,1.08,.038,[0,0,-.49]);for(const h of[-1,1])e.drum(R,a+h,o-11.66,m,.59,1.14,void 0,[Math.PI/2,0,0]);const x=new Q(new Je(.76,.17,8,22,5.02),P.materials.steel);x.position.set(a,o-13.33,m),x.rotation.z=1.4,t.add(x)}e.finish();const n=P.batch(t);for(const o of[-1,1])for(const m of[9,25,41,57])n.box(G,o*21,m,47,3.8,14,.74),n.box(o<0?15394521:12109006,o*21,m,46.53,3.4,13.6,.17,0,"lamp");if(n.finish(),!P.low){const o=new Q(new $(67,80),new X({uniforms:M,transparent:!0,depthWrite:!1,blending:me,vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform sampler2D field;uniform float clockTime;
      void main(){
        float a=q.x+.11*(1.-q.y);
        float grain=texture2D(field,vec2(a*.46,q.y*.027+clockTime*.0007)).b;
        float broad=exp(-abs(abs(a-.5)-.245)*16.);
        float flux=broad*(.03+.16*grain)*smoothstep(0.,.65,q.y)*(1.-smoothstep(.84,1.,q.y));
        gl_FragColor=vec4(.88,.95,1.,flux);
      }`}));o.position.set(0,40,2),t.add(o)}const p=new De,y=[],z=K(2626);for(let o=0;o<(P.low?170:860);o++)y.push(z()*60-30,z()*67+1,z()*79-37);p.setAttribute("position",new xe(y,3));const D=new ke(p,new X({uniforms:M,transparent:!0,depthWrite:!1,blending:me,vertexShader:`uniform float clockTime; varying float strength;
    void main(){
      vec3 p=position;
      p.x+=.43*sin(clockTime*.35+p.y);
      p.y+=.64*sin(p.x+clockTime*.18);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      strength=.18*exp(-abs(abs(p.x)-11.)*.24);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(68./max(1.,-eye.z),1.,3.);
    }`,fragmentShader:`varying float strength;
    void main(){ gl_FragColor=vec4(.91,.94,1.,strength*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5)))); }`}));return t.add(D),{megaBay:r,interior:t,supports:C,openDoor:b,bayCenter:S(re,.12,ne),contactMap:j}}function bo(L,P,M,r){const c=K(781);M.roadLight={value:0};function l(i,t,e){const u=new oo,s=new $(1,1);u.index=s.index,u.setAttribute("position",s.attributes.position),u.setAttribute("uv",s.attributes.uv),u.instanceCount=t.length,u.setAttribute("anchor",new be(new Float32Array(t.flatMap(C=>[C.x,C.y,C.z])),3)),u.setAttribute("info",new be(new Float32Array(t.flatMap(C=>[C.size,C.kind,c()])),3));const d=new X({uniforms:M,depthWrite:!1,transparent:!0,blending:e?to:me,vertexShader:ie+`
        attribute vec3 anchor,info;
        varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec3 p=anchor;
          st=uv;meta=info;
          vec2 sz=vec2(info.x*5.);
          ${e?`
            float age=fract(clockTime*.149+info.z);
            meta.z=age;
            p+=vec3(18.*age,sqrt(age)*3.-age*age*4.5,age*(info.z-.5)*5.);
            sz=vec2(2.1+age*23.,1.4+age*12.)*info.x;
          `:`
            if(info.y>4.5){
              p.x-=mod(clockTime,54.)*11.4;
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
        }`,fragmentShader:ie+`
        uniform float roadLight; varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec2 d=st-.5;
          float r=length(d);
          ${e?`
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
              gain*=1.7*workLight*roadLight;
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
        }`}),j=new Q(u,d);return j.frustumCulled=!1,j.name=i,j.renderOrder=e?4:5,L.add(j),j}for(const i of P.lamps.slice())i.kind===1&&i.y>18&&i.size>3&&P.lamp(i.x,i.y,i.z,11,4);for(const i of[-1,1])P.lamp(131.4,1.16,-119+i*.73,2.5,5);l("Luminaires",P.lamps,!1);const b=[];for(const i of r.filter((t,e)=>e%3===0))for(let t=0;t<(P.low?8:20);t++)b.push({...i,size:.85+c()*.4,kind:r.indexOf(i)});return l("Cold manifold bleed",b,!0)}function vo(L,P,M){const r=new De,c=K(5409),l=[],b=[];for(let u=-11;u<=11;u++){const s=Math.sqrt(160-u*u);for(let d=-s+.4;d<s;d+=.76)for(let j=0;j<(P.low?2:5);j++)l.push(u,.78,d),b.push(c(),c(),c())}r.setAttribute("position",new xe(l,3)),r.setAttribute("phase",new xe(b,3));const i={value:0},t=new X({uniforms:{...M,flow:i},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 phase;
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
      }`}),e=new ke(r,t);return e.name="Deluge spray",e.visible=!1,L.add(e),u=>{i.value=N.clamp(u,0,1),e.visible=i.value>0}}const J=(L,P,M,r=.23)=>({from:L,to:P,fov:M,near:r}),yo=()=>J([1480,6.25,-5280],[-31,65,0],2.13,9),wo=()=>J([1414,5.55,-5315],[-31,63,0],3.06,8),Mo=()=>J([-15.66,135.88,-6.44],[-3,87,3],67,.18),zo=()=>J([2.55,1.82,-17.7],[-2.4,22.8,0],91,.17),Po=()=>J([86,1.72,-124],[-19,61,0],53,.23),So=()=>J([251,12,-443],[-65,52,0],25.7,.9),ze=()=>J([-4796.1,3.8,-28],[-4802,15,-79],59,.18),To=(L=0)=>{const P=L*.019+3.66;return J([-40+Math.sin(P)*397,140+Math.sin(L*.065)*5,-Math.cos(P)*397],[-40,57,0],30,.91)},de={beachLongLens:yo,islaBlanca:wo,towerCam:Mo,padCam:zo,roadside:Po,panorama:So,droneOrbit:To,bayInterior:ze,baynterior:ze};function jo(L,P){const M=L.renderer,r=new Te,c=new Se(-1,1,1,-1,0,1),l=new he(1,1,{type:le}),b={exposed:{value:l.texture},field:{value:P},pitch:{value:new ve},time:{value:0},shakeAir:{value:0},guard:{value:0},aspect:{value:1},pixel:{value:new ve}},i=new Q(new $(2,2),new X({uniforms:b,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`}));i.frustumCulled=!1,r.add(i);function t(e,u,s,d,j){const C=M.getRenderTarget();if(!L.profile.post||C){M.render(e,u);return}const{width:g,height:T}=M.domElement,n=Math.min(1,2048/Math.max(g,T));l.setSize(Math.max(1,Math.round(g*n)),Math.max(1,Math.round(T*n))),b.pitch.value.set(1/l.width,1/l.height),b.pixel.value.set(M.getPixelRatio()/g,M.getPixelRatio()/T),b.time.value=s,b.shakeAir.value=d*(L.quality==="high"?1.4:.8),b.guard.value=j,b.aspect.value=u.aspect;try{M.setRenderTarget(l),M.render(e,u)}finally{M.setRenderTarget(C)}M.render(r,c)}return{render:t,uniforms:b,dispose(){l.dispose(),i.material.dispose(),i.geometry.dispose()}}}function Co(L,P){const M=new Ce(36,L.size.width/L.size.height,.2,18e3),r=jo(L,P);let c="droneOrbit",l=0,b=null,i=0,t=0;const e=[],u=S(),s=S(),d=S(),j=S(0,20,0);function C(y){var x;const z=(x=L.settings)==null?void 0:x.call(L).reducedMotion;l+=y;const D=de[c](z?0:l);d.fromArray(D.from),s.fromArray(D.to);const o=M.aspect<1;o&&(c==="droneOrbit"||c==="panorama")&&(s.x=-17),o&&(c==="beachLongLens"||c==="islaBlanca")&&(s.x=-15),o&&c==="roadside"&&(s.x=-10),!z&&c==="roadside"&&(d.x+=.042*Math.sin(l*1.67),s.y+=.23*Math.sin(l*1.98)+.05*Math.cos(l*7),s.x+=.17*Math.sin(l*1.3)+.047*Math.sin(l*5.3));let m=D.fov*(o&&D.fov>25?1.13:1),a=D.near;if(i=c==="beachLongLens"&&!z?1:0,t=c==="padCam"?1:0,b){const h=b,v=N.smootherstep(l,h.start,h.start+h.sec);d.lerp(h.eye,1-v),s.lerp(h.aim,1-v),m=Math.exp(N.lerp(Math.log(h.fov),Math.log(m),v)),a=Math.min(a,h.near),i=N.lerp(h.air,i,v),t=N.lerp(h.guard,t,v),v>=1&&(b=null)}M.position.copy(d),u.copy(s);for(let h=e.length-1;h>=0;h--){const v=e[h],f=l-v.start;if(f>3){e.splice(h,1);continue}if(f<0||z)continue;const w=f*v.freq*H,k=v.gain*d.distanceTo(s)*Math.tan(m*Math.PI/360)*.032*Math.exp(-f*1.94);s.x+=k*Math.sin(w*.741),s.y+=k*(Math.sin(w)+Math.sin(w*1.75)*.45),s.z+=k*Math.cos(w*1.26)}M.lookAt(s),M.near=a,M.fov=m,M.updateProjectionMatrix(),M.updateMatrixWorld()}function g(y,z=1){return Object.prototype.hasOwnProperty.call(de,y)?(b=z>0?{sec:z,start:l,eye:M.position.clone(),aim:u.clone(),fov:M.fov,near:M.near,air:i,guard:t}:null,c=y,C(0),!0):!1}function T(y){return g(y,0)}function n(y=1,z=12){const D=M.position.distanceTo(j)/343;return e.push({start:l+D,gain:ee(y,0,6),freq:ee(z,1,55)}),D}function p(y,z){M.aspect=y/Math.max(1,z),C(0)}return C(0),{camera:M,presets:de,cut:T,blend:g,shake:n,resize:p,update:C,post:r,get name(){return c},render(y){r.render(y,M,l,i,t)},dispose:r.dispose}}async function ko(L,{timeOfDay:P="dawn"}={}){const M=new pe;M.name="Starbase • Boca Chica";const r=io(L,M),c=co(r.u),l=ao(c,L.quality==="low"),b=fo(M,l),i=po(M,l),t=mo(M,l),e=go(M,l,r.u),u=uo(L,M,l,r.u),s=new pe;s.name="SH 4 / night shift",s.position.set(134,0,-119);const d=l.batch(s);d.box(9737107,0,1,0,4.9,.91,1.97),d.box(3423298,-.36,1.69,0,2.37,.55,1.89),d.box(10066069,-.36,2.01,0,2.41,.1,1.93);for(const v of[-1,1])d.drum(2171688,v*1.53,.42,0,.42,2.04,void 0,[Math.PI/2,0,0]),d.box(16775920,-2.48,1.15,v*.73,.14,.33,.43,0,"lamp"),d.box(13968918,2.46,1.19,v*.76,.08,.45,.31,0,"lamp");d.finish(),M.add(s),s.visible=!1;const j=bo(M,l,r.u,t.ventPoints),C=vo(i,l,r.u),g=Co(L,r.u.field.value);let T=!0,n=!1,p=0,y=!1,z=-1;const D=v=>f=>{v(f),y=!0};function o(v){r.setTimeOfDay(v)&&typeof v!="number"&&(T=!0)}o(P);function m(v,f,w,k){n||(p=f??p+v,y&&(p-z>.095||p<z)&&(r.sun.shadow.needsUpdate=!0,z=p,y=!1),r.u.roadLight.value=s.visible?1:0,g.update(v),r.update(p,k),l.lod(w??g.camera))}function a(v,f=g.camera){r.attach(v),l.lod(f),u.reflect(v,f,p,T),T=!1}function x(v){a(v),g.render(v)}function h(){if(n)return;n=!0,u.dispose(),g.dispose(),r.dispose(),e.contactMap.dispose();const v=new Set(Object.values(c)),f=new Set;M.traverse(w=>{w.geometry&&f.add(w.geometry),w.material&&v.add(w.material),w.isInstancedMesh&&w.dispose()}),f.forEach(w=>w.dispose()),v.forEach(w=>{var k;(k=w.map)==null||k.dispose(),w.dispose()}),M.removeFromParent(),M.clear()}return{group:M,traffic:s,...b,olm:i,...t,...e,ventMist:j,setDeluge:C,setChopsticks:D(b.setChopsticks),setQDArm:D(b.setQDArm),setTimeOfDay:o,padCenter:S(0,Le,0),towerTop:S(Y-5,146,3),cameras:g,update:m,prepare:a,render:x,dispose:h,get environment(){return r.environment},get fogColor(){return r.u.airTint.value},aloft:r.aloft,probes:r.probes,sun:r.sun,steel:c.bare}}export{yo as b,ko as c,zo as p,Po as r,Mo as t};
