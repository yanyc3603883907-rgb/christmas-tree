import {blue,ink,white,clamp,mix,seg,pop,ease,tau} from './paper.js'

// Qualitative Nakaya diagram. The horizontal axis is relative ice supersaturation.
function habit(t,w){
  if(t>-4)return w>.71?'星形薄片':'薄片'
  if(t>-9)return w>.55?'针晶':'柱晶'
  if(t>=-18&&t<=-12&&w>.6)return '枝晶'
  if(t<-21)return w>.66?'柱晶':'厚板'
  return w>.48?'扇形板':'六角板'
}
export function crystal(p,l,s){
  const {g,disc,tag,text,line,at,rect}=p
  const {cx,cy,margin:m,ty,u,w,ry,h,portrait}=l
  const {wet,temp}=s
  const name=habit(temp,wet),size=Math.min(w*(portrait?.21:.118),ry*1.04)
  const a=s.age,zoom=s.still?1:ease(seg(a,.08,1))
  if(zoom<1)disc(cx,cy,ry*(.6+zoom*6),blue)
  if(zoom<.56)return
  const v=seg(a,.56,1.32),drop=clamp((a-s.drop)/2.65)
  const k=Math.min(s.still?1:v,clamp((a-s.start)*1.5))
  const col=zoom<1?white:blue
  const r=ry*1.1
  at(cx+Math.sin(drop*5)*r*.32,cy+drop*drop*h,r,()=>{
    g.rotate(drop*1.23+(s.still?0:.034*Math.sin(s.clock*.68)))
    const branch=(pos,dir,len,width)=>{
      const x=dir*len*.866,y=pos+len*.5
      line(0,-pos,x,-y,col,width)
      if(name==='枝晶'){
        for(let j=1;j<5;j++){
          const d=len*j/5,L=Math.max(0,Math.min(len-d,.038*wet))
          line(dir*d*.866,-pos-d*.5,dir*d*.866,-pos-d*.5-L,col,.009)
        }
      }
    }
    const polygon=(r,y)=>{
      g.beginPath()
      for(let i=0;i<6;i++)g.lineTo(r*Math.sin(i*tau/6),y-r*Math.cos(i*tau/6))
      g.closePath();p.stroke(col,.018)
    }
    if(name==='针晶'||name==='柱晶'){
      const d=name==='针晶'?.06:.24
      for(const i of [-1,0,1]){
        line(i*d,-k,i*d,k,col,.022)
        if(i)for(const end of [-1,1])line(i*d,k*end,0,(k-d*.5)*end,col,.02)
      }
      return
    }
    const dendrite=name==='枝晶',plate=['六角板','薄片','厚板'].includes(name)
    polygon(.2*k,0)
    if(plate){polygon(.94*k,0);polygon(.77*k,0)}
    for(let i=0;i<6;i++){
      g.rotate(tau/6);line(0,0,0,-k,col,dendrite?.036:.024)
      if(name==='扇形板'){polygon(.22*k,-.74*k);polygon(.12*k,-.74*k)}
      for(let j=0;j<(dendrite?9:4);j++){
        const y=.2+j*(dendrite?.084:.18)
        const len=clamp((k-y)*.85,0,(.17+.13*Math.cos(j*2.1+s.seed)**2)*wet*(plate?.36:1))
        if(len>0)for(const dir of [-1,1])branch(y,dir,len,dendrite?.02:.016)
      }
    }
  })
  if(zoom<1)return
  const width=Math.min(w*(portrait?.82:.356),size*3.22),height=size*1.43
  rect(m,ty-height*.56,width,height,size*.19,white,22*u)
  p.stroke('#f0f0f0',u)
  const x=m+size*.18
  text('−'+Math.abs(temp)+' °C',x,ty+size*.08,size*.79,ink,660,'left',width-size*.36)
  tag('[ '+(wet>.66?'高湿':wet>.32?'中湿':'低湿')+' · '+name+' ]',x,ty+size*.42,13*u)
  if(s.hint&&a<7)text('上下调温，向右增湿。松手让它落下。',m,ty+height*.5+26*u,14*u,'#606060',400,'left',w*(portrait?.84:.53),undefined,0)
}