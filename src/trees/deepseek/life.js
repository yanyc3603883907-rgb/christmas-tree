import * as T from 'three'
import {V,TAU,random,cos,sin,grid,ball,group,rod,tube,mesh,join,batch,smooth,clamp} from './geometry.js'

const blue=[.16,.67,1],mint=[.18,1,.87],rose=[.96,.31,.72]
function animal(parent,material,type,i){
 const root=group(parent),r=random(251+i)
 const tint=[blue,mint,blue,mint,blue,rose,blue][type]
 const flags=type===0||type===1?'JELLY':type===2?'COLONY':''
 const gel=material(type===1?0x437999:0x76c5f3,flags+' GEL'+(type===1?' CTENO':''),.5,0,.85)
 const flesh=material([0x6484af,0x416682,0x537d99,0x83909a,0x34292b,0x812c3c,0xb0513e][type],type>=3&&type<=5?'ANIMAL':flags,.28)
 const lum=material(new T.Color(...tint).convertSRGBToLinear(),flags+(type===2?' PHOTOPHORE':''),.26,0,.87)
 const ribs=material(type===2?0x83b7d3:0xa3ddea,type===1?'COMB JELLY':flags+' FILAMENT',.18,0,type===1?.92:.54)
 lum.side=T.FrontSide
 lum.depthWrite=false
 const organ=material(type===5?0x9f3142:0xa0cce1,flags+' ORGAN',.31,0,.64)
 const tissue=[],cords=[],bulbs=[],points=[],bone=[],eyes=[],pupils=[],membranes=[]
 function dot(x,y,z,r){bulbs.push([V(x,y,z),r])}
 function eye(x,y,z,r,s){
   eyes.push(ball(x,y,z,r,r*.96,r*.71,20))
   pupils.push(ball(x-.014,y,z+s*r*.4,r*.8,r*.81,r*.43,20))
   tissue.push(ball(x-.023,y+r*.32,z+s*r*.807,r*.115,r*.115,r*.07,8))
 }
 if(type===0){
   function bell(a,b){
     const f=a*TAU,theta=b*1.73,d=.81*sin(theta)*(1+.013*cos(f*24)*b)
     return V(d*cos(f),.58*cos(theta)+.023*cos(f*24)*b*b,d*sin(f))
   }
   const dome=mesh(root,grid(144,38,bell),gel)
   dome.renderOrder=3
   for(let j=0;j<48;j++){
     const a=TAU*j/48,x=cos(a),z=sin(a),edge=bell(j/48,1)
     const length=.32+r()**2*1.19
     const path=Array.from({length:27},(_,k)=>{
       const v=k/26
       return edge.clone().add(V(v*(.072*sin(v*8+j)+.27),-v*length,.064*v*cos(j+v*9)))
     })
     cords.push(tube(path,.0032+r()*.0037,32,4))
     bulbs.push([edge,.011+r()*.008])
     if(j%6===0)points.push(edge)
     if(j%3===0){
       const canal=Array.from({length:16},(_,i)=>bell(j/48+.019*sin(i*.26),.09+i*.057).multiplyScalar(.92))
       tissue.push(tube(canal,.0065,21,4))
     }
   }
   // Four folded horseshoe-shaped gonads and streaming ribbons around the mouth.
   for(let j=0;j<4;j++){
     const a=TAU*j/4
     tissue.push(tube(Array.from({length:22},(_,k)=>{
       const f=-2.49+4.98*k/21
       return V(.196+.135*cos(f),.29+.045*cos(f),.116*sin(f)).applyAxisAngle(V(0,1,0),a)
     }),.043,28,8))
     tissue.push(grid(10,61,(u,v)=>{
       const f=a+(u-.5)*1.26+v*2.2
       const d=.052+.114*sin(Math.PI*v)+.035*sin(52*v+4*u)*u
       return V(d*cos(f)+.22*v*v,.32-v*(1.29+.11*sin(a))+.036*sin(v*55+3*u)*u,d*sin(f))
     }))
   }
   tissue.push(ball(0,.31,0,.143,.133,.147,18))
 }else if(type===1){
   const surface=(a,h,d=.494)=>V(d*sin(h)*cos(a),.77*cos(h),d*sin(h)*sin(a))
   mesh(root,grid(64,32,(u,v)=>surface(u*TAU,v*Math.PI,.489)),gel)
   for(let j=0;j<8;j++){
     const angle=j*TAU/8
     for(let k=0;k<57;k++){
       // A lamella follows the actual convex surface, not a horizontal sprite.
       const h=.21+k*.047
       cords.push(grid(4,1,(u,v)=>surface(angle+(u-.5)*.112,h+v*.042+.003*cos(u*Math.PI*2))))
     }
   }
 }else if(type===2){
   const stem=v=>V(v-3,.47*sin(v*1.37)-.23*(v-3)+.23,.21*cos(v*1.6))
   const bells=[]
   tissue.push(tube(Array.from({length:62},(_,i)=>stem(i*.1)),.024,96,6))
   for(let j=0;j<32;j++){
     const v=j*.186,p=stem(v),swimmer=j<9
     const side=j%2?1:-1
     // Densely opposed nectophores at the leading end. Bracts and polyps
     // below the stem form irregular, much looser feeding units further aft.
     const count=swimmer?2:3+Math.floor(r()*3)
     for(let k=0;k<count;k++){
       const angle=k*2.4+j,h=swimmer?.189+r()*.092:.099+r()*.225
       const w=swimmer?.088:.036+r()*.046
       bells.push(grid(12,9,(a,b)=>{
         const f=a*TAU,radius=w*Math.pow(sin(b*2.66),.62)*(1+.09*cos(f*4))
         return p.clone().add(V(radius*cos(f)+b*(swimmer?.115:.117*cos(angle)),
          b*h*(swimmer?side:-1),radius*sin(f)+b*(swimmer?(k-.5)*.24:.15*sin(angle))))
       }))
       if(swimmer)tissue.push(tube([p,p.clone().add(V(.052,h*.5*side,(k-.5)*.08)),p.clone().add(V(.115,h*side,(k-.5)*.24))],.012,8,4))
       if(!swimmer)tissue.push(tube([p,p.clone().add(V(.052*cos(angle),-h*.39,.04*sin(angle))),
         p.clone().add(V(.121*cos(angle),-h*.95,.16*sin(angle)))],.013,7,4))
     }
     const node=p.clone().add(V(0,swimmer?.084*side:-.117,.052))
     bulbs.push([node,.021+r()*.021])
     if(j%3===0)points.push(node)
     if(swimmer)continue
     for(let k=0;k<3;k++){
       const len=.26+1.26*r()**1.61
       const strand=Array.from({length:23},(_,m)=>{
         const f=m/22
         return p.clone().add(V(.35*f*f+f*(.15*sin(f*5+j)+k*.059),-len*f,.16*f*sin(f*4+k+j)))
       })
       cords.push(tube(strand,.003+r()*.003,26,4))
       if(!k)for(let l=6;l<20;l+=3){
         const tip=strand[l].clone().add(V(.055,-.076,.021))
         cords.push(rod(strand[l],tip,.006,.001,4))
       }
     }
   }
   mesh(root,join(bells),gel)
 }else if(type===3||type===4){
   const big=type===4
   const profile=big?
    [[-.441,.24,.295],[-.345,.369,.33],[-.172,.438,.384],[.076,.42,.36],[.321,.294,.25],[.46,.129,.112],[.59,.058,.047]]:
    [[-.65,.043,.018],[-.51,.17,.115],[-.35,.2,.151],[-.14,.195,.147],[.16,.174,.115],[.45,.101,.071],[.68,.039,.036]]
   function flank(u,f){
     const a=Math.min(5,Math.floor(u*6)),k=u*6-a
     const [x,h,w]=profile[a].map((n,j)=>{
       const prev=profile[Math.max(0,a-1)][j],next=profile[a+1][j],after=profile[Math.min(6,a+2)][j]
       return n+.5*k*(next-prev+k*(2*prev-5*n+4*next-after+k*(3*(n-next)+after-prev)))
     })
     const lip=big?(1-smooth(0,.29,u)):0
     return V(x+lip*(.096*cos(f)+.161*sin(f)**2),h*cos(f)+(big?-.057+.084*u:0),w*sin(f))
   }
   bone.push(grid(54,64,(u,v)=>flank(u,v*TAU)))
   const sail=(start,end,peak,width)=>grid(22,8,(u,v)=>{
     const p=start.clone().lerp(end,u)
     return p.lerp(peak,v*Math.sin(Math.PI*u)**.68).add(V(0,.009*sin(u*47)*v,width*v*sin(u*3.14)))
   })
   for(const s of [-1,1]){
     eye(big?-.278:-.437,big?.166:.06,(big?.295:.107)*s,big?.04:.086,s)
     membranes.push(grid(24,9,(u,v)=>{
       const x=big?.567+.313*v:.633+.34*v
       return V(x-(big?.137:.119)*v*v*(1-u)**2,s*u*((big?.066:.037)+v**1.5*(big?.092:.188)),.01*sin(44*u)*v)
     }))
     const z=s*(big?.36:.136)
     membranes.push(sail(V(-.12,.038,z),V(.24,-.073,z*.73),V(.39,-.195,z*1.34),.053*s))
     if(!big){
       for(let k=0;k<13;k++){
         const p=flank(.124+k*.065,s*(2.22+.14*sin(k*.9)))
         p.z+=s*.008
         bulbs.push([p,.015])
         if(k%3===0&&s>0)points.push(p)
       }
     }
   }
   membranes.push(sail(V(big?.265:-.035,big?.25:.185,0),V(.54,.054,0),V(.49,big?.292:.37,0),.018))
   if(big){
     const arc=[V(-.24,.31,0),V(-.33,.521,0),V(-.571,.648,0),V(-.717,.527,0)]
     bone.push(tube(arc,.009,28))
     dot(...arc[3].toArray(),.033);points.push(arc[3])
     const edge=f=>flank(0,f)
     mesh(root,grid(72,14,(a,b)=>{
       const lip=edge(a*TAU)
       return lip.lerp(V(-.121,-.033,0),b)
     }),material(0x230e12,'ANIMAL',.16))
     bone.push(tube(Array.from({length:65},(_,j)=>edge(j*TAU/64)),.026,94,6))
     for(let j=0;j<37;j++){
       const f=j/37*TAU,p=edge(f)
       const tip=p.clone().add(V(-.022,-cos(f)*(.056+.069*r()),-sin(f)*.066))
       tissue.push(rod(p,tip,.009,.0004,5))
     }
   }
 }else if(type===5){
   bone.push(ball(0,.31,0,.384,.61,.39,32))
   for(const s of [-1,1]){
     cords.push(tube([V(.25*s,.02,.16),V(.39*s,-.43,.31),V(.85*s,-1.23,.42),V(1.08*s,-1.86,.15)],.0032,26,4))
     eye(.247*s,.113,.234,.117,1)
     membranes.push(grid(27,12,(u,v)=>{
       const f=sin(u*Math.PI)
       return V(s*(.26+.452*v*f),.35+.364*u+.12*v*f,.08*sin(u*4)+.104*v*f)
     }))
   }
   const veil=(a,b)=>{
     const f=a*TAU,d=.31+b*(.134+.448*b)+.048*b*cos(f*8)
     return V(cos(f)*d,.072-b*(.87+.16*cos(8*f)),sin(f)*d)
   }
   membranes.push(grid(128,28,veil))
   for(let j=0;j<8;j++){
     const path=Array.from({length:16},(_,k)=>veil(j/8,k/15))
     const tip=path[15].clone().add(V(.08*cos(j*.79),-.23,.08*sin(j*.79)))
     path.push(tip)
     bone.push(tube(path,.024,23))
     for(let k=6;k<16;k++)tissue.push(rod(path[k],path[k].clone().multiply(V(.88,1,.88)),.009,.002,5))
     points.push(tip);bulbs.push([tip,.029])
   }
 }else{
   for(let j=0;j<9;j++){
    const x=j*.136-.52,y=.16-.025*(j-2)**2
    bone.push(ball(x,y,0,.169,.137-j*.009,.1))
    cords.push(tube([V(x,y,0),V(x-.16,y-.25,.07),V(x-.37,y-.37,0)],.013))
   }
   for(const s of [-1,1])cords.push(tube([V(-.51,0,0),V(-1,.1,.21*s),V(-1.46,-.32,.47*s)],.008))
   points.push(V(-.62,0,0));dot(-.62,0,.07,.064)
 }
 if(eyes.length){
   mesh(root,join(eyes),material(0x70847e,'',.66))
   mesh(root,join(pupils),material(0x060912,'',.78))
 }
 if(membranes.length)mesh(root,join(membranes),material(type===5?0x81283a:0x718393,'WEBBING',.34,type===5?.067:.026,.68))
 if(bulbs.length)batch(root,new T.SphereGeometry(1,12,8),lum,bulbs)
 if(cords.length)mesh(root,join(cords),ribs)
 if(tissue.length)mesh(root,join(tissue),organ)
 if(bone.length)mesh(root,join(bone),flesh)
 return {root,tint,type,points,light(value){
    gel.uniforms.emit.value=value*(type===2?.69:.56)
    organ.uniforms.emit.value=value*(type===0?.54:.42)
    lum.uniforms.emit.value=value*(type===2?.94:type===0?1.34:1.36)+(type===4?.47:0)
    ribs.uniforms.emit.value=value*(type===2?.67:.41)
    flesh.uniforms.emit.value=value*(type===5?.32:.115)
 }}
}

// Encounter heights use the same compressed vertical scale as the dive camera.
export function fauna(scene,sea,glows,sound){
 const animals=[0,1,2,3,4,5,6,3,0,3,3,3].map((type,i)=>animal(scene,sea.material,type,i))
 const depths=[1280,107,1590,1070,2140,3130,3790,1380,870,1240,1270,1330]
 const xs=[-2.45,-4.27,-4.72,-3.2,-1.69,-.4,-1.8,3.1,4.2,.14,.86,-.51]
 const altitudes=[.65,0,.1,-.92,.15,.41,-.49,.22,.8,.27,.34,-.02]
 const glints=[],rng=random(523)
 const halo=mesh(scene,new T.RingGeometry(.974,1,100),sea.material(0x3aaeff,'',0,1,.74))
 halo.visible=false
 const specks=Array.from({length:98},()=>V(rng()-.5,rng()-.5,rng()-.5).normalize().multiplyScalar(rng()**.56*.57))
 let wave=10,cloud=10,cloudPos=V()
 function trigger(a){
   if(!a)return
   if(a.type===0){wave=0;halo.position.copy(a.root.position);sound.note(730)}
   if(a.type===5||a.type===6){cloud=0;cloudPos.copy(a.root.position);sound.note(460)}
 }
 function reset(n){
   glints.length=0
   for(let i=0;i<n;i++)glints.push({pos:V(4.23+i*.31,-.35+.14*i+.5*sin(i*.72),2),tint:i%3?blue:mint})
   for(const a of animals){a.cycle=null;a.root.visible=false}
   wave=cloud=10
 }
 function encounter(dt,t,depth,speed,steer,lamp,sub,focus){
   const pos=sub.position
   const zone=smooth(30,150,depth)*(1-smooth(10100,10700,depth))
   
   animals.forEach((a,i)=>{
     const special=i===1
     let period=special?0:Math.max(0,Math.round((depth-depths[i])/1360))
     const at=depths[i]+period*1360
     const dy=(depth-at)/(special?24:102)
     const o=a.root
     o.visible=Math.abs(dy)<7&&zone>0
     if(!o.visible)return
     if(a.cycle!==period){
       Object.assign(a,{cycle:period,scare:0,attract:0,taken:false,flashed:false})
     }
     const x=(period%2?-1:1)*xs[i]+.39*sin(t*.64+i)
     const y=dy+altitudes[i]+.17*sin(t*1.45+i)
     const gap=Math.hypot(x-pos.x,y-pos.y)
     const fleeing=(speed>.68||steer>5.3)&&gap<3.6
     if(fleeing)a.scare=1.9
     a.scare=Math.max(0,a.scare-dt)
     const calm=!special&&gap<3.85&&lamp<.24&&!a.scare&&!a.taken&&speed<.57&&steer<3.65
     a.attract=clamp(a.attract+dt*(calm?.64:-.79))
     let f=smooth(0,1,a.attract)
     const shine=(1-smooth(4.7,6.9,Math.abs(dy)))*zone*(.84+.16*sin(t*1.94+i))*(1-.935*lamp)*(1-smooth(0,.45,a.scare))
     const hide=special?0:lamp+smooth(0,1.9,a.scare)
     o.position.set(x+Math.tanh((x-pos.x)*1.5)*hide*.83,y,-.68-(i%4)*.6-hide*2)
     o.position.lerp(pos,f*.69)
     if(special)o.position.z=-.24
     o.position.z=Math.min(.11,o.position.z)
     o.rotation.set(.19*sin(t*.52+i)+.21,.31*sin(t*.53+i),.16*cos(t*.63+i))
     o.scale.setScalar((i>8?.41:a.type===3?.58:1)*(1-.76*f))
     a.light(special?0:shine)
     if(a.type===4)o.rotation.y+=.35
     if(a.type===5)o.rotation.z+=.79+.09*sin(t*1.6)
     if(a.taken){o.visible=false;return}
     for(const point of a.points){
       let p=point.clone(),strength=.52
       if(a.type===2){
         const swing=t*.87+p.x*1.67
         strength=.06+.85*(.5+.5*cos(p.x*4.4-t*3.3+1.3*sin(p.x*13)))**4
         p.y+=.087*sin(swing)
         p.z+=.152*cos(swing*.79)+.066*sin(t+p.y*3+p.x)
         p.x+=.117*sin(t*1.14+p.y*2+p.x*.75)
       }else if(a.type===0){
         const bell=sin(t*2.8+1.7*p.y)
         p.x*=1+.075*bell;p.z*=1+.075*bell;p.y+=.065*bell
       }
       glows.add(o.localToWorld(p),a.tint,strength*shine,a.type===4?52:21)
     }
     if(a.attract>=1){
       a.taken=true
       glints.push({pos:o.position.clone(),tint:a.tint})
       trigger(a);sound.note(660+55*(i%5))
     }
     if(!a.flashed&&(fleeing||Math.abs(dy)<.48&&lamp<.16)){
       if(a.type===5||a.type===6){trigger(a);if(!dt)cloud=.94}
       a.flashed=true
     }
   })
   halo.visible=wave<1.7
   if(halo.visible){
     halo.scale.setScalar(.29+wave*1.97);halo.material.uniforms.opacity.value=.8*(1-wave/1.7)**2
   }
   if(cloud<3.4){
     for(const v of specks){
       const p=v.clone().multiplyScalar(.12+cloud*1.61).add(cloudPos)
       p.y+=cloud*.41
       glows.add(p,blue,(1-cloud/3.4)*.57,21+cloud*23)
     }
   }
   wave+=dt;cloud+=dt
 }
 function trail(dt,t,pos,finish,targets){
   let prev=pos
   glints.forEach((spark,i)=>{
     const {tint,pos:p}=spark
     const alpha=clamp((finish-1-i*Math.min(.37,5/glints.length))/2.7)
     const target=targets[Math.floor((i+.42)*targets.length/glints.length)]
     const travel=V(prev.x+(i?.31:.84),prev.y+(i?.09:.31),2+.26*cos(t+i))
     if(i>8)travel.x-=.23
     if(i>14)travel.y-=.09
     travel.y+=.1*sin(t*1.6-i*.68)
     if(alpha>0){
       travel.lerp(target,smooth(0,1,alpha));travel.y+=sin(alpha*Math.PI)*(1.3+.65*sin(i))
     }
     if(!dt&&alpha===1)p.copy(target)
     else p.lerp(travel,1-Math.exp(-dt*(alpha?6:8)))
     prev=p
     glows.add(p,tint,1.57,34)
     glows.add(p,tint,.46,83)
   })
 }
 return {reset,encounter,trail,animals,trigger,glints}
}