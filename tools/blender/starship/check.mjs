// Independent geometry check. Run at repo root, after build.py.
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import assert from 'node:assert/strict'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { Box3, Vector3 } from 'three'
for (const lod of ['', '-lod']) {
  const path = 'public/assets/spacex/vehicle/starship' + lod + '.glb'
  const bytes = readFileSync(path)
  const {scene} = await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')
  const parts = new Map()
  let count = 0
  scene.traverse(m => {
    if (!m.isMesh) return
    const key = m.userData.name
    assert(key && !parts.has(key),key)
    parts.set(key,m)
    count += (m.geometry.index || m.geometry.attributes.position).count / 3
    assert(m.geometry.attributes.normal)
    if(m.userData.kind==='barrel') assert(m.geometry.attributes.uv)
    assert(m.geometry.attributes.color)
  })
  const get = pattern => [...parts].filter(([k])=>pattern.test(k)).map(([,m])=>m)
  const b = get(/^booster\/raptor_/), s = get(/^ship\/raptor_/)
  assert.equal(b.length,33)
  assert.equal(s.length,6)
  assert.equal(get(/gridfin/).length,3)
  assert.equal(get(/flap_/).length,4)
  assert.equal(s.filter(m=>m.userData.vacuum).length,3)
  assert.equal(b.filter(m=>m.userData.tvc).length,13)
  assert.equal(s.filter(m=>m.userData.tvc).length,3)
  for (const [k,r] of [[3,1.1],[10,2.5],[20,4.4]]) {
    assert.equal(b.filter(m=>Math.abs(Math.hypot(m.position.x,m.position.z)-r)<.01).length,k)
  }
  const bounds = new Box3().setFromObject(scene,true)
  assert(Math.abs(bounds.max.y-124.4)<.01)
  assert(Math.abs(bounds.min.y+.5)<.01)
  assert(count<=(lod?60000:600000))
  console.log({path, count, meshes:parts.size, dimensions:bounds.getSize(new Vector3()).toArray(), gzip:gzipSync(bytes).length})
}
