import * as T from 'three';
import {radiance} from './probes.js';
import {random,V} from './kit.js';

// Tileable value noise at three spatial bandwidths. Reused by ground, sky,
// weathering, condensation and the lens, including their mip levels.
export function makeNoise() {
  const n=512, data=new Uint8Array(n*n*4), rng=random(190871);
  const table=Float32Array.from({length:n*n},rng);
  function sample(x,y,d) {
    let a=x/d,b=y/d;
    const l=a|0, r=b|0, m=n/d-1;
    a-=l;b-=r;
    a=a*a*(3-2*a);b=b*b*(3-2*b);
    const s=r*n, t=(r+1&m)*n, u=l+1&m;
    return ((1-a)*table[s+l]+a*table[s+u])*(1-b)+b*((1-a)*table[t+l]+a*table[t+u]);
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const k=(i+j*n)*4;
    data[k]=255*table[k/4];
    data[k+1]=255*sample(i,j,8);
    data[k+2]=255*(.45*sample(i,j,32)+.26*sample(i,j,16)+.15*sample(i,j,8)+.09*sample(i,j,4)+.05*sample(i,j,2));
    data[k+3]=255*sample(i,j,2);
  }
  const tex=new T.DataTexture(data,n,n);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

const weather={
  // Sun direction, zenith, marine layer, light colour, illuminance,
  // hemisphere, artificial light scale, fog, sunlight through mist
  blue:[[.86,-.095,.50],0x1c3c64,0x687e9d,0xffb885,.29,.39,.83,0x495770,.27],
  dawn:[[.86,.036,.50],0x487ba8,0xffba8c,0xffdcbb,2.85,.94,.22,0x808799,1.19],
  day:[[.58,.79,-.35],0x326197,0xc4d4da,0xfff3dc,3.55,.89,0,0x8099aa,.41],
  dusk:[[-.91,.079,.41],0x343960,0xfb8862,0xffac74,1.98,.46,.87,0x5c5e74,1.7],
  night:[[.86,-.29,.50],0x080d18,0x262934,0x9bb8f3,.14,.065,1,0x1d2938,.004],
};
export const medium=`
uniform sampler2D field;
uniform float clockTime, workLight, sunPower, haze, night;
uniform vec3 zenith, shore, airTint, sunlight, solar;
vec3 air(vec3 c,vec3 p){
  float d=distance(cameraPosition,p);
  float thickness=exp(-max(0.,min(cameraPosition.y,p.y))*.007);
  float optical=(.000065+.000108*thickness)*d;
  float lo=exp(-max(0.,p.y)*.027);
  float scatter=1.-exp(-optical*(.72+lo*.35));
  vec3 mist=mix(airTint*(.65+.3*lo),shore*.84,smoothstep(5300.,11500.,d)*.95);
  return mix(c,mist,scatter);
}
`;
const skyFrag=medium+`
varying vec3 ray;
uniform float capture, cloudTime;
float clouds(vec2 a){
  vec4 n=texture2D(field,a);
  vec2 warped=a*2.84+vec2(n.b,n.g)*.018;
  vec4 m=texture2D(field,warped);
  return n.b*.63+n.g*.105+m.b*.215+m.a*.05;
}
void main(){
  vec3 d=normalize(ray);
  float h=max(d.y,0.);
  float mu=clamp(dot(d,solar),-1.,1.);
  // Approximate single scattering through a denser, low marine layer.
  float m=1./(h+.061);
  float rayleigh=.75*(1.+mu*mu);
  float mie=.019/pow(max(.015,1.92-1.91*mu),1.18);
  vec3 base=zenith*(.84+.24*rayleigh);
  vec3 c=mix(base,shore,1.-exp(-m*mix(.028,.116,1.-haze*.64)));
  c+=sunlight*(haze*mie+smoothstep(.999978,.999997,mu)*sunPower*5.);
  vec2 q=d.xz/(h+.039)*vec2(.033,.026)+vec2(cloudTime*.00078,.51);
  float cl=clouds(q);
  float mask=smoothstep(.491,.624,cl)*smoothstep(.003,.097,h);
  float edge=cl-clouds(q+solar.xz*.005);
  vec3 lit=mix(shore,vec3(.91,.94,.97),min(1.,sunPower*.23));
  vec3 cloud=mix(base*.77,lit,clamp(.37+edge*3.2+mu*.12,0.,1.));
  c=mix(c,cloud,mask*.78);
  // Thin banks of marine stratus below the main cloud deck. Angular scale
  // matters here: two degrees is the entire frame on the island camera.
  vec2 marine=vec2(d.x+d.z*.47+cloudTime*.00062,d.y*6.9);
  vec4 scud=texture2D(field,marine*.94+vec2(.66,.2));
  float strand=smoothstep(.394,.693,scud.b*.76+scud.g*.24);
  float fade=smoothstep(.002,.013,h)*(1.-smoothstep(.026,.087,h));
  vec3 layer=mix(shore*.86,zenith*.68,.68);
  c=mix(c,layer,strand*fade*.68);
  float twilight=(1.-night)*(1.-smoothstep(.09,.36,solar.y));
  c=mix(c,zenith*.72,twilight*.68*smoothstep(.008,.078,h));
  c=mix(c,shore*1.15,(1.-smoothstep(.0,.021,h))*.43*(1.-night));
  // A cold upper sky and a thin, warmer marine inversion.
  c+=vec3(.17,.045,.006)*twilight*exp(-abs(h-.009)*66.);
  float veil=texture2D(field,d.xz*.26+vec2(0.,h*2.4)+cloudTime*.00044).b;
  c*=.92+veil*.15;
  if(capture>.5){
    // Broad banks of floodlights, deck bounce and the service tower.
    float a=atan(d.x,d.z);
    vec3 floorLight=mix(vec3(.37,.31,.27),vec3(.029,.028,.032),night);
    c=mix(c,floorLight*(.56+.37*cl),smoothstep(.0,.29,-d.y));
    float rib=step(.62,fract(d.y*6.));
    if(d.x<0. && abs(d.z)<.32 && d.y>-.68 && d.y<.9)
      c=mix(c,vec3(.043)+workLight*vec3(.13,.15,.17)*rib,.87);
    float white=pow(abs(sin(a*2.+.32)),25.)+.41*pow(abs(cos(a*3.-.47)),68.);
    float amber=pow(abs(cos(a*1.5+.83)),24.);
    c+=workLight*(vec3(.022,.035,.054)+vec3(1.58,1.85,2.33)*white*exp(-abs(d.y+.11)*2.6)
       +vec3(2.22,.89,.21)*amber*exp(-abs(d.y+.3)*3.));
    c+=vec3(.66,.78,1.)*(1.-night)*(.082+.31*white)*exp(-abs(d.y)*1.8);
    if(capture>1.5){
      float earth=smoothstep(-.08,.36,-d.y);
      vec3 cloudSea=mix(vec3(.08,.21,.43),vec3(.82,.87,.95),smoothstep(.31,.68,cl));
      c=mix(vec3(.011,.022,.05),cloudSea,earth);
      c+=vec3(.41,.65,1.)*exp(-abs(d.y+.12)*6.);
      c+=vec3(5.,3.8,2.9)*pow(max(0.,mu),27.);
    }
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export function atmosphere(ctx,group){
  const field=makeNoise(), {renderer}=ctx;
  const u={};
  for(const id of ['solar','shore','zenith','sunlight','airTint','clockTime','cloudTime','sunPower','workLight','haze','night','capture','field'])u[id]={value:0};
  u.field.value=field;
  const sky=new T.Mesh(new T.SphereGeometry(1,32,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:u,
    vertexShader:`varying vec3 ray;
    void main(){ray=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;}`,fragmentShader:skyFrag
  }));
  sky.name='Gulf sky';sky.frustumCulled=false;sky.renderOrder=50;group.add(sky);
  const sun=new T.DirectionalLight(),hemi=new T.HemisphereLight(0xc7d8ed,0x89847a);
  sun.castShadow=ctx.profile.shadows;
  sun.shadow.mapSize.setScalar(Math.min(2048,ctx.profile.shadowMap));
  Object.assign(sun.shadow.camera,{left:-130,right:130,bottom:-130,top:130,near:10,far:610});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias=.19; sun.shadow.bias=-.00023;
  sun.shadow.autoUpdate=false;
  sun.target.position.set(-38,53,0);
  group.add(hemi,sun,sun.target);
  // Spill from two working lamps reaches third-party PBR meshes too.
  const floods=[];
  function flood(x,y,z,targetY,power,angle){
    const light=new T.SpotLight(0xdfedff,0,175,angle,.83,2);
    light.position.set(x,y,z);
    light.target.position.set(0,targetY,0);
    group.add(light,light.target);
    floods.push({light,power});
  }
  flood(29,23,-35,103,12600,.39);
  if(ctx.quality!=='low')flood(-18.86,59,-7.26,42,1350,.56);
  let shadowAltitude=-2;
  const probes=radiance(ctx), capture=new T.Scene();
  capture.add(sky.clone());
  let env,scene,prev,mode;
  function attach(next){
    if(next===scene)return;
    if(scene && scene.environment===env)scene.environment=prev;
    scene=next;
    if(scene){prev=scene.environment;scene.environment=env;}
  }
  const palette=Object.fromEntries(Object.entries(weather).map(([k,[dir,z,m,c,p,a,w,f,h]])=>[k,{
    solar:V(...dir).normalize(),shore:new T.Color(m),zenith:new T.Color(z),sunlight:new T.Color(c),
    airTint:new T.Color(f),sunPower:p,workLight:w,haze:h,night:k==='night'?1:k==='blue'?.55:0,ambient:a
  }]));
  for(const key of ['solar','shore','zenith','sunlight','airTint'])u[key].value=palette.night[key].clone();
  function apply(a,b=a,f=0){
    for(const key of ['solar','shore','zenith','sunlight','airTint'])u[key].value.copy(a[key]).lerp(b[key],f);
    u.solar.value.normalize();
    for(const key of ['sunPower','workLight','haze','night'])u[key].value=T.MathUtils.lerp(a[key],b[key],f);
    hemi.intensity=T.MathUtils.lerp(a.ambient,b.ambient,f);
  }
  function probe(key){
    if(!probes.has(key))apply(palette[key]||palette.dawn);
    u.capture.value=key==='space'?2:1;
    try{return probes.take(key,capture);}
    finally{u.capture.value=0;}
  }
  function aloft(density){
    const f=T.MathUtils.clamp(density,0,1);
    const space=probe('space');
    return f<=0?space:probes.dissolve(space,probe('dawn'),f);
  }
  function setTimeOfDay(name){
    if(mode===name)return false;
    mode=name;
    let a=name,b=name,f=0;
    if(typeof name==='number'){
      const x=T.MathUtils.clamp(name,0,1);
      a=x<.6?'night':'blue';b=x<.6?'blue':'dawn';
      f=x<.6?x/.6:(x-.6)/.4;
    }else if(!Object.hasOwnProperty.call(weather,name)&&name!=='space')a=b='dawn';
    const old=env;
    env=f<=0?probe(a):f>=1?probe(b):probes.dissolve(probe(a),probe(b),f);
    apply(palette[a]||palette.dawn,palette[b]||palette.dawn,f);
    for(const {light,power} of floods)light.intensity=power*u.workLight.value**2;
    const direction=u.solar.value;
    if(typeof name!=='number'||f===1||direction.y>0&&Math.abs(direction.y-shadowAltitude)>.008){
      sun.shadow.needsUpdate=true;
      shadowAltitude=direction.y;
    }
    sun.position.copy(sun.target.position).addScaledVector(direction,310);
    sun.color.copy(u.sunlight.value);sun.intensity=u.sunPower.value;
    if(scene && scene.environment===old)scene.environment=env;
    return true;
  }
  function update(t,cloudTime=t){
    u.clockTime.value=t;u.cloudTime.value=cloudTime;
    let root=group;
    while(root.parent)root=root.parent;
    if(root.isScene)attach(root);
  }
  return {u,sun,update,aloft,setTimeOfDay,attach,probes,get environment(){return env;},
    dispose(){attach(null);probes.dispose();field.dispose();sun.shadow.dispose();}};
}

export function surfaces(u) {
  const vertex=`varying vec3 vSite;\n`;
  const assign=`
    vec4 site=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      site=instanceMatrix*site;
    #endif
    vSite=(modelMatrix*site).xyz;`;
  function material(roughness,metalness,kind){
    const mat=new T.MeshStandardMaterial({roughness,metalness,fog:false});
    mat.customProgramCacheKey=()=>kind;
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,u);
      shader.vertexShader=vertex+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>'+assign);
      shader.fragmentShader=vertex+medium+shader.fragmentShader
        .replace('#include <roughnessmap_fragment>',`
          #include <roughnessmap_fragment>
          vec3 p=vSite;
          vec2 st=vec2(p.x*.87+p.z*.63,p.y);
          vec4 grit=texture2D(field,st*vec2(.047,.008));
          float marks=grit.g*.44+grit.b*.32+grit.r*.24;
          diffuseColor.rgb*=.71+marks*.57;
          roughnessFactor=clamp(roughnessFactor+(marks-.5)*.34,.09,.98);
          ${kind==='frost'?`
            float level=19.+6.*sin(floor((p.x+184.)/16.)*4.1);
            float frostGrain=texture2D(field,st*vec2(.024,.032)).b;
            float rime=smoothstep(.24,.79,.68*frostGrain+.32*grit.b+.17*(grit.g-.5)+clamp((level-p.y)*.038,-.19,.21));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.855,.89),rime);
            roughnessFactor=mix(roughnessFactor,.78,rime);
            `:kind==='steel'?`
            float oxide=smoothstep(.68,.83,marks)*smoothstep(.55,.84,grit.b);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.085,.038),oxide*.54);
            float pad=(1.-smoothstep(11.,15.,length(p.xz)))*(1.-smoothstep(13.,19.,p.y));
            vec4 grit2=texture2D(field,st*vec2(.173,.061));
            diffuseColor.rgb*=1.+pad*(grit2.b*.71+grit2.g*.28+grit2.r*.31-.79);
            diffuseColor.rgb+=pad*vec3(.054,.021,.009)*smoothstep(.52,.79,grit2.b);
            roughnessFactor+=pad*.14;`:''}
        `)
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n'+
          (kind==='frost'?'metalnessFactor*=1.-.96*rime;':''))
        .replace('#include <opaque_fragment>',`
          float indoor=1.-step(-4700.,p.x);
          vec3 lum=vec3(.78,.88,1.);
          float facing=.22+.78*max(0.,dot(normal,normalize(mat3(viewMatrix)*vec3(.48,.74,-.47))));
          if(indoor<.5){
            outgoingLight*=1.-night*.57;
            vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
            float azimuth=max(0.,dot(worldNormal,normalize(vec3(-.95,.1,-.61))));
            float falloff=exp(-abs(p.y-38.)*.064)+.82*exp(-abs(p.y-112.)*.056);
            float cone=(.3+.7*azimuth)*falloff;
            float tower=1.-smoothstep(12.,34.,length(p.xz+vec2(13.,0.)));
            vec3 local=lum*(.12+cone*1.76)*tower+vec3(1.,.42,.113)*(.33+.3*sin(p.x*.26+p.z*.15))*exp(-max(p.y,0.)*.058);
            local+=lum*.22*exp(-max(p.y,0.)*.044);
            outgoingLight+=workLight*diffuseColor.rgb*local*(.1+.9*facing);
            if(tower>.1){
              float beam=pow(max(0.,dot(worldNormal,normalize(vec3(.32,.07,-1.)))),18.);
              outgoingLight+=workLight*lum*tower*beam*(.023+.47*falloff);
            }
          } else {
            float high=clamp(p.y/55.,0.,1.);
            vec3 bounce=mix(vec3(.91,.89,.84),vec3(.89,.94,1.),high);
            outgoingLight=outgoingLight*.13+diffuseColor.rgb*(.41+.64*facing)*bounce*(.66+high*.5);
            float distanceFog=smoothstep(12.,109.,distance(cameraPosition,p));
            outgoingLight=mix(outgoingLight,vec3(.55,.58,.62),.14*distanceFog);
            float exposed=max(smoothstep(-13.,-11.3,p.z),smoothstep(36.,49.,abs(p.x+4800.)));
            float pier=abs(p.x+4800.);
            vec3 spill=vec3(.12,.12,.12)*exp(-pier*.057);
            float lamp=mod(13.-p.y,24.);
            float cone=(1.-smoothstep(3.,14.,lamp))*exp(-abs(pier-33.8)*1.7/(1.+lamp*.2));
            spill+=vec3(.88,.64,.34)*cone;
            spill+=vec3(.24,.18,.11)*exp(-abs(p.y-4.)*.27)*smoothstep(56.,59.,pier);
            outgoingLight=mix(outgoingLight,diffuseColor.rgb*(vec3(.054,.071,.11)+spill),exposed*night);
          }
          outgoingLight*=.71+.29*smoothstep(.1,2.5,p.y);
          outgoingLight=air(outgoingLight,p);
          // Keep the far island in the same marine layer as the Gulf plane.
          if(p.z < -8000.) {
            vec3 rim=mix(zenith,shore,1.-exp(-mix(.028,.116,1.-haze*.64)/.061));
            rim=mix(rim,shore*1.15,.43*(1.-night));
            outgoingLight=mix(outgoingLight,rim,smoothstep(4100.,10500.,distance(cameraPosition,p))*.9);
          }
          #include <opaque_fragment>
        `);
    };
    return mat;
  }
  return {steel:material(.57,.46,'steel'),frost:material(.31,.64,'frost'),
    bare:material(.265,.89,'bare'),lamp:new T.MeshBasicMaterial({color:new T.Color(3.1,3.52,4.2)})};
}
