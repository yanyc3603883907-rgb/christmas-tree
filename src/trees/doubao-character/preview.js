import {createRenderer} from '../../core/renderer.js'
import {tierProfile} from '../../core/quality.js'
import {getSettings} from '../../core/settings.js'
import {mount} from './lab.js'
const canvas=document.querySelector('canvas')
const state=createRenderer(canvas)
const params=new URLSearchParams(location.search)
const quality=params.get('quality') || state.tier
const ctx={canvas,params,quality,profile:tierProfile[quality],size:state,renderer:state.renderer,
  asset:path=>'/assets/'+path,settings:getSettings,ui:document.querySelector('#ui'),progress(){}}
async function main(){
  const lab=await mount(ctx)
  const off=state.onResize(lab.resize)
  let last=performance.now()
  function frame(now){
    lab.update(Math.min(.05,(now-last)/1000),now*.001)
    last=now
    request=requestAnimationFrame(frame)
  }
  let request=requestAnimationFrame(frame)
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(request);off();lab.dispose()},{once:true})
}
window.ready=main()
