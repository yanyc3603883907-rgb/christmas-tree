import * as T from 'three';

// One thin ribbon per catalogue star. Sample earlier hour angles in EQJ,
// then project both edges in pixels so even short arcs stay subpixel smooth.
export function trails(scene,u,stars) {
  const geo=new T.InstancedBufferGeometry();
  const pos=[],idx=[];
  for(let i=0;i<=128;i++){
    pos.push(i,-1,0,i,1,0);
    const j=i*2;
    if(i) idx.push(j-2,j-1,j,j,j-1,j+1);
  }
  geo.setIndex(idx);
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  for(const [name,key] of [['star','position'],['light','flux'],['tint','tint']])
    geo.setAttribute(name,new T.InstancedBufferAttribute(stars.attributes[key].array,3));
  geo.instanceCount=stars.attributes.position.count-7;
  u.arcStep={value:0};
  u.viewport={value:new T.Vector2()};
  const mesh=new T.Mesh(geo,new T.ShaderMaterial({
    uniforms:u, transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,
    blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec3 star,light,tint;
      uniform float arcStep,pixel;
      uniform mat3 sky;
      uniform vec2 viewport;
      varying vec3 power;
      varying float edge;
      void main(){
        float a=position.x*arcStep;
        vec3 v=vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*star.xy,star.z);
        vec3 p=sky*v;
        mat3 eye=mat3(viewMatrix);
        vec3 d=eye*p, t=eye*sky*vec3(-v.y,v.x,0.);
        vec2 along=t.xy*d.z-d.xy*t.z;
        vec2 normal=vec2(-along.y,along.x)/max(length(along),.000001);
        float air=1./max(.038,p.y+.025);
        float m=light.x+.175*(air-1.);
        float b=clamp((6.3-m)/6.,0.,1.);
        power=tint*vec3(1.,exp(-.018*air),exp(-.043*air))*(.042+.66*b*b)*smoothstep(.02,.16,p.y);
        edge=position.y;
        gl_Position=projectionMatrix*vec4(d,1.);
        gl_Position.xy+=normal*edge*(1.7+2.2*b)*pixel/viewport*gl_Position.w;
      }`,
    fragmentShader:`
      varying vec3 power;
      varying float edge;
      void main(){gl_FragColor=vec4(power*exp(-4.*edge*edge),1.);}`
  }));
  mesh.material.forceSinglePass=true;
  mesh.frustumCulled=false;
  mesh.renderOrder=1;
  mesh.visible=false;
  scene.add(mesh);
  return (seconds,canvas)=>{
    mesh.visible=seconds>0;
    const a=Math.min(1,seconds*240/86164.09)*Math.PI*2;
    const n=Math.max(1,Math.ceil(a*20));
    geo.setDrawRange(0,n*6);
    u.arcStep.value=a/n;
    u.viewport.value.set(canvas.width,canvas.height);
  };
}
