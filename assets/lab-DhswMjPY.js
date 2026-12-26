import{G as V,K as j,n as B,g as ne,H as ie,ae as ce,a as R,Z as le,v as K,ao as fe,ap as de,d as C,e as y,X as ue,C as pe,$ as ge,M as te,c as F,t as X,al as he,bg as me,u as ve,A as xe,r as ye,s as be}from"./three-4vE498-u.js";import{t as Z}from"./index-DYBlyiF9.js";import{n as oe,u as A,b as H,o as I,d as we,r as ke,t as Q,F as Me,e as Se,s as D,f as se,g as _e,h as ze,i as qe,j as De,w as Te,k as U,l as Ce,m as Pe,p as Ee,q as J,v as $e}from"./index-BCBBmHoL.js";import{m as Fe}from"./GLTFLoader-DVq6gHLm.js";import"./meshopt_decoder.module-BsKuVjbj.js";import"./look-C7GPqI3e.js";function g(i,r,c,l=0,o=0,e=0){const f=new te(r,c);return i.add(f),f.position.set(l,o,e),f}function re(i){const r=new Map;for(const c of i.children)c.isMesh&&(r.has(c.material)||r.set(c.material,[]),r.get(c.material).push(c));for(const[c,l]of r){if(l.length<2)continue;const o=l.map(e=>{e.updateMatrix();const f=e.geometry.index?e.geometry.toNonIndexed():e.geometry;return e.removeFromParent(),e.geometry.dispose(),f.applyMatrix4(e.matrix)});g(i,Fe(o),c)}}function O(i,r,c,l,o){const e=new F(...l).sub(new F(...c)),f=new F(...c).addScaledVector(e,.5);g(i,new y(o,e.length(),o),r,...f).quaternion.setFromUnitVectors(new F(0,1,0),e.normalize())}const je=[[[4,0],[8.35,0],[8.35,8.6],[4,15.2]],[[3.9,40.1],[7.45,41.3],[7.45,43.5],[2.15,48.65]]];function Y(i,r,c){const l=new V;i.add(l);const o=new j({color:9541274,metalness:.54,roughness:.36}),e=new j({color:2500394,roughness:.64,metalness:.22}),f=o.clone();f.onBeforeCompile=s=>{s.uniforms.field={value:c},s.vertexShader=`varying vec3 here;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 here=position;`),s.fragmentShader=H+`
varying vec3 here;
`+s.fragmentShader.replace("#include <color_fragment>",`
      float y=here.y;
      float band=fract(y/1.83);
      float angle=atan(here.z,here.x);
      vec3 stain=rnd(vec2(angle*64.,y*6.));
      float seam=1.-smoothstep(.0,max(.026,fwidth(y)*.65),min(band,1.-band));
      float frost=smoothstep(9.,11.,y+stain.r)*(1.-smoothstep(55.,56.,y+stain.r));
      float polish=pow(abs(sin(angle*3.+.026*stain.g+.047*seam)),13.);
      float ringTone=rnd(vec2(2.,floor(y/1.83))).g;
      float tile=${r?"smoothstep(.03,.06,here.z+sin(y*20.)*.04+1.25)":"0."};
      float value=.42+stain.b*.086+ringTone*.16+.64*polish+.52*frost-.136*seam;
      diffuseColor.rgb*=mix(value,.064+stain.r*.023,tile);
    `).replace("#include <emissivemap_fragment>",`
      totalEmissiveRadiance+=vec3(.021,.031,.049)*value*value*(1.-.66*tile);
    `)},f.customProgramCacheKey=()=>r?"nose":"booster";const m=r?[[4.5,0],[4.5,34],[4.42,37],[4.15,40],[3.72,43],[3,46],[2.02,49],[.72,51.52],[.26,51.94],[0,52]]:[[4.57,1.6],[4.57,5],[4.5,6],[4.5,68],[4.3,68.4],[3.2,69.1],[0,69.5]];if(g(l,new le(m.map(s=>new K(...s)),80),f),r)for(const s of[-1,1])for(const n of je){const h=new fe(n.map(([u,t])=>new K(u*s,t)));g(l,new de(h,{depth:.48,bevelSize:.09,bevelThickness:.06,bevelSegments:2}),e,0,0,-.33)}else{for(const s of[68,71.8])g(l,new C(4.55,4.55,.4,64,1,!0),o,0,s);for(let s=0;s<32;s++){const n=h=>[4.42*Math.cos(h*Q/32),h%2?72:68,4.42*Math.sin(h*Q/32)];O(l,o,n(s),n(s+1),.23)}for(const s of[-1,1]){g(l,new y(.56,51,.55),o,s*4.38,30,.9);for(let n=0;n<8;n++)g(l,new y(4,.1,2.65),e,s*6.45,64+n*.24)}}for(const s of we(r)){const n=r?2.3:1.77;g(l,new C(s.radius*.42,s.radius,n,14,1,!0),e,s.x,s.y+n/2,s.z),g(l,new C(s.radius+.03,s.radius+.03,.13,14,1,!0),o,s.x,s.y+.11,s.z)}return re(l),l}function Ge(i){const r=new j({color:4736839,roughness:.64,metalness:.43}),c=new j({color:2435121,metalness:.53,roughness:.44}),l=new ue({color:new pe(5.4,3.9,2.1)});for(const o of[-8,8]){g(i,new y(2.9,15,14),r,o,7.5);for(const e of[-6,6])O(i,r,[o*1.61,0,e],[o,14,e],1.35);for(let e=0;e<4;e++)g(i,new y(3.67,.2,15),c,o,11.1+e*.77);for(let e=-3;e<=3;e++)g(i,new y(.18,1.44,.18),r,o+e*.44,15.72,7.09);for(const e of[15.48,16.35])g(i,new y(3.5,.057,.06),r,o,e,7.1);for(let e=0;e<12;e++){const f=1+e*.75;g(i,new y(1.48,.085,.16),c,o,f,7.14),e%3===0&&g(i,new y(.56,.1,.33),l,o-.5,f-.25,7.12)}for(let e=0;e<6;e++){const f=e*.31-.65;g(i,new C(.085,.085,13,8),r,o+f,6.5,7.42),g(i,new y(.8,.18,1.46),c,o*.83,14.7,e*2-6)}g(i,new y(2.97,.06,14.3),l,o,12.2)}for(let o=0;o<14;o++){const e=o*10;g(i,new y(11,.62,10),r,-17,e,-8);for(const f of[-22,-12])g(i,new y(1,10,1),r,f,e+5,-3.5),O(i,c,[f,e,-4],[-34-f,e+10,-4],.64);for(const f of[-19,-16.8,-14.65])g(i,new C(.43,.43,10,8),c,f,e+5,-7);g(i,new y(.61,.12,.16),l,-12.9,e+1,-3.46);for(const f of[-12,-4]){g(i,new y(10.4,.08,.09),r,-17,e+1.44,f);for(let m=0;m<7;m++)g(i,new y(.09,1.53,.08),r,-22+m*1.67,e+.754,f)}for(const f of[-20.44,-19.94,-18.14,-14.08])g(i,new C(.105,.105,10,8),r,f,e+5,-3.39)}for(let o=0;o<5;o++){const e=28+10*o,f=-25-6*ke(o);g(i,new C(4,4,18,32),r,e,9,f),g(i,new ge(4,24,12),r,e,18,f).scale.y=.34,g(i,new y(.5,.23,.7),l,e,19.6,f)}}function Le(i,r,c){const l=oe(c),o=new V,e=new V;r.add(o,e);const f=Y(o,!1,l),m=Y(o,!0,l);Ge(e),re(e);const s=new j({color:3749433,roughness:.48,metalness:.33}),n=A({field:l,space:0,aspect:2,glow:0,daylight:0});s.onBeforeCompile=a=>{a.uniforms.field={value:l},a.uniforms.daylight=n.daylight,a.vertexShader=`varying vec2 floorPos;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 floorPos=position.xy;`),a.fragmentShader=H+`
uniform float daylight; varying vec2 floorPos;
`+a.fragmentShader.replace("#include <color_fragment>",`
      vec2 q=floorPos*vec2(.81,.13);
      float wet=fbm(q*.22)+.58*fbm(q*2.6);
      diffuseColor.rgb*=.21+wet;
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=.32+.28*wet;
    `).replace("#include <opaque_fragment>",`
      outgoingLight*=.35+.36*wet;
      vec3 mist=mix(vec3(.46,.30,.235),vec3(.74,.86,1.04),smoothstep(.44,1.,daylight));
      vec3 fog=mix(vec3(.013,.014,.024),mist,smoothstep(0.,.44,daylight));
      outgoingLight=mix(outgoingLight,fog,smoothstep(120.,960.,length(floorPos)));
      #include <opaque_fragment>
    `)},g(e,new B(2e3,2e3),s).rotation.x=-Math.PI/2;const h=new ne(16771544,2.1);h.position.set(-12,10,-9);const u=new ie(10994664,10912875,.46),t=new ce(16764049,840,120);t.position.set(-9,27,15),e.add(t),r.add(h,u);const p=g(r,new B(2,2),new R({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}",fragmentShader:`
      ${H}
      varying vec2 v;
      uniform float space,aspect,glow,daylight;
      void main(){
        vec2 p=vec2((v.x-.5)*aspect,v.y);
        float d=p.y-.215+.071*p.x+.064*p.x*p.x;
        float mist=fbm(vec2(2.,6.)*p);
        vec3 air=vec3(.031,.044,.071)*exp(-p.y*3.)*(.48+mist);
        air+=vec3(.044,.021,.011)*pow(1.-v.y,7.)+vec3(.002,.003,.008);
        vec3 sunrise=mix(vec3(.54,.32,.23),vec3(.132,.18,.246),smoothstep(.38,.96,v.y));
        vec3 clearSky=mix(vec3(.82,.97,1.15),vec3(.14,.33,.64),smoothstep(.28,1.,v.y));
        air+=mix(sunrise,clearSky,smoothstep(.44,1.,daylight))*
             smoothstep(0.,.44,daylight)*(.94+.12*mist);
        air+=glow*vec3(.09,.025,.006)*exp(-length(p-vec2(0.,.32))*4.);
        vec3 earth=vec3(.0007,.001,.002)+vec3(.033,.19,.5)*exp(-abs(d)*29.);
        earth+=vec3(.3,.51,.69)*exp(-abs(d)*144.);
        if(d<0.){
          vec2 q=vec2(p.x*8.,log(.013-d)*2.8);
          float clouds=fbm(q+3.*rnd(q*.75).rg)*.68+fbm(5.*q)*.32;
          earth+=vec3(.009,.033,.068)+vec3(.22,.25,.29)*smoothstep(.43,.8,clouds);
          earth*=mix(.33+.56*smoothstep(-.7,1.,p.x),1.,smoothstep(-.065,0.,d));
        }
        gl_FragColor=vec4(mix(air,earth,space),1.);
        ${I}
      }`}));return p.frustumCulled=!1,p.renderOrder=-99,p.layers.set(1),{stack:o,site:e,booster:f,ship:m,key:h,fill:u,sky:n,surface:s}}const ee="varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Re=`
  uniform sampler2D source;
  uniform bool threshold;
  varying vec2 v;
  void main(){
    vec2 d=1./vec2(textureSize(source,0));
    vec3 x=texture2D(source,v).rgb*4.;
    x+=texture2D(source,v+d).rgb+texture2D(source,v-d).rgb;
    x+=texture2D(source,v+vec2(-d.x,d.y)).rgb+texture2D(source,v+vec2(d.x,-d.y)).rgb;
    x*=.125;
    if(threshold){
      x=max(vec3(0.),x-1.06);
      // Limit sensor spill from the merged core without clipping source HDR.
      x/=1.+.105*max(x.r,max(x.g,x.b));
    }
    gl_FragColor=vec4(x,1.);
  }`,Ae=`
  uniform sampler2D source, b1,b2,b3,b4;
  varying vec2 v;
  vec3 halo(sampler2D tex){
    vec2 d=.67/vec2(textureSize(tex,0));
    vec3 c=texture2D(tex,v).rgb*4.;
    c+=texture2D(tex,v+d).rgb+texture2D(tex,v-d).rgb;
    c+=texture2D(tex,v+vec2(d.x,-d.y)).rgb+texture2D(tex,v-vec2(d.x,-d.y)).rgb;
    return c*.125;
  }
  void main(){
    vec3 col=texture2D(source,v).rgb;
    col+=texture2D(b1,v).rgb*.095+texture2D(b2,v).rgb*.135+
         halo(b3)*.16+halo(b4)*.24;
    vec2 r=v-.5;
    gl_FragColor=vec4(col*(1.-.51*dot(r,r)),1.);
    ${I}
    gl_FragColor.rgb+=.011*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
  }`;function He(i,r,c,l){const o=i.renderer;if(!(i.profile.post&&o.extensions.has("EXT_color_buffer_float")))return{resize(){},render(){o.render(r,c)},dispose(){}};const f=(S=!1)=>new X(1,1,{type:ve,depthBuffer:S}),m=f(!0),s=f(),n=Array.from({length:4},()=>f()),h=new X(1,1,{depthTexture:new he(1,1)}),u=new me({colorWrite:!1}),t=new R({vertexShader:ee,fragmentShader:Re,depthTest:!1,depthWrite:!1,uniforms:A({source:null,threshold:!0})}),p=new R({vertexShader:ee,fragmentShader:Ae,depthTest:!1,depthWrite:!1,uniforms:A({source:null,b1:n[0].texture,b2:n[1].texture,b3:n[2].texture,b4:n[3].texture})}),a=new Me(t);return{depth:h.depthTexture,resize(S,_,T){const z=Math.min(T,i.quality==="high"?1.6:1.25);[m,h,s].forEach(q=>q.setSize(Math.floor(S*z),Math.floor(_*z))),n.forEach((q,k)=>q.setSize(Math.max(1,m.width>>k+1),Math.max(1,m.height>>k+1)))},render(S){const _=o.getRenderTarget(),T=c.layers.mask,z=r.overrideMaterial;try{c.layers.set(0),o.setRenderTarget(h),r.overrideMaterial=u,o.render(r,c),c.layers.mask=T,r.overrideMaterial=z,o.setRenderTarget(m),o.render(r,c),l.pass.enabled&&l.pass.render(o,s,m);const q=l.pass.enabled?s.texture:m.texture;a.material=t,n.forEach((k,P)=>{t.uniforms.source.value=P?n[P-1].texture:q,t.uniforms.threshold.value=P===0,o.setRenderTarget(k),a.render(o)}),o.setRenderTarget(_),p.uniforms.source.value=q,a.material=p,a.render(o)}finally{c.layers.mask=T,r.overrideMaterial=z,o.setRenderTarget(_)}},dispose(){[m,s,h,...n,u,a,t,p].forEach(S=>S.dispose())}}}function We(i,r={}){const c={intensity:1,wind:2.7,...r},l=Se("splashdown",c,(s,n,h)=>{o.update(h,s,n),m.visible=s>-.9&&s<14&&c.intensity>0,f.clock.value=s,f.strength.value=c.intensity*D(-.9,.48,s)*(1-D(3,14,s)),e(s,n,u=>{const t=u.i%3===0,p=s-(t?-1.6+u.k:1.16*u.k*u.k);if(p<0)return;const a=u.i*2.39996,S=4.5+Math.log1p(p*1.7)*(10+u.s*13);u.x=Math.cos(a)*S+p*c.wind,u.z=Math.sin(a)*S;const _=p*((t?3:8)+u.r*10-4.905*p);u.y=Math.max(.6,_)+p*.72,u.size=3+Math.sqrt(p)*(6+u.q*11),u.aspect=t?.48:.65+u.q*.59,u.alpha=.74*c.intensity*D(0,.3,p)*(1-D(1.2,7,p))*(t?.49:.85),u.lamp=(1-D(-.25,1.3,s))*.89},1.65)}),o=l.add(se(i,{mode:"water"})),e=_e(i,l,152),f=A({clock:0,strength:0,field:oe(l)}),m=new te(new B(180,180),new R({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:`
      varying vec2 xy;
      void main(){
        xy=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${H}
      varying vec2 xy;
      uniform float clock,strength;
      void main(){
        float age=max(clock+.9,0.);
        float front=5.+19.*log(1.+1.75*age);
        vec2 q=xy/(1.+.17*age);
        float roll=fbm(.25*q+.7*clock);
        float foam=fbm(q*1.43+roll*4.);
        float distanceM=length(xy)+(roll-.5)*13.+(foam-.5)*5.;
        float rim=1.-smoothstep(0.,6.,abs(distanceM-front));
        float air=smoothstep(.27,.75,foam+.25*(roll-.5)+.26*rim);
        vec3 col=mix(vec3(.015,.18,.22),vec3(1.1,1.35,1.43),air);
        float cover=1.-smoothstep(front-5.,front+4.,distanceM);
        gl_FragColor=vec4(col,clamp(strength*cover*(.38+.65*air),0.,1.));
        ${I}
      }`}));return m.position.y=.12,m.rotation.x=-Math.PI/2,m.renderOrder=1,l.object3d.add(m),l}const Ve=["liftoff","groundcloud","venting","hotstaging","boostback","reentry","splashdown"];function Ze(i){const r=i.params,c=i.renderer;let l=0;const o=r.get("quality"),e=Object.prototype.hasOwnProperty.call(Z,o)?{...i,quality:o,profile:Z[o]}:i,f=c.toneMappingExposure,m=c.toneMapping;c.toneMapping=xe;const s=new ye,n=new be(40,1,.3,3200);n.layers.enable(1);const h=ze(e),u=He(e,s,n,h);h.setDepthTexture(u.depth);const t=Le(e,s,h),p=[];let a,S=!1,_=r.has("t"),T=Number(r.get("t"))||0,z=!0;const q=new F;function k(d,M,w={}){const v=M(e,w);return d.add(v.object3d),v.object3d.traverse(E=>E.layers.set(1)),v.setDepthTexture(u.depth),p.push(v),v}function P(d){const M=r.get("lighting");l=M==="day"?1:M==="dawn"?.44:0,p.splice(0).forEach(w=>w.dispose()),a=Ve.includes(d)?d:"liftoff",t.stack.position.set(0,0,0),t.stack.rotation.set(0,0,0),t.ship.position.set(0,72,0),t.ship.visible=t.booster.visible=!0,t.stack.visible=!0,t.site.visible=!0,t.surface.color.setHex(3749433),t.surface.roughness=.48,t.site.children.forEach(w=>w.visible=!0),h.set("strength",0),a==="venting"?k(s,Ce,{ports:[[4.4,50,1,9,1.2],[4,79,2,5,1.3],[-4.4,30,1,-15,.81],[28,19,-25,9,.94],[3,15,3,4,1.6]]}):a==="hotstaging"?k(t.stack,Pe).object3d.position.y=70:a==="reentry"?(t.booster.visible=!1,t.ship.position.y=0,k(t.stack,Ee)):a==="boostback"?(t.ship.visible=!1,k(t.stack,De,{phase:r.get("phase")||"return"})):a==="splashdown"?(t.booster.visible=!1,t.ship.position.y=0,t.site.children.forEach(w=>w.visible=w.material===t.surface),t.surface.color.setHex(2442845),t.surface.roughness=.23,k(s,We),k(t.stack,J,{ship:!0,count:3})):(a==="liftoff"&&k(t.stack,J),k(s,$e,{ambient:l===1?2.25:l?1.08:.55}),a==="liftoff"&&k(s,se))}function N(d,M){const w=a==="boostback"&&(p[0].parameters.phase==="landing"||d>=224),v=a==="liftoff"&&(d>=24||r.get("view")==="high")||a==="reentry"||a==="hotstaging"||a==="boostback"&&!w,E=n.aspect<1;function x(b,$,L,ae=0){n.fov=L,n.position.fromArray(b),q.fromArray($),E&&(n.position.sub(q).multiplyScalar(1.5).add(q),v||(n.position.y=b[1])),n.lookAt(q),n.rotateZ(ae),n.updateProjectionMatrix(),n.updateMatrixWorld()}t.stack.rotation.z=0,t.sky.space.value=v?1:0,t.sky.aspect.value=n.aspect,t.sky.glow.value=0,t.site.visible=!v,t.key.intensity=a==="reentry"?.85:v?2.3:.58;const G=!v&&(a==="liftoff"||a==="groundcloud")?l:0;if(t.sky.daylight.value=G,t.key.intensity+=G*3.1,t.key.color.setHex(G===.44?16761751:16771544),t.fill.intensity=.46+G*1.45,c.toneMappingExposure=1,a==="venting")t.stack.position.y=15,x([16,17,74],[5,47,0],51);else if(a==="hotstaging"){const b=U(d);t.ship.position.y=72+b,t.stack.rotation.z=-.98,t.stack.position.set(-58.13,-39,0),x([3,1,73],[0,0,0],39,-.18)}else if(a==="reentry")x([-63,33,34],[0,20,0],E?42:36,E?.41:1.205);else if(a==="boostback")if(w){const b=d-(p[0].parameters.phase==="landing"?0:224)-26,$=16+.72*Math.max(0,-b)**2;t.stack.position.y=$;const L=Math.max($,50);x([49,L+6,146],[0,L+2,0],42),h.object3d.position.copy(t.stack.position),h.set("strength",D(-9,-4,b)*(1-D(0,1.8,b)))}else t.stack.rotation.z=1.25,x([0,32,415],[43,0,0],32,-.18);else if(a==="splashdown")t.stack.position.y=Math.max(-1,-d*6),p[1].set("throttle",1-D(-.25,.19,d)),x([31,3,75],[3,12,0],42,.03);else if(a==="groundcloud")t.stack.visible=!1,x([42,24,161],[3,21,0],32);else{t.stack.visible=!0;const b=15+2.1*Math.max(0,d-.8)**2;t.stack.position.y=v?0:b,p[0].set("altitude",v?Number(r.get("altitude")??62e3):b),p[1].object3d.visible=!v,t.sky.glow.value=D(0,.32,d)*(1-D(5,14,d)),h.set("strength",v?0:D(0,.3,d)),h.object3d.position.copy(t.stack.position),v?(t.stack.rotation.z=-1.07,x([0,15,400],[-29,-12,0],28)):d<1.6?x([5,2.1,23],[0,14.1,0],54,-.052):x([46,14,241+Math.max(0,b-90)*.62],[1,Math.max(28,b*.83),0],32)}r.get("view")==="reference"&&!E&&(a==="liftoff"&&!v?d<5?x([80,203,480],[0,112,0],29):x([40,168,490],[0,144,0],29):a==="hotstaging"?(t.stack.rotation.z=0,t.stack.position.set(0,0,0),x([0,74+U(d),6.4],[0,52,1.8],70,-1.07)):a==="reentry"?x([-6.5,19,3.3],[-4,42,10],49,-.86):a==="splashdown"&&x([32,82,83],[7,15,0],38,-.82)),!v&&a==="liftoff"&&r.get("view")==="side"&&x([455,112,-110],[0,95,0],32),!v&&a==="liftoff"&&r.get("view")==="nozzle"&&x([9,t.stack.position.y-9,39],[0,t.stack.position.y-7,0],29);for(const b of p){const $=a==="splashdown"&&b===p[1]?10:0;b.update(M,d+$,n)}h.update(M,d,n),u.render(),z=Te()}P(r.get("fx")),e.progress(1);const W={get time(){return T},get effects(){return p},camera:n,scene:s,haze:h,goto(d,M=0){P(d),W.seek(M)},seek(d){T=d,_=!0,N(d,0)},play(){_=!1},freeze(){_=!0},get ready(){return!z},set(d,M){p.forEach(w=>w.set(d,M)),z=!0}};return window.__debug=window.__debug||{},window.__debug.vfx=W,{resize(d,M,w){n.aspect=d/M,u.resize(d,M,w),z=!0},update(d){S||_&&!z||(_||(T+=d),N(T,d))},pause(){S=!0},resume(){S=!1,z=!0},dispose(){window.__debug.vfx===W&&delete window.__debug.vfx,p.forEach(d=>d.dispose()),h.dispose(),u.dispose(),qe(s),c.toneMappingExposure=f,c.toneMapping=m,e.ui.replaceChildren()}}}export{Ze as mount};
