import assert from 'node:assert/strict';
import * as T from 'three';
import { tierProfile } from '../../../src/core/quality.js';

// No DOM or GPU here. Browser screenshots exercise the real texture and GLSL.
const camera=new T.PerspectiveCamera(39,844/390,.3,3200);
camera.position.set(35,7,167);
camera.lookAt(1,42,0);
const load=T.TextureLoader.prototype.load;
T.TextureLoader.prototype.load=()=>new T.Texture();
try {
  for(const quality of ['low','mid','high']){
    const ctx={quality,profile:tierProfile[quality],asset:x=>x};
    for(const name of ['plume','groundcloud','reentry','hotstaging','boostback','splashdown']){
      const {create}=await import('../../../src/trees/spacex/vfx/'+name+'.js');
      const fx=create(ctx);
      const root=fx.object3d;
      const scene=new T.Scene();
      scene.add(root);
      function sample(t) {
        fx.update(.016,t,camera);
        let values=[];
        root.traverseVisible(o=>{
          if(o.isLight) values.push(o.intensity);
          if(!o.geometry?.isInstancedBufferGeometry) return;
          values.push(o.geometry.instanceCount);
          for(const a of Object.values(o.geometry.attributes)){
            if(a.isInstancedBufferAttribute)
              values.push(...a.array.subarray(0,a.itemSize*o.geometry.instanceCount));
          }
        });
        assert(values.every(Number.isFinite),name+' t='+t);
        return values;
      }
      const before=sample(5);
      if(name==='groundcloud'){
        const spray=sample(-1);
        const g=root.children.find(o=>o.isMesh).geometry;
        for(const t of [2,4,7]){
          sample(t);
          const {centerSize:c,shape,light}=g.attributes;
          let left=0, right=0, top=0;
          for(let i=0;i<g.instanceCount;i++){
            if(shape.getZ(i)<.3) continue;
            assert(light.getY(i)>0);
            const radius=.38*c.getW(i);
            left=Math.min(left,c.getX(i)-radius);
            right=Math.max(right,c.getX(i)+radius);
            top=Math.max(top,c.getY(i)+radius*shape.getX(i));
          }
          assert(right-left>100 && top>15);
          console.log(quality,t+'s',Math.round(right-left)+'m span',Math.round(top)+'m crest (estimated)');
        }
        assert.deepEqual(sample(-1),spray);
        fx.set('power',0);
        sample(4);
        for(let i=0;i<g.instanceCount;i++) assert.equal(g.attributes.light.getY(i),0);
        fx.set('power',1);
      }
      for(const t of [-3,0,.22,.58,1.04,3.6,7,13.8,17,88,247,251]) sample(t);
      assert.deepEqual(sample(5),before);
      if(name==='plume'){
        assert.equal(root.children.find(o=>o.isMesh).geometry.instanceCount,34);
        fx.set('throttle',0);
        sample(5);
        assert.equal(fx.light.intensity,0);
      }
      fx.stop();
      assert(!root.visible);
      fx.start();
      assert(root.visible);
      fx.dispose();
      fx.dispose();
      assert.equal(scene.children.length,0);
    }
    console.log(quality,'OK');
  }
} finally {
  T.TextureLoader.prototype.load=load;
}
