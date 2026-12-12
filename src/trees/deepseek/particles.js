import * as T from 'three'
import {V,random} from './geometry.js'

function points(scene,shader,count,vertex,fragment,add=true){
 const rng=random(741)
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.BufferAttribute(Float32Array.from({length:count*3},rng),3))
 const mat=shader('varying vec4 col;void main(){vec3 p=position;'+vertex+'}',`
 varying vec4 col;
 void main(){
 vec2 xy=gl_PointCoord-.5;
 float r=length(xy);
 `+fragment+'}',{transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending})
 const obj=new T.Points(geom,mat)
 obj.frustumCulled=false;obj.renderOrder=7
 scene.add(obj);return obj
}
const glow='gl_FragColor=col*vec4(1.,1.,1.,max(0.,exp(-r*r*16.)-.019));'
export function particles(scene,{shader},quality){
 const flakes=points(scene,shader,{low:820,mid:2100,high:3300}[quality],`
 float k=fract(p.x*759.);
 float size=fract(p.y*547.7);
 vec3 loc=vec3((p.x-.5)*27.+.38*sin(t*.38+p.y*51.),mod(p.y*16.-t*(.08+k*.13)+drift,16.)-8.,p.z*21.-9.);
 // A denser, drifting volume in front of the vehicle stays in the water as the lamp pans.
 if(k>.59){
   loc=vec3(3.-p.x*14.,(fract(p.y-t*.018+drift*.069)-.5)*7.4,(p.z-.55)*10.-1.76);
   loc+=vec3(.17*cos(t*.36+p.y*33.),.25*sin(p.x*87.+.56*t),.21*cos(p.y*21.+t*.29));
 }
 vec4 view=viewMatrix*vec4(loc,1.);
 float d=max(.1,-view.z);
 float b=beam(loc);
 float shade=wet*smoothstep(.5,2.8,d)*(1.-smoothstep(16.,28.,d));
 float blur=1.-smoothstep(1.3,8.,d);
 float light=(.055+.23*sun().b+b*2.67+ending*.105)*(.18+.81*size*size)*(.81+.19*sin(k*67.+t));
 col=vec4(.75,.89,.97,light*shade*(1.-.53*blur));
 gl_Position=projectionMatrix*view;
 gl_PointSize=scalePx*clamp((11.+size*size*52.)/d+blur*11.,1.,25.);
 `,`float s=dot(xy,xy*vec2(1.05,1.31));
 gl_FragColor=vec4(col.rgb,col.a*max(0.,exp(-s*21.)-.008));`)
  const spray=points(scene,shader,360,`
 float age=mod(t+33.12,32.)-p.z*1.8;
 vec3 q=vec3((p.x-.5)*1.92+.45,1.75+p.y*1.64,(p.z-.5)*1.5)*age;
 q.y-=.59*age*age;
 col=vec4(.54,.74,.9,smoothstep(0.,.42,age)*(1.-smoothstep(.66,2.75,age))*.012);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(3.+p.x*11.+max(0.,age)*16.)*scalePx;
 `,glow)
 const smoke=points(scene,shader,155,`
 float age=fract(t*.18+p.y);
 vec3 q=vec3((p.x-.5)*(.19+age*2.1)+age*age*1.86,age*5.,(p.z-.5)*age*1.7);
 q.x+=.13*sin(q.y*3.-t*1.2)*age;
 col=vec4(.006,.012,.022,(1.-age)*.82);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 gl_PointSize=(.25+age*1.75)*viewport.y/gl_Position.w;
 `,`float f=fb(xy*6.+vec2(t*.44,t*.51));
 gl_FragColor=vec4(col.rgb+vec3(.21,.32,.39)*smoothstep(.36,.7,f)*smoothstep(.05,.41,r),col.a*smoothstep(.5,.12,r+.27*(f-.5)));`,false)
 return {smoke,update(w,entry){
  flakes.visible=entry>.35
  spray.visible=entry<.35
  if(spray.visible)spray.position.copy(w.localToWorld(V(-3.68,1.28,0)))
 }}
}
export function lights(scene,{shader},count){
 const o=points(scene,shader,count,`
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 col=vec4(tint.rgb,abs(tint.a));
 gl_PointSize=scalePx*size*13./max(2.,gl_Position.w);
 `,`gl_FragColor=col*vec4(1.,1.,1.,max(0.,.64*exp(-r*10.)+.94*exp(-r*r*1300.)-.005));`)
 o.material.vertexShader='attribute vec4 tint;attribute float size;\n'+o.material.vertexShader
 const g=o.geometry,attr=g.attributes
 g.setAttribute('tint',new T.BufferAttribute(new Float32Array(count*4),4))
 g.setAttribute('size',new T.BufferAttribute(new Float32Array(count),1))
 let j=0
 return {o,add(p,c,a,r){
   attr.position.setXYZ(j,p.x,p.y,p.z);attr.tint.setXYZW(j,c[0],c[1],c[2],a);attr.size.setX(j++,r)
 },commit(){
   g.setDrawRange(0,j);j=0
   for(const a of Object.values(attr))a.needsUpdate=true
 }}
}