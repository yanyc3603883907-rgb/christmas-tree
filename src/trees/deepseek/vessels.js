import * as T from 'three'
import {V,TAU,cos,sin,random,group,mesh,grid,ball,rod,tube,join,batch,smooth} from './geometry.js'

export function humpback(scene,{material}){
 const root=group(scene), rng=random(64)
 // longitudinal stations: x, dorsal height, ventral height, half breadth
 const stations=[[-7.65,.11,.10,.01],[-7.57,.27,-.17,.55],[-7.21,.39,-.51,.92],
 [-6.5,.57,-.86,1.2],[-5.32,.93,-1.23,1.39],[-4.18,1.22,-1.47,1.53],
 [-3,1.38,-1.58,1.61],[-1.7,1.42,-1.56,1.56],[.2,1.27,-1.26,1.29],
 [2,1.05,-.91,.93],[3.56,.94,-.56,.64],[4.22,.84,-.49,.56],[5.6,.55,-.24,.39],
 [6.72,.44,-.056,.26],[7.3,.34,.02,.31],[7.74,.19,.17,.05]]
 function section(u){
   const t=u*(stations.length-1),i=Math.min(stations.length-2,Math.floor(t)),v=t-i
   return stations[i].map((b,k)=>{
    const a=stations[Math.max(0,i-1)][k],c=stations[i+1][k],d=stations[Math.min(i+2,stations.length-1)][k]
    return b+.5*v*((c-a)+v*(2*a-5*b+4*c-d+v*(-a+3*b-3*c+d)))
   })
 }
 function body(u,v){
   const [x,hi,lo,z]=section(u), a=v*TAU
   const r=1+.011*sin(a*40)*smooth(.58,.3,u)*smooth(0,-.2,cos(a))
   return V(x,(hi+lo)*.5+(hi-lo)*.5*cos(a)*r,z*sin(a)*r)
 }
 const skin=material(0x39414b,'WHALE SKIN',.49)
 const slate=material(0x354152,'WHALE',.46), dark=material(0x091018,'WHALE',.58)
 const bone=material(0x9da8a2,'WHALE',.22)
 mesh(root,grid(135,208,body),skin)
 const fins=[],scars=[],nodes=[],barnacles=[],seams=[],darkParts=[],whiteParts=[]
 function colony(p,r){
   nodes.push(ball(...p.toArray(),r,r*.85,r,10))
   for(let i=0;i<5;i++){
     const v=p.clone().add(V(rng()-.5,rng()-.5,rng()-.5).normalize().multiplyScalar(r*.94))
     barnacles.push([v,r*(.18+rng()*.31),[rng()*4,rng()*3,0]])
   }
 }
 for(const side of [-1,1]){
   const at=(u,v)=>body(u,side*v)
   const seam=u=>.237+.06*smooth(.05,.25,u)-.063*smooth(.25,.36,u)
   const lip=Array.from({length:46},(_,i)=>{const u=.004+i*.0075;return at(u,seam(u))})
   seams.push(tube(lip,.034,60))
   nodes.push(tube(lip.map(p=>p.clone().add(V(0,-.082,0))),.089,60))
   for(let i=0;i<14;i++){
    const u=.058+i*.017
    colony(at(u,seam(u)+.046+rng()*.021),.065+rng()*.085)
    if(i%2)colony(at(u,.12+rng()*.05),.064)
   }
   const eye=at(.352,.271)
   nodes.push(ball(...eye.toArray(),.29,.132,.081))
   darkParts.push(ball(eye.x-.025,eye.y,eye.z+side*.069,.127,.079,.054))
   whiteParts.push(ball(eye.x-.06,eye.y+.022,eye.z+side*.119,.018))
   // Scars running obliquely over the shoulder
   for(let i=0;i<12;i++){
    const u=.24+rng()*.41,v=.12+rng()*.119,len=.006+rng()*.017
    const slope=.012+rng()*.042
    for(let k=0;k<(i%3?1:3);k++){
      scars.push(grid(12,2,(a,b)=>{
        const point=at(u+len*a+k*.003,v+slope*a+.0029*sin(a*5+i)+(b-.5)*.0022*sin(Math.PI*a))
        return point.multiply(V(1,1.003,1.003))
      }))
    }
   }
   const fin=group(root,-2.24,-.39,side*1.33)
   const finPoint=(u,v)=>{
     const a=v*TAU,r=Math.pow(Math.max(.00002,sin(Math.PI*(u*.84+.16))),.57)
     return V(3.48*u-(.59+.045*sin(58*u))*r*cos(a),-1.72*u-.42*sin(u*3.6)+.16*sin(a)*r,side*3.49*u)
   }
   const finSkin=material(0x65767f,'WHALE FIN',.27)
   finSkin.uniforms.flex.value=-2.24
   mesh(fin,grid(55,24,finPoint),finSkin)
   const bumps=[]
   for(let i=1;i<14;i++){
     const pos=finPoint(i/15,0)
     const radius=.031+.04*rng()
     bumps.push(ball(...pos.toArray(),radius*1.2,radius*.76,radius,9))
     for(let j=0;j<3;j++){
       const out=pos.clone().add(V(-radius*.48,radius*.47,radius*(rng()-.5)))
       bumps.push(rod(out,out.clone().add(V(-.038,.034,side*.012)),radius*.42,radius*.24,7))
     }
   }
   const growth=material(0x929990,'WHALE',.22)
   growth.uniforms.flex.value=-2.24
   mesh(fin,join(bumps),growth)
   fins.push(fin)
   mesh(root,grid(48,22,(u,v)=>{
    const a=v*TAU,span=.66*Math.pow(1-u,.53)*(1+.46*sin(u*4.4))
    return V(7.28+.92*u+.57*u*u+cos(a)*span+.29*Math.exp(-u*22)+.025*sin(u*74),
     .17+.23*u+.47*u*u+.18*sin(a)*(1-u)+cos(a)*.13,side*u*3.18)
   }),slate)
 }
 for(let i=0;i<8;i++)colony(body(.126+i*.025,0),.064)
 mesh(root,grid(22,12,(u,v)=>V(3.25+1.37*u+(1-u)*cos(v*TAU)*.94,.7+.83*u,.28*(1-u)*sin(v*TAU))),slate)
 mesh(root,join(nodes),slate)
 mesh(root,join([...seams,...darkParts]),dark)
 mesh(root,join([...scars,...whiteParts]),bone)
 batch(root,new T.CylinderGeometry(.67,1,1.1,7),bone,barnacles)
 return {root,animate(t,reply){
   fins.forEach((f,i)=>{f.rotation.x=(i?1:-1)*(.13*sin(t*.95+i)+reply*.24);f.rotation.z=.062*cos(t*.78+i)})
 }}
}

