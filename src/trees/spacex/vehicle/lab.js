import * as THREE from 'three'
import { createStarship } from './index.js'
import { hangar } from './hangar.js'

// focus xyz, azimuth from belly, elevation, distance, vertical field of view
const views = {
  full: [0,61,0,151,-7,175,45],
  'booster-engines': [0,.36,0,146,-70,12.65,52],
  'ship-tiles': [4.43,89.78,-.73,106,5,3.86,34],
  flaps: [1.25,118.15,0,135,9,22,39],
  explode: [0,75,0,156,-1,214,48],
  decor: [0,61,0,145,-5,174,45],
  decals: [2.56,94.9,-3.67,149,6,5,38],
  frost: [0,42,0,134,9,45,45],
  'decor-detail': [4,66,0,148,15,17,39],
  'payload': [0,108,0,164,7,15,33],
  gridfin: [6.4,65.5,0,139,42,10,36],
  'ship-engines': [0,74,0,195,-81,14.5,42],
  heat: [0,115,0,47,-10,29,45]
}

export async function mount(ctx) {
  ctx.progress(.05)
  const { renderer, params, canvas } = ctx
  const view = Object.hasOwnProperty.call(views, params.get('view')) ? params.get('view') : 'full'
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(42,1,.06,850)
  const [x,y,z,az,el,r,fov] = views[view]
  const target = new THREE.Vector3(x,y,z)
  const orbit = new THREE.Spherical(r, (90-el)*Math.PI/180, az*Math.PI/180)
  const axial = params.get('mode') === 'axial'
  let inspectionLayout
  const vehicle = await createStarship(ctx, { lod: params.get('lod') || (ctx.quality === 'low' && r > 45 ? 'low' : 'high') })
  ctx.progress(.72)
  scene.add(vehicle.group)
  const cleanup = hangar(scene, vehicle.texture, view === 'booster-engines' ? -21 : view === 'explode' ? -12 : -.52, ['decor','heat'].includes(view))
  if (view === 'explode') vehicle.explode(1,{mode: axial?'axial':'radial'})
  if (view === 'frost') vehicle.setFrost(.73,.78)
  if (view === 'heat') vehicle.setHeat(.96)
  if (view === 'flaps') vehicle.setFlaps({ fwdL: .29, fwdR: .21, aftR: .16 })
  if (view === 'decor' || view === 'decor-detail') vehicle.decorations.dress()
  if (view === 'payload') vehicle.openPayloadDoor(1)
  if (view === 'ship-engines') vehicle.booster.visible = false
  if (view === 'gridfin') vehicle.setGridFins([0,.18,0])
  if (view === 'decals') {
    const paste = (id, angle, height, width, turn=0) => {
      const a=THREE.MathUtils.degToRad(angle)
      const n=new THREE.Vector3(Math.sin(a),0,Math.cos(a))
      const p=n.clone().multiplyScalar(4.5).setY(vehicle.ship.position.y+height)
      const i=Math.floor(height/vehicle.ship.userData.pitch)
      vehicle.decals.apply(id,'ship/ring_'+String(i).padStart(2,'0'),p,n,width,turn)
    }
    paste('mission',143,22.84,1.39)
    paste('snowflake',126.5,23.15,.63,.18)
    paste('date',126.5,22.55,1.02)
    paste('remove-before-flight',144,21.75,1.22,-.053)
    paste('holly',157,22.48,.46,.3)
    vehicle.decals.update(6)
  }
  if (view==='ship-tiles' || view==='flaps' || view==='explode') {
    const inspection=new THREE.DirectionalLight(0xe7efff,view==='ship-tiles'?2.2:1.14)
    inspection.position.set(18,8,-6)
    scene.add(inspection)
  }
  const debug = window.__debug ||= {}
  debug.vehicle = vehicle
  vehicle.camera = camera
  vehicle.stats = () => ({ ...renderer.info.render, ...renderer.info.memory, lod: vehicle.lod })

  const fingers = new Map()
  const tool = params.get('tool')
  const ray = new THREE.Raycaster()
  const hitObjects = Object.values(vehicle.parts)
  const pointer = new THREE.Vector2()
  let tap
  if (params.get('restore')==='1') vehicle.decals.load()
  function stamp(event) {
    const rect=canvas.getBoundingClientRect()
    pointer.set(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height)
    ray.setFromCamera(pointer,camera)
    const hit=ray.intersectObjects(hitObjects,false).find(h=>h.object.parent.visible)
    if(!hit) return
    const normal=hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
    if (normal.dot(ray.ray.direction)>0) normal.negate()
    if(vehicle.decals.ids.includes(tool)) {
      const size=THREE.MathUtils.clamp(Number(params.get('size'))||1,.1,4)
      const id=vehicle.decals.apply(tool,hit.object,hit.point,normal,size,Number(params.get('turn'))||0)
      if (id && params.get('save')==='1') vehicle.decals.serialize()
    } else vehicle.decorations.place(tool,hit.point,normal)
  }
  const zoom = ratio => { orbit.radius = THREE.MathUtils.clamp(orbit.radius * ratio, .5, 291) }
  function distance() {
    const [a,b] = [...fingers.values()]
    return Math.max(.5,a.distanceTo(b))
  }
  const listeners = {
    pointerdown(e) {
      const {x,y,r:margin}=ctx.reserved
      if (Math.hypot(e.clientX-x,e.clientY-y)<margin) return
      canvas.setPointerCapture(e.pointerId)
      tap=tool && !fingers.size ? new THREE.Vector2(e.clientX,e.clientY) : null
      fingers.set(e.pointerId, new THREE.Vector2(e.clientX,e.clientY))
    },
    pointermove(e) {
      const v = fingers.get(e.pointerId)
      if (!v) return
      const dx = e.clientX - v.x, dy = e.clientY - v.y
      if (tap && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>5) tap=null
      const prev = fingers.size > 1 && distance()
      v.set(e.clientX,e.clientY)
      if (prev || e.shiftKey) {
        if (prev) zoom(prev / distance())
        target.addScaledVector(new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion), dy*orbit.radius*.001)
        target.addScaledVector(new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion), -dx*orbit.radius*.001)
      } else {
        orbit.theta -= dx*.006
        orbit.phi = THREE.MathUtils.clamp(orbit.phi - dy*.006,.012,Math.PI-.012)
      }
    },
    lostpointercapture(e) { fingers.delete(e.pointerId) },
    pointercancel(e) { fingers.delete(e.pointerId) },
    pointerup(e) {
      if (tap && fingers.has(e.pointerId)) stamp(e)
      tap=null
      fingers.delete(e.pointerId)
    },
    wheel(e) { e.preventDefault(); zoom(Math.exp(.001*e.deltaY)) }
  }
  for (const [type, fn] of Object.entries(listeners)) canvas.addEventListener(type, fn, { passive: false })
  function resize(w,h) {
    camera.aspect = w/h
    if (view === 'explode') {
      // Place the exploded assembly on a horizontal inspection axis. The
      // lab camera stays upright, with a shallow view into the open rings.
      const landscape=w/h>1.18
      const center=axial?86:74
      const span=axial?245:209
      if (inspectionLayout!==landscape) {
        vehicle.group.rotation.set(0,landscape ? .21 : 0,landscape ? -Math.PI/2 : 0,'YZX')
        vehicle.group.rotateY(landscape?4.04:0)
        target.set(0,landscape?45:center,0)
        vehicle.group.position.copy(target).sub(new THREE.Vector3(0,center,0).applyQuaternion(vehicle.group.quaternion))
        orbit.set(landscape?155:214,THREE.MathUtils.degToRad(landscape?79:91),landscape?0:THREE.MathUtils.degToRad(156))
        inspectionLayout=landscape
      }
      camera.fov=2*THREE.MathUtils.radToDeg(Math.atan(landscape?span/(310*camera.aspect):span/428))
      camera.updateProjectionMatrix()
      return
    }
    camera.fov = 2*THREE.MathUtils.radToDeg(Math.atan(Math.tan(fov*Math.PI/360) * Math.max(1, (r>100 ? .32 : .89)/camera.aspect)))
    camera.updateProjectionMatrix()
  }
  resize(ctx.size.width,ctx.size.height)
  ctx.progress(1)
  let paused=false
  return {
    resize,
    pause() { paused=true; fingers.clear() },
    resume() { paused=false },
    update(dt) {
      if (paused) return
      vehicle.update(dt)
      // Precision for millimetre welds when inspecting the stack from a distance.
      const near = Math.max(.04, (orbit.radius-25)*.042)
      if (near !== camera.near) { camera.near=near;camera.updateProjectionMatrix() }
      camera.position.setFromSpherical(orbit).add(target)
      camera.lookAt(target)
      renderer.render(scene,camera)
    },
    dispose() {
      for (const [type, fn] of Object.entries(listeners)) canvas.removeEventListener(type, fn)
      if (debug.vehicle === vehicle) delete debug.vehicle
      vehicle.dispose()
      cleanup()
    }
  }
}
