import {createRenderer} from '../../../src/core/renderer.js';
import {getSettings,setSetting} from '../../../src/core/settings.js';
import {mount} from '../../../src/trees/spacex/starbase/lab.js';

async function preview(){
  const params=new URLSearchParams(location.search);
  if(['low','mid','high'].includes(params.get('tier')))setSetting('quality',params.get('tier'));
  const canvas=document.querySelector('#gl');
  const r=createRenderer(canvas);
  const app=await mount({renderer:r.renderer,canvas,ui:document.querySelector('#tree-ui'),
    size:{width:r.width,height:r.height,dpr:r.dpr},quality:r.tier,profile:r.profile,
    settings:getSettings,params,asset:path=>window.previewFiles?.[path]||'assets/'+path,progress:()=>{}});
  app.resize(r.width,r.height,r.dpr);
  r.onResize(app.resize);
  if(params.get('still')==='1'){
    // Explicit frames keep SwiftShader from filling the compositor queue.
    window.stepPreview=()=>app.update(.05,performance.now()*.001);
    window.stepPreview();
    return;
  }
  let last=performance.now();
  const frame=now=>{
    app.update(Math.min(.05,(now-last)*.001),now*.001);
    last=now;requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
preview();
