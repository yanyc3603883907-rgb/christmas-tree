// 树模块模板 —— 每棵树都按这个接口写。详见 docs/ARCHITECTURE.md
import * as THREE from 'three';

export default {
  id: '_template',

  /**
   * @param {import('../../core/context.js').TreeContext} ctx
   * @returns {Promise<TreeInstance>}
   */
  async mount(ctx) {
    const { renderer } = ctx;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050507);
    const camera = new THREE.PerspectiveCamera(50, ctx.size.width / ctx.size.height, 0.1, 1000);
    camera.position.set(0, 1.6, 5);

    const tree = new THREE.Mesh(
      new THREE.ConeGeometry(1, 2.4, 7),
      new THREE.MeshStandardMaterial({ color: 0x2f5d3a, roughness: 0.8 })
    );
    tree.position.y = 1.2;
    scene.add(tree);
    scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x1a120c, 1.2));
    ctx.progress(1);

    return {
      update(dt, t) {
        tree.rotation.y += dt * 0.3;
        renderer.render(scene, camera);
      },
      resize(w, h) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      },
      pause() {},
      resume() {},
      dispose() {
        scene.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) [].concat(o.material).forEach((m) => m.dispose());
        });
        ctx.ui.innerHTML = '';
      }
    };
  }
};
