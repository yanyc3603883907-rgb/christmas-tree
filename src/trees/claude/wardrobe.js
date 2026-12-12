import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { random } from './ink.js';
import { mesh } from './tin.js';

const mat=(color,roughness,map)=>new T.MeshStandardMaterial({color,roughness,map,bumpMap:map,bumpScale:.024});
const block=(p,m,w,h,d,x,y,z,r=.08)=>mesh(p,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z);
const ball=(p,m,r,...xyz)=>mesh(p,new T.SphereGeometry(r,22,14),m,...xyz);
function cord(parent,points,r,m){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
  mesh(parent,new T.TubeGeometry(path,Math.max(16,points.length*2),r,8),m);
}

// All accessories follow the torso. Its local top and face are y=4 and z=3.5.
function cap(parent,wool,fur){
  const crown=new T.CylinderGeometry(.38,3.62,5,40,16);
  const p=crown.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=(p.getY(i)+2.5)/5,a=p.getX(i),b=p.getZ(i);
    const wrinkle=1+.042*Math.sin(Math.atan2(b,a)*11+u*2)*(1-u);
    p.setXYZ(i,a*wrinkle-4.25*u*u,5+5*u-2.83*u**4,.78*b*wrinkle);
  }
  crown.computeVertexNormals();
  mesh(parent,crown,wool,-.55);
  const brim=mesh(parent,new T.TorusGeometry(3.42,.7,14,56),fur,-.55,4.7);
  brim.rotation.x=Math.PI/2;brim.scale.y=.79;
  ball(parent,fur,1.14,-5.34,6.83,0);
}
function antlers(parent,map){
  const horn=mat(0x864427,.72,map);
  for(const s of [-1,1]){
    const p=(x,y)=>[s*x,y,0];
    cord(parent,[p(2.96,4),p(3.25,5.36),p(4.81,6.39),p(5.29,8.08)],.415,horn);
    cord(parent,[p(3.87,5.89),p(3.77,6.9),p(3.43,7.55)],.34,horn);
    cord(parent,[p(4.81,6.39),p(5.82,6.65),p(6.4,7.26)],.32,horn);
    for(const [x,y,r] of [[5.29,8.08,.415],[3.43,7.55,.34],[6.4,7.26,.32]])
      ball(parent,horn,r,...p(x,y));
  }
  ball(parent,new T.MeshPhysicalMaterial({color:0xbc120b,roughness:.23,clearcoat:.7}),1.04,0,.34,4.39);
}
function scarf(parent,red){
  const carrot=mesh(parent,new T.ConeGeometry(.68,2.54,16),mat(0xef7317,.64),0,.33,4.77);
  carrot.rotation.x=Math.PI/2;
  for(const s of [-1,1]){
    block(parent,red,12.88,1.19,.48,0,-3.15,s*3.74,.22);
    block(parent,red,.44,1.19,7,s*6.22,-3.15,0,.15);
  }
  block(parent,red,1.19,2.18,.41,1.48,-3.64,4.16,.18).rotation.z=.18;
  block(parent,red,1.13,1.32,.46,1.66,-3.05,4.47,.22);
}
function icing(parent,map){
  const sugar=mat(0xfff2d9,.78,map);
  for(const y of [3.17,-3.03]){
    const pts=Array.from({length:37},(_,i)=>[(i-18)*.29,y+.27*Math.cos(i*1.04),3.59]);
    cord(parent,pts,.156,sugar);
  }
  for(const s of [-1,1])for(let i=0;i<4;i++)ball(parent,sugar,.19,s*5.14,-1.74+i*1.12,3.57);
  for(const [y,color] of [[.57,0x933122],[-.91,0x32604a]])
    ball(parent,mat(color,.34),.46,0,y,3.71).scale.z=.64;
}
function winter(parent,map){
  const snow=mat(0xf8faff,.85,map),spruce=mat(0x164d45,.73,map);
  block(parent,snow,11.73,.79,6.75,0,-3.51,0,.24);
  for(const [x,h] of [[-3.68,2.77],[.19,5.46],[3.51,2.38]]){
    for(let n=0;n<3;n++){
      const base=-3.13+n*h*.251,r=(1.72-.31*n)*Math.sqrt(h/5.46);
      mesh(parent,new T.ConeGeometry(r,h*.51,8),spruce,x,base+h*.255,-.43);
      mesh(parent,new T.ConeGeometry(r*.76,h*.37,8),snow,x,base+h*.36,-.43);
    }
  }
  const rand=random(71),flake=new T.IcosahedronGeometry(.1,0);
  const snowflakes=new T.InstancedMesh(flake,snow,92),m=new T.Matrix4();
  snowflakes.frustumCulled=false;parent.add(snowflakes);
  const particles=Array.from({length:snowflakes.count},()=>({
    x:rand()*10.94-5.47,z:rand()*4.9-3,offset:rand()*6.8,speed:1.35+rand()*1.86,size:.55+rand()*.88
  }));
  const update=t=>{
    particles.forEach(({x,z,offset,speed,size},j)=>{
      const y=3.69-((offset+t*speed)%6.8);
      m.makeScale(size,size,size).setPosition(x+.28*Math.sin(t+offset),y,z);
      snowflakes.setMatrixAt(j,m);
    });
    snowflakes.instanceMatrix.needsUpdate=true;
  };
  return {snow:update,dispose:()=>snowflakes.dispose()};
}

export function wardrobe(parent,map){
  const groups=Array.from({length:6},()=>new T.Group());
  parent.add(...groups);
  const wool=color=>new T.MeshPhysicalMaterial({color,roughness:.93,sheen:.72,sheenColor:0xffdbc1,
    map,bumpMap:map,bumpScale:.068});
  const fur=wool(0xfff1dd),red=wool(0xa01914);
  cap(groups[1],red,fur);antlers(groups[2],map);scarf(groups[3],red);icing(groups[4],map);
  return {wear:id=>groups.forEach((g,i)=>g.visible=i===id),...winter(groups[5],map)};
}

export function glass(){
  const m=new T.MeshPhysicalMaterial({color:0x97c9d6,transparent:true,opacity:.27,roughness:.14,
    clearcoat:1,ior:1.49,depthWrite:false,side:T.DoubleSide});
  m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 glassPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nglassPoint=position;');
    shader.fragmentShader='varying vec3 glassPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 viewDir=normalize(vViewPosition);
      vec3 ray=refract(-viewDir,normal,.671);
      float f=pow(max(0.,1.-abs(dot(normal,viewDir))),2.);
      float band=pow(max(0.,dot(ray,normalize(vec3(.33,-.26,-1.)))),48.);
      vec2 p=glassPoint.xy/vec2(6.,4.);
      float edge=smoothstep(.85,1.,max(abs(p.x),abs(p.y)));
      float face=smoothstep(3.24,3.5,glassPoint.z);
      float stripe=abs(p.x-.25*p.y+.08*p.y*p.y+.62+ray.x);
      float glint=(1.-smoothstep(.018,.145,stripe))*(.47+.29*p.y);
      float light=face*(.38*edge+glint);
      outgoingLight+=vec3(.43,.62,.74)*f+vec3(.35,.42,.45)*band+vec3(.84,.96,1.)*light;
      diffuseColor.a+=.59*f+.46*light;
      #include <opaque_fragment>`);
  };
  return m;
}
