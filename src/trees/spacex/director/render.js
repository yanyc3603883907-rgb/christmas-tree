import * as T from 'three'
import {EffectComposer,EffectPass,BloomEffect,ToneMappingEffect,ToneMappingMode,
  SMAAEffect,SMAAPreset,VignetteEffect,NoiseEffect,BlendFunction} from 'postprocessing'
import {create as plume} from '../vfx/plume.js'
import {create as venting} from '../vfx/venting.js'
import {create as groundcloud} from '../vfx/groundcloud.js'
import {create as hotstaging} from '../vfx/hotstaging.js'
import {create as boostback} from '../vfx/boostback.js'
import {create as reentry} from '../vfx/reentry.js'
import {create as debris} from '../vfx/debris.js'
import {create as heathaze} from '../vfx/heathaze.js'

export function output(ctx,scene,camera){
  const r=ctx.renderer
  const old={autoClear:r.autoClear,toneMapping:r.toneMapping,toneMappingExposure:r.toneMappingExposure}
  const shadows=r.shadowMap.enabled,reset=r.info.autoReset
  const stats={calls:0,triangles:0}
  const hdr=ctx.profile.post&&r.extensions.has('EXT_color_buffer_float')
  const haze=heathaze(ctx,{radius:16,length:115})
  let composer,bloom
  if(hdr){
    composer=new EffectComposer(r,{frameBufferType:T.HalfFloatType})
    const noise=new NoiseEffect({blendFunction:BlendFunction.SOFT_LIGHT})
    noise.blendMode.opacity.value=.095
    bloom=new BloomEffect({blendFunction:BlendFunction.ADD,intensity:.22,mipmapBlur:true,
      levels:5,luminanceThreshold:1.32,luminanceSmoothing:.44,radius:.61})
    composer.addPass(new EffectPass(camera,bloom,new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC}),
      new VignetteEffect({offset:.31,darkness:.41}),noise))
    composer.addPass(new EffectPass(camera,new SMAAEffect({preset:ctx.quality==='high'?SMAAPreset.HIGH:SMAAPreset.LOW})))
    for(const buffer of [composer.inputBuffer,composer.outputBuffer]){
      buffer.depthTexture=new T.DepthTexture(buffer.width,buffer.height)
    }
  }
  r.autoClear=true
  r.shadowMap.enabled=ctx.profile.shadows
  r.toneMapping=hdr?T.NoToneMapping:T.ACESFilmicToneMapping
  camera.layers.enable(1)
  function render(state,fx,dt){
    const target=r.getRenderTarget()
    const mask=camera.layers.mask
    try{
      if(state.act==='title')return
      r.toneMappingExposure=state.exposure
      if(!hdr){fx.update(dt,camera);r.render(scene,camera);return}
      // Render solid geometry once. Blit depth to the other framebuffer
      // before drawing smoke. Never sample an attached depth texture.
      const {inputBuffer:a,outputBuffer:b}=composer
      const heat=state.warp&&!ctx.settings().reducedMotion
      const warp=heat||state.lens
      const src=warp?b:a, other=warp?a:b
      fx.depth(other.depthTexture)
      fx.update(dt,camera)
      r.setRenderTarget(src)
      if(fx.live)camera.layers.set(0)
      r.render(scene,camera)
      r.autoClear=false
      if(fx.live){
        r.setRenderTarget(other)
        r.copyTextureToTexture(src.depthTexture,other.depthTexture)
        r.setRenderTarget(src)
        camera.layers.set(1)
        r.render(scene,camera)
        camera.layers.mask=mask
      }
      if(warp){
        const live=state.act==='preview'
        haze.set('lens',state.lens).set('center',state.warp).set('radius',live?89:21).set('strength',heat?(live?.66:1):0).update(dt,state.t,camera)
        haze.pass.render(r,a,b)
      }
      bloom.intensity=state.bloom
      composer.render(dt)
    }finally{
      r.autoClear=true
      r.setRenderTarget(target)
      camera.layers.mask=mask
      stats.calls=r.info.render.calls; stats.triangles=r.info.render.triangles
      r.info.autoReset=reset
    }
  }
  return {render,stats,begin(){r.info.autoReset=false;r.info.reset()},
    resize(w,h){composer?.setSize(w,h,false)},
    dispose(){
      composer?.dispose();haze.dispose()
      Object.assign(r,old);r.shadowMap.enabled=shadows;r.info.autoReset=reset
    }}
}

export function effects(ctx,scene,v){
  const all={}
  function add(key,make,parent,opts){
    const api=make(ctx,opts)
    parent.add(api.object3d)
    api.object3d.traverse(o=>{if(o.isMesh||o.isPoints)o.layers.set(1)})
    all[key]=api.stop()
    return api.object3d
  }
  add('main',plume,v.booster)
  add('upper',plume,v.ship,{ship:true})
  add('mist',venting,scene,{ports:[[4.3,63,-1,8,1.3],[4.3,118,-1,11,1.1],[-4,96,2,-8,1.25],[3,21,-3,4,1.8]],warm:.22})
  add('residual',venting,scene,{ports:[[3,0,-2,6,1.2],[-3,1,1,-5,1.4]],warm:.18})
  add('steam',groundcloud,scene,{ambient:.31})
  add('sparks',debris,scene)
  add('contact',debris,v.booster,{mode:'contact'})
  add('vent',venting,v.booster,{ports:[[4.9,65,0,3,1.7],[-4.9,65,0,-3,1.7]],ambient:1.2,warm:.04})
  add('sep',hotstaging,v.group).position.y=70.3
  add('return',boostback,v.booster)
  add('land',boostback,v.booster,{phase:'landing'})
  add('heat',reentry,v.ship,{parts:v.parts})
  const live=new Map()
  return {
    get live(){return live.size>0},
    start(){for(const api of live.keys())api.stop();live.clear()},
    use(key,t,values={},y){
      const api=all[key]
      api.object3d.visible=true
      if(y!=null)api.object3d.position.y=y
      for(const name in values)api.set(name,values[name])
      live.set(api,t)
    },
    update(dt,camera){for(const [api,t] of live)api.update(dt,t,camera)},
    depth(d){for(const api of live.keys())api.setDepthTexture(d)},
    dispose(){Object.values(all).forEach(a=>a.dispose())}
  }
}
