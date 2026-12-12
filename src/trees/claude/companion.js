import * as T from 'three';
import { clamp, smooth, paper } from './ink.js';
import { miniature } from './miniature.js';
import { tinX, tinZ } from './tin.js';
import { places, nearest, route, distance } from './routes.js';

const {lerp}=T.MathUtils,pi=Math.PI;
const mix=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
const key='trees2026.claude.miniature.v1';
const looks=['clay','cap','deer','snow','ginger','glass','pixel'];
const cap=v=>Math.max(0,Math.min(6,Math.floor(+v||0)));
const cycle=['tea','nap','snow','mail','stroll','rest'];
const deskStages=['desk','tree','intro','preview','entering'];
const V=(...p)=>new T.Vector3(...p);

export async function companion(ctx,room,sound){
  const toy=miniature(),{group}=toy,{cam,scene,tin}=room;
  const overlay=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,.01,4000);
  ortho.position.z=1800;
  const keyLight=new T.DirectionalLight(0xffe9d3,2.57);
  keyLight.position.set(3,5,4.4);
  const rim=new T.DirectionalLight(0xc6d7fa,1.07);
  rim.position.set(-4,2,-2);
  overlay.add(keyLight,rim,new T.HemisphereLight(0xfff8ed,0xe9be9b,1.38));
  const r=ctx.renderer,ray=new T.Raycaster(),floor=new T.Plane(V(0,1,0),0);
  let style=0;
  try{style=cap(localStorage.getItem(key));}catch{}
  function wear(id,save=false){
    style=looks.includes(id)?looks.indexOf(id):cap(id);
    toy.wear(style);
    if(save)try{localStorage.setItem(key,String(style));}catch{}
  }
  wear(ctx.params.get('look')??style);
  let w,h,act,p,y,angle,age,phase,path,goal,index,waiting,landing,start,hop,prev,skinChanged;
  let taps=0,lastTap=-10,reaction=-1,reactionTime=0,from,drag,screenPos,pressing=false;
  let lift=0,step=0,scale=1,open=0,shake=0;
  let drop,dropY;
  const height=i=>.0034+.0035*(5-i);
  const project=(x,y,z)=>{
    const q=V(x,y,z).project(cam);
    return [(q.x+1)*.5*w,(1-q.y)*.5*h];
  };
  const screen=()=>project(p[0],y+.016+lift,p[1]);
  function stop(mode){
    act=mode;age=0;step=0;
  }
  function reset(opts={},i=0){
    if(opts.look!=null)wear(opts.look);
    const a=opts.toy;
    p=places[a]||places.rest;
    if(a==='mail'&&i>=6)p=places.rest;
    y=p===places.mail?height(i):0;
    angle=a==='tea'?.56:a==='snow'?-2.24:-.32;phase=0;lift=0;scale=1;open=shake=0;prev='';
    reaction=-1;drag=null;pressing=false;taps=0;index=0;path=[];skinChanged=false;
    stop(a==='held'?'held':a==='tin'?'change':places[a]&&p!==places.rest?a:'rest');
    waiting=a?30:.7;
    age=+opts.toyAt||0;
    if(a==='walk'){go('tea');tick(+opts.toyAt||.32,i,false);}
    if(a==='held')lift=.105;
    if(act==='change')skinChanged=false;
  }
  function go(dest){
    goal=dest;
    const end=dest==='mail'?places.snow:places[dest];
    path=route(nearest(p),end);
    if(!path.length){stop('rest');waiting=.5;return;}
    stop('walk');
  }
  function leave(dest){
    if(y>.0001){
      start=p;landing=y;hop=dest;stop('descend');
    }else go(dest);
  }
  function arrive(){
    stop(goal==='mail'?'climb':goal==='tin'?'change':goal);
    waiting=act==='nap'?6.2:act==='tea'?4.5:3.4;
    skinChanged=false;
  }
  function tick(dt,i,ambient){
    if(pressing||drag||act==='held')return;
    age+=dt;
    if(dt||act!=='walk')step=0;
    if(reaction>=0){
      reactionTime+=dt;
      if(reactionTime<.74)return;
      reaction=-1;
    }
    if(act==='fall'){
      p=mix(start,drop,smooth(age/.15));
      y=dropY;
      lift=(landing-dropY)*(1-clamp(age/.21)**2)+.008*Math.sin(pi*clamp((age-.21)/.17));
      if(age>=.38){lift=0;stop(y?'mail':'rest');waiting=3;}
    }else if(act==='walk'){
      let budget=(goal==='tin'?.18:ambient?.079:.119)*dt;
      while(path.length){
        const target=path[0],len=distance(p,target);
        if(len>.0001){
          const yaw=Math.atan2(target[0]-p[0],target[1]-p[1]);
          angle+=Math.sin(yaw-angle)*Math.min(1,dt*7);
        }
        phase+=Math.min(len,budget)*258;
        if(len>budget){p=mix(p,target,budget/len);break;}
        p=path.shift();budget-=len;
      }
      step=1;
      if(!path.length)arrive();
    }else if(act==='climb'||act==='descend'){
      const up=act==='climb',u=clamp(age/.75),k=smooth(u);
      p=mix(up?places.snow:start,up?places.mail:places.snow,k);
      y=up?height(i)*k:landing*(1-k);
      lift=.054*4*u*(1-u);step=1;phase+=dt*18;
      if(u===1){
        if(up){stop('mail');waiting=4.6;}
        else go(hop);
      }
    }else if(act==='change'){
      const enter=clamp((age-.34)/.65),exit=clamp((age-1.96)/.65);
      open=smooth(age/.34)-smooth((age-1)/.28)+smooth((age-1.64)/.31)-smooth((age-2.62)/.36);
      shake=Math.sin(age*32)*Math.sin(pi*clamp((age-1.28)/.36));
      const k=smooth(enter)-smooth(exit);
      p=mix(places.tin,[tinX,tinZ],k);
      // Approach from the open side, clear of the rear hinge.
      p[0]+=.025*Math.sin(pi*k);
      p[1]+=.036*Math.sin(pi*k);
      scale=1-.53*k;
      y=.002*k;
      lift=.115*4*(enter*(1-enter)+exit*(1-exit))/scale;
      if(age>1.34&&!skinChanged){wear((style===6?0:(style+1)%6),true);skinChanged=true;sound.knock(.68,-.5);}
      if(age>2.99){open=shake=0;lift=y=0;scale=1;stop('rest');waiting=2.6;}
    }else{
      const yaw=act==='snow'?-2.24:act==='tea'?.72:act==='nap'?-.45:.24;
      angle+=Math.atan2(Math.sin(yaw-angle),Math.cos(yaw-angle))*(1-Math.exp(-dt*4));
      if(age>waiting){
        let next=cycle[index++%cycle.length];
        if(next==='mail'&&i>=6)next='stroll';
        leave(next);
      }
    }
  }
  function desk(t){
    const s=clamp(reactionTime/.74),a=Math.sin(pi*s);
    let spin=0,roll=0,bounce=0;
    if(reaction===0||reaction===4)bounce=.046*Math.abs(Math.sin(pi*s*(reaction===4?2:1)));
    if(reaction===1)spin=2*pi*smooth(s);
    if(reaction===3)roll=Math.sin(4*pi*s)*a*.15;
    const held=act==='held'||!!drag;
    const rest=['tea','nap','mail'].includes(act)?smooth(age/.43):0;
    world();
    group.scale.setScalar(scale);
    group.visible=act!=='change'||age<1.26||age>1.65;
    toy.pose({t,angle:angle+spin,lift:lift+bounce,phase,stride:step,held,sit:rest,
      roll:held?.092*Math.sin(t*7):roll,tilt:act==='nap'?.105*rest:held?-.1:0,
      breath:rest*(.5+.5*Math.sin(t*2.25)),sleep:act==='nap'?rest:0,
      blink:reaction===2?Math.min(1,a**6*1.18):act==='nap'?0:Math.min(1,1.35*Math.max(0,Math.sin(t*1.74))**95)});
    screenPos=screen();
  }
  function world(){
    if(group.parent!==scene)scene.add(group);
    group.position.set(p[0],y,p[1]);group.rotation.set(0,0,0);group.visible=true;
  }
  function lay(x,bottom,size,pose){
    if(group.parent!==overlay)overlay.add(group);
    group.visible=true;
    ortho.left=-w/2;ortho.right=w/2;ortho.top=h/2;ortho.bottom=-h/2;ortho.updateProjectionMatrix();
    group.position.set(x-w/2,h/2-bottom,0);group.scale.setScalar(size/.05);
    group.rotation.set(.34,0,0);
    toy.pose({...pose,ortho:true});
  }
  function margin(box){
    const side=box.x>.09*w;
    const size=Math.min(61,h*.134,side?box.x*.53:Math.max(22,box.y*.42));
    return {x:side?box.x-size*.9:box.x+box.W*.24,
      bottom:side?box.y+box.H*.71:Math.max(size*1.5,box.y-5),size};
  }
  function frame({stage,k,i,dt,t,width,height,box,folding}){
    w=width;h=height;
    const ambient=stage==='preview'||stage==='entering';
    if(prev!==stage){
      if(stage==='open'||stage==='blank')from=screen();
      if(!deskStages.includes(stage)){
        taps=0;reaction=-1;pressing=false;drag=null;
        open=shake=0;scale=1;
      }
      if(stage==='fly'||stage==='land'||stage==='star'){
        p=places.ledge;y=.024;lift=0;angle=-.45;stop('snow');waiting=2;
      }
      prev=stage;
    }
    if(deskStages.includes(stage)){
      tick(dt,i,ambient);
      tin.pose(open,shake);desk(t);return;
    }
    tin.pose(0,0);
    if(stage==='fly'||stage==='land'||stage==='star'){
      const u=stage==='fly'?clamp((k-.55)/1.05):1;
      p=mix(places.snow,places.ledge,smooth(u));
      y=.024*smooth((u-.43)/.39);
      const jump=.024*Math.sin(pi*clamp((u-.32)/.6));
      if(stage==='fly'&&k<.55){
        const q=smooth(k/.55),m=margin(box),dest=project(p[0],0,p[1]);
        const l=dest[1]-project(p[0],.05,p[1])[1];
        lay(lerp(m.x,dest[0],q),lerp(m.bottom,dest[1],q)-Math.sin(pi*q)*17,
          lerp(m.size,l*1.17,q),{t,angle:lerp(.42,-.32,q),stride:1-q**5,phase:q*13,carry:smooth(q)});
        return V(p[0]-.0255,.03372,p[1]+.0027);
      }
      world();group.scale.setScalar(1);
      toy.pose({t,angle:-.32-.28*Math.sin(pi*u),lift:jump,phase:u*33,stride:Math.sin(pi*u),
        carry:1-smooth((k-1.87)/.34),tilt:-.09*smooth((k-1.6)/.38)});
      return toy.support.getWorldPosition(V());
    }
    if(stage==='share'){group.visible=false;return;}
    const m=margin(box);
    let {x,bottom,size}=m;
    const u=stage==='open'?smooth(k/1.05):stage==='blank'?smooth(k/1.2):1;
    if(u<1){
      x=lerp(from[0],x,u);bottom=lerp(from[1]+17,bottom,u)-Math.sin(u*pi)*37;
      size=lerp(33,size,u);
    }
    let sit=stage==='final'||stage==='blank'?u:0;
    if(stage==='seal'){
      const rise=clamp((k-.59)/.73),back=clamp((k-1.57)/.73);
      const s=smooth(rise)-smooth(back);
      x=lerp(x,box.x+box.W/2,s);bottom=lerp(bottom,box.y+box.H*.516,s)-(Math.sin(pi*rise)+Math.sin(pi*back))*h*.18;
      sit=1-smooth(k/.24)+smooth((k-1.32)/.1)-smooth((k-1.48)/.11)+smooth((k-2.26)/.19);
    }
    lay(x,bottom,size,{t,sit,angle:.42+.07*Math.sin(t*1.8),folding,
      tilt:folding>=0?.094+.082*Math.sin(t*4):.044,breath:.48+.46*Math.sin(t*2.1),
      blink:Math.max(0,Math.sin(t*1.74))**95});
  }
  function draw(){
    if(group.parent!==overlay||!group.visible)return;
    const clear=r.autoClear;r.autoClear=false;
    try{r.clearDepth();r.render(overlay,ortho);}finally{r.autoClear=clear;}
  }
  function portrait(size=384,angle=-.31,elevation=.28,pose={}){
    const old=group.parent,previous=r.getRenderTarget(),alpha=r.getClearAlpha(),color=r.getClearColor(new T.Color());
    const target=new T.WebGLRenderTarget(size,size,{samples:4,colorSpace:T.SRGBColorSpace});
    const c=paper(size,size),pixels=new Uint8Array(size*size*4);
    const W=w,H=h;w=h=size;
    try{
      lay(size*.5,size*.795,size*.79,{angle,t:1.1,...pose});
      group.rotation.x=elevation;
      r.setRenderTarget(target);r.setClearColor(0,0);r.render(overlay,ortho);
      r.readRenderTargetPixels(target,0,0,size,size,pixels);
      const image=c.createImageData(size,size);
      for(let j=0;j<size;j++)image.data.set(pixels.subarray(j*size*4,(j+1)*size*4),(size-1-j)*size*4);
      c.putImageData(image,0,0);return c.canvas;
    }finally{
      w=W;h=H;r.setRenderTarget(previous);r.setClearColor(color,alpha);target.dispose();
      (old||scene).add(group);
    }
  }
  function hit(x,screenY){
    if(act==='change'||act==='descend'||act==='climb'||act==='fall')return null;
    const q=[x,screenY];
    if(screenPos&&distance(q,screenPos)<Math.max(22,distance(screenPos,project(p[0]+.031,y+.016+lift,p[1]))))return 'toy';
    if(distance(q,project(tinX,.027,tinZ))<Math.max(24,distance(project(tinX,.027,tinZ),project(tinX+.053,.027,tinZ))))return 'tin';
    return null;
  }
  function move(x,screenY,i){
    if(!drag){
      drag=true;taps=0;reaction=-1;step=0;angle=-.18;
    }
    ray.setFromCamera(new T.Vector2(x/w*2-1,1-screenY/h*2),cam);
    floor.constant=-.025;
    const q=ray.ray.intersectPlane(floor,V());
    if(!q)return;
    // Let the hand cross the paper freely. Only the landing has to be walkable.
    const z=T.MathUtils.clamp(q.z,-.16,.167);
    p=[T.MathUtils.clamp(q.x,-.27-.48*(z+.1),.29),z];
    y=0;lift=.098;
    drop=nearest(p);dropY=0;
    if(i<6&&distance(p,places.mail)<.088){drop=places.mail;dropY=height(i);}
  }
  function up(kind,t,cancel=false){
    pressing=false;
    if(drag){
      drag=null;start=p;landing=lift;stop('fall');
      if(!cancel)sound.knock(.73,p[0]);
    }else if(!cancel){
      if(kind==='tin'){taps=0;reaction=-1;leave('tin');}
      else{
        taps=t-lastTap<.68?taps+1:1;lastTap=t;
        if(taps===7){wear(6,true);taps=0;}
        reaction=Math.floor(Math.random()*5);reactionTime=0;
        sound.knock(.9+.34*Math.random(),p[0]);
      }
    }
  }
  return {frame,draw,portrait,reset,hit,move,up,overlay,wear,dispose:toy.dispose,
    down(){pressing=true;},get dragging(){return !!drag;},
    state:()=>({act,p,y,age,goal,style:looks[style],screen:screenPos,tin:project(tinX,.027,tinZ),drag:!!drag})};
}
