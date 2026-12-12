import * as T from 'three'
import R from '@dimforge/rapier3d-compat'
import {bounds} from './layout.js'
import {vec,random,sin,cos,PI,clamp} from './studio.js'
let ready
export async function physics(ctx,S,scene,items,actor,sound,onSpill){
  await (ready??=R.init())
  const world=new R.World({x:0,y:-9.81,z:0})
  const block=(x,y,z,w,h,d)=>world.createCollider(R.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(x,y,z))
  block(0,-.06,0,9,.12,7)
  block(-1.043,.0045,.263,4.67,.009,3.958)
  for(const s of [-1,1]){
    block(s*4.5,1.55,0,.1,3.1,7)
    block(0,1.55,s*3.5,9,3.1,.1)
  }
  for(const [x,z,w,d,h,base=0] of bounds){
    if(x===-3.35){
      block(x,.424,z,w,.848,d)
      block(x,1.83,-3.46,w,2,.08)
      continue
    }
    if(x===1.33){block(x,1,z,.3,2,.3);continue}
    if(x===-3.74){
      block(x,.2515,z,w,.503,d)
      for(const end of [-1.095,1.612])block(x,.623,end,w,.25,.259)
      continue
    }
    block(x,(h+base)/2,z,w,h-base,d)
  }
  for(let j=0;j<4;j++)block(-3.35,.844+j*.377,-3.173,2.014,.055,.61)
  block(4.036,.930,.393,.5,.027,.485)
  const player=world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(actor.root.position.x,.79,actor.root.position.z))
  world.createCollider(R.ColliderDesc.capsule(.539,.247),player)
  const bodies=Object.values(items).filter(o=>o.rigid)
  for(const o of bodies){
    const {position:p,quaternion:q}=o.node,[w,h,d,type]=o.rigid
    const b=o.body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x,p.y,p.z)
      .setRotation(q).setCanSleep(true).setLinearDamping(.37).setAngularDamping(1.13).setCcdEnabled(true))
    const shape=type==='round'?R.ColliderDesc.cylinder(h/2,w/2):type==='ball'?R.ColliderDesc.ball(w/2):R.ColliderDesc.cuboid(w/2,h/2,d/2)
    const soft=['cushion','pillow'].includes(o.id)
    world.createCollider(shape.setFriction(type==='ball'?.46:.79).setRestitution(soft?.87:type==='ball'?.54:.096).setRestitutionCombineRule(R.CoefficientCombineRule.Max).setMass(o.liquid?.192:.094+1.8*w*h*d),b)
    b.sleep()
    o.home=p.clone()
  }
  const r=random(33),wet=[],crumbs=[],drops=[]
  function spill(o){
    if(o.empty)return
    o.empty=true
    if(o.fill)o.fill.visible=false
    let {x,y,z}=o.node.position
    const surface=bounds.find(([a,b,w,d,h])=>Math.abs(x-a)<w*.5&&Math.abs(z-b)<d*.5&&y>h-.013&&y<h+.32)
    const top=surface?surface[4]+.005:.018
    const shape=new T.Shape()
    for(let i=0;i<=48;i++){
      let a=i*PI/24,l=1+.13*sin(3*a)+.11*cos(5*a)+.052*sin(11*a)
      shape[i?'lineTo':'moveTo'](.239*l*cos(a),.186*l*sin(a))
    }
    if(surface){
      const [X,Z,w,d]=surface
      x=clamp(x,X-w/2+.288,X+w/2-.288)
      z=clamp(z,Z-d/2+.216,Z+d/2-.216)
    }
    const mat=new T.MeshStandardMaterial({color:o.liquid,roughness:.085,metalness:.13,side:T.DoubleSide,envMapIntensity:2.2})
    // Raised, rounded meniscus catches the window and lamp in the room probe.
    const surfaceMesh=new T.ShapeGeometry(shape)
    const mesh=S.mesh(scene,surfaceMesh,mat,x,top,z)
    const edge=shape.getPoints().slice(0,-1).map(p=>vec(p.x,p.y,0))
    S.mesh(mesh,new T.TubeGeometry(new T.CatmullRomCurve3(edge,true),94,.0021,6,true),mat,0,0,0)
    mesh.rotation.x=-PI/2;mesh.scale.setScalar(.01)
    wet.push({mesh,t:0})
    for(let i=0;i<10;i++){
      const q=S.ball(scene,mat,x,top+.05,z,r(.006,.017))
      drops.push({q,v:vec(r(-.74,.74),r(.51,1.74),r(-.65,.65)),top})
    }
    sound('spill');onSpill(o)
  }
  function knock(o){
    if(!o?.liquid||o.empty||!o.body.isEnabled())return false
    const b=o.body
    b.wakeUp()
    // Push along the free space on each surface. Scale torque by the
    // transverse inertia so short, broad mugs also clear their tipping point.
    const [w,h]=o.rigid,turn=.192*(.75*w*w+h*h)/12*(w/h>.8?18:12)
    const [x,z]=['cocoa','cola'].includes(o.id)?[0,-1]:[o.id==='lemon'?-1:1,0]
    b.applyImpulse({x:x*.043,y:.06,z:z*.043},true)
    b.applyTorqueImpulse({x:turn*z,y:.0001,z:-turn*x},true)
    return true
  }
  function scatter(o){
    for(let i=0;i<7;i++){
      const p=o.node.position
      const q=S.ball(scene,0xb57235,p.x,p.y-o.rigid[1]/2+.007,p.z,r(.003,.009))
      q.position.x+=r(-.083,.083);q.position.z+=r(-.069,.069)
      crumbs.push(q)
      if(crumbs.length>18)crumbs.shift().removeFromParent()
    }
  }
  let accumulator=0,debug
  if(ctx.params.get('debug')==='physics'){
    debug=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({vertexColors:true,depthTest:false,transparent:true,opacity:.7}))
    debug.frustumCulled=false;debug.renderOrder=200
    scene.add(debug)
  }
  return {knock,scatter,get count(){return bodies.length},
    borrowVolume(o){
      const p=o.node.position
      o.rigid=o.region
      o.body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x,p.y,p.z).setRotation(o.node.quaternion))
      world.createCollider(R.ColliderDesc.cuboid(...o.region.map(l=>l*.5)),o.body)
      bodies.push(o)
    },
    returnVolume(o){
      bodies.splice(bodies.indexOf(o),1)
      world.removeRigidBody(o.body)
      o.body=o.rigid=null
    },
    place(o,p,q,launch){
      const b=o.body
      b.setEnabled(true);b.setTranslation(p,true);b.setRotation(q,true)
      b.setLinvel(vec(),true);b.setAngvel(vec(),true)
      if(launch){
        b.applyImpulse(launch.clone().multiplyScalar(b.mass()),true)
        b.setAngvel(vec(launch.z*2,2.5,-launch.x*2),true)
      }else b.sleep()
      o.node.position.copy(p);o.node.quaternion.copy(q)
      if(o.shadow){
        o.shadow.visible=true
        o.shadow.position.set(p.x,p.y-o.rigid[1]/2+.002,p.z)
      }
    },
    move(p){player.setTranslation({x:p.x,y:.79,z:p.z},true)},
    update(dt){
      accumulator+=dt
      while(accumulator>=1/60){
        const {x,z}=actor.root.position
        player.setNextKinematicTranslation({x,y:.79,z})
        world.step()
        accumulator-=1/60
      }
      for(const o of bodies){
        const b=o.body
        if(!b.isEnabled()||b.isSleeping())continue
        const p=b.translation(),q=b.rotation()
        o.node.position.copy(p);o.node.quaternion.copy(q)
        if(o.shadow){
          const surface=bounds.find(([x,z,w,d,h])=>Math.abs(p.x-x)<w*.5&&Math.abs(p.z-z)<d*.5&&p.y>=h-.006&&p.y<h+.3)
          o.shadow.position.set(p.x,surface?(surface[0]===-3.74?.505:surface[4]+.002):p.x<1.292&&p.x>-3.378&&p.z>-1.716&&p.z<2.242?.011:.002,p.z)
        }
        if(o.liquid){
          if(!o.empty&&q.x*q.x+q.z*q.z>.208)spill(o)
          if(o.empty&&o.roll!==false){
            const v=b.angvel()
            o.soundTime=(o.soundTime||0)-dt
            if(Math.hypot(v.x,v.z)>1.8&&o.soundTime<0){sound('clink');o.soundTime=.253}
          }
        }
      }
      for(const w of wet){
        w.t+=dt;w.mesh.scale.setScalar(1-Math.exp(-w.t*3.64))
      }
      for(let i=drops.length-1;i>=0;i--){
        const {q,v,top}=drops[i]
        v.y-=dt*9.8;q.position.addScaledVector(v,dt)
        if(q.position.y<top){q.removeFromParent();drops.splice(i,1)}
      }
      if(debug){
        const data=world.debugRender()
        debug.geometry.dispose()
        debug.geometry=new T.BufferGeometry()
        debug.geometry.setAttribute('position',new T.BufferAttribute(data.vertices,3))
        debug.geometry.setAttribute('color',new T.BufferAttribute(data.colors,4))
      }
    },
    dispose(){world.free()}
  }
}
