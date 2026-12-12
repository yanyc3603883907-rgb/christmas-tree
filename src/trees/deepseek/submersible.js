import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {V,TAU,cos,sin,group,mesh,grid,ball,rod,tube,join} from './geometry.js'

// Fabrication coordinates in metres, looking forward along -X. Each finish is one batch.
export function submarine(scene,{material}){
 const root=group(scene), enamel=[],orange=[],steel=[],joint=[],trim=[],ports=[],fans=[],lamps=[]
 const box=(x,y,z,w,h,d,r=.03)=>new RoundedBoxGeometry(w,h,d,1,r).translate(x,y,z)
 const rim=(x,y,z,r,s)=>new T.TorusGeometry(r,s,6,32).rotateY(Math.PI/2).translate(x,y,z)
 const link=(parts,a,b,r)=>parts.push(rod(V(...a),V(...b),r))
 const black=material(0x171f26,'METAL RUBBER',.26)
 const inox=material(0x778089,'METAL',.94)
 const bulb=material(0xccedff,'METAL',.72)
 const beacon=material(0xff753a,'METAL',.6)
 // Syntactic foam tiles follow a rounded transverse section, seated on a dark backing.
 const stations=[[-2.97,.96,.73,.46],[-2.78,1.08,.72,.65],[-2.09,1.22,.7,.75],
 [-1.25,1.31,.14,1.31],[-.32,1.36,.1,1.36],[.67,1.36,.1,1.36],
 [1.66,1.34,.13,1.32],[2.62,1.22,.19,1.2],[3.52,1.01,.26,1.03],[4.26,.71,.29,.76],[4.46,.53,.3,.57]]
 function section(i,f,a,offset=0){
   const [,w,y,h]=stations[i], [X,W,Y,H]=stations[i+1]
   const curve=x=>Math.sign(x)*Math.abs(x)**.55
   return V(T.MathUtils.lerp(stations[i][0],X,f),T.MathUtils.lerp(y,Y,f)+(T.MathUtils.lerp(h,H,f)+offset)*curve(cos(a)),(T.MathUtils.lerp(w,W,f)+offset)*curve(sin(a)))
 }
 for(let i=0;i<stations.length-1;i++){
   joint.push(grid(1,48,(u,v)=>section(i,u,TAU*v,-.009)))
   for(const s of [-1,1]){
     const cuts=[0,.77,1.51,2.14,Math.PI]
     for(let j=0;j<4;j++){
       const a=cuts[j],b=cuts[j+1]
       const finish=j===0&&i<9?orange:enamel
       finish.push(grid(1,9,(u,v)=>section(i,.006+.988*u,s*(a+.0023+v*(b-a-.0046)))))
       if(j===1||j===2)for(const f of [.075,.925]){
         const p=section(i,f,s*(a+.063),.001)
         trim.push(ball(...p.toArray(),.018,.018,.018,7))
       }
     }
   }
 }
 for(const [i,f] of [[0,0],[9,1]]){
   enamel.push(grid(2,56,(u,v)=>{
     const p=section(i,f,TAU*v),h=stations[i+f][2]
     return V(p.x+(f?1:-1)*.13*(1-u*u),h+(p.y-h)*u,p.z*u)
   }))
 }
 // Pressure sphere fairing. Only three recessed ports have cabin light.
 enamel.push(ball(-2.02,-.13,0,1.2,1.21,1.195,48))
 for(const s of [-1,0,1]){
   const a=s*1.04
   const seat=g=>g.rotateY(a).translate(-2.02,-.13,0)
   joint.push(seat(rod(V(-1.14,0,0),V(-1.223,0,0),.293,.247,32)),seat(rim(-1.24,0,0,.168,.042)))
   steel.push(seat(rim(-1.226,0,0,.232,.033)))
   ports.push(seat(ball(-1.236,0,0,.037,.155,.155,24)))
   for(let j=0;j<10;j++)trim.push(seat(ball(-1.258,.23*cos(j*TAU/10),.23*sin(j*TAU/10),.014,.014,.014,6)))
 }
 // Cylindrical lamps pivot around the crossbar and track the actual ray direction.
 link(steel,[-3.37,.57,-1.26],[-3.37,.57,1.26],.044)
 for(const s of [-1,1]){
   link(steel,[-2.89,.78,.76*s],[-3.37,.57,1.19*s],.046)
   for(const z of [.244,.757,1.25]){
     const lamp=group(root,-3.37,.57,z*s),r=z===.757?.145:.107
     lamps.push(lamp)
     mesh(lamp,join([rod(V(-.315,0,0),V(0,0,0),r,r,20),rim(-.31,0,0,r,.014)]),inox)
     mesh(lamp,join([rod(V(-.362,0,0),V(-.312,0,0),r,r,20),rim(-.085,0,0,r,.014)]),black)
     mesh(lamp,rod(V(-.366,0,0),V(-.362,0,0),r*.82,r*.82,24),bulb)
   }
 }
 steel.push(rod(V(-3,.95,0),V(-3.41,.95,0),.09),rod(V(-3.41,.89,0),V(-3.41,1.18,0),.066))
 joint.push(ball(-3.41,1.2,0,.184),rod(V(-3.47,1.2,0),V(-3.66,1.2,0),.128))
 steel.push(rim(-3.66,1.2,0,.108,.018))
 trim.push(ball(-3.66,1.2,0,.025,.085,.085))
 // Guarded screws: two aft, two heave pods outboard. Rotor stays inside the duct.
 function thruster(x,y,z,vertical){
   const pod=group(root,x,y,z),r=vertical?.39:.51
   if(vertical)pod.rotation.z=Math.PI/2
   mesh(pod,join([rim(-.28,0,0,r,.043),rim(.28,0,0,r,.043),
    new T.CylinderGeometry(r,r,.56,32,1,true).rotateZ(Math.PI/2),
    rod(V(-.24,0,0),V(.24,0,0),.109)]),inox)
   const braces=[]
   for(let j=0;j<4;j++)braces.push(rod(V(.214,0,0),V(.214,r,0),.019).rotateX(j*TAU/4))
   mesh(pod,join(braces),black)
   const blades=Array.from({length:6},(_,j)=>ball(0,r*.51,0,.035,r*.412,r*.141,10).rotateY(.55).rotateX(j*TAU/6))
   fans.push(mesh(pod,join(blades),inox))
 }
 for(const s of [-1,1]){
   thruster(4.18,.03,1.35*s,false)
   thruster(1.34,.05,1.855*s,true)
   for(const x of [1.13,1.55,4.03,4.29])link(steel,[x,.04,(x>3?.58:1.21)*s],[x,.04,(x>3?.9:1.55)*s],.055)
   // Chassis, ballast bottles, hoses, recovery rails.
   const z=.95*s
   joint.push(box(.18,-1.71,z,7.77,.15,.19),box(.21,-1.33,z,7.52,.16,.15))
   for(let j=-2;j<=3;j++){
     link(steel,[j,-1.69,z],[j,-.68,z*.8],.052)
     if(j<3)steel.push(rod(V(j,-1.47,z*.72),V(j+.93,-1.47,z*.72),.142))
   }
   for(const x of [-1.5,.42,2.13]){
     const y=x>2?1.24:1.43
     steel.push(tube([V(x,y-.31,.7*s),V(x,y+.12,.7*s),V(x+.6,y+.12,.7*s),V(x+.6,y-.33,.7*s)],.028))
   }
   for(let j=0;j<7;j++)joint.push(box(2.67+j*.095,.56,(1.207-j*.021)*s,.053,.24,.059))
   // Folded arm has its own lane outside the sample tray, including hose and wrist.
   const A=V(-2.67,-1.14,1.24*s),B=V(-3.35,-.35,1.35*s),C=V(-4.21,-.84,1.22*s),D=V(-4.57,-.81,1.16*s)
   steel.push(rod(V(-2.5,-1.32,z),A,.132))
   for(const [a,b] of [[A,B],[B,C],[C,D]]){
     const m=a.clone().lerp(b,.65)
     steel.push(rod(a,b,.082))
     joint.push(rod(a,m,.119),ball(...a.toArray(),.153))
     orange.push(rod(a.clone().lerp(b,.46),m,.123))
     for(const side of [-1,1])steel.push(rod(a.clone().add(V(0,0,side*.11)),a.clone().add(V(0,0,side*.174)),.087))
   }
   joint.push(tube([A,B,C,D].map((v,j)=>v.clone().add(V(0,j===1?.23:.04,.14*s))),.035))
   for(const h of [-1,1])steel.push(tube([D,V(-4.69,-.81+h*.139,1.16*s),V(-4.9,-.81+h*.072,1.16*s)],.033))
   link(steel,[-3.45,-1.65,z],[-5.16,-1.65,.87*s],.056)
 }
 for(const y of [-1.61,-1.04]){
   for(const x of [-5.17,-3.63])link(steel,[x,y,-.88],[x,y,.88],.039)
   for(const z of [-.88,.88])link(steel,[-5.17,y,z],[-3.63,y,z],.039)
 }
 for(let j=0;j<=14;j++){
   const z=(j/7-1)*.88
   for(const x of [-5.17,-3.63])link(steel,[x,-1.61,z],[x,-1.04,z],.013)
   link(steel,[-5.17,-1.61,z],[-3.63,-1.61,z],.014)
   for(const s of [-1,1])link(steel,[-5.17+.11*j,-1.61,.88*s],[-5.17+.11*j,-1.04,.88*s],.012)
 }
 for(const z of [-.46,0,.46]){
   joint.push(rod(V(-4.16,-1.59,z),V(-4.16,-1.07,z),.179))
   steel.push(rod(V(-4.16,-1.07,z),V(-4.16,-1.01,z),.189))
 }
 orange.push(rod(V(-.39,1.4,0),V(-.39,1.78,0),.58,.5,28))
 joint.push(rod(V(-.39,1.78,0),V(-.39,1.84,0),.515,.51,28))
 for(const [x,h] of [[1.94,2.38],[2.7,2.01]]){
   steel.push(rod(V(x,1.16,0),V(x,h,0),.045,.027))
   joint.push(rod(V(x,1.28,0),V(x,1.59,0),.081))
 }
 mesh(root,ball(1.94,2.41,0,.065,.094,.065),beacon)
 for(const [g,m] of [[enamel,material(0xdbe0da,'PAINT',.36)],[orange,material(0xed6322,'PAINT',.37)],
 [joint,black],[steel,inox],[trim,material(0x303941,'METAL',.47)],[ports,material(0x273748,'METAL GLASS',.73,1)]])mesh(root,join(g),m)
 const forward=V(-1,0,0),local=V(),inverse=new T.Quaternion()
 return {root,animate(t,power,axis,glows){
   bulb.uniforms.emit.value=power*1.75
   const flash=Math.exp(-Math.pow((t%3.2-.24)*15,2))
   beacon.uniforms.emit.value=.24+flash*2
   glows.add(root.localToWorld(V(1.94,2.41,0)),[1,.34,.09],flash,48)
   local.copy(axis).applyQuaternion(inverse.copy(root.quaternion).invert())
   // Mechanical stops prevent adjacent housings from colliding at extreme steering angles.
   local.x=Math.min(local.x,-.76*Math.hypot(local.y,local.z));local.normalize()
   lamps.forEach(l=>{
     l.quaternion.setFromUnitVectors(forward,local)
     glows.add(l.localToWorld(V(-.37,0,0)),[.65,.85,1],power*.46,34)
   })
   fans.forEach((f,i)=>f.rotation.x=t*(i%2?6:-6))
 }}
}
