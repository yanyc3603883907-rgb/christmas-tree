import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Cold roof slots, the dark gantry between them, a warm open bay at floor level.
// Half-float radiance preserves narrow highlights under PMREM filtering.
function reflections() {
  const w = 512, h = 256, pixels = new Uint16Array(w * h * 4)
  const half = THREE.DataUtils.toHalfFloat
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const a = i / w * Math.PI * 2, v = j / h - .5
    const panel = (u, y, dx, dy) => Math.exp(-((Math.sin((a - u) / 2) / dx) ** 8 + ((v - y) / dy) ** 6))
    const window = 2.8 * panel(1.46, .04, .079, .29) + 3.45 * panel(4.6, .13, .061, .25)
      + 1.7 * panel(.24, .12, .095, .13) + 5 * panel(3.39, .32, .44, .026)
    const reflected = .067 + .038 * Math.cos(7 * a) + .026 * Math.cos(14 * a)
    const sky = reflected + window * (.89 + .11 * Math.cos(a * 48))
    const tungsten = 1.85 * panel(2.48, -.045, .053, .18) + .72 * panel(5.4, -.12, .15, .06)
    pixels.set([half(.75 * sky + tungsten), half(.88 * sky + .56 * tungsten),
      half(sky + .245 * tungsten), half(1)], (i + j * w) * 4)
  }
  const tex = new THREE.DataTexture(pixels, w, h, THREE.RGBAFormat, THREE.HalfFloatType)
  tex.mapping = THREE.EquirectangularReflectionMapping
  tex.needsUpdate = true
  return tex
}

export function hangar(scene, texture, floor, dim) {
  scene.environment = reflections()
  scene.environmentIntensity = dim ? .31 : .63
  scene.background = new THREE.Color(0x090d12)
  scene.fog = new THREE.FogExp2(0x0e1319, .00156)
  const cold = new THREE.DirectionalLight(0xe2efff, dim ? .89 : 1.63)
  cold.position.set(23, 37, -14)
  const warm = new THREE.DirectionalLight(0xffc28e, dim ? .45 : 1.32)
  warm.position.set(-44, 7, 11)
  scene.add(cold, warm, new THREE.HemisphereLight(0xc0d7ee, 0xad8566, .26))

  // Diffuse reflection off the bright high-bay doorway, including under the skirt.
  const bounce = new THREE.DirectionalLight(0xaccbe9, floor < -14 ? 1.92 : .76)
  bounce.position.set(20,-17,8)
  scene.add(bounce)
  const bg = new THREE.Group()
  function add(g, mat) {
    const mesh = new THREE.Mesh(g, mat)
    bg.add(mesh)
    return mesh
  }
  const wall = new THREE.MeshBasicMaterial({ side: THREE.BackSide })
  wall.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 p;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\np=position;')
    s.fragmentShader = 'varying vec3 p;\n' + s.fragmentShader.replace('#include <color_fragment>', `
      float a=atan(p.x,p.z);
      float h=p.y;
      float rib=abs(fract(a*126.)-.5);
      float band=sin(a*13.)*.42+.58;
      float spill=pow(.5+.5*cos(a*6.+1.),12.);
      vec3 base=vec3(.003,.004,.006)*(.65+band);
      float fade=exp(-abs(h-32.)*.019);
      base+=vec3(.011,.016,.022)*exp(-abs(h-12.)*.016);
      base+=vec3(.027,.039,.055)*spill*fade;
      float amber=exp(-abs(h+64.)*.042)*pow(.5+.5*cos(5.*a),8.);
      base+=vec3(.08,.032,.011)*amber;
      base*=.85+.15*smoothstep(.01,.12,rib);
      base*=.82+.18*smoothstep(.0,.052,abs(fract(h/14.)-.5));
      diffuseColor.rgb=base;
    `)
  }
  add(new THREE.CylinderGeometry(215, 215, 350, 96, 1, true), wall).position.y = 75
  const trusses = [], windows = []
  const glass = new THREE.MeshBasicMaterial({color: new THREE.Color(1.4,1.72,2.1)})
  const enamel = new THREE.MeshStandardMaterial({color:0x42494e,metalness:.71,roughness:.54})
  const lamp = new THREE.Group()
  lamp.position.set(54,112,50)
  const hood=new THREE.Mesh(new THREE.CylinderGeometry(.81,2.4,1.45,32,1,true),enamel)
  const cable=new THREE.Mesh(new THREE.CylinderGeometry(.071,.071,60,8),enamel)
  cable.position.y=30
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(1.87,24,12),glass)
  bulb.scale.y=.27; bulb.position.y=-.74
  lamp.add(hood,cable,bulb)
  bg.add(lamp)
  const beam=new THREE.SpotLight(0xd4e7ff,15700,170,.61,.82,1.95)
  beam.position.copy(lamp.position)
  beam.target.position.set(0,2,1)
  bg.add(beam,beam.target)
  const haze=new THREE.Mesh(new THREE.PlaneGeometry(67,67),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`varying vec2 loc;void main(){loc=uv-.5;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy;gl_Position=projectionMatrix*p;}`,
    fragmentShader:`varying vec2 loc;void main(){float r=length(loc);gl_FragColor=vec4(.71,.85,1.,exp(-r*14.)*.41); }`
  }))
  haze.position.copy(lamp.position);haze.position.y-=.7
  bg.add(haze)
  for (let i = 0; i < 48; i++) {
    const a = i * Math.PI / 24
    const box = (target, w, h, d, y, r) => target.push(
      new THREE.BoxGeometry(w, h, d).translate(0, y, r).rotateY(a))
    box(trusses, 1.65, 198, 2, 96, 210)
    for (const h of [19, 101, 140]) box(trusses, 28, 1, 1, h, 211)
    for (let j=0;j<5;j++) {
      const beam = new THREE.BoxGeometry(.63,44,1)
      beam.rotateZ((j%2 ? 1:-1)*.657).translate(13.5,20+j*35,209).rotateY(a)
      trusses.push(beam)
    }
    if (i % 4 === 2) {
      for (let k = 0; k < 3; k++) box(windows, 10, 1.6, 1, 130 - 2.4 * k, 212)
    }
  }
  add(mergeGeometries(trusses), new THREE.MeshBasicMaterial({color: 0x10161c}))
  add(mergeGeometries(windows), new THREE.MeshBasicMaterial({color: 0x485662}))
  for (const g of trusses.concat(windows)) g.dispose()
  const concrete = new THREE.MeshBasicMaterial()
  concrete.onBeforeCompile = s => {
    s.uniforms.grit = { value: texture }
    s.vertexShader = 'varying vec2 xy;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nxy=position.xy;')
    s.fragmentShader = 'uniform sampler2D grit;varying vec2 xy;\n' + s.fragmentShader.replace('#include <color_fragment>', `
      float r=length(xy);
      float dust=texture2D(grit,xy/69.).b+texture2D(grit,xy.yx/17.).b;
      vec2 gap=abs(fract(xy*.0625)-.5);
      float joint=smoothstep(.0,.006,min(gap.x,gap.y));
      float shadow=smoothstep(3.,13.,r);
      vec3 light=vec3(.047,.058,.068)*exp(-r*.009);
      light+=vec3(.13,.067,.026)*exp(-length(xy+vec2(64.,31.))*.028);
      light+=vec3(.10,.17,.22)*exp(-length(xy-vec2(30.,15.))*.032);
      float stripe=1.-smoothstep(.09,.31,abs(r-15.));
      float chip=smoothstep(.61,1.32,dust);
      light*=mix(vec3(1.),vec3(2.06,1.53,.59),stripe*chip);
      diffuseColor.rgb=light*mix(.055,1.,shadow)*mix(.53,1.,joint)*pow(dust,1.34);
    `)
  }
  const slab = add(new THREE.PlaneGeometry(600,600), concrete)
  slab.rotation.x = -Math.PI/2
  slab.position.y = floor
  scene.add(bg)
  return () => {
    bg.traverse(m => { m.geometry?.dispose(); m.material?.dispose() })
    scene.environment.dispose()
    scene.clear()
  }
}
