import * as T from 'three';
import { paper, stock, lines, serif, random, seal, smooth, clamp } from './ink.js';
import { letters, finalLetter } from './content.js';
import { plane, flat, texture } from './origami.js';

const vertexShader=`
  varying vec2 st;
  varying vec3 point;
  varying float shadow;
  uniform vec2 size;
  uniform float unfold,turn,bend,depth;
  uniform vec3 creases;
  uniform float closing;
  const float pi=3.14159265;
  // Rotate only the moving half about its hinge. The depth offset keeps the
  // two layers apart after the hinge closes and carries through the next fold.
  void fold(inout vec3 p, vec2 origin, vec2 axis, float progress, float gap) {
    if(progress<=0.)return;
    vec2 normal=vec2(-axis.y,axis.x);
    float d=dot(p.xy-origin,normal);
    float angle=progress*(pi-.004);
    float w=sin(angle);
    float spread=3.+w*24.;
    shadow*=1.-(.39*w+.16*progress)*exp(-abs(d)/spread);
    if(d<0.)shadow*=1.-w*.28*smoothstep(-spread*3.,0.,d);
    if(d>0.){
      float z=p.z-gap;
      p.xy+=normal*(d*(cos(angle)-1.)-z*w);
      p.z=gap+d*w+z*cos(angle);
      shadow*=1.-.18*w;
    }
  }
  void main(){
    st=vec2(uv.x,1.-uv.y);
    vec3 p=vec3(position.xy*size, depth);
    shadow=1.;
    float curl=sin(uv.x*pi)*cos(uv.y*pi);
    float ripple=sin(uv.x*6.+uv.y*3.);
    p.z+=bend*(curl*8.+ripple*3.);
    p.y+=bend*ripple*1.35*sin(uv.y*pi);
    // Two existing letter folds unroll while the sheet clears the envelope.
    fold(p,vec2(0.,size.y/6.),vec2(1.,0.),1.-unfold,1.);
    fold(p,vec2(0.,-size.y/6.),vec2(-1.,0.),1.-unfold,2.);
    float angle=pi*turn;
    p.z+=sin(turn*pi)*size.x*.083*sin(uv.x*pi);
    p.xz=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p.xz;
    fold(p,vec2(0.),vec2(-1.,0.),creases.x,1.);
    fold(p,vec2(0.),vec2(0.,1.),creases.y,2.);
    fold(p,vec2(0.),normalize(size),creases.z,3.8);
    p.xy-=size*.25*creases.yx;
    // Envelope: tuck the side corners, fold the foot up, then lower the flap.
    float a=smoothstep(0.,.34,closing);
    float b=smoothstep(.18,.6,closing);
    float c=smoothstep(.48,.82,closing);
    fold(p,vec2(size.x*.39,0.),vec2(0.,-1.),a,.9);
    fold(p,vec2(-size.x*.39,0.),vec2(0.,1.),a,.9);
    if(closing>0.){
      float top=smoothstep(.04,.28,closing);
      float diag=.25*size.y;
      vec2 ray=normalize(vec2(.39*size.x,diag));
      fold(p,vec2(0.,size.y*.5),vec2(ray.x,-ray.y),top,2.);
      fold(p,vec2(0.,size.y*.5),ray,top,2.);
    }
    fold(p,vec2(0.,-size.y*.24),vec2(-1.,0.),b,4.);
    fold(p,vec2(0.,size.y*.24),vec2(1.,0.),c,7.);
    point=p;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`;
const fragmentShader=`
  varying vec2 st;
  varying vec3 point;
  varying float shadow;
  uniform sampler2D grain,front,back;
  uniform float choices,turn,closing;
  uniform vec3 pen;
  uniform vec2 size;
  void main(){
    vec3 normal=normalize(cross(dFdx(point),dFdy(point)));
    vec3 base=texture2D(grain,vec2(st.x,1.-st.y)).rgb;
    float crease=1.;
    for(int i=1;i<=2;i++){
      float d=(st.y-float(i)/3.-.035)*size.y;
      crease+=.038*exp(-abs(d)*.3)*sign(d)-.071*exp(-abs(d)*1.3);
    }
    float illumination=.59+.42*dot(normal,normalize(vec3(.4,.48,1.)));
    // Raking light across the paper and a narrow highlight at its cut edge.
    vec2 edge=min(st,1.-st)*size;
    float rim=1.-smoothstep(.0,1.35,min(edge.x,edge.y));
    illumination*=.97+.056*point.x/size.x+.034*point.y/size.y;
    illumination+=rim*(st.y<.5?.055:-.23);
    vec2 coord=vec2(st.x,1.-st.y);
    vec4 ink=texture2D(front,coord);
    float a=st.y>.564?choices:1.;
    if(closing>0.)a*=1.-smoothstep(.18,.52,closing);
    if(!gl_FrontFacing) {
      vec2 page=vec2(1.-st.x,st.y)*size;
      ink=texture2D(back,vec2(1.-st.x,1.-st.y));
      float line=floor((page.y-pen.y)/pen.z+.5);
      a=line<0.?1.:line>0.?0.:1.-smoothstep(pen.x-1.,pen.x+1.,page.x);
      if(turn<.5||closing>0.) a=0.;
      base*=vec3(.995,.978,.958);
    }
    if(closing>.48) {
      float flap=point.y+size.y*.02-abs(point.x)*(.25*size.y)/(.39*size.x);
      float shade=exp(-abs(flap)/5.)*smoothstep(.48,.83,closing);
      illumination*=1.-shade*(flap<0.?.35:.04);
    }
    vec3 col=mix(base,ink.rgb,(1.-pow(1.-ink.a,2.05))*a);
    gl_FragColor=vec4(col*illumination*shadow*crease,1.);
    #include <colorspace_fragment>
  }
`;

// The nib is painted at high resolution in pen coordinates, pivoted at the tip.
function fountain() {
  const c=paper(180,900);
  c.translate(90,897);
  const gradient=colors=>{
    const g=c.createLinearGradient(-58,0,58,0);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    return g;
  };
  const brass=gradient(['#714022','#ce9059','#fff2b3','#d7a965','#a16935','#ffdb81','#92623b']);
  c.fillStyle=brass;
  c.beginPath();c.moveTo(-4,0);c.lineTo(-34,-98);c.lineTo(-24,-150);
  c.lineTo(24,-150);c.lineTo(34,-98);c.lineTo(4,0);c.fill();
  c.fillStyle='#33221c';c.fillRect(-1,-69,2,69);
  c.beginPath();c.arc(0,-69,6,0,Math.PI*2);c.fill();
  c.fillStyle=gradient(['#0e0b09','#211a16','#4f4339','#17120e','#0d0a08','#1c140e','#070605']);
  c.beginPath(); c.moveTo(-40,-117);c.lineTo(-46,-145);c.lineTo(-53,-420);
  c.lineTo(-46,-827);c.bezierCurveTo(-43,-918,43,-918,46,-827);
  c.lineTo(53,-387);c.lineTo(40,-117);c.fill();
  c.fillStyle=brass;
  for(const y of [122,133,316,335,343,819,833])c.fillRect(y>300?-48:-43,-y,y>300?96:86,7);
  c.lineWidth=2;c.strokeStyle='#9a6332';
  for(const s of [-1,1]){
    c.beginPath();c.moveTo(0,-73);c.quadraticCurveTo(s*21,-84,s*22,-112);c.stroke();
  }
  return texture(c.canvas);
}

function pageText(c,body,W,H,font,isFinal) {
  const rand=random(47);
  c.fillStyle='#141413';c.textBaseline='middle';
  c.font=font+'px '+serif;
  const pad=W*.091, track=.054*font;
  if(isFinal){
    c.fillText(finalLetter.prompt,pad,H*.21);
    c.font=font*.82+'px '+serif;
    c.fillStyle='#5d5149';c.textAlign='right';c.fillText(finalLetter.signoff,W-pad,H*.813);
    c.textAlign='left';
    if(body){
      c.font=font+'px '+serif;
      let f=font,rows;
      do{
        c.font=f+'px '+serif;rows=lines(c,body,W-2*pad);
        if(rows.length*f*1.75<=H*.425)break;
        f-=.5;
      }while(f>8);
      const y=H*(rows.length<4?.436:.388);
      rows.forEach((s,i)=>c.fillText(s,pad,y+i*f*1.75,W-2*pad));
    }
    return;
  }
  const letter=letters[body];
  const rows=lines(c,letter.text,W-2*pad,track);
  const leading=font*1.8;
  const y=(H*.458-(rows.length-1)*leading)/2;
  rows.forEach((s,i)=>{
    let x=pad;
    for(const ch of s){
      c.fillText(ch,x,y+i*leading+(rand()-.5)*.85);
      x+=c.measureText(ch).width+track;
    }
  });
  c.textAlign='right';c.fillStyle='#514237';
  c.font=font*.87+'px '+serif;
  c.fillText(letter.from+'　·　'+letter.place,W-pad,H*.474);
  c.textAlign='left';
  c.strokeStyle='rgba(133,90,47,.25)';c.lineWidth=.6;
  c.beginPath();c.moveTo(pad,H*.556);c.lineTo(W-pad,H*.556);c.stroke();
  c.fillStyle='#504135';
  for(const [i,reply] of letter.replies.entries()){
    const f=font*.909;
    c.font=f+'px '+serif;
    const rs=lines(c,reply,W-2*pad);
    rs.forEach((s,j)=>c.fillText(s,pad,H*(.64+i*.134)+(j-(rs.length-1)*.5)*f*1.44,W-2*pad));
  }
}

export function stationery(ctx) {
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,4200);
  cam.position.z=2000;
  const front=paper(1,1),back=paper(1,1),grain=paper(1024,768);
  stock(grain,'#faf6e9','#e3ceae');
  const uni={};
  const size=new T.Vector2(),pen=new T.Vector3();
  for(const [key,value] of Object.entries({
    front:texture(front.canvas),back:texture(back.canvas),grain:texture(grain.canvas),size,pen,
    depth:0,turn:0,unfold:1,creases:new T.Vector3(),bend:1,choices:1,closing:0
  }))uni[key]={value};
  const sheet=new T.Group();scene.add(sheet);
  const geo=new T.PlaneGeometry(1,1,ctx.quality==='low'?60:120,ctx.quality==='low'?48:96);
  for(const depth of [0,-.55]){
    const material=new T.ShaderMaterial({uniforms:{...uni,depth:{value:depth}},vertexShader,fragmentShader,side:T.DoubleSide});
    const face=new T.Mesh(geo,material);face.frustumCulled=false;sheet.add(face);
  }
  const nib=new T.Group();scene.add(nib);
  const penImage=fountain();
  for(let i=0;i<2;i++){
    const obj=plane(nib,40,265,flat({map:penImage,transparent:true,color:i?0xffffff:0x1f0e00,opacity:i?1:.21,depthWrite:false}));
    obj.position.set(i?0:-5,i?132:127,i?1:0);
  }
  const wax=paper(256,256);seal(wax,128,126,107);
  const stamp=plane(sheet,1,1,flat({map:texture(wax.canvas),transparent:true,depthWrite:false}));
  let w,h,W,H,font,X,Y,index,reply,marks=[],body='',isFinal=false;

  function paint() {
    if(!W)return;
    const scale=Math.min(3,ctx.profile.maxTex/Math.max(W,H));
    const width=Math.ceil(W*scale),height=Math.ceil(H*scale);
    for(const key of ['front','back']){
      const c=key==='front'?front:back;
      // WebGL2 texture storage is immutable. Reallocate on rotation and keyboard resize.
      if(c.canvas.width!==width || c.canvas.height!==height){
        uni[key].value.dispose();
        c.canvas.width=width;c.canvas.height=height;
        uni[key].value=texture(c.canvas);
      }else{
        c.setTransform(1,0,0,1,0,0);
        c.clearRect(0,0,width,height);
      }
      c.setTransform(width/W,0,0,height/H,0,0);
    }
    pageText(front,isFinal?body:index,W,H,font,isFinal);
    marks=[];
    if(!isFinal) {
      const text=letters[index].replies[reply],f=font*1.19;
      back.fillStyle='#242424';back.font=f+'px '+serif;back.textBaseline='middle';
      const rs=lines(back,text,W*.76,f*.076);
      for(const [j,row] of rs.entries()){
        let x=W*.123;
        const y=H*.49+(j-(rs.length-1)/2)*f*1.87;
        for(const ch of row) {
          const advance=back.measureText(ch).width+.076*f;
          marks.push([x,y,advance]);back.fillText(ch,x,y);
          x+=advance;
        }
      }
    }
    uni.front.value.needsUpdate=uni.back.value.needsUpdate=true;
  }

  function resize(width,height,viewport) {
    w=width;h=height;
    cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;cam.updateProjectionMatrix();
    const vw=viewport?.width||w,vh=viewport?.height||h;
    const tall=vw/vh<1.08;
    H=Math.min(vh*.876,tall?vw*1.47:vw*.601,629);
    W=Math.min(vw*.928,H*(tall?.69:1.46));
    if(viewport&&vh<275)W=Math.min(vw*.8,Math.max(W,420));
    X=(viewport?.left||0)+vw/2;Y=(viewport?.top||0)+vh/2;
    if(size.x===W&&size.y===H)return;
    size.set(W,H);
    font=Math.min(27,Math.max(10,Math.min(H/(tall?31:20.5),W/(tall?21:29.8))));
    if(index!==undefined)paint();
  }
  return {
    scene,resize,
    get box(){return {x:X-W/2,y:Y-H/2,W,H,font};},
    get count(){return marks.length;},
    set(i,choice=0,text='') {
      if(index===i&&reply===choice&&body===text)return;
      isFinal=i===6;index=i;reply=choice;body=text;
      paint();
    },
    draw({unfold=1,turn=0,choices=1,write=0,showPen=false,folds=[0,0,0],closing=0,scale=1,source=null}){
      const crease=folds[0];
      uni.creases.value.fromArray(folds);
      uni.bend.value=1-Math.max(closing>0?1:0,crease,turn);
      uni.unfold.value=unfold;uni.turn.value=turn;uni.choices.value=turn===1?0:choices;uni.closing.value=closing;
      sheet.position.set(X-w/2,h/2-Y,0);
      if(source)sheet.position.lerp(source,1-unfold);
      sheet.scale.setScalar(scale);
      sheet.children[1].visible=turn>0||unfold<1||closing>0;
      const roll=Math.sin((folds[0]+folds[1]+folds[2])*Math.PI);
      sheet.rotation.set(-.67*(1-unfold)-.36*roll,.13*(1-unfold)-.32*roll,.012*(1-unfold)-.036*crease+.105*roll);
      nib.visible=showPen && marks.length>0;
      stamp.visible=closing>.806;
      if(stamp.visible){
        const k=1-smooth((closing-.806)/.114),d=Math.min(W*.175,H*.204);
        stamp.position.set(0,-H*.016,30);
        stamp.scale.setScalar(d*(1+k*.34));stamp.material.opacity=1-k;
      }
      if(marks.length) {
        const m=clamp(write)*marks.length;
        const [x,y,adv]=marks[Math.min(Math.floor(m),marks.length-1)];
        const k=m>=marks.length?1:m%1;
        pen.set(write>=1?W:x+adv*k,y,font*2.23);
        if(write>=1)pen.y=H*2;
        if(nib.visible){
          nib.position.set(X-w/2-W/2+x+adv*k,h/2-Y+H/2-y+2*Math.sin(k*13),100);
          nib.rotation.z=-.69-.023*Math.cos(k*9);
          nib.scale.setScalar(font/17);
        }
      }
      const r=ctx.renderer,clear=r.autoClear;
      r.autoClear=false;
      try{r.clearDepth();r.render(scene,cam);}finally{r.autoClear=clear;}
    }
  };
}
