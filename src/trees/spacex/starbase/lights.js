import * as T from 'three';
import {medium} from './air.js';
import {random} from './kit.js';

export function atmosphereFX(group,k,u,vents){
  const rng=random(781);
  u.roadLight={value:0};
  // One draw per type, with depth-tested light cores and forward scatter
  // expanding in screen space. Interior lights are independent of the clock.
  function layer(name,items,fog){
    const geom=new T.InstancedBufferGeometry();
    const face=new T.PlaneGeometry(1,1);
    geom.index=face.index;
    geom.setAttribute('position',face.attributes.position);
    geom.setAttribute('uv',face.attributes.uv);
    geom.instanceCount=items.length;
    geom.setAttribute('anchor',new T.InstancedBufferAttribute(new Float32Array(items.flatMap(p=>[p.x,p.y,p.z])),3));
    geom.setAttribute('info',new T.InstancedBufferAttribute(new Float32Array(items.flatMap(p=>[p.size,p.kind,rng()])),3));
    const mat=new T.ShaderMaterial({
      uniforms:u,depthWrite:false,transparent:true,blending:fog?T.NormalBlending:T.AdditiveBlending,
      vertexShader:medium+`
        attribute vec3 anchor,info;
        varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec3 p=anchor;
          st=uv;meta=info;
          vec2 sz=vec2(info.x*5.);
          ${fog?`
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
        }`,
      fragmentShader:medium+`
        uniform float roadLight; varying vec2 st;
        varying vec3 meta;
        varying float dist,scale;
        void main(){
          vec2 d=st-.5;
          float r=length(d);
          ${fog?`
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
        }`
    });
    const mesh=new T.Mesh(geom,mat);
    mesh.frustumCulled=false;mesh.name=name;mesh.renderOrder=fog?4:5;
    group.add(mesh);
    return mesh;
  }
  for(const light of k.lamps.slice()){
    if(light.kind===1&&light.y>18&&light.size>3)k.lamp(light.x,light.y,light.z,11,4);
  }
  // Each pair follows the corresponding service vehicle on SH 4.
  for(const s of [-1,1])k.lamp(131.4,1.16,-119+s*.73,2.5,5);
  layer('Luminaires',k.lamps,false);
  const mist=[];
  for(const v of vents.filter((_,i)=>i%3===0)){
    for(let i=0;i<(k.low?8:20);i++)mist.push({...v,size:.85+rng()*.4,kind:vents.indexOf(v)});
  }
  return layer('Cold manifold bleed',mist,true);
}

// Water plate jets only. The main steam volume belongs to the VFX module.
export function waterPlate(parent,k,u){
  const geo=new T.BufferGeometry();
  const rng=random(5409), anchors=[], phase=[];
  for(let x=-11;x<=11;x++){
    const limit=Math.sqrt(160-x*x);
    for(let z=-limit+.4;z<limit;z+=.76){
      for(let i=0;i<(k.low?2:5);i++){
        anchors.push(x,.78,z);
        phase.push(rng(),rng(),rng());
      }
    }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(anchors,3));
  geo.setAttribute('phase',new T.Float32BufferAttribute(phase,3));
  const flow={value:0};
  const material=new T.ShaderMaterial({
    uniforms:{...u,flow},transparent:true,depthWrite:false,
    vertexShader:`attribute vec3 phase;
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
      }`,
    fragmentShader:`varying float opacity;
      void main(){
        gl_FragColor=vec4(.72,.81,.86,opacity*(1.-smoothstep(.06,.5,length(gl_PointCoord-.5))));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const jets=new T.Points(geo,material);
  jets.name='Deluge spray';jets.visible=false;parent.add(jets);
  return amount=>{
    flow.value=T.MathUtils.clamp(amount,0,1);
    jets.visible=flow.value>0;
  };
}
