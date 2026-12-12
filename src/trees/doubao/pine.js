import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {vec,group,random,sin,cos,PI,mapCanvas,place} from './studio.js'
export function pine(scene,S,profile){
  const base=group(scene,1.33,0,-2.025),decor=group(base),r=random(5291)
  const pos=[],colors=[],glints=[],tints=[]
  const radial=(a,h,l)=>vec(sin(a)*l,h,cos(a)*l)
  const radius=h=>.085+.83*Math.pow(Math.max(0,(2.47-h)/2.11),.87)
  S.cyl(decor,0x4c301b,0,1.26,0,.092,2.47,.017)
  S.shadow(base,0,.006,0,3.57,3.29)
  function blade(p,dir,side,w,tint){
    const end=p.clone().add(dir)
    pos.push(p.x-side.x*w,p.y-side.y*w,p.z-side.z*w,p.x+side.x*w,p.y+side.y*w,p.z+side.z*w,end.x,end.y,end.z)
    for(const a of [.47,.68,1.25])colors.push(.027*a*tint,.062*a*tint,.036*a*tint)
  }
  for(let i=0;i<21;i++){
    const h=.39+i*.095,rad=radius(h),count=Math.floor(7+rad*11)
    for(let j=0;j<count;j++){
      const a=(j+r(-.2,.2))*2*PI/count+i*2.2,l=rad*r(.81,1.08)
      const start=vec(0,h+.19,0),end=radial(a,h+r(-.06,.063),l)
      for(let k=0;k<13;k++){
        const t=k/14,ang=a+(k%2?1:-1)*(.84-t*.39)
        const root=start.clone().lerp(end,t)
        const edge=radial(ang,r(.02,.15)-.11*l,(.12+.19*rad)*(1-t*.66))
        const side=radial(ang+PI/2,.05,1)
        const tint=r(.36,.89)*(.38+.78*t)
        blade(root,edge,side,.067,tint*.54)
        const qty=profile.post?38:18
        for(let b=0;b<qty;b++){
          const u=r(),p=root.clone().addScaledVector(edge,u)
          const dir=radial(ang+r(-1.32,1.32),r(-.035,.093),r(.031,.106)*(1.2-.55*u))
          blade(p,dir,side,r(.0017,.005),tint*r(.57,1.66))
        }
      }
    }
  }
  // Order the needles by density, keeping the structural blades first.
  // A single draw range can then fill in the tree as the camera moves closer.
  const g=new T.BufferGeometry(),stride=profile.post?39:19
  const count=pos.length/(stride*9)
  for(const [name,values] of [['position',pos],['color',colors]]){
    const data=new Float32Array(values.length)
    for(let i=0;i<values.length;i+=9){
      const start=((i/9%stride)*count+Math.floor(i/(9*stride)))*9
      for(let j=0;j<9;j++)data[start+j]=values[i+j]
    }
    g.setAttribute(name,new T.BufferAttribute(data,3))
  }
  S.mesh(base,g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),0,0,0)
  const glass=group(base)
  const gold=S.mat(0xd2a258,.25,.79)
  function star(parent,x,y,z,size,m){
    const shape=new T.Shape()
    for(let i=0;i<=10;i++){
      const a=i*PI/5,s=i%2?.45:1
      shape[i?'lineTo':'moveTo'](s*sin(a)*size,s*cos(a)*size)
    }
    return S.mesh(parent,new T.ExtrudeGeometry(shape,{depth:size*.22,bevelThickness:size*.092,bevelSize:size*.059,bevelSegments:2}),m,x,y,z)
  }
  S.cyl(decor,gold,0,2.468,0,.017,.296)
  star(base,0,2.66,.064,.16,S.basic(0xffbc53,2.06))
  S.glow(base,0,2.659,.092,.94,0xffc15a,.48)
  for(let i=0;i<46;i++){
    const h=r(.49,2.39),a=i*2.4
    const p=radial(a,h,radius(h)+r(.015,.052))
    const band=1.21+sin(a*2+.31)*.123
    if(Math.abs(h-band)<.253 || (h<1.19&&p.z>0&&p.x<.04&&p.x>-.635))continue
    S.tube(decor,0x76552d,[[p.x,h+.036,p.z],[p.x*.88,h+.176,p.z*.88]],.002,2)
    if(i%4===0)star(decor,...p.toArray(),.074,0xca8d53).rotation.y=a
    else {
      const size=r(.044,.083)
      S.ball(glass,S.glass([0xc28e4b,0x773c33,0xd8cba8,0x748988][i%4]),...p.toArray(),size)
      S.cyl(decor,gold,p.x,h+size,p.z,.017,.025)
    }
  }
  S.batch(decor)
  // Tinted silvering under a clear glass surface, one draw for all ornaments.
  const balls=glass.children
  const instances=S.keep(new T.InstancedMesh(balls[0].geometry,S.glass(0xffffff),balls.length))
  balls.forEach((ball,i)=>{
    ball.updateMatrix();instances.setMatrixAt(i,ball.matrix)
    instances.setColorAt(i,ball.material.color)
  })
  glass.clear();glass.add(instances)
  const bulbs=[]
  for(let i=0;i<151;i++){
    const h=.4+i/72+r(-.08,.08),a=i*.313
    const p=radial(a,h,radius(h)+r(-.009,.088))
    if(Math.abs(h-1.21-sin(a*2+.31)*.123)<.144)p.multiplyScalar(.94)
    glints.push(...p.toArray())
    const color=new T.Color(i%6?[0xffc473,0xffdc94][i%2]:[0xe88556,0x83c5ba,0xeaa25a][i%18/6])
    tints.push(...color.toArray())
    bulbs.push(p)
  }
  const dots=S.keep(new T.InstancedMesh(new T.SphereGeometry(.017,8,6),S.basic(0xffffff,5),bulbs.length))
  bulbs.forEach((p,i)=>{dots.setMatrixAt(i,new T.Matrix4().makeTranslation(p));dots.setColorAt(i,new T.Color().fromArray(tints,3*i))})
  base.add(dots)
  const spark=new T.BufferGeometry()
  spark.setAttribute('position',new T.Float32BufferAttribute(glints,3));spark.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  const halo=new T.Points(spark,new T.PointsMaterial({map:S.glowMap,transparent:true,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending,size:.31}))
  base.add(halo)
  const scarf=group(base)
  const yarn=mapCanvas(512,128,(c,w,h)=>{
    c.fillStyle='#b72829';c.fillRect(0,0,w,h)
    for(let i=0;i<8500;i++){
      c.fillStyle=r()>.5?'#ffb37c35':'#6c06263b'
      c.fillRect(r(0,w),r(0,h),2,5)
    }
    c.fillStyle='#ffb693';for(let y of [6,120])c.fillRect(0,y,w,2)
  })
  yarn.wrapS=T.RepeatWrapping
  const wool=new T.MeshStandardMaterial({map:yarn,normalMap:S.weave,emissive:0x1b0101,side:T.DoubleSide,roughness:.99})
  function ribbon(fn,n,w){
    const g=new T.PlaneGeometry(1,1,n,6),p=g.attributes.position,u=g.attributes.uv
    for(let i=0;i<p.count;i++){
      const t=u.getX(i),v=u.getY(i)-.5
      const q=fn(t,v*w)
      p.setXYZ(i,q.x,q.y,q.z)
      u.setX(i,t*n*.034)
    }
    g.computeVertexNormals()
    S.mesh(scarf,g,wool,0,0,0)
  }
  ribbon((u,v)=>{
    const a=-.33+(u-1)*PI*2.14,h=1.36-u*.195+sin(a*2+.31)*.123+v
    return radial(a,h,radius(h)+.097+.02*sin(a*7+v*13))
  },152,.15)
  for(const s of [-1,1]){
    const tail=(u,v)=>{
      const h=1.116-u*(s<0?.66:.453)+v*.13
      return radial(-.33+s*u*.202+v+.035*sin(u*7),h,radius(h)+.189+.033*sin(u*6+v*14))
    }
    ribbon(tail,26,.173)
    for(let i=-4;i<=4;i++){
      const p=tail(1,.019*i)
      S.cyl(scarf,wool,p.x,p.y-.032,p.z,.005,r(.044,.085))
    }
  }
  S.ball(scarf,wool,-.221,1.102,.756,.138,.123,.105)
  const pieces=scarf.children.map(mesh=>{
    mesh.updateMatrix()
    return mesh.geometry.clone().applyMatrix4(mesh.matrix)
  })
  scarf.clear()
  S.mesh(scarf,mergeGeometries(pieces),wool,0,0,0)
  pieces.forEach(piece=>piece.dispose())
  const lamp=place(base,new T.PointLight(0xffbf64,1,2.4),-.135,1.609,.61)
  const light=new T.Color()
  return {base,scarf,update(t,flash,detail=1){
    g.setDrawRange(0,3*Math.round(stride*count*detail))
    for(let i=0;i<bulbs.length;i++){
      const intensity=.67+.33*sin(i*13.91+t*(1.15+i%7*.28))
      light.fromArray(tints,3*i).multiplyScalar(intensity*intensity)
      dots.setColorAt(i,light)
      spark.attributes.color.setXYZ(i,light.r,light.g,light.b)
    }
    dots.instanceColor.needsUpdate=true
    spark.attributes.color.needsUpdate=true
    halo.material.opacity=.66+.09*sin(2*t)+flash
    halo.material.size=.298+.33*flash
    lamp.intensity=.48+.073*sin(t*1.7)+flash*4.3
    dots.material.color.setScalar(4+flash*6)
  }}
}
