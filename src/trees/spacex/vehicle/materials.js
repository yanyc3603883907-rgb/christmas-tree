import * as THREE from 'three'

const shared = `
varying vec3 hull; varying vec3 vObjectNormal;
varying vec2 cylinder;
uniform sampler2D sheet, stencil;
uniform vec2 fillLevel;
uniform vec3 tank;
uniform vec4 boundary;
uniform float pitch, tileWidth, heat, azimuth, start, shine;
uniform float stencilH, radius, stageOffset, relief;
uniform sampler2D lampField;
uniform float totalHeight, bulbClock, twinkle, tear;
uniform vec3 tint;
float hash21(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031,.11369,.13787));
  a += dot(a,a.yzx+19.19);
  return fract((a.x+a.y)*a.z);
}
float frostBand(float h, float lo, float hi, float f) {
  return smoothstep(lo-.08,lo+.28,h) * (1.-smoothstep(-.15,.13,h-mix(lo,hi,f))) * smoothstep(0.,.035,f);
}
// Distance to a flat face of the nearest of two offset triangular sublattices.
vec2 cellAt(vec2 p) {
  vec2 span=vec2(1.,1.7320508);
  vec2 a=mod(p+.5*span,span)-.5*span;
  vec2 b=mod(p,span)-.5*span;
  return dot(a,a)<dot(b,b) ? a : b;
}
`

const steel = `
float h=cylinder.y;
float angle=fract(cylinder.x+.5)-.5;
float circumference=6.28318531*radius;
float x=angle*circumference;
float t=(h-start)/pitch;
vec2 coords=vec2(cylinder.x*4.+azimuth,t*.5);
vec3 sheetData=texture2D(sheet,coords).rgb;
float dirt=sheetData.b-.5;
float lengthwise=abs(fract(angle-azimuth+.5)-.5)*circumference;
float seam=min(abs(fract(t+.5)-.5)*pitch,lengthwise);
float weld=1.-smoothstep(.008,.074,seam);
float grind=1.-smoothstep(.024,.145,seam);
float film=sin(48.*seam+1.7*dirt);
diffuseColor.rgb=mix(tint,vec3(.83,.85,.87),.34)*(.98-.62*dirt-.21*weld)
  *mix(vec3(1.),vec3(1.+.108*film,.99,1.-.16*film),grind);
roughnessFactor=clamp(.299+.35*dirt+.07*(fract(azimuth*7.91)-.5),.24,.405)+.15*weld;
vec3 viewAxis=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(0.,1.,0.));
vec3 across=normalize(cross(viewAxis,normal)+vec3(.00001));
normal=normalize(normal+across*(sheetData.r-.5)*.61+viewAxis*((sheetData.g-.5)*.47+.013*sin(6.283*t)));
float soot=(1.-smoothstep(0.,4.8,h-start+1.9*dirt));
diffuseColor.rgb*=mix(vec3(1.),vec3(.32,.24,.20),soot);
roughnessFactor+=.21*soot;
// Small ink marks on two maintenance panels. No image of the corporate logo.
vec2 inkUV=vec2((angle-.373)*25.,(h-stencilH)*4.05)+.5;
float ink=texture2D(stencil,inkUV).a*clamp(1.-dirt*.95,0.,1.);
ink*=step(max(abs(inkUV.x-.5),abs(inkUV.y-.5)),.5);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.024,.03),ink);
metalnessFactor*=1.-ink;
roughnessFactor+=.27*ink;
float fill=fillLevel.x;
#ifdef UPPER
  fill=fillLevel.y;
#endif
if(fill>0.) {
  vec2 uv=vec2(x,h);
  float crystal=mix(hash21(floor(uv*296.)),.5,smoothstep(.004,.08,fwidth(h)));
  float clump=texture2D(sheet,uv*.41).b-.5;
  float smear=(texture2D(sheet,uv*.125).b-.5)*1.6;
  float plume=texture2D(sheet,uv*vec2(.049,.095)).r-.5;
  float front=h+smear+dirt*1.15+.13*crystal+clump*.67+plume*9.;
  float ice=max(frostBand(front,tank.x,tank.y-.15,fill),frostBand(front,tank.y+.1,tank.z,fill));
  ice*=1.-.42*weld;
  float wet=max(frostBand(front-.24,tank.x,tank.y,fill),frostBand(front-.24,tank.y,tank.z,fill));
  diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.24*wet),vec3(.73,.79,.81)*(.86+.21*crystal-.48*dirt+.61*clump),ice);
  metalnessFactor*=1.-.99*ice;
  roughnessFactor=mix(roughnessFactor*(1.-.33*wet),.81,ice);
  normal=normalize(normal+across*(crystal-.5)*.19*ice);
}
if(shine>0.) {
  float stacked=h+stageOffset;
  // Project bulb positions onto the rolled sheet. The reflected glints
  // travel across the grain as the viewing direction changes.
  vec3 viewDir=normalize(vViewPosition);
  vec2 shift=vec2(dot(viewDir,across),dot(viewDir,viewAxis));
  vec2 lampUV=vec2(angle,stacked/totalHeight)+shift*vec2(.009,.0027);
  // Canvas gradients use white RGB even for translucent stops. Radiance is
  // carried in alpha so individual bulb reflections fade to bare metal.
  float reflection=texture2D(lampField,lampUV).a;
  reflection*=reflection*(.84-.66*dirt);
  float blink=mix(1.,.62+.38*sin(stacked*19.52+bulbClock*1.93),twinkle);
  float torn=smoothstep(.0,.32,tear-(totalHeight-stacked)*.012);
  totalEmissiveRadiance+=vec3(1.,.54,.21)*shine*reflection*blink*(1.-torn)*(1.-.8*soot)*metalnessFactor;
}
#ifndef UPPER
  if(!gl_FrontFacing) {
    diffuseColor.rgb*=.27;
    roughnessFactor=.54;
  }
#endif
`
const tiles = `
#ifdef PANEL
  vec2 surface=vec2(hull.x-hull.z*.14,hull.y);
  #ifdef COVER
    surface.x=hull.z+abs(hull.x)*.38;
  #endif
  vec2 tileUV=surface/tileWidth;
  float edgeHeat=smoothstep(.12,.47,abs(vObjectNormal.y));
  float leading=max(edgeHeat,smoothstep(3.12,3.76,abs(hull.x)));
  bool tiled=diffuseColor.r<.065;
  vec3 panelData=texture2D(sheet,surface*vec2(.21,.32)).rgb-.5;
  vec3 tangent=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(1.,0.,0.));
  vec3 vertical=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(0.,1.,0.));
  if(!tiled) {
    diffuseColor.rgb*=.69-.71*panelData.b;
    normal=normalize(normal+tangent*panelData.r+vertical*panelData.g);
    roughnessFactor=clamp(.34+.43*panelData.b,.25,.48);
  }
#else
  float limit=mix(boundary.x,boundary.y,step(boundary.z,h));
  vec2 tileUV=vec2(x,h)/tileWidth;
  #ifdef NOSE
    float scale=max(.09,length(hull.xz)/radius);
    float taper=max(.15,floor((scale+.024*fract(tileUV.y/1.7320508))*10.+.5)/10.);
    tileUV.x*=taper;
  #endif
  vec2 anchor=tileUV-cellAt(tileUV);
  float edge=abs(angle)*360.-limit;
  float lastColumn=floor(boundary.x*circumference/(360.*tileWidth)+.5);
  bool tiled=abs(anchor.x)<lastColumn-.25 || length(hull.xz)>radius+relief*.38;
  #ifdef NOSE
    tiled=abs(anchor.x)*tileWidth<limit*circumference*taper/360. || h>boundary.w;
  #endif
  float leading=max(smoothstep(-21.,0.,edge),smoothstep(44.,52.,h));
  if(!gl_FrontFacing && length(hull.xz)<=radius+relief*.38) {
    tiled=false;
    diffuseColor.rgb=vec3(.085,.094,.106)*(.83-.64*dirt);
    roughnessFactor=.49;
    metalnessFactor=.71;
  }
#endif
vec2 footprint=fwidth(tileUV);
float fade=1.-smoothstep(.14,.94,max(footprint.x,footprint.y));
vec2 v=cellAt(tileUV);
vec2 id=floor((tileUV-v)*2.+.5);
vec2 av=abs(v);
float d=.5-max(av.x,dot(av,vec2(.5,.8660254)));
float width=clamp(.34*max(footprint.x,footprint.y),.002,.11);
if(tiled) {
  float shade=hash21(id);
  float variance=hash21(id+91.3);
  float miss=step(.99918,shade);
  #ifndef PANEL
    miss=max(miss,1.-step(.2,length(id-vec2(60.,139.))));
  #endif
  float fiber=texture2D(sheet,tileUV*.22).b-.5;
  float joint=(1.-smoothstep(.007-width,.007+width,d+.008*fiber))*fade;
  float lip=(1.-smoothstep(.01,.042+width,d))*fade;
  float rim=(1.-smoothstep(.026,.079,d))*fade;
  float ceramic=(.016+.018*(shade-.5)*fade+.044*step(.988,variance)*fade)*(1.+.79*fiber);
  vec3 base=vec3(.89,.95,1.06)*ceramic;
  base*=1.-.42*rim;
  vec3 felt=vec3(.36,.357,.33)*(.7+1.4*fiber);
  float pin=1.;
  for(int i=0;i<3;i++){
    float a=2.094395*float(i);
    pin*=smoothstep(.025,.047,length(v-vec2(cos(a),sin(a))*.246));
  }
  base=mix(base,felt*(.32+.68*pin),miss*fade);
  diffuseColor.rgb=mix(base,felt*.46,joint);
  roughnessFactor=.77+variance*.125;
  metalnessFactor=0.;
  if(miss>.5) {
    diffuseColor.rgb*=.44+.5*smoothstep(.0,.104,d);
    diffuseColor.rgb+=vec3(.34,.32,.27)*pin*(1.-smoothstep(.046,.093,d))*.2;
  }
  vec2 slope=sign(v)*(av.x>dot(av,vec2(.5,.8660254)) ? vec2(1.,0.) : vec2(.5,.8660254));
  slope=slope*lip*.42+vec2(shade-.5,variance-.5)*.061*fade+fiber*.108;
  #ifdef PANEL
    normal=normalize(normal+tangent*slope.x+vertical*slope.y);
  #else
    normal=normalize(normal+across*slope.x+viewAxis*slope.y);
    // A hexahedral tile bridges the bead it sits over.
    #ifndef NOSE
      if (length(hull.xz)<radius+relief*.38) {
        vec3 inward=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(hull.x,0.,hull.z));
        normal=normalize(inward*faceDirection+across*slope.x+viewAxis*slope.y);
      }
    #endif
  #endif
  float rimLight=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.);
  float streak=texture2D(sheet,tileUV*vec2(.063,.018)).b-.5;
  float k=heat*(.078+leading*(.78+.44*streak)+.41*rimLight+.046*(shade-.5)*fade+.08*joint);
  totalEmissiveRadiance=vec3(3.4*k*k,.51*k*k*k,.043*pow(max(0.,k),4.))*heat;
}
`

function serialPlate(serial) {
  const canvas=document.createElement('canvas')
  canvas.width=512
  canvas.height=112
  const c=canvas.getContext('2d')
  c.fillStyle='#fff'
  c.font='900 63px sans-serif'
  for (const [i,ch] of [...'SPACEX'].entries()) c.fillText(ch,13+i*50,64)
  c.fillRect(325,15,4,50)
  c.font='bold 53px monospace'
  c.fillText(serial,360,62)
  for(let i=0;i<156;i++) if(Math.sin(i*7.766)>.08) c.fillRect(15+i*3,80,2,13)
  return new THREE.CanvasTexture(canvas)
}

function machineFinish(mat, texture, engine) {
  mat.customProgramCacheKey=()=>engine?'vehicle-bell':'vehicle-hardware'
  mat.onBeforeCompile=s=>{
    s.uniforms.sheet={value:texture}
    s.vertexShader='varying vec3 bell;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbell=position;')
    s.fragmentShader='uniform sampler2D sheet; varying vec3 bell;\n'+s.fragmentShader.replace('#include <metalnessmap_fragment>',engine?`
      #include <metalnessmap_fragment>
      float az=atan(bell.x,bell.z);
      float scale=texture2D(sheet,vec2(az*.65,bell.y*.61)).b;
      float copper=step(.0003,diffuseColor.r-diffuseColor.b);
      float inside=step(1.5,-bell.y)*copper;
      float lines=pow(.5+.5*sin(bell.y*327.+scale),5.);
      float smoke=clamp(2.*length(bell.xz)-.25,.04,1.);
      diffuseColor.rgb*=mix(.85,.50*smoke,inside)*(.64+.76*scale);
      metalnessFactor=mix(.86,.5,inside);
      roughnessFactor=mix(.43, .55,inside)+.12*scale;
      diffuseColor.rgb*=1.-.22*lines;
    `:`
      #include <metalnessmap_fragment>
      vec2 local=bell.xy+bell.z*vec2(.57,.78);
      vec3 rolled=texture2D(sheet,local*vec2(.46,.37)).rgb-.5;
      float wear=texture2D(sheet,local*.093).b-.5;
      diffuseColor.rgb*=vec3(.89,.92,.95)*(.88+rolled.b*1.3+wear*.65);
      roughnessFactor=clamp(.37+rolled.b*.78+wear*.35,.25,.57);
    `)
  }
}

export function finishes(texture, ctx, booster, ship) {
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.anisotropy = ctx.quality === 'low' ? 1 : 4
  const heat = { value: 0 }, frost = { value: new THREE.Vector2() }, shine = { value: 0 }
  const canvas=document.createElement('canvas')
  canvas.width=256
  canvas.height=1024
  const field=new THREE.CanvasTexture(canvas)
  field.wrapS=THREE.RepeatWrapping
  const lighting={shine, lampField:{value:field}, totalHeight:{value:booster.userData.height+ship.userData.height},
    bulbClock:{value:0},tear:{value:-1},twinkle:{value:.54}}
  const materials = new Set()
  const common = {}
  const plates=[serialPlate('B22'),serialPlate('S42')]
  function materialFor(obj) {
    const { kind, albedo, seam = 0 } = obj.userData
    const upper = obj.parent === ship
    const panel = kind === 'panel'
    const stage = obj.parent.userData
    if (kind === 'hardware' || kind === 'engine') {
      if (common[kind]) return common[kind]
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff, vertexColors: true, roughness: kind === 'engine' ? .43 : .34,
        metalness: .82, side: THREE.DoubleSide
      })
      materials.add(mat)
      machineFinish(mat,texture,kind==='engine')
      return (common[kind] = mat)
    }
    const mat = new THREE.MeshPhysicalMaterial({
      vertexColors: panel, metalness: .915, roughness: .33, side: THREE.DoubleSide,
      anisotropy: panel || ctx.quality === 'low' ? 0 : .36
    })
    materials.add(mat)
    mat.defines = { ...mat.defines }
    if (upper) mat.defines.UPPER = 1
    if (panel) mat.defines.PANEL = 1
    if (obj.userData.cover) mat.defines.COVER = 1
    if (kind === 'nose') mat.defines.NOSE = 1
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, {
        sheet: { value: texture }, stencil: { value: plates[Number(upper)] }, heat, fillLevel: frost, ...lighting,
        radius:{value:stage.radius}, relief:{value:stage.tileRise}, stencilH:{value:stage.stencilHeight},
        stageOffset:{value:upper?booster.userData.height:0},
        tileWidth: { value: stage.tile }, boundary: { value: new THREE.Vector4(...stage.limits) },
        tint: { value: new THREE.Color(...(albedo || [.65, .66, .68])) },
        azimuth: { value: seam / 360 }, pitch: { value: stage.pitch },
        start: { value: upper ? 0 : booster.getObjectByName('booster/ring_00').userData.base },
        tank: { value: new THREE.Vector3(...stage.tank) }
      })
      shader.vertexShader = 'varying vec3 hull; varying vec3 vObjectNormal; varying vec2 cylinder;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nhull=position; vObjectNormal=normal; cylinder=uv;')
      shader.fragmentShader = 'uniform mat4 modelMatrix;\n' + shared + shader.fragmentShader
        .replace('#include <normal_fragment_maps>', (panel ? '' : steel) + (upper ? tiles : ''))
    }
    return mat
  }
  return { materialFor, heat, frost, lighting, dispose() { field.dispose(); materials.forEach(m => m.dispose()); texture.dispose(); plates.forEach(t=>t.dispose()) } }
}
