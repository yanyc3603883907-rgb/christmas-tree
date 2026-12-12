import * as THREE from 'three';
import fieldUrl from './field.jpg';
import lowUrl from './low.jpg';

export function winterField(low) {
  const map = new THREE.TextureLoader().load(low ? lowUrl : fieldUrl);
  map.generateMipmaps = false;
  map.minFilter = THREE.LinearFilter;
  return map;
}

export function grainMap() {
  const pixels = new Uint8Array(128 * 128);
  for (let i = 0; i < pixels.length; i++) pixels[i] = Math.random() * 256;
  const map = new THREE.DataTexture(pixels, 128, 128, THREE.RedFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}
