import * as T from 'three'

// Capture once per lighting setup. Because convolution is linear we can
// dissolve the packed radiance maps directly, including the rough mips.
export function radiance(ctx){
  const r=ctx.renderer
  const cube=new T.WebGLCubeRenderTarget(ctx.quality==='low'?64:128,{type:T.HalfFloatType})
  const eye=new T.CubeCamera(.1,175,cube)
  const gen=new T.PMREMGenerator(r)
  const maps=new Map()
  const uniforms={a:{value:null},b:{value:null},phase:{value:0}}
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,depthWrite:false,depthTest:false,
    vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'varying vec2 v; uniform sampler2D a,b; uniform float phase; void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),phase);}'
  }))
  quad.frustumCulled=false
  const flat=new T.OrthographicCamera()
  let blend
  function take(id,scene,point){
    if(!maps.has(id)){
      if(point)eye.position.copy(point)
      else eye.position.setScalar(0)
      eye.update(r,scene)
      const target=gen.fromCubemap(cube.texture)
      target.texture.name='Gulf / '+id
      maps.set(id,target)
    }
    return maps.get(id).texture
  }
  function dissolve(a,b,f){
    if(!blend){
      blend=new T.WebGLRenderTarget(a.image.width,a.image.height,{type:T.HalfFloatType,depthBuffer:false})
      blend.texture.mapping=T.CubeUVReflectionMapping
    }
    const prior=r.getRenderTarget()
    uniforms.a.value=a;uniforms.b.value=b;uniforms.phase.value=f
    try{r.setRenderTarget(blend);r.render(quad,flat)}
    finally{r.setRenderTarget(prior)}
    return blend.texture
  }
  return {take,dissolve,has:key=>maps.has(key),dispose(){
    for(const target of maps.values())target.dispose()
    cube.dispose();gen.dispose();blend?.dispose()
    quad.geometry.dispose();quad.material.dispose()
  }}
}
