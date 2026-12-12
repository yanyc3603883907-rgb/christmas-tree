import * as T from 'three';
import {V,kit} from './kit.js';
import {atmosphere,surfaces} from './air.js';
import {buildTower,buildMount,buildFarm,deckHeight,mastX} from './pad.js';
import {coast} from './coast.js';
import {buildBay} from './bay.js';
import {atmosphereFX,waterPlate} from './lights.js';
import {createCameras} from './cameras.js';

export async function createStarbase(ctx,{timeOfDay='dawn'}={}){
  const group=new T.Group();
  group.name='Starbase • Boca Chica';
  const air=atmosphere(ctx,group);
  const materials=surfaces(air.u);
  const k=kit(materials,ctx.quality==='low');
  const tower=buildTower(group,k);
  const olm=buildMount(group,k);
  const farm=buildFarm(group,k);
  const bay=buildBay(group,k,air.u);
  const shore=coast(ctx,group,k,air.u);
  const traffic=new T.Group();
  traffic.name='SH 4 / night shift';
  traffic.position.set(134,0,-119);
  const car=k.batch(traffic);
  car.box(0x949393,0,1,0,4.9,.91,1.97);
  car.box(0x343c42,-.36,1.69,0,2.37,.55,1.89);
  car.box(0x999895,-.36,2.01,0,2.41,.1,1.93);
  for(const side of [-1,1]){
    car.drum(0x212328,side*1.53,.42,0,.42,2.04,undefined,[Math.PI/2,0,0]);
    car.box(0xfffaf0,-2.48,1.15,side*.73,.14,.33,.43,0,'lamp');
    car.box(0xd52616,2.46,1.19,side*.76,.08,.45,.31,0,'lamp');
  }
  car.finish();
  group.add(traffic);traffic.visible=false;
  const ventMist=atmosphereFX(group,k,air.u,farm.ventPoints);
  const setDeluge=waterPlate(olm,k,air.u);
  const cameras=createCameras(ctx,air.u.field.value);
  let dirty=true,disposed=false,elapsed=0,shadowDirty=false,lastShadow=-1;
  const move=fn=>value=>{fn(value);shadowDirty=true;};
  function setTimeOfDay(name){if(air.setTimeOfDay(name)&&typeof name!=='number')dirty=true;}
  setTimeOfDay(timeOfDay);
  function update(dt,t,camera,cloudTime){
    if(disposed)return;
    elapsed=t??elapsed+dt;
    if(shadowDirty && (elapsed-lastShadow>.095 || elapsed<lastShadow)){
      air.sun.shadow.needsUpdate=true;
      lastShadow=elapsed;shadowDirty=false;
    }
    air.u.roadLight.value=traffic.visible?1:0;
    cameras.update(dt);
    air.update(elapsed,cloudTime);
    k.lod(camera??cameras.camera);
  }
  // Optional rendering path for the director. An external composer can call
  // prepare() alone and run its own post effects and tone mapping.
  function prepare(scene,camera=cameras.camera){
    air.attach(scene);
    k.lod(camera);
    shore.reflect(scene,camera,elapsed,dirty);
    dirty=false;
  }
  function render(scene){
    prepare(scene);
    cameras.render(scene);
  }
  function dispose(){
    if(disposed)return;
    disposed=true;
    shore.dispose();cameras.dispose();air.dispose();bay.contactMap.dispose();
    const mats=new Set(Object.values(materials)),geos=new Set();
    group.traverse(o=>{
      if(o.geometry)geos.add(o.geometry);
      if(o.material)mats.add(o.material);
      if(o.isInstancedMesh)o.dispose();
    });
    geos.forEach(g=>g.dispose());
    mats.forEach(m=>{m.map?.dispose();m.dispose();});
    group.removeFromParent();group.clear();
  }
  return {group,traffic,...tower,olm,...farm,...bay,ventMist,setDeluge,
    setChopsticks:move(tower.setChopsticks),setQDArm:move(tower.setQDArm),
    setTimeOfDay,padCenter:V(0,deckHeight,0),towerTop:V(mastX-5,146,3),
    cameras,update,prepare,render,dispose,
    get environment(){return air.environment;},get fogColor(){return air.u.airTint.value;},
    aloft:air.aloft,probes:air.probes,sun:air.sun,steel:materials.bare};
}
