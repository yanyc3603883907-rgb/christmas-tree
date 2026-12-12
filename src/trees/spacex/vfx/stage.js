import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { nozzles, noise, noiseTexture, output, random, tau, uniforms } from './common.js';

function mesh(root,g,m,x=0,y=0,z=0) {
  const obj = new T.Mesh(g,m);
  root.add(obj);
  obj.position.set(x,y,z);
  return obj;
}
// Merge static steelwork once, retaining independent stage transforms and materials.
function batch(root) {
  const groups=new Map();
  for(const obj of root.children){
    if (!obj.isMesh) continue;
    if (!groups.has(obj.material)) groups.set(obj.material,[]);
    groups.get(obj.material).push(obj);
  }
  for(const [material,objects] of groups){
    if(objects.length<2) continue;
    const geometries=objects.map(obj=>{
      obj.updateMatrix();
      const g=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry;
      obj.removeFromParent();
      obj.geometry.dispose();
      return g.applyMatrix4(obj.matrix);
    });
    mesh(root,mergeGeometries(geometries),material);
  }
}
function beam(root,m,a,b,width) {
  const dir=new T.Vector3(...b).sub(new T.Vector3(...a));
  const mid=new T.Vector3(...a).addScaledVector(dir,.5);
  const part=mesh(root,new T.BoxGeometry(width,dir.length(),width),m,...mid);
  part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
}
export const flaps=[
  [[4,0],[8.35,0],[8.35,8.6],[4,15.2]],
  [[3.9,40.1],[7.45,41.3],[7.45,43.5],[2.15,48.65]]
];
function vehicle(parent,ship,field) {
  const root=new T.Group();
  parent.add(root);
  const steel=new T.MeshStandardMaterial({color:0x91969a,metalness:.54,roughness:.36});
  const graphite=new T.MeshStandardMaterial({color:0x26272a,roughness:.64,metalness:.22});
  const body=steel.clone();
  body.onBeforeCompile=shader=>{
    shader.uniforms.field={value:field};
    shader.vertexShader='varying vec3 here;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n here=position;');
    shader.fragmentShader=noise+'\nvarying vec3 here;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float y=here.y;
      float band=fract(y/1.83);
      float angle=atan(here.z,here.x);
      vec3 stain=rnd(vec2(angle*64.,y*6.));
      float seam=1.-smoothstep(.0,max(.026,fwidth(y)*.65),min(band,1.-band));
      float frost=smoothstep(9.,11.,y+stain.r)*(1.-smoothstep(55.,56.,y+stain.r));
      float polish=pow(abs(sin(angle*3.+.026*stain.g+.047*seam)),13.);
      float ringTone=rnd(vec2(2.,floor(y/1.83))).g;
      float tile=${ship?'smoothstep(.03,.06,here.z+sin(y*20.)*.04+1.25)':'0.'};
      float value=.42+stain.b*.086+ringTone*.16+.64*polish+.52*frost-.136*seam;
      diffuseColor.rgb*=mix(value,.064+stain.r*.023,tile);
    `).replace('#include <emissivemap_fragment>',`
      totalEmissiveRadiance+=vec3(.021,.031,.049)*value*value*(1.-.66*tile);
    `);
  };
  body.customProgramCacheKey=()=>ship?'nose':'booster';
  const profile=ship?[[4.5,0],[4.5,34],[4.42,37],[4.15,40],[3.72,43],[3,46],[2.02,49],[.72,51.52],[.26,51.94],[0,52]]:
    [[4.57,1.6],[4.57,5],[4.5,6],[4.5,68],[4.3,68.4],[3.2,69.1],[0,69.5]];
  mesh(root,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),80),body);
  if(ship){
    for(const side of [-1,1]) for(const contour of flaps){
      const s=new T.Shape(contour.map(([x,y])=>new T.Vector2(x*side,y)));
      mesh(root,new T.ExtrudeGeometry(s,{depth:.48,bevelSize:.09,bevelThickness:.06,bevelSegments:2}),graphite,0,0,-.33);
    }
  }else{
    for(const y of [68,71.8]) mesh(root,new T.CylinderGeometry(4.55,4.55,.4,64,1,true),steel,0,y);
    for(let i=0;i<32;i++){
      const pos=j=>[4.42*Math.cos(j*tau/32),j%2?72:68,4.42*Math.sin(j*tau/32)];
      beam(root,steel,pos(i),pos(i+1),.23);
    }
    for(const side of [-1,1]){
      mesh(root,new T.BoxGeometry(.56,51,.55),steel,side*4.38,30,.9);
      for(let j=0;j<8;j++) mesh(root,new T.BoxGeometry(4,.1,2.65),graphite,side*6.45,64+j*.24);
    }
  }
  for (const e of nozzles(ship)){
    const h=ship?2.3:1.77;
    mesh(root,new T.CylinderGeometry(e.radius*.42,e.radius,h,14,1,true),graphite,e.x,h/2,e.z);
    mesh(root,new T.CylinderGeometry(e.radius+.03,e.radius+.03,.13,14,1,true),steel,e.x,.11,e.z);
  }
  batch(root);
  return root;
}

function pad(parent) {
  const steel=new T.MeshStandardMaterial({color:0x484747,roughness:.64,metalness:.43});
  const dark=new T.MeshStandardMaterial({color:0x252831,metalness:.53,roughness:.44});
  const lamp=new T.MeshBasicMaterial({color:new T.Color(5.4,3.9,2.1)});
  for(const x of [-8,8]) {
    mesh(parent,new T.BoxGeometry(2.9,15,14),steel,x,7.5);
    for(const z of [-6,6]) beam(parent,steel,[x*1.61,0,z],[x,14,z],1.35);
    for(let j=0;j<4;j++) mesh(parent,new T.BoxGeometry(3.67,.2,15),dark,x,11.1+j*.77);
    for(let j=-3;j<=3;j++) {
      mesh(parent,new T.BoxGeometry(.18,1.44,.18),steel,x+j*.44,15.72,7.09);
    }
    for(const h of [15.48,16.35]) mesh(parent,new T.BoxGeometry(3.5,.057,.06),steel,x,h,7.1);
    for(let j=0;j<12;j++){
      const h=1+j*.75;
      mesh(parent,new T.BoxGeometry(1.48,.085,.16),dark,x,h,7.14);
      if(j%3===0) mesh(parent,new T.BoxGeometry(.56,.1,.33),lamp,x-.5,h-.25,7.12);
    }
    for(let j=0;j<6;j++) {
      const offset=j*.31-.65;
      mesh(parent,new T.CylinderGeometry(.085,.085,13,8),steel,x+offset,6.5,7.42);
      mesh(parent,new T.BoxGeometry(.8,.18,1.46),dark,x*.83,14.7,j*2-6);
    }
    mesh(parent,new T.BoxGeometry(2.97,.06,14.3),lamp,x,12.2);
  }
  for(let j=0;j<14;j++){
    const y=j*10;
    mesh(parent,new T.BoxGeometry(11,.62,10),steel,-17,y,-8);
    for(const x of [-22,-12]) {
      mesh(parent,new T.BoxGeometry(1,10,1),steel,x,y+5,-3.5);
      beam(parent,dark,[x,y,-4],[-34-x,y+10,-4],.64);
    }
    for(const x of [-19,-16.8,-14.65]) mesh(parent,new T.CylinderGeometry(.43,.43,10,8),dark,x,y+5,-7);
    mesh(parent,new T.BoxGeometry(.61,.12,.16),lamp,-12.9,y+1,-3.46);
    for(const z of [-12,-4]){
      mesh(parent,new T.BoxGeometry(10.4,.08,.09),steel,-17,y+1.44,z);
      for(let k=0;k<7;k++) mesh(parent,new T.BoxGeometry(.09,1.53,.08),steel,-22+k*1.67,y+.754,z);
    }
    for(const x of [-20.44,-19.94,-18.14,-14.08]){
      mesh(parent,new T.CylinderGeometry(.105,.105,10,8),steel,x,y+5,-3.39);
    }
  }
  for(let i=0;i<5;i++){
    const x=28+10*i,z=-25-6*random(i);
    mesh(parent,new T.CylinderGeometry(4,4,18,32),steel,x,9,z);
    mesh(parent,new T.SphereGeometry(4,24,12),steel,x,18,z).scale.y=.34;
    mesh(parent,new T.BoxGeometry(.5,.23,.7),lamp,x,19.6,z);
  }
}

export function stage(ctx,scene,owner){
  const field=noiseTexture(owner);
  const stack=new T.Group(), site=new T.Group();
  scene.add(stack,site);
  const booster=vehicle(stack,false,field), ship=vehicle(stack,true,field);
  pad(site);
  batch(site);
  const surface=new T.MeshStandardMaterial({color:0x393639,roughness:.48,metalness:.33});
  const u=uniforms({field,space:0,aspect:2,glow:0,daylight:0});
  surface.onBeforeCompile=shader=>{
    shader.uniforms.field={value:field};
    shader.uniforms.daylight=u.daylight;
    shader.vertexShader='varying vec2 floorPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n floorPos=position.xy;');
    shader.fragmentShader=noise+'\nuniform float daylight; varying vec2 floorPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 q=floorPos*vec2(.81,.13);
      float wet=fbm(q*.22)+.58*fbm(q*2.6);
      diffuseColor.rgb*=.21+wet;
    `).replace('#include <roughnessmap_fragment>',`
      float roughnessFactor=.32+.28*wet;
    `).replace('#include <opaque_fragment>',`
      outgoingLight*=.35+.36*wet;
      vec3 mist=mix(vec3(.46,.30,.235),vec3(.74,.86,1.04),smoothstep(.44,1.,daylight));
      vec3 fog=mix(vec3(.013,.014,.024),mist,smoothstep(0.,.44,daylight));
      outgoingLight=mix(outgoingLight,fog,smoothstep(120.,960.,length(floorPos)));
      #include <opaque_fragment>
    `);
  };
  mesh(site,new T.PlaneGeometry(2000,2000),surface).rotation.x=-Math.PI/2;
  const key=new T.DirectionalLight(0xffe9d8,2.1);
  key.position.set(-12,10,-9);
  const fill=new T.HemisphereLight(0xa7c3e8,0xa6846b,.46);
  const work=new T.PointLight(0xffcc91,840,120);
  work.position.set(-9,27,15);
  site.add(work);
  scene.add(key,fill);
  const sky=mesh(scene,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthTest:false,depthWrite:false,uniforms:u,
    vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}`,
    fragmentShader:`
      ${noise}
      varying vec2 v;
      uniform float space,aspect,glow,daylight;
      void main(){
        vec2 p=vec2((v.x-.5)*aspect,v.y);
        float d=p.y-.215+.071*p.x+.064*p.x*p.x;
        float mist=fbm(vec2(2.,6.)*p);
        vec3 air=vec3(.031,.044,.071)*exp(-p.y*3.)*(.48+mist);
        air+=vec3(.044,.021,.011)*pow(1.-v.y,7.)+vec3(.002,.003,.008);
        vec3 sunrise=mix(vec3(.54,.32,.23),vec3(.132,.18,.246),smoothstep(.38,.96,v.y));
        vec3 clearSky=mix(vec3(.82,.97,1.15),vec3(.14,.33,.64),smoothstep(.28,1.,v.y));
        air+=mix(sunrise,clearSky,smoothstep(.44,1.,daylight))*
             smoothstep(0.,.44,daylight)*(.94+.12*mist);
        air+=glow*vec3(.09,.025,.006)*exp(-length(p-vec2(0.,.32))*4.);
        vec3 earth=vec3(.0007,.001,.002)+vec3(.033,.19,.5)*exp(-abs(d)*29.);
        earth+=vec3(.3,.51,.69)*exp(-abs(d)*144.);
        if(d<0.){
          vec2 q=vec2(p.x*8.,log(.013-d)*2.8);
          float clouds=fbm(q+3.*rnd(q*.75).rg)*.68+fbm(5.*q)*.32;
          earth+=vec3(.009,.033,.068)+vec3(.22,.25,.29)*smoothstep(.43,.8,clouds);
          earth*=mix(.33+.56*smoothstep(-.7,1.,p.x),1.,smoothstep(-.065,0.,d));
        }
        gl_FragColor=vec4(mix(air,earth,space),1.);
        ${output}
      }`
  }));
  sky.frustumCulled=false;
  sky.renderOrder=-99;
  sky.layers.set(1);
  return {stack,site,booster,ship,key,fill,sky:u,surface};
}
