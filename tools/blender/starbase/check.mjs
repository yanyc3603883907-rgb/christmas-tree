import assert from 'node:assert/strict';
import * as T from 'three';
import {kit,V} from '../../../src/trees/spacex/starbase/kit.js';
import {buildTower,buildFarm,buildMount} from '../../../src/trees/spacex/starbase/pad.js';
import {createCameras} from '../../../src/trees/spacex/starbase/cameras.js';

const stage=new T.Group();
const k=kit({steel:new T.MeshStandardMaterial(),frost:new T.MeshStandardMaterial()},false);
const tower=buildTower(stage,k);
buildMount(stage,k);
const farm=buildFarm(stage,k);
assert.equal(farm.ventPoints.length,10);
assert.ok(farm.ventPoints.every(v=>v.isVector3 && v.y>0 && v.x<0));
tower.setChopsticks({height:109,open:0,swing:0});
const rails=tower.arms.map(a=>a.localToWorld(V(14.8,0,0)));
for(const p of rails){
  assert.ok(Math.abs(p.x)<1e-6);
  assert.ok(Math.abs(Math.abs(p.z)-4.85)<1e-6);
  assert.equal(p.y,109);
}
tower.setChopsticks({open:1});
assert.ok(tower.arms[0].localToWorld(V(14.8,0,0)).z < -12);
tower.setQDArm(1);
assert.ok(Math.abs(tower.qdArm.rotation.y)>1.5);
assert.equal(tower.carriage.position.y,109);
const plate=tower.qdArm.getObjectByName('QD plate');
tower.setQDArm({connected:true});
const docked=plate.getWorldPosition(V());
tower.setQDArm({open:.18});
const released=plate.getWorldPosition(V());
assert.ok(released.x<docked.x-1 && Math.abs(released.z-docked.z)<.001);
tower.setChopsticks({height:300,swing:-6,open:-1});
assert.equal(tower.carriage.position.y,134);
assert.equal(tower.arms[1].parent.rotation.y,-1.32);
assert.ok(tower.arms.every(a=>a.rotation.y===0));
tower.setChopsticks({height:-100});
assert.equal(tower.carriage.position.y,22);
const c=createCameras({size:{width:844,height:390},settings:()=>({})},null);
for(const [w,h] of [[844,390],[390,844],[1600,900],[2000,900]]){
  c.resize(w,h);
  for(const name of Object.keys(c.presets)){
    assert.ok(c.cut(name));
    const matrix=c.camera.projectionMatrix.elements;
    assert.ok(matrix.every(Number.isFinite));
    if(['droneOrbit','panorama','beachLongLens','roadside'].includes(name)){
      for(const p of [V(0,0,0),V(-30,146,3),V(0,144,0)]){
        const ndc=p.project(c.camera);
        assert.ok(Math.abs(ndc.y)<1 && Math.abs(ndc.x)<1,name+' '+w+' × '+h+' '+ndc.toArray());
      }
    }
  }
}
c.cut('beachLongLens');
const delay=c.shake(1,13);
assert.ok(delay>15 && delay<17);
const q=c.camera.quaternion.clone();
c.update(delay-.001);
assert.ok(q.angleTo(c.camera.quaternion)<1e-6);
c.update(.013);
assert.ok(q.angleTo(c.camera.quaternion)>1e-6);
c.update(4);
c.blend('towerCam',2);
c.update(1);
assert.ok(c.camera.fov>2.13 && c.camera.fov<67);
c.update(1.1);
assert.equal(c.name,'towerCam');
assert.ok(c.camera.position.distanceTo(V(...c.presets.towerCam().from))<1e-6);
assert.equal(c.cut('unknown'),false);
assert.equal(c.name,'towerCam');
const still=createCameras({size:{width:844,height:390},settings:()=>({reducedMotion:true})},null);
for(const name of ['roadside','droneOrbit','beachLongLens']){
  still.cut(name);
  const transform=still.camera.matrixWorld.clone();
  still.update(still.shake(2,10)+.015);
  assert.ok(transform.equals(still.camera.matrixWorld));
}
still.dispose();c.dispose();k.dispose();
console.log('Passed: anchors, rails, QD, four aspect ratios, time of flight and camera transition.');
