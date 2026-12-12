import * as THREE from 'three'
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js'

const key = 'trees2026.spacex.decals.v1'
const cream = '#f4e8ce', red = '#b4281e', ochre = '#e2ac5e', navy = '#0c2031'
const aspects = {
  snowflake: 1, holly: 1, gift: 1, reindeer: 1, merry: 3.7, date: 4,
  mission: 1, number: 1.8, 'no-step': 3.2, 'remove-before-flight': 6.3, stripes: 3.3
}

function print(id, name, number) {
  const canvas = document.createElement('canvas')
  canvas.width = id === 'mission' ? 768 : 512
  canvas.height = Math.round(canvas.width / aspects[id])
  const g = canvas.getContext('2d')
  g.scale(canvas.width/512, canvas.height/512)
  const line = (color, w, ...pts) => {
    g.beginPath()
    g.moveTo(...pts[0])
    for (const p of pts.slice(1)) g.lineTo(...p)
    g.strokeStyle = color
    g.lineWidth = w
    g.stroke()
  }
  function disc(x,y,r,c) {
    g.beginPath(); g.arc(x,y,r,0,2*Math.PI)
    g.fillStyle = c; g.fill()
  }
  function text(str,x,y,font,c,w=470) {
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillStyle = c; g.font = font; g.fillText(str,x,y,w)
  }
  function shape(path,c) {
    g.fillStyle = c; g.fill(new Path2D(path))
  }
  g.lineJoin = 'round'
  g.lineCap = 'round'
  switch (id) {
    case 'snowflake':
      g.translate(256,256)
      for (let i=0; i<6; i++) {
        line(cream,16,[0,0],[0,-228])
        line(cream,14,[-43,-197],[0,-151],[43,-197])
        line(cream,14,[-67,-157],[0,-94],[67,-157])
        line(cream,12,[0,-98],[44,-76],[85,-49])
        disc(0,-225,11,cream)
        g.rotate(Math.PI/3)
      }
      break
    case 'holly':
      for (let i=0; i<2; i++) {
        g.save()
        if (i) { g.translate(512,0); g.scale(-1,1) }
        shape('M245 318Q215 220 255 174Q168 188 145 77Q87 104 24 39Q62 127 25 182Q134 171 111 262Q199 238 245 318', '#174635')
        line(ochre,6,[60,92],[243,315]); g.restore()
      }
      for (const [x,y] of [[210,322],[304,310],[266,391]]) {
        disc(x,y,50,red); disc(x-12,y-17,8,cream)
      }
      break
    case 'gift':
      g.fillStyle=red; g.fillRect(66,175,380,289); g.fillRect(42,133,428,86)
      g.fillStyle=ochre; g.fillRect(226,133,60,331)
      for (let i=0; i<2; i++) {
        g.translate(512,0); g.scale(-1,1)
        shape('M256 154 C19 176 116 -128 256 154 M224 139 C151 12 106 149 224 139',ochre)
      }
      break
    case 'reindeer':
      shape('M42 221 L106 247 Q186 211 276 229 L345 130 L365 112 L398 122 L470 155 L453 179 L386 167 Q377 233 312 309 L367 359 L395 465 L371 465 L348 386 L256 318 L170 326 L96 395 L71 470 L50 470 L69 362 L107 306 L83 272 Z', cream)
      shape('M190 300 L166 381 L204 472 L180 472 L139 390 L144 300 M317 281 L305 392 L352 459 L323 459 L273 381 L266 307 M368 130 L299 92 L335 146',cream)
      line(cream,13,[362,127],[300,61],[264,55],[241,22])
      line(cream,12,[325,86],[317,23]); line(cream,12,[363,123],[379,63],[368,24])
      line(cream,10,[377,71],[414,41]); disc(456,158,13,red)
      break
    case 'mission':
      for (const [r,c] of [[249,cream],[240,navy],[231,ochre],[226,navy],[171,cream],[166,navy]]) disc(256,256,r,c)
      g.save()
      g.beginPath(); g.arc(256,256,163,0,2*Math.PI); g.clip()
      disc(185,558,265,ochre); disc(185,566,266,'#214255')
      shape('M156 353 Q252 293 331 144 Q292 321 156 353',cream)
      shape('M332 116 L339 139 L367 147 L339 151 L331 179 L325 151 L301 147 L326 139',ochre)
      for (const [x,y] of [[132,213],[160,299],[221,153],[249,219],[211,261],[144,185],[360,256],[377,219]]) disc(x,y,3.4,cream)
      text('15',213,214,'bold 80px sans-serif',cream)
      text('26   DEC   2026',255,350,'bold 21px monospace',cream)
      g.restore()
      function arcText(value, bottom) {
        const chars = Array.from(value)
        const step = Math.min(.197,2.31/chars.length)
        chars.forEach((char,i) => {
          g.save(); g.translate(256,256)
          g.rotate((i-(chars.length-1)/2)*step*(bottom?-1:1))
          text(char,0,bottom?199:-197,'bold 33px sans-serif',cream,33); g.restore()
        })
      }
      arcText(name.toUpperCase(),false); arcText('STARSHIP',true)
      disc(58,256,8,ochre); disc(454,256,8,ochre)
      break
    case 'number': text(number,256,280,'900 481px monospace',navy); break
    case 'merry': text('MERRY CHRISTMAS',256,277,'bold 237px Georgia,serif',cream); break
    case 'date':
      g.fillStyle=navy
      g.fillRect(2,51,508,410)
      text('26 DEC 2026',256,269,'bold 275px monospace',cream,423)
      break
    case 'stripes':
      for (let i=0; i<5; i++) {
        shape('M0 489 L57 23 H133 L76 489 Z',i===4?red:ochre)
        g.translate(94,0)
      }
      break
    default: {
      const flag = id==='remove-before-flight'
      g.fillStyle=flag?red:ochre; g.fillRect(5,5,502,502)
      g.strokeStyle=flag?cream:navy; g.lineWidth=4; g.strokeRect(11,24,490,464)
      text(flag?'REMOVE BEFORE FLIGHT':'NO STEP',256,265,'900 335px sans-serif',flag?cream:navy,449)
    }
  }
  const map=new THREE.CanvasTexture(canvas)
  map.colorSpace=THREE.SRGBColorSpace
  map.anisotropy=4
  return map
}

export function makeDecals(vehicle, ctx) {
  const entries = new Map()
  let serial=0
  const v = a => new THREE.Vector3().fromArray(a)
  const list = () => [...entries.values()].map(e => ({...e.data, point:[...e.data.point], normal:[...e.data.normal]}))
  function project(data) {
    const obj=vehicle.parts[data.part]
    if (!obj?.isMesh || !Object.hasOwnProperty.call(aspects,data.decalId)) return
    obj.updateWorldMatrix(true,false)
    const point=obj.localToWorld(v(data.point))
    const z=v(data.normal).normalize()
    const x=new THREE.Vector3(0,1,0).cross(z)
    if (x.lengthSq()<1e-6) x.set(1,0,0)
    x.normalize().applyAxisAngle(z,data.rotation)
    const y=z.clone().cross(x)
    const rotation=new THREE.Matrix4().makeBasis(x,y,z)
    const q=new THREE.Quaternion().setFromRotationMatrix(rotation).premultiply(obj.getWorldQuaternion(new THREE.Quaternion()))
    const w=data.size*obj.getWorldScale(new THREE.Vector3()).x
    const size=new THREE.Vector3(w,w/aspects[data.decalId],Math.max(.09,w*.46))
    const geos=[]
    // A large marking may straddle a seam. Project the same rectangle onto
    // adjacent courses, retaining a separate local mesh for each piece.
    const courses=obj.userData.kind==='barrel'
    for (const part of courses ? obj.parent.children : [obj]) {
      if (part!==obj && (part.userData.kind!=='barrel' || Math.abs(part.position.y-obj.position.y)>data.size+1.85)) continue
      part.updateWorldMatrix(true,false)
      const geo=new DecalGeometry(part,point,new THREE.Euler().setFromQuaternion(q),size)
      if (!geo.attributes.position.count) { geo.dispose(); continue }
      geo.applyMatrix4(part.matrixWorld.clone().invert())
      geos.push({part,geo})
    }
    if (!geos.length) return
    const map=print(data.decalId,data.name,data.number)
    const material=new THREE.MeshPhysicalMaterial({
      map, roughness:.14, clearcoat:1, transparent:true, depthWrite:false, polygonOffset:true,
      polygonOffsetFactor:-2, polygonOffsetUnits:-3, side:THREE.DoubleSide, alphaTest:.035
    })
    material.forceSinglePass=true
    const pieces=geos.map(({part,geo}) => {
      const mesh=new THREE.Mesh(geo,material)
      mesh.name=data.id
      mesh.renderOrder=3
      mesh.raycast=()=>{}
      part.add(mesh)
      return mesh
    })
    entries.set(data.id,{ data, pieces, material, age:0 })
    return data.id
  }
  function remove(id) {
    const e=entries.get(id)
    if (!e) return false
    e.pieces.forEach(m=>{m.removeFromParent();m.geometry.dispose()})
    e.material.map.dispose()
    e.material.dispose()
    return entries.delete(id)
  }
  function dispose() { for (const id of entries.keys()) remove(id) }
  const api={
    ids:Object.keys(aspects), playerName:ctx.params?.get('name') || 'FEILCIA', number:'S42',
    apply(decalId,part,point,normal,size=1,rotation=0) {
      const obj=typeof part==='string' ? vehicle.parts[part] : part
      if (!obj || !Object.hasOwnProperty.call(aspects,decalId) || !normal?.lengthSq()
        || !point?.isVector3 || !Number.isFinite(size) || !Number.isFinite(rotation) || !(size>0)) return
      obj.updateWorldMatrix(true,false)
      return project({ id:'decal-'+(++serial), decalId, part:obj.name,
        point:obj.worldToLocal(point.clone()).toArray(),
        normal:normal.clone().transformDirection(obj.matrixWorld.clone().invert()).toArray(),
        size, rotation, name:String(api.playerName).slice(0,14), number:String(api.number).slice(0,8) })
    },
    remove,list,
    serialize() {
      const json=JSON.stringify(list())
      try { localStorage.setItem(key,json) } catch {}
      return json
    },
    load(source) {
      try {
        const input=source ?? localStorage.getItem(key)
        if (!input) return 0
        const arr=typeof input==='string' ? JSON.parse(input) : input
        const triple=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)
        if (!Array.isArray(arr)||arr.some(d=>!d || !Object.hasOwnProperty.call(aspects,d.decalId)
          || !vehicle.parts[d.part] || !triple(d.point) || !triple(d.normal) || !v(d.normal).lengthSq() || !Number.isFinite(d.rotation)
          || !Number.isFinite(d.size) || d.size<=0 || !/^decal-\d+$/.test(d.id)
          || typeof d.name!=='string'||typeof d.number!=='string') || new Set(arr.map(d=>d.id)).size!==arr.length) return 0
        dispose()
        for (const d of arr) {
          serial=Math.max(serial,Number(d.id.slice(6)))
          project({...d})
        }
        return entries.size
      } catch { return 0 }
    },
    update(dt) {
      for (const e of entries.values()) if (e.age<5.5) {
        e.age+=dt
        const dry=THREE.MathUtils.smootherstep(e.age,0,5.5)
        e.material.clearcoat=1-.94*dry
        e.material.roughness=.14+.56*dry
      }
    },
    dispose
  }
  return api
}
