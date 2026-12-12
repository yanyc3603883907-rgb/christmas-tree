import {sky,fruit} from './sky.js'
import {crystal} from './crystal.js'
import {ink,white,blue,green,orange,purple,yellow,colors,clamp,tau,rad,seg,ease,mix,out,pop,pad,cardColors,order} from './paper.js'

export function frames(p){
  const {g,disc,line,ring,text,tag,rect,at,font}=p
  function bg(c,w,h){g.fillStyle=c;g.fillRect(0,0,w,h)}
  function header(l,s,c=ink,date=false){
    const {margin:m,w,top:y,u,portrait}=l, fs=(portrait?9:10.5)*u
    disc(m+4*u,y-3*u,4*u,c)
    tag('CHATGPT / LIGHT ON THE WAY',m+15*u,y,fs,c)
    const i=order.indexOf(s.act)
    tag(date?'[ DEC 26, 2026 ]':'[ 2026 ]  '+pad(i+1)+' / 12',w-m-(date&&!portrait?Math.min(l.h,w*.53)*.24:0),y,fs,c,'right')
  }
  function rail(l,s,c){
    const {margin:m,w,rail:y,u}=l
    const x1=w-Math.max(m,86),k=s.act==='tree'?ease(seg(s.age,.22,2.85)):0
    const x=m+(x1-m)*k
    g.globalAlpha=.22;line(m,y,x1,y,c,u)
    for(const yr of [1930,1950,1970,1990,2010]){
      const X=m+(x1-m)*(yr-1908)/118
      line(X,y-3*u,X,y+3*u,c,u)
    }
    g.globalAlpha=1;line(m,y,x,y,c,1.6*u);disc(x,y,3.7*u,c)
    tag('1908',m,y+14*u,9*u,c);tag('2026',x1,y+14*u,9*u,c,'right')
  }
  function corners(l,t,k,end=false){
    const {w,h,portrait}=l,r=Math.min(h,w*.53)
    const a=Math.sin(t*.55),b=Math.cos(t*.47)
    disc(w*.017+r*.018*a,h-r*(.035+.012*b),r*.316*k,green)
    disc(w-r*(.026+.013*a),r*(.033+.02*b),r*.278*k,blue)
    disc(w*(portrait?.16:end?.105:.325)+a*r*.021,h*(portrait?.32:.19)+r*.012*b,r*.091*k,purple)
    disc(w*.872+r*.013*b,h*.886+r*.025*a,r*.115*k,orange)
  }
  function capsule(l,str,y,w,h,clock,k=0){
    const x=l.w/2,fs=h*.385
    rect(x-w/2,y-h/2,w,h,h/2,white,18*l.u);p.stroke('#e3e3e3',1)
    font(fs,500,undefined,-.015)
    const start=x-w/2+h*.38,wd=Math.min(w-h*1.65,g.measureText(str).width)
    if(str)text(str,start,y+.34*fs,fs,ink,500,'left',wd,undefined,-.015)
    disc(start+wd+h*.18,y,h*(.096+.016*Math.sin(clock*5)),ink)
    at(x+w/2-h/2,y,h*(1-k*.2),()=>{
      disc(0,0,.336,str?ink:'#d9d9d9')
      line(0,-.128,0,.128,white,.052);line(-.1,-.03,0,-.13,white,.052);line(.1,-.03,0,-.13,white,.052)
    })
  }
  function card(l,s,title,color){
    const {w,h,margin:m,top,u}=l,c=color===ink?white:ink
    const a=s.age
    bg(color,w,h)
    const n=Object.keys(cardColors).indexOf(title.toLowerCase())
    tag(n<0?'[ ARCHIVE ]':pad(n+1)+' / 04',m,top,11*u,c)
    tag('[ '+(n<0?title:2026)+' ]',w-m,top,11*u,c,'right')
    tag(title==='1908'?'RAINER MARIA RILKE / DEC 26':'CHATGPT / LIGHT ON THE WAY',m,h-top,10.5*u,c)
    const tracking=n<0?-.043:-.029
    font(100,800,undefined,tracking)
    const size=Math.min(h*.74,94*w/g.measureText(title).width)
    at(w/2,h/2,s.still?1:1+.31*(1-out(a/.5)),()=>{
      if(title==='2026'||title==='1908')disc(.826*size,0,.45*size*pop(a/.42),title==='2026'?green:orange)
      text(title,0,.355*size,size,c,800,'center',w*.96,undefined,tracking)
    })
  }
  function intro(l,s){
    const {w,h,u,portrait}=l,preview=s.act==='preview',a=preview?0:s.age
    const k=ease(seg(a,2.28,2.7))
    corners(l,s.clock,1-ease(seg(a,0,.75)))
    header(l,s,ink,true)
    const str='在那里创建一个黄色圆圈'.slice(0,Math.floor(seg(a,.43,1.93)*11))
    const ch=clamp(h*.126,42*u,52*u),cw=Math.min(w*(portrait?.88:.56),530*u)
    if(k<1)at(w/2,h/2,1-k,()=>{
      g.translate(-w/2,-h/2)
      capsule(l,str,h/2,cw,ch,s.clock,Math.sin(Math.PI*seg(a,2.1,2.37)))
    })
    disc(w/2,h/2,Math.min(h*.26,w*.29)*pop((a-2.55)/.52),yellow)
  }
  function info(l,s,value,unit,detail,hint,c=ink){
    const {w,ty:y,margin:m,portrait,u,ry}=l
    const size=Math.min(ry*1.22,w*(portrait?.245:.148)),x=m
    const off=s.still?0:14*(1-out(s.age/.62))
    const width=text(value,x-size*.04,y+size*.21+off,size,c,680,'left',size*2)
    if(unit)text(unit,x+width+size*.025,y+size*.21+off,size*.36,c,530)
    tag(detail,x,y+size*.21+25*u,11*u,c,'left',w*(portrait?.86:.405))
    if(s.hint&&s.age<7){
      g.globalAlpha=1-seg(s.age,6,7)
      text(hint,x,y+size*.21+51*u,14*u,c===white?'#ccc':'#606060',400,'left',w*.65,undefined,0)
      g.globalAlpha=1
    }
  }
  function sol(l,s){
    const {cx,cy,rx,ry,u,ty,margin}=l
    const {angle:a,tilt}=s,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a)
    const dec=-Math.asin(Math.sin(tilt*rad)*Math.cos(a))
    const hours=(24-24/Math.PI*Math.acos(-Math.tan(30*rad)*Math.tan(dec))).toFixed(1)
    info(l,s,hours,'h','[ 30°N · '+tilt.toFixed(1)+'° · 夜长 '+hours+' h ]','拖地球绕行一年，左右拨动地轴顶端。')
    ring(cx,cy,rx,ry,'#9b9b9b',1*u)
    disc(cx,cy,ry*.69*pop(s.age/.52),yellow)
    const d=ry*.45,dx=d*Math.sin(tilt*rad),dy=d*Math.cos(tilt*rad)
    disc(x,y,ry*.25,blue)
    line(x-dx,y+dy,x+dx,y-dy,ink,1.6*u)
    disc(x+dx,y-dy,6*u,ink)
    if(!tilt)tag('[ NO WINTER ]',margin,ty-ry*.78,11*u,orange)
  }
  function luna(l,s){
    const {cx,cy,rx,ry,u,ty,margin:m}=l,a=s.angle
    const x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a),r=ry*.29
    const phase=(1+Math.cos(a))/2,red=Math.abs(a)<.115
    info(l,s,Math.round(phase*100)+'','%','[ FULL MOON · DEC 24, 2026 · 09:28 BJT ]',red?'':'拖动月亮，试着让它走进地球的影子。')
    ring(cx,cy,rx,ry,'#aaa',u)
    line(cx-rx-ry*.37,cy,cx+rx,cy,'#d7d7d7',u)
    disc(cx-rx-ry*.4,cy,ry*.116,yellow)
    disc(cx,cy,ry*.55,blue)
    // Clip the lit limb to the disc. The projected terminator shrinks to a line at quarter phase.
    disc(x,y,r,phase<.18?'#414b69':ink)
    g.save()
    g.clip();g.translate(x,y);if(a<0)g.scale(-1,1)
    g.beginPath();g.arc(0,0,r,Math.PI/2,Math.PI*1.5)
    g.ellipse(0,0,Math.max(.001,r*Math.abs(Math.cos(a))),r,0,-Math.PI/2,Math.PI/2,phase<.5)
    p.fill(red?orange:'#d2ccff')
    g.restore()
    if(red)text('月食模拟 · 与满月日期无关',m,ty+ry*.21+50*u,13*u,'#606060',400,'left',l.w*.56,undefined,0)
    if(red||phase<.18)tag(red?'[ TOTAL ECLIPSE ]':'[ EARTHSHINE ]',m,ty-ry*.78,11*u,red?orange:blue)
  }
  function tree(l,s){
    const {margin:m,ty:y,u,ry,w,portrait}=l,a=s.age
    sky(p,l,s,'tree',s.berry)
    const q=ease(seg(a,.22,2.85)),size=Math.min(ry*1.27,w*.183)
    g.globalAlpha=seg(a,1.08,1.75)
    tag('[ τ UMA · HIP 45075 ]',m,y-size*.65,11*u,white)
    const width=text(String(Math.round(q*118)),m-size*.036,y+size*.22,size,white,700)
    text('light-years',m+width+size*.07,y+size*.22,size*.214,white,480,'left',w*.26)
    g.globalAlpha=seg(a,2.33,2.93)
    text('它今晚到达的光，在 1908 年 12 月 26 日出发。',m,y+size*.22+33*u,14*u,white,430,'left',w*(portrait?.86:.47),undefined,0)
    g.globalAlpha=1
  }
  function ending(l,s){
    const {w,h,portrait,u}=l,t=s.age
    corners(l,s.clock,out(t/1.1),true)
    sky(p,l,s,'end',s.berry)
    const size=Math.min(w*.091,h*.159,(l.bottom-h*.42)*.71),y=portrait?h*.49:Math.min(h*.61,l.bottom-size*.4)
    const title='One year of light.'
    font(size,660)
    const left=(w-g.measureText(title).width)/2
    g.save();g.beginPath();g.rect(0,y-size,w,size*1.28);g.clip()
    if(t>1.27)text(title,w/2,y,size,ink,660,'center')
    else for(let i=0;i<title.length;i++){
      const k=out((t-.24-i*.028)/.55)
      if(k)text(title[i],left+g.measureText(title.slice(0,i)).width,y+(1-k)*size*1.24,size,ink,660)
    }
    g.restore()
    text('An unofficial fan tribute. Not affiliated with OpenAI.',w/2,h-9*u,10*u,'#666',420,'center',w*.71,undefined,0)
  }
  function berry(l,s){
    const {w,h,u,portrait}=l,t=s.age,size=Math.min(w*.112,h*.212),str='strawberry'
    font(size,680,undefined,0)
    const start=(w-g.measureText(str).width)/2,y=h*.49
    let n=0
    for(let i=0;i<str.length;i++){
      const x=start+g.measureText(str.slice(0,i)).width
      if(str[i]==='r'){
        const k=pop((t-.24-n*.37)/.36)
        disc(x+size*.2,y-size*.27,size*.34*k,[green,blue,orange][n++])
      }
    }
    text(str,w/2,y,size,ink,680,'center',w*.94,undefined,0)
    tag('[ '+pad(clamp(Math.floor((t-.24)/.37)+1,0,3))+' / 03 ]',w/2,y+size*.59,12*u,ink,'center')
    fruit(p,w/2,h*.76,pop((t-1.48)/.47)*Math.min(40*u,w*.09))
  }
  function sora(l,s){
    const {w,h,u}=l,t=s.age,side=Math.max(w/16,h/11),palette=[...colors,yellow,'#ff5fa8']
    bg(ink,w,h)
    for(let j=0;j<Math.ceil(h/side);j++)for(let i=0;i<Math.ceil(w/side);i++){
      const id=i+j*17, k=pop((t-Math.hypot(i-w/side/2,j-h/side/2)*.055)/.38)
      if(!k)continue
      at((i+.5)*side,(j+.5)*side,side*k,()=>{
        const f=Math.floor(t*1.4+id*.216),col=palette[(id*5+f)%6]
        rect(-.475,-.475,.95,.95,.12,col);g.clip()
        const c=palette[(id+f+1)%6]
        if(id%3===0){g.rotate(.7);g.fillStyle=c;g.fillRect(-1,-.12,2,.24)}
        else if(id%3===1){ring(0,0,.31,.31,white,.07);disc(0,0,.11,white)}
        else disc(Math.sin(t*4+id)*.31,Math.cos(t*3)*.2,.28,c)
      })
    }
    at(w/2,h/2,Math.min(w/600,h/390)*pop((t-.25)/.42),()=>{
      rect(-180,-82,360,164,27,white,36)
      text('Sora',0,15,91,ink,670,'center')
      tag('[ GENERATING VIDEO · '+pad(Math.min(100,Math.round(t/3*100)))+'% ]',0,53,12,ink,'center')
    })
  }
  function draw(l,s){
    const {w,h}=l,a=s.act
    const dark=a==='astra'||a==='tree',c=dark?white:ink
    bg(dark?ink:white,w,h)
    if(a==='preview'||a==='intro'||a==='circle')return intro(l,s)
    if(a.endsWith('-card'))return card(l,s,a.split('-')[0].toUpperCase(),cardColors[a.split('-')[0]])
    if(a==='1908')return card(l,s,a,blue)
    if(a==='1979'||a==='2026')return card(l,s,a,a==='1979'?ink:white)
    if(a==='sora')return sora(l,s)
    if(a==='berry')return berry(l,s)
    if(a==='end')return ending(l,s)
    if(a==='sol')sol(l,s)
    if(a==='luna')luna(l,s)
    if(a==='terra')crystal(p,l,s)
    if(a==='astra')sky(p,l,s,'astra',false)
    if(a==='tree')tree(l,s)
    tag('[ '+pad(s.count)+' / 07 ]',l.portrait?w-l.margin:w-Math.max(74,l.margin),l.promptY+(l.portrait?-91:3)*l.u,10*l.u,c,'right')
    header(l,s,c);rail(l,s,c)
  }
  draw.photo=(l,s)=>{
    const text=s.act==='end'?'Merry Christmas.':''
    if(['sol','luna','terra','astra','tree','end'].includes(s.act)){
      capsule(l,text,l.promptY,l.cap,44*l.u,s.clock)
    }
  }
  return draw
}