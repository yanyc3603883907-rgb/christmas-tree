import * as T from 'three'
import {group,mapCanvas,PI,random,sin,cos} from './studio.js'

// The index keys belong to the source catalogue, never to the on-screen labels.
export const keepsakes={
  postcard:['C02','明信片','她把高考作文练习贴在背面，只写了「以前放学从来不用约」。'],
  ponies:['C01','布马','笑的还挂着吊牌，嘴缝反的那只已经被抱得起球了。'],
  receipt:['B09','披萨小票','去洗澡那几分钟，西班牙进球了。'],
  phone:['A03','旧相册','从除夕到圣诞，换了鹿角，没换围巾。'],
  forecast:['C07','同学群','还没等到停课通知，零下三十二度的预报就修好了。'],
  tower:['S12','纸筒','第十五飞，筷子接住了飞船，助推器落进蓝围巾里。'],
  soup:['C03','家庭群','这次说不喝丝瓜汤，就真的不用喝了。'],
  caps:['B14','键帽','一灰三蓝，BLG 让一追三，最后那颗马是 knight。'],
  snow:['B02','雪景','冬奥越野滑雪的终点，多了一串 Nazgul 的爪印。'],
  album:['E01','合照','十年后再碰那根枝条，已经用不着凳子了。'],
  recipe:['M07','配方','有人照着 aespa 的曲目数，往水里挤了十二个柠檬。'],
  laundry:['A13','便签','等到 GTA VI 发售，那双袜子还是没洗。'],
  spelling:['E07','默写本','年度词 human 多写了一个 n，老师在旁边按了个指纹。'],
  epic:['F06','奥德赛','诺兰的电影看完了，原著还停在第一页。'],
  sleeve:['A01','杯套','AI 跑腿的那杯奶茶，取餐号绕了半圈。']
}
const ink='#38312d',cream='#e1d6bd',blue='#3b5364',red='#953e38'
const r=random(2026)
function sheet(paint,bg=cream){
  return mapCanvas(512,384,c=>{
    c.fillStyle=bg;c.fillRect(0,0,512,384)
    const text=(s,x,y,n=28,color=ink)=>{c.fillStyle=color;c.font=n+'px Georgia,SimSun,serif';c.fillText(s,x,y,490-x)}
    const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
    const dot=(x,y,n,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,n,0,2*PI);c.fill()}
    const line=(x,y,a,b,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
    paint(text,rect,dot,line,c)
    for(let i=0;i<13000;i++)rect(r(0,512),r(0,384),r(1,4),1,i%2?'#35261b10':'#ffffff16')
  })
}

export function albumPhoto(early){
  return sheet((t,b,d,l)=>{
    b(15,14,482,312,early?'#756c5e':'#4c6068')
    b(15,276,482,50,'#b7ad99')
    for(let j=0;j<100;j++){
      const y=r(28,275),x=332+r(-.48,.48)*y
      l(332,y-23,x,y,17,'#273e35');if(j%4===0)d(x,y,5,'#efcc7e')
    }
    for(const [x,y,color] of [[109,62,'#292831'],[210,early?134:87,'#8a4c38']]){
      const child=x===210,base=child&&early?245:294
      b(x-24,y+40,48,base-y-40,'#322f32')
      b(x-31,y+32,62,(base-y)*.44,color)
      d(x,y,34,'#201f22');d(x,y+8,26,'#d4a684')
      b(x-32,y+28,64,13,red)
      if(child){l(x+20,y+43,284,115,15,color);d(284,115,9,'#e1b497')}
    }
    if(early){b(164,245,92,9,ink);for(const x of [170,243])b(x,252,7,43,ink)}
    t(early?'2016   ·   XII':'2026   ·   XII',186,369,30)
  })
}
export function gallery(){
  return sheet((t,b,d,l)=>{
    t('相 册',38,52,33,cream)
    for(const x of [127,380]){
      b(x-108,86,216,209,'#b6bccc')
      d(x,191,70,ink);d(x,202,55,'#e4b797')
      for(const s of [-1,1]){
        d(x+s*21,199,6,ink)
        if(x<200)l(x+s*39,151,x+s*53,111,19,ink)
        else{l(x+s*39,151,x+s*67,102,8,ink);l(x+s*54,126,x+s*46,103,7,ink)}
      }
      b(x-59,241,118,27,red);b(x+20,265,22,28,red)
    }
    t('02/16  21:46',33,343,29,cream);t('12/26',330,343,29,cream)
  },'#233640')
}
export function keepsakeProps(scene,S,items,fridge,contacts){
  const make=(id,x,y,z,w,h,d,yaw=0,pitch=1.35)=>{
    const item=items[id],node=group(scene,x,y,z)
    Object.assign(item,{node,region:[w,h,d],lens:[yaw,pitch,Math.max(.43,w*1.82,d*2.32,h*2.45)]})
    if(y>0)contacts.push([x,y+.001,z,w*1.78,d*1.72])
    item.offset=[0,h/2,0]
    return node
  }
  function page(o,tex,w,d,y=.003){
    return S.decal(o,tex,0,y,0,w,d,true)
  }
  const card=make('postcard',-.156,.009,-1.316,.284,.008,.172)
  page(card,sheet((t,b,d,l)=>{
    b(21,19,470,343,'#eee5d1');t('浙江    /    2026 全国Ⅰ卷',47,79,30,red)
    for(let y=120;y<354;y+=45)l(38,y,470,y,2,'#bd9981')
    t('《明天见》',151,158,34);t('以前放学从来不用约。',62,246,36,blue)
  }),.284,.172).rotation.z=.17
  const slip=make('receipt',-1.099,.009,.981,.163,.008,.11)
  const front=sheet(t=>{t('PIZZA   /   07.19',40,88,42);t('ESP    0 – 0    ARG',35,213,53);t('去洗澡',262,329,45,blue)})
  const reverse=S.keep(sheet(t=>{t('106′',65,178,118,red);t('ESP   1 – 0   ARG',63,308,49,blue)}))
  const ticket=page(slip,front,.163,.11);ticket.rotation.z=-.145
  items.receipt.turn=t=>{
    const u=T.MathUtils.smoothstep(t,1.54,2.18)
    ticket.position.y=.003+.085*sin(u*PI)
    ticket.scale.x=.163*Math.max(.008,Math.abs(cos(u*PI)))
    ticket.material.map=u>.5?reverse:front
  }
  S.keep(front)
  for(const [id,x,z] of [['forecast',2.937,1.375],['soup',3.393,2.274]]){
    const o=make(id,x,.78,z,.242,.013,.151)
    S.box(o,0x373b3d,0,.006,0,.242,.012,.151,.006)
    page(o,sheet((t,b)=>{
      if(id==='forecast'){
        b(0,0,512,143,blue);t('11/13    −32°C',39,99,64,cream)
        t('11/04',22,196,26)
        for(let i=0;i<3;i++)t('那天还上课吗？',143,201+i*48,33)
        t('修好了。',344,358,32,red)
      }else{
        t('家庭群',30,64,37);b(32,94,310,62,'#f4eddf');t('喝不喝丝瓜汤',48,137,34)
        b(350,166,121,60,'#afbf94');t('不喝',368,208,34);t('好',48,265,34)
        b(19,300,475,59,'#eee9df');t('♡',43,345,41,red)
      }
    }),.226,.139,.0128)
  }
  const recipe=make('recipe',0,0,0,.256,.29,.01,-PI/2,.05)
  fridge.add(recipe);recipe.position.set(-.076,.645,.459);recipe.rotation.y=-PI/2
  items.recipe.offset=[0,0,0]
  S.decal(recipe,sheet((t,b,d,l,c)=>{
    c.save();c.translate(511,0);c.scale(-1,1)
    t('aespa   LEMONADE',34,80,45,'#bfae8b');t('12 tracks',83,170,66,'#bcaa87');c.restore()
    t('12 lemons',56,230,66);t('太酸了。',262,322,44,red)
  }),0,0,0,.256,.29)
  S.ball(recipe,0x655643,0,.138,.009,.021)
  const paper=make('spelling',-2.109,.482,-.113,.254,.014,.214)
  S.box(paper,0x534438,0,.006,0,.254,.012,.214)
  page(paper,sheet((t,b,d,l,c)=>{
    for(let y=57;y<375;y+=36)l(20,y,490,y,1,'#8194a1')
    for(let j=0;j<3;j++)t(j===2?'humann':'human',65,128+83*j,61,blue)
    for(let j=0;j<10;j++){
      c.strokeStyle='#9a493e8f';c.lineWidth=2;c.beginPath()
      c.ellipse(410,278,3+j*3,6+j*4,.42,0,PI*1.84);c.stroke()
    }
  }),.248,.209,.013)
  const snow=make('snow',2.365,.6005,-3.314,.419,.058,.162,-.135,1.16)
  S.box(snow,0xb1bfc5,0,.022,0,.415,.044,.162,.009)
  page(snow,sheet((t,b,d,l)=>{
    for(const y of [122,241])l(0,y,405,y-51,9,'#afbec6')
    for(let i=0;i<8;i++){
      const x=36+54*i,y=310-21*i+24*sin(i*4)
      d(x,y,11,blue);for(let j=-1;j<2;j++)d(x+14,y+j*11,4,blue)
    }
    l(387,0,387,216,5,red);b(269,262,240,91,'#a48058');t('NAZGUL',286,327,43)
  },'#e3e6de'),.403,.154,.0446)
  const horses=make('ponies',-.59,0,-1.84,.44,.239,.193,0,.29)
  page(horses,sheet((t,b,d,l)=>{t('语文   模拟卷',27,65,43);for(let y=90;y<354;y+=40)l(15,y,495,y,1,ink)}),.431,.192)
  for(const s of [-1,1]){
    const x=.108*s,col=s<0?0x97403a:0x833332
    S.ball(horses,col,x,.093,0,.084,.081,.069)
    S.ball(horses,col,x,.17,.023,.074,.063,.055)
    for(const j of [-1,1]){
      S.ball(horses,col,x+.045*j,.038,.012,.034,.034,.049)
      S.ball(horses,col,x+.045*j,.225,.014,.016,.029,.013)
      S.ball(horses,0x2f221d,x+.028*j,.185,.073,.006)
    }
    S.ball(horses,0xc89772,x,.151,.075,.043,.026,.016)
    S.tube(horses,0x381d18,[[x-.022,.15-s*.008,.09],[x,.15+s*.006,.092],[x+.022,.15-s*.008,.09]],.0026)
    if(s<0)S.box(horses,0xe6d8b9,x-.061,.106,.052,.042,.059,.004).rotation.z=.33
    else for(let i=0;i<52;i++){
      const a=r(0,PI*2),b=r(0,PI)
      S.ball(horses,0xab5146,x+.084*sin(a)*sin(b),.093+.081*cos(b),.069*cos(a)*sin(b),.0029)
    }
  }
  S.batch(horses)
  const tower=make('tower',-3.956,2.3795,-3.126,.558,.314,.295,0,.046)
  S.box(tower,0x465c73,.085,.022,0,.376,.044,.281,.016)
  for(let i=0;i<5;i++)S.box(tower,i%2?0xa78259:0x795239,-.176,.028+i*.056,0,.104,.056,.09)
  for(const j of [-1,1])S.cyl(tower,0xb99b69,-.104,.189,j*.049,.007,.284).rotation.z=PI/2
  S.box(tower,0x995e36,-.182,.19,0,.043,.042,.119)
  S.cyl(tower,0xbebfc0,-.039,.164,0,.043,.194)
  S.cyl(tower,0xcdc6b9,-.039,.287,0,.043,.052,.001)
  S.cyl(tower,0x958d85,.156,.095,0,.051,.214).rotation.x=PI/2
  const sticker=(o,str,x,y,z,w,h)=>{
    const decal=S.decal(o,sheet(t=>t(str,36,252,136)),x,y,z,w,h)
    return decal
  }
  sticker(tower,'S42',-.039,.133,.044,.068,.033)
  sticker(tower,'接住一个',.131,.046,.12,.162,.039).rotation.x=-1.28
  S.batch(tower)
  const caps=make('caps',-1.444,.6795,3.046,.664,.061,.205,PI,1.33)
  items.caps.stand=[-2.25,2.149]
  items.caps.lens[2]=.771
  caps.rotation.y=PI
  S.box(caps,0x3c3c3b,-.121,.014,0,.405,.028,.18,.008)
  for(let i=0;i<13;i++)for(let j=0;j<4;j++)S.box(caps,0x918d83,-.303+i*.03,.034,-.065+j*.031,.026,.014,.027)
  S.box(caps,0x918d83,-.121,.038,.065,.194,.024,.046)
  sticker(caps,'BLG',-.126,.04,.089,.08,.019)
  for(let i=0;i<4;i++)S.box(caps,i?0x546e92:0x8d8b82,.129+.057*i,.02,.022,.047,.04,.049,.005)
  sticker(caps,'♞',.3,.041,.022,.039,.039).rotation.x=-PI/2
  S.batch(caps)
  const laundry=make('laundry',-.454,.6795,3.056,.522,.142,.277,PI,1.31)
  items.laundry.stand=[.196,2.149]
  items.laundry.lens[2]=.74
  laundry.rotation.y=PI
  S.box(laundry,0x222426,.189,.064,0,.108,.128,.244,.008)
  for(let j=0;j<2;j++){
    S.box(laundry,0x746e64,-.174,.018+.027*j,.012,.106,.035,.195,.016).rotation.y=.45-j*.68
    S.ball(laundry,0x736960,-.121,.023+j*.03,.08,.056,.025,.044)
  }
  page(laundry,sheet(t=>{t('等 GTA VI 出了',22,98,57);t('就收拾房间',41,213,57);t('11/19',251,329,52,red)},'#d0bc87'),.194,.201).position.x=.025
  S.batch(laundry)
  for(const [id,x] of [['epic',-2.902],['sleeve',-2.531]]){
    const o=make(id,x,2.3795,-3.096,.318,.279,.184,0,.02)
    const cover=id==='epic'?0x314744:0x704536
    S.box(o,cover,0,.137,0,.315,.274,.041,.01)
    S.box(o,0xe3d6bb,0,.14,.019,.298,.256,.026)
    S.box(o,cover,0,.137,.033,.012,.273,.006)
    const insert=sheet((t,b,d,l)=>{
      if(id==='epic'){
        t('奥 德 赛',46,67,50);t('Ⅰ',45,231,54)
        b(192,83,303,228,'#c48362');t('ODYSSEY',210,143,43)
        t('IMAX  70 mm',212,194,37);t('看完再读',246,274,38)
      }else{
        b(43,87,431,214,'#b58d65');t('千问免单   /   02.06',66,158,44)
        t('No.  000  067  491  ②',58,243,39)
        for(let i=0;i<68;i++)l(71+i*5,258,71+i*5,287,i%3+1,ink)
      }
    })
    S.decal(o,insert,0,.14,.037,.297,.254)
    S.box(o,cover,0,.038,.04,.316,.044,.004)
    S.batch(o)
  }
}
