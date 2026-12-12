import * as T from 'three'

// Depth-aware lens. One pass, no post buffers on the low tier.
export function lens(ctx,scene,camera){
  const r=ctx.renderer
  if(!ctx.profile.post)return {draw(){r.render(scene,camera)},resize(){},dispose(){}}
  const hdr=r.extensions.has('EXT_color_buffer_float')
  const target=new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthTexture:new T.DepthTexture(1,1)})
  const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const u={tex:{value:target.texture},depth:{value:target.depthTexture},px:{value:new T.Vector2()},focus:{value:3},strength:{value:0},seed:{value:0}}
  const m=new T.ShaderMaterial({
    uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 v;uniform sampler2D tex,depth;
      uniform vec2 px;uniform float focus,strength,seed;
      void main(){
        float d=texture2D(depth,v).x;
        float z=.028*32./(32.-d*31.972);
        float blur=smoothstep(.1,1.,abs(z-focus)/max(.21,focus));
        float rad=.54+strength*blur;
        vec3 col=texture2D(tex,v).rgb*2.;
        for(int i=0;i<6;i++){
          float f=1.04719755*float(i)+.36;
          col+=texture2D(tex,v+vec2(cos(f),sin(f))*px*rad).rgb;
        }
        col*=.125;
        col=mix(vec3(dot(col,vec3(.275,.61,.115))),col,.865);
        col*=vec3(.956,.974,1.018);
        float mask=1.-.59*dot(v-.5,v-.5);
        gl_FragColor=vec4(col*mask,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy+seed,vec2(.06711056,.00583715))))-.5;
        gl_FragColor.rgb+=grain*.017;
      }`
  })
  const g=new T.PlaneGeometry(2,2)
  quad.add(new T.Mesh(g,m))
  return {
    resize(w,h,dpr){
      const scale=Math.min(dpr,1920/Math.max(w,h))
      const W=Math.max(1,Math.round(w*scale)),H=Math.max(1,Math.round(h*scale))
      target.setSize(W,H);u.px.value.set(1/W,1/H)
    },
    draw(focus,close,t,refresh=true){
      u.focus.value=focus;u.strength.value=close?3.3:.36;u.seed.value=Math.floor(t*19)%37
      const old=r.getRenderTarget()
      if(refresh){r.setRenderTarget(target);r.render(scene,camera)}
      r.setRenderTarget(old);r.render(quad,ortho)
    },
    dispose(){m.dispose();g.dispose();target.dispose()}
  }
}
