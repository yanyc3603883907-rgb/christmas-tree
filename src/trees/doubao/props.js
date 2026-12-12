import * as T from 'three'
import {group,mapCanvas,random,PI,vec,sin,cos,clamp} from './studio.js'
import {keepsakeProps,gallery,albumPhoto} from './culture.js'
import {decorate} from './eve.js'
import {catalogue} from './items.js'

export function dress(scene,S,tree){
  const items=catalogue(),p=group(scene),r=random(721)
  const cream=0xede2c1,metal=S.mat(0xbdac89,.22,.74),black=0x212022
  const node=(id,x,y,z,rigid=null)=>{
    const item=items[id],o=group(scene,x,y,z)
    o.name=item.mesh
    Object.assign(item,{node:o,rigid})
    return o
  }
  function region(id,x,y,z,w,h,d,stand){
    const o=node(id,x,y,z)
    Object.assign(items[id],{region:[w,h,d],stand})
    return o
  }
  function label(text,w=256,h=96,bg='#dfd1ad',fg='#492e22'){
    return mapCanvas(w,h,(c,w,h)=>{
      c.fillStyle=bg;c.fillRect(0,0,w,h)
      c.fillStyle=fg;c.font='italic '+Math.min(h*.53,w/(text.length*.71))+'px Georgia,SimSun,serif'
      c.textAlign='center';c.textBaseline='middle';c.fillText(text,w/2,h/2)
    })
  }
  region('sofa',-3.69,.536,.265,1.053,.981,2.89,[-2.77,.054])
  region('fire',-1.175,.643,-2.962,2.019,1.29,.61,[-1.2,-1.969])
  region('window',1.52,1.71,-3.467,3.117,2.29,.11,[2.746,-2.64])
  region('lamp',-3.71,1.12,-1.788,.573,.799,.48,[-2.812,-1.633])
  region('stocking',-1.22,1.002,-2.722,1.69,.445,.13,[-1.28,-1.984])
  region('tree',1.33,1.26,-2.025,1.749,2.51,1.754,[.27,-.78])
  items.tree.visual=tree.base
  const colors=[0x584939,0x995345,0x44595c,0x405649,0x986a38,0x534459,0x64463b,0x988365]
  // Other editions share a story, but each has an independent spine and hit area.
  // Batch the slim volumes at rest. Extract only the chosen copy into the hand.
  const volumes=[]
  const spineAtlas=mapCanvas(768,768,(c)=>{
    for(let i=0;i<12;i++){
      const x=(i%6)*128,y=Math.floor(i/6)*384
      c.fillStyle='#ffffff';c.fillRect(x,y,128,384)
      c.fillStyle='#221a14';c.font='49px SimSun,serif';c.textAlign='center'
      Array.from(items['book'+(i+1)].label).forEach((v,k)=>c.fillText(v,x+64,y+94+k*62))
      for(const z of [23,34,332,350])c.fillRect(x+12,y+z,104,5)
    }
  })
  const otherBindings=S.keep(new T.InstancedMesh(S.keep(new T.BoxGeometry()),S.mat(0xffffff),72))
  const otherLabels=S.keep(new T.InstancedMesh(S.keep(new T.PlaneGeometry()),S.keep(new T.MeshStandardMaterial({map:spineAtlas})),72))
  const cells=new T.InstancedBufferAttribute(new Float32Array(72*2),2)
  otherLabels.geometry.setAttribute('cell',cells)
  otherLabels.material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec2 cell;\n'+shader.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\nvMapUv=(clamp(uv,.012,.988)+cell)/vec2(6.,2.);')
  }
  scene.add(otherBindings,otherLabels)
  for(let i=0;i<24;i++){
    const ref=i%12+1,id=i<12?'book'+ref:'copy'+ref
    if(i>=12)items[id]={...items['book'+ref],id,mesh:id}
    const row=Math.floor(i/6),z=r(-3.05,-3.017)
    const x=-4.134+i%6*.31,h=r(.233,.319),w=r(.057,.091),y=.8715+row*.377+h/2
    const book=node(id,x,y,z,[w,h,.225])
    const col=colors[(i*3)%8]
    S.box(book,cream,0,0,-.006,w-.008,h-.009,.21)
    S.box(book,col,0,0,.106,w,h,.025,.005)
    for(let s of [-1,1]){
      S.box(book,col,s*(w/2-.002),0,0,.006,h,.223)
      S.box(book,0xdab97c,0,s*h*.403,.12,w*.94,.005,.003)
    }
    const tex=mapCanvas(96,320,(c,w,h)=>{
      c.fillStyle='#'+col.toString(16);c.fillRect(0,0,w,h)
      c.fillStyle='#f9e5b4';c.font='46px SimSun,serif';c.textAlign='center'
      Array.from(items[id].label).forEach((v,k)=>c.fillText(v,48,71+k*56))
      c.font='24px Georgia';c.fillText('❧',48,305)
    })
    S.decal(book,tex,0,0,.12,w*.88,h*.73)
    S.batch(book)
    const binding=book.children.find(v=>v.material.vertexColors)
    binding.material.normalMap=i%2?S.weave:S.paper
    binding.material.roughness=i%2?.93:.56
    for(let j=0;j<3;j++){
      const ht=r(.163,.317),w1=r(.041,.058)
      const x1=x+.082+j*.065
      if(x1>-2.46)continue
      const color=colors[Math.floor(r(0,8))]
      const slot=volumes.length,edition=(i+3*j+4)%12,key='volume'+(slot+1)
      const {label,inspect,read,actions}=items['book'+(edition+1)]
      const v=items[key]={id:key,mesh:key,label,inspect,read,actions,culture:'',stand:[-2.9,-2.389],
        region:[w1,ht,.204],archived:true}
      const spine=node(key,x1,y-h/2+ht/2,z-.023)
      
      spine.updateMatrix()
      const box=spine.matrix.clone().scale(vec(w1,ht,.204))
      const face=spine.matrix.clone().multiply(new T.Matrix4().makeTranslation(0,0,.103)).scale(vec(w1*.92,ht*.95,1))
      const hidden=new T.Matrix4().makeScale(0,0,0)
      cells.setXY(slot,edition%6,1-Math.floor(edition/6))
      otherBindings.setColorAt(slot,new T.Color(color))
      otherLabels.setColorAt(slot,new T.Color(color).lerp(new T.Color(0xe6c298),.34))
      v.extract=active=>{
        otherBindings.setMatrixAt(slot,active?hidden:box)
        otherLabels.setMatrixAt(slot,active?hidden:face)
        otherBindings.instanceMatrix.needsUpdate=otherLabels.instanceMatrix.needsUpdate=true
        if(active){
          const copy=items['book'+(edition+1)].node.clone()
          copy.position.set(0,0,0);copy.rotation.set(0,0,0)
          copy.scale.set(w1/items['book'+(edition+1)].rigid[0],ht/items['book'+(edition+1)].rigid[1],.91)
          spine.add(copy)
        }else spine.clear()
      }
      volumes.push(v);v.extract(false)
    }
    items[id].region=[w,h,.248]
    items[id].stand=[-2.9,-2.389]
  }
  otherBindings.count=otherLabels.count=volumes.length
  function plate(id,x,y,z,radius){
    const o=node(id,x,y+.018,z,[radius*2,.036,radius*2,'round'])
    S.cyl(o,cream,0,0,0,radius*.761,.035,radius,40)
    S.mesh(o,new T.TorusGeometry(radius*.92,.005,5,48),0x647b72,0,.018,0).rotation.x=PI/2
    S.batch(o)
  }
  plate('plate',-1.531,.482,.143,.211)
  plate('dish',2.473,.78,1.782,.215)
  function food(id,x,y,z,a,h,color){
    const o=node(id,x,y+h/2+.002,z,[a*2,h,a*2,'round'])
    if(id==='cookie'||id==='ginger'){
      S.cyl(o,color,0,0,0,a,h,a*.938,17)
      for(let k=0;k<19;k++){
        const t=r()*6.28,rho=r(0,a*.82)
        S.ball(o,k%4?0x5c3422:0xdfa864,sin(t)*rho,h/2,cos(t)*rho,.008,.004,.007)
      }
    }else if(id==='pie'){
      const wedge=new T.Shape()
      wedge.moveTo(0,-a*.5)
      for(let j=0;j<=15;j++){
        const angle=-.58+1.18*j/15
        wedge.lineTo(a*sin(angle),a*cos(angle)-a*.5)
      }
      wedge.closePath()
      S.mesh(o,new T.ExtrudeGeometry(wedge,{depth:h,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),color,0,h*.5,0).rotation.x=PI/2
      for(let j=0;j<4;j++)S.box(o,0xe3ad5b,0,h/2,.028*j-.042,.032+.027*j,.011,.015)
    }else{
      S.ball(o,color,0,0,0,a,h/2,id==='bread'?a*.675:a)
      if(id==='bread')for(let j=-1;j<=1;j++)S.ball(o,0xf3c47e,j*.053,.032,0,.012,.014,.048).rotation.y=.375
      if(id==='orange')S.ball(o,0x5b7832,.016,h/2,0,.029,.006,.012)
    }
    S.batch(o)
  }
  food('cookie',-1.529,.516,.147,.108,.037,0xce8a46)
  food('orange',-1.979,.48,-.363,.083,.149,0xd78024)
  food('potato',2.465,.814,1.756,.092,.123,0xbf874a)
  food('bread',2.97,.778,2.127,.136,.091,0xc18a4d)
  food('pie',3.326,.781,1.553,.147,.064,0xce783b)
  food('ginger',3.937,.944,.56,.079,.032,0xb56431)
  S.box(p,black,4.036,.932,.393,.5,.027,.485,.013)
  for(let j=0;j<5;j++)S.cyl(p,0xc68a52,4.154-.19*Math.floor(j/3),.962,.238+.15*(j%3),.063,.031,.062,14)
  // Drinks have separate liquid surfaces, removable without rebuilding ceramic.
  for(const [id,x,y,z,a,h,col] of [
    ['cocoa',-1.489,.482,.804,.096,.207,0xc9cdbe],
    ['cola',-2.039,.482,.651,.061,.219,0x973e34],
    ['milk',4.13,.916,-1.207,.073,.214,0xd8d4c4],
    ['wine',2.493,.78,1.429,.071,.263,0x945154],
    ['lemon',3.506,.78,2.041,.076,.184,0xf5c572]
  ]){
    const o=node(id,x,y+h/2,z,[a*2,h,a*2,'round'])
    const glaze=S.keep(new T.MeshPhysicalMaterial({color:col,roughness:.225,clearcoat:.84,clearcoatRoughness:.113,envMapIntensity:1.38}))
    if(id==='wine'){
      S.cyl(o,metal,0,-.126,0,.065,.008)
      S.cyl(o,metal,0,-.062,0,.009,.123)
      S.ball(o,glaze,0,.055,0,.074,.077,.074)
    }else if(id==='cola'){
      S.cyl(o,0x963c38,0,0,0,a,h-.014)
      for(let s of [-1,1])S.cyl(o,metal,0,s*(h/2-.008),0,a,.016,a-.004)
      S.box(o,black,0,h/2+.001,.021,.021,.002,.035)
      S.decal(o,label('Cola',128,64,'#963c38','#ffdba9'),0,0,a+.001,.082,.041)
    }else{
      const cup=new T.CylinderGeometry(a,a*.86,h-.013,32,1,true)
      const ceramic=glaze.clone()
      ceramic.side=T.DoubleSide
      S.mesh(o,cup,ceramic,0,-.005,0)
      S.cyl(o,glaze,0,-h*.5+.006,0,a*.863,.012)
      if(id==='cocoa'){
        S.mesh(o,new T.TorusGeometry(.054,.014,10,32),glaze,-.097,0,0)
        for(let s of [-.052,-.039])S.cyl(o,0x497166,0,s,0,a*.936,.006)
        items[id].foam=S.ball(scene,cream,.028,h/2,.025,.021,.009,.018)
      }
      S.mesh(o,new T.TorusGeometry(a-.005,.006,8,32),glaze,0,h/2-.01,0).rotation.x=PI/2
    }
    S.batch(o)
    if(id!=='cola'){
      const fill=items[id].fill=group(o)
      if(items[id].foam)fill.add(items[id].foam)
      S.cyl(fill,S.mat(items[id].liquid,.19),0,h/2-.012,0,a*.95,.004)
    }
  }
  for(let i=0;i<6;i++){
    const [x,z,w,h,d]=[[.446,-1.83,.378,.35,.34],[1.194,-1.105,.519,.321,.395],[1.737,-1.097,.322,.261,.264],[2.169,-1.584,.456,.371,.373],[.711,-1.343,.303,.216,.331],[2.137,-1.112,.248,.193,.231]][i]
    const id='gift'+i,o=node(id,x,(x<1.29&&z>-1.716?.0135:.0045)+h/2,z,[w,h,d])
    o.rotation.y=r(-.085,.091)
    const col=[0x57715e,0xc6995c,0x8e453d,0x416164,0xdfcfaa,0x86634d][i]
    const ribbon=[0xf1dcbc,0x964939,0xdba765][i%3]
    S.box(o,S.wrap(col),0,0,0,w,h,d,.009)
    S.box(o,ribbon,0,0,0,.047,h+.006,d+.006)
    S.box(o,ribbon,0,0,0,w+.005,h+.009,.041)
    const bow=items[id].bow=group(o)
    for(let j of [-1,1])S.mesh(bow,new T.TorusGeometry(.046,.009,5,22),ribbon,.038*j,h/2+.035,0).scale.y=.63
    S.decal(o,label(items[id].name),.041,.037,d/2+.004,.153,.057).rotation.z=-.276
    S.batch(bow);S.batch(o)
    items[id].rigid[1]+=.009
  }
  for(let i=0;i<2;i++){
    const o=node(i?'glass':'bauble',.157+i*.233,.098,-1.516+i*.292,[.181,.181,.181,'ball'])
    S.ball(o,S.glass(i?0xb28136:0x954037),0,0,0,.091)
    S.cyl(o,metal,0,.09,0,.021,.023)
    items[i?'glass':'bauble'].thread=S.tube(o,metal,[[0,.099,0],[0,.184,-.043],[0,.22,-.188]],.0028)
    items[i?'glass':'bauble'].thread.visible=false
    const a=node(i?'pillow':'cushion',-3.636,.719,i?-.612:1.071,[.26,.434,.473])
    S.box(a,S.cloth(i?0x99815a:0x88594c),0,0,0,.26,.434,.473,.128)
    S.ball(a,cream,.128,0,0,.019)
    a.rotation.set(0,0,.029)
  }
  const bag=node('bag',-1.85,.179,1.39,[.217,.34,.106])
  S.box(bag,0x9a6d42,0,0,0,.22,.338,.112,.04)
  S.decal(bag,label('CHIPS',256,112,'#ebcf8c'),0,.017,.057,.194,.1)
  for(let i of [-1,1])S.box(bag,0xcf9c4e,0,i*.162,0,.215,.025,.058)
  const remote=node('remote',-1.94,.506,1.012,[.098,.048,.25])
  remote.rotation.y=-.316
  S.box(remote,black,0,0,0,.099,.047,.248,.014)
  for(let i=0;i<14;i++)S.cyl(remote,i===0?0xb45747:0x80766c,.019*(i%2?1:-1),.027,-.084+Math.floor(i/2)*.025,.008,.009)
  S.batch(remote)
  const phone=node('phone',-2.019,.4915,.313,[.218,.019,.124])
  phone.rotation.y=.145
  S.box(phone,black,0,0,0,.218,.019,.124,.008)
  S.decal(phone,gallery(),0,.011,0,.208,.117,true,false)
  items.phone.lens=[.145,1.46,.421]
  region('puzzle',-1.604,.488,-.328,.568,.022,.376)
  const fridge=region('fridge',3.619,1.08,-3.398,.106,2.09,.852,[2.85,-2.073])
  items.fridge.offset=[0,0,.421]
  for(const side of [-1,1]){
    S.box(p,0xb5ac97,3.695,1.074,-2.99+.417*side,.172,2.14,.042)
    S.box(p,0xb5ac97,3.695,1.074+1.039*side,-2.99,.172,.07,.85)
  }
  S.box(fridge,0xd8cbaf,0,0,.415,.142,2.134,.837,.057)
  S.cyl(fridge,metal,-.106,.11,.692,.024,.722)
  S.box(fridge,0x7b7669,-.07,.483,.415,.01,.018,.772)
  const calendar=node('calendar',0,0,0)
  fridge.add(calendar);calendar.position.set(-.081,.197,.257);calendar.rotation.y=-PI/2
  S.decal(calendar,mapCanvas(256,324,(c,w,h)=>{
    c.fillStyle='#ebddc2';c.fillRect(0,0,w,h)
    c.font='29px Georgia';c.fillStyle='#803926';c.fillText('DEC.   2026',26,54)
    c.fillStyle='#503a2f';c.font='18px Georgia'
    for(let i=1;i<32;i++)c.fillText(i,17+(i+1)%7*32,112+Math.floor((i+1)/7)*39)
    c.strokeStyle='#af4630';c.lineWidth=3;c.beginPath();c.arc(216,222,17,0,2*PI);c.stroke()
  }),0,0,0,.218,.283)
  S.ball(fridge,0x825442,-.088,.351,.273,.024)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const h=r(.192,.285)
    S.cyl(p,[0xf5efd1,0x9d7342,0x788a62][j],3.681,.323+.456*j+h/2,-3.268+i*.181,.049,h)
  }
  const drawer=region('drawer',3.81,.727,-.262,.118,.19,.649,[2.855,-.261])
  S.box(drawer,0x496052,0,0,0,.084,.189,.64,.009)
  S.cyl(drawer,metal,-.067,.013,0,.016,.192).rotation.x=PI/2
  S.box(drawer,0xb18762,.235,-.071,0,.441,.024,.579)
  for(const s of [-1,1])S.box(drawer,0x996b4c,.235,0,s*.294,.439,.163,.021)
  for(let j=0;j<5;j++)S.box(drawer,j%2?metal:cream,.185,.016,j*.081-.19,.194,.022,.041).rotation.y=r(-.16,.16)
  const pot=region('pot',4.061,1.015,-.604,.403,.239,.423,[3.215,-.588])
  S.box(p,black,4.07,.929,-.509,.606,.021,.774,.009)
  for(let j=0;j<2;j++)for(let i=0;i<2;i++)S.cyl(p,metal,3.93+.283*i,.948,-.745+j*.403,.113,.017)
  S.cyl(pot,metal,0,.034,0,.174,.186)
  S.cyl(pot,0x5a3121,0,.13,0,.164,.005)
  S.box(pot,black,-.239,.092,0,.251,.048,.068,.017)
  const sink=region('sink',4.096,.955,-1.796,.535,.258,.716,[3.187,-1.719])
  S.box(sink,metal,0,-.026,0,.498,.029,.715,.012)
  S.box(sink,0x4c534c,0,-.013,0,.418,.021,.644)
  S.tube(sink,metal,[[.22,0,.05],[.22,.288,.05],[.067,.325,.05],[.051,.255,.05]],.023)
  for(let i=0;i<3;i++)S.cyl(sink,cream,-.016,i*.035,-.081,.086,.094,.145)
  const tin=node('tin',3.964,1.017,-2.303,[.168,.201,.168,'round'])
  S.cyl(tin,0x486559,0,0,0,.084,.202)
  S.cyl(tin,metal,0,.093,0,.087,.026)
  // A folded napkin, two forks and what's left of the shared roast.
  for(const [x,z,angle] of [[2.46,2.18,.23],[3.414,1.814,-1.15],[2.688,1.533,-.24]]){
    const o=group(p,x,.788,z)
    o.rotation.y=angle
    S.box(o,0xc9ae8e,0,0,0,.159,.01,.26).rotation.y=-.13
    for(const i of [-1,1])S.box(o,0x833f39,.058*i,.006,0,.005,.002,.237)
    S.box(o,metal,.008,.015,.036,.019,.009,.166,.004)
    S.box(o,metal,.008,.015,-.048,.039,.008,.032,.003)
    for(let j=0;j<4;j++)S.box(o,metal,j*.011-.008,.017,-.083,.004,.004,.054)
  }
  const roast=group(p,2.965,.797,1.815)
  roast.scale.z=.715
  S.cyl(roast,cream,0,0,0,.243,.03,.274,48)
  S.ball(roast,0x87502b,.016,.021,-.015,.173,.004,.154)
  for(let i=0;i<5;i++){
    const x=.105-.042*i
    S.ball(roast,0x8f4c28,x,.039+.009*i,-.017,.056,.021,.119).rotation.y=.31
    S.ball(roast,0xd29664,x,.044+.009*i,-.018,.05,.019,.11).rotation.y=.31
  }
  for(let i=0;i<22;i++){
    const a=r(.35,5.2)
    S.ball(roast,[0xb9682c,0x657044,0x904132][i%3],.19*sin(a),.032,.185*cos(a),.019,.014,.024)
  }
  for(let i=0;i<17;i++)S.ball(p,0x9d5f33,r(2.76,3.24),.784,r(2.04,2.279),.005,.004,.006)
  // Tile edging and a dishtowel on the oven rail.
  for(let j=0;j<=21;j++)S.box(p,0x958666,4.349,1.28,-2.554+j*.156,.009,.72,.004)
  for(let j=0;j<5;j++)S.box(p,0x958666,4.348,1.011+j*.15,-.916,.009,.003,3.25)
  for(let j=0;j<10;j++){
    const z=.142+j*.032
    S.box(p,0xd6c7a4,3.696+.009*sin(j*2),.536,z,.048,.38+.017*sin(j),.043,.017)
    S.box(p,0x59695e,3.673+.009*sin(j*2),.392,z,.008,.015,.036)
  }
  S.cyl(p,metal,3.692,.732,.301,.016,.464).rotation.x=PI/2
  const cat=region('cat',-2.974,.181,-1.628,.657,.371,.538,[-1.985,-1.275])
  cat.scale.x=cat.scale.z=.825
  S.ball(cat,0xa28b71,0,-.068,0,.357,.104,.316)
  const art=mapCanvas(512,384,(c,w,h)=>{
    let g=c.createLinearGradient(0,0,0,h)
    g.addColorStop(0,'#515869');g.addColorStop(.65,'#eeb680');g.addColorStop(1,'#887859')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.fillStyle='#ffedc9';c.beginPath();c.arc(325,157,37,0,2*PI);c.fill()
    for(let i=0;i<4;i++){
      c.fillStyle=['#806759','#5c544a','#474243','#343737'][i]
      c.beginPath();c.moveTo(0,h)
      for(let x=0;x<=w;x+=2)c.lineTo(x,182+27*i+sin(.018*x+i)*41+r(-6,6))
      c.lineTo(w,h);c.fill()
    }
    for(let i=0;i<4000;i++){c.fillStyle='#dec39a12';c.fillRect(r(0,w),r(0,h),2,7)}
  })
  const photos=albumPhoto(false)
  for(const id of ['frame','album']){
    const big=id==='frame',w=big?1.258:.289,h=.74*w
    const o=node(id,big?-1.175:-3.389,big?2.168:2.537,big?-3.062:-2.938)
    S.box(o,0x4e3323,0,0,0,w+.107,h+.101,.073,.018)
    S.box(o,0xc89a5e,0,0,.034,w+.038,h+.039,.019)
    S.decal(o,big?art:photos,0,0,.046,w,h)
    if(!big){
      const old=S.decal(o,albumPhoto(true),0,0,.047,w,h)
      items.album.turn=t=>{old.position.x=-.269*T.MathUtils.smoothstep(t,1.22,2.12)}
      items.album.lens=[0,.035,.722]
    }
  }
  const tv=region('tv',-1.524,1.316,3.286,2.158,1.219,.147,[-1.113,2.267])
  tv.rotation.y=PI
  S.box(tv,black,0,0,0,2.164,1.207,.074,.031)
  for(let x of [-.754,.754])S.box(tv,black,x,-.609,0,.041,.051,.308)
  const screen=mapCanvas(512,288,()=>{})
  const show=S.decal(tv,screen,0,0,.039,2.085,1.145,false,false)
  const c=screen.image.getContext('2d')
  let last=-1,channel=true
  S.batch(p)
  const contacts=[
    [-3.71,.672,-1.788,.62,.6],[-2.974,.012,-1.628,.91,.8],
    [2.965,.782,1.815,.94,.655],[4.061,.961,-.604,.59,.55],
    [4.036,.918,.393,.932,.906],[4.096,.918,-1.796,.8,1.14],
    [-3.389,2.381,-2.94,.69,.153],[-1.604,.483,-.328,1.02,.684],
    ...[-.754,.754].map(dx=>[-1.524+dx,.681,3.286,.156,.515]),
    ...[-1,1].flatMap(i=>[-1,1].map(j=>[-1.735+i*.453,.011,.287+j*.798,.28,.246]))
  ]
  const eve=decorate({items,scene,S,region,node,label,contacts,metal,cream,cat,fridge})
  for(const o of Object.values(items)){
    if(o.rigid||o.archived){
      const v=o.node.position,[w,h,d]=o.rigid||o.region
      const y=v.y-h/2
      const surface=o.read?y+.001:o.id==='pillow'||o.id==='cushion'?.505:y<.03?(v.x<1.292&&v.z>-1.716?.011:.002):
        o.isNew?y+.0015:o.id==='ginger'?.947:o.id==='cookie'?.522:o.id==='potato'?.82:y>.9?.918:y>.73?.782:.484
      o.shadow={position:vec(v.x,surface,v.z),visible:true}
      contacts.push([v.x,surface,v.z,w*1.98,d*1.94,o])
    }
  }
  keepsakeProps(scene,S,items,fridge,contacts)
  const contact=S.contacts(scene,contacts)
  for(const o of Object.values(items)){
    o.node.userData.id=o.id
    if(!o.region){
      o.node.updateWorldMatrix(true,true)
      const size=new T.Box3().setFromObject(o.node).getSize(vec())
      o.region=o.rigid?.slice(0,3)||size.toArray()
      o.region=o.region.map(a=>Math.max(.073,a))
    }
  }
  return {items,eve,switchTV(){channel=!channel;show.material.color.setScalar(channel?1:0)},
    update(t,dt){
      contact()
      const damp=1-Math.exp(-dt*6)
      drawer.position.x+=((items.drawer.open?3.394:3.81)-drawer.position.x)*damp
      fridge.rotation.y+=((items.fridge.open?-1.72:0)-fridge.rotation.y)*damp
      eve.animate(t,dt)
      if(!channel||t-last<.1)return
      last=t
      c.drawImage(art.image,0,0,512,288)
      c.fillStyle='#182f50a8';c.fillRect(0,0,512,288)
      for(let i=0;i<4;i++){
        const x=(i*182+t*61)%728-181
        c.fillStyle='#283743';c.fillRect(x,187,178,51)
        for(let j=0;j<7;j++){
          c.fillStyle='#e2b784';c.fillRect(x+j*24+11,195,15,17)
        }
        c.fillStyle='#b59876';c.fillRect(x,215,178,3)
      }
      c.fillStyle='#202631';c.fillRect(0,238,512,50)
      screen.needsUpdate=true
    }}
}
