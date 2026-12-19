import{V as Bt,c as dt,G as Gt,P as qe,u as Yt,v as vt,w as ht,d as Ct,Q as mt,o as Dt,O as Ze,s as He,B as Te,h as Ke,N as Ut,U as We,F as Ae,ab as Xt,C as Ce,ak as ut,aA as xt,az as Ht,b as Tt,aj as Kt,x as Zt,R as Qt,y as wt,l as $t,i as ft,ah as Jt,k as eo,ag as to,aB as oo,a as so,aC as ao,a8 as _t,M as Ne,T as no,j as io,aD as ro,af as co}from"./three-C4c8NXVH.js";import{m as lo}from"./BufferGeometryUtils-DuJ1Prg-.js";import{R as fo}from"./RoundedBoxGeometry-CHmfX9S6.js";import{f as po}from"./look-DM1hArz7.js";import{t as vo}from"./index-CLAQGWer.js";const s=(v=0,l=0,a=0)=>new Bt(v,l,a),Q=Math.PI*2,{sin:i,cos:S}=Math,tt=v=>Math.min(1,Math.max(v,0));function W(v,l,a){return a=tt((a-v)/(l-v)),a*a*(3-2*a)}function we(v){return()=>(v=Math.imul(1664525,v)+1013904223>>>0)/4294967296}function ke(v,l=0,a=0,r=0){const e=new Gt;return v.add(e),e.position.set(l,a,r),e}function ee(v,l,a){const r=new dt(l,a);return v.add(r),r}function ve(v,l,a,r,e=r,t=r,n=16){return new ht(1,n,Math.max(5,n*.65|0)).scale(r,e,t).translate(v,l,a)}function re(v,l,a,r=a,e=12){const t=l.clone().sub(v);return new Ct(r,a,t.length(),e).applyQuaternion(new mt().setFromUnitVectors(s(0,1),t.normalize())).translate(...v.clone().lerp(l,.5).toArray())}function ie(v,l,a=12,r=6){return new Yt(new vt(v),a,l,r)}function J(v,l,a){const r=new qe(1,1,v,l),e=r.attributes.position;for(let t=0,n=0;t<=l;t++)for(let w=0;w<=v;w++,n++){const M=a(w/v,t/l);e.setXYZ(n,M.x,M.y,M.z)}return r.computeVertexNormals(),r}function ce(v){return lo(v.map(l=>l.index?l.toNonIndexed():l))}function ye(v,l,a,r){const e=new Dt(l,a,r.length),t=new Ze;for(let n=0;n<r.length;n++){const[w,M,C]=r[n];t.position.copy(w),typeof M=="number"?t.scale.setScalar(M):t.scale.copy(M),t.rotation.set(...C||[0,0,0]),t.updateMatrix(),e.setMatrixAt(n,t.matrix)}return v.add(e),e}function et(v,l,a,r,e,t=!0){const n=we(741),w=new Te;w.setAttribute("position",new He(Float32Array.from({length:a*3},n),3));const M=l("varying vec4 col;void main(){vec3 p=position;"+r+"}",`
 varying vec4 col;
 void main(){
 vec2 xy=gl_PointCoord-.5;
 float r=length(xy);
 `+e+"}",{transparent:!0,depthWrite:!1,blending:t?Ke:Ut}),C=new We(w,M);return C.frustumCulled=!1,C.renderOrder=7,v.add(C),C}const ho="gl_FragColor=col*vec4(1.,1.,1.,max(0.,exp(-r*r*16.)-.019));";function mo(v,{shader:l},a){const r=et(v,l,{low:820,mid:2100,high:3300}[a],`
 float k=fract(p.x*759.);
 float size=fract(p.y*547.7);
 vec3 loc=vec3((p.x-.5)*27.+.38*sin(t*.38+p.y*51.),mod(p.y*16.-t*(.08+k*.13)+drift,16.)-8.,p.z*21.-9.);
 // A denser, drifting volume in front of the vehicle stays in the water as the lamp pans.
 if(k>.59){
   loc=vec3(3.-p.x*14.,(fract(p.y-t*.018+drift*.069)-.5)*7.4,(p.z-.55)*10.-1.76);
   loc+=vec3(.17*cos(t*.36+p.y*33.),.25*sin(p.x*87.+.56*t),.21*cos(p.y*21.+t*.29));
 }
 // Keep fine plankton within the near cone even on the final pullback.
 if(k<.44){
   vec3 f=vec3(23.*(p.x-.5)+sin(t*.24+p.y*26.)*.54,
      mod(p.y*14.+drift*.94-t*(.09+.28*k),14.)-7.,
      mod(p.z*18.+drift*.64+t*.17,18.)-18.);
   loc=cameraPosition+f;
 }
 vec4 view=viewMatrix*vec4(loc,1.);
 float d=max(.1,-view.z);
 float b=beam(loc);
 float shade=wet*smoothstep(.5,2.8,d)*(1.-smoothstep(16.,28.,d));
 float blur=1.-smoothstep(1.3,8.,d);
 float light=(.103+.22*sun().b+b*1.47+ending*.144)*(.18+.81*size*size)*(.81+.19*sin(k*67.+t));
 col=vec4(.75,.89,.97,light*shade*(1.-.53*blur));
 gl_Position=projectionMatrix*view;
 gl_PointSize=scalePx*clamp((11.+size*size*52.)/d+blur*11.,1.,25.);
 `,`float s=dot(xy,xy*vec2(1.05,1.31));
 gl_FragColor=vec4(col.rgb,col.a*max(0.,exp(-s*21.)-.008));`),e=et(v,l,360,`
 float age=mod(t+33.12,32.)-p.z*1.8;
 vec3 q=vec3((p.x-.5)*1.92+.45,1.75+p.y*1.64,(p.z-.5)*1.5)*age;
 q.y-=.59*age*age;
 col=vec4(.54,.74,.9,smoothstep(0.,.42,age)*(1.-smoothstep(.66,2.75,age))*.012);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(3.+p.x*11.+max(0.,age)*16.)*scalePx;
 `,ho);return{smoke:et(v,l,155,`
 float age=fract(t*.18+p.y);
 vec3 q=vec3((p.x-.5)*(.19+age*2.1)+age*age*1.86,age*5.,(p.z-.5)*age*1.7);
 q.x+=.13*sin(q.y*3.-t*1.2)*age;
 col=vec4(.006,.012,.022,(1.-age)*.82);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(.25+age*1.75)*viewport.y/gl_Position.w;
 `,`float f=fb(xy*6.+vec2(t*.44,t*.51));
 gl_FragColor=vec4(col.rgb+vec3(.21,.32,.39)*smoothstep(.36,.7,f)*smoothstep(.05,.41,r),col.a*smoothstep(.5,.12,r+.27*(f-.5)));`,!1),update(n,w){r.visible=w>.35,e.visible=w<.35,e.visible&&e.position.copy(n.localToWorld(s(-3.68,1.28,0)))}}}function uo(v,{shader:l},a){const r=et(v,l,a,`
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 col=vec4(tint.rgb,abs(tint.a));
 gl_PointSize=scalePx*size*13./max(2.,gl_Position.w);
 `,"gl_FragColor=col*vec4(1.,1.,1.,max(0.,.64*exp(-r*10.)+.94*exp(-r*r*1300.)-.005));");r.material.vertexShader=`attribute vec4 tint;attribute float size;
`+r.material.vertexShader;const e=r.geometry,t=e.attributes;e.setAttribute("tint",new He(new Float32Array(a*4),4)),e.setAttribute("size",new He(new Float32Array(a),1));let n=0;return{o:r,add(w,M,C,_){t.position.setXYZ(n,w.x,w.y,w.z),t.tint.setXYZW(n,M[0],M[1],M[2],C),t.size.setX(n++,_)},commit(){e.setDrawRange(0,n),n=0;for(const w of Object.values(t))w.needsUpdate=!0}}}function xo(v,l,a){const r=W(.4,22,v.y),e=v.x+r*(.81*i(l*.69-v.y*.32+v.z*.13)+.49*S(l*.43+v.x*.24)),t=v.z+r*.78*i(l*.46-v.y*.27+e*.19),n=v.y+r*.35*S(l*.52+e*.39+t*.28);a.set(e+r*.25*i(l*1.16+n*1.08+t*.72),n,t+r*.21*S(l*.97+n*.94+e*.81))}const Xe=`
  vec3 wave(vec3 q){
    float h=smoothstep(.4,22.,q.y);
    float lateral=.81*sin(t*.69-q.y*.32+q.z*.13)+.49*cos(t*.43+q.x*.24);
    q.x+=h*lateral; q.z+=h*.78*sin(t*.46-q.y*.27+q.x*.19);
    q.y+=h*.35*cos(t*.52+q.x*.39+q.z*.28);
    q.xz+=h*vec2(.25*sin(t*1.16+q.y*1.08+q.z*.72),.21*cos(t*.97+q.y*.94+q.x*.81));
    return q;
  }`,Mt=Xe+`
attribute vec2 channel;
varying vec3 N,world;
varying vec2 path;
void main(){
  path=channel;
  vec3 q=wave(position);
  world=(modelMatrix*vec4(q,1.)).xyz;
  N=mat3(modelMatrix)*normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,zt=`
varying vec3 N,world;
varying vec2 path;
void main(){
  vec3 eye=normalize(cameraPosition-world);
  vec3 normal=normalize(N);
  float edge=1.-sat(abs(dot(normal,eye)));
  float key=.5+.5*dot(normal,normalize(vec3(-.42,.45,.8)));
  float skin=fb(vec2(world.x*1.3+world.z*.86,world.y*.87)+.13*t);
  float vein=pow(.5+.5*cos(5.*skin+world.x*8.+world.z*6.4-world.y*1.81-.55*t),6.);
  float light=smoothstep(path.x-.025,path.x+.078,ending);
  float wave=smoothstep(0.,.12,ending)*exp(-21.*abs(ending-path.x-.014));
  float arc=.5+.5*sin(path.x*21.-t*1.62+skin*2.);
  float hot=clamp(.24*skin+.26*edge+.24*key+.19*arc+.21*vein,0.,1.);
  vec3 enamel=mix(vec3(.009,.036,.069),vec3(.09,.31,.43),hot*hot);
  enamel+=vec3(.22,.39,.63)*(.63*sonar(world)+beam(world));
  vec3 live=mix(vec3(.018,.019,.096),vec3(.006,.35,.82),hot*hot);
  live=mix(live,vec3(.067,.94,1.),.26*vein+.32*edge*edge);
  live+=vec3(.12,.19,.38)*(.18+.82*edge)*(.42+.58*arc);
  live+=vec3(.16,.04,.46)*path.y*(.46+.45*arc);
  live+=vec3(.13,.26,.39)*edge*edge;
  float depthLight=mix(.52,1.,smoothstep(-17.,1.,world.z));
  gl_FragColor=vec4(depthLight*(mix(enamel,live,light)+vec3(.07,.62,.9)*wave),1.);
}`;function go(v){const l=[],a=[],r=[];function e(t,n,w,M,C,_=0,R=5){const z=new vt(t);z.arcLengthDivisions=Math.min(200,t.length*9);const b=Math.ceil(t.length*(v&&_>.8?1.26:2)),P=z.computeFrenetFrames(b,!1),y=l.length/3;for(let I=0;I<=b;I++){const O=I/b,x=z.getPointAt(O),g=n+(w-n)*O;for(let m=0;m<R;m++){const u=Q*m/R,c=x.clone().addScaledVector(P.normals[I],g*S(u)).addScaledVector(P.binormals[I],g*i(u));if(l.push(c.x,c.y,c.z),a.push(M+(C-M)*O,_*O),I<b){const T=y+I*R+m,p=y+I*R+(m+1)%R;r.push(T,p,T+R,p,p+R,T+R)}}}}return{limb:e,build(){const t=new Te;return t.setAttribute("position",new Ae(l,3)),t.setAttribute("channel",new Ae(a,2)),t.setIndex(r),t.computeVertexNormals(),t}}}function yo(v,l,a,r){const e=we(728),t=ke(v,0,-3.65,-3.6),n=go(r),w=[],{limb:M}=n,C=E=>s((1.84*i(E*.246)-.068*E)*W(0,11,E),E,1.17*i(.31*E)),_=(E,B)=>Array.from({length:E},(K,Z)=>B(Z/(E-1))),R=[],z=[],b=[],P=[],y=[],I=[],O=we(2947),x=(E,B,K,Z=0)=>{R.push(E.x,E.y,E.z),z.push(B,K,Z)},g=(E,B,K,Z=0)=>y.push({p:E,size:B,at:K,hue:Z});for(let E=0;E<27;E++){const B=E*2.399,K=7+e()*9.44,Z=_(17,H=>{const de=1.51+(K-1.51)*H,le=B+.26*i(H*5.5+E)+.31*H,fe=5.72*(1-H)**5+1.06*i(H*4.8+E)**2*i(Math.PI*H)-.66*H;return s(de*S(le),fe,.46*de*i(le))});M(Z,.84,.031,.094,.056,0,12);for(let H=0;H<5;H++){const de=Z[6+Math.floor(O()*8)].clone();de.y+=.36;const le=.56+O()*2.1;for(let fe=0;fe<4;fe++)I.push([de,-.067,le*(.51+.59*O()),O()*Q])}for(let H=0;H<Z.length-1;H++){const de=Z[H];for(let le=0;le<4;le++){const fe=de.clone().lerp(Z[H+1],le/4);fe.y+=.9*(1-H/16),x(fe,.03+e()*.06,.041+e()*.065)}}}for(let E=0;E<16;E++){const B=E*Q/16,K=_(34,Z=>{const H=(1.71+.47*(1-Z)**8+.57*S(Z*11+B*2))*(1-Z)**.51;return C(.15+Z*(30.8+.54*S(B*3))).add(s(H*S(B+Z*4.1),0,H*i(B+Z*4.1)))});M(K,.59,.061,.04,.79,0,10);for(let Z=0;Z<3;Z++){const H=K.map((de,le)=>{const fe=.634-.57*le/33,pe=B+le*.124+(Z-1)*.58+.18*i(le*.4+E);return de.clone().add(s(S(pe)*fe,0,i(pe)*fe))});for(let de=0;de<H.length-1;de++)b.push(...H[de].toArray(),...H[de+1].toArray()),P.push(.04+de*.022,0,2.15,.04+(de+1)*.022,0,2.15)}for(let Z=0;Z<K.length-1;Z++){const H=K[Z].clone();H.x+=.57*S(B+Z*.124)*(1-Z/34),H.z+=.57*i(B+Z*.124)*(1-Z/34),x(H,.067+Z*.024,.091)}}const m=[[4.8,-20,12,-7,3.2,1.33],[6.2,19,12,3,3.6,-.62],[7.3,-32,21,-1,3.6,-.34],[9,34,23,-5,3.8,.45],[10.8,25,19,5,2.9,-1.25],[11.6,-26,18,6,3.3,.6],[13,-16,25,-13,3.4,-.45],[13.9,14,26,-14,2.7,.88],[14.4,-25,29,1.5,3.25,-1],[15.6,28,30,-2,2.3,.41],[16,-15,24,7,3.2,.16],[18.1,16,25,5.4,3.45,.82],[20,-13,33,-7,3.12,.6],[21.2,18,34,-5,1.85,-.93],[23,-11,31,4.7,3.12,.28],[25,10,32,3,2.1,-.59],[26,3.4,36.6,-1,1.23,.44],[6.9,31,16.4,-15,2.3,.48],[9.9,-36,19.4,-14,2.9,.12],[8,-22,15.7,-16,3.3,-.4],[12,22,21,-19,3.75,1.26],[15.4,-31,26.1,-11,2.14,.38],[17.7,36,25,-11,1.46,.11],[21.6,-18,34.1,-9,2.05,.84],[23.7,13,31,-8,2.48,-.57]];function u(E,B,K,Z,H,de){const le=r?12:18;for(let fe=0;fe<=le;fe++){const pe=fe/le,Me=H+pe*5.16,xe=E.clone();xe.y-=pe*K,xe.x+=de*pe+(.68+.29*i(H))*pe*i(Me)+.33*i(H)*i(3.14*pe),xe.z+=pe*(1.04*S(Me)+.63*i(2.2*pe+H)),fe&&fe<le&&fe%3===0&&e()<.37&&x(xe,B+.114*pe,.031+.064*e(),pe),fe===le&&e()<.74&&x(xe,B+.114,.063+.057*e(),1),fe>0&&(b.push(...xe.toArray()),P.push(B,pe,Z)),fe<le&&(b.push(...xe.toArray()),P.push(B,pe,Z))}}const c=[],T=[],p=[];for(const[E,[B,K,Z,H,de,le]]of m.entries()){const fe=C(B),pe=oe=>{const he=.32*oe+.68*W(-.13,1.12,oe);return s(fe.x+(K-fe.x)*he+1.1*i(oe*5+E)*oe,B+(Z-B)*oe+de*i(3.14*oe)+1.21*oe*i(oe*8+E),fe.z+H*oe+le*2.57*i(oe*3.14))},Me=.035+B*.023,xe=.13+Math.abs(K)*.003,je=_(20,pe);M(je,.82-.014*B,.09,Me,Me+xe,.28,9);const Ee=Math.sign(K),_e=(oe,he)=>{const U=pe(oe),se=i(oe*3.14159)**.61,ae=he*se*(3.05+Math.abs(K)*.107);return U.x+=ae*Ee*(.88+.19*S(oe*6.3+E)),U.y+=ae*(.5-.68*oe+.23*le+.27*i(5*oe+E))+.24*he*se*i(oe*37),U.z+=ae*(le+.51*S(4.4*oe))+.14*he*se*S(48*oe),U},Ve=r?34:60,Le=r?5:9,Ie=c.length/3;for(let oe=0;oe<=Ve;oe++)for(let he=0;he<=Le;he++){const U=oe/Ve,se=he/Le,ae=_e(U,se);if(c.push(...ae.toArray()),T.push(U,se,Me+xe*U+.04*se,E),oe*he){const ze=Ie+oe*(Le+1)+he,me=ze-Le-1;p.push(me-1,me,ze,me-1,ze,ze-1)}}const Be=r?15:23;for(let oe=0;oe<Be;oe++){const he=.13+.87*oe/(Be-1),U=_e(he,1),se=Me+xe*he+.04;oe%2===0&&M(_(7,ue=>_e(he,ue)),.091,.021,se-.04,se,.88,4),oe%3===0&&(w.push({p:U,start:se}),g(U,4+3.7*e(),se,.04+.83*e()));const ae=(3.1+Math.abs(K)*.41)*(.19+.89*he)*(.62+.56*S(he*9.8+E)**2),ze=Math.min(U.y-1.81,ae);oe%2===0&&I.push([U,se,ze*(.55+.25*e()),E*1.54+.36*oe]);const me=r?3:5;for(let ue=0;ue<me;ue++){const Ge=_e(he,(ue+.28+.46*e())/me);u(Ge,se,Math.max(.16,ze*(.55+.55*e())),.46+.63*e(),E+.173*oe+.15*ue,.24*Ee+.29*i(E))}for(let ue=0;ue<9;ue++)x(_e(he,ue*.12),se-.03+ue*.004,.055+.104*e()**3)}}const N=new Te;N.setAttribute("position",new Ae(c,3)),N.setAttribute("silk",new Ae(T,4)),N.setIndex(p);const q=l.shader(Xe+`
    attribute vec4 silk;
    varying vec4 f; varying vec3 wp;
    void main(){
      f=silk; wp=(modelMatrix*vec4(wave(position),1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,`
    varying vec4 f; varying vec3 wp;
    void main(){
      float u=f.x,v=f.y;
      float gate=smoothstep(f.z-.034,f.z+.051,ending);
      float fringe=pow(v,12.);
      float rib=pow(.5+.5*cos((22.*u+v*.18*sin(11.*u+f.w))*6.283),12.);
      float vein=pow(.5+.5*sin(120.*u+7.*v+f.w+sin(32.*u+t*.7)),9.);
      float pulse=pow(.5+.5*sin(15.*u+f.w-2.22*t-3.*v),4.);
      vec3 color=mix(vec3(.26,.096,.87),vec3(.011,.89,1.),.5+.5*cos(4.*u+f.w));
      color=mix(color,vec3(.93,.17,.86),.89*pow(v,2.)*(.5+.5*sin(f.w*3.7+u*6.8)));
      color+=vec3(.22,.35,.41)*(vein*.73+rib*.45+pulse*.29+fringe*.8);
      float skin=.17+.23*rib+.19*vein+.23*pulse+.48*fringe;
      gl_FragColor=vec4(color,skin*(.14+.57*gate+.21*pulse*gate)*(.28+.72*smoothstep(-17.,4.,wp.z)));
    }`,{depthWrite:!1,transparent:!0,blending:Ke});q.forceSinglePass=!0,ee(t,N,q);for(let E=0;E<15;E++)g(C(2+E*2.13),7.82,E*.057,.16);ee(t,n.build(),l.shader(Mt,zt)),bo(t,l,I,r);const o=new Te;o.setAttribute("position",new Ae(b,3)),o.setAttribute("flow",new Ae(P,3));const h={depthWrite:!1,transparent:!0,blending:Ke},f=Xe+`
    vec3 current(vec3 p,float f){
      p=wave(p);
      p.x+=f*(1.6*sin(t*.68+p.y*.35+p.z*.15)+.74*cos(t*.43+p.x*.13));
      p.z+=1.26*f*cos(t*.53+p.y*.42+p.x*.18);
      return p;
    }`;t.add(new Xt(o,l.shader(f+`
    attribute vec3 flow;
    varying vec3 tide;
    void main(){
      tide=flow;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(current(position,flow.y),1.);
    }`,`
    varying vec3 tide;
    void main(){
      float a=tide.x+.114*tide.y;
      float g=smoothstep(a-.045,a+.026,ending);
      float v=pow(.5+.5*cos(t*2.85-a*58.+tide.z*9.),4.);
      vec3 c=mix(vec3(.116,.29,1.),vec3(.14,.95,1.),v);
      c=mix(c,vec3(.82,.13,.98),.61*pow(.5+.5*sin(tide.x*28.+3.1*tide.y),3.));
      gl_FragColor=vec4(c,tide.z*(.14+.51*v)*(.106+g)*(.54+.46*sin(2.72*tide.y+.3)));
    }`,h)));const d=new Te;d.setAttribute("position",new Ae(R,3)),d.setAttribute("bud",new Ae(z,3)),t.add(new We(d,l.shader(f+`
    attribute vec3 bud;varying vec4 col;
    void main(){
      vec3 p=current(position,bud.z);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      float flash=smoothstep(bud.x-.025,bud.x+.071,ending);
      float wave=.5+.5*cos(2.7*t+p.y*1.1+p.x*2.);
      float bands=.5+.5*sin(p.x*.93+p.y*.72+.38*t);
      vec3 c=mix(vec3(.34,.13,.84),mix(vec3(.08,.48,1.),vec3(.09,1.,.83),bands),wave);
      c*=${r?".84":".55"};
      col=vec4(c+vec3(.22,.15,.1)*step(.119,bud.y),(.094+.58*flash)*(.48+.55*wave));
      gl_PointSize=clamp(bud.y*viewport.y*3.7/max(2.,gl_Position.w),1.36*scalePx,23.*scalePx);
    }`,`
    varying vec4 col;
    void main(){
      vec2 uv=gl_PointCoord-.5;
      gl_FragColor=vec4(col.rgb,col.a*(exp(-33.*dot(uv,uv))+.24*exp(-9.*dot(uv,uv))));
    }`,h)));const A=l.shader(Xe+`
    varying vec2 st; varying vec4 shade;
    void main(){
      st=uv-.5;
      vec4 q=modelViewMatrix*vec4(wave(instanceMatrix[3].xyz),1.);
      vec3 prop=instanceColor;
      q.xy+=st*prop.x*2.;
      gl_Position=projectionMatrix*q;
      float lit=smoothstep(prop.y-.11,prop.y+.064,ending);
      vec3 c=mix(vec3(.016,.36,.97),vec3(.61,.071,.94),prop.z);
      shade=vec4(c,(.017+.084*lit)*(.81+.14*cos(t*1.32+prop.x*1.6)));
    }`,`
    varying vec2 st; varying vec4 shade;
    void main(){
      float falloff=max(0.,exp(-18.*dot(st,st))-.011);
      gl_FragColor=vec4(shade.rgb,shade.a*falloff);
    }`,h),k=ye(t,new qe(1,1),A,y.map(E=>[E.p,1]));y.forEach(({size:E,at:B,hue:K},Z)=>k.setColorAt(Z,new Ce(E,B,K))),k.frustumCulled=!1;const L=ee(t,new qe(58,42).rotateX(-Math.PI/2),l.shader(`
    varying vec3 p;
    void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,`
    varying vec3 p;
    void main(){
      float dist=length(p.xz);
      float wash=exp(-.007*dist*dist);
      float flux=fb(p.xz*.87+t*.103)*.8+caustic(p)*.7;
      float pulse=(1.-smoothstep(.54,.96,ending))*exp(-abs(dist-26.*ending)*1.1);
      gl_FragColor=vec4(.026,.46,.99,wash*(.11+.68*ending)*flux+.12*pulse);
    }`,h));L.position.y=.113;const Y=ce(_(9,E=>{const B=E*Q*8/9;return new ht(1,15,16).scale(1.14,2.72,1.05).rotateZ(.19*S(B)).translate(1.06*S(B),2.22,1.21*i(B))})),X=[];for(let E=0;E<Y.attributes.position.count;E++)X.push(.022+.016*Y.attributes.position.getY(E),.14);Y.setAttribute("channel",new Ae(X,2)),ee(t,Y,l.shader(Mt,zt));const j=s(0,3.22,2.61),F=l.shader(`
    varying vec3 nrm; varying vec3 p;
    void main(){
      nrm=normal;p=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,`
    varying vec3 nrm;varying vec3 p;
    void main(){
      float tissue=.5+.5*sin(p.y*21.+fb(p.xy*6.+t*.13)*13.+t*2.);
      gl_FragColor=vec4(mix(vec3(.03,.48,1.),vec3(.54,1.,1.),tissue),1.);
    }`),V=ee(t,new ut(.47,3),F);V.position.copy(j);const G=w.sort((E,B)=>E.start-B.start).map(({p:E})=>E.clone().add(t.position)),$=wo(v,l,r,e,a),D=[.06,.4,1],te=[.13,.84,1],ne=j.clone().add(t.position);return{targets:G,update(E,B){const K=l.u.ending.value=Math.min(1.069,Math.max(0,E)/6);l.u.vent.value.set(0,-.45,-1),$(E,B);const Z=.74+.23*i(B*2.32);if(V.scale.setScalar(.85+.24*Z+.21*K),!(E<0)){a.add(ne,te,1.17*Z,234),a.add(ne,D,.71*Z,488);for(let H=0;H<G.length;H++){if(xo(w[H].p,B,G[H]),G[H].add(t.position),H%2)continue;const de=W(w[H].start-.087,w[H].start+.066,K),le=.72+.28*i(B*1.62+H*1.76);a.add(G[H],H%4?D:te,(.053+de*(r?.49:.38))*le,75+113*de)}}}}}function bo(v,l,a,r){const e=new qe(1,1,1,r?13:19),t=l.shader(Xe+`
    varying vec2 st;
    varying vec2 radiant;
    void main(){
      st=uv;
      float v=1.-uv.y;
      vec3 root=instanceMatrix[3].xyz;
      float at=instanceColor.x, len=instanceColor.y, phase=instanceColor.z;
      float tilt=.66*sin(phase-1.94*v+t*.6)+.51*v;
      float eddy=t*.88-3.8*v+phase;
      float span=sin(3.14159*v)*(.23+.106*cos(v*4.2+phase));
      float side=(uv.x-.5)*span*sqrt(len);
      vec3 p=root+vec3(v*(tilt+.6*sin(eddy)),v*len*(at<0.?1.:-1.),v*.64*cos(eddy));
      float twist=phase+v*4.87+.43*sin(1.4*t-5.*v);
      p.xz+=side*vec2(cos(twist),sin(twist));
      p.y+=.12*side*cos(12.*v+phase);
      radiant=vec2(smoothstep(abs(at)-.036,abs(at)+.097,ending-.069*v),phase);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(wave(p),1.);
    }`,`
    varying vec2 st;
    varying vec2 radiant;
    void main(){
      float vein=pow(.5+.5*cos(st.x*12.57),9.);
      float pulse=pow(.5+.5*cos(st.y*17.+t*3.+radiant.y),4.);
      vec3 dye=mix(vec3(.21,.093,.77),vec3(.083,.77,.99),pulse*.68+vein*.32);
      float a=(.077+vein*.23+pulse*.24)*(.44+.56*radiant.x)*mix(1.21,.57,st.y);
      gl_FragColor=vec4(dye,a*smoothstep(.0,.12,st.y));
    }`,{depthWrite:!1,transparent:!0,blending:Ke});t.forceSinglePass=!0;const n=ye(v,e,t,a.map(([w])=>[w,1]));a.forEach(([,w,M,C],_)=>n.setColorAt(_,new Ce(w,M,C))),n.frustumCulled=!1}function wo(v,l,a,r,e){const t=a?48:81,n=[];n.push(J(a?20:32,a?7:10,(z,b)=>{const P=z*Q,y=i(b*1.63)*(.72+.027*b*S(P*16));return s(y*S(P),.58*S(b*1.63)+.034*b**3*S(P*16),y*i(P))}));for(let z=0;z<4;z++)n.push(J(a?2:4,a?7:12,(b,P)=>{const y=z*Q*.25+P*1.77+1.28*(b-.5),I=.126+.104*i(P*4.38)+.048*b*S(P*24);return s(I*S(y)+P*.19,.37-.93*P+.061*b*S(P*18),I*i(y))}));for(let z=0;z<(a?9:14);z++){const b=z*Q/(a?9:14),P=.79+r()**2*2.29;n.push(ie(Array.from({length:7},(y,I)=>{const O=I/6,x=.59-.19*O+.094*i(b+4*O);return s(x*S(b)+O*.17,-P*O,x*i(b)+.11*O*S(b))}),z%3?.012:.025,a?6:8,3))}const w=l.shader(`
    varying vec3 q,wp,nm;varying float beat;
    void main(){
      vec3 center=instanceMatrix[3].xyz;
      q=position;
      float pulseT=t*2.62+center.z*2.+center.x*.52;
      beat=.5+.5*sin(pulseT+q.y*2.);
      vec3 p=q;
      p.xz*=.88+.16*beat;
      p.y+=.135*beat;
      p.x+=max(0.,-q.y)*(.22*sin(t*1.4+q.y*2.+center.y)+.13);
      wp=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
      nm=normalize(mat3(modelMatrix*instanceMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,`
    varying vec3 q,wp,nm;varying float beat;
    void main(){
      float fres=pow(1.-sat(abs(dot(normalize(nm),normalize(cameraPosition-wp)))),2.);
      float edge=exp(-abs(q.y)*39.);
      float ribs=pow(.5+.5*cos(atan(q.x,q.z)*16.),9.);
      float tentacle=1.-smoothstep(-.12,-.04,q.y);
      vec3 c=mix(vec3(.166,.28,.74),vec3(.49,.92,1.),fres+.22*beat);
      float alpha=(.082+.061*beat+.59*fres+.18*ribs+.48*edge+.18*tentacle);
      c+=vec3(.69,.161,.41)*(1.-smoothstep(.14,.34,length(q.xz)))*(.51+.49*beat);
      float appear=smoothstep(10400.,10780.,depthM);
      gl_FragColor=vec4(c*(.72+.42*ending),min(.89,alpha)*.91*appear*(.38+.62*smoothstep(-13.,9.,wp.z)));
    }`,{transparent:!0,depthWrite:!1,blending:Ke,side:xt}),M=Array.from({length:t},(z,b)=>({side:i(b*1.06)>.16?1:-1,x:r(),y:r(),z:r(),phase:r()*6.28,delay:r()*4.3,size:.41+r()**2*1.17})),C=ye(v,ce(n),w,M.map(()=>[s(),1]));C.frustumCulled=!1;const _=new Ze,R=[.12,.46,.92];return(z,b)=>{C.visible=l.u.depthM.value>10400,C.visible&&(M.forEach(({side:P,x:y,y:I,z:O,phase:x,delay:g,size:m},u)=>{const c=W(g,g+7.68,z),T=b*(.38+m*.11)+x,p=.72*S(T)+.18*i(2.54*b+x),N=38.4+16*y-21.4*c,q=u%6,o=x*.32+b*.062+.6*u,h=q===1||q===3,f=h?18.5+O*9.8:-15.7+O*26.4,A=N*(h?.48:.93)+(h?1.11:4.64)*i(o);if(_.position.set(P*A,(h?6:1.2)+I*(h?11.4:25.6)+p+5.41*(c-1)-.24*A*S(o),f+2.21*i(o)),u<6){const k=x+b*.36;_.position.set(P*(2.98+1.49*u+.88*i(k)+c*5.21),.14+u*.67+p+5.2*c,-.34+1.45*S(k))}_.rotation.set(.32*i(T),x+b*.13,P*(.26+.41*S(T)+.48*(1-c))),_.scale.setScalar(u<6?m*(.54+.52*c):m*(h?.74:1.12)),_.updateMatrix(),C.setMatrixAt(u,_.matrix),z>=0&&e.add(_.position,R,.19+.08*S(T*3.85),129*_.scale.x)}),C.instanceMatrix.needsUpdate=!0)}}function st(v,l,a,r,e,t){const{u:n}=v,w=s(),M=s(),C=s(),_=s();let R=-10,z=0,b=10,P=0,y=0,I=l*Q;const O={offset:s(),turn:0,energy:0,stroke:I,brake:0};return(x,g,m=!1)=>{const u=g-R,c=Math.min(.085,Math.max(0,u));R=g;const T=n.pilot.value,p=n.axis.value;w.copy(n.source.value).addScaledVector(p,T*4.82),(u>.45||u<0)&&(b=10,P=y=0,O.offset.set(0,0,0),C.copy(w),z=n.drift.value,I=l*Q+g);const N=Math.min(1,(Math.abs(n.drift.value-z)+C.distanceTo(w)*.77)/Math.max(.01,c*2.3));z=n.drift.value,C.copy(w),M.subVectors(x,n.source.value);const q=Math.max(.01,M.length()),o=W(.9,.987,M.dot(p)/q)*n.lamp.value*(1+T)*Math.exp(-.055*q);M.subVectors(x,w);const h=1-W(.55,a,M.length()),f=Math.min(1,o*t+h*(.52+.96*N));P+=(f-P)*(1-Math.exp(-c*(f>P?12:2.4))),b+=c,(m||b>3.5+l*2.5&&P>.19+l*.24)&&(b=0,_.set(M.x+.8*i(l*Q),M.y*.52+.86*S(l*Q),-1.36-Math.abs(M.z)*.57).normalize());const d=b-e,A=W(0,.16,d)*(1-W(.18,.92,d));O.brake=(1-W(0,.16,d))*.8;const k=W(0,.55,d)*(1-W(.64,3.52+l,d));return y+=(P-y)*(1-Math.exp(-c*1.72)),O.offset.copy(_).multiplyScalar(r*k),O.offset.z-=y*r*.56,O.energy=A,O.turn=k*_.z,I+=c*(1+A*1.7-O.brake*.86),O.stroke=I,O}}function Mo(v,l){const a=[];function r(z,b=0){z.setAttribute("zone",new He(new Float32Array(z.attributes.position.count).fill(b),1)),a.push(z)}const e=v==="ray",t=v==="amphipod",n=v==="eel",w=v==="snail",M=n||w,C={tang:.255,banner:.312,lantern:.112,hatchet:.19,silver:.093,ray:.088,snail:.16,eel:.076,amphipod:.11}[v],_=t?.089:e?.22:C*.58;if(t){for(let z=0;z<9;z++){const b=z*.291-.74,P=.36*i(b),y=.37*S(b)-.26;if(r(ve(P,y,0,.107-z*.003,.123-z*.009,.089-z*.005,7)),z<6)for(const I of[-1,1]){const O=s(P-.055,y-.1,.133*I);r(re(s(P,y,0),O,.011,.009,3),1),r(re(O,s(P+.044,y-.19,.09*I),.009,.002,3),1)}}for(const z of[-1,1])r(ie([s(-.22,.038,0),s(-.38,.109,z*.07),s(-.57,.02,z*.14)],.006,6,3),1)}else{r(J(M?19:l?11:14,l?8:10,(z,b)=>{const P=b*Q,y=Math.max(1e-4,i(z*Math.PI))**(M?.39:.57)*(1.34-.79*z),I=(M?1.86:1)*z-.51,O=w?Math.exp(-4.13*z):1,x=v==="hatchet"&&S(P)<0?1.47:1;return s(I,S(P)*C*y*x*O,i(P)*_*y*O)}));for(const z of[-1,1])e?(r(J(13,14,(b,P)=>{const y=i(Math.PI*b)**.69;return s(-.49+b*.94+.32*P,.11*P*P+.03*y,z*(.053+y*1.31*P))}),1),r(ie([s(-.21,.018,.13*z),s(-.39,.017,.16*z),s(-.59,-.018,.23*z)],.041,6,4))):M||(r(J(2,2,(b,P)=>s(.366+.271*P-.078*P*(1-b),z*(.015+b*(.057+P*.151)),0)),1),r(J(6,2,(b,P)=>{const y=v==="banner"&&z===1?.38:.102;return s(-.29+.58*b+P*.21,z*(C*.62+i(Math.PI*b)**.62*P*y),0)}),1)),e||r(J(5,2,(b,P)=>s(-.18+.22*b+P*.137,-.023-P*.12*i(b*Math.PI),z*_*(.64+P*1.22*i(b*Math.PI)))),1);e&&r(ie([s(.24,0,0),s(.75,0,0),s(1.68,.1,.072)],.014,9,4),1),M&&r(J(14,3,(z,b)=>s(-.2+z*1.56,(1-z*.75)*C*(.7+.81*b*i(z*Math.PI)),0)),1)}const R=v==="hatchet"?.044:t?.014:.024;for(const z of[-1,1]){const b=t?-.26:M?-.405:-.326,P=z*_*(t?.76:e?.56:.87);if(r(ve(b,C*.25,P,R,R,R*.68,l?5:7),2),v==="lantern"||v==="hatchet")for(let y=0;y<7;y++){const I=y/7;r(new Ht(.017).translate(-.267+I*.626,-C*(v==="hatchet"?1.08:.6)*(1-.45*I),z*_*(.81-.39*I)),3)}}return ce(a)}const zo=`
  attribute float zone;
  varying vec3 wp,N,shape;
  varying float part;
  void main(){
    vec3 p=position;
    float off=instanceColor.z;
    float cycle=instanceColor.x;
    float strength=instanceColor.y;
    float k=smoothstep(-.33,.73,p.x);
    float f=cycle*6.-p.x*4.+off;
    #ifdef RAY
      p.y+=.47*pow(abs(p.z),1.63)*sin(cycle*1.33-.91*abs(p.z)-p.x*1.8+off*.39);
      p.z+=.076*sin(cycle*1.42-p.x*2.)*k;
    #elif defined(LONG_BODY)
      p.z+=(.152+.065*strength)*sin(cycle*3.9-p.x*5.55+off)*(.13+k);
      p.y+=.079*k*sin(cycle*2.4-p.x*3.);
    #elif defined(CRUSTACEAN)
      float tuck=smoothstep(-.04,.28,p.x);
      p.x-=.11*tuck*strength;
      p.y-=.081*tuck*strength;
      p.x+=.033*zone*sin(f*2.)*(1.-smoothstep(-.11,0.,p.y));
    #else
      p.z+=k*(.12+.073*strength)*sin(f);
      p.y+=.026*k*cos(f*.5);
    #endif
    part=zone;shape=position;
    wp=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
    N=normalize(mat3(modelMatrix*instanceMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,ko=`
  uniform vec3 topColor,finColor;
  varying vec3 wp,N,shape;
  varying float part;
  void main(){
    vec3 eye=normalize(cameraPosition-wp);
    vec3 norm=normalize(N);
    if(dot(norm,eye)<0.)norm=-norm;
    vec3 light=normalize(vec3(-.32,.83,.41));
    float key=.37+.63*max(0.,dot(norm,light));
    vec3 skin=topColor;
    #ifdef STRIPED
      float band=sin(18.*shape.x-3.*shape.y-4.*shape.y*shape.y);
      skin=mix(skin,vec3(.043,.06,.103),smoothstep(.034,.4,band));
    #endif
    #ifdef TANG
      skin=mix(skin,vec3(.009,.064,.143),1.-smoothstep(.015,.042,abs(shape.y+.084*sin(shape.x*6.)-.053)));
    #endif
    if(part>.5){
      float ray=pow(.5+.5*cos(101.*shape.y-36.*shape.x+81.*abs(shape.z)),7.);
      skin=finColor*(.79+.21*ray);
    }
    #ifdef RAY
      skin+=.48*smoothstep(.82,.95,n(shape.xz*38.));
    #else
      vec2 flank=shape.xy+vec2(.032,-.27)*abs(shape.z);
      float hue=n(flank*29.);
      float scales=n(flank*104.);
      skin*=.86+.16*hue+.13*scales;
      skin+=vec3(.052,.11,.16)*smoothstep(.75,.87,scales);
    #endif
    skin=mix(skin,vec3(.82,.94,.98),.45*smoothstep(.14,.98,-norm.y));
    if(part>1.5)skin=vec3(.007,.019,.037);
    float glint=pow(max(dot(norm,normalize(eye+light)),0.),37.);
    float day=exp(-depthM*.006);
    float scatter=beam(wp);
    float sheen=.26*glint+.34*pow(1.-sat(dot(eye,norm)),4.);
    vec3 c=(skin*key+sheen)*(vec3(.54,.84,1.)*day+vec3(.63,.84,.95)*scatter);
    float deep=smoothstep(180.,880.,depthM);
    float soft=sqrt(lamp)*exp(-.053*length(wp-source));
    c+=skin*(.075+.32*soft)*key+vec3(.09,.54,.72)*sonar(wp)*(.22+sheen);
    c+=vec3(.117,.42,.61)*deep*(.27+soft)*(.10+.41*key+1.51*sheen);
    if(part>1.5)c+=vec3(.29,.51,.57)*pow(max(dot(norm,normalize(eye+light)),0.),23.);
    c+=skin*day*caustic(wp)*.64;
    float fog=exp(-max(length(wp-cameraPosition)-5.,0.)*.061);
    if(part>2.5)c=vec3(.14,.71,.87)*(.53+.19*sin(t*1.6+shape.x*9.+wp.x));
    gl_FragColor=vec4(film(mix(sea(-eye),c,fog)),1.);
  }`;function Ao(v,l,a){const r=we(1981),e=new Ze,t=[];function n(w,M,C,_,R,z,b,P,y,I,O){const x=l.shader(zo,ko,{defines:P});x.uniforms.topColor={value:new Ce(z).convertLinearToSRGB()},x.uniforms.finColor={value:new Ce(b).convertLinearToSRGB()};const g=a?Math.max(2,Math.floor(M*.66)):M,m=ye(v,Mo(w,a),x,Array.from({length:g},()=>[s(),1]));m.visible=!1,m.frustumCulled=!1;const u=r()*Q,c=w==="ray",T=w==="eel",p=w==="amphipod",N=Array.from({length:g},(o,h)=>({x:(r()-.5)*O,y:(r()-.5)*3.17,z:(r()-.61)*6.29,scale:(.64+r()*.72)*R,a:r()*Q,rate:.78+r()*.43,order:h%2,react:st(l,r(),c?7:p?4.1:5.8,c?2.35:T?2.18:p?.66:1.55,.045+.19*r(),T?1.9:c?.53:1.16)})),q=new Ce;t.push((o,h)=>{const f=W(C,C+(_-C)*.091,o)*(1-W(_-(_-C)*.14,_,o));if(m.visible=f>.01,!m.visible)return;const d=h*(c?.092:.184)+u,A=I+1.19*i(o*.0031+u+h*.19);N.forEach(({x:k,y:L,z:Y,scale:X,a:j,rate:F,order:V,react:G},$)=>{const D=d+.39*i(j)+.24*i(h*.5*F+j)+(T||p?j:0),te=Math.atan2(i(D)*1.9,-S(D)*4.13),ne=h*.86*F+j;e.position.set(i(D)*4.13+k+.46*i(ne*.47),A+L+.31*i(ne)+.22*i(k*.71+d),y+Y-1.9*S(D));const E=G(e.position,h);e.position.add(E.offset);const B=te+Math.atan2(i(-1.57-te),S(-1.57-te))*Math.min(.88,-E.turn);e.rotation.set((c?.21:.093)*i(ne)+.26*E.energy,B+i(ne*.34)*.19,.11*S(ne)+.08*(V-.5),"YXZ"),e.scale.set(X*f,X*f*(.78+F*.21),X*f),m.setColorAt($,q.setRGB(E.stroke*F,E.energy,j)),e.updateMatrix(),m.setMatrixAt($,e.matrix)}),m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0})}return n("banner",14,2,117,.7,16774076,16758807,{STRIPED:1},-.2,-.18,11),n("tang",18,6,174,.73,820202,16767767,{TANG:1},.21,-.73,14),n("silver",78,1,570,.54,6866901,4423845,{},-4.66,1.15,17),n("ray",4,29,685,1.72,2114920,3296352,{RAY:1},-3.54,1.27,14),n("hatchet",22,217,1280,.72,7182247,876e4,{},-.6,-.82,14),n("lantern",36,630,2230,.54,6458770,5273484,{},-2.84,1.49,14),n("eel",5,1380,3850,1.24,7557729,6186114,{LONG_BODY:1},-1.34,-.3,13),n("snail",9,4460,8040,1.03,12694706,13943502,{LONG_BODY:1},-1.93,.61,13),n("amphipod",15,5660,9930,.51,15964801,14258564,{CRUSTACEAN:1},-.32,-.56,15),(w,M)=>{for(const C of t)C(w,M)}}function Po(v,l,a){const r=ke(v),e=we(314217),t=J(a?22:38,a?24:40,(f,d)=>s(f,d,0)),n=l.shader(`
   varying vec3 wp;
   varying vec2 tex;
   varying float phase;
   void main(){
     vec3 foot=instanceMatrix[3].xyz;
     phase=foot.x*.86+foot.z*.97;
     float u=position.x,v=position.y;
     float a=(u-.5)*3.14;
     float fold=a*7.7+.73*sin(6.*v+2.*a+phase+.46*t);
     float w=pow(max(.0001,sin(3.14159*v)),.43)*(.87+.18*cos(v*4.+phase));
     float bend=.28*sin(phase+v*5.-t*.57)+.118*cos(v*11.+phase+t*.38);
     vec3 q=vec3(sin(a)*w+v*bend,v,
                (.66*cos(a)+.055*cos(fold)+.19*sin(2.4*a+v*8.+phase))*w);
     q.y+=.036*w*sin(a*3.+v*5.2+phase);
     wp=(modelMatrix*instanceMatrix*vec4(q,1.)).xyz;
     wp.x+=v*.79*sin(t*.68+wp.y*.38+foot.z*.33);
     wp.z+=v*.71*cos(t*.59+wp.y*.46+foot.x*.41);
     wp.x+=sign(foot.x)*1.67*smoothstep(10600.,10909.,depthM)*(1.-smoothstep(7.,14.,abs(foot.x)));
     tex=vec2(u,v);
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,`
   varying vec3 wp; varying vec2 tex;
   varying float phase;
   void main(){
     float d=distance(cameraPosition,wp);
     float u=tex.x,v=tex.y;
     float a=(u-.5)*3.14;
     float fold=a*7.7+.73*sin(6.*v+2.*a+phase+.46*t);
     float edge=pow(abs(u*2.-1.),8.);
     float rib=pow(.5+.5*cos(fold),11.);
     float inner=pow(.5+.5*cos(fold-.81),3.);
     float fiber=pow(.5+.5*sin(9.*fold+sin(v*24.+fold*.56+t*.8)),4.);
     float lace=pow(.5+.5*cos(2.*fold+v*2.),12.);
     float freckles=fb(vec2(u*62.,v*133.+t*.27));
     float grit=smoothstep(.7,.93,freckles);
     float heel=pow(1.-v,13.);
     float veil=.5+.5*cos(phase+v*7.+.56*sin(a*3.)-.44*t);
     float milk=.12+.29*veil+.19*inner+.11*freckles;
     vec3 violet=mix(vec3(.21,.19,.597),vec3(.573,.408,.916),milk);
     violet+=vec3(.56,.36,.39)*(.43*rib+.09*lace+.044*fiber+.62*edge+.26*grit+.48*heel);
     violet+=vec3(.25,.29,.5)*pow(.5+.5*cos(11.*v+phase-1.07*t+sin(a)),5.)*.38;
     vec3 blue=mix(vec3(.028,.225,.62),vec3(.15,.735,1.),milk);
     blue+=vec3(.42,.39,.43)*(.61*rib+.14*fiber+.32*lace+.8*edge+.36*grit);
     float ignite=smoothstep(.195,.57,ending-.17*v);
     vec3 c=mix(violet,blue,ignite);
     float density=exp(-.035*max(0.,d-5.))*(1.-.92*smoothstep(19.,40.,d)*ignite);
     float appear=smoothstep(9480.,10020.,depthM);
     float alpha=(.49+.18*inner+.26*rib+.32*edge+.24*heel)*smoothstep(.26,2.1,d);
     gl_FragColor=vec4(c,alpha*appear*density*(1.-smoothstep(.82,1.,v)));
   }`,{transparent:!0,depthWrite:!1,side:Tt});n.forceSinglePass=!0;const w=[[-6.1,-12.5,-4.5,3.5,20,.41,.43],[7,-12.8,-6.7,4.8,21,-.42,-.35],[-4.2,-7.1,2.04,2.86,12,.52,.22],[4.5,-5.95,1.14,3.12,10,-.38,-.23],[4.6,-1.83,2.43,3.26,13,-.19,-.42],[-4.6,-.18,3.15,3.04,11,.61,.64],[-3.69,1.04,-.36,3.05,10.2,.22,.09],[3.7,1.4,-.85,3.61,12,-.43,-.25],[4.36,5.9,3.12,2.47,11.3,-.33,-.91],[-4.55,4.31,1.76,3.31,11,.51,.11],[5.41,7.5,-3,5.1,17,-.45,-.62],[-8.8,8.5,-6,4.8,16,.51,.54],[-6.04,11.12,3,3.1,10,.16,.4],[4.8,13.9,1,3.01,12,-.24,-.16],[-5.9,14.8,3,3.4,11,.72,.17],[4.8,15.61,1.96,2.97,11,-.58,-.43],[-11.1,14,-1.57,4.93,19,.39,.76],[10.9,13,-2.84,4.11,17,-.45,.14],[-12,12.7,21,5.78,22,.58,.08],[23,12.7,22,4.2,18,-.61,-.05],[-7.8,14.1,26,3.4,14,.67,.15],[17,14.1,27,5.2,18,-.48,.16]],M=[];for(const[f,d,A,k,L,Y,X]of w){const j=d>=12.7?-3.82:11.13-d;M.push([s(f,j,A),s(k,L,k),[.11,X,Y]]),M.push([s(f+.22*Math.sign(f),j-.081,A-.6),s(k*(.6+.17*e()),L*(.51+.43*e()),k*.69),[e()*.48-.32,X+.32,Y+.22*Math.sign(Y)]])}const C=ye(r,t,n,M);C.frustumCulled=!1,C.renderOrder=3;const _=[],R=[];for(let f=0;f<(a?27:46);f++){const d=Q*e(),A=-8-e()*13,k=f%2?1:-1,L=k*(.95+e()*10),Y=k*(4+e()*9),X=6+e()*16,j=e()*26-8,F=[];for(let V=0;V<100;V++){const G=V/100,$=j+G*X+.47*i(9*G+d),D=L+Y*G+1.65*S(d+7*G);V%9===0&&F.push(s(D,$,A+i(11*G+d)));for(let te=0;te<(a?1:3);te++)_.push(D+.43*(e()-.5),$+.36*(e()-.5),A+i(11*G+d)+.26*e())}if(R.push(ie(F,.12+e()*.116,18,5)),f%2===0){const V=F[5],G=[V,V.clone().add(s(-k*1.22,2,.76)),V.clone().add(s(-k*3.51,3.32,2.11))];R.push(ie(G,.076,8,4));const $=new vt(G);for(let D=0;D<42;D++)_.push(...$.getPoint(D/41).toArray())}}const z=new dt(ce(R),l.shader(`
   varying float l;
   void main(){
     vec3 p=position; p.x+=.68*sin(t*.48+.37*p.y+p.z*.43);
     l=.47+.43*normal.y;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,`
   varying float l;
   void main(){gl_FragColor=vec4(vec3(.016,.21,.34)+l*vec3(0.,.11,.106),1.);}
 `));r.add(z);for(const f of R)f.dispose();const b=new Te;b.setAttribute("position",new Ae(_,3));const P=new We(b,l.shader(`
  varying float v;
  void main(){
   vec3 p=position;
   v=fract(p.x*11.31+p.z*5.4);
   p.x+=.68*sin(t*.48+.37*p.y+p.z*.43);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=clamp((.073+.34*v)*viewport.y/max(1.,gl_Position.w),1.,19.);
  }`,`
  varying float v;
  void main(){
   vec2 p=gl_PointCoord-.5;
   float r=length(p);
   vec3 c=mix(vec3(.013,.18,.31),vec3(.042,.82,.77),smoothstep(.068,.32,r));
   gl_FragColor=vec4(c,(.28+.38*v)*(1.-smoothstep(.29,.49,r))*smoothstep(9670.,10140.,depthM));
  }`,{transparent:!0,depthWrite:!1}));r.add(P);const y=[],I=J(32,15,(f,d)=>{const A=2*f-1,k=Math.abs(A);return s(A,.13*S(A*4)+.14*i(Math.PI*d)*(1-k)**4,(.49-d*1.12)*(1-k**.82)-.16*k+.11*S(6*k)+.063*i(3.14*d))}),O=ie([s(0,.135,-.39),s(0,.14,-.78),s(.032,.13,-1.21),s(.11,.17,-1.71)],.013,8,4),x=[-1,1].map(f=>ie([s(f*.16,.16,.32),s(f*.14,.124,.51),s(f*.136,.18,.64),s(f*.22,.22,.69)],.033,6,4)),g=l.shader(`
  varying vec3 wp; varying float tip; varying vec3 f;
  void main(){
    vec3 p=position;
    f=p;
    float k=abs(p.x);
    tip=k;
    float beat=instanceColor.r+instanceMatrix[3].z*.29;
    p.y+=(.5+.14*instanceColor.g)*pow(k,1.68)*sin(beat-k*1.59-p.z*1.06);
    p.x+=max(0.,-p.z-.6)*.14*sin(beat*.96+p.z*2.3);
    wp=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,`
  varying vec3 wp; varying float tip; varying vec3 f;
  void main(){
    float v=smoothstep(3.,27.,distance(cameraPosition,wp));
    float muscle=.5+.5*cos(f.z*12.+f.x*9.);
    vec3 rim=vec3(.026,.14,.21)*smoothstep(.63,.99,tip);
    vec3 shade=vec3(.012,.036,.117)+rim+muscle*.026+vec3(.03,.07,.092)*smoothstep(.11,.33,f.y);
    gl_FragColor=vec4(mix(shade,vec3(.017,.296,.52),v),1.);
  }`),m=new Ze;for(let f=0;f<10;f++)y.push([s(),1]);const u=ve(0,.13,.066,.26,.128,.546,14),c=ye(r,ce([I,O,...x,u]),g,y),T=s(),p=new Ce,N=y.map((f,d)=>st(l,(d*.382+.18)%1,5.1,1.61,.16+.073*(d%4),.66));for(let f=0;f<y.length;f++)c.setColorAt(f,p);u.dispose(),I.dispose(),O.dispose();for(const f of x)f.dispose();c.frustumCulled=!1;const q=J(9,3,(f,d)=>s((f-.47)*.235,(d-.5)*(.091*i(3.14*f)**1.53*(1.36-f)+.061*W(.76,1,f)),0)),o=l.shader(`
  varying vec2 f;varying float far;
  void main(){
    f=uv;
    vec3 p=position;
    p.z+=.043*sin(t*12.+uv.x*5.+instanceMatrix[3].y)*uv.x;
    vec3 q=(instanceMatrix*vec4(p,1.)).xyz;
    q.x+=1.29*sin(t*.62+q.y*1.74+q.x*.38);
    q.y+=.39*sin(t*1.1+q.z);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
    far=1.-smoothstep(7.,23.,gl_Position.w);
  }`,`
  varying vec2 f; varying float far;
  void main(){
    gl_FragColor=vec4(mix(vec3(1.,.36,.27),vec3(1.,.88,.56),pow(1.-f.y,3.)),far*smoothstep(9780.,10240.,depthM));
  }`,{transparent:!0,depthWrite:!1}),h=[];for(let f=0;f<208;f++){const d=(e()-.5)*18;h.push([s(d,e()*32-3,e()*10-5),.46+e()*.94,[0,(d>0?0:Math.PI)+e()*.66,e()*1.74-.75]])}return ye(r,q,o,h).renderOrder=5,(f,d)=>{if(r.visible=f>9420,!r.visible)return;const A=W(9620,10909,f);r.position.y=-32+32*A,r.position.z=-6.7+7.31*A;for(let k=0;k<7;k++){const L=d*.154+k*1.45;m.position.set(4.9*i(L),3.6+k*3.61+.81*S(d*.5+k),.24+1.96*S(L));const Y=N[k](T.copy(m.position).add(r.position),d);m.position.add(Y.offset),m.rotation.set(.41+.26*i(L),Math.atan2(4.9*S(L),-1.96*i(L))-.21*Y.turn,.23+.29*i(L*2+k),"YXZ"),m.scale.setScalar(.94+.48*i(k*7.13)),m.updateMatrix(),c.setMatrixAt(k,m.matrix),c.setColorAt(k,p.setRGB(Y.stroke*(1.47+.17*(k%4)),Y.energy,0))}for(let k=0;k<3;k++){const L=(f-10360-k*40)/343,Y=9.3*L+.16*i(d*.76+k);m.position.set(Y,-r.position.y+.66-2.46*L+(k===0?-1.2:k===1?1.27:2.08)+.21*S(d*1.19+k),2.31-2.54*L-k*1.32);const X=N[7+k](T.copy(m.position).add(r.position),d);m.position.add(X.offset),m.rotation.set(.28+i(d*.87+k)*.062,1.82+.094*i(d*.57+k)-.34*X.turn,.46+.23*S(d+k)+.22*X.energy,"YXZ"),m.scale.setScalar([1.81,1.19,.86][k]*W(-1.25,-.71,L)*(1-W(.69,1.14,L))),m.updateMatrix(),c.setMatrixAt(7+k,m.matrix),c.setColorAt(7+k,p.setRGB(X.stroke*(1.65+.18*k),X.energy,0))}c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0}}function kt(v,l,a){const r=[];function e(t,n,w,M,C){const _=n+(v()-.5)*.42,R=t.clone().add(s(i(_)*w,S(_)*w,w*(v()-.5)*(l?.41:1.45)));r.push(re(t,R,M,M*.63,a?3:4)),C&&(e(R,n*.7+.39,w*(.64+v()*.33),M*.71,C-1),e(R,n*.68-.49,w*(.65+v()*.31),M*.73,C-1))}for(let t=-1;t<=1;t++)e(s(),t*.89,.47,l?.044:.065,l?4:3);return ce(r)}function qo(v){return ce(Array.from({length:8},(l,a)=>{const r=a*2.399,e=.38+.98*v();return J(1,6,(t,n)=>{const w=n*(.27+.39*i(a*3.9))+(t-.5)*.18*i(n*3.14);return s(w*S(r),e*n,w*i(r)+n*.29)})}))}const Co=`
  varying vec3 world,N,albedo;
  varying float h;
  void main(){
    vec3 p=position;
    h=position.y;
    #ifdef FLOW
    float s=t*.92+instanceMatrix[3].x+instanceMatrix[3].z*1.6;
    p.x+=h*h*(.099*sin(s+1.8*h)+.066*cos(2.1*s-h));
    p.z+=h*.08*sin(s*1.4+h);
    #endif
    world=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
    albedo=instanceColor;
    N=normalize(mat3(modelMatrix*instanceMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,To=`
  varying vec3 world,N,albedo;
  varying float h;
  void main(){
    vec3 eye=normalize(cameraPosition-world);
    vec3 norm=normalize(N)*(gl_FrontFacing?1.:-1.);
    float key=max(0.,dot(norm,normalize(vec3(-.47,.86,.46))));
    float cone=beam(world);
    float dawn=exp(-.011*depthM);
    vec2 uv=world.xy+world.zy*.69;
    float moss=n(uv*8.)*.51+n(uv*42.)*.31+.18*n(uv*130.);
    float ripples=caustic(world);
    vec3 base=albedo;
    #ifdef ROCK
      base=mix(vec3(.023,.067,.132),base,smoothstep(.21,.83,moss));
      base*=.74+.45*sin(uv.y*3.9+4.*moss);
    #else
      base=mix(base*.81,base*1.32+.24,smoothstep(.06,1.42,h));
      base*=.71+.49*moss;
    #endif
    vec3 c=base*vec3(.65*dawn,.95,1.)*(.42+key*.67+1.18*ripples)*dawn;
    #ifndef ROCK
      c+=base*vec3(.57,.27,.25)*sqrt(dawn)*(.65+.35*moss);
    #endif
    c+=cone*(.33+.82*key)*base;
    c+=vec3(.07,.26,.42)*(.37*sonar(world)+dawn*ripples*.35);
    float fog=1.-exp(-max(0.,length(world-cameraPosition)-5.)*.056);
    gl_FragColor=vec4(film(mix(c,sea(-eye),fog)),1.);
  }`;function _o(v,l,a){const r=ke(v),e=we(391),t=new Ce,n=g=>l.shader(Co,To,{defines:g}),w=n({ROCK:1}),M=n({}),C=n({FLOW:1});function _(g,m,u,c){const T=ye(r,g,m,c);for(let p=0;p<c.length;p++)T.setColorAt(p,t.setHex(u[Math.floor(e()*u.length)]).convertLinearToSRGB())}const R=[],z=[],b=[],P=[],y=[],I=[];for(const g of[-1,1]){const m=a?31:43;for(let u=0;u<m;u++){const c=u/m,T=u%3===0,p=g*(5.04+2.4*e()+1.76*S(c*8+g)+(T?1.7:0)),N=-2.67-u*.35+i(2.32*u)*.79+.25*e(),q=(e()-.67)*6.1-(T?4.8:0),o=1.01+e()*1.46;R.push([s(p,N,q),s(o,1+e(),o*1.31),[.23,e()*.66,.27*g]]),R.push([s(p+g*2.9,N-.36,q-1),s(2.98,2.61,4.06),[.13,e(),0]]);const h=(f,d,A,k,L)=>{for(let Y=0;Y<f;Y++){const X=e(),j=e()*Q,F=s(p-g*o*(.3+.6*X),N+.59+.38*X,q+i(j)*o*.62),V=A+(k-A)*e();d.push([F,s(V*(.75+e()*.41),V,V),[e()*.34-.17,j*L,g*(.06+.49*X)]])}};u<18?(h(2,b,.34,.84,1),u%3===0&&h(1,P,.7,1.53,.15),u%2===1&&h(4,y,.48,1.58,1),u%2===0&&h(4,I,.22,.84,1)):u%3!==0&&h(1,P,.78,1.66,.19),h(u%2?4:7,z,.21,1.13,1)}}const O=new ut(1,1),x=O.attributes.position;for(let g=0;g<x.count;g++){const m=x.getX(g),u=x.getY(g),c=x.getZ(g),T=.91+.13*S(m*5+u*7)+.094*i(c*7+m*3);x.setXYZ(g,m*T,u*T,c*T)}return O.computeVertexNormals(),_(O,w,[3307394,3368286,6251870,6772819],R),_(kt(e,!1,a),M,[16096886,15290969,11956897,7583679],b),_(kt(e,!0,a),C,[15700590,13785933,11360408],P),_(qo(e),C,[4099694,6067019,3777431],y),_(J(a?12:17,a?3:4,(g,m)=>{const u=Q*g,c=.85*m*(1+.089*S(u*5)+.047*i(u*3));return s(S(u)*c,.34+.26*m*m+.074*i(u*8)*m,c*i(u))}),M,[14644553,13673545,10189959,8294541,9483649],z),_(J(a?10:14,a?5:7,(g,m)=>{const u=Q*g,c=.2+.09*m+.071*i(m*3.8)-.135*W(.8,1,m);return s(S(u)*c+.21*m,.8*i(m*2.01),i(u)*c)}),M,[7884464,10834029,15631182,14790725],I),g=>{r.visible=g>1&&g<480,r.visible&&(r.position.y=-5.54+5.41*W(1,23,g)+g*.046)}}function No(v){const l=[],a=(r,e=0)=>{r.setAttribute("organ",new Ae(new Float32Array(r.attributes.position.count).fill(e),1)),l.push(r)};if(v==="COMB"){a(J(28,15,(r,e)=>{const t=i(e*Math.PI)**.45*(.268-.054*e)*(1+.045*S(r*Q*8));return s(t*S(r*Q),.54-e,t*i(r*Q)*.73)}));for(const r of[-1,1]){const e=Array.from({length:19},(t,n)=>{const w=n/18;return s(r*(.15+.23*w)+.14*w*i(w*6),-.28-w*(1.29+r*.27),.13*i(w*3))});a(ie(e,.004,18,3),1);for(let t=3;t<16;t+=2){const n=e[t];a(ie([n,n.clone().add(s(.055*r,-.074,.05)),n.clone().add(s(.086*r,-.17,.053))],.002,4,3),1)}}}else if(v==="OCTO"){a(J(26,17,(e,t)=>{const n=Q*e,w=.265*i(Math.PI*t)**.63*(.87+.24*t);return s(w*S(n),.58-.76*t,.94*w*i(n)-.21*(1-t)**2)}));const r=(e,t)=>{const n=.209+t*(.206+.048*S(8*e));return s(n*S(e),.014-t*(.47+.081*S(8*e)+.055*i(e)),n*i(e)+.13*t*t)};a(J(56,12,(e,t)=>r(e*Q,t)));for(const e of[-1,1])a(J(16,7,(t,n)=>s(e*(.167+.42*i(t*Math.PI)**.68*n),.316+.09*n-.11*t,.33*(t-.5)-.17*n-.051)),2),a(ve(e*.201,.048,.12,.051,.031,.049,10),3),a(ve(e*.219,.05,.144,.031,.009,.021,8),4);for(let e=0;e<8;e++){const t=e*Q/8,n=r(t,1);a(J(6,10,(w,M)=>{const C=.034*(1-.89*M),_=t+.39*M*i(e);return s(n.x+.14*M*S(_)+C*S(w*Q),n.y+.054-(.28+.096*i(e*9))*M,n.z+.14*M*i(_)+C*i(w*Q)+.12*M*M)}),1)}}else{a(J(35,6,(r,e)=>{const t=.068*i(Math.PI*r)**.48;return s((r-.5)*1.75,t*S(e*Q),t*i(e*Q))}));for(let r=0;r<19;r++){const e=(r+.5)/19,t=(e-.5)*1.75;for(const n of[-1,1])a(J(2,2,(w,M)=>s(t+.09*(w-.5)+.07*M,n*(.04+M*(.21-.053*w))*i(Math.PI*e)**.48,.048*w)),2)}for(const r of[-1,1])a(ie([s(-.78,0,0),s(-.91,r*.051,0),s(-1.075,r*.142,0)],.009,5,3),1)}return ce(l)}const jo=`
attribute float organ;
varying vec3 body,normalW,wp;
varying float phase,part;
void main(){
  vec3 p=position;
  phase=instanceColor.x;
  float alarm=instanceColor.y;
  part=organ;body=p;
  #ifdef OCTO
    if(organ==2.)p.y+=.24*sin(phase-abs(p.x)*3.+p.z*2.)*smoothstep(.187,.56,abs(p.x));
    float skirt=1.-smoothstep(-.58,.03,p.y);
    p.xz*=1.+(.16*sin(phase*.73+p.y*4.)-.37*alarm)*skirt;
    p.z+=.14*sin(phase*.72+p.y*3.)*skirt;
    p.x+=.063*sin(phase*1.04+p.y*6.+p.z*2.)*skirt;
  #elif defined(WORM)
    p.y+=.092*sin(phase-5.4*p.x)+.042*sin(phase*.71-2.9*p.x);
    p.z+=(.12+.087*alarm)*sin(phase*.84-6.1*p.x);
  #else
    p.x+=.24*sin(phase*.65+p.y*3.)*max(0.,-p.y-.2);
    p.z+=.17*cos(phase*.56+p.y*2.)*max(0.,-p.y-.2);
  #endif
  wp=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
  normalW=normalize(mat3(modelMatrix*instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,So=`
varying vec3 body,normalW,wp;
varying float phase,part;
void main(){
  vec3 eye=normalize(cameraPosition-wp),N=normalize(normalW);
  float rim=pow(1.-sat(abs(dot(eye,N))),2.);
  float key=.26+.74*max(0.,dot(N,normalize(vec3(.3,.8,.51))));
  float lampLight=sqrt(max(lamp,0.))+.84*beam(wp);
  float lit=.19+.79*lampLight+.19*sonar(wp)*rim;
  float fog=exp(-max(0.,distance(wp,cameraPosition)-5.)*.109);
  vec2 tex=body.xy+.61*body.zy;
  float flecks=.48*n(tex*78.)+.52*fb(tex*21.);
  float spec=pow(sat(abs(dot(N,normalize(eye+normalize(source-wp))))),29.);
  vec3 c;float a;
  #ifdef COMB
    float rib=pow(.5+.5*cos(8.*atan(body.x,body.z)),17.);
    float row=.46+.54*pow(.5+.5*cos(body.y*135.-phase*3.),3.);
    vec3 iridescence=.58+.41*cos(vec3(.0,2.15,4.33)+body.y*18.-phase);
    c=vec3(.086,.43,.66)*(.43+rim)+iridescence*row*rib*(.24+lit)*(.52+flecks);
    a=.084+.39*rim+.54*rib+.11*flecks;
    if(part>.5){a=.49;c=vec3(.22,.56,.73);}
  #elif defined(OCTO)
    vec3 flesh=mix(vec3(.063,.085,.123),vec3(.83,.47,.29),key*key);
    flesh*=.49+.85*flecks+.22*smoothstep(.62,.72,flecks);
    c=flesh*lit+vec3(.14,.27,.41)*rim+.16*spec*lit+.041;
    a=part>1.5?.54:.94;
    if(part>2.5){c=vec3(.014,.032,.043)+.18*spec+(part>3.5?0.:.072);a=1.;}
  #else
    float plates=.57+.43*cos(68.*body.x);
    c=mix(vec3(.126,.32,.41),vec3(.63,.46,.27),plates)*lit*(.46+flecks);
    c+=vec3(.18,.43,.56)*rim;
    a=part>1.5?.6:.9;
  #endif
  gl_FragColor=vec4(c*fog,sat(a));
}`;function Oo(v,l,a,r){const e=we(91),t=new Ze,n=new Ce,w=[],M=[.12,.74,1];function C(b,P,y,I,O){const x=l.shader(jo,So,{defines:{[b]:1},transparent:!0,depthWrite:!1});x.forceSinglePass=!0;const g=r?Math.ceil(.71*I):I,m=ye(v,No(b),x,Array.from({length:g},()=>[s(),1]));m.frustumCulled=!1;const u=b==="OCTO",c=b==="COMB",T=Array.from({length:g},(p,N)=>({phase:e()*Q,x:(e()-.5)*15.3,y:(e()-.5)*6.8,z:N===0?1.32:.24-e()*8.18,scale:O*(N===0?1.2:.41+e()*.6),side:N%2?1:-1,rate:.76+e()*.46,react:st(l,e(),c?5.8:7,c?.63:u?2.28:1.15,c?.44:.07+e()*.23,c?.31:u?1.81:1.16)}));w.push((p,N)=>{const q=W(P,P+347,p)*(1-W(y-434,y,p));m.visible=q>.02,m.visible&&(T.forEach(({phase:o,x:h,y:f,z:d,side:A,scale:k,react:L,rate:Y},X)=>{const j=N*(c?.19:u?.31:.55)*Y+o,F=p*.0025+j*.6;t.position.set(h+1.78*i(F),f+1.43*i(F*.91)+.14*S(j*3.37),d+1.21*i(j));const V=L(t.position,N),G=k*q;t.position.add(V.offset),t.position.y+=u?.47*V.energy-.16*V.brake:0,t.scale.set(G,G*(.68+Y*.41),G),t.rotation.set(.39*i(j)-.66*V.energy,u?o+.61*i(j):.49*S(j)+(A<0?Math.PI:0),(u?.82:c?.54:.26)*S(F)+.29*A),m.setColorAt(X,n.setRGB(V.stroke*Y*(c?1.4:u?2.75:3.72),V.energy,o)),t.updateMatrix(),m.setMatrixAt(X,t.matrix),c&&a.add(t.position,M,.092*q*(.7+.3*i(j)),117*k)}),m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0)})}C("COMB",470,4610,7,1.07),C("OCTO",2280,7090,3,1.21),C("WORM",4310,9890,8,.76);const _=Array.from({length:r?83:146},()=>({p:s(),x:e()-.5,y:e()-.5,z:e(),a:e()*Q})),R=[.12,.91,.76],z=[.48,.39,1];return(b,P)=>{for(const I of w)I(b,P);const y=W(530,900,b)*(1-W(10040,10610,b));y&&_.forEach(({p:I,x:O,y:x,z:g,a:m},u)=>{const c=b*.0031+P*.23+Math.floor(u/23)*2.4,T=(.5+.5*S(m+c*5.7))**4,p=y*(.24+.76*T)*(.21+.79*i(c)**2);I.set(5.23*i(c)+O*6.7,x*3.43+2.39*S(c*.76)+.33*i(P+m),-6+6.85*g),a.add(I,u%7===0?z:u%3?M:R,p*.46,14+19*T)})}}function De(v=2){const l=new ut(1,v),a=l.attributes.position;for(let r=0;r<a.count;r++){const e=a.getX(r),t=a.getY(r),n=a.getZ(r),w=.91+.12*i(e*6+t*3)*S(n*5)+.085*i(e*16+n*8)*S(t*14);a.setXYZ(r,e*w,t*w,n*w)}return l.computeVertexNormals(),l}function Lo(v,l,a,r,e){const{material:t}=l,n=we(720),w=ke(v),M=ke(v),C=ke(v),_=_o(v,l,e),R=Ao(v,l,e),z=Oo(v,l,a,e),b=t(4081746,"ROCK",.13),P=t(9140322,"ROCK",.18),y=t(13156514,"ROCK",.11),I=[];for(let j=0;j<3;j++)for(let F=0;F<32;F++){const V=F%2?1:-1;I.push([s(V*(8.8+n()*4),j*19-27+(F>>1)*1.19,-6.1-n()*5.3),s(2+n()*3,2+n()*3,2+n()*2),[.1,n()*6,n()*.64]])}ye(w,De(e?1:2),b,I);for(const j of[-1,1])ee(w,J(e?40:64,e?65:96,(F,V)=>{const G=-3.54-F*13,$=V*55-27,D=1.02*S($*.81+G*.65)+.39*S(3*$+G)+.21*i(6*G-$*2);return s(j*(10.1-2.13*F+D+2.1*Math.exp(-F*17)),$,G)}),b);const O=J(100,58,(j,F)=>{const V=(j-.5)*32,G=(F-.5)*21;return s(V,-3.75+(.082*i(V*3+G)+.095*S(G*5+V)+.115*n()+.41*S(V*.76+G)*W(3,7,Math.abs(V)))*W(0,1,Math.max(Math.abs(V-3.03)-2.87,Math.abs(G-2.25)-1.46)),G)}),x=[];for(let j=0;j<230;j++){const F=.035+n()**3*1.15,V=(n()-.5)*25,G=(n()-.77)*14;x.push([s(V,-3.73,V>.18-F*2&&V<6.73+F*2?Math.min(G,-.4-F*1.6):G),s(F*1.8,F,F),[0,n()*6,n()*.35]])}ee(M,O,b),ye(M,De(e?1:2),b,x);const g=ee(M,new qe(5.5,2.72).rotateX(-Math.PI/2),l.shader("varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 st;void main(){
    vec2 d=abs(st-.5);
    float ao=exp(-d.x*d.x*13.-d.y*d.y*24.);
    ao+=.62*exp(-abs(d.y-.138)*46.)*(1.-smoothstep(.24,.32,d.x));
    gl_FragColor=vec4(.001,.003,.005,ao*smoothstep(10790.,10909.,depthM)*.84);
  }`,{transparent:!0,depthWrite:!1}));g.position.set(3.3,-3.739,2.1),g.rotation.y=.21;const m=yo(M,l,a,e),u=Po(v,l,e),c=[],T=we(371),p=[];for(const j of[-1,1])for(let F=0;F<4;F++){const V=[-25,-12,8,22][F];for(let G=0;G<13;G++){const $=T(),D=1.63+3.45*T(),te=.86+$**2*(F<2?25:F===2?9:10.4),ne=j*([38,37,22,17][F]+$*7+T()*7)+(F===3?6:0),E=V+T()*5-2.5;if(c.push([s(ne,-5.5,E),s(D,te,1.63*D),[.1,.18*T(),-.19*j]]),!(F<2))for(let B=0;B<5;B++){const K=.22+T()**1.7*1.83;p.push([s(ne+j*.12*te+(T()-.5)*D,-5.9+te*.92,E+(T()-.5)*D),s(K,K,K),[0,T()*5,(T()-.5)*1.1]])}}}ye(M,De(1),b,c);const N=l.shader(`
   varying vec2 v; varying float phase; 
   void main(){
     v=uv; vec3 p=position;
     vec3 anchor=instanceMatrix[3].xyz;
     phase=anchor.x*3.13+anchor.z;
     p.x+=v.y*v.y*(.29*sin(phase+t*.75-v.y*1.7)+.21);
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
   }`,`
   varying vec2 v; varying float phase;
   void main(){
     float tip=pow(v.y,4.);
     float rib=.5+.5*cos(v.y*104.+abs(v.x-.5)*13.);
     float light=smoothstep(.25,.94,ending)*(.44+.46*sin(phase+2.2*t-v.y*4.));
     vec3 c=mix(vec3(.062,.081,.29),vec3(.062,.78,.91),.5+.5*sin(phase));
     gl_FragColor=vec4(c*(tip+rib*.39+.16)*(.06+.92*light),.81);
   }`,{transparent:!0,depthWrite:!1});N.forceSinglePass=!0,ye(M,J(2,10,(j,F)=>s((j-.5)*.37*i(F*3.14),2.21*F,0)),N,p);const q=ke(M,-7.45,-3.65,-6.81);q.scale.setScalar(.61);const o=[],h=[],f=[],d=[],A=[];function k(j,F,V,G,$){const D=2+n()*6;function te(ne,E){const B=Q*ne,K=.41+.59*(1-E)**2+.07*S(15*E+D),Z=G*K*(1+.13*i(7*B+3*E)+.052*S(26*B+E*8)+.072*i(B*15+47*E));return s(j+$*E+Z*S(B)+.068*i(D*E),V*E+.046*i(B*7),F+Z*i(B))}A.push(J(e?12:22,e?16:26,te));for(let ne=0;ne<V*9;ne++){const E=n(),B=n(),K=G*(.054+.17*n()**2);o.push([te(E,B),s(K*1.46,K*(.55+n()),K),[n(),n()*6,0]])}for(let ne=0;ne<V*3;ne++)d.push(te(.09+.33*n(),.07+.9*n()))}k(0,0,6.74,.91,.08);for(let j=0;j<(e?5:9);j++){const F=j*2.4,V=.61+.081*j,G=(6.32-V*2.2)*(.79+n()*.29);k(S(F)*V,i(F)*V*.56,G,.39+n()*.47,S(F)*.33)}ee(q,ce(A),P),ye(q,De(0),P,o),r.position.set(.08,6.75,0),q.add(r);for(let j=0;j<17;j++){const F=j*2.4,V=.55+n()*2.4;d.push(s(S(F)*V,-.09,i(F)*V*.76))}for(const j of d){const F=e?3:5;for(let V=0;V<F;V++){const G=Q*n(),$=(.19+n()*.58)*(1-j.y*.077),D=.012+n()*.026,te=j.clone().add(s(.3*S(G)*$+.11*i(j.y*9),$,.24*i(G)*$)),ne=te.clone().lerp(j,.62).add(s(.05*i(G),0,0));h.push(ie([j,ne,te],D,6,5));for(let E=-1;E<=1;E++){const B=te.clone().add(s(E*.037,.055+n()*.119,.019*E));f.push(re(te,B,D*.78,.004,5))}}}ee(q,ce(h),t(14735291,"WORM",.25)),ee(q,ce(f),t(13054498,"WORM",.22));const{targets:L}=m,Y=[],X=[];for(let j=0;j<31;j++){const F=-4.05+j*.31,V=.19*i(j*.16)+.57,G=.19-.0035*j;if(Y.push(re(s(F,V,0),s(F+.28,V,0),G,G*.95),re(s(F+.13,V,0),s(F+.22,V+.42-j*.01,0),G*.62,G*.14)),j>1&&j<16){const $=.58+.46*i(j*.21);for(const D of[-1,1])Y.push(ie([s(F,V,.07*D),s(F+.084,V+.62*$,.69*D*$),s(F+.21,V+.17,1.23*D*$),s(F+.45,.01,1.34*D*$)],.059,14))}X.push([s(F,V+.19,.11),.043+n()*.047])}for(const j of[-1,1])Y.push(ie([s(-4,.64,0),s(-4.44,.54,.86*j),s(-6.17,.26,.72*j),s(-7.33,.04,.11*j)],.138)),Y.push(re(s(-4.15,.61,.35*j),s(-7.29,.16,.03*j),.37,.071));return ee(C,ce(Y),y),ye(C,De(),b,x.slice(0,114).map(([j,F,V])=>[s(j.x,0,Math.min(.77,j.z)),F.multiplyScalar(.49),V])),ee(C,O.clone().scale(1,1,.19).translate(0,3.75,-.64),b),ye(C,new Kt(.76,1.75,7),t(13074774,"",.31,.29),X),{targets:L,update(j,F,V,G){if(_(j),R(j,G),z(j,G),w.visible=j>850&&j<10690,w.scale.x=1+3.4*W(10140,10690,j),w.position.y=V%19-9.5,C.position.set(.22,-1.73+(j-5250)/102,-3.45),C.rotation.y=-.074,C.visible=Math.abs(j-5250)<810,C.visible)for(const[D]of X)a.add(C.localToWorld(D.clone()),[.18,.85,.88],.42,16);const $=1-W(9950,10909,j);M.position.set(0,-67*$,-38*$),M.visible=j>9960,u(j,G),m.update(F,G)}}}const Re=[.16,.67,1],pt=[.18,1,.87],Io=[.96,.31,.72];function Fo(v,l,a,r){const e=ke(v),t=we(251+r),n=r>=7,w=[Re,pt,Re,pt,Re,Io,Re][a],M=a===0||a===1?"JELLY":a===2?"COLONY":"",C=l(a===1?4422041:7783923,M+" GEL"+(a===1?" CTENO":""),.5,0,.85),_=l([6587567,4286082,5471641,8622234,3418411,8465468,11555134][a],a>=3&&a<=5?"ANIMAL":M,.28),R=l(new Ce(...w).convertSRGBToLinear(),M+(a===2?" PHOTOPHORE":""),.26,0,.87),z=l(a===2?8632275:10739178,a===1?"COMB JELLY":M+" FILAMENT",.18,0,a===1?.92:.54);R.side=xt,R.depthWrite=!1;const b=l(a===5?10432834:10538209,M+" ORGAN",.31,0,.64),P=[],y=[],I=[],O=[],x=[],g=[],m=[],u=[];function c(o,h,f,d){I.push([s(o,h,f),d])}function T(o,h,f,d,A){g.push(ve(o,h,f,d,d*.96,d*.71,n?9:20)),m.push(ve(o-.014,h,f+A*d*.4,d*.8,d*.81,d*.43,n?8:20)),P.push(ve(o-.023,h+d*.32,f+A*d*.807,d*.115,d*.115,d*.07,8))}if(a===0){let o=function(f,d){const A=f*Q,k=d*1.73,L=.81*i(k)*(1+.013*S(A*24)*d);return s(L*S(A),.58*S(k)+.023*S(A*24)*d*d,L*i(A))};const h=ee(e,J(n?72:144,n?18:38,o),C);h.renderOrder=3;for(let f=0;f<48;f++){const d=o(f/48,1),A=.32+t()**2*1.19,k=Array.from({length:27},(L,Y)=>{const X=Y/26;return d.clone().add(s(X*(.072*i(X*8+f)+.27),-X*A,.064*X*S(f+X*9)))});if(y.push(ie(k,.0032+t()*.0037,n?14:32,n?3:4)),I.push([d,.011+t()*.008]),f%6===0&&O.push(d),f%3===0){const L=Array.from({length:16},(Y,X)=>o(f/48+.019*i(X*.26),.09+X*.057).multiplyScalar(.92));P.push(ie(L,.0065,21,4))}}for(let f=0;f<4;f++){const d=Q*f/4;P.push(ie(Array.from({length:22},(A,k)=>{const L=-2.49+4.98*k/21;return s(.196+.135*S(L),.29+.045*S(L),.116*i(L)).applyAxisAngle(s(0,1,0),d)}),.043,28,8)),P.push(J(n?5:10,n?36:61,(A,k)=>{const L=d+(A-.5)*1.26+k*2.2,Y=.052+.114*i(Math.PI*k)+.035*i(52*k+4*A)*A;return s(Y*S(L)+.22*k*k,.32-k*(1.29+.11*i(d))+.036*i(k*55+3*A)*A,Y*i(L))}))}P.push(ve(0,.31,0,.143,.133,.147,18))}else if(a===1){const o=(h,f,d=.494)=>s(d*i(f)*S(h),.77*S(f),d*i(f)*i(h));ee(e,J(64,32,(h,f)=>o(h*Q,f*Math.PI,.489)),C);for(let h=0;h<8;h++){const f=h*Q/8;for(let d=0;d<57;d++){const A=.21+d*.047;y.push(J(4,1,(k,L)=>o(f+(k-.5)*.112,A+L*.042+.003*S(k*Math.PI*2))))}}}else if(a===2){const o=f=>s(f-3,.47*i(f*1.37)-.23*(f-3)+.23,.21*S(f*1.6)),h=[];P.push(ie(Array.from({length:62},(f,d)=>o(d*.1)),.024,96,6));for(let f=0;f<32;f++){const d=f*.186,A=o(d),k=f<9,L=f%2?1:-1,Y=k?2:3+Math.floor(t()*3);for(let j=0;j<Y;j++){const F=j*2.4+f,V=k?.189+t()*.092:.099+t()*.225,G=k?.088:.036+t()*.046;h.push(J(12,9,($,D)=>{const te=$*Q,ne=G*Math.pow(i(D*2.66),.62)*(1+.09*S(te*4));return A.clone().add(s(ne*S(te)+D*(k?.115:.117*S(F)),D*V*(k?L:-1),ne*i(te)+D*(k?(j-.5)*.24:.15*i(F))))})),k&&P.push(ie([A,A.clone().add(s(.052,V*.5*L,(j-.5)*.08)),A.clone().add(s(.115,V*L,(j-.5)*.24))],.012,8,4)),k||P.push(ie([A,A.clone().add(s(.052*S(F),-V*.39,.04*i(F))),A.clone().add(s(.121*S(F),-V*.95,.16*i(F)))],.013,7,4))}const X=A.clone().add(s(0,k?.084*L:-.117,.052));if(I.push([X,.021+t()*.021]),f%3===0&&O.push(X),!k)for(let j=0;j<3;j++){const F=.26+1.26*t()**1.61,V=Array.from({length:23},(G,$)=>{const D=$/22;return A.clone().add(s(.35*D*D+D*(.15*i(D*5+f)+j*.059),-F*D,.16*D*i(D*4+j+f)))});if(y.push(ie(V,.003+t()*.003,26,4)),!j)for(let G=6;G<20;G+=3){const $=V[G].clone().add(s(.055,-.076,.021));y.push(re(V[G],$,.006,.001,4))}}}ee(e,ce(h),C)}else if(a===3||a===4){let f=function(A,k){const L=Math.min(5,Math.floor(A*6)),Y=A*6-L,[X,j,F]=h[L].map((G,$)=>{const D=h[Math.max(0,L-1)][$],te=h[L+1][$],ne=h[Math.min(6,L+2)][$];return G+.5*Y*(te-D+Y*(2*D-5*G+4*te-ne+Y*(3*(G-te)+ne-D)))}),V=o?1-W(0,.29,A):0;return s(X+V*(.096*S(k)+.161*i(k)**2),j*S(k)+(o?-.057+.084*A:0),F*i(k))};const o=a===4,h=o?[[-.441,.24,.295],[-.345,.369,.33],[-.172,.438,.384],[.076,.42,.36],[.321,.294,.25],[.46,.129,.112],[.59,.058,.047]]:[[-.65,.043,.018],[-.51,.17,.115],[-.35,.2,.151],[-.14,.195,.147],[.16,.174,.115],[.45,.101,.071],[.68,.039,.036]];x.push(J(n?23:54,n?18:64,(A,k)=>f(A,k*Q)));const d=(A,k,L,Y)=>J(n?10:22,n?4:8,(X,j)=>A.clone().lerp(k,X).lerp(L,j*Math.sin(Math.PI*X)**.68).add(s(0,.009*i(X*47)*j,Y*j*i(X*3.14))));for(const A of[-1,1]){T(o?-.278:-.437,o?.166:.06,(o?.295:.107)*A,o?.04:.086,A),u.push(J(n?11:24,n?4:9,(L,Y)=>{const X=o?.567+.313*Y:.633+.34*Y;return s(X-(o?.137:.119)*Y*Y*(1-L)**2,A*L*((o?.066:.037)+Y**1.5*(o?.092:.188)),.01*i(44*L)*Y)}));const k=A*(o?.36:.136);if(u.push(d(s(-.12,.038,k),s(.24,-.073,k*.73),s(.39,-.195,k*1.34),.053*A)),!o)for(let L=0;L<13;L++){const Y=f(.124+L*.065,A*(2.22+.14*i(L*.9)));Y.z+=A*.008,I.push([Y,.015]),L%3===0&&A>0&&O.push(Y)}}if(u.push(d(s(o?.265:-.035,o?.25:.185,0),s(.54,.054,0),s(.49,o?.292:.37,0),.018)),o){const A=[s(-.24,.31,0),s(-.33,.521,0),s(-.571,.648,0),s(-.717,.527,0)];x.push(ie(A,.009,28)),c(...A[3].toArray(),.033),O.push(A[3]);const k=L=>f(0,L);ee(e,J(72,14,(L,Y)=>k(L*Q).lerp(s(-.121,-.033,0),Y)),l(2297362,"ANIMAL",.16)),x.push(ie(Array.from({length:65},(L,Y)=>k(Y*Q/64)),.026,94,6));for(let L=0;L<37;L++){const Y=L/37*Q,X=k(Y),j=X.clone().add(s(-.022,-S(Y)*(.056+.069*t()),-i(Y)*.066));P.push(re(X,j,.009,4e-4,5))}}}else if(a===5){x.push(ve(0,.31,0,.384,.61,.39,32));for(const h of[-1,1])y.push(ie([s(.25*h,.02,.16),s(.39*h,-.43,.31),s(.85*h,-1.23,.42),s(1.08*h,-1.86,.15)],.0032,26,4)),T(.247*h,.113,.234,.117,1),u.push(J(27,12,(f,d)=>{const A=i(f*Math.PI);return s(h*(.26+.452*d*A),.35+.364*f+.12*d*A,.08*i(f*4)+.104*d*A)}));const o=(h,f)=>{const d=h*Q,A=.31+f*(.134+.448*f)+.048*f*S(d*8);return s(S(d)*A,.072-f*(.87+.16*S(8*d)),i(d)*A)};u.push(J(128,28,o));for(let h=0;h<8;h++){const f=Array.from({length:16},(A,k)=>o(h/8,k/15)),d=f[15].clone().add(s(.08*S(h*.79),-.23,.08*i(h*.79)));f.push(d),x.push(ie(f,.024,23));for(let A=6;A<16;A++)P.push(re(f[A],f[A].clone().multiply(s(.88,1,.88)),.009,.002,5));O.push(d),I.push([d,.029])}}else{for(let o=0;o<9;o++){const h=o*.136-.52,f=.16-.025*(o-2)**2;x.push(ve(h,f,0,.169,.137-o*.009,.1)),y.push(ie([s(h,f,0),s(h-.16,f-.25,.07),s(h-.37,f-.37,0)],.013))}for(const o of[-1,1])y.push(ie([s(-.51,0,0),s(-1,.1,.21*o),s(-1.46,-.32,.47*o)],.008));O.push(s(-.62,0,0)),c(-.62,0,.07,.064)}g.length&&(ee(e,ce(g),l(7373950,"",.66)),ee(e,ce(m),l(395538,"",.78))),u.length&&ee(e,ce(u),l(a===5?8464442:7439251,"WEBBING",.34,a===5?.067:.026,.68)),I.length&&ye(e,new ht(1,n?6:12,n?4:8),R,I),y.length&&ee(e,ce(y),z),P.length&&ee(e,ce(P),b),x.length&&ee(e,ce(x),_);const p={value:0},N={value:0},q=a===3||a===4?`
   float tail=smoothstep(-.21,.98,p.x);
   float lateral=sin(stroke-p.x*4.7)*tail*(.12+.14*alarm);
   p.z+=lateral;
   p.x-=.052*tail*abs(lateral);
   norm.x+=cos(stroke-p.x*4.7)*tail*.29*norm.z;
 `:a===5?`
   float skirt=1.-smoothstep(-.85,.03,p.y);
   p.xz*=1.+skirt*(.13*sin(stroke+p.y*3.)-.32*alarm);
   p.z+=.19*skirt*sin(stroke*.61+p.y*3.);
   p.z+=.17*sin(stroke+abs(p.x)*1.77)*smoothstep(.31,.71,abs(p.x))*smoothstep(.04,.38,p.y);
 `:a===6?`
   float abdomen=smoothstep(-.19,.65,p.x);
   p.y-=abdomen*(alarm*.24+.044*cos(stroke));
   p.x-=abdomen*.19*alarm;
   p.z+=.08*sin(stroke-p.x*3.)*abdomen;
 `:"";return e.traverse(o=>{if(!o.material)return;const h=o.material;h.uniforms.stroke=p,h.uniforms.alarm=N,h.vertexShader=`uniform float stroke,alarm;
`+h.vertexShader.replace("float bell=sin(t*2.8+flex","float bell=sin(stroke+flex").replace("wp=(modelMatrix*vec4(p,1.)).xyz;",q+`
 wp=(modelMatrix*vec4(p,1.)).xyz;`),h.fragmentShader=h.fragmentShader.replace("float echo=sonar(wp);","float echo=.29*sonar(wp);")}),{root:e,tint:w,type:a,points:O,pulse:p,effort:N,light(o){C.uniforms.emit.value=o*(a===2?.69:.56),b.uniforms.emit.value=o*(a===0?.54:.42),R.uniforms.emit.value=o*(a===2?.94:a===0?1.34:1.36)+(a===4?.47:0),z.uniforms.emit.value=o*(a===2?.67:.41),_.uniforms.emit.value=o*(a===5?.32:.115)}}}function Ro(v,l,a,r){const e=[0,1,2,3,4,5,6,3,0,3,3,3].map((O,x)=>Fo(v,l.material,O,x)),t=[1280,107,1590,1070,2140,3130,3790,1380,870,1240,1270,1330],n=[-2.45,-4.27,-4.72,-3.2,-1.69,-.4,-1.8,3.1,4.2,.14,.86,-.51],w=[.65,0,.1,-.92,.15,.41,-.49,.22,.8,.27,.34,-.02],M=[],C=we(523);e.forEach((O,x)=>{const g=O.type,m=(.337+x*.618)%1;O.rate=[2.08,1.5,1.1,5.75,2.34,2.07,4.56][g]*(.84+m*.32),O.react=st(l,m,6.85,[.84,.58,.59,2.1,1.27,2.32,1.41][g],[.19,.27,.46,.05,.24,.14,.04][g],[.39,.24,.19,1.41,1.81,1.32,.83][g])});const _=Array.from({length:98},()=>s(C()-.5,C()-.5,C()-.5).normalize().multiplyScalar(C()**.56*.57));let R=10,z=s();function b(O,x=!1){O&&(x||(O.touched=!0),O.type===0&&r.note(730),(O.type===5||O.type===6)&&(R=0,z.copy(O.root.position),r.note(460)))}function P(O){M.length=0;for(let x=0;x<O;x++)M.push({pos:s(4.23+x*.31,-.35+.14*x+.5*i(x*.72),2),tint:x%3?Re:pt});for(const x of e)x.cycle=null,x.root.visible=!1;R=10}function y(O,x,g,m,u,c,T,p){const N=T.position,q=W(30,150,g)*(1-W(10100,10700,g));if(e.forEach((o,h)=>{const f=h===1;let d=f?0:Math.max(0,Math.round((g-t[h])/1360));const A=t[h]+d*1360,k=(g-A)/(f?24:102),L=o.root,Y=[6100,200,5050,2200,3820,4120,10060][o.type],X=1-W(Y-350,Y,g);if(L.visible=Math.abs(k)<7&&q>0&&X>0,!L.visible)return;o.cycle!==d&&Object.assign(o,{cycle:d,scare:0,attract:0,taken:!1,flashed:!1});const j=x*o.rate+h*2.73+d,F=(d%2?-1:1)*n[h]+(o.type===3?.92:.38)*i(j*.16+h),V=k+w[h]+.17*i(j*.46)+.081*S(j*.7+h);L.position.set(F,V,f?-.24:-.64-h%4*.74+.35*S(j*.12+h));const G=o.react(L.position,x,o.touched);o.pulse.value=G.stroke*o.rate,o.effort.value=G.energy;const $=Math.hypot(F-N.x,V-N.y),D=(m>.68||u>5.3)&&$<3.6;(D||o.touched)&&(o.scare=1.46+.17*(h%5)),o.touched=!1,o.scare=Math.max(0,o.scare-O);const te=!f&&$<3.85&&c<.24&&!o.scare&&!o.taken&&m<.57&&u<3.65;o.attract=tt(o.attract+O*(te?.64:-.79));let ne=W(0,1,o.attract);const E=(1-W(4.7,6.9,Math.abs(k)))*q*(.84+.16*i(x*1.94+h))*(1-.51*c)*(1-.72*W(0,.45,o.scare));if(L.position.add(G.offset),(o.type===0||o.type===5)&&(L.position.y+=.38*G.energy),L.position.lerp(N,ne*.69),f&&(L.position.z=-.24),L.position.z=Math.min(.11,L.position.z),L.rotation.set(.19*i(j*.17+h)+.21+.22*G.energy,.37*i(j*.18+h)+G.turn,.14*S(j*.21+h)+.23*G.energy),L.scale.setScalar((h>8?.41:o.type===3?.58:1)*(1-.76*ne)*(f?1:X)),o.light(f?0:E),o.type===4&&(L.rotation.y+=.35),o.type===5&&(L.rotation.z+=.79+.09*i(x*1.6)),o.taken){L.visible=!1;return}for(const B of o.points){let K=B.clone(),Z=.52;if(o.type===2){const H=x*.87+K.x*1.67;Z=.06+.85*(.5+.5*S(K.x*4.4-x*3.3+1.3*i(K.x*13)))**4,K.y+=.087*i(H),K.z+=.152*S(H*.79)+.066*i(x+K.y*3+K.x),K.x+=.117*i(x*1.14+K.y*2+K.x*.75)}else if(o.type===0){const H=i(o.pulse.value+1.7*K.y);K.x*=1+.075*H,K.z*=1+.075*H,K.y+=.065*H}a.add(L.localToWorld(K),o.tint,Z*E,o.type===4?52:21)}o.attract>=1&&(o.taken=!0,M.push({pos:L.position.clone(),tint:o.tint}),b(o,!0),r.note(660+55*(h%5))),!o.flashed&&(D||Math.abs(k)<.48&&c<.16)&&((o.type===5||o.type===6)&&(b(o,!0),O||(R=.94)),o.flashed=!0)}),R<3.4)for(const o of _){const h=o.clone().multiplyScalar(.12+R*1.61).add(z);h.y+=R*.41,a.add(h,Re,(1-R/3.4)*.57,21+R*23)}R+=O}function I(O,x,g,m,u){let c=g;M.forEach((T,p)=>{const{tint:N,pos:q}=T,o=tt((m-1-p*Math.min(.37,5/M.length))/2.7),h=u[Math.floor((p+.42)*u.length/M.length)],f=s(c.x+(p?.31:.84),c.y+(p?.09:.31),2+.26*S(x+p));p>8&&(f.x-=.23),p>14&&(f.y-=.09),f.y+=.1*i(x*1.6-p*.68),o>0&&(f.lerp(h,W(0,1,o)),f.y+=i(o*Math.PI)*(1.3+.65*i(p))),!O&&o===1?q.copy(h):q.lerp(f,1-Math.exp(-O*(o?6:8))),c=q,a.add(q,N,1.57,34),a.add(q,N,.46,83)})}return{reset:P,encounter:y,trail:I,animals:e,trigger:b,glints:M}}const Wo={200:`刚才还看得见红色。
我回头找了两次。
原来会先消失的，也有颜色。`,1e3:`把灯关掉以后，等了一会儿。
有东西慢慢亮起来。
它大概也在等我安静。`,4e3:`今年有几次，朋友问我好不好。
我写了很长一段，又删了。
现在想想，发个「不太好」就够了。`,10909:`到底了。
想了一路，也没想出明年会怎样。
倒是有点想给那个人回个电话。`};function Eo(v){const l=document.createElement("div");l.className="hide-in-immersive",l.style.cssText="position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 5px #000",l.innerHTML=`<div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));top:10%;font:400 12px/16px 'IBM Plex Mono',var(--mono);letter-spacing:.16em;color:#4D6BFE;transition:opacity .65s"></div>
 <div style="position:absolute;left:max(calc(6 * var(--vw, 1vw)),var(--safe-left));bottom:calc(6% + var(--safe-bottom));opacity:0;transition:opacity .85s;max-width:calc(84 * var(--vw, 1vw))">
 <div style="font:400 12px/32px var(--sans);cursor:pointer;color:#abb3c1;width:max-content"></div>
 <div style="font:400 15px/1.78 var(--serif);white-space:pre-line;letter-spacing:.04em;color:#e2e7f0;transition:opacity .6s,transform .6s"></div></div>
 <div style="position:absolute;top:10%;right:max(calc(6 * var(--vw, 1vw)),var(--safe-right));font:400 11px/16px var(--sans);letter-spacing:.08em;color:#a9b7c7;transition:opacity .9s"></div>
 <div style="position:absolute;bottom:15%;width:100%;text-align:center;font:400 12px/1.6 var(--sans);letter-spacing:.08em;color:#c5cfda;opacity:0;transition:opacity .8s"></div>`,v.ui.append(l);const[a,r,e,t]=l.children,[n,w]=r.children;let M=0,C=0,_=0,R=0,z=!1,b=-1,P=0;function y(){w.style.opacity=+z,w.style.transform=z?"none":"translateY(5px)",w.style.display=z?"block":"none"}n.onclick=()=>{z=!z,_=z?17:5,y()};function I(x,g){M=8,_=0,P=x,z=!1,y(),n.textContent="已深度思考（用时 "+Math.max(1,Math.round(g))+" 秒）",w.textContent=Wo[x],e.textContent=x===10909?"奋斗者号　2020.11.10":""}function O(x,g=5){t.textContent=x,C=g}return{think:I,tell:O,reset(){M=C=_=R=0,P=0},update(x,g,m){M-=x,C-=x,_-=x,R+=x;const u=Math.round(g);u!==b&&(b=u,R=0,a.textContent="−"+String(u).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" m"),a.style.opacity=m?R>6&&u!==10909?.36:1:0;const c=m&&(M>0||_>0);r.style.opacity=+c,n.style.pointerEvents=c?"auto":"none",e.style.opacity=+(c&&P===10909),t.style.opacity=+(m&&C>0&&!(c&&z))}}}function Vo(v,l,a,r){const{canvas:e}=v,t=new Map;let n=null,w=!1,M=0,C=0;function _(y){!l()||y.button>0||y.clientX>innerWidth-v.reserved.r&&y.clientY>innerHeight-v.reserved.r||(t.set(y.pointerId,{x:y.clientX,start:y.clientX,y:y.clientY,time:y.timeStamp,moved:!1}),t.size===2&&(w=!0,n=null,C=0),e.hasPointerCapture(y.pointerId)===!1&&y.isTrusted&&e.setPointerCapture(y.pointerId))}function R(y){const I=t.get(y.pointerId);!I||w||(Math.hypot(y.clientX-I.start,y.clientY-I.y)>7&&(I.moved=!0),I.moved&&(M+=(y.clientX-I.x)*13/innerWidth),I.x=y.clientX)}function z(){t.clear(),w=!1,C=0,n=null,M=0}function b(y){const I=t.get(y.pointerId);I&&(t.delete(y.pointerId),w?(t.size===1&&y.timeStamp-I.time<370&&r(),t.size||(w=!1)):!I.moved&&y.timeStamp-I.time<300&&(n&&y.timeStamp-n.timeStamp<330?(n=null,r()):n=y),C=0)}const P={pointerdown:_,pointermove:R,pointerup:b,pointercancel:z,lostpointercapture:y=>{t.has(y.pointerId)&&z()}};for(const[y,I]of Object.entries(P))e.addEventListener(y,I);return{cancel:z,dispose(){for(const[y,I]of Object.entries(P))e.removeEventListener(y,I)},read(y){n&&performance.now()-n.timeStamp>335&&(a(n.clientX,n.clientY),n=null),C=t.size===1&&!w&&![...t.values()][0].moved?C+y:0;const O=M;return M=0,{change:O,hold:Math.max(0,C-.21)}}}}function Bo(v){let l,a,r,e,t,n,w,M,C,_,R,z;const b=[],P=new Set;function y(c,T=1){const p=l.createGain();return p.gain.value=T,p.connect(c),b.push(p),p}function I(c){return P.add(c),c.onended=()=>{P.delete(c),c.disconnect()},c}function O(){if(l||!v.unlocked)return;l=v.context,_=y(v.bus("ambience")),C=y(v.bus("music")),M=y(v.bus("sfx")),n=l.createDelay(3),n.delayTime.value=1.32,b.push(n),w=y(n,.49),n.connect(C);const c=l.createBiquadFilter();c.frequency.value=640,b.push(c),n.connect(c),c.connect(y(n,.56));const T=l.createBuffer(1,l.sampleRate*7,l.sampleRate),p=T.getChannelData(0);let N=0;for(let h=0;h<p.length;h++)N=.67*N+.33*(Math.random()-.5),p[h]=N;const q=I(l.createBufferSource());q.buffer=T,q.loop=!0,r=l.createBiquadFilter(),r.frequency.value=1540,b.push(r),a=y(_,0),q.connect(r).connect(a),q.start(),e=y(_,0),t=I(l.createOscillator()),t.type="triangle",t.connect(e),t.start();const o=I(l.createBufferSource());o.buffer=T,o.loop=!0,o.playbackRate.value=.83,z=l.createBiquadFilter(),z.type="bandpass",z.Q.value=.8,z.frequency.value=300,b.push(z),R=y(M,0),o.connect(z).connect(R),o.start()}function x(c,T,p,N,q=0,o=.016,h=!1){if(!l)return;const f=I(l.createOscillator()),d=l.createGain(),A=l.currentTime+q;f.frequency.setValueAtTime(c,A),f.frequency.exponentialRampToValueAtTime(T,A+p*.82),d.gain.setValueAtTime(1e-5,A),d.gain.linearRampToValueAtTime(N,A+o),d.gain.exponentialRampToValueAtTime(1e-5,A+p),f.connect(d),d.connect(h?C:M),d.connect(w),f.start(A),f.stop(A+p+.03)}function g(c=1){for(const[T,p,N,q]of[[0,109,71,5.8],[2.68,73,135,5.1],[6.5,117,94,6.5]])for(const[o,h]of[[1,.102],[2.011,.046],[3.025,.029],[5.01,.008]])x(p*o,N*o,q,h*c,T,.68+o*.09,!0)}let m=0;function u(c,T,p,N=0){if(O(),!l)return;const q=l.currentTime;r.frequency.setTargetAtTime(2120-1940*T,q,.14),a.gain.setTargetAtTime((.28-.12*T)*(.78+.2*Math.sin(c*1.22)+.13*Math.cos(c*.61)),q,.23),e.gain.setTargetAtTime((.004+.026*p+.02*N)*T,q,.15),t.frequency.setTargetAtTime(48+p*34+N*22+1.2*Math.sin(c*11),q,.13),!(q<m)&&(R.gain.setTargetAtTime(.62*N*N*T,q,.08),z.frequency.setTargetAtTime(260+900*N,q,.1))}return{update:u,whale:g,note(c){x(c,c*1.001,1.2,.024),x(c*2.01,c*2,1.5,.006)},ping(){x(1060,822,2.33,.072),x(533,412,1.84,.03)},impact(){if(!l)return;const c=l.currentTime;x(117,31,2.64,.25,0,.054),z.frequency.cancelScheduledValues(c),z.frequency.setValueAtTime(860,c),z.frequency.exponentialRampToValueAtTime(169,c+1.64),R.gain.cancelScheduledValues(c),R.gain.setValueAtTime(.001,c),R.gain.linearRampToValueAtTime(1.2,c+.12),R.gain.exponentialRampToValueAtTime(.001,c+2.72),m=c+2.74},dip(){x(147,36,2.2,.18,0,.09)},pause(c){if(l)for(const T of[_,M,C])T.gain.setTargetAtTime(+!c,l.currentTime,.05)},dispose(){for(const c of P)c.stop(),c.disconnect();for(const c of b)c.disconnect()}}}const At=`
uniform sampler2D noiseMap;
uniform float t, depthM, surface, wet, lamp, pulse, drift, ending, scalePx, breachAge, pilot;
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
`,Pt=`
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
`,Go=`
varying vec3 ray;
void main(){
 vec3 rd=normalize(ray);
 vec3 c=sea(rd);
 if(depthM>9250.){
   float k=smoothstep(9250.,10090.,depthM)*(1.-.59*smoothstep(.17,.95,ending));
   float well=exp(-5.8*pow(abs(rd.x-.071-.24*rd.y),1.63))*smoothstep(-.64,.64,rd.y);
   float ca=fb(rd.xy*vec2(19.,5.)+t*vec2(.063,-.106));
   vec3 deep=vec3(.002,.088,.34)+vec3(.007,.267,.32)*(.12+ca*.63);
   c+=k*(deep+vec3(.039,.68,.86)*well*(.48+ca*.82));
 }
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
`,at=`
vec3 cycloid(vec2 p,vec2 dir,float height,float omega) {
 float angle=dot(p,dir)+t*omega;
 return height*vec3(sin(angle),cos(angle)*dir);
}
vec3 swellAt(vec2 p){
 vec3 s=cycloid(p,vec2(.287,.43),.198,1.94)+cycloid(p,vec2(-.21,.86),.092,2.57)
       +cycloid(p,vec2(1.04,.63),.057,3.28)+cycloid(p,vec2(.51,-1.59),.035,-3.66)
       +cycloid(p,vec2(-1.28,1.91),.021,4.16);
 if(breachAge>3.27&&breachAge<8.2){
   float q=breachAge-3.28;
   vec2 delta=(p-vec2(-4.38-q*.79,-11.6))*vec2(.61,1.);
   float d=length(delta),crest=d-2.1-3.4*q;
   float w=.45*smoothstep(.0,.56,q)*(1.-smoothstep(.68,4.88,q))*exp(-.22*crest*crest);
   float grad=-w*(1.74*sin(1.74*crest)+.44*crest*cos(1.74*crest));
   s+=vec3(w*cos(1.74*crest),grad*delta*vec2(.61,1.)/max(.02,d));
 }
 return s;
}
`,Yo=at+`
varying vec3 wp;
void main(){
 vec3 p=position;
 p.y=surface+swellAt(p.xz).x;
 wp=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Do=at+`
uniform sampler2D behind;
varying vec3 wp;
float ripple(vec2 p){
 float a=n(p+vec2(-t*.52,t*.87));
 return .69*a+.31*n(p*2.1+vec2(t*.68,a*1.69));
}
void main(){
 vec3 rd=normalize(wp-cameraPosition);
 float d=length(wp-cameraPosition);
 vec2 p=mat2(.94,-.342,.342,.94)*wp.xz*vec2(2.7,5.55);
 float w=ripple(p);
 float footprint=length(fwidth(wp.xz));
 float crisp=1.-smoothstep(.068,1.39,footprint);
 vec2 slope=(w-vec2(ripple(p+vec2(.17,0)),ripple(p+vec2(0,.17))))*vec2(.62,.87);
 vec3 tide=swellAt(wp.xz);
 float detail=n(wp.xz*vec2(14.,33.)+vec2(-.61*t,t*2.1)+w);
 vec2 gust=vec2(detail-.5,w-.5)*.132;
 vec2 lateral=-tide.yz*(1.-smoothstep(.28,3.,footprint))+(slope+gust*crisp)*crisp;
 vec3 N=normalize(vec3(lateral.x,1.,lateral.y));
 vec3 refl=reflect(rd,N);
 float cosI=abs(dot(rd,N));
 float F=.021+.979*pow(1.-cosI,5.);
 vec2 uv=gl_FragCoord.xy/viewport;
 vec3 trans=texture2D(behind,clamp(uv+N.xz*vec2(.032,.064),.001,.999)).rgb;
 vec3 c;
 if(cameraPosition.y>surface){
  // 粗糙水面反射整片夜空。只把月盘所在的窄角域当作亮光源，远处短波按像素尺寸积分。
  float y=max(0.,refl.y);
  vec3 skyCol=mix(vec3(.255,.373,.473),vec3(.04,.084,.144),1.-exp(-y*5.3));
  float cloud=n(refl.xz*6.+t*.08+wp.xz*.17);
  skyCol*=.84+.24*cloud;
  vec3 halfLight=normalize(moon-rd);
  float rough=.049+.062*(1.-crisp);
  float g=1.-max(dot(N,halfLight),.0);
  float spec=pow(rough*rough/(rough*rough+2.*g),2.);
  float lane=exp(-24.*pow(abs(rd.x-moon.x),1.64));
  float shade=smoothstep(-.07,.105,cosI);
  vec3 deep=mix(vec3(.008,.044,.065),trans*vec3(.32,.62,.82),.25);
  c=mix(deep,skyCol,.26+.55*F)*(.47+.53*shade);
  c+=vec3(.64,.84,1.)*lane*shade*(spec*(1.28+2.71*crisp)+.047+.029*cloud);
  float foam=smoothstep(.23,.38,tide.x+.115*(detail-.5))*smoothstep(.46,.75,w);
  c+=vec3(.31,.42,.48)*foam*crisp;
  vec2 delta=wp.xz-source.xz;
  c+=vec3(1.,.46,.12)*exp(-abs(delta.x)*2.3-abs(delta.y)*.73)*(.13+w*.52);
  c=mix(c,vec3(.29,.438,.56),smoothstep(27.,134.,d));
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
`,gt=`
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
 // 游泳时沿尾柄传递推力。破水时用三段相接的脊柱弧，尾叶最后跟上肩部的翻转。
 float x=p.x+flex;
 float k=smoothstep(-1.2,7.6,x);
 float bout=.45+.55*smoothstep(-.35,.55,sin(t*.37+1.));
 float phase=t*1.24+.9*sin(t*.37)-x*.5;
 float bend=(.012+k*k*1.75)*bout;
 float head=(1.-smoothstep(-7.,-2.,x))*.09*bout;
 float pop=smoothstep(.39,1.25,breachAge)*(1.-smoothstep(4.06,5.67,breachAge));
 p.y+=(bend*sin(phase)-head*sin(phase+.6))*(1.-pop);
 p.z+=(.05+.36*k*k)*sin(.61*t-.38*x)*(1.-pop);
 norm.x+=.42*bend*cos(phase)*norm.y*(1.-pop);
 if(pop>.001){
   float arch=smoothstep(1.03,2.63,breachAge)*(1.-smoothstep(3.,4.39,breachAge));
   float kick=sin((breachAge-2.4)*3.17-.28*x);
   float twist=pop*(.32*arch+.16*kick)*smoothstep(-2.,6.,x);
   mat2 twistFrame=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
   p.yz=twistFrame*p.yz;norm.yz=twistFrame*norm.yz;
   // 各关节由尾向头求值，使旋转留在父关节的局部坐标系内。
   vec3 joint=vec3(4.62,.31,-3.25);
   vec3 curve=pop*vec3(.38*kick+.32*arch,-.42*arch-.21*kick,-.27*arch+.07*kick);
   for(int i=0;i<3;i++){
     float arm=x-joint[i],a=curve[i]*smoothstep(-1.56,1.54,arm);
     mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
     vec2 off=vec2(joint[i]-flex,0.);
     p.xy=off+R*(p.xy-off);norm.xy=R*norm.xy;
   }
 }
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
 #ifdef PEEL
 // 从蒙皮后的下颌、腋窝和体侧剥离。上缘仍贴体，下缘按重力与风向分散。
 float slip=tex.y;
 float start=1.06+.83*tex.x;
 float fade=smoothstep(.0,.51,breachAge-start)*(1.-smoothstep(.83,1.78,breachAge-start));
 float flick=n(vec2(tex.x*78.,t*.26));
 float sheet=max(.001,fade)*(.43+1.34*flick+.52*sin(17.*tex.x+1.5*t));
 float life=slip*sheet;
 wp.y-=life*(1.+life*.63);
 wp.x+=slip*.126+.41*life*life+.29*flick*slip;
 wp.z+=slip*(.15+.53*flick)+n(tex*13.+t*.28)*slip*.075;
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Uo=at+`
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
 // 斑纹按展开的鲸皮着色，明暗两簇大小不同，颅顶基本纯色。
 float ventral=-cos(tex.y*TAU);
 vec2 st=vec2(local.x,tex.y*8.21);
 float haze=fb(st*1.68+.65*mottled);
 float clouds=fb(st*vec2(4.4,6.7)+1.45*haze);
 float islands=fb(st*vec2(10.1,13.3)+clouds*.91);
 float spots=smoothstep(.42,.67,.36*islands+.64*clouds+.32*(haze-.5));
 float freckles=smoothstep(.58,.81,islands);
 float belly=smoothstep(.18,.91,ventral+.26*(clouds-.5));
 float macule=smoothstep(-6.66,-3.38,local.x)*(1.-.45*belly);
 base=mix(vec3(.235,.307,.365),vec3(.51,.623,.685),(.78*spots+.16*freckles)*macule);
 base=mix(base,vec3(.63,.68,.681),belly*.95);
 base+=.072*(fine-.5)+.11*(mottled-.5)+.088*(haze-.5);
 float phase=tex.y*TAU*106.+.67*sin(local.x*.89)+.29*haze;
 float throat=(1.-smoothstep(.36,.66,tex.x))*smoothstep(.19,.42,ventral);
 float groove=pow(.5+.5*sin(phase),5.)*throat*(1.-smoothstep(1.5,5.4,fwidth(phase)));
 float abrasion=fb(p*vec2(6.,26.));
 base*=1.-.25*groove;
 vec3 pores=texture2D(noiseMap,p*.26).rgb-.5;
 N=normalize(N+pores*.052+vec3(fine-.5,abrasion-.5,mottled-.5)*.058);
 spec*=.64+.42*abrasion;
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
 float socket=length((local.xy-vec2(-3.68,-.222))*vec2(.63,1.43));
 float occlusion=.37*exp(-3.*length((local.xy-vec2(-2.36,-.38))*vec2(.86,1.52)))+
 .61*exp(-5.82*socket);
 c*=1.-occlusion-.082*groove;
 #endif
 #ifdef WHALE
 if(wet<1.){
   // 湿皮的反射跟视线与环境相对位置走。高光是天光带和月亮的像，侧身没有均匀描边。
   vec3 R=reflect(-V,N);
   float y=wp.y-surface-swellAt(wp.xz).x;
   float level=1.-smoothstep(-.065,.156,y);
   float fres=.038+.93*pow(1.-sat(dot(V,N)),4.52);
   float softSky=smoothstep(-.17,.55,R.y);
   vec3 coolSky=mix(vec3(.032,.087,.116),vec3(.28,.397,.505),softSky);
   coolSky+=vec3(.38,.47,.54)*exp(-14.*abs(R.y-.14))*(.59+.41*mottled);
   float dotMoon=max(.0,dot(R,normalize(vec3(-.295,.175,-1.))));
   float lunar=.72*pow(dotMoon,34.)+1.83*pow(dotMoon,144.);
   vec3 glitter=coolSky*fres+vec3(.74,.87,1.)*lunar*spec;
   float strip=smoothstep(.63,.87,fb(vec2(wp.x*18.,wp.y*4.7+t*5.31)+1.67*mottled));
   float slip=smoothstep(.79,1.81,breachAge)*(1.-smoothstep(2.83,3.65,breachAge));
   vec3 moonlit=base*(.18+.66*sat(dot(N,normalize(vec3(-.34,.86,.24)))))*vec3(.61,.8,.94);
   c=mix(moonlit+glitter+(.31*strip*slip)*vec3(.63,.78,.86),c,wet);
   c+=vec3(.46,.62,.75)*(1.-wet)*level*sat(.33+fine)*smoothstep(-.23,-.03,y);
 }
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
 #if defined(GEL) || defined(ANIMAL) || defined(COLONY) || defined(FILAMENT) || defined(ROCK)
 float depthTint=smoothstep(380.,1200.,depthM)*(1.-smoothstep(9900.,10840.,depthM));
 float moonRim=pow(1.-sat(abs(dot(N,V))),2.);
 c+=depthTint*vec3(.046,.21,.29)*(.32+.49*moonRim+.27*sat(N.y))*sqrt(base+.019);
 #endif
 #if defined(PAINT) || defined(METAL)
 c+=vec3(.047,.35,.51)*ending*(.1+sat(N.y+.22)*.54+rim*.53);
 #endif
 vec3 fog=exp(-max(d-6.,.0)*vec3(.117,.055,.043)*wet);
 c=mix(sea(-V),c,fog)+light*(.55+.45*fog);
 gl_FragColor=vec4(film(c),a);
}
`;function Xo(v,l){const a=we(123),r=Uint8Array.from({length:256*256*4},()=>a()*256),e=new Zt(r,256,256);e.wrapS=e.wrapT=Qt,e.magFilter=e.minFilter=wt,e.needsUpdate=!0;const t=v.quality==="low",n={};for(const[c,T]of Object.entries({t:0,depthM:0,wet:0,lamp:0,pulse:-10,surface:0,drift:0,ending:0,pilot:0,breachAge:-1,source:s(),axis:s(),origin:s(),vent:s(),noiseMap:e,scalePx:1,viewport:new $t,behind:null}))n[c]={value:T};function w(c,T,p={}){return new so({uniforms:{...n},vertexShader:At+c,fragmentShader:At+T,side:Tt,...p})}function M(c,T="",p=.26,N=0,q=1){const o={TAU:"6.2831853"};T.split(" ").filter(Boolean).forEach(f=>o[f]=1);const h=w(gt,Uo,{defines:o,transparent:q<1,depthWrite:q>=1});for(const[f,d]of Object.entries({dye:new Ce(c).convertLinearToSRGB(),gloss:p,emit:N,opacity:q,flex:0}))h.uniforms[f]={value:d};return h.forceSinglePass=!0,h}const C=ee(l,new qe(2,2),w(`
 varying vec3 ray;
 void main(){
 vec2 p=position.xy;
 ray=vec3(p.x/projectionMatrix[0][0],p.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
 gl_Position=vec4(p,1.,1.);
 }`,Pt+Go,{depthWrite:!1}));C.frustumCulled=!1,C.renderOrder=-100;const _=new ft,R=new qe(2,2,t?124:200,t?116:178),z=R.attributes.position;for(let c=0;c<z.count;c++){const T=z.getX(c),p=z.getY(c);z.setXYZ(c,T*(17+120*T**4),0,12-p*(19+162*p**4))}const b=ee(_,R,w(Yo,Pt+Do));b.frustumCulled=!1;const P=new ft,y=new Jt(-1,1,1,-1,0,1),I=ee(P,new qe(2,2),w(`varying vec2 st;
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
 vec2 uv=st;
 if(wet>.001){
   vec2 wav=vec2(n(st*vec2(7.,13.)+vec2(t*.19,-t*.29)),n(st*vec2(13.,6.)-vec2(.22,.15)*t))-.5;
   uv+=wet*wav*vec2(.0024,.0041);
 }
 vec3 c=texture2D(frame,uv).rgb;
 if(wet>.001){
    vec4 ray4=invProj*vec4(uv*2.-1.,1.,1.);
    vec3 rd=normalize(mat3(eyeToWorld)*ray4.xyz);
    vec4 d4=invProj*vec4(uv*2.-1.,texture2D(zBuffer,uv).r*2.-1.,1.);
    float path=min(69.,length(d4.xyz)/max(.00001,d4.w));
    float glow=smoothstep(9760.,10880.,depthM)*(.49+.67*ending);
    float column=(.17+.83*smoothstep(-.86,.88,rd.y));
    float haze=(1.-exp(-path*.055))*wet;
    float lift=.37+.16*sun().b+.62*glow;
    float proj=(rd.x-.24)/(1.37-rd.y)+.019*sin(rd.y*3.1+.23*t);
    float shaft=fb(vec2(proj*26.+.17*t,t*.093))+.33*n(vec2(proj*112.-t*.16,t*.13));
    float rays=smoothstep(.27,1.,shaft)*smoothstep(-.64,.78,rd.y);
    vec3 wash=vec3(.017,.117,.197)*column+vec3(.014,.096,.134)*rays;
    c=c*(1.-haze*vec3(.17,.073,.029))+wash*haze*lift;
    float inlet=smoothstep(9400.,10160.,depthM)*(.88-.58*smoothstep(.26,.98,ending));
    float key=exp(-4.7*abs(rd.x-.13*rd.y))*smoothstep(-.53,.69,rd.y);
    vec3 veil=vec3(.016,.251,.56)+vec3(.069,.47,.45)*key;
    c=mix(c,veil,inlet*haze*.46);
    c+=inlet*(.035+key*.136)*vec3(.11,.73,.95)*(.55+.63*shaft);
    c+=vec3(.009,.029,.056)*wet*(1.-sun().b);
 }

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
 if(pilot>.001){
    // Outer seal and glass of the observation port; preserve the full centre.
    vec2 a=abs(2.*st-1.);
    float r=length(a*vec2(.827,.753));
    float rim=smoothstep(.91,1.013,r);
    float spec=exp(-abs(r-.997)*393.)+.47*exp(-abs(r-1.035)*225.);
    float light=.14+.68*st.y+.16*ending;
    vec3 bronze=vec3(.023,.049,.061)*light+spec*vec3(.29,.46,.51)*light;
    c*=1.-.51*rim*pilot;
    c+=vec3(.039,.082,.09)*pow(max(0.,1.-abs(r-.943)),90.)*pilot*light;
    c=mix(c,bronze,pilot*smoothstep(.989,.995,r));
 }
 gl_FragColor=vec4(c,1.);
 }`,{defines:t?{LOW:1}:{}})),O=new eo(1,1,{samples:0});O.depthTexture=new to(1,1,oo),Object.assign(I.material.uniforms,{frame:{value:O.texture},zBuffer:{value:O.depthTexture},eyeToWorld:{value:null},invProj:{value:null}});const x=v.renderer,g={calls:0,triangles:0};function m(){var p;const{width:c,height:T}=x.domElement;O.setSize(c,T),n.viewport.value.set(c,T),n.scalePx.value=x.getPixelRatio(),(p=n.behind.value)==null||p.dispose(),n.behind.value=new ao(c,T),n.behind.value.magFilter=n.behind.value.minFilter=wt}function u(c){const T=x.getRenderTarget(),p=x.autoClear;x.setRenderTarget(O),x.render(l,c),g.calls=x.info.render.calls+1,g.triangles=x.info.render.triangles+2,n.surface.value<27&&(x.copyFramebufferToTexture(n.behind.value),x.autoClear=!1,x.render(_,c),g.calls+=x.info.render.calls,g.triangles+=x.info.render.triangles,x.autoClear=p),I.material.uniforms.eyeToWorld.value=c.matrixWorld,I.material.uniforms.invProj.value=c.projectionMatrixInverse,x.setRenderTarget(T),x.render(P,y)}return{u:n,material:M,shader:w,draw:u,resize:m,metrics:g,dispose(){const c=new Set([O,e,n.behind.value]);for(const T of[l,_,P])T.traverse(p=>{p.isInstancedMesh&&c.add(p),p.geometry&&c.add(p.geometry),p.material&&c.add(p.material)});c.forEach(T=>T==null?void 0:T.dispose())}}}const Ue=s(),Je=s(),lt=s();function Ho(v,l,a,r,{t:e,entry:t,depth:n,move:w,lean:M,finish:C,side:_,quiet:R,portrait:z}){const b=R?0:1,P=W(10340,10909,n),y=W(.8,9.7,C),I=W(2,10,C),O=W(.38,7.72,C),x=W(.55,.99,t),g=x*(1-_)*(1-W(.19,1.96,C)),m=b*(.096*i(.74*e)+.038*i(1.33*e)),u=w*.59*(1-P),c=b*i(e*.283),T=8.6+.47*S(.21*e)*b+z*3;Ue.set(u+.24*c,-.05+m-.44*P,T),Je.set(u*1.5-1.37*(1-P)+M*.63,-.64+m*.37+.77*S(.28*e)*b*(1-P),-3.58);const p=_*(1-P);Ue.lerp(lt.set(-1.6+.87*c,1.58+m,11.8+z*6),p),Je.lerp(lt.set(.23+u*.57,-.47,-1.6),p),v.position.lerp(Ue,x),l.lerp(Je,x);const N=54+z*18;if(v.fov+=(N-v.fov)*x,C>0){const o=b*(.22*i(C*.196-.61)+.051*i(C*.41)),h=45.7+z*9.5+b*1.06*S(C*.34);v.position.x+=b*1.5*i(Math.PI*y),v.position.x+=(h*i(o)-v.position.x)*y,v.position.z+=(h*S(o)-3.6-v.position.z)*y,v.position.y+=(10.06+b*.54*i(C*.41)-v.position.y)*I,l.y+=(14.02-l.y)*O,l.y+=2.04*i(Math.PI*O),l.z-=.94*i(Math.PI*O);const f=28.65/(Math.tan(N*Math.PI/360)*v.aspect);v.position.z+=Math.max(0,f-h)*y}const q=x*(1-p)*(1-W(.36,2.03,C));return a.visible=q<.82,r.pilot.value=g,q>0&&(r.source.value.lerp(Ue.add(lt.set(.16,-.73,-.52)),q),r.axis.value.lerp(Je.sub(Ue).normalize(),q).normalize()),b*x*(.009*i(e*.62)-M*.036)*(1-y)}function Ko(v,l,a){const r=J(a?108:198,a?10:19,n=>{const w=v.body(.043+.56*n,.354+.047*i(5.73*n)+.029*i(21.8*n));return w.z+=.031,w}),e=l.shader(gt,`
    varying vec2 tex;
    varying vec3 wp;
    void main(){
      float x=tex.x,drop=tex.y;
      float age=breachAge-1.06-.83*x;
      float k=smoothstep(0.,.34,age)*(1.-smoothstep(.82,1.73,age));
      float flow=sqrt(drop+.016)-age*1.13;
      float seam=fb(vec2(x*34.,flow*3.45));
      float fiber=n(vec2(x*236.,flow*12.)+seam);
      float grit=fb(vec2(x*92.,flow*29.));
      float sparkle=n(vec2(x*465.,flow*96.));
      float holes=fb(vec2(x*58.+seam*3.,flow*13.));
      float mask=smoothstep(.25,.67,.43*seam+.23*fiber+.34*grit+.16*sparkle-.26*drop);
      float breakup=smoothstep(.12,.53,holes+.14*seam-.18*drop);
      float alpha=mask*k*breakup*smoothstep(.0,.047,drop)*(1.-smoothstep(.56,1.,drop));
      if(alpha<.065||wp.y<surface-.2)discard;
      float shine=smoothstep(.48,.85,.52*fiber+.48*sparkle);
      vec3 color=mix(vec3(.14,.26,.34),vec3(.81,.92,.98),.34*seam+.18*grit+shine*.72);
      gl_FragColor=vec4(color,alpha*(.31+.63*fiber));
    }`,{defines:{WHALE:1,PEEL:1},transparent:!0,depthWrite:!0});e.uniforms.flex={value:0},e.forceSinglePass=!0;const t=ee(v.root,r,e);return t.frustumCulled=!1,t.renderOrder=4,t.visible=!1,t}function ot(v,l){const a=v.x,r=W(1.03,2.63,l)*(1-W(3,4.39,l)),e=i((l-2.4)*3.17-.28*a),t=new _t;v.applyEuler(t.set((.32*r+.16*e)*W(-2,6,a),0,0));const n=[4.62,.31,-3.25],w=[.38*e+.32*r,-.42*r-.21*e,-.27*r+.07*e];for(let M=0;M<3;M++)v.x-=n[M],v.applyEuler(t.set(0,0,w[M]*W(-1.56,1.54,a-n[M]))),v.x+=n[M];return v.applyEuler(Nt(l,t)),v.add(jt(l,s()))}function Zo(v,l,a,r){const e=we(673),t=[],n=[],w=[];for(let R=0;R<(r?190:442);R++){const z=e()*.53+.028,b=1.15+z*1.31+e()*1.29,P=l.body(z,.17+e()*.31),y=ot(P.clone(),b);if(y.y<-1.72)continue;const I=ot(P,b+.043).sub(y).multiplyScalar(.8/.043),O=e();for(let x=0;x<(r?8:17);x++){const g=x/17,m=.103*e();t.push(y.x+I.x*m+.087*e(),y.y+I.y*m,y.z+.032+e()*.045),n.push(I.x+.85*g+.33*e(),I.y-.2-.75*e(),.38+.98*g+.63*O),w.push(b+m,e(),O)}}const M=new Te;for(const[R,z]of Object.entries({position:t,velocity:n,eventData:w}))M.setAttribute(R,new Ae(z,3));const C=a.shader(`
    attribute vec3 velocity,eventData;
    varying float opacity;
    void main(){
      float m=eventData.y,q=breachAge-eventData.x;
      if(q<=0.||q>=.88){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
      float t0=max(0.,q);
      vec3 a=position+velocity*vec3((1.-exp(-t0*1.74))*.575,t0,t0);
      a.y-=4.905*t0*t0;
      opacity=smoothstep(.0,.043,q)*(1.-smoothstep(.43,.88,q))*smoothstep(surface-.15,surface+.12,a.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(a,1.);
      gl_PointSize=(.58+2.35*m*m)*scalePx*18./max(3.,gl_Position.w);
    }`,`
    varying float opacity;
    void main(){
      vec2 q=(gl_PointCoord-.5)*vec2(1.18,.8);
      float alpha=(1.-smoothstep(.05,.5,length(q)))*opacity;
      if(alpha<.075)discard;
      gl_FragColor=vec4(.75,.9,1.,alpha*.94);
    }`,{transparent:!0,depthWrite:!0}),_=new We(M,C);return v.add(_),_.frustumCulled=!1,_.renderOrder=6,_}function Nt(v,l){const a=.285+.103*W(1.05,1.93,v)-.966*W(1.74,3.74,v),r=-.195+.348*W(1.32,3.72,v),e=-.472-.096*W(1.02,1.93,v)+.733*W(2.09,3.66,v)-.126*W(3.65,4.26,v);return l.set(a,r,e,"YZX")}function jt(v,l){const a=(v-2.54)*.763;return l.set(1.4-3.83*(v-2.54),-1.71+2.19-4.905*a*a,-11.9+.63*(v-2.54))}function Qo(v,l,a){const r=J(a?78:126,a?44:86,(n,w)=>{const M=v.body(.049+.567*n,.028+.398*w);return M.y*=1.009,M.z*=1.009,M}),e=l.shader(gt,`
    varying vec3 wp,wn,local;
    varying vec2 tex;
    void main(){
      float side=1.-tex.y;
      float age=breachAge-1.06-tex.x*1.34;
      float amount=smoothstep(.0,.25,age)*(1.-smoothstep(.41,1.79,age));
      amount*=smoothstep(surface+.04,surface+.42,wp.y)*smoothstep(.0,.13,side)*(1.-smoothstep(.83,1.,side));
      if(amount<.005)discard;
      vec2 st=vec2(local.x-.85*side,side*3.55-age*(1.13+age*.3));
      float eddy=fb(st*vec2(4.3,2.));
      float path=n(st*vec2(43.,5.2)+2.9*eddy);
      float beads=n(st*vec2(141.,65.)+path);
      float flow=smoothstep(.55,.78,.54*eddy+.31*path+.15*beads);
      float flash=smoothstep(.61,.83,.49*path+.51*beads);
      float a=amount*(flow*.48+flash*.36)*smoothstep(.08,.45,side);
      if(a<.025)discard;
      gl_FragColor=vec4(mix(vec3(.31,.52,.65),vec3(.91,.96,1.),flash),a);
    }`,{defines:{WHALE:1},transparent:!0,depthWrite:!1});e.uniforms.flex={value:0},e.forceSinglePass=!0;const t=ee(v.root,r,e);return t.frustumCulled=!1,t.renderOrder=3,t}function $o(v,l,a,r){const e=we(2809),t=[],n=[],w=[];for(let R=0;R<(r?265:780);R++){const z=e(),b=R%2?1:-1,P=1.39+z*.436,y=l.body(.304,b*.018);y.y+=.084;const I=ot(y.clone(),P),O=ot(y,P+.04).sub(I).multiplyScalar(1/.04),x=(1-z*.43)*(6.1+e()*5.1);t.push(I.x,I.y,I.z),n.push(O.x*.96+.12*x+(e()-.5)*1.71,O.y*.82+x,O.z+b*.16*x+e()-.5),w.push(P,e(),z)}const M=new Te;for(const[R,z]of Object.entries({position:t,velocity:n,birth:w}))M.setAttribute(R,new Ae(z,3));const C=a.shader(`
    attribute vec3 velocity,birth;
    varying vec2 plume;
    void main(){
      float a=breachAge-birth.x,q=max(a,0.);
      if(a<=0.||a>=1.12){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
      vec3 p=position+velocity*(1.-exp(-3.27*q))*.306;
      p.x+=q*(.54+.83*birth.y)+.31*q*sin(velocity.y*3.+q*4.);
      p.y-=.55*q*q;
      plume=vec2(smoothstep(.0,.084,a)*(1.-smoothstep(.22,1.12,a))*(1.-birth.z*.7),birth.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      gl_PointSize=clamp(scalePx*(1.6+q*(9.+11.*birth.y))*17./max(4.,gl_Position.w),1.,39.);
    }`,`
    varying vec2 plume;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float density=1.-smoothstep(.05,.48,length(p));
      float a=density*plume.x*(.019+.092*plume.y);
      if(a<.004)discard;
      gl_FragColor=vec4(.61,.77,.88,a);
    }`,{transparent:!0,depthWrite:!1}),_=new We(M,C);return _.frustumCulled=!1,_.renderOrder=5,v.add(_),_}const qt=at+`
uniform float shot;
const float tau=6.2831853;
float tide(vec2 q){
 return surface+swellAt(q).x;
}
const vec2 hit=vec2(-5.21,-11.74);
// Centre of the wetted cross section sampled on the articulated body.
float riseX(float a){return -.8+4.64*smoothstep(.89,1.66,a)-3.78*smoothstep(1.8,3.13,a)-3.28*smoothstep(2.92,3.23,a);}
`;function Jo(v,l,a,r){const e=ke(v),t={value:0},n=Ko(a,l,r),w=Zo(e,a,l,r),M=Qo(a,l,r),C=$o(e,a,l,r);e.visible=!1;function _(m,u){const c=l.shader(qt+m,qt+u,{transparent:!0,depthWrite:!0});return c.uniforms.shot=t,c.forceSinglePass=!0,c}const R=ee(e,new qe(1,1,r?86:145,r?12:23),_(`
    varying vec3 st,pos;
    void main(){
      float a=tau*uv.x,v=uv.y;
      vec2 d=vec2(cos(a),sin(a));
      float q=shot-1.02;
      float wake=smoothstep(.0,.62,q)*(1.-smoothstep(1.52,2.39,q));
      float f=fb(d*4.+vec2(2.7*q,-1.1*q));
      float tooth=n(d*19.+q*2.1);
      float lift=wake*(.16+f*.91+.34*tooth)*(.55+.45*abs(d.y));
      float angle=v*2.37;
      float radius=1.74+lift*(.36*sin(angle)-v*.81)+.29*tooth;
      vec2 p=vec2(riseX(shot-.09*v),-11.78)+d*vec2(1.23,1.02)*radius;
      p.x+=v*v*.55+tooth*.16;
      float h=lift*(.26+sin(angle)*.95)-.15;
      st=vec3(a,v,wake);
      pos=vec3(p.x,tide(p)+h,p.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,`
    varying vec3 st,pos;
    void main(){
      float v=st.y;
      vec2 uv=vec2(pos.x+.31*pos.z,pos.y-.89*shot)*8.;
      float f=fb(uv),g=n(uv*vec2(5.67,3.2)+f);
      float mask=smoothstep(.24,.73,.58*f+.42*g+.07*v);
      float a=st.z*mask*smoothstep(.02,.19,v)*(1.-smoothstep(.48,.96,v+.61*(.53-f)));
      if(a<.097+.29*n(uv*6.55))discard;
      vec3 c=mix(vec3(.067,.17,.25),vec3(.73,.88,.99),mask*(.24+.63*v)+.17*g);
      gl_FragColor=vec4(c,a*(.49+.47*g));
    }`));R.frustumCulled=!1,R.renderOrder=3;const z=ee(e,new qe(1,1,r?112:208,r?10:22),_(`
    varying vec3 color,st,pos;
    void main(){
      float angle=uv.x*tau;
      vec2 dir=vec2(cos(angle),sin(angle));
      float v=uv.y;
      float age=shot-3.29-.153*dir.x;
      float mass=fb(dir*2.61+vec2(5.3,1.6));
      float b=fb(dir*8.+3.+mass*.79);
      float hair=n(dir*29.+b*.47);
      float q=max(.0,age-.16*b-.071*dir.y);
      float spread=q*(2.04+2.18*mass);
      float impulse=(3.85+2.4*mass+1.43*b+1.18*hair)*(.76-.13*dir.x+.16*dir.y);
      float peak=max(.0,q*(impulse-5.31*q));
      float curl=smoothstep(.06,.74,q)*v*v;
      float arc=v*(1.+.43*curl);
      vec2 p=hit+dir*(vec2(4.38,.96)+spread*(.61+.33*v)+.58*hair+.98*curl);
      p.x-=.53*q+(.16+.47*v)*peak*.63;
      p.y+=v*(b-.5)*1.87;
      float h=peak*(sin(arc*1.56)*(.39+.42*b)+.19*(hair-.42)*v)+.18*hair;
      float k=smoothstep(.0,.13,q)*(1.-smoothstep(.65,1.61,q));
      st=vec3(angle,v,k);
      color=mix(vec3(.081,.205,.29),vec3(.87,.95,.99),.085+v*.47+b*.34+mass*.13);
      pos=vec3(p.x,tide(p)+h,p.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,`
    varying vec3 color,st,pos;
    void main(){
      if(st.z<.005)discard;
      float v=st.y;
      vec2 flow=(pos.xy+pos.z*vec2(.23,-.16)+vec2(.48,-1.27)*shot)*5.61;
      float b=fb(flow);
      float grit=n(flow*vec2(7.69,4.73)+2.3*b);
      float vein=fb(flow*vec2(3.61,1.38)+1.93*b);
      float pores=smoothstep(.26,.66,.43*b+.31*grit+.26*vein-.16*v*v);
      float opacity=st.z*pores*(.53+.52*grit)*(1.-smoothstep(.63,1.,v+.49*(vein-.5)));
      if(opacity<.041+.24*n(flow*10.))discard;
      gl_FragColor=vec4(color*(.36+.52*b+.66*grit+.28*vein),opacity);
    }`)),b=ee(e,new qe(1,1,r?88:146,r?48:94),_(`
    varying vec2 loc;varying float height;
    void main(){
      vec2 p=hit+(uv-.5)*vec2(42.,31.);
      float q=max(.0,shot-3.46);
      float r=length((p-hit)*vec2(.73,1.));
      float delta=r-2.-3.*sqrt(q+.001)+.67*(n(p*.72)-.5);
      float pulse=smoothstep(.0,.48,q)*(1.-smoothstep(.6,3.2,q));
      height=pulse*.36*exp(-delta*delta*.36)*(.37+.95*n(p*1.54))*cos(delta*2.26);
      loc=p;
      gl_Position=projectionMatrix*viewMatrix*vec4(p.x,tide(p)+height+.067,p.y,1.);
    }`,`
    varying vec2 loc;varying float height;
    void main(){
      float q=max(.0,shot-3.46);
      float a=fb(loc*2.6+vec2(.31*shot,-.61*shot));
      float b=n(loc*14.+a);
      float cloud=fb(loc*.85+vec2(.26*t,.18*t));
      float r=length((loc-hit)*vec2(.65,1.))+.85*a+(cloud-.53)*2.17;
      float tail=smoothstep(3.33,3.84,shot)*(1.-smoothstep(4.49,8.13,shot));
      float ring=exp(-pow(abs(r-2.-sqrt(q)*3.),2.)*.8);
      float wash=tail*(.59*ring+.72*(1.-smoothstep(1.4,3.7+1.3*q,r)));
      vec2 rise=(loc-vec2(riseX(shot),-11.66))*vec2(.78,1.);
      wash+=exp(-.19*dot(rise,rise))*smoothstep(.98,1.5,shot)*(1.-smoothstep(2.86,3.73,shot));
      float f=smoothstep(.24,.86,.39*a+.29*b+.44*cloud+.13*wash);
      float opacity=wash*f;
      float porous=n(loc*21.+vec2(.18*t,.31*t)+cloud*.68);
      opacity*=smoothstep(.02,.41,opacity+.19*porous);
      if(opacity<.069+.24*porous)discard;
      vec3 froth=mix(vec3(.06,.16,.26),vec3(.71,.86,.96),f*.89+height*.45);
      gl_FragColor=vec4(froth,clamp(opacity*(.71+.62*f+.31*porous),0.,.94));
    }`)),P=we(509),y=`
    uniform float mist;
    varying vec4 tint;
    varying vec2 spray;
    void main(){
      vec3 z=position;
      bool rise=z.x<.29;
      float a=floor(z.y*58.)/58.*tau+(z.z-.5)*.153;
      vec2 dir=vec2(cos(a),sin(a));
      float m=fract(z.y*58.);
      float r=fract(z.x*179.);
      float start=rise?1.09+z.x*7.64:3.32+.14*dir.x+(.88+.29*mist)*r*r;
      float q=shot-start, h=max(0.,q);
      if(q<=0.||q>2.65){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
      float b=fb(3.3*dir+3.7);
      vec2 p=rise?vec2(riseX(start),-11.65):hit;
      float d=(1.64+3.9*b+2.3*z.z)*(1.-exp(-1.02*h));
      p+=dir*((rise?vec2(1.68,1.26):vec2(3.69,1.14))+d+1.38*(r-.5));
      p.x-=h*(.81+z.z);
      float speed=(rise?4.7:7.16)*(1.+b*.51)*(.41+.62*m)*(.95-.14*dir.x+.13*dir.y);
      float y=h*(speed-4.905*h);
      if(mist>.5){
        p+=vec2(.46*sin(m*19.+h),.41*cos(r*13.+h))*h;
        y=h*(.84*speed-4.2*h);
      }
      float alpha=smoothstep(0.,.075,q)*smoothstep(0.,.28,y);
      if(alpha<.018){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;return;}
      tint=vec4(mix(vec3(.39,.6,.76),vec3(.92,.98,1.),r),alpha);
      spray=vec2(mist,z.z);
      gl_Position=projectionMatrix*viewMatrix*vec4(p.x,tide(p)+y,p.y,1.);
      float size=mix(.62+pow(z.z,4.)*2.37,(3.2+11.4*z.z)*(rise?.71:1.)*(.64+.8*h),mist);
      gl_PointSize=clamp(size*scalePx*16./gl_Position.w,1.,26.);
    }`,I=`
      varying vec4 tint;
      varying vec2 spray;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float a=tint.a*(1.-smoothstep(.02,.5,length(p)));
        if(spray.x>.5){
          float vapor=n(p*6.+spray.y*93.);
          a*=.031+.17*vapor;
          if(a<.009)discard;
        }else if(a<.094)discard;
        gl_FragColor=vec4(tint.rgb,a);
      }`;function O(m,u){const c=new Te;c.setAttribute("position",new He(Float32Array.from({length:m*3},P),3));const T=_(y,I);T.uniforms.mist={value:u},T.depthWrite=!u;const p=new We(c,T);return e.add(p),p}const x=O(r?2900:7800,0),g=O(r?2200:6400,1);g.frustumCulled=!1,g.renderOrder=6;for(const[m,u]of[b,z,x].entries())u.frustumCulled=!1,u.renderOrder=3+m;return m=>{t.value=m,e.visible=m>1&&m<8.13,n.visible=w.visible=m>1.14&&m<3.65,M.visible=m>1.06&&m<3.69,C.visible=m>1.39&&m<2.96,R.visible=m>1.02&&m<3.41,z.visible=m>3.26&&m<5.3,x.visible=g.visible=m<6.72}}function es(v,l,a,r){const e=Jo(v,l,a,r),t=a.root,n=s(),w=s(),M=new _t,C=new mt;return(_,R,z,b)=>{if(l.u.breachAge.value=_,e(_),_<0||_>8.5)return;const P=W(0,.91,_)*(1-W(4.16,6.97,_)),y=Math.min(_,4.18);t.position.lerp(jt(y,n),P),Nt(y,M),a.fins.forEach((T,p)=>{const N=p?1:-1,q=y+(p?0:.18),o=W(1.23,2.27,q)*(1-W(2.62,3.48,q)),h=W(3.05,3.59,q)*(1-W(3.76,4.45,q));T.rotation.x+=N*P*(.31*o-.23*h),T.rotation.y-=N*P*(.24*o-.15*h),T.rotation.z+=P*((p?.13:.28)*o-.27*h+.092*i(3.64*q+1.2*p))}),t.quaternion.slerp(C.setFromEuler(M),P);const I=W(0,1.5,_)*(1-W(5.16,8.5,_)),O=W(.72,2.43,_)*(1-W(2.51,3.99,_)),x=Math.max(0,_-3.54),g=.068*i(37*x)*Math.exp(-5.13*x),m=W(1.88,.74,z.aspect),u=W(.68,5.3,_);z.position.lerp(n.set(-.28-3.74*u,.13+.075*S(R)+g,5.36+m*7),I);const c=W(2.29,3.32,_)*(1-W(3.52,4.91,_));b.lerp(w.set(-1.34-4.09*W(1.35,3.88,_)+1.6*c,-.59+1.9*O+.39*W(3.55,4,_),-11.3),I),z.fov+=(27.6+m*22+c*7.4-z.fov)*I}}function ts(v,{material:l}){const a=ke(v),r=we(64),e=[[-8.64,.083,.082,.002],[-8.57,.268,-.135,.515],[-8.36,.36,-.255,.824],[-7.42,.495,-.61,1.114],[-5.51,.826,-.985,1.326],[-4.17,1.185,-1.246,1.423],[-3,1.222,-1.399,1.466],[-1.7,1.309,-1.39,1.463],[.2,1.176,-1.25,1.312],[2,.99,-.94,1.04],[3.56,.88,-.68,.76],[4.64,.78,-.5,.59],[5.6,.56,-.32,.38],[6.72,.44,-.14,.24],[7.3,.34,.02,.31],[7.74,.19,.17,.05]];function t(g){const m=g*(e.length-1),u=Math.min(e.length-2,Math.floor(m)),c=m-u;return e[u].map((T,p)=>{const N=e[Math.max(0,u-1)][p],q=e[u+1][p],o=e[Math.min(u+2,e.length-1)][p];return T+.5*c*(q-N+c*(2*N-5*T+4*q-o+c*(-N+3*T-3*q+o)))})}const n=g=>.241+.029*W(.05,.255,g)-.039*W(.24,.322,g)+.013*W(.322,.355,g);function w(g,m){const[u,c,T,p]=t(g),N=m*Q,q=S(N),o=i(N),h=Math.acos(q)/Q,f=W(.018,.1,g)*W(.378,.298,g),d=h-n(g),A=f*(.063*Math.exp(-((d-.026)**2)*560)-.039*Math.exp(-d*d*4170)-.082*W(.01,-.092,d)),k=1+.006*i(N*106+.67*i(u*.89))*W(.65,.34,g)*W(-.12,-.43,q),L=.099*W(.034,.085,g)*W(.337,.268,g)*Math.exp(74*(q-1)),Y=Math.exp(-((u+3.725)**2)*6.6-(h-.272)**2*765),X=Math.exp(-((u+2.364)**2)*2.4-(h-.286)**2*137),j=.159*Math.exp(-((u+4.79)**2)*5.6+17*(q-1)),F=(c+T)*.5+(c-T)*.5*q*k+L+j+.05*f*q*(1-q*q);return s(u,F,p*o*(k+A-.058*Y+.064*X))}const M=l(5400439,"WHALE SKIN",.54),C=l(3490130,"WHALE",.46),_=l(593944,"WHALE",.58),R=l(10332322,"WHALE",.22),z=J(151,274,w);ee(a,z,M);const b=[],P=[],y=[],I=[],O=[],x=[];for(const g of[-1,1]){const m=(o,h)=>w(o,g*h),u=Array.from({length:76},(o,h)=>{const f=5e-4+h*.00454;return m(f,n(f)).add(s(0,.006,g*.017))});I.push(ie(u,.023,90)),y.push(ie(u.map(o=>o.clone().add(s(.018,-.059,g*.017))),.051,90));const c=m(.304,.018);y.push(ve(...c.toArray(),.275,.09,.102)),O.push(ve(c.x,c.y+.068,c.z,.155,.032,.056));const T=m(.357,.27);y.push(ve(...T.toArray(),.226,.118,.086)),O.push(ve(T.x-.003,T.y,T.z+g*.075,.095,.061,.056)),x.push(ve(T.x-.039,T.y+.024,T.z+g*.127,.013));for(const o of[-1,1]){const h=[];for(let f=0;f<32;f++){const d=f/31;h.push(T.clone().add(s((d-.46)*.42,o*.066*i(d*Math.PI)+.028*d,g*(.041+.043*i(d*Math.PI)))))}y.push(ie(h,.027,29))}for(let o=0;o<12;o++){const h=.24+r()*.41,f=.12+r()*.119,d=.006+r()*.017,A=.012+r()*.042;for(let k=0;k<(o%3?1:3);k++)P.push(J(12,2,(L,Y)=>m(h+d*L+k*.003,f+A*L+.0029*i(L*5+o)+(Y-.5)*.0022*i(Math.PI*L)).multiply(s(1,1.003,1.003))))}const p=ke(a,-2.24,-.36,g*1.257),N=(o,h)=>{const f=h*Q,d=Math.pow(Math.max(2e-5,i(Math.PI*(o*.84+.16))),.57),A=d*S(f),k=i(f)*d,L=1-.41*o;return s(2.37*o+.29*o**3-.49*A*L,-1.02*o-.28*i(o*3.32)-.386*A*L+.152*k,g*(1.04*o+.334*i(3.4*o)+.149*k-.117*A))},q=l(5334904,"WHALE FIN",.34);q.uniforms.flex.value=-2.24,ee(p,J(55,24,N),q),b.push(p),ee(a,J(48,22,(o,h)=>{const f=h*Q,d=.66*Math.pow(1-o,.53)*(1+.46*i(o*4.4));return s(7.28+.92*o+.57*o*o+S(f)*d+.29*Math.exp(-o*22),.17+.15*o+.15*o*o+.18*i(f)*(1-o)+S(f)*.13,g*o*2.26)}),C)}return ee(a,J(22,12,(g,m)=>s(4.21+.84*g+.15*g*g+(1-g)*S(m*Q)*.69,.63+.59*g,.148*(1-g)*i(m*Q))),C),ee(a,ce(y),C),ee(a,ce([...I,...O]),_),ee(a,ce([...P,...x]),R),{root:a,body:w,fins:b,animate(g,m){const u=.45+.55*Ne.smoothstep(i(g*.37+1),-.35,.55);b.forEach((c,T)=>{const p=i(g*.62+.9*i(g*.37)+T*.5);c.rotation.x=(T?1:-1)*((.08+.2*u)*p+m*.24+.06),c.rotation.z=(.05+.12*u)*S(g*.62+T*.5),c.rotation.y=(T?-1:1)*.06*p})}}}function os(v,{material:l}){const a=ke(v),r=[],e=[],t=[],n=[],w=[],M=[],C=[],_=[],R=(p,N,q,o,h,f,d=.03)=>new fo(o,h,f,1,d).translate(p,N,q),z=(p,N,q,o,h)=>new no(o,h,6,32).rotateY(Math.PI/2).translate(p,N,q),b=(p,N,q,o)=>p.push(re(s(...N),s(...q),o)),P=l(1515302,"METAL RUBBER",.26),y=l(7831689,"METAL",.94),I=l(13430271,"METAL",.72),O=l(16741690,"METAL",.6),x=[[-2.97,.96,.73,.46],[-2.78,1.08,.72,.65],[-2.09,1.22,.7,.75],[-1.25,1.31,.14,1.31],[-.32,1.36,.1,1.36],[.67,1.36,.1,1.36],[1.66,1.34,.13,1.32],[2.62,1.22,.19,1.2],[3.52,1.01,.26,1.03],[4.26,.71,.29,.76],[4.46,.53,.3,.57]];function g(p,N,q,o=0){const[,h,f,d]=x[p],[A,k,L,Y]=x[p+1],X=j=>Math.sign(j)*Math.abs(j)**.55;return s(Ne.lerp(x[p][0],A,N),Ne.lerp(f,L,N)+(Ne.lerp(d,Y,N)+o)*X(S(q)),(Ne.lerp(h,k,N)+o)*X(i(q)))}for(let p=0;p<x.length-1;p++){n.push(J(1,48,(N,q)=>g(p,N,Q*q,-.009)));for(const N of[-1,1]){const q=[0,.77,1.51,2.14,Math.PI];for(let o=0;o<4;o++){const h=q[o],f=q[o+1];if((o===0&&p<9?e:r).push(J(1,9,(A,k)=>g(p,.006+.988*A,N*(h+.0023+k*(f-h-.0046))))),o===1||o===2)for(const A of[.075,.925]){const k=g(p,A,N*(h+.063),.001);w.push(ve(...k.toArray(),.018,.018,.018,7))}}}}for(const[p,N]of[[0,0],[9,1]])r.push(J(2,56,(q,o)=>{const h=g(p,N,Q*o),f=x[p+N][2];return s(h.x+(N?1:-1)*.13*(1-q*q),f+(h.y-f)*q,h.z*q)}));r.push(ve(-2.02,-.13,0,1.2,1.21,1.195,48));for(const p of[-1,0,1]){const N=p*1.04,q=o=>o.rotateY(N).translate(-2.02,-.13,0);n.push(q(re(s(-1.14,0,0),s(-1.223,0,0),.293,.247,32)),q(z(-1.24,0,0,.168,.042))),t.push(q(z(-1.226,0,0,.232,.033))),M.push(q(ve(-1.236,0,0,.037,.155,.155,24)));for(let o=0;o<10;o++)w.push(q(ve(-1.258,.23*S(o*Q/10),.23*i(o*Q/10),.014,.014,.014,6)))}b(t,[-3.37,.57,-1.26],[-3.37,.57,1.26],.044);for(const p of[-1,1]){b(t,[-2.89,.78,.76*p],[-3.37,.57,1.19*p],.046);for(const N of[.244,.757,1.25]){const q=ke(a,-3.37,.57,N*p),o=N===.757?.145:.107;_.push(q),ee(q,ce([re(s(-.315,0,0),s(0,0,0),o,o,20),z(-.31,0,0,o,.014)]),y),ee(q,ce([re(s(-.362,0,0),s(-.312,0,0),o,o,20),z(-.085,0,0,o,.014)]),P),ee(q,re(s(-.366,0,0),s(-.362,0,0),o*.82,o*.82,24),I)}}t.push(re(s(-3,.95,0),s(-3.41,.95,0),.09),re(s(-3.41,.89,0),s(-3.41,1.18,0),.066)),n.push(ve(-3.41,1.2,0,.184),re(s(-3.47,1.2,0),s(-3.66,1.2,0),.128)),t.push(z(-3.66,1.2,0,.108,.018)),w.push(ve(-3.66,1.2,0,.025,.085,.085));function m(p,N,q,o){const h=ke(a,p,N,q),f=o?.39:.51;o&&(h.rotation.z=Math.PI/2),ee(h,ce([z(-.28,0,0,f,.043),z(.28,0,0,f,.043),new Ct(f,f,.56,32,1,!0).rotateZ(Math.PI/2),re(s(-.24,0,0),s(.24,0,0),.109)]),y);const d=[];for(let k=0;k<4;k++)d.push(re(s(.214,0,0),s(.214,f,0),.019).rotateX(k*Q/4));ee(h,ce(d),P);const A=Array.from({length:6},(k,L)=>ve(0,f*.51,0,.035,f*.412,f*.141,10).rotateY(.55).rotateX(L*Q/6));C.push(ee(h,ce(A),y))}for(const p of[-1,1]){m(4.18,.03,1.35*p,!1),m(1.34,.05,1.855*p,!0);for(const d of[1.13,1.55,4.03,4.29])b(t,[d,.04,(d>3?.58:1.21)*p],[d,.04,(d>3?.9:1.55)*p],.055);const N=.95*p;n.push(R(.18,-1.71,N,7.77,.15,.19),R(.21,-1.33,N,7.52,.16,.15));for(let d=-2;d<=3;d++)b(t,[d,-1.69,N],[d,-.68,N*.8],.052),d<3&&t.push(re(s(d,-1.47,N*.72),s(d+.93,-1.47,N*.72),.142));for(const d of[-1.5,.42,2.13]){const A=d>2?1.24:1.43;t.push(ie([s(d,A-.31,.7*p),s(d,A+.12,.7*p),s(d+.6,A+.12,.7*p),s(d+.6,A-.33,.7*p)],.028))}for(let d=0;d<7;d++)n.push(R(2.67+d*.095,.56,(1.207-d*.021)*p,.053,.24,.059));const q=s(-2.67,-1.14,1.24*p),o=s(-3.35,-.35,1.35*p),h=s(-4.21,-.84,1.22*p),f=s(-4.57,-.81,1.16*p);t.push(re(s(-2.5,-1.32,N),q,.132));for(const[d,A]of[[q,o],[o,h],[h,f]]){const k=d.clone().lerp(A,.65);t.push(re(d,A,.082)),n.push(re(d,k,.119),ve(...d.toArray(),.153)),e.push(re(d.clone().lerp(A,.46),k,.123));for(const L of[-1,1])t.push(re(d.clone().add(s(0,0,L*.11)),d.clone().add(s(0,0,L*.174)),.087))}n.push(ie([q,o,h,f].map((d,A)=>d.clone().add(s(0,A===1?.23:.04,.14*p))),.035));for(const d of[-1,1])t.push(ie([f,s(-4.69,-.81+d*.139,1.16*p),s(-4.9,-.81+d*.072,1.16*p)],.033));b(t,[-3.45,-1.65,N],[-5.16,-1.65,.87*p],.056)}for(const p of[-1.61,-1.04]){for(const N of[-5.17,-3.63])b(t,[N,p,-.88],[N,p,.88],.039);for(const N of[-.88,.88])b(t,[-5.17,p,N],[-3.63,p,N],.039)}for(let p=0;p<=14;p++){const N=(p/7-1)*.88;for(const q of[-5.17,-3.63])b(t,[q,-1.61,N],[q,-1.04,N],.013);b(t,[-5.17,-1.61,N],[-3.63,-1.61,N],.014);for(const q of[-1,1])b(t,[-5.17+.11*p,-1.61,.88*q],[-5.17+.11*p,-1.04,.88*q],.012)}for(const p of[-.46,0,.46])n.push(re(s(-4.16,-1.59,p),s(-4.16,-1.07,p),.179)),t.push(re(s(-4.16,-1.07,p),s(-4.16,-1.01,p),.189));e.push(re(s(-.39,1.4,0),s(-.39,1.78,0),.58,.5,28)),n.push(re(s(-.39,1.78,0),s(-.39,1.84,0),.515,.51,28));for(const[p,N]of[[1.94,2.38],[2.7,2.01]])t.push(re(s(p,1.16,0),s(p,N,0),.045,.027)),n.push(re(s(p,1.28,0),s(p,1.59,0),.081));ee(a,ve(1.94,2.41,0,.065,.094,.065),O);for(const[p,N]of[[r,l(14409946,"PAINT",.36)],[e,l(15557410,"PAINT",.37)],[n,P],[t,y],[w,l(3160385,"METAL",.47)],[M,l(2570056,"METAL GLASS",.73,1)]])ee(a,ce(p),N);const u=s(-1,0,0),c=s(),T=new mt;return{root:a,animate(p,N,q,o){I.uniforms.emit.value=N*1.75;const h=Math.exp(-Math.pow((p%3.2-.24)*15,2));O.uniforms.emit.value=.24+h*2,o.add(a.localToWorld(s(1.94,2.41,0)),[1,.34,.09],h,48),c.copy(q).applyQuaternion(T.copy(a.quaternion).invert()),c.x=Math.min(c.x,-.76*Math.hypot(c.y,c.z)),c.normalize(),_.forEach(f=>{f.quaternion.setFromUnitVectors(u,c),o.add(f.localToWorld(s(-.37,0,0)),[.65,.85,1],N*.46,34)}),C.forEach((f,d)=>f.rotation.x=p*(d%2?6:-6))}}}const Pe=10909,ss={seabed:Pe,chain:1590,prism:107,prismOff:107,angler:2140,lantern:1070,squid:3130,sounding:5250,echo:270,backlit:270,bow:42,aft:42,skin:270,comb:107,sub:12,cloud:3130,thought:4e3,landing:Pe,reverse:Pe,surface:0,entry:0,water:2,sun:9,whale:14,twilight:270,midnight:1280,dark:1280,jelly:1280,sonar:1280,trail:2960,fall:5250,vent:Pe,tree:Pe},fs={id:"deepseek",supportsPreview:!0,async mount(v){v.progress(.1);const l=new ft,a=new io(43,1,.04,260);let r=null;const e=Xo(v,l),{u:t}=e,n=ts(l,e),w=os(l,e),M=es(l,e,n,v.quality==="low"),C=v.params;let _=-1,R=0,z=!1,b=!1;const P=s(),y=v.settings().reducedMotion;function I(){return a.updateMatrixWorld(),P.set(0,-.43,-1).project(a),{x:.5+.5*P.x,y:.5-.5*P.y}}let O=0,x=!1,g=v.mode==="preview",m=C.get("act")||"",u=0,c=0,T=0,p=g?0:1,N=!1,q=!1,o=1,h=!0,f=0,d=0,A=0,k=0,L=-10,Y=0,X=0,j=0;const F=s(),V=s(),G=mo(l,e,v.quality),$=uo(l,e,640),D=Bo(v.audio),te=Eo(v);v.progress(.48);const ne=Lo(l,e,$,G.smoke,v.quality==="low"),E=Ro(l,e,$,D);let B=-1,K=!1,Z=0,H=!1,de=!1,le=27,fe=!1;const pe={},Me=(U,se,ae)=>(pe[U]||(pe[U]=vo(v.ui,{id:"deepseek."+U,delay:.3,...se()})),ae&&pe[U].done(),pe[U]);r=po(v,{enabled:()=>g||B>10,yaw:1.08,pitch:[-.28,.5],zoom:[.52,1.48],floor:()=>g?null:-1.7});const xe=new dt(new ro(.985,1.015,240),e.shader("varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying float r;void main(){
     float delta=abs(r-1.)/max(fwidth(r),.0001);
     gl_FragColor=vec4(.36,.79,.92,(.38*exp(-delta*delta*1.8)+.048*exp(-delta*.42))*(1.-smoothstep(4.,15.,pulse)));
    }`,{transparent:!0,depthWrite:!1,side:xt}));l.add(xe);const je=Vo(v,()=>!g&&!N&&p>.93,_e,Ee);function Ee(){B>=0||(h=!h,D.note(h?523:392),v.haptic(7))}function _e(U,se){var ze;if(B>=0){if(B>0)return;const me=I();if(Math.hypot(U-innerWidth*me.x,se-innerHeight*me.y)>Math.max(66,Math.min(innerWidth,innerHeight)*.243)){te.tell("轻触树根间发光的心脏",3);return}B=.001,h=!1,L=0,(ze=pe.wake)==null||ze.done(),te.tell("",0),t.origin.value.set(0,-.43,-1),D.ping(),D.note(164.81),v.haptic(19);return}if(u<10340&&(U<innerWidth*.17||U>innerWidth*.83)){z=!z,v.haptic(6),te.tell(z?"艇外跟拍":"舷窗视角",1.65);return}L=0,t.origin.value.copy(w.root.position),t.pilot.value>.5&&t.origin.value.copy(a.position).addScaledVector(a.getWorldDirection(V),4.24),D.ping(),fe=!0;const ae=new co;ae.setFromCamera({x:U/innerWidth*2-1,y:1-se/innerHeight*2},a),n.root.visible&&ae.intersectObject(n.root,!0).length&&(k=1);for(const me of E.animals)me.root.visible&&ae.intersectObject(me.root,!0).length&&E.trigger(me)}function Ve(U){m=U,x=!1,_=U==="breach"||!U&&!g?Number(C.get("time")||0):-1,r.reset(),R=0,z=!1,K=!1,b=!1,u=Ne.clamp(ss[m]??(Number(m)||0),0,Pe),p=g||_>=0?0:m==="entry"?.49:1,h=!["seabed","prismOff","chain","backlit","echo","sounding","dark","jelly","trail","tree"].includes(m),C.has("lamp")&&(h=C.get("lamp")!=="0"),m==="cloud"&&(h=!1),o=+h,A=0,f=0,Y=0,X=0,Z=0,te.reset(),B=u===Pe?m==="tree"?Number(C.get("time")??13):0:-1,T=0,d=u*.008,L={sonar:9.12,seabed:8.8,sounding:9.1,echo:10.5}[m]??-10,E.reset(Number(C.get("lights"))||(m==="trail"?11:m==="tree"?15:0)),(m==="thought"||m==="landing"||m==="10909"||[4e3,1e3,200].includes(u))&&te.think(u,Math.round(u/144)),L>=0&&t.origin.value.set(3.3,m==="seabed"?-3.045:-.78,m==="seabed"?2.1:1.9),C.has("time")&&(c=Number(C.get("time")),q=!0)}Ve(g?"surface":C.get("depth")||m);function Le(U,se){x=!1,a.aspect=U/se,e.resize()}function Ie(U=0,se=!0){const ae=p,ze=W(.34,.52,ae),me=i(Math.PI*ae),ue=tt((1.54-a.aspect)/1.12),Ge=12+ue*7,nt=.059*i(c*1.25),Se=-1.71+ae*4.5+Math.min(35,u*.83),Qe=W(550,760,u);a.fov=43+ue*24+me*15,a.position.set(0,nt,Ge),F.set(0,-1.2+ae*1.42+me*4,0);const ge=w.root,Fe=n.root,St=(3.3+f)*(1-.48*ue);ge.position.set(St,-1.76+.98*ae+.087*i(c*1.3),1.9);const $e=Ne.clamp(X/3,-1,1);ge.rotation.set(.067*S(c)+.03*Math.abs($e),.21+.035*i(c*.47)-.16*$e,.052*i(c*1.25)+.06*A+.09*$e),ge.scale.setScalar(.37+.025*ae);const Oe=W(10740,Pe,u);if(Oe>0&&(F.y-=.71*Oe,a.position.y+=.63*Oe,ge.position.lerp(V.set(3.3*(1-.33*ue),-3.75+1.785*.395,2.1),Oe),ge.rotation.x*=1-Oe,ge.rotation.z*=1-Oe,B>0)){const be=W(2.24,8.93,B);ge.position.lerp(V.set(9.32+.67*i(c*.22),1.94+.29*S(c*.53),12.47+.47*i(c*.27)),be),ge.rotation.y-=.83*be,ge.rotation.z-=.11*be}const yt=c%32,Ot=1-W(2.3,8,yt)+W(26,32,yt);Fe.visible=u<850;const it=be=>s(-4.75+2.23*ae+.71*S(be*.31)+.55*i(be*.17)-Qe*4,(-6.2+4.07*Ot)*(1-ae)+ae*(.83+.39*i(.66*be)+.22*i(be*.23))+Qe*10,-15+8.9*ae-Qe*9+.6*i(be*.21));Fe.position.copy(it(c));const rt=it(c+.6).sub(Fe.position),Lt=Fe.position.clone().sub(it(c-.6)),It=Math.atan2(rt.y,4.6),Ft=Math.atan2(rt.z,4.6),Rt=Math.atan2(rt.z-Lt.z,4.6);Fe.rotation.set(-.16*ae+.5*Rt*ae+.03*i(.64*c),-.29*ae+.8*Ft,ae*(.045-Qe*.61)-(1-ae)*.14-.9*It),n.animate(c,i(k*Math.PI)),M(_,c,a,F),t.source.value.copy(ge.localToWorld(s(-3.37,.57,0)));const Wt=W(75,225,u)*(1-W(505,720,u));t.axis.value.set(-1,-.18+.14*i(.67*c),-.62).normalize(),t.axis.value.lerp(V.set(Math.min(t.source.value.x-5.5,-6.75+2.45*i(.74*c)),.3+.76*i(.88*c),-4.2).sub(t.source.value).normalize(),Wt).normalize();const Et=W(70,95,u)*(1-W(126,159,u));if(t.axis.value.lerp(V.set(Math.min(-4.03,t.source.value.x-3.4),(u-107)/24,-.24).sub(t.source.value).normalize(),Et).normalize(),m==="whale"&&(a.position.set(-5,.5,2.3),F.set(-6.6,.53,-5),a.fov=38),m==="water"&&(a.position.set(0,0,12),F.set(-3,10,5),a.fov=74),["sub","bow","aft"].includes(m)){const be={sub:[-3.8,1.28,4.3],bow:[-5.55,.21,1.21],aft:[4.75,1.56,3.42]}[m];a.position.copy(ge.localToWorld(s(...be).divideScalar(ge.scale.x))),F.copy(ge.position),a.fov=30}m==="seabed"&&(a.position.set(3,6.4,10),F.set(.08,-1.46,-.23),a.fov=51),m==="sounding"&&(a.position.set(1.8,2.3,11),F.set(-.68,-1.05,-1.2)),m==="skin"&&(a.position.set(-5.4,-.16,2.93),F.set(-5.9,.58,-4.2),a.fov=37),m==="vent"&&(a.position.set(.4,2.35,4.84),F.set(-1.65,2.01,-1.5),a.fov=43,t.axis.value.set(-1,.56,-.64).normalize()),m==="reverse"&&(a.position.set(-7,1,8),F.set(-1,0,0)),m==="jelly"&&(a.position.set(-2,1.25,3.4),F.set(-2.12,.42,-.72),a.fov=37),t.axis.value.lerp(V.set(-1,-.26,-.54).normalize(),W(4800,5100,u)*(1-W(5500,5910,u))).normalize(),u>10200&&m!=="vent"&&t.axis.value.lerp(V.set(-1,.55,-.8).normalize(),W(10200,10800,u)).normalize(),a.aspect<1&&["skin","jelly","sub","aft","bow","whale"].includes(m)&&(a.fov=82),ge.visible=!0,t.pilot.value=0;const Vt=!g&&!["whale","sub","bow","aft","skin","vent","jelly","seabed","reverse","water","sounding","prism","prismOff","chain","lantern","squid","angler"].includes(m)&&ae>.55?Ho(a,F,ge,t,{t:c,entry:ae,depth:u,move:f,lean:$e,finish:B,side:R,quiet:y,portrait:ue}):0;a.lookAt(F),a.rotateZ(Vt),a.updateProjectionMatrix();const bt=o*ae*(1-.63*t.pilot.value)*(1-.89*Oe)+.33*W(3.45,8.25,B);for(const[be,Ye]of Object.entries({t:c,depthM:u,surface:Se,wet:ze,lamp:bt,drift:d,pulse:L}))t[be].value=Ye;if(G.update(Fe,ae),ne.update(u,B,d,c),!g){E.encounter(U,c,u,A,Z,o,ge);const be={chain:[2,5.42],prism:[1,2.95],prismOff:[1,2.95],angler:[4,2.89],lantern:[3,1.63],squid:[5,4.89]}[m];if(Array.isArray(be)){const[Ye,ct]=be;F.copy(E.animals[Ye].root.position),a.position.copy(F).add(s(-ct*(Ye===4?.62:.24),ct*.1,ct)),a.fov=ue>.5?87:40,a.lookAt(F),a.updateProjectionMatrix(),Ye>=3&&t.axis.value.subVectors(F,t.source.value).normalize()}E.trail(U,c,ge.position,B,ne.targets)}ge.visible&&w.animate(c,bt,t.axis.value,$),xe.visible=L>0&&L<16,xe.visible&&(xe.position.copy(t.origin.value),xe.scale.setScalar(L),xe.quaternion.copy(a.quaternion)),$.commit(),te.update(U,u,!g&&B<=0&&p>.81&&!["water","whale","jelly","vent","sub","reverse","bow","aft","skin","chain","prism","prismOff","angler","lantern","squid"].includes(m)),r.apply(a,F),B===0&&!q&&!["reverse","vent"].includes(m)&&(pe.wake||te.tell("轻触树心",4),Me("wake",()=>({gesture:"tap",at:I(),text:"唤醒它",delay:2.7}))),se&&e.draw(a)}function Be(U){const{change:se,hold:ae}=je.read(U),ze=u;if(R+=(+(z&&u<10340)-R)*(1-Math.exp(-U*3.6)),B<0){Z=Math.max(Math.abs(se)/Math.max(U,.016),Z*Math.exp(-U*5)),Y=Ne.clamp(Y+se,-4.3+3.42*W(10220,10650,u),3.4),X+=((Y-f)*9-X*5.2)*U,f+=X*U;const me=.47+.24*W(165,950,u)-.26*W(10140,10830,u),ue=me+(.99-me)*W(0,1.38,ae);A+=(ue-A)*(1-Math.exp(-U*3.54));const Ge=17+W(0,175,u)*63+W(220,1250,u)*134,nt=W(9390,10040,u)*(1-W(10760,10909,u));u=Math.min(Pe,u+A*Ge*U*(1-.46*nt)),d+=A*U*1.79;for(const Se of[200,1e3,4e3,Pe])ze<Se&&u>=Se&&te.think(Se,T);if(ze<550&&u>=550&&D.whale(),u>=1e3&&!de&&T>0&&u<1140&&h&&(de=!0,Me("lamp",()=>({gesture:"double-tap",at:{x:.5,y:.5},text:"双击关灯，等它们靠近"}))),u>1500&&(le-=U)<0&&(D.whale(.21),le=34),u>=Pe){B=0,je.cancel();for(const Se of Object.values(pe))Se.done()}}if(B>=0){A=0,f*=Math.exp(-U*1.6),B===0?(j+=U,j>10&&(j=0,te.tell("轻触树心",3))):B+=U;for(const[me,ue]of[[1.23,246.94],[3.46,329.63],[5.2,493.88],[6.53,659.26]])B>=me&&B-U<me&&D.note(ue);B>2&&B-U<=2&&D.whale(.7),B>3&&B-U<=3&&(h=!1),B>=11.75&&!K&&m!=="tree"&&!C.has("time")&&!q&&(K=!0,D.note(880),v.complete({id:"marine-snow",name:"一粒海雪",desc:"从海面落了很多年，才到达这里"}))}L>=0&&L<32&&(L+=U*5.9),k=Math.max(0,k-U/.85),o+=(+h-o)*(1-Math.exp(-U*4))}function oe(U){if(!N&&!(q&&x)){if(g&&!q){if(O+=U,O<1/32)return;U=O,O=0}if(q&&(U=0,x=!0),c+=U,D.update(c,W(.29,.62,p),A,Math.min(1,Math.abs(X)/2.6)),!g&&_>=0&&_<8.5){const se=_;_+=U,se<3.55&&_>=3.55&&(D.impact(),v.haptic(18)),se<1.4&&_>=1.4&&D.whale(.64)}else if(!g&&m!=="entry"){const se=p;p=Math.min(1,p+U/4.3),se<.4&&p>=.4&&D.dip(),p>=.96&&(T+=U,Be(U),!H&&u<24&&T>.38&&(H=!0,Me("dive",()=>({gesture:"hold",at:{x:.5,y:.55},text:"长按加速下潜"}))),H&&B<0&&(Me("dive",()=>({}),u>25),u>25&&Me("steer",()=>({gesture:"drag-x",at:{x:.5,y:.6},text:"左右拖，转向"}),Math.abs(Z)>.3||u>93),u>220&&!b&&(b=!0,te.tell("轻点画面两侧切换机位",4)),u>120&&Me("sonar",()=>({gesture:"tap",at:{x:.62,y:.45},text:"轻点，发出声呐"}),fe||u>210),pe.lamp&&Me("lamp",()=>({}),!h||u>1860)))}Ie(U)}}const he=window.__debug;return window.__debug={...he,goto:Ve,frame(U){q=!0,c=U,Ie()},resume(){q=!1},toggle:Ee,tap:_e,stats(){return{depth:u,entry:p,opening:_,pilot:t.pilot.value,heart:I(),lamp:o,elapsed:T,finish:B,collected:E.glints.length,complete:K,move:f,pulse:L,quality:v.quality,...e.metrics}},step(U){for(let se=0;se<U*30;se++)c+=1/30,T+=1/30,Be(1/30),Ie(1/30,!1);Ie()}},v.progress(1),{update:oe,resize:Le,enter(){g=!1,m="",_=0,p=0,r.reset(),je.cancel()},pause(){N=!0,je.cancel(),D.pause(!0)},resume(){N=!1,D.pause(!1)},dispose(){window.__debug=he,Object.values(pe).forEach(U=>U.cancel()),r.dispose(),je.dispose(),D.dispose(),e.dispose(),v.ui.replaceChildren()}}}};export{fs as default};
