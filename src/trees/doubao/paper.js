import {mapCanvas,random} from './studio.js'

export const errands=[
  ['给猫添水','水壶在猫碗旁。'],
  ['找到那片蓝色的天','蹲下看看沙发底，再拼回茶几上。'],
  ['煮一杯热可可','奶锅冒气了再倒，别忘了棉花糖。'],
  ['把六份礼物放到名字旁','树下的地毯上，留了六张小纸牌。'],
  ['挂好最后一只袜子','沙发扶手上那只，挂到壁炉边。']
]
export function memo(){
  const texture=mapCanvas(954,990,()=>{})
  function paint(done){
    const c=texture.image.getContext('2d'),r=random(155)
    const wash=c.createLinearGradient(0,0,770,990)
    wash.addColorStop(0,'#f5e9c9');wash.addColorStop(.7,'#ede0ba');wash.addColorStop(1,'#e7d4ad')
    c.fillStyle=wash;c.fillRect(0,0,954,990)
    for(let i=0;i<89000;i++){
      c.fillStyle=i%3?'#7449230b':'#fffced45'
      c.fillRect(r(0,954),r(0,990),r(.7,4),r(1,2))
    }
    const font='"Kaiti SC",KaiTi,STKaiti,"Songti SC","Letter Serif",SimSun,serif'
    function write(text,x,y,size,color){
      c.fillStyle=color;c.font=size+'px '+font
      for(const ch of text){
        c.save();c.translate(x,y+r(-1.7,1.7));c.rotate(r(-.032,.032));c.fillText(ch,0,0);c.restore()
        x+=size*1.055
      }
    }
    c.save();c.translate(87,136);c.rotate(-.018)
    write('平安夜要做的事',0,0,66,'#423122')
    c.font='italic 42px Georgia,serif';c.fillStyle='#804937';c.fillText('Dec. 24',614,4)
    c.strokeStyle='#78412c99';c.lineWidth=2
    c.beginPath();c.moveTo(-5,42);c.quadraticCurveTo(420,48,777,40);c.stroke()
    c.restore()
    errands.forEach(([title,hint],i)=>{
      c.save();c.translate(96+r(-5,5),282+147*i);c.rotate(r(-.012,.006))
      c.fillStyle='#8c604b';c.beginPath();c.arc(1,-18,5,0,7);c.fill()
      write(title,41,0,48,'#423628')
      write(hint,44,58,33,'#6f604b')
      if(done.has(i)){
        c.strokeStyle='#814232e6';c.lineCap='round';c.lineWidth=5
        c.beginPath();c.moveTo(24,-14);c.bezierCurveTo(102,-30,241,-13,79+title.length*50,-29);c.stroke()
      }
      c.restore()
    })
    texture.needsUpdate=true
  }
  paint(new Set())
  return {texture,paint}
}

export function winterPuzzle(S,board,piece){
  const sky=mapCanvas(864,576,(c,w,h)=>{
    const r=random(9),g=c.createLinearGradient(0,0,0,h)
    g.addColorStop(0,'#48719b');g.addColorStop(.59,'#99c7dd');g.addColorStop(.6,'#e8dfcb');g.addColorStop(1,'#97a5ab')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.fillStyle='#fff1c3';c.beginPath();c.arc(192,125,65,0,7);c.fill()
    for(let k=0;k<3;k++){
      c.fillStyle=['#d7dce0','#9eaebb','#5a727b'][k];c.beginPath()
      c.moveTo(0,430)
      for(let i=0;i<=8;i++)c.lineTo(i*108,232+58*k+r(-77,49))
      c.lineTo(w,429);c.fill()
    }
    for(let i=0;i<42;i++){
      const x=r(0,w),y=r(392,585),h=r(42,168)
      for(let j=0;j<4;j++){
        c.fillStyle=j%2?'#24424a':'#35545c';c.beginPath();c.moveTo(x,y-h+j*.17*h)
        c.lineTo(x-.167*h,y-h*.55+j*.17*h);c.lineTo(x+.167*h,y-h*.55+j*.17*h);c.fill()
      }
    }
    for(let i=0;i<460;i++){
      c.fillStyle='#fff6deaf';c.beginPath();c.arc(r(0,w),r(0,h),r(1,4.1),0,7);c.fill()
    }
    c.lineWidth=2;c.strokeStyle='#292725bb'
    for(let k=0;k<2;k++){
      if(k){c.translate(864,0);c.rotate(Math.PI/2)}
      for(let j=1;j<(k?6:4);j++)for(let i=0;i<(k?4:6);i++){
        c.save();c.translate(i*144,j*144);c.scale(1,(i+j)%2?-1:1)
        c.beginPath();c.moveTo(0,0);c.lineTo(60,0)
        c.bezierCurveTo(26,-50,118,-50,84,0);c.lineTo(144,0);c.stroke();c.restore()
      }
    }
  })
  S.box(board,0x795734,0,0,0,.568,.012,.376,.005)
  S.decal(board,sky,0,.0065,0,.558,.372,true)
  const cut=mapCanvas(256,256,(c,w,h)=>{
    c.fillStyle='#543d28';c.fillRect(0,0,w,h)
    c.fillStyle='#a28556';c.fillRect(5,6,w-10,h-12)
  })
  const gap=S.decal(board,cut,.1395,.007,-.0465,.093,.093,true)
  const chip=sky.clone();chip.repeat.set(1/6,1/4);chip.offset.set(4/6,2/4);chip.needsUpdate=true
  S.box(piece,0x435f77,0,0,0,.093,.011,.093,.003)
  S.decal(piece,chip,0,.006,0,.093,.093,true)
  S.cyl(piece,0x80aac3,.046,0,0,.014,.01)
  return gap
}
