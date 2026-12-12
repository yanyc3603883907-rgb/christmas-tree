import {CanvasTexture, LinearFilter, OrthographicCamera, PlaneGeometry, Mesh, ShaderMaterial, Scene} from 'three'

export const ink='#0d0d0d', white='#fff', green='#1bb47e', orange='#f35c2d', blue='#3666f8', purple='#8b4bf9', yellow='#ffc53d'
export const colors=[green,blue,orange,purple], tau=Math.PI*2, rad=Math.PI/180
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mix=(a,b,p)=>a+(b-a)*p
export const seg=(t,a,b)=>clamp((t-a)/(b-a))
export const ease=x=>x<.5?4*x*x*x:1-4*(1-x)**3
export const out=x=>1-(1-clamp(x))**5
export const pop=x=>1+3.2*(clamp(x)-1)**3+2.2*(clamp(x)-1)**2
export const pad=n=>String(n).padStart(2,'0')
export const cardColors={sol:orange,luna:purple,terra:green,astra:ink}
export const order=['intro','circle','sol-card','sol','luna-card','luna','terra-card','terra','astra-card','astra','tree','end']
export const sans='GPTGeist, "PingFang SC", "Microsoft YaHei", sans-serif'
export const mono='GPTMono, "PingFang SC", "Microsoft YaHei", monospace'

export async function loadType(ctx){
  await Promise.all(['Geist','GeistMono'].map(async(name,i)=>{
    const family=i?'GPTMono':'GPTGeist'
    if([...document.fonts].some(face=>face.family===family))return
    const face=new FontFace(family,'url("'+ctx.asset('gpt/fonts/'+name+'.woff2')+'")',{weight:i?'400 600':'100 900'})
    document.fonts.add(await face.load())
  }))
}

// The shell takes transition snapshots from its WebGL canvas, including in preview.
// Copy the opaque sRGB bytes directly, without a second tone or gamma pass.
export function paper(ctx){
  const canvas=document.createElement('canvas'), g=canvas.getContext('2d',{alpha:false})
  const texture=new CanvasTexture(canvas)
  texture.generateMipmaps=false
  texture.minFilter=LinearFilter
  const scene=new Scene(), camera=new OrthographicCamera(-1,1,1,-1,0,2)
  const quad=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
    depthTest:false,depthWrite:false,toneMapped:false,uniforms:{sheet:{value:texture}},
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'varying vec2 v;uniform sampler2D sheet;void main(){gl_FragColor=texture2D(sheet,v);}'
  }))
  quad.frustumCulled=false
  scene.add(quad)
  function resize(w,h,d){
    texture.dispose() // WebGL texture storage is immutable across changes of dimensions.
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
    g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
    g.lineCap='round';g.lineJoin='round'
  }
  function present(dirty){
    if(dirty)texture.needsUpdate=true
    ctx.renderer.render(scene,camera)
  }
  function dispose(){texture.dispose();quad.geometry.dispose();quad.material.dispose();canvas.width=canvas.height=1}
  function fill(c){g.fillStyle=c;g.fill()}
  function disc(x,y,r,c){
    if(r<=0)return
    g.beginPath();g.arc(x,y,r,0,tau);fill(c)
  }
  function stroke(c,w=1){g.lineWidth=w;g.strokeStyle=c;g.stroke()}
  function line(x,y,X,Y,c,w){
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w)
  }
  function ring(x,y,rx,ry,c,w){
    g.beginPath();g.ellipse(x,y,rx,ry,0,0,tau);stroke(c,w)
  }
  function rect(x,y,w,h,r,c,shadow=0){
    g.save()
    if(shadow){g.shadowColor='rgba(0,0,0,.11)';g.shadowOffsetY=shadow*.32;g.shadowBlur=shadow}
    r=Math.min(r,w/2,h/2)
    g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r)
    g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();fill(c)
    g.restore()
  }
  function font(size,weight=650,face=sans,spacing=-.045){
    g.font=weight+' '+size+'px '+face
    g.letterSpacing=size*spacing+'px'
  }
  function text(str,x,y,size,c=ink,weight=650,align='left',limit=1e4,face=sans,spacing=-.045){
    font(size,weight,face,spacing);g.fillStyle=c;g.textAlign=align
    g.fillText(str,x,y,limit)
    return Math.min(limit,g.measureText(str).width)
  }
  function tag(str,x,y,size,c=ink,align='left',limit){
    return text(str,x,y,size,c,500,align,limit,mono,.035)
  }
  function at(x,y,s,fn){
    if(s<.001)return
    g.save();g.translate(x,y);g.scale(s,s);fn();g.restore()
  }
  return {g,canvas,texture,resize,present,dispose,disc,line,ring,stroke,rect,text,tag,font,at,fill}
}

export function layout(w,h,safe){
  const portrait=w/h<1.18, u=clamp(Math.min(w/760,h/390),.8,1.65)
  const margin=Math.max(w*.0625,safe.side+10),top=Math.max(h*.066,safe.top+14)
  const rail=h-safe.bottom-21*u, bottom=rail-100*u
  const cy=portrait?top+(bottom-top)*.66:(top+bottom)*.5
  const ry=Math.max(24,Math.min((bottom-top)*(portrait?.23:.36),w*(portrait?.25:.15)))
  const cx=w*(portrait?.5:.71),rx=Math.min(w*(portrait?.36:.207),ry*2.05)
  const ty=portrait?top+(bottom-top)*.17:cy
  return {w,h,u,margin,top,rail,bottom,portrait,cx,cy,rx,ry,ty,
    cap:Math.min(w-(portrait?100:Math.max(152+172*u,2*margin+180*u)),450*u),promptY:rail-38*u}
}