import * as T from 'three'
import {ease,mix} from './time.js'
import {random} from '../vfx/common.js'

// Distant limb in camera space. Project swirls and light clusters onto the
// near hemisphere. No real satellite imagery, all coastlines are synthetic.
export function makeHorizon(scene,field){
  const u={field:{value:field},phase:{value:0},height:{value:0},day:{value:0},aspect:{value:1},roll:{value:0},air:{value:0}}
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 screen;
      void main(){screen=position.xy*.5;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader:`
      uniform sampler2D field;
      varying vec2 screen;
      uniform float phase, height, day, aspect,roll,air;
      float n(vec2 p){return texture2D(field,p).b;}
      float cloud(vec2 p){
        vec2 w=texture2D(field,p*.31).rg;
        p+=.058*w;
        return .53*n(p)+.29*n(2.61*p)+.13*n(7.45*p)+.05*n(p*21.);
      }
      float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.123,.103,.091));q+=dot(q,q.yzx+31.4);return fract((q.x+q.y)*q.z);}
      void main(){
        vec2 p=screen*vec2(aspect,1.);
        p=mat2(cos(roll),-sin(roll),sin(roll),cos(roll))*p;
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
          vec2 grid=q*850.;
          float city=pow(smoothstep(.49,.82,cloud(uv*1.49-vec2(.15))),3.);
          float roads=1.-smoothstep(.0,.04,abs(fract(grid.x*.031+grid.y*.022+coast)-.5));
          float lamp=pow(hash(floor(grid)),6.)+.38*roads;
          float town=land*city*(.052+lamp)*(.9-.75*mist);
          surface+=vec3(1.,.47,.112)*town*(1.-day)*2.75;
          surface=mix(blue*.92,surface,1.-exp(-d*8.));
          col=mix(col,surface,smoothstep(0.,.005,d));
        }
        vec3 atmosphere=mix(vec3(.009,.023,.052),vec3(.15,.27,.49),air);
        col=mix(col,atmosphere*(.9-.43*p.y+.16*cloud(p*.5)),smoothstep(.001,.08,air));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  sky.frustumCulled=false;sky.renderOrder=-100
  const count=154
  const geo=new T.BufferGeometry()
  const pos=new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',pos)
  geo.setAttribute('seed',new T.Float32BufferAttribute(Array.from({length:count},(_,i)=>random(i+301)),1))
  const bulbs=new T.Points(geo,new T.ShaderMaterial({
    uniforms:{clock:{value:0},pixels:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute float seed; uniform float pixels,clock;varying float light;
      void main(){
        light=.6+.27*sin(seed*81.+clock*.69)+.48*seed;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(pixels*projectionMatrix[1][1]*(1.22+seed*.78)/gl_Position.w,6.,58.);
      }`,
    fragmentShader:`
      varying float light;
      void main(){
        float r=length(gl_PointCoord-.5);
        vec3 c=vec3(1.,.49,.15)*(.56*exp(-10.*r)+4.7*exp(-320.*r*r))*light;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  bulbs.frustumCulled=false;bulbs.renderOrder=8
  scene.add(sky,bulbs)
  function update(state,camera,h,air=0,height=.08,roll=.1,day=0){
    const {act,t,yaw,tilt}=state
    sky.visible=state.space
    bulbs.visible=act==='orbit'
    if(!sky.visible)return
    u.air.value=air;u.phase.value=t*.0009+yaw*.032
    u.aspect.value=camera.aspect;u.height.value=height-tilt*.25;u.roll.value=roll;u.day.value=day
    if(!bulbs.visible)return
    bulbs.material.uniforms.clock.value=t;bulbs.material.uniforms.pixels.value=h
    let live=0
    // Eject along the door normal before spreading. A conical spiral has
    // depth and parallax, even when viewed well away from the nominal angle.
    for(let i=0;i<count;i++){
      const f=i/(count-1), age=t-4-13*f
      if(age<0) break
      live++
      const a=f*49+t*.039,r=(1-f)**.83*11*(.81+.23*random(235+i))
      const settle=ease(age,.72,11.7)
      const dx=-(29+r*Math.sin(a)),dy=9+33*f+random(i)*.79
      pos.setXYZ(i,mix(0,dx,settle),mix(35.72,dy,settle)-Math.sin(settle*Math.PI)*3,
        -4.56-6*ease(age,0,3)+settle*(r*Math.cos(a)*.64-2))
    }
    pos.needsUpdate=true;geo.setDrawRange(0,live)
  }
  return {update,dispose(){for(const o of [sky,bulbs]){o.removeFromParent();o.material.dispose();o.geometry.dispose()}}}
}
