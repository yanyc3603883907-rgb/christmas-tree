import { createRenderer } from '../../../src/core/renderer.js';
import { getSettings } from '../../../src/core/settings.js';
import { mount } from '../../../src/trees/spacex/vfx/lab.js';
const canvas=document.querySelector('#gl'), state=createRenderer(canvas);
const {width,height,dpr}=state;
const params=new URLSearchParams(location.search);
const lab=mount({
  renderer:state.renderer, canvas, ui:document.querySelector('#tree-ui'),
  quality:state.tier,profile:state.profile, size:{width,height,dpr},
  params, settings:getSettings, asset:url=>'assets/'+url, progress() {}
});
lab.resize(width,height,dpr);
state.onResize(lab.resize);
let then=performance.now();
function frame(t){
  lab.update(Math.min(.05,(t-then)/1000),t/1000);
  then=t;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__trial = { lab,state,params };
