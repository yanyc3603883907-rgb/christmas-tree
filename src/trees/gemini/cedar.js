import * as T from 'three';
import { mix, random, expose } from './math.js';
import { root, treeScale, cedarHeight as H } from './land.js';

const V = T.Vector3;
const up = new V(0,1,0);
export const tip = root.clone().addScaledVector(new V(-.09,H+.23,0),treeScale);

export function cedar(scene, u, low) {
  const rnd = random(11233);
  const xyz = [], rgb = [], indices = [], candidates = [];
  const vertex = (p,light,ice) => {
    xyz.push(p.x,p.y,p.z);
    const albedo = ice ? [.38,.506,.65] : [.043,.083,.096];
    rgb.push(albedo[0]*light,albedo[1]*light,albedo[2]*light);
    return xyz.length/3-1;
  };
  // Vary the cross-section along a twig, with a lower skirt of needles
  // and a displaced, independently shaded snow cap above it.
  function sprig(a,b,r,key,snow) {
    const axis = b.clone().sub(a).normalize();
    const side = new V().crossVectors(axis,up).normalize();
    const normal = new V().crossVectors(side,axis);
    const count = low ? 2 : r < .06 ? 2 : 3;
    for (let i=0;i<=count;i++) {
      const t = i/count;
      const wide = r * (.15+.85*Math.sin(t*2.7+.38)) * (.73+.5*rnd());
      const p = a.clone().lerp(b,t);
      p.y += r*(.35*Math.sin(t*Math.PI)-.15*rnd());
      const col = key*(.63+.42*rnd());
      const l = p.clone().addScaledVector(side,-wide);
      const h = p.clone().addScaledVector(side,wide);
      const base = vertex(l,col,false);
      vertex(h,col*.81,false);
      vertex(p.clone().addScaledVector(normal,-wide*1.25),col*.41,false);
      const step = snow ? 6 : 3;
      if (snow) {
        vertex(l.addScaledVector(normal,wide*.19),col*.47,true);
        vertex(h.addScaledVector(normal,wide*.16),col*.38,true);
        vertex(p.addScaledVector(normal,wide*(.62+snow)),key*(.97+rnd()*.42),true);
      }
      if (i) {
        for (let j=0;j<step;j+=3) for (let k=0;k<3;k++) {
          const A = base+j+k, B = base+j+(k+1)%3;
          indices.push(A-step,B-step,A,A,B-step,B);
        }
      }
      if (!low && r>.055) {
        for (const s of [-1,1]) {
          const end = p.clone().addScaledVector(side,wide*s*1.48).addScaledVector(axis,r*.74);
          end.y -= r*(.5+rnd());
          const x = vertex(end,key*.56,false);
          indices.push(base+(s===1?1:0),base+2,x);
        }
      }
    }
  }
  function limb(a,b,r,endRadius=r*.8) {
    const axis = b.clone().sub(a).normalize();
    const side = new V().crossVectors(axis,Math.abs(axis.y)>.98?new V(1,0,0):up).normalize();
    const other = new V().crossVectors(axis,side);
    const start = xyz.length/3;
    for(let i=0;i<5;i++) {
      const f = i*Math.PI*.5;
      const d = side.clone().multiplyScalar(Math.cos(f)*r).addScaledVector(other,Math.sin(f)*r);
      const x = vertex(a.clone().add(d),.5+.24*Math.cos(f),false);
      vertex(b.clone().addScaledVector(d,endRadius/r),.56,false);
      if (x>start) indices.push(x-2,x-1,x,x-1,x,x+1);
    }
  }
  const spine = t => new V(-t*.09+.043*Math.sin(t*8)*Math.sin(t*Math.PI),t*H,0);
  const bark = i => .151*(1-i/15)+.068*Math.exp(-i*1.95);
  for(let i=0;i<14;i++) limb(spine(i/14),spine((i+1)/14),bark(i),bark(i+1));
  let angle = .4;
  for(let level=0;level<19;level++) {
    const t = .15+level*.045 + rnd()*.017;
    const count = 5+Math.round(rnd()*2);
    const breadth = .02+2.64*(1-t)**.99;
    angle += 2.4;
    for(let branch=0;branch<count;branch++) {
      const phi = angle + (branch+rnd()*.45)*Math.PI*2/count;
      const radius = breadth*(.72+.42*rnd());
      const forward = new V(Math.sin(phi),0,Math.cos(phi)), side = new V(forward.z,0,-forward.x);
      const sag = (.14+.26*rnd())*(1-t) - .16*t*t;
      const start = spine(t+(rnd()-.5)*.034);
      let prev = start;
      const steps = Math.ceil(4+radius*3.7);
      const cover = .73+.43*rnd();
      for(let i=1;i<=steps;i++){
        const f=i/steps;
        const p = start.clone().addScaledVector(forward,radius*f).addScaledVector(side,.07*Math.sin(f*5+phi));
        p.y += radius*(-sag*f+.092*f**5+.048*Math.sin(f*4.3))+.036*rnd();
        limb(prev,p,(.024+.028*radius)*(1.11-f));
        prev = p;
        const key = (.25+.69*f**1.4+.14*t)*(.99-.25*forward.x);
        const width = .062+.067*(1-f)+.013*radius;
        for(const sign of [-1,1]) {
          const extent = (.16+rnd()*.26)*(.27+Math.min(.98,radius*.65))*(1.27-.56*f);
          const end = p.clone().addScaledVector(forward,extent*.61).addScaledVector(side,extent*sign*.85);
          end.y += extent*(rnd()*.5-.33+.16*t);
          sprig(p,end,width,key,rnd()<cover?.24+rnd()*.36:0);
          if (i%2 || f>.9) {
            const shoot = end.clone().addScaledVector(forward,.1);
            shoot.y += .03+.15*rnd();
            sprig(end.clone().lerp(p,.27),shoot,width*.52,key*.87,rnd()<.4?.28:0);
          }
        }
        if (f>.45 && forward.z>.18) candidates.push(p.clone().multiplyScalar(treeScale).add(root));
      }
    }
  }
  // Delicate upright leader; a few uneven sprays break the cone at the very top.
  for(let i=0;i<23;i++) {
    const f=i/23, a=spine(.896+f*.096), b=a.clone();
    b.x+=Math.cos(i*2.4)*(1-f)*.32;
    b.z+=Math.sin(i*2.4)*(1-f)*.32;
    b.y+=.17;
    sprig(a,b,.067-f*.04,.78,i%4?.3:0);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('albedo', new T.Float32BufferAttribute(rgb,3));
  geo.setIndex(indices);
  const tree = new T.Mesh(geo,new T.ShaderMaterial({
    uniforms:u, side:T.DoubleSide, transparent:true, forceSinglePass:true,
    vertexShader:`
      attribute vec3 albedo;
      varying vec3 color;
      uniform float magic,moonLight,warmth;
      attribute vec2 bounce;
      void main(){
        color = albedo*(1.08+.72*moonLight);
        color += vec3(.63,.284,.068)*bounce.y*step(bounce.x,warmth*12.+.01);
        color += vec3(.16,.21,.42)*magic*exp(-1.5*max(0.,7.5-position.y));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:expose+`varying vec3 color; void main(){ gl_FragColor=vec4(expose(color),1.); }`
  }));
  tree.position.copy(root);
  tree.scale.setScalar(treeScale);
  tree.renderOrder=5;
  scene.add(tree);

  // Stratified sites, each snapped to an actual outward branch in camera space.
  const sites = [];
  const targets = [[-.72,.39],[.62,.62],[.46,.17],[-.43,.78],[.84,.41],[-.74,.20],
    [-.13,.52],[.36,.84],[-.84,.51],[.08,.31],[.04,.69],[.89,.27]];
  targets.forEach(([side, f])=>{
    const x = (root.x+treeScale*(side*mix(2.25,.35,f)+.21*(Math.random()-.5)))/12;
    const y = (root.y+treeScale*(f*H+.26*(Math.random()-.5)))/12;
    function cost(p) {
      const px=p.x/p.z, py=p.y/p.z;
      const crowded=sites.some(q=>(px-q.x/q.z)**2+(py-q.y/q.z)**2<.004*treeScale**2);
      return (x+px)**2+(y+py)**2-.000025*p.z+(crowded?.08:0);
    }
    let best=0;
    for(let i=1;i<candidates.length;i++) if (cost(candidates[i])<cost(candidates[best])) best=i;
    const site=candidates.splice(best,1)[0];
    sites.push(site);
  });
  // Cache attenuation in 3D, once per vertex. The nearest bulb gives each
  // snow cap a warm side; the shader only switches it on when the drop lands.
  const bounce = new Float32Array(xyz.length/3*2);
  for(let i=0,j=0;i<xyz.length;i+=3,j+=2) {
    const x=xyz[i]*treeScale+root.x,y=xyz[i+1]*treeScale+root.y,z=xyz[i+2]*treeScale+root.z;
    let best=1;
    for(let k=0;k<sites.length;k++){
      const q=sites[k];
      const d=((q.x-x)**2+(q.y-y)**2+(q.z-z)**2)/(treeScale*treeScale);
      if(d<best) {best=d;bounce[j]=k+1;}
    }
    bounce[j+1]=(1-best)**2/(1+best*12)*(.23+1.46*rgb[i+2]);
  }
  geo.setAttribute('bounce',new T.BufferAttribute(bounce,2));
  return sites;
}
