import {colors,yellow,ink,white,green,orange,blue,purple,mix,rad,tau,clamp,seg,ease,pop} from './paper.js'

// Stereographic projection in equatorial coordinates. Keep stellar IDs across rotations.
export function chart(features){
  const b=33*rad
  const field=features.map(({id,geometry:{coordinates:[a,d]},properties:{mag}})=>{
    a=(a-104)*rad;d*=rad
    const f=2/(1+Math.sin(b)*Math.sin(d)+Math.cos(b)*Math.cos(d)*Math.cos(a))
    return {id,mag,x:-f*Math.cos(d)*Math.sin(a),y:-f*(Math.cos(b)*Math.sin(d)-Math.sin(b)*Math.cos(d)*Math.cos(a))}
  }).filter(p=>Math.abs(p.x)<2.2&&Math.abs(p.y)<2.2).sort((a,b)=>a.mag-b.mag)
  const pole=field.find(p=>p.id===45075)
  return l=>{
    const {w,h,top,bottom,portrait,u}=l
    const scale=portrait?w*.58:Math.min(w*.45,h*.85),mid=(top+bottom)/2
    const offset=Math.max(0,top+21*u-mid-scale*pole.y)
    const stars=[{...pole,x:w/2+scale*pole.x,y:mid+scale*pole.y+offset,r:3*u}]
    for(const star of field){
      if(star===pole)continue
      const x=w/2+scale*star.x,y=mid+scale*star.y+offset
      if(x>7&&x<w-7&&y>top+12&&y<bottom-6)stars.push({...star,x,y,r:Math.max(.72,3.85-star.mag*.55)*u})
    }
    return stars
  }
}

export function connect(s,x,y,range){
  let hit
  for(const star of s.stars){
    const dist=Math.hypot(star.x-x,star.y-y)/(1+star.r*.38)
    if(dist<range){hit=star;range=dist}
  }
  if(!hit||hit===s.anchor)return false
  if(s.anchor){
    s.lines.push([s.anchor.id,hit.id])
    if(s.lines.length>150)s.lines.shift()
  }
  s.anchor=hit
  return true
}

// One large bead per lattice position. Remaining stars settle between them.
const beads=[]
for(let row=0;row<11;row++){
  for(let j=0;j<=row;j++)beads.push({x:(j-row/2)*.094,y:row*.085,r:row?.037:.053})
}
beads.push({x:0,y:.935,r:.036},{x:0,y:1.02,r:.036})
function target(i){
  if(i<beads.length)return beads[i]
  const y=Math.sqrt((i*.754877666)%1)
  return {x:((i*.56984029)%1-.5)*y*.98,y:y*.86,r:.0035+(i%4)*.00075}
}
export function sky(p,l,s,mode,berry){
  const {disc,ring,line,tag,text,g}=p
  const {cx,cy,w,h,u,portrait,top,bottom}=l
  const ending=mode==='end',night=mode==='astra',a=s.age
  const x=ending?w/2:cx,scale=ending?Math.min(h*.345,w*.4):Math.min((bottom-top)*(portrait?.49:.83),w*.55)
  const y=ending?h*(portrait?.14:.072):cy-scale*.49
  const drift=s.still?0:s.clock
  const amount=night?0:ending||s.still?1:ease(seg(a,.12,2.22))
  const positions=new Map()
  for(let i=s.stars.length-1;i>=0;i--){
    const star=s.stars[i],d=target(i),big=i<beads.length
    const k=amount===0||amount===1?amount:ease(seg(a,.12+(i%17)*.025,1.66+(i%11)*.056))
    const xx=mix(star.x,x+d.x*scale,k),yy=mix(star.y,y+d.y*scale,k)
    const beat=.92+.08*Math.cos(drift*2+i*7.3)
    const r=mix(star.r,d.r*scale,k)*beat
    if(k<1)positions.set(star.id,[xx,yy])
    const color=i===0?yellow:big?colors[(i*3+Math.floor(i/7)+Math.floor(i/4))%4]:ending?'#999':white
    g.globalAlpha=mix(clamp(1.34-star.mag*.15,.28,1),big?1:.72,k)
    disc(xx,yy,r,k>.45||!i?color:white)
  }
  g.globalAlpha=1
  if(amount<1){
    g.globalAlpha=1-amount
    for(const [from,to] of s.lines){
      const A=positions.get(from),B=positions.get(to)
      if(!A||!B)continue
      line(...A,...B,white,1.3*u);disc(...A,3.6*u,blue);disc(...B,3.6*u,blue)
    }
    if(s.anchor)ring(s.anchor.x,s.anchor.y,8*u,8*u,white,1)
    if(night&&s.hint&&a<7&&!s.lines.length){
      const msg='划过星星，给它们一个星座。'
      p.rect(w/2-112*u,bottom-37*u,224*u,32*u,16*u,ink)
      text(msg,w/2,bottom-16*u,14*u,white,450,'center',w*.86,undefined,0)
    }
    g.globalAlpha=1
  }
  if(berry&&amount===1)fruit(p,x+scale*.19,y+scale*.6,scale*.083)
}

export function fruit(p,x,y,r){
  p.at(x,y,r,()=>{
    const {g,disc}=p
    g.beginPath();g.moveTo(0,1)
    g.bezierCurveTo(-.5,1,-1.6,-.84,-.4,-.84)
    g.bezierCurveTo(0,-.84,.04,-.8,.4,-.84)
    g.bezierCurveTo(1.6,-.84,.5,1,0,1)
    p.fill('#f44139')
    for(const [x,y] of [[-.4,-.18],[.37,-.2],[0,.13],[0,.56]])disc(x,y,.064,yellow)
    for(const a of [-1,0,1]){
      g.save();g.rotate(a*.13);g.beginPath();g.ellipse(a*.28,-.81,.17,.43,a*1.25,0,tau);p.fill(green);g.restore()
    }
  })
}