import * as T from 'three'
import {V,grid,ball,batch,random,mesh,join,group,rod,tube,TAU,sin,cos,clamp,smooth} from './geometry.js'

function crag(detail=2){
 const g=new T.IcosahedronGeometry(1,detail),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const a=.91+.12*sin(x*6+y*3)*cos(z*5)+.085*sin(x*16+z*8)*cos(y*14)
  p.setXYZ(i,x*a,y*a,z*a)
 }
 g.computeVertexNormals()
 return g
}
export function trench(scene,sea,glows,smoke,low){
 const {material,u}=sea,r=random(720), bank=group(scene),summit=group(scene),fall=group(scene)
 const rock=material(0x3e4852,'ROCK',.13),sulfide=material(0x8b7862,'ROCK',.18)
 const ivory=material(0xc8c0a2,'ROCK',.11)
 const layout=[]
 for(let j=0;j<3;j++)for(let i=0;i<32;i++){
   const x=i%2?1:-1
   layout.push([V(x*(8.8+r()*4),j*19-27+(i>>1)*1.19,-6.1-r()*5.3),V(2+r()*3,2+r()*3,2+r()*2),[.1,r()*6,r()*.64]])
 }
 // Keep the outer rock masses behind a solid, eroded trench face.
 batch(bank,crag(),rock,layout)
 for(const side of [-1,1]){
   mesh(bank,grid(64,96,(a,b)=>{
     const z=-3.54-a*13,y=b*55-27
     const fold=1.02*cos(y*.81+z*.65)+.39*cos(3*y+z)+.21*sin(6*z-y*2)
     return V(side*(10.1-2.13*a+fold+2.1*Math.exp(-a*17)),y,z)
   }),rock)
 }
 const floor=grid(100,58,(a,b)=>{
   const x=(a-.5)*32,z=(b-.5)*21
   return V(x,-3.75+(.082*sin(x*3+z)+.095*cos(z*5+x)+.115*r()+.41*cos(x*.76+z)*smooth(3,7,Math.abs(x)))*smooth(0,1,Math.max(Math.abs(x-3.03)-2.87,Math.abs(z-2.25)-1.46)),z)
 })
 const rubble=[]
 for(let i=0;i<230;i++){
   const d=.035+r()**3*1.15,x=(r()-.5)*25
   const z=(r()-.77)*14
   rubble.push([V(x,-3.73,x>.18-d*2&&x<6.73+d*2?Math.min(z,-.4-d*1.6):z),V(d*1.8,d,d),[0,r()*6,r()*.35]])
 }
 mesh(summit,floor,rock)
 batch(summit,crag(),rock,rubble)
 const shadow=mesh(summit,new T.PlaneGeometry(5.5,2.72).rotateX(-Math.PI/2),sea.shader(
  'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  `varying vec2 st;void main(){
    vec2 d=abs(st-.5);
    float ao=exp(-d.x*d.x*13.-d.y*d.y*24.);
    ao+=.62*exp(-abs(d.y-.138)*46.)*(1.-smoothstep(.24,.32,d.x));
    gl_FragColor=vec4(.001,.003,.005,ao*smoothstep(10790.,10909.,depthM)*.84);
  }`,{transparent:true,depthWrite:false}))
 shadow.position.set(3.3,-3.739,2.1)
 shadow.rotation.y=.21
 const chimney=group(summit,-1.68,-3.65,-1.46)
 const minerals=[],pipes=[],gills=[],sites=[],ledges=[],chimneys=[]
 function column(x,z,h,radius,dx){
   const freq=2+r()*6
   function point(a,b){
     const k=TAU*a
     const taper=.41+.59*(1-b)**2+.07*cos(15*b+freq)
     const radiusAt=radius*taper*(1+.13*sin(7*k+3*b)+.052*cos(26*k+b*8)+.072*sin(k*15+47*b))
     return V(x+dx*b+radiusAt*cos(k)+.068*sin(freq*b),h*b+.046*sin(k*7),z+radiusAt*sin(k))
   }
   chimneys.push(grid(38,42,point))
   for(let i=0;i<h*32;i++){
     const a=r(),b=r(),d=radius*(.054+.17*r()**2)
     minerals.push([point(a,b),V(d*1.46,d*(.55+r()),d),[r(),r()*6,0]])
   }
   for(let j=0;j<h*3;j++)ledges.push(point(.09+.33*r(),.07+.9*r()))
 }
 column(0,0,6.74,.91,.08)
 for(let k=0;k<17;k++){
   const a=k*2.4,d=.61+.081*k,h=(6.32-d*2.2)*(.79+r()*.29)
   column(cos(a)*d,sin(a)*d*.56,h,.39+r()*.47,cos(a)*.33)
 }
 mesh(chimney,join(chimneys),sulfide)
 batch(chimney,crag(1),sulfide,minerals)
 smoke.position.set(.08,6.75,0);chimney.add(smoke)
 for(let k=0;k<45;k++){
    const a=k*2.4,d=.55+r()*2.4
    ledges.push(V(cos(a)*d,-.09,sin(a)*d*.76))
 }
 for(const base of ledges){
   const count=low?3:5
   for(let j=0;j<count;j++){
     const a=TAU*r(),h=(.19+r()*.58)*(1-base.y*.077),w=.012+r()*.026
     const end=base.clone().add(V(.3*cos(a)*h+.11*sin(base.y*9),h,.24*sin(a)*h))
     const bend=end.clone().lerp(base,.62).add(V(.05*sin(a),0,0))
     pipes.push(tube([base,bend,end],w,6,5))
     for(let l=-1;l<=1;l++){
        const tip=end.clone().add(V(l*.037,.055+r()*.119,.019*l))
        gills.push(rod(end,tip,w*.78,.004,5))
     }
     if(j===0)sites.push(end.clone().add(V(0,.083,.05)))
   }
 }
 mesh(chimney,join(pipes),material(0xe0d7bb,'WORM',.25))
 mesh(chimney,join(gills),material(0xc73222,'WORM',.22))
 sites.sort((a,b)=>a.y-b.y)
 const targets=sites.map(p=>p.clone().add(chimney.position))
 const bones=[],life=[]
 for(let i=0;i<31;i++){
   const x=-4.05+i*.31,h=.19*sin(i*.16)+.57,rad=.19-.0035*i
   bones.push(rod(V(x,h,0),V(x+.28,h,0),rad,rad*.95),
     rod(V(x+.13,h,0),V(x+.22,h+.42-i*.01,0),rad*.62,rad*.14))
   if(i>1&&i<16){
     const size=.58+.46*sin(i*.21)
     for(const s of [-1,1]){
       bones.push(tube([V(x,h,.07*s),V(x+.084,h+.62*size,.69*s*size),V(x+.21,h+.17,1.23*s*size),V(x+.45,.01,1.34*s*size)],.059,14))
     }
   }
   life.push([V(x,h+.19,.11),.043+r()*.047])
 }
 for(const s of [-1,1]){
    bones.push(tube([V(-4,.64,0),V(-4.44,.54,.86*s),V(-6.17,.26,.72*s),V(-7.33,.04,.11*s)],.138))
    bones.push(rod(V(-4.15,.61,.35*s),V(-7.29,.16,.03*s),.37,.071))
 }
 mesh(fall,join(bones),ivory)
 batch(fall,crag(),rock,rubble.slice(0,114).map(([p,v,rot])=>[V(p.x,0,Math.min(.77,p.z)),v.multiplyScalar(.49),rot]))
 mesh(fall,floor.clone().scale(1,1,.19).translate(0,3.75,-.64),rock)
 batch(fall,new T.ConeGeometry(.76,1.75,7),material(0xc78156,'',.31,.29),life)
 return {targets,update(depth,finish,drift,t){
   bank.visible=depth>850&&depth<10899
   bank.position.y=drift%19-9.5
   fall.position.set(.22,-1.73+(depth-5250)/102,-3.45)
   fall.rotation.y=-.074
   fall.visible=Math.abs(depth-5250)<810
   if(fall.visible)for(const [pos] of life)glows.add(fall.localToWorld(pos.clone()),[.18,.85,.88],.42,16)
   summit.position.y=Math.max(-30,(depth-10909)/72)
   summit.visible=depth>9900
   const light=smooth(.7,7.7,finish)
   u.ending.value=light;u.vent.value.set(-1.64,.64,.65)
   if(finish>0)targets.forEach((p,i)=>{
     const on=smooth(0,.16,light-i/targets.length*.84)
     const col=i%17===0?[1,.36,.54]:i%3?[.18,.94,.91]:[.28,.56,1]
     glows.add(p,col,on*(1.52+.22*sin(i*3+t)),22+13*sin(i*7)**2)
     if(i%3===0)glows.add(p,col,.48*on,82)
   })
 }}
}