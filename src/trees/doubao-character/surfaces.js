import * as T from 'three'

function iris(){
  const c=document.createElement('canvas')
  c.width=512;c.height=256
  const p=c.getContext('2d')
  const g=p.createRadialGradient(256,120,5,256,120,260)
  g.addColorStop(0,'#fff4e9');g.addColorStop(.66,'#f4e5db');g.addColorStop(1,'#b4786b')
  p.fillStyle=g;p.fillRect(0,0,512,256)
  p.save()
  p.translate(256,128);p.scale(1,.72)
  function disc(x,y,r,fill){
    p.fillStyle=fill;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill()
  }
  const gradient=p.createRadialGradient(0,-18,54,0,0,129)
  ;['#10090c','#301517','#592e24','#1c0c0d','#10090a'].forEach((color,i)=>gradient.addColorStop([0,.46,.75,.92,1][i],color))
  disc(0,0,130,gradient)
  disc(0,-6,89,'#0c070a')
  p.restore()
  const shadow=p.createLinearGradient(0,0,0,215)
  shadow.addColorStop(0,'#290e13df');shadow.addColorStop(.52,'#301d2344');shadow.addColorStop(1,'#28141400')
  p.fillStyle=shadow;p.fillRect(0,0,512,256)
  p.scale(1,.75)
  disc(201,160,21,'#fffefa');disc(169,198,7,'#fff7ea')
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace;tex.flipY=false
  return tex
}

// RG tangent-space slopes, B roughness, A cavity. One filtered lookup per surface.
const swatches={
  Hair:['silk',.41],Wool:['fleece',.46],Rib:['rib',.74],Twill:['twill',.42],
  Leather:['hide',.39],Sole:['rubber',.63],Scarf:['stitch',.78],Fringe:['yarn',.66]
}

// The second UV axis runs down the lock. Both lobes follow the skinned
// derivative and use the scene's real lights, including their attenuation.
const strandLighting=`
vec3 fiber;
void RE_Strand(IncidentLight light, vec3 P, vec3 N, vec3 V, vec3 C,
  PhysicalMaterial mat, inout ReflectedLight result){
  RE_Direct_Physical(light,P,N,V,C,mat,result);
  vec3 H=normalize(light.direction+V);
  float d=dot(fiber,H), nh=saturate(dot(N,H));
  float primary=d+.08*nh, secondary=d-.245*nh;
  vec3 sheenR=vec3(.033,.031,.029)*exp2(-64.*primary*primary);
  vec3 sheenTT=mat.diffuseColor*.96*exp2(-32.*secondary*secondary);
  float visible=saturate(dot(N,light.direction)*.86+.14);
  result.directSpecular+=light.color*visible*nh*nh*(sheenR+sheenTT);
}
#undef RE_Direct
#define RE_Direct RE_Strand
`
function finish(material,key){
  const hair=key==='Hair'
  material.customProgramCacheKey=()=>hair?'bob':key==='Leather'?'boot':'cloth'
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n'+(hair?strandLighting:''))
      .replace('#include <opaque_fragment>', (hair?'if(!gl_FrontFacing) outgoingLight*=.16;':'')+'\n#include <opaque_fragment>')
      .replace('#include <normal_fragment_maps>',`
        vec4 detail=texture2D(normalMap,vNormalMapUv);
        vec2 slope=(detail.rg*2.-1.)*normalScale;
        normal=normalize(tbn*vec3(slope,sqrt(max(.01,1.-dot(slope,slope)))));
        roughnessFactor=detail.b;
        diffuseColor.rgb*=detail.a;
        ${hair?`fiber=normalize(tbn[1]-normal*dot(normal,tbn[1]));
        fiber=normalize(fiber+normal*(detail.r-.5)*.36);`:''}
        ${key==='Leather'?'roughnessFactor-=.12*smoothstep(.58,.91,vNormalMapUv.y);':''}
      `)
  }
}

export async function dress(root,ctx){
  const low=ctx.quality==='low'
  const loader=new T.TextureLoader()
  const maps=[iris()], eye=maps[0], baked={}
  await Promise.all(Object.entries(swatches).map(async ([key,[name]])=>{
    const t=await loader.loadAsync(ctx.asset('doubao-character/'+name+'.webp'))
    t.wrapS=t.wrapT=T.RepeatWrapping
    t.flipY=false
    t.anisotropy=low?1:2
    baked[key]=t
    maps.push(t)
  }))
  const parts=[],skeletons=new Set()
  root.traverse(m=>{
    if(!m.isMesh)return
    parts.push(m)
    skeletons.add(m.skeleton)
    const key=m.material.name
    const opts={vertexColors:true,roughness:.76}
    if(baked[key]){
      const k=swatches[key][1]
      Object.assign(opts,{normalMap:baked[key],normalScale:new T.Vector2(k,k)})
    }
    if(key==='Hair')Object.assign(opts,{side:T.DoubleSide,specularIntensity:.16})
    if(['Wool','Rib','Scarf','Twill','Fringe'].includes(key)){
      const scarf=key==='Scarf'||key==='Fringe'
      Object.assign(opts,{roughness:.93,sheen:scarf?.33:low?.14:.24,
        sheenColor:new T.Color(scarf?0xf47869:0x9c9086),sheenRoughness:.82})
      if(scarf)opts.side=T.DoubleSide
    }
    if(['Lids','Skin','Lips'].includes(key)){
      Object.assign(opts,{roughness:key==='Lips'?.55:.65,specularIntensity:.29,sheen:.18,sheenColor:new T.Color(0xffb69c),sheenRoughness:.78})
    }
    if(key==='Thread')opts.side=T.DoubleSide
    if(key==='Leather')Object.assign(opts,{roughness:.63,specularIntensity:.4})
    if(key==='Sole')Object.assign(opts,{roughness:.88,specularIntensity:.26})
    if(key==='Eyes')Object.assign(opts,{map:eye,roughness:.42,specularIntensity:.08})
    m.material.dispose()
    m.material=new T.MeshPhysicalMaterial(opts)
    m.material.name=key
    if(baked[key])finish(m.material,key)
    m.castShadow=true
    m.frustumCulled=false
  })
  const moving=['Eyes','Lids','Lashes'].map(name=>{
    const geo=root.getObjectByName(name).geometry
    const p=geo.attributes.position
    return {name,p,base:p.array.slice(),uv:geo.attributes.uv}
  })
  // The back seam separates while the scarf is in the hands. Fold the two
  // ends around the neck before closing them behind it in bind space.
  const wrap=root.getObjectByName('Wrap')
  const rest=wrap.position.z
  const fabric=root.getObjectByName('Scarf')
  const scarf=fabric.geometry
  const cloth=scarf.attributes.position, flat=cloth.array.slice()
  const contact={value:0}
  const wool=root.getObjectByName('Wool').material
  const weave=wool.onBeforeCompile
  wool.customProgramCacheKey=()=>'sweatshirt'
  wool.onBeforeCompile=shader=>{
    weave(shader)
    shader.uniforms.wrapWeight=contact
    shader.vertexShader='varying float compression;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 delta=(position.xy-vec2(.064,.927))/vec2(.080,.192);
      compression=.53*exp(-dot(delta,delta))*smoothstep(.0,.08,position.z);
    `)
    shader.fragmentShader='varying float compression; uniform float wrapWeight;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>','outgoingLight*=1.-compression*wrapWeight;\n#include <opaque_fragment>')
  }
  let opening=0
  function drape(){
    const d=wrap.position.z-rest
    const f=T.MathUtils.smoothstep(d,.015,.09)
    contact.value=fabric.visible?1-f:0
    if(f===opening)return
    opening=f
    for(let i=0;i<cloth.count;i++){
      const x=flat[3*i],z=flat[3*i+2]
      const unfold=1-T.MathUtils.smoothstep(z,-.055,.065)
      cloth.setX(i,x+Math.sign(x)*Math.max(0,.136-Math.abs(x))*unfold*f)
    }
    cloth.needsUpdate=true
  }
  const sclera=root.getObjectByName('Eyes')
  let last=0
  return {
    face(blink,x,y){
      drape()
      eye.offset.set(-x*.24,-y*.31)
      if(last===0&&blink===0)return
      last=blink
      sclera.visible=blink<.83
      for(const {p,base,name,uv} of moving){
        for(let i=0;i<p.count;i++){
          const xx=Math.abs(base[3*i]),yy=base[i*3+1],t=(xx/.00164-52)/28
          const bottom=1.135+.00164*(101+4*t-19*Math.max(0,1-t*t)**.56)
          const f=name==='Lids'?uv.getY(i):1
          p.setY(i,yy+(bottom-yy)*blink*f+(name==='Lashes'?(yy-1.32)*blink*.175:0))
        }
        p.needsUpdate=true
      }
    },
    dispose(){
      for(const m of parts){m.geometry.dispose();m.material.dispose()}
      for(const s of skeletons)s?.dispose()
      maps.forEach(t=>t.dispose())
    }
  }
}
