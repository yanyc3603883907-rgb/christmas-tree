import * as T from 'three';
import {V,clamp,TAU} from './kit.js';

const view=(from,to,fov,near=.23)=>({from,to,fov,near});
export const beachLongLens=()=>view([1480,6.25,-5280],[-31,65,0],2.13,9);
export const islaBlanca=()=>view([1414,5.55,-5315],[-31,63,0],3.06,8);
export const towerCam=()=>view([-15.66,135.88,-6.44],[-3,87,3],67,.18);
export const padCam=()=>view([2.55,1.82,-17.7],[-2.4,22.8,0],91,.17);
export const roadside=()=>view([86,1.72,-124],[-19,61,0],53,.23);
export const panorama=()=>view([251,12,-443],[-65,52,0],25.7,.9);
export const bayInterior=()=>view([-4796.1,3.8,-28],[-4802,15,-79],59,.18);
export const droneOrbit=(t=0)=>{
  const a=t*.019+3.66;
  return view([-40+Math.sin(a)*397,140+Math.sin(t*.065)*5,-Math.cos(a)*397],[-40,57,0],30,.91);
};
export const presets={beachLongLens,islaBlanca,towerCam,padCam,roadside,panorama,droneOrbit,bayInterior,baynterior:bayInterior};

function lens(ctx,field){
  const renderer=ctx.renderer;
  const pass=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType});
  const uniforms={exposed:{value:rt.texture},field:{value:field},pitch:{value:new T.Vector2()},time:{value:0},
    shakeAir:{value:0},guard:{value:0},aspect:{value:1},pixel:{value:new T.Vector2()}};
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,depthWrite:false,depthTest:false,
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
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
      }`
  }));
  quad.frustumCulled=false;pass.add(quad);
  function render(scene,camera,time,air,pad){
    const target=renderer.getRenderTarget();
    if(!ctx.profile.post || target){
      renderer.render(scene,camera);return;
    }
    const {width,height}=renderer.domElement;
    const scale=Math.min(1,2048/Math.max(width,height));
    rt.setSize(Math.max(1,Math.round(width*scale)),Math.max(1,Math.round(height*scale)));
    uniforms.pitch.value.set(1/rt.width,1/rt.height);
    uniforms.pixel.value.set(renderer.getPixelRatio()/width,renderer.getPixelRatio()/height);
    uniforms.time.value=time;uniforms.shakeAir.value=air*(ctx.quality==='high'?1.4:.8);uniforms.guard.value=pad;
    uniforms.aspect.value=camera.aspect;
    try{renderer.setRenderTarget(rt);renderer.render(scene,camera);}
    finally{renderer.setRenderTarget(target);}
    renderer.render(pass,flat);
  }
  return {render,uniforms,dispose(){rt.dispose();quad.material.dispose();quad.geometry.dispose();}};
}

export function createCameras(ctx,field){
  const camera=new T.PerspectiveCamera(36,ctx.size.width/ctx.size.height,.2,18000);
  const post=lens(ctx,field);
  let name='droneOrbit', time=0, transition=null, air=0, guard=0;
  const pulses=[],target=V(),aim=V(),eye=V();
  const source=V(0,20,0);
  function update(dt){
    const calm=ctx.settings?.().reducedMotion;
    time+=dt;
    const shot=presets[name](calm?0:time);
    eye.fromArray(shot.from);aim.fromArray(shot.to);
    const narrow=camera.aspect<1;
    if(narrow && (name==='droneOrbit'||name==='panorama'))aim.x=-17;
    if(narrow && (name==='beachLongLens'||name==='islaBlanca'))aim.x=-15;
    if(narrow && name==='roadside')aim.x=-10;
    if(!calm && name==='roadside'){
      eye.x+=.042*Math.sin(time*1.67);
      aim.y+=.23*Math.sin(time*1.98)+.05*Math.cos(time*7.);
      aim.x+=.17*Math.sin(time*1.3)+.047*Math.sin(time*5.3);
    }
    let fov=shot.fov*(narrow && shot.fov>25?1.13:1),near=shot.near;
    air=name==='beachLongLens'&&!calm?1:0;
    guard=name==='padCam'?1:0;
    if(transition){
      const a=transition;
      const q=T.MathUtils.smootherstep(time,a.start,a.start+a.sec);
      eye.lerp(a.eye,1-q);aim.lerp(a.aim,1-q);
      // Ease the angular scale in log space to avoid a jump at the 2° lens.
      fov=Math.exp(T.MathUtils.lerp(Math.log(a.fov),Math.log(fov),q));
      near=Math.min(near,a.near);
      air=T.MathUtils.lerp(a.air,air,q);guard=T.MathUtils.lerp(a.guard,guard,q);
      if(q>=1)transition=null;
    }
    camera.position.copy(eye);target.copy(aim);
    for(let i=pulses.length-1;i>=0;i--){
      const wave=pulses[i], age=time-wave.start;
      if(age>3){pulses.splice(i,1);continue;}
      if(age<0||calm)continue;
      const x=age*wave.freq*TAU;
      const amp=wave.gain*eye.distanceTo(aim)*Math.tan(fov*Math.PI/360)*.032*Math.exp(-age*1.94);
      aim.x+=amp*Math.sin(x*.741);aim.y+=amp*(Math.sin(x)+Math.sin(x*1.75)*.45);
      aim.z+=amp*Math.cos(x*1.26);
    }
    camera.lookAt(aim);
    camera.near=near;camera.fov=fov;camera.updateProjectionMatrix();camera.updateMatrixWorld();
  }
  function blend(next,sec=1){
    if(!Object.prototype.hasOwnProperty.call(presets,next))return false;
    transition=sec>0?{sec,start:time,eye:camera.position.clone(),aim:target.clone(),fov:camera.fov,near:camera.near,air,guard}:null;
    name=next;update(0);return true;
  }
  function cut(next){return blend(next,0);}
  function shake(intensity=1,freq=12){
    const delay=camera.position.distanceTo(source)/343;
    pulses.push({start:time+delay,gain:clamp(intensity,0,6),freq:clamp(freq,1,55)});
    return delay;
  }
  function resize(w,h){camera.aspect=w/Math.max(1,h);update(0);}
  update(0);
  return {camera,presets,cut,blend,shake,resize,update,post,get name(){return name;},
    render(scene){post.render(scene,camera,time,air,guard);},dispose:post.dispose};
}
