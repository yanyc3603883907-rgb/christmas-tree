import * as T from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { uniforms, output } from './common.js';

// Five taps per octave. Threshold only the first level, in linear light.
const vertexShader = `varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const filter = `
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
  }`;
const composite = `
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
    ${output}
    gl_FragColor.rgb+=.011*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
  }`;

export function preview(ctx,scene,camera,haze) {
  const r=ctx.renderer;
  const post=ctx.profile.post && r.extensions.has('EXT_color_buffer_float');
  if(!post) return {resize(){},render(){r.render(scene,camera);},dispose(){}};
  const target=(depthBuffer=false)=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer});
  const frame=target(true), distorted=target(), bloom=Array.from({length:4},()=>target());
  const opaque=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1)});
  const depthMaterial=new T.MeshDepthMaterial({colorWrite:false});
  const blur=new T.ShaderMaterial({vertexShader,fragmentShader:filter,depthTest:false,depthWrite:false,
    uniforms:uniforms({source:null,threshold:true})});
  const finish=new T.ShaderMaterial({vertexShader,fragmentShader:composite,depthTest:false,depthWrite:false,
    uniforms:uniforms({source:null,b1:bloom[0].texture,b2:bloom[1].texture,b3:bloom[2].texture,b4:bloom[3].texture})});
  const quad=new FullScreenQuad(blur);
  return {
    depth:opaque.depthTexture,
    resize(w,h,dpr) {
      const ratio=Math.min(dpr,ctx.quality==='high'?1.6:1.25);
      [frame,opaque,distorted].forEach(rt=>rt.setSize(Math.floor(w*ratio), Math.floor(h*ratio)));
      bloom.forEach((rt,i)=>rt.setSize(Math.max(1,frame.width>>(i+1)),Math.max(1,frame.height>>(i+1))));
    },
    render(fx) {
      const prev=r.getRenderTarget();
      const mask=camera.layers.mask;
      const override=scene.overrideMaterial;
      try {
        camera.layers.set(0);
        r.setRenderTarget(opaque);
        scene.overrideMaterial=depthMaterial;
        r.render(scene,camera);
        camera.layers.mask=mask;
        scene.overrideMaterial=override;
        r.setRenderTarget(frame);
        r.render(scene,camera);
        if(haze.pass.enabled) haze.pass.render(r,distorted,frame);
        const color=haze.pass.enabled?distorted.texture:frame.texture;
        quad.material=blur;
        bloom.forEach((rt,i)=>{
          blur.uniforms.source.value=i?bloom[i-1].texture:color;
          blur.uniforms.threshold.value=i===0;
          r.setRenderTarget(rt);
          quad.render(r);
        });
        r.setRenderTarget(prev);
        finish.uniforms.source.value=color;
        quad.material=finish;
        quad.render(r);
      } finally {
        camera.layers.mask=mask;
        scene.overrideMaterial=override;
        r.setRenderTarget(prev);
      }
    },
    dispose(){
      [frame,distorted,opaque,...bloom,depthMaterial,quad,blur,finish].forEach(x=>x.dispose());
    }
  };
}
