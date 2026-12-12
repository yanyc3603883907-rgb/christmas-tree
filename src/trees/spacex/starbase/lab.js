import * as T from 'three';
import {createStarbase} from './index.js';

export async function mount(ctx){
  const {params,renderer}=ctx;
  const scene=new T.Scene();
  const previous=renderer.shadowMap.enabled;
  ctx.progress(.12);
  const site=await createStarbase(ctx,{timeOfDay:params.get('tod')||'dawn'});
  ctx.progress(.87);
  scene.add(site.group);
  renderer.shadowMap.enabled=ctx.profile.shadows;
  const {cameras}=site;
  cameras.cut(params.get('cam')||'droneOrbit');
  const value=(param,fallback)=>params.has(param)&&Number.isFinite(+params.get(param))?+params.get(param):fallback;
  site.setChopsticks({height:value('height',57),open:value('chop',.55),swing:value('swing',0)});
  site.setQDArm(value('qd',0));
  site.setDeluge(value('deluge',0));
  const placeholder=new T.Mesh(new T.CylinderGeometry(4.5,4.5,120,64),site.steel);
  placeholder.name='9 × 120 m • lab only';
  placeholder.position.copy(site.padCenter);
  placeholder.position.y+=60;
  placeholder.visible=params.get('stack')!=='0';
  placeholder.castShadow=placeholder.receiveShadow=true;
  scene.add(placeholder);
  // Separate opt-in integration test. The Pad 1 lab is usable even in a
  // checkout without the vehicle task or its binary assets.
  let vehicle=null;
  if(params.get('stack')==='vehicle'){
    const load=import.meta.glob('../vehicle/index.js')['../vehicle/index.js'];
    if(load){
      try{
        const mod=await load();
        vehicle=await mod.createStarship(ctx,{lod:params.get('lod')||'low'});
        vehicle.group.position.copy(site.padCenter);
        vehicle.group.rotation.y=Math.PI/2;
        vehicle.setFrost?.(value('frost',.28),value('frost',.28));
        scene.add(vehicle.group);
        placeholder.visible=false;
      }catch(error){
        vehicle?.dispose();vehicle=null;
        console.warn('Starbase lab • cylinder fallback',error);
      }
    }
  }
  const debug=window.__debug??={};
  // Keep imported standard materials in the same marine layer as the tower.
  // The tower's height-dependent fog is baked into its own shader.
  if(vehicle)scene.fog=new T.FogExp2(site.fogColor,.000148);
  // Match the brightness of the dark side of the stack at water level.
  const proxy=vehicle?site.steel.clone():null;
  if(proxy){
    proxy.color.set(0x747d8a);
    proxy.roughness=.46;
    placeholder.material=proxy;
  }
  const stats={};
  debug.starbase=Object.assign(site,{scene,placeholder,vehicle,camera:cameras.camera,
    cut:cameras.cut,blend:cameras.blend,shake:cameras.shake,
    stats:()=>({quality:ctx.quality,...stats,...renderer.info.memory})});
  ctx.progress(1);
  let paused=false,elapsed=value('t',0);
  return {
    resize:cameras.resize,
    pause(){paused=true;},resume(){paused=false;},
    update(dt){
      if(paused)return;
      elapsed+=dt;
      vehicle?.update(dt);
      site.update(dt,elapsed);
      const info=renderer.info, reset=info.autoReset;
      if(reset)info.reset();
      const before=info.render.calls,faces=info.render.triangles;
      info.autoReset=false;
      try {
        if(!vehicle)site.render(scene);
        else {
          scene.fog.color.copy(site.fogColor);
          // The stack is only a few texels wide in the rough water. Reuse
          // the lab cylinder for this pass instead of redrawing every ring.
          const visible=vehicle.group.visible;
          placeholder.visible=visible;
          vehicle.group.visible=false;
          try{site.prepare(scene);}
          finally{vehicle.group.visible=visible;placeholder.visible=false;}
          cameras.render(scene);
        }
        stats.calls=info.render.calls-before;
        stats.triangles=info.render.triangles-faces;
      }finally{info.autoReset=reset;}
    },
    dispose(){
      if(debug.starbase===site)delete debug.starbase;
      renderer.shadowMap.enabled=previous;
      vehicle?.dispose();
      proxy?.dispose();placeholder.geometry.dispose();placeholder.removeFromParent();
      site.dispose();scene.clear();
    }
  };
}
