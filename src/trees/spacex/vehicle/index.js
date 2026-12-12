import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { makeDecals } from './decals.js'
import { makeDecorations } from './decorations.js'
import { finishes } from './materials.js'

const clamp = x => THREE.MathUtils.clamp(Number(x) || 0, 0, 1)
const up = new THREE.Vector3(0, 1, 0)
const vec = a => new THREE.Vector3().fromArray(a)
const radial = deg => new THREE.Vector3(0, 0, 1).applyAxisAngle(up, THREE.MathUtils.degToRad(deg))

export async function createStarship(ctx, { lod = 'high' } = {}) {
  const low = lod === 'low' || lod === 'far'
  const url = file => ctx.asset('spacex/vehicle/' + file)
  const [gltf, texture] = await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url(low ? 'starship-lod.glb' : 'starship.glb')),
    new THREE.TextureLoader().loadAsync(url('steel-' + (low || ctx.quality === 'low' ? 1024 : 2048) + '.webp'))
  ])
  const group = gltf.scene
  group.name = 'starship'
  const booster = group.getObjectByName('booster')
  const ship = group.getObjectByName('ship')
  const parts = Object.create(null)
  const coating = finishes(texture, ctx, booster, ship)
  const poses = new Map()
  const old = new Set()
  const buffers = new Set()
  const engines = []
  group.traverse(obj => {
    if (!obj.isMesh) return
    // GLTFLoader sanitizes slashes but keeps the original glTF name in extras.
    const key = obj.userData.name || obj.name
    obj.name = key
    parts[key] = obj
    const data = obj.userData
    old.add(obj.material)
    buffers.add(obj.geometry)
    obj.material = coating.materialFor(obj)
    const pos = obj.position.clone()
    const axis = data.hinge ? vec(data.hinge) : radial(data.azimuth || 0)
    const direction = pos.clone().setY(0).normalize()
    if (!direction.lengthSq()) direction.copy(axis)
    poses.set(obj, { pos, axis, direction, rest: obj.quaternion.clone() })
    if (data.kind === 'engine') {
      const i = Number(key.split('_').pop()) + (obj.parent === ship ? 33 : 0)
      engines[i] = obj
    }
  })
  old.forEach(m => m.dispose())
  const stack = ship.position.y
  const fins = [0, 1, 2].map(i => parts['booster/gridfin_' + i])
  const flaps = { fwdL: 'fwd_L', fwdR: 'fwd_R', aftL: 'aft_L', aftR: 'aft_R' }
  const turn = (part, angle) => {
    const { rest, axis } = poses.get(part)
    part.quaternion.setFromAxisAngle(axis, angle).multiply(rest)
  }
  let gap = 0
  let spread = 0
  const door = parts['ship/payload_door']
  const doorSlide = new THREE.Vector3()
  const doorBase = door.position.clone()
  function openPayloadDoor(t) {
    // The curved leaf cannot rotate around a straight axis through its apex.
    // The top link withdraws it into the bay before lifting it behind the skin.
    const [depth, lift, tilt] = door.userData.track
    const retract = THREE.MathUtils.smootherstep(clamp(t), 0, .42)
    const raise = THREE.MathUtils.smootherstep(clamp(t), .32, 1)
    door.rotation.x = -tilt * retract
    doorSlide.set(0, lift * raise, depth * retract)
    door.position.copy(doorBase).add(doorSlide)
  }
  function explode(t, { mode = 'radial' } = {}) {
    t = clamp(t)
    const axial = mode === 'axial'
    // Clear the raised interstage dome before the vacuum bells descend.
    spread = (axial ? 49 : 30) * THREE.MathUtils.smootherstep(t, 0, .91)
    ship.position.y = stack + gap + spread
    for (const [obj, {pos, direction}] of poses) {
      const data = obj.userData
      const upper = obj.parent === ship
      const h = pos.y / obj.parent.userData.height
      const lag = .23 * (1 - h) + .095 * (1 + direction.x)
      const u = THREE.MathUtils.smootherstep(t, lag, 1)
      const p = obj.position.copy(pos)
      if (!u) continue
      const barrel = data.kind === 'barrel' || data.kind === 'nose'
      if (data.kind === 'engine') {
        const r = Math.hypot(pos.x, pos.z)
        p.addScaledVector(direction, u * r * (axial ? .46 : 2.75))
        p.y -= u * ((axial ? 17 : 10) - r * 1.22)
      } else if (barrel) {
        p.y += u * (h * (axial ? 24 : 10) + (data.kind === 'nose' ? 5 : 0))
      } else if (/shield|conduits|hsr/.test(obj.name)) {
        p.y += u * (obj.name.endsWith('hsr') ? (axial ? 29 : 15) : obj.name.endsWith('shield') ? -4 : -1)
      } else {
        const distance = data.kind === 'panel' ? 17 : data.kind === 'door' ? 13 : 8
        p.addScaledVector(direction, (axial ? .47 : 1) * distance * u)
        p.y += u * (h * (axial ? 23 : 10) + (upper && data.forward ? 4 : 0))
      }
    }
    doorBase.copy(door.position)
    door.position.add(doorSlide)
    group.updateWorldMatrix(true, true)
  }
  let disposed = false
  const api = {
    group, booster, ship, parts, engines, lod, texture,
    setFrost(b, s) { coating.frost.value.set(clamp(b), clamp(s)) },
    setHeat(h) { coating.heat.value = clamp(h) },
    setFlaps(angles) {
      for (const [key, suffix] of Object.entries(flaps)) {
        if (Number.isFinite(angles[key])) {
          const flap = parts['ship/flap_' + suffix]
          turn(flap, angles[key] * flap.userData.side)
        }
      }
    },
    setGridFins(angles) {
      fins.forEach((obj, i) => { if (Number.isFinite(angles[i])) turn(obj, angles[i]) })
    },
    setEngineGimbal(i, x, y) {
      const engine = engines[i]
      if (!engine?.userData.tvc) return false
      engine.quaternion.setFromEuler(new THREE.Euler(x, 0, y)).multiply(poses.get(engine).rest)
      return true
    },
    openPayloadDoor,
    separate(t) {
      gap = 27 * clamp(t) ** 2
      ship.position.y = stack + gap + spread
    },
    explode,
    update(dt) {
      if (disposed) return
      api.decorations.update(dt)
      api.decals.update(dt)
    },
    dispose() {
      if (disposed) return
      disposed = true
      api.decorations.dispose()
      api.decals.dispose()
      group.removeFromParent()
      coating.dispose()
      buffers.forEach(g => g.dispose())
      poses.clear()
    }
  }
  group.updateWorldMatrix(true, true)
  api.decals = makeDecals(api, ctx)
  api.decorations = makeDecorations(api, ctx, coating.lighting)
  return api
}
