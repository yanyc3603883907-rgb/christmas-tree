import * as T from 'three';
import {V,child,random} from './kit.js';

const offwhite=0xd2d2cd,steel=0xacb1b0,black=0x595d60,zinc=0xc3c6c2,yellow=0xe4a740;
const X=-4800,Z=-60;

function sign(group,label,x,y,z,w,h,horizontal=false){
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=256;
  const pen=canvas.getContext('2d');
  pen.fillStyle=horizontal?'#d6aa5c':'#1c252b';
  pen.font='bold 186px Arial';pen.textAlign='center';pen.textBaseline='middle';
  pen.fillText(label,256,139,490);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const tag=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  tag.position.set(x,y,z);
  if(horizontal)tag.rotation.x=-Math.PI/2;
  group.add(tag);
}

export function buildBay(parent,k,u){
  const megaBay=child(parent,'Mega Bay 1',X,0,Z);
  const b=k.batch(megaBay);
  for(const s of [-1,1]){
    b.box(offwhite,s*36,43,0,1.6,86,97);
    b.box(offwhite,s*26,43,48,20,86,1);
    b.box(steel,s*16,38,48,.77,76,1.24);
    b.box(0x434749,s*36.9,81,0,.42,6,97.3);
    b.box(steel,s*103,10,-25,94,20,163);
    for(let i=0;i<11;i++){
      b.box(steel,s*(65+i*7),4.9,56.8,4,9.8,.57);
      b.box(zinc,s*(65+i*7),20.4,30,2.3,1.28,3.8);
    }
  }
  b.box(offwhite,0,81,48,33,10,1.24);
  b.box(offwhite,0,43,-48,72,86,1.58);
  b.box(0x6b7176,0,86,0,73,1.3,98);
  b.finish();
  const doors=[-1,1].map(side=>{
    const leaf=child(megaBay,'Sliding leaf',side*8,0,49.1);
    const d=k.batch(leaf);
    d.box(0x777e82,0,37.99,0,15.98,75.98,.56);
    for(let i=0;i<35;i++)d.box(0x8d9497,0,1.6+i*2.1,.33,16,.115,.12);
    d.box(steel,-side*7.85,38,.36,.3,76,.21);
    for(let i=0;i<6;i++)d.box(0xd5b677,side*6.87,.65+1.12*i,.33,.14,.72,.14);
    d.finish();
    return leaf;
  });
  for(const s of [-1,1]){
    b.box(zinc,s*24.9,43,48.83,1.02,86,.7);
    for(let i=0;i<19;i++)b.box(steel,s*(17.22+i*.97),43,48.54,.11,85.96,.14);
    b.box(0xffeacd,s*12,76.43,49.34,3,.24,.52,0,'lamp');
    k.lamp(X+s*12,76.33,Z+49.67,2.2,1);
    b.box(black,s*24,75.6,49.92,16,.7,1.85);
    for(const h of [13,37,62]){
      b.box(black,s*33.8,h,49.3,2.1,.8,1.3);
      b.box(0xc6b698,s*33.8,h-.44,49.62,1.98,.14,.74,0,'lamp');
      k.lamp(X+s*33.8,h-.54,Z+50.1,3,3);
    }
    for(let i=0;i<5;i++){
      b.drum(yellow,s*(16.92+i*2.65),.99,51.8,.32,1.85);
      b.drum(black,s*(16.92+i*2.65),1.29,51.8,.325,.32);
      b.box(steel,s*32.8,2.1,51.9+i*1.9,.22,4,.22);
    }
  }
  b.finish();
  function openDoor(amount){doors.forEach((door,i)=>door.position.x=(2*i-1)*(8+16*amount));}
  openDoor(1);
  // Spill out onto the forecourt. Keep a separate slab from the indoor
  // floor so the tide shader is not sampled through the open doorway.
  const apron=new T.Mesh(new T.PlaneGeometry(320,195),new T.ShaderMaterial({
    uniforms:u,vertexShader:`varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 q;uniform sampler2D field;
    void main(){
      float h=97.5-q.y;
      float x=abs(q.x);
      vec3 c=vec3(.026,.031,.038)+vec3(.39,.37,.32)*exp(-.059*h)*(1.-smoothstep(10.,25.,x));
      c+=vec3(.22,.135,.068)*exp(-length(vec2(x-33.8,h-2.))*.102);
      float line=abs(x-13.);
      c+=vec3(.21,.13,.038)*(1.-smoothstep(.09,.16+fwidth(line),line));
      c*=.64+.36*smoothstep(.0,.12,abs(mod(h,6.)-3.));
      c*=.56+.76*texture2D(field,q*.021).b;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  }));
  apron.rotation.x=-Math.PI/2;apron.position.set(0,.065,146.5);megaBay.add(apron);
  const interior=child(megaBay,'Assembly floor');
  const f=k.batch(interior,260);
  // Bake contact under small shop equipment at the same time as positioning it.
  const ao=document.createElement('canvas');
  ao.width=ao.height=k.low?512:1024;
  const pen=ao.getContext('2d');
  pen.fillStyle='#fff';pen.fillRect(0,0,ao.width,ao.height);
  pen.scale(ao.width/72,ao.height/98);pen.translate(36,49);
  function contact(x,z,w,d){
    pen.save();pen.translate(x,z);pen.scale(w,d);
    const shade=pen.createRadialGradient(0,0,0,0,0,1);
    shade.addColorStop(0,'rgba(0,0,0,.88)');
    shade.addColorStop(.44,'rgba(0,0,0,.62)');
    shade.addColorStop(1,'rgba(0,0,0,0)');
    pen.fillStyle=shade;pen.fillRect(-1,-1,2,2);pen.restore();
  }
  const contactMap=new T.CanvasTexture(ao);
  // Low shop cradles with an open centre for the bells.
  const supports=child(interior,"Transport stands");
  const frame=k.batch(supports);
  for(const x of [-8,8]){
    const height=x<0?3.436:1.02,r=x<0?5.62:4.49;
    for(let j=0;j<24;j++){
      const a=Math.PI*j/12;
      const p=V(x+r*Math.sin(a),height,-8+r*Math.cos(a));
      frame.box(0x545453,p.x,height-.125,p.z,r*.264,.25,.39,a);
      if(j%3===0){
        contact(p.x,p.z,1.04,1.04);
        frame.box(black,p.x,(height-.17)/2,p.z,.38,height-.33,.36,a);
        frame.box(0x434748,p.x,.15,p.z,.77,.14,.74,a);
        if(x<0)frame.box(steel,x+5.04*Math.sin(a),height-.086,-8+5.04*Math.cos(a),.31,.172,1.26,a);
      }
    }
  }
  frame.finish();
  // Polished slab, aggregate and darker wheel tracks in the clear centre lane.
  const floor=new T.Mesh(new T.PlaneGeometry(72,98),new T.ShaderMaterial({
    uniforms:{...u,contactMap:{value:contactMap}},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform sampler2D field,contactMap;
    void main(){
      vec4 grit=texture2D(field,p*vec2(.014,.009));
      vec2 edge=abs(mod(p,5.)-2.5);
      float joint=smoothstep(.0,.048,min(edge.x,edge.y));
      vec2 cursor=abs(p)-vec2(18.,19.);
      float pool=exp(-abs(cursor.x)*.17);
      float illum=.51+.49*cos(.59*p.y+grit.b*.38);
      float ao=1.-.64*smoothstep(20.,34.,abs(p.x));
      float base=length(vec2(max(abs(abs(p.x)-17.)-3.8,0.),max(abs(p.y-26.)-4.5,0.)));
      float fore=length(vec2(max(abs(abs(p.x)-21.)-3.8,0.),max(abs(p.y+3.)-4.5,0.)));
      ao*=.27+.73*smoothstep(0.,6.,min(fore,base));
      vec3 c=vec3(.221,.216,.203)*(.67+grit.r*.09+grit.b*.46)*ao*(.72+.28*joint);
      c*=1.-.24*smoothstep(.77,.92,texture2D(field,p*vec2(.071,.001)).g);
      c+=vec3(.115,.127,.134)*pool*(.42+.58*illum)*grit.g*ao;
      vec2 strips=abs(abs(p)-vec2(6.1,8.));
      float marking=min(strips.x,abs(strips.x-.42));
      float worn=.34+grit.r*.32+grit.g*.38;
      float stripe=1.-smoothstep(.07,.07+fwidth(p.x),marking);
      c=mix(c,vec3(.61,.37,.076),stripe*worn*.74);
      float pools=exp(-abs(abs(p.x)-9.-.63*(grit.g-.5))*1.46);
      c+=vec3(.164,.19,.22)*pools*grit.b*.89;
      // The overhead strips break into short reflections on polished lanes.
      vec2 lightGrid=vec2(abs(p.x)-14.,mod(p.y+1.6,10.)-5.);
      lightGrid+=.57*(grit.gb-.5);
      float strip=exp(-abs(lightGrid.x)*1.28-abs(lightGrid.y)*.48);
      c+=vec3(.22,.26,.29)*strip*ao;
      float scuff=texture2D(field,p*vec2(.012,.076)).g;
      float sweep=abs(length(p-vec2(-17.,4.))-14.7);
      c*=1.-.21*(1.-smoothstep(.035,.16,abs(sweep-.4)))*scuff;
      c*=texture2D(contactMap,p/vec2(72.,98.)+.5).r;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  }));
  floor.rotation.x=-Math.PI/2;floor.position.y=.08;interior.add(floor);
  for(const s of [-1,1]){
    for(let i=0;i<10;i++){
      const z=-45+i*10,x=s*33;
      f.box(steel,x,42,z,1.45,84,1.51);
      f.box(zinc,x-s*.78,42,z,.18,84,1.93);
      f.box(yellow,x-s*.78,1.83,z,.21,3.66,1.96);
      if(i===9)continue;
      for(let level=0;level<8;level++){
        const y=level*10.2;
        for(const h of [0,5])f.box(steel,s*34,y+h,z+5,.56,.28,10);
        f.rod(steel,V(x,y,z),V(x,y+10.2,z+10),.26,'box');
        f.rod(zinc,V(x,y,z+10),V(x,y+10.2,z),.21,'box');
      }
      for(let h=14;h<80;h+=26){
        f.box(black,s*31.4,h,z+5,3,.67,10);
        f.rail(V(s*30,h+.37,z),V(s*30,h+.37,z+10),1.17,zinc);
        if((i+Math.floor(h/25))%3===1){
          f.box(0x9c9c99,s*30.61,h-.51,z+5,.46,.12,5,0,'lamp');
          k.lamp(X+s*30.23,h-.7,Z+z+5,1.65,3);
        }
      }
      for(const y of [30,57,80]){
        f.box(steel,s*29.5,y,z+5,1.23,1.63,10);
        f.rod(black,V(s*32,y-3,z),V(s*29.5,y,z),.38,'box');
      }
      // Frosted roof glazing, with opaque mullions and maintenance walkways.
      for(const px of [8,22]){
        f.box(0xd5d3c9,s*px,84.7,z+5,7.8,.28,9.41,0,'lamp');
        for(const off of [-1.3,1.3])f.box(zinc,s*px+off,84.5,z+5,.12,.15,9.6);
      }
    }
    for(let i=0;i<13;i++){
      const x=s*(i*2.68+1.34);
      f.box(zinc,x,43,-47.1,.24,86,.29);
    }
    for(let j=0;j<5;j++){
      f.box(steel,s*19,4.4+9*j,-46.6,29,.32,.55);
      f.box(black,s*18,5.88+j*9,-46.35,28,2,.6);
      for(let i=0;i<10;i++){
        const x=s*(6+2.65*i),y=5.88+j*9;
        f.box(i%4?0x64737b:zinc,x,y,-45.97,2.32,1.6,.09);
        if((i+2*j+(s>0?1:0))%7===0){
          f.box(0x878474,x,y+.31,-45.9,2.22,.81,.06,0,'lamp');
          f.box(black,x+.48,y,-45.82,.08,1.61,.12);
        }
      }
    }
    f.box(black,s*15,4.52,-45.82,12.2,9,.49);
    f.box(steel,s*15,4.46,-45.44,11.4,8.9,.41);
    for(let j=0;j<19;j++)f.box(zinc,s*15,.3+j*.45,-45.18,11.4,.042,.29);
    sign(interior,s===1?'02':'01',s*10.6,12.6,-44.9,9,4.7);
    sign(interior,s===1?'02':'01',s*3.23,.16,17,5.6,5.3,true);

    // Mobile service towers with open working decks, handrails and stairs.
    for(const z of [-26,3]){
      const x=s*(z>0?21:17), levels=z>0?4:6;
      for(const dx of [-3.86,3.86])for(const dz of [-4.4,4.4]){
        f.box(steel,x+dx,levels*2.04,z+dz,.31,levels*4.08,.31);
        f.box(black,x+dx,.51,z+dz,.83,.86,.92);
        contact(x+dx,z+dz,1.3,1.38);
      }
      for(let i=0;i<levels;i++){
        const y=4.02*(i+1);
        f.box(steel,x,y,z,8.18,.42,9.3);
        f.box(yellow,x,y,z+4.68,8.2,.23,.1);
        f.rail(V(x-4,y+.24,z+4.61),V(x+4,y+.24,z+4.61),1.14,yellow);
        f.rail(V(x-4*s,y+.24,z-4.5),V(x-4*s,y+.24,z+4.5),1.14,yellow);
        f.rod(zinc,V(x+3.8*s,y,z-4.3),V(x-3.8*s,y-4,z-4.3),.14);
        f.rod(black,V(x-3*s,y,z-3),V(x+3*s,y-4,z-3),.45,'box');
        if(i%3===0)f.box(0xaeaaa3,x,y-.29,z+3,.38,.1,1.7,0,'lamp');
      }
    }
    for(const x of [15.96,27.63])f.box(yellow,x*s,.113,0,.139,.043,92);
    for(let i=0;i<11;i++)f.box(0xddd8c6,11.9*s,.121,-38+i*8,7.94,.043,.127);
    for(let i=0;i<24;i++)f.box(yellow,s*21,.128,10+i*.65,.21,.05,1.72,.82);
    const carts=s>0?[[14,11],[17,13],[25,-16],[23,21],[11,19],[13.7,-34]]:[[12,13],[23,16],[21,19],[24,-29],[26,-18],[13,27]];
    for(const [i,[px,z]] of carts.entries()){
      const x=s*px;
      contact(x,z,1.93,1.18);
      f.box(i%3?0x4d585e:0x9f4731,x,.92,z,1.86,1.21,1.03);
      for(let j=0;j<4;j++)f.box(zinc,x,.64+j*.23,z+.54,1.52,.047,.061);
      for(const d of [-1,1]) f.drum(black,x+d*.68,.264,z,.184,.98,undefined,[Math.PI/2,0,0]);
      f.box(black,x,1.56,z,1.94,.096,1.11);
      if(i%3===1){
        f.box(zinc,x-.19,1.83,z,.82,.46,.6);
        f.box(black,x-.19,2.08,z,.89,.11,.67);
      }
      const cable=[];
      for(let n=0;n<=24;n++){
        const a=n/24;
        cable.push([x+s*(.94+2.17*a+1.27*Math.sin(5.6*a)),.13,z+.2+2.52*a]);
      }
      f.pipe(0x292b29,.046,...cable);
    }
    const liftX=s*(s>0?18:15),liftZ=s>0?22:-13;
    contact(liftX,liftZ,2.16,3.6);
    const orange=0xc47a37;
    for(const side of [-1,1])f.drum(0x262829,liftX,.485,liftZ+side*1.39,.405,2.35,undefined,[0,0,Math.PI/2]);
    f.box(orange,liftX,.94,liftZ,2.09,.81,3.93);
    f.box(black,liftX,1.39,liftZ,1.95,.18,3.7);
    const top=s>0?4.35:8.4;
    for(let j=0;j<4;j++)for(const side of [-1,1])for(const sc of [-1,1]){
      const p=n=>V(liftX+side*.75,1.54+(top-1.54)*(j+n)/4,liftZ+sc*(n?1.51:-1.51));
      f.rod(sc>0?orange:0x646d75,p(0),p(1),.19,'box');
    }
    f.box(orange,liftX,top,liftZ,2.32,.28,4.07);
    for(const side of [-1,1]){
      f.rail(V(liftX+side*1.12,top+.14,liftZ-2),V(liftX+side*1.12,top+.14,liftZ+2),1.27,orange);
      f.rail(V(liftX-1.12,top+.14,liftZ+2*side),V(liftX+1.12,top+.14,liftZ+2*side),1.27,orange);
    }
    // Electrical trays, risers and short duct runs beside the roll-up doors.
    for(let j=0;j<5;j++){
      const x=s*(2.61+.31*j);
      f.pipe(j===0?0x8a4331:zinc,j===0?.16:.098,[x,1,-45.82],[x,18+j*.37,-45.82],
        [x+s*1.2,19.2+j*.37,-45.82],[s*31.2,19.2+j*.37,-45.82]);
    }
    for(const y of [1.53,4.9,8.27,11.64,15.01])f.box(black,3.25*s,y,-45.78,1.82,.18,.51);
    f.box(zinc,3.22*s,1.4,-45.28,2.23,2.61,.85);
    for(let j=0;j<6;j++){
      const x=(9.25+j*2.3)*s;
      f.drum(yellow,x,.62,-43.65,.14,1.23);
      f.drum(black,x,.97,-43.65,.145,.19);
    }
  }
  for(let j=-4;j<=4;j++){
    const z=j*10;
    for(const y of [79.8,84.3])f.box(steel,0,y,z,68,.56,.62);
    for(let i=0;i<16;i++)f.rod(zinc,V(-32+i*4,i%2?80:84,z),V(-28+i*4,i%2?84:80,z),.21);
  }
  for(const [y,z,x] of [[32,-19,-5],[59,5,13]]){
    for(const dz of [-1.58,1.58]){
      f.box(0xb37929,0,y,z+dz,61.3,2.58,1.16);
      for(let j=-10;j<=10;j++)f.box(0x865630,j*2.84,y,z+dz+.61,.12,2.51,.16);
      f.box(yellow,0,y+1.27,z+dz,61.6,.16,1.4);
      f.box(black,0,y-1.34,z+dz,61.6,.22,1.41);
      f.rail(V(-30,y+1.36,z+dz),V(30,y+1.36,z+dz),1.1,yellow);
    }
    f.box(steel,x,y+1.25,z,6.6,2.42,6.01);
    for(const s of [-1,1]){
      f.rod(black,V(x+s*1.5,y,z),V(x+s*.72,y-12,z),.093);
      f.rod(black,V(x+s*.9,y,z),V(x+s*.31,y-12,z),.06);
    }
    f.box(yellow,x,y-12,z,2.56,1.24,1.33);
    for(let j=-2;j<=2;j++)f.box(black,x+j*.44,y-12,z+.69,.21,1.08,.038,[0,0,-.49]);
    for(const dx of [-1,1])f.drum(steel,x+dx,y-11.66,z,.59,1.14,undefined,[Math.PI/2,0,0]);
    const hook=new T.Mesh(new T.TorusGeometry(.76,.17,8,22,5.02),k.materials.steel);
    hook.position.set(x,y-13.33,z);hook.rotation.z=1.4;interior.add(hook);
  }
  f.finish();
  // A few work lights on the inside of the door piers. They stay
  // behind the camera but are visible in the curved steel reflection.
  const bounce=k.batch(interior);
  for(const side of [-1,1]){
    for(const y of [9,25,41,57]){
      bounce.box(black,side*21,y,47,3.8,14,.74);
      bounce.box(side<0?0xeae6d9:0xb8c4ce,side*21,y,46.53,3.4,13.6,.17,0,'lamp');
    }
  }
  bounce.finish();
  if(!k.low){
    // Thin curtains of scattered roof light, tapering to the floor.
    const rays=new T.Mesh(new T.PlaneGeometry(67,80),new T.ShaderMaterial({
      uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 q;uniform sampler2D field;uniform float clockTime;
      void main(){
        float a=q.x+.11*(1.-q.y);
        float grain=texture2D(field,vec2(a*.46,q.y*.027+clockTime*.0007)).b;
        float broad=exp(-abs(abs(a-.5)-.245)*16.);
        float flux=broad*(.03+.16*grain)*smoothstep(0.,.65,q.y)*(1.-smoothstep(.84,1.,q.y));
        gl_FragColor=vec4(.88,.95,1.,flux);
      }`
    }));
    rays.position.set(0,40,2);interior.add(rays);
  }
  const dust=new T.BufferGeometry();
  const particles=[],rng=random(2626);
  for(let i=0;i<(k.low?170:860);i++)particles.push(rng()*60-30,rng()*67+1,rng()*79-37);
  dust.setAttribute('position',new T.Float32BufferAttribute(particles,3));
  const motes=new T.Points(dust,new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`uniform float clockTime; varying float strength;
    void main(){
      vec3 p=position;
      p.x+=.43*sin(clockTime*.35+p.y);
      p.y+=.64*sin(p.x+clockTime*.18);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      strength=.18*exp(-abs(abs(p.x)-11.)*.24);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(68./max(1.,-eye.z),1.,3.);
    }`,
    fragmentShader:`varying float strength;
    void main(){ gl_FragColor=vec4(.91,.94,1.,strength*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5)))); }`
  }));
  interior.add(motes);
  return {megaBay,interior,supports,openDoor,bayCenter:V(X,.12,Z),contactMap};
}
