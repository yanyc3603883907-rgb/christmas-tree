import * as THREE from 'three'

const V = THREE.Vector3, tau = Math.PI * 2
const vertex = `
uniform float clock, tear, baseH;
varying float flick;
vec3 fall(vec3 p,float band) {
  float h=p.y+baseH;
  float variation=fract(79.13*sin(band*15.23));
  float age=max(0.,tear-(124.-h)*.012-variation*.19);
  float spin=age*(.87+variation);
  vec2 radial=normalize(p.xz+vec2(.001));
  p.xz+=radial*(.042*sin(5.*h+clock*2.)+age*(1.8+variation*5.));
  p.xz=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*p.xz;
  p.z+=age*age*3.;
  p.y-=age*(6.+16.*age);
  flick=.62+.38*sin(h*19.52+clock*1.93);
  return p;
}
`

function dynamic(mat, controls, base, mode) {
  mat.customProgramCacheKey=()=>mode
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, controls, {baseH:{value:base}})
    shader.vertexShader = (mode==='wire'?'attribute float branch;\n':'') + vertex + shader.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition=instanceMatrix*mvPosition;
        float band=instanceMatrix[3].y;
      #else
        float band=branch;
      #endif
      mvPosition.xyz=fall(mvPosition.xyz,`+(mode==='foil'?'band':'floor(band*.67)')+`);
      mvPosition=modelViewMatrix*mvPosition;
      gl_Position=projectionMatrix*mvPosition;
    `)
    if (mode==='bulb') {
      shader.fragmentShader='varying float flick;uniform float twinkle;\n'+shader.fragmentShader.replace(
        '#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=mix(1.,flick,twinkle);')
    }
  }
  return mat
}

function bell() {
  const g=new THREE.Group()
  const bronze=new THREE.MeshStandardMaterial({metalness:.92,roughness:.255,color:0xe6a851})
  const make=(geo,y,mat=bronze) => {
    const m=new THREE.Mesh(geo,mat); m.position.y=y; g.add(m); return m
  }
  const section=[[.036,.02],[.21,-.025],[.307,-.13],[.368,-.27],[.403,-.565],
    [.49,-.79],[.615,-.911],[.625,-.972],[.579,-1],[.549,-.945],[.41,-.81],[.32,-.55],[.26,-.2],[.015,-.08]]
  make(new THREE.LatheGeometry(section.map(([r,y])=>new THREE.Vector2(r,y)),36),-.32)
  make(new THREE.TorusGeometry(.119,.032,8,24),-.207)
  make(new THREE.TorusGeometry(.508,.02,6,36),-1.136).rotation.x=Math.PI/2
  const dark=new THREE.MeshStandardMaterial({color:0x61412b,metalness:.72,roughness:.42})
  make(new THREE.SphereGeometry(.136,16,12),-1.33,dark)
  make(new THREE.CylinderGeometry(.034,.034,1.39,8),-.65,dark)
  return g
}

function star() {
  const g=new THREE.Group()
  const vertices=[]
  for (let i=0;i<10;i++) {
    const point=j=>{
      const a=tau*j/10, r=j%2 ? .51 : 1.21
      return [r*Math.sin(a),r*Math.cos(a),0]
    }
    vertices.push(0,0,.36,...point(i+1),...point(i),0,0,-.36,...point(i),...point(i+1))
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
  geo.computeVertexNormals()
  const mat=new THREE.MeshStandardMaterial({color:0xfdd477,roughness:.29,metalness:.77,emissive:0xffa03b,emissiveIntensity:.81})
  const top=new THREE.Mesh(geo,mat)
  top.position.y=1.06; g.add(top)
  const socket=new THREE.Mesh(new THREE.CylinderGeometry(.085,.15,.59,10),mat)
  socket.position.y=.16; g.add(socket)
  return g
}

function release(obj) {
  obj.removeFromParent()
  obj.traverse(o=>{
    if (o.isInstancedMesh) o.dispose()
    o.geometry?.dispose()
    o.material?.dispose()
  })
}

export function makeDecorations(vehicle,ctx,lighting) {
  const {group,ship,booster,parts}=vehicle
  const stack=booster.userData.height
  const objects=[]
  const {shine,lampField,totalHeight,bulbClock,tear,twinkle}=lighting
  const controls={clock:bulbClock,tear,twinkle}
  const [first,pitch,clearance,perTurn]=ship.userData.strand
  const top=totalHeight.value
  const canvas=lampField.value.image
  const g2=canvas.getContext('2d')
  function imprintBulbs(points,base) {
    const {width:w,height:h}=canvas
    for (const p of points) {
      const x=w*(Math.atan2(p.x,p.z)/tau+1)%w
      const y=h*(1-(p.y+base)/top)
      for(const u of [x-w,x,x+w]) {
        if(u< -7 || u>w+7) continue
        g2.save()
        g2.translate(u,y)
        g2.scale(.47,1)
        const gradient=g2.createRadialGradient(0,0,0,0,0,10)
        gradient.addColorStop(0,'white')
        gradient.addColorStop(.28,'rgba(255,255,255,.48)')
        gradient.addColorStop(1,'rgba(255,255,255,0)')
        g2.fillStyle=gradient
        g2.fillRect(-10,-10,20,20)
        g2.restore()
      }
    }
    lampField.value.needsUpdate=true
  }
  const low=ctx.quality==='low'
  let dressed=false
  function record(root,type,object,spiral=false) {
    root.add(object)
    object.traverse(o=>{o.raycast=()=>{};o.frustumCulled=false})
    objects.push({object,type,spiral,time:-1,seed:objects.length*2.41})
    return object
  }

  function strand(root,start,end,{lights=true,foil=true,offset=0}={}) {
    const base=root===ship?stack:0
    const g=new THREE.Group()
    const helix=(h,margin=0) => {
      const a=(h-first)/pitch*tau+offset
      const f=THREE.MathUtils.clamp((h-stack-ship.userData.ogive)/(ship.userData.height-ship.userData.ogive),0,1)
      // Route the entire cable (including foil, bulbs and their projected
      // reflections) outside the chines, raceways and swept flap edges.
      const smooth=THREE.MathUtils.smoothstep
      const theta=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))
      const deg=theta*180/Math.PI
      let y=h-base
      const near=(axis,inner,outer)=>1-smooth(Math.abs(deg-axis),inner,outer)
      let pad=.085
      if(root===booster){
        pad+=1.25*(near(59,7,23)*(1-smooth(y,27,30))+near(160,7,19)*(1-smooth(y,35,38)))
        pad+=.21*near(180,6,13)
      }else{
        // Rise above the service coupling and keep the end of the
        // lower hinge covered until its last exposed fastener.
        y+=1.6*near(180,22,67)*smooth(y,.1,2.7)*(1-smooth(y,5,8))
        pad+=.22*near(167,7,22)*(1-smooth(y,35,37))
        pad+=.42*near(90,8,23)*smooth(y,12,15)*(1-smooth(y,16.3,17.6))
        pad+=4.37*near(90,8,39)*(1-smooth(y,12,16))*smooth(y,-.1,.8)
        pad+=4.31*near(99,9,41)*smooth(y,39,42)*(1-smooth(y,47.7,50))
      }
      const radius=ship.userData.radius*(1-.94*f*f)+clearance+margin+pad
      return new V(radius*Math.sin(a),y,radius*Math.cos(a))
    }
    const count=Math.ceil((end-start)*6)
    const path=new THREE.CatmullRomCurve3(Array.from({length:count+1},(_,i)=>helix(start+i/count*(end-start))))
    const moving=(m,mode)=>dynamic(m,controls,base,mode)
    // Split at complete cross-sections. Consecutive sections that belong to
    // different strings must have distinct vertices when the wind pulls them off.
    const tube=new THREE.TubeGeometry(path,count,foil ? .073 : .025,5,false)
    const wire=tube.toNonIndexed()
    tube.dispose()
    const branch=new Float32Array(wire.attributes.position.count)
    for(let i=0;i<count;i++) {
      const band=path.getPointAt((i+.5)/count).y
      branch.fill(band,i*30,(i+1)*30)
    }
    wire.setAttribute('branch',new THREE.BufferAttribute(branch,1))
    const core=new THREE.Mesh(wire,
      moving(new THREE.MeshStandardMaterial({color:foil?0xa58550:0x3d3621,metalness:.65,roughness:.38}),'wire'))
    g.add(core)
    const dummy=new THREE.Object3D()
    let random=27
    const rnd=()=>((random=Math.imul(1664525,random)+1013904223>>>0)/4294967296)
    if (foil) {
      const n=Math.ceil((end-start)*(low?15:46))
      const fragments=new THREE.InstancedMesh(new THREE.PlaneGeometry(.061,.21),
        moving(new THREE.MeshStandardMaterial({side:THREE.DoubleSide,metalness:.93,roughness:.22}),'foil'),n)
      for(let i=0;i<n;i++) {
        dummy.position.copy(path.getPoint(i/n))
        dummy.rotation.set(tau*rnd(),tau*rnd(),tau*rnd())
        dummy.translateY(.045)
        dummy.scale.y=.5+rnd()
        dummy.updateMatrix()
        fragments.setMatrixAt(i,dummy.matrix)
        fragments.setColorAt(i,new THREE.Color(rnd()<.32?0xdfe1e1:0xf9be60))
      }
      g.add(fragments)
    }
    if (lights) {
      const n=Math.ceil((end-start)/pitch*perTurn)
      const bulbs=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.126,0),
        moving(new THREE.MeshBasicMaterial({color:new THREE.Color(7,3.42,1.12)}),'bulb'),n)
      const centers=[]
      for (let i=0;i<n;i++) {
        const p=helix(start+(end-start)*i/n,.193)
        bulbs.setMatrixAt(i,new THREE.Matrix4().makeTranslation(p.x,p.y,p.z))
        centers.push(p)
      }
      imprintBulbs(centers,base)
      g.add(bulbs)
      const glow=new THREE.Points(new THREE.BufferGeometry().setFromPoints(centers),
        new THREE.ShaderMaterial({
          uniforms:{...controls,baseH:{value:baseHFor(root)},pixels:{value:ctx.size.height*ctx.size.dpr}},
          depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,
          vertexShader:vertex+`
            uniform float pixels;
            void main(){
              vec3 p=fall(position,floor(position.y*.67));
              gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
              gl_PointSize=clamp(1.65*pixels*projectionMatrix[1][1]/gl_Position.w,6.,110.);
            }`,
          fragmentShader:`varying float flick;uniform float twinkle;
            void main(){
              float r=length(gl_PointCoord-.5)*2.;
              float a=exp(-r*6.)+.9*exp(-r*r*99.);
              gl_FragColor=vec4(1.,.68,.31,a*mix(1.,flick,twinkle));
            }`
        }))
      g.add(glow)
    }
    if(lights) shine.value=1.32
    return record(root,lights?'lights':'tinsel',g,true)
  }
  function baseHFor(root){return root===ship?stack:0}
  function place(type,hitPoint,normal=new V(0,1,0)) {
    group.updateWorldMatrix(true,true)
    const local=group.worldToLocal(hitPoint.clone())
    const root=local.y>=ship.position.y?ship:booster
    if (type==='lights'||type==='tinsel') {
      const contact=root.worldToLocal(hitPoint.clone())
      const h=contact.y+baseHFor(root)
      const from=THREE.MathUtils.clamp(h-pitch/2,baseHFor(root)+1,(root===ship?top-1:stack)-pitch)
      return strand(root,from,from+pitch,{lights:type==='lights',foil:type==='tinsel',
        offset:Math.atan2(contact.x,contact.z)-(h-first)/pitch*tau})
    }
    if (!['star','bell'].includes(type)) return
    const o=type==='star'?star():bell()
    o.position.copy(root.worldToLocal(hitPoint.clone().addScaledVector(normal,type==='bell'?.54:0)))
    if (type==='star' && Math.abs(normal.y)<.92) {
      o.quaternion.setFromUnitVectors(new V(0,0,1),normal.clone().transformDirection(root.matrixWorld.clone().invert()))
    }
    return record(root,type,o)
  }
  function dress() {
    if (dressed) return
    dressed=true
    strand(booster,first,stack)
    strand(ship,stack,top-.7)
    for (const [name,p] of [
      ['booster/gridfin_1',[3.73,-.2,0]],['booster/gridfin_2',[-3.73,-.2,0]],
      ['ship/flap_aft_L',[-3.62,.04,0]],['ship/flap_fwd_R',[3.42,-.78,-.48]]
    ]) {
      const o=bell()
      o.position.fromArray(p)
      record(parts[name],'bell',o)
    }
    const o=star();o.position.y=ship.userData.height
    record(ship,'star',o)
    shine.value=1.32
  }
  function detach(event) {
    if (event==='maxq' && controls.tear.value<0) controls.tear.value=0
    group.updateWorldMatrix(true,true)
    for(const item of objects) {
      const {object,type,time}=item
      if(time>=0) continue
      if(event==='staging' && type==='bell') {
        group.attach(object)
        item.velocity=object.position.clone().setY(0).normalize().multiplyScalar(5.4)
        item.velocity.y=3
        item.time=0
      } else if(event==='reentry' && type==='star') item.time=0
    }
  }
  function update(dt) {
    if (!objects.length) return
    const now=controls.clock.value+=ctx.settings?.().reducedMotion ? dt*.14 : dt
    if (controls.tear.value>=0) {
      controls.tear.value+=dt
      if (controls.tear.value>2) shine.value=0
    }
    for (let i=objects.length-1;i>=0;i--) {
      const item=objects[i]
      const {object,seed,type}=item
      let done=false
      if(item.spiral) done=controls.tear.value>4.4
      else if(item.time<0) {
        if(type==='bell') object.rotation.z=.092*Math.sin(now*2.16+seed)
      } else {
        item.time+=dt
        if(type==='bell') {
          item.velocity.y-=9.81*dt
          object.position.addScaledVector(item.velocity,dt)
          object.rotateX(3.8*dt);object.rotateZ(2.1*dt)
          done=item.time>6
        } else {
          object.children[0].material.emissiveIntensity=1+item.time*12
          object.scale.setScalar(1-THREE.MathUtils.smootherstep(item.time,.16,.94))
          done=item.time>.94
        }
      }
      if(done) {release(object);objects.splice(i,1)}
    }
  }
  function clear() {
    for(const item of objects) release(item.object)
    objects.length=0
    dressed=false
    controls.tear.value=-1
    shine.value=0
    g2.clearRect(0,0,canvas.width,canvas.height)
    lampField.value.needsUpdate=true
  }
  return { place,dress,detach,update,clear,dispose:clear,
    get count(){return objects.length},
    setIllumination(amount){shine.value=1.32*THREE.MathUtils.clamp(amount,0,1)},
    setTwinkle(amount){controls.twinkle.value=THREE.MathUtils.clamp(amount,0,1)} }
}
