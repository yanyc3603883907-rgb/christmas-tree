import * as T from 'three'
import {createDoubao} from './index.js'
import {studioPass} from './studio.js'

export async function mount(ctx) {
  const {canvas,renderer,params}=ctx
  ctx.progress?.(.05)
  const actor=await createDoubao(ctx)
  const pass=studioPass(ctx)
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(10,1,.23,35)
  scene.add(actor.object3d)
  const bg=document.createElement('canvas')
  bg.width=512; bg.height=512
  const pen=bg.getContext('2d')
  const light=pen.createRadialGradient(222,252,25,236,230,395)
  light.addColorStop(0,'#eee8de');light.addColorStop(.69,'#d8d1c6');light.addColorStop(1,'#bcb4a9')
  pen.fillStyle=light;pen.fillRect(0,0,512,512)
  scene.background=new T.CanvasTexture(bg)
  scene.background.colorSpace=T.SRGBColorSpace
  function lamp(hex,intensity,x,y,z){
    const l=new T.DirectionalLight(hex,intensity)
    l.position.set(x,y,z)
    scene.add(l)
  }
  scene.add(new T.HemisphereLight(0xfff7ee,0xffdfd6,1.48))
  lamp(0xfff5f1,2.37,-3,4,5)
  lamp(0xe2f1ff,3.55,-4,2,-4)
  lamp(0xfff4ee,.94,4,1,3)
  const floor=new T.Group()
  scene.add(floor)
  const shade=document.createElement('canvas')
  shade.width=shade.height=128
  const sc=shade.getContext('2d'),g=sc.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#271508');g.addColorStop(.4,'#27150888');g.addColorStop(1,'#27150800')
  sc.fillStyle=g;sc.fillRect(0,0,128,128)
  const tex=new T.CanvasTexture(shade)
  function shadow(w,d,x,z,k){
    const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex,transparent:true,opacity:k,depthWrite:false}))
    m.rotation.x=-Math.PI/2;m.position.set(x,0,z)
    floor.add(m)
    return m
  }
  shadow(1.54,1.09,.1,0,.28)
  const feet=[-1,1].map(s=>shadow(.36,.52,.105*s,.04,.68))
  const boots=['R','L'].map(side=>actor.object3d.getObjectByName('Boot'+side))
  const anim=params.get('anim')||'idle'
  actor.play(anim,{loop:true,fade:0})
  let angle=T.MathUtils.degToRad(+params.get('angle')||0),zoom=1
  const view=params.get('view'),sit=['read_sit','sit_sofa'].includes(anim)
  const views={face:[.62,1.36],hair:[.49,1.385],scarf:[.51,.91],knit:[.28,1.028],fringe:[.245,.791,.07],cuff:[.29,.666,-.116],boots:[.273,.098],cloth:[.5,.830],knee:[.55,.36]}
  const [height,y,cx=0]=views[view]||(sit?[1.52,.64]:[1.86,.798])
  const target=new T.Vector3(),p=new T.Vector3()
  function resize(w,h){
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    dirty=true
  }

  const touches=new Map()
  const distance=()=>{const [a,b]=touches.values();return a.distanceTo(b)}
  function down(e){
    const r=ctx.reserved
    if(r && Math.hypot(e.clientX-r.x,e.clientY-r.y)<r.r)return
    canvas.setPointerCapture(e.pointerId)
    touches.set(e.pointerId,new T.Vector2(e.clientX,e.clientY))
  }
  function move(e){
    const pt=touches.get(e.pointerId)
    if(!pt)return
    const before=touches.size===2?distance():0
    if(touches.size===1)angle-=(e.clientX-pt.x)*.009
    dirty=true
    pt.set(e.clientX,e.clientY)
    if(before>2) zoom=T.MathUtils.clamp(zoom*distance()/before,.58,3)
  }
  function up(e){touches.delete(e.pointerId)}
  function wheel(e){dirty=true;zoom=T.MathUtils.clamp(zoom*Math.exp(-.001*e.deltaY),.58,3)}
  const handlers={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up,wheel}
  for(const [event,fn] of Object.entries(handlers))canvas.addEventListener(event,fn)
  let dirty=true,paused=false,freeze=params.has('time')
  resize(ctx.size.width,ctx.size.height)
  if(freeze){
    const time=T.MathUtils.clamp(+params.get('time')||0,0,60)
    actor.update(0)
    for(let i=0;i<Math.round(time*60);i++)actor.update(1/60)
  }
  const previous=window.__debug
  window.__debug={actor,scene,camera,renderer,play(name){freeze=false;actor.play(name)},turn(deg){dirty=true;angle=deg*Math.PI/180}}
  ctx.progress?.(1)
  return {
    resize,pause(){paused=true},resume(){paused=false;dirty=true},
    update(dt){
      if(paused||(freeze&&!dirty))return
      dirty=false
      if(!freeze)actor.update(dt)
      for(let i=0;i<2;i++){
        boots[i].getWorldPosition(p)
        feet[i].position.set(p.x+(i?.019:-.019),0,p.z+.042)
        feet[i].material.opacity=.69*Math.exp(-Math.max(0,p.y-.078)*20)
      }
      const dist=height/(2*Math.tan(camera.fov*Math.PI/360)*zoom)*Math.max(1,(views[view]?1.07:.46)/camera.aspect)
      target.set(cx,y,sit?-.19:0)
      if(view==='face'||view==='scarf'){
        actor.object3d.getObjectByName(view==='face'?'Head':'Chest').getWorldPosition(target)
        target.y+=view==='face'?.197:.15
      }
      camera.position.set(Math.sin(angle)*dist,(+params.get("tilt")||.032)*dist,Math.cos(angle)*dist).add(target)
      camera.lookAt(target)
      pass.render(scene,camera)
    },
    dispose(){
      for(const [event,fn] of Object.entries(handlers))canvas.removeEventListener(event,fn)
      window.__debug=previous
      pass.dispose();actor.dispose();scene.background.dispose();tex.dispose()
      floor.children.forEach(m=>{m.material.dispose();m.geometry.dispose()})
      ctx.ui?.replaceChildren()
    }
  }
}
export default {id:'doubao-character',mount}
