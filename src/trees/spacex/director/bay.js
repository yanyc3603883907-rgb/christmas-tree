import * as T from 'three'
import {ease,mix} from './time.js'

function spec(o){
  const p=o.userData, id=o.name.split('/')[1]
  const name=id.replaceAll('_',' ').toUpperCase()
  if(p.kind==='engine')return (p.vacuum?'RAPTOR VACUUM':'RAPTOR 3')+' · '+(o.name.startsWith('ship')?'6 ENGINES':'33 ENGINES')
  if(p.kind==='barrel')return name+' · Ø 9 m'
  if(id.startsWith('gridfin'))return 'GRID FIN · 1 OF 3'
  if(id.startsWith('flap'))return (p.forward?'FORWARD':'AFT')+' FLAP · 1 OF 2'
  if(id==='hsr')return 'HOT STAGING RING · Ø 9 m'
  if(id==='payload_door')return 'PAYLOAD DOOR · 0.86 m'
  if(id==='nose')return 'NOSE CONE · 13.67 m'
  if(id.startsWith('catch'))return 'CATCH PIN · 39 m'
  return name+' · '+(o.name.startsWith('ship')?'SHIP 52.1 m':'SUPER HEAVY 72.3 m')
}
export function assembly(ctx,base,v,camera){
  const {ship,booster,group}=v
  const center=base.bayCenter.clone().setY(0)
  const c=new T.Color()
  // Instance colors are local to this bay. Keep hazard stripes at floor level.
  base.interior.traverse(o=>{
    if(!o.instanceColor||o.name.includes('lamp'))return
    const m=new T.Matrix4()
    for(let i=0;i<o.count;i++){
      o.getColorAt(i,c);o.getMatrixAt(i,m)
      const [,y,z]=m.elements.slice(12,15)
      if(y>44&&y<63&&Math.abs(z-5)<3.2&&Math.abs(m.elements[12])<30){
        m.elements[14]-=39
        o.setMatrixAt(i,m)
      }
      if(c.r>1.55*c.b&&m.elements[13]>.35){
        c.lerp(new T.Color().setScalar(c.g),.41)
        o.setColorAt(i,c)
      }
    }
    o.instanceColor.needsUpdate=true
    o.instanceMatrix.needsUpdate=true
  })
  for(const o of base.interior.children)if(o.geometry?.type==='TorusGeometry'&&o.position.z===5)o.position.z-=39
  const floor=base.interior.children.find(o=>o.material?.uniforms?.field)
  const pools=new T.Vector2(-8,8)
  if(floor){
    const mat=floor.material
    mat.uniforms.stands={value:pools}
    mat.fragmentShader='uniform vec2 stands;\n'+mat.fragmentShader.replace('gl_FragColor=vec4(c,1.);',`
      vec2 foot=vec2(min(abs(p.x-stands.x),abs(p.x-stands.y)),p.y-8.);
      float contact=smoothstep(3.8,8.1,length(foot));
      float stain=texture2D(field,p*vec2(.087,.046)).g;
      c*=vec3(1.41,1.42,1.45)*(.87+.27*stain)*(.17+.83*contact);
      float trace=exp(-pow(abs(foot.x*.23),3.)) * exp(-abs(foot.y)*.064);
      c=mix(c,c*.29,trace*(.3+.7*stain));
      float slick=texture2D(field,p*vec2(.029,.066)).b;
      float oil=smoothstep(.6,.7,slick+.12*(stain-.5))*smoothstep(6.,13.,abs(p.x));
      c*=1.-.42*oil;
      vec2 lift=p.x>0.?vec2(18.,-22.):vec2(-15.,13.);
      c*=.3+.7*smoothstep(.4,2.9,length((p-lift)*vec2(1.,.68)));
      gl_FragColor=vec4(c,1.);
    `)
  }
  // Sample the actual working floor from barrel height, without the vehicle.
  const scene=base.group.parent
  group.visible=false
  base.update(0,0,{position:center})
  let env
  try{env=base.probes.take('hangar',scene,center.clone().add(new T.Vector3(0,24,-8)))}
  finally{group.visible=true}
  const lift=new T.Group()
  camera.add(lift)
  const shade=new T.Mesh(new T.PlaneGeometry(70,42),new T.MeshBasicMaterial({color:0x070b10,transparent:true,depthWrite:false}))
  shade.position.z=-6.8;shade.visible=false
  shade.renderOrder=21;camera.add(shade)
  const lamp=new T.PointLight(0xe5f2ff,0,12)
  camera.add(lamp);lamp.position.set(-1.6,1.5,-1.4)
  function reset(state){
    if(state.focus)state.focus.object.visible=true
    state.focus=null;lift.clear();lamp.intensity=0;shade.visible=false
  }
  function select(state,o){
    reset(state)
    const sample=new T.Mesh(o.geometry,o.material)
    sample.rotation.copy(o.rotation)
    for(const d of o.children)if(d.name.startsWith('decal-')) sample.add(d.clone(false))
    const box=new T.Box3().setFromObject(sample)
    const size=box.getSize(new T.Vector3())
    sample.position.copy(box.getCenter(new T.Vector3())).negate()
    const start=camera.worldToLocal(o.localToWorld(sample.position.clone().negate()))
    o.visible=false;lift.add(sample)
    state.focus={start,text:spec(o),object:o,at:state.t,size:Math.max(...size.toArray()),turn:0}
  }
  function show(state,look){
    const {yaw,tilt,t,spread:s,focus}=state
    const port=camera.aspect<1
    group.position.copy(center)
    v.explode(s)
    // Scale a dismantled study down inside the working envelope. Account
    // for the central bells moving below the datum as the engines fan out.
    const scale=1-.38*s
    group.scale.setScalar(scale)
    base.supports.visible=s<.025
    booster.position.set(-8/scale,1.02/scale+10*s,-8/scale)
    ship.position.set(8/scale,1.02/scale+10*s,-8/scale)
    booster.rotation.y=yaw+.45;ship.rotation.y=yaw+2.22
    const az=.12*Math.sin(yaw)+.08
    const eye=center.clone().add(new T.Vector3(Math.sin(az)*49,10.3+tilt*12,44))
    const aim=center.clone().add(new T.Vector3(0,27.3+tilt*14,-8))
    const age=state.ink?t-state.ink.at:10
    const inspect=ease(age,0,.8)*(1-ease(age,3.4,4.6))
    if(inspect)aim.lerp(state.ink.point,inspect)
    const arrival=state.act==='arrival'
    const push=arrival?ease(t,.12,3.8):1
    const motion=ctx.settings().reducedMotion?1:push
    base.openDoor(arrival?ease(t,.63,2.89):1)
    eye.z+=112*(1-motion)
    eye.y+=5*(1-motion)
    eye.x+=12*(1-motion)
    aim.y+=11*(1-motion)
    // Keep the opening and the two vehicles near the same height in frame.
    const zoom=motion*(.45+.55*motion)
    look(eye,aim,mix(port?54:46,mix(port?83:75,port?24:16,inspect),zoom),0,focus?.24:1.15)
    if(focus){
      const age=t-focus.at
      const k=ease(age,0,.76)
      lift.position.copy(focus.start).lerp(new T.Vector3(0,.16,-3.6),k)
      lift.rotation.set(.33*k,focus.turn+.21*age,.09*k)
      lift.scale.setScalar(mix(scale,(port?1.96:3.34)/focus.size,k))
      lamp.intensity=15*k
      shade.visible=true;shade.material.opacity=.82*k
      if(age>9)reset(state)
    }
  }
  return {show,select,reset,env,dispose(){
    lift.clear();lamp.removeFromParent();shade.geometry.dispose();shade.material.dispose()
  }}
}
