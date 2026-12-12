import * as T from 'three'

// Multisample before tone mapping. Keep the host's render target intact.
export function studioPass(ctx){
  const r=ctx.renderer
  const msaa=ctx.quality!=='low' && r.capabilities.maxSamples>=2 &&
    r.extensions.has('EXT_color_buffer_float')
  if(!msaa)return {render:(s,c)=>r.render(s,c),dispose(){}}
  const rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,
    samples:Math.min(4,r.capabilities.maxSamples),depthBuffer:true})
  const plane=new T.PlaneGeometry(2,2)
  const film=new T.ShaderMaterial({
    depthTest:false,depthWrite:false,
    uniforms:{frame:{value:rt.texture}},
    vertexShader:`
      varying vec2 loc;
      void main(){loc=uv; gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      uniform sampler2D frame;
      varying vec2 loc;
      void main(){
        vec2 pos=loc-.5;
        vec3 linear=texture2D(frame,loc).rgb;
        gl_FragColor=vec4(linear*(1.-.28*dot(pos,pos)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))-.5;
        gl_FragColor.rgb+=grain*.013;
      }
    `
  })
  const screen=new T.Mesh(plane,film),cam=new T.Camera(),size=new T.Vector2()
  screen.frustumCulled=false
  return {
    render(scene,camera){
      r.getDrawingBufferSize(size)
      rt.setSize(size.x,size.y)
      const old=r.getRenderTarget()
      r.setRenderTarget(rt)
      try { r.render(scene,camera) } finally { r.setRenderTarget(old) }
      r.render(screen,cam)
    },
    dispose(){rt.dispose();film.dispose();plane.dispose()}
  }
}
