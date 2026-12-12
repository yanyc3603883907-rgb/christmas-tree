import * as T from 'three';
import { effect, instances, noise, noiseTexture, output, step, uniforms } from './common.js';
import { create as debris } from './debris.js';

const base=`
  ${noise}
  uniform float clock, heat, metal, stress;
  vec3 plasma(float h, float distanceFromEdge) {
    vec3 color=mix(vec3(3.6,1.25,.54),vec3(1.6,.09,.39),smoothstep(.02,.32,distanceFromEdge));
    vec3 tint=mix(vec3(1.98,.18,.73),vec3(.54,.105,.84),smoothstep(.23,.95,distanceFromEdge));
    tint=mix(tint,color, .18);
    return mix(tint,vec3(2.76,1.64,2.25),stress*.85)*h;
  }
`;

// The hot wall follows the curvature, offset from the TPS on the windward side.
const shellVS=`
  attribute float layer;
  varying vec3 axisView;
  varying vec3 local, N, V;
  varying float offset;
  uniform float clock,heat;
  void main(){
    local=position;
    offset=layer;
    float wave=.045*sin(local.y*1.17+clock*18.)+.055*sin(local.x*2.+local.y*.63+clock*11.);
    vec3 outward=local.y>51.99?vec3(0.,1.,0.):normal;
    vec3 p=position+outward*(.09+layer*(.5+.59*heat+wave));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    V=-mv.xyz;
    N=normalMatrix*outward;
    axisView=normalMatrix[1];
    gl_Position=projectionMatrix*mv;
  }`;
const shellFS=`
  varying vec3 axisView;
  ${base}
  varying vec3 local, N, V;
  varying float offset;
  void main(){
    float a=atan(local.x,local.z);
    float mu=abs(dot(normalize(N),normalize(V)));
    // A camera looking along the hull sees grazing angles even on the
    // centreline. Evaluate the rim in the transverse plane on the barrel.
    vec3 axis=normalize(axisView);
    float axial=dot(normalize(V),axis);
    mu/=mix(sqrt(max(.012,1.-axial*axial)),1.,smoothstep(34.,45.,local.y));
    float flow=fbm(vec2(a*12.,local.y*.42+clock*13.));
    float incidence=smoothstep(.2,3.9,local.z+.74*max(local.y-45.,0.));
    // A tangent ray traverses a varying thickness of gas. Let density
    // fall to zero at the outer boundary instead of outlining the mesh.
    float path=mu+.08*(flow-.5);
    float edge=smoothstep(.0,.35,path)*(1.-smoothstep(.31,.81,path));
    vec3 gas=plasma(heat,.51-.38*path)*(.55+flow*.46);
    if(offset>.1){
      gas*=mix(.39,.78,smoothstep(.85,1.44,offset));
      gas*=.58+.68*fbm(vec2(a*6.,local.y*.22+clock*6.));
    }
    if(offset<.1){
      edge=1.-smoothstep(.09,.45,mu);
      gas=mix(vec3(1.78,.45,.72),vec3(3.26,2.23,2.41),stress)*metal;
    }
    float glow=incidence*edge*(.26+1.23*flow)*smoothstep(0.,2.,local.y);
    gl_FragColor=vec4(glow*gas,1.);
    ${output}
  }`;

// Stream sheets emitted from the belly, nose, flap bevels and base. Every row
// of geometry is aligned to the slipstream, not the camera or a screen mask.
const sheetVS=`
  attribute vec4 from, to;
  attribute vec3 velocity;
  varying vec2 st;
  varying vec3 info;
  varying vec3 point, eyeRay;
  uniform float clock;
  void main(){
    st=uv;
    float f=uv.y;
    vec3 p=mix(from.xyz,to.xyz,uv.x);
    float k=to.w;
    float len=length(velocity)*f;
    p+=velocity*f;
    p.x+=sin(k+f*7.)*f*3.9;
    p.z+=f*(1.8*sin(k+uv.x*4.+f*14.-clock*3.)+.85*sin(f*31.-clock*6.));
    point=p;
    eyeRay=(modelViewMatrix*vec4(p,1.)).xyz*mat3(modelViewMatrix);
    info=vec3(from.w,k,len);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`;
const sheetFS=`
  ${base}
  varying vec2 st;
  varying vec3 info;
  varying vec3 point, eyeRay;
  void main(){
    float flap=step(1.1,info.x);
    float len=info.z;
    vec2 q=vec2(st.x*(22.-flap*15.)+info.y,len*.116-clock*7.6);
    float warp=fbm(q*.51)-.5;
    float f=fbm(q+vec2(1.8*warp,0.));
    float filament=rnd(vec2(q.x*2.7+warp,q.y*.8)).g;
    float edge=smoothstep(0.,.12,st.x)*(1.-smoothstep(.85,1.,st.x));
    float d=st.y;
    float fall=(1.-smoothstep(.02,.9,d+(f-.5)*.27));
    float streak=(.045+f*f*1.16+filament*.16)*(.72+.55*rnd(q*vec2(4.,2.1)).b);
    float skin=exp(-len*1.45)*flap;
    float veil=exp(-d*2.6)*max(.01,.32+warp*(.34+.43*stress));
    vec3 color=plasma(heat,min(1.,.26+d*1.6))*veil*streak;
    color+=vec3(2.9,.88,.3)*metal*skin;
    // Fade near-side streamlines over the tile silhouette. Evaluate the
    // distance of the view ray to the local axis, independent of depth inputs.
    vec3 ray=normalize(eyeRay);
    vec3 foot=point-ray*dot(point.xz,ray.xz)/max(.001,dot(ray.xz,ray.xz));
    float taper=max(foot.y-35.,0.);
    float radius=max(.1,4.5-.014*taper*taper);
    float body=smoothstep(-1.,.5,foot.y)*(1.-smoothstep(51.,52.,foot.y));
    float clear=mix(1.,smoothstep(radius-.32,radius+.32,length(foot.xz)),body);
    gl_FragColor=vec4(color*info.x*edge*fall*clear,1.);
    ${output}
  }`;

export function create(ctx,opts={}){
  const p={duration:15, intensity:1, ...opts};
  const api=effect('reentry',p,(t,camera,dt)=>{
    const h=(p.heat??(step(0,4,t)*(1-step(.59*p.duration,p.duration,t))))*p.intensity;
    const m=(p.metal??(p.heat??step(.76,5,t)*(1-step(.76*p.duration,p.duration+2,t))))*p.intensity;
    u.heat.value=h;
    u.metal.value=m;
    u.clock.value=t;
    u.stress.value=p.stress??0;
    sparks.set('intensity',m*h*(.16+.83*u.stress.value)).set('stress',u.stress.value).update(dt,t,camera);
    // Move sheet roots with their hinge instead of leaving detached streaks.
    if(p.parts){
      for(const {i,flap,a,b} of roots){
        const pos=flap.position
        point.fromArray(a).sub(pos).applyQuaternion(flap.quaternion).add(pos)
        attrs.from.setXYZ(i,point.x,point.y,point.z)
        point.fromArray(b).sub(pos).applyQuaternion(flap.quaternion).add(pos)
        attrs.to.setXYZ(i,point.x,point.y,point.z)
      }
      attrs.from.needsUpdate=attrs.to.needsUpdate=true
    }
    for(const light of lights) light.intensity=(m*3+h*4)*(1+.08*Math.sin(46*t));
  });
  const u=uniforms({clock:0,heat:0,metal:0,stress:0,field:noiseTexture(api)});
  const profile=[[4.5,0],[4.5,2],[4.5,16],[4.5,34],[4.42,37],[4.15,40],[3.72,43],[3,46],[2.02,49],[.72,51.52],[.26,51.94],[0,52]];
  const shell=instances(api.object3d,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),64),
    3,{layer:1},{uniforms:u,vertexShader:shellVS,fragmentShader:shellFS},2);
  shell.geometry.attributes.layer.set([0,.79,1.32]);
  const lights=[];
  const sheets=[
    [[0,-3,5.5],[0,39,5.55],[-1,-134,-17],.82],
    [[0,31,5.03],[0,49,2.81],[.1,-84,-32],.73],
    [[0,46,3.58],[0,52.6,-.3],[0,-68,-42],.94],
    [[-1,41,4.2],[-1,52.2,-.42],[1,-78,-22],.66],
    [[-3.6,4,2.8],[-3.6,41,2.6],[-6,-117,-29],.31],
    [[3.6,4,2.8],[3.6,41,2.6],[6,-117,-29],.31],
    [[0,-1,4.73],[0,-1,-4.7],[0,-124,-60],.91],
    [[-2,0,4.5],[-2,0,-3.94],[0,-91,-25],.56]
  ];
  for(const side of [-1,1]){
    sheets.push(
      [[4*side,15.45,.48],[8.58*side,8.54,.47],[side*6,-49,-26],1.53],
      [[8.48*side,9.56,.42],[8.48*side,-.64,.45],[side*8,-66,-19],1.66],
      [[2*side,49,.31],[7.71*side,43.36,.42],[side*4,-41,-17],1.81],
      [[7.58*side,43.79,.46],[7.58*side,40.91,.46],[side*5,-47,-30],1.42]
    );
    const rim=new T.PointLight(0xff6b3d,0,17);
    rim.position.set(side*6,44,3);
    api.object3d.add(rim);
    lights.push(rim);
  }
  const ribbons=instances(api.object3d,new T.PlaneGeometry(1,1,6,32),sheets.length,
    {from:4,to:4,velocity:3},{uniforms:u,vertexShader:sheetVS,fragmentShader:sheetFS,
    forceSinglePass:true,side:T.DoubleSide},3);
  const attrs=ribbons.geometry.attributes;
  const roots=[],point=new T.Vector3()
  sheets.forEach(([a,b,d,power],i)=>{
    if(p.parts&&i>=8){
      const flap=p.parts['ship/flap_'+(i%4<2?'aft':'fwd')+'_'+(i<12?'L':'R')]
      roots.push({i,flap,a,b})
    }
    attrs.from.setXYZW(i,...a,power);
    attrs.to.setXYZW(i,...b,13.5*i);
    attrs.velocity.setXYZ(i,...d);
  });
  const sparks=api.add(debris(ctx,{mode:'reentry'}));
  return api;
}
