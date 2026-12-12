import * as T from 'three'
import {group,mapCanvas,vec,sin,PI,clamp} from './studio.js'
import {memo,winterPuzzle} from './paper.js'

const smooth=T.MathUtils.smoothstep
const rotation=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z))
export function decorate({items,scene,S,region,node,label,contacts,metal,cream,cat,fridge}){
  const done=new Set(),found=new Set(),paper=memo()
  let ui,phys,sound,time=0,heated=-1,drink=-1,all=-1,peek=-1,feedback
  const add=(id,name,text,actions=['inspect'])=>items[id]={id,mesh:id,label:name,inspect:{text},actions,isNew:true,priority:.073}
  const movable=(id,name,text,x,y,z,w,h,d,type)=>{
    add(id,name,text,['pickup','inspect'])
    return node(id,x,y+h/2,z,[w,h,d,type])
  }
  const fixed=group(scene)
  add('note','平安夜要做的事','纸背上是去年的购物单。')
  const note=region('note',0,0,0,.386,.401,.018,[2.85,-2.073])
  fridge.add(note);note.position.set(-.087,.041,.48);note.rotation.set(0,-PI/2,-.053,'YXZ')
  items.note.lens=[-PI/2,.026,.923]
  S.decal(note,paper.texture,0,0,0,.386,.401)
  S.ball(note,0x8b513f,.045,.186,.014,.022)
  // Only the head and the front half of the cat need to move separately.
  const body=group(cat),head=group(cat)
  S.ball(body,0xb97d4e,0,0,0,.241,.128,.191)
  S.tube(body,0xa36741,[[-.201,.022,-.076],[-.23,.006,.114],[-.08,-.018,.192],[.086,-.048,.209]],.045)
  S.ball(head,0xc69063,0,0,0,.134,.111,.127)
  for(const s of [-1,1]){
    S.cyl(head,0x996140,.076*s,.088,.013,.063,.098,.008,3)
    S.ball(head,0x362115,s*.049,-.006,.117,.021,.005,.006)
    S.ball(head,0xe1b98a,s*.022,-.036,.122,.03,.024,.019)
    S.ball(body,0xe1b98a,.18,-.08,.069*s,.072,.047,.051)
  }
  S.ball(head,0x684235,0,-.021,.14,.015,.009,.008)
  S.batch(body);S.batch(head)
  add('bowl','猫碗','碗底已经干了。')
  const bowl=region('bowl',-2.575,.063,-1.573,.29,.127,.29)
  items.bowl.lens=[.84,.53,1.14]
  const enamel=S.mat(0x64817a,.27)
  S.cyl(bowl,enamel,0,-.028,0,.142,.052,.126)
  S.mesh(bowl,new T.TorusGeometry(.115,.021,10,38),enamel,0,.002,0).rotation.x=PI/2
  S.batch(bowl)
  const water=S.cyl(bowl,S.mat(0x88b7bb,.09,.25),0,.003,0,.103,.006)
  water.visible=false
  contacts.push([-2.575,.011,-1.573,.53,.53])
  const jug=movable('jug','水壶','给她换一碗新水。',-2.452,0,-1.899,.206,.322,.22,'round')
  S.cyl(jug,cream,0,-.016,0,.097,.29,.076)
  S.cyl(jug,0x46645d,0,-.086,0,.095,.023)
  S.cyl(jug,0x46645d,0,.134,0,.083,.045,.069)
  S.tube(jug,cream,[[.072,.092,0],[.159,.081,0],[.146,-.052,0],[.083,-.09,0]],.019)
  S.tube(jug,cream,[[-.06,.054,0],[-.126,.097,0],[-.14,.135,0]],.027)
  S.batch(jug)
  items.jug.lens=[.38,.47,1.12]
  // A single cool patch of sky is missing from the print.
  const chip=movable('sky','蓝色的天','还好，没被扫走。',-3.214,.009,-.287,.093,.011,.093)
  const gap=winterPuzzle(S,items.puzzle.node,chip)
  chip.visible=false
  items.sky.priority=.32;items.sky.lens=[1.31,.49,.51]
  items.puzzle.lens=[.12,1.37,.863]
  items.sofa.inspect.text='沙发底下，好像有一点蓝。'
  add('under','沙发底','木头底下，露出一小角蓝色。')
  region('under',-3.16,.099,-.296,.11,.201,1.23,[-2.77,-.306])
  items.under.lens=[1.44,.047,.606]
  items.sofa.actions=['sit','inspect']
  // The spare mug is separate from the original drink on the coffee table.
  const mug=movable('mug','搪瓷杯','等奶锅冒热气。',3.868,.916,-1.025,.178,.187,.178,'round')
  const cupRest=mug.position.clone()
  const cup=items.mug
  cup.empty=true;cup.liquid=0x633721;cup.lens=[-1.08,.64,.87]
  const glaze=S.mat(0xeed8b6,.22)
  S.mesh(mug,new T.CylinderGeometry(.088,.076,.18,32,1,true),S.keep(new T.MeshStandardMaterial({color:0xf6e1c7,side:T.DoubleSide,roughness:.24})),0,0,0)
  S.cyl(mug,glaze,0,-.088,0,.076,.011)
  S.mesh(mug,new T.TorusGeometry(.082,.007,8,32),enamel,0,.086,0).rotation.x=PI/2
  S.mesh(mug,new T.TorusGeometry(.048,.012,8,32),glaze,0,0,-.087).rotation.y=PI/2
  S.batch(mug)
  const fill=cup.fill=group(mug)
  S.cyl(fill,S.mat(cup.liquid,.19),0,.072,0,.085,.005)
  const foam=group(fill)
  for(const [x,z,a] of [[.026,.024,.23],[-.026,.003,-.36],[.021,-.037,.16]])
    S.box(foam,cream,x,.084,z,.044,.032,.042,.011).rotation.y=a
  S.batch(foam);foam.visible=fill.visible=false
  const bag=movable('mallow','棉花糖','一杯里放三颗。',3.862,.916,.007,.148,.239,.195)
  S.box(bag,0xab8768,0,0,0,.139,.215,.19,.033)
  for(const s of [-1,1])S.box(bag,cream,0,s*.109,0,.058,.021,.199,.005)
  S.decal(bag,label('Marshmallow',384,144,'#ebdfbd','#694c34'),-.071,0,0,.179,.109).rotation.y=-PI/2
  S.batch(bag);items.mallow.lens=[-1.07,.41,.863]
  items.pot.lens=[-1.19,.644,1.296]
  const mist=new T.BufferGeometry(),dust=new Float32Array(3*64)
  mist.setAttribute('position',new T.BufferAttribute(dust,3))
  const steam=new T.Points(mist,new T.PointsMaterial({map:S.glowMap,size:.211,transparent:true,opacity:.078,depthWrite:false,color:0xfff5e4}))
  steam.frustumCulled=false;scene.add(steam)
  const sock=movable('sock','羊毛袜','还剩一个空钩。',-3.522,.836,1.604,.258,.424,.111)
  sock.position.y=.893;sock.rotation.set(PI/2,PI/2,0,'YXZ')
  S.box(sock,0x566f5b,.036,.028,0,.165,.341,.104,.048)
  S.ball(sock,0x526a58,-.017,-.139,0,.139,.073,.056)
  S.ball(sock,cream,-.119,-.137,0,.055,.071,.053)
  S.box(sock,cream,.035,.152,0,.203,.107,.112,.024)
  S.tube(sock,0x635444,[[.02,.196,0],[.042,.253,0],[.069,.196,0]],.009)
  S.batch(sock);sock.children[0].material.normalMap=S.weave
  items.sock.priority=.33
  add('hook','空钩','这边还少一只袜子。')
  region('hook',-.475,1.273,-2.69,.278,.247,.172)
  items.hook.lens=[.17,.134,.87]
  S.tube(fixed,metal,[[-.475,1.288,-2.846],[-.475,1.247,-2.7],[-.475,1.292,-2.651]],.014)
  S.ball(fixed,metal,-.475,1.292,-2.651,.021)
  // Name cards lie on a narrow woven runner. Pick regions extend just above the paper.
  const gifts=[],names=[4,2,1,5,0,3]
  const runner=mapCanvas(1024,256,(c,w,h)=>{
    c.fillStyle='#4b5142';c.fillRect(0,0,w,h)
    c.strokeStyle='#bda575';c.strokeRect(8,8,w-16,h-16);c.strokeRect(14,14,w-28,h-28)
    for(let i=0;i<h;i+=2){c.fillStyle=i%4?'#3f28151c':'#d6cca616';c.fillRect(0,i,w,1)}
    for(const [j,n] of names.entries()){
      const x=[.175,.544,1.011,1.465,1.849,2.307][j],z=-.525
      const id='tag'+n,o=items['gift'+n]
      add(id,o.name,'这份留给 '+o.name+'。')
      const tag=region(id,x,.024,-.232,.356,.035,.185)
      items[id].lens=[0,1.21,.72];items[id].marker=true
      const place=vec(x,.013+o.rigid[1]/2,z)
      gifts.push({o,tag,place})
      const px=(x+.076)/2.786*w
      c.save();c.translate(px,196);c.rotate(j%2?.04:-.046)
      c.fillStyle='#dfcea6';c.fillRect(-56,-21,112,42)
      c.fillStyle='#412f24';c.textAlign='center';c.font='italic 29px Georgia,serif'
      c.fillText(o.name,0,10,104);c.restore()
    }
  })
  const mat=S.decal(scene,runner,1.317,.012,-.479,2.786,.788,true)
  mat.material.normalMap=S.weave
  S.batch(fixed)
  function check(i){
    if(done.has(i))return
    done.add(i);paper.paint(done);ui.whisper('划掉了一条。');sound('paper')
    if(done.size===5){all=time;ui.finale(time,'都做完了，可以休息了。');sound('star')}
  }
  function react(item,duration=2.3){feedback={item,until:time+duration}}
  function consume(o){
    o.node.visible=false;o.finished=true;o.shadow.visible=false
    return true
  }
  function target(o,item){
    if(o===items.jug&&[items.bowl,items.cat].includes(item)){
      return {point:vec(-2.389,.289,-1.616),rotation:rotation(0,0,.92),finish(){
        phys.place(o,vec(-2.452,.161,-1.899),rotation(0,0,0))
        water.visible=true;drink=time;items.bowl.inspect.text='她喝了两口，又眯起了眼睛。'
        react(items.bowl,3.4);check(0);return true
      }}
    }
    if(o===items.sky&&item===items.puzzle){
      return {point:vec(-1.4645,.501,-.3745),finish(){
        gap.visible=false;items.puzzle.inspect.text='那一角天，和窗外一样蓝。'
        react(items.puzzle);check(1);return consume(o)
      }}
    }
    if(o===cup&&item===items.pot){
      if(heated<0||time-heated<5){ui.whisper('等奶锅冒热气。');return {wait:true}}
      return {pour:true,point:cupRest,finish(){
        fill.visible=true;foam.visible=false;cup.empty=false
        cup.inspect.text='还少三颗棉花糖。';cup.actions=['pickup','inspect']
        react(cup);sound('clink');return false
      }}
    }
    if(o===items.mallow&&item===cup){
      if(cup.empty){ui.whisper('杯子还是空的。');return {wait:true}}
      return {point:cup.node.position.clone().add(vec(0,.29,0)),rotation:rotation(.9,0,0),finish(){
        foam.visible=true;cup.actions=['drink','pickup','inspect'];cup.inspect.text='棉花糖的边缘慢慢化开了。'
        react(cup);check(2);return consume(o)
      }}
    }
    if(o===items.sock&&[items.hook,items.stocking,items.fire].includes(item)){
      return {point:vec(-.554,1.014,-2.683),rotation:rotation(0,0,-.16),finish(){
        o.finished=true;o.shadow.visible=false;items.hook.inspect.text='刚好四只。'
        react(items.hook);check(4);return true
      }}
    }
    if(o.name&&item?.marker){
      const slot=gifts.find(g=>g.tag===item.node)
      if(slot.o!==o){ui.whisper('这是给 '+o.name+' 的。');return {wait:true}}
      return {point:slot.place,finish(){
        phys.place(o,slot.place,rotation(0,0,0))
        const count=placed()
        if(count===6)check(3)
        else ui.whisper(o.name+'，放好了。')
        return true
      }}
    }
  }
  const placed=()=>gifts.filter(({o,place})=>o.body.isEnabled()&&o.node.position.distanceTo(place)<.074).length
  function inspect(o){
    if(o.culture&&!found.has(o.culture)){found.add(o.culture);ui.count(found.size)}
    if(o===items.note){ui.note(paper.texture.image);sound('paper');return}
    if((o===items.sofa||o===items.under)&&!chip.visible&&!items.sky.finished)peek=time
    ui.inspect(o)
  }
  function animate(t,dt){
    time=t
    if(feedback&&time>feedback.until)feedback=null
    if(peek>=0&&time-peek>.42){
      chip.visible=true;peek=-1
      items.sofa.inspect.text=items.under.inspect.text='沙发底下只剩一点灰。'
    }
    const age=drink<0?0:time-drink
    const rise=smooth(age,0,.63)*(1-smooth(age,2.28,3.05))
    const lap=Math.pow(sin(clamp((age-.65)/1.59,0,1)*2*PI),2)
    body.position.set(.068*rise,.022+.046*rise+.003*sin(2.4*time),0)
    head.position.set(.111+.229*rise,.069+.073*rise-.102*lap,.094-.045*rise)
    head.rotation.set(rise*(.43+.39*lap),.22+1.15*rise,0)
    steam.visible=heated>=0&&time-heated>=5
    if(steam.visible){
      if(cup.empty)steam.position.set(4.061,1.15,-.604)
      else steam.position.copy(mug.position).y+=.09
      for(let i=0;i<64;i++){
        const u=(time*.48+(i>>1)/32)%1,phase=i%2?0:PI
        dust[i*3]=.02*sin(phase+u*9)+.043*sin(u*7+time)
        dust[i*3+1]=.018+u*u*.39;dust[i*3+2]=.031*sin(phase+u*7+time)
      }
      mist.attributes.position.needsUpdate=true
    }
  }
  return {init(u,p,s){ui=u;phys=p;sound=s},target,animate,inspect,
    heat(){
      if(heated<0){heated=time;items.pot.actions=['inspect'];sound('clink')}
      items.pot.inspect.text='等热气冒起来，把空杯拿到锅边。'
    },
    clear(){feedback=null},
    get focus(){return feedback?.item},
    get ready(){return all>=0&&time-all>3.85},
    get flash(){return all<0?0:Math.exp(-(((time-all-.53)*4.8)**2))},
    status(){return {done:[...done],found:found.size,placed:placed(),hot:heated>=0&&time-heated>=5,sky:chip.visible,rest:all>=0}}
  }
}
