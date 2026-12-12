import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import reference from '../../../docs/brand/ref/clawd-pixels.json';

// Model space is in terminal half-columns. Origin on the table, +Z faces the reader.
const {grid}=reference;
const centre=grid[0].length/2;
const xs=row=>grid[row].flatMap((on,i)=>on?[i-centre]:[]);
const crown=xs(0),left=crown[0],right=left+crown.length;
const outside=x=>x<left||x>=right;
export const unit=.05/xs(2).length, depth=7, clayColor=reference.color;
export const eyes=crown.filter(x=>!grid[1][x+centre]).map(x=>x+.5);
export const feet=xs(4).map(x=>x+.5);
export const hands=[-1,1].map(side=>{
  const cells=xs(2).filter(x=>outside(x)&&Math.sign(x)===side);
  return {side,width:cells.length,x:cells[0]+cells.length/2};
});

// Collapse internal faces. Only moving islands are separated by a mould line.
// Keep the front face of every occupied voxel to catch slight changes in the slip.
export function solid(w,h,d,r,torso=false){
  const box=r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d).toNonIndexed();
  const {position:p,normal:n}=box.attributes;
  const positions=[],normals=[],tones=[],uv=[];
  function vertex(x,y,z,nx,ny,nz,v){
    positions.push(x,y,z);normals.push(nx,ny,nz);
    tones.push(v,v,v);
    uv.push((Math.abs(nx)>.7?z:x)/12,(Math.abs(ny)>.7?z:y)/12);
  }
  for(let j=0;j<p.count;j+=3){
    if(torso&&[j,j+1,j+2].every(i=>n.getZ(i)>.99999))continue;
    for(let i=j;i<j+3;i++){
      const y=p.getY(i);
      const leg=w===1&&h===2;
      const tone=torso?.94+.06*y/4:leg?.61-.065*y:.86+.065*y;
      vertex(p.getX(i),y,p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),tone);
    }
  }
  box.dispose();
  if(torso){
    for(let row=0;row<4;row++)for(const x of xs(row)){
      if(outside(x))continue;
      const y=2-2*row;
      const a=Math.max(left+r,x),b=Math.min(right-r,x+1);
      const c=Math.max(-4+r,y),e=Math.min(4-r,y+2);
      const v=.98+.019*y+(r?.022:.14)*Math.sin(83*x+row*13);
      for(const [u,l] of [[a,c],[b,c],[b,e],[a,c],[b,e],[a,e]]){
        // A very shallow pillow to the cast face breaks up the broad lamp reflection.
        const nx=r*u*.077,ny=r*l*.076;
        vertex(u,l,d/2,nx,ny,Math.sqrt(1-nx*nx-ny*ny),v+.017*(l-y));
      }
    }
  }
  const g=new T.BufferGeometry();
  for(const [key,data,size] of [['position',positions,3],['normal',normals,3],['color',tones,3],['uv',uv,2]])
    g.setAttribute(key,new T.Float32BufferAttribute(data,size));
  return g;
}

// Recessed liner. Four small chamfers, four darker walls, then the closed back.
export function socket(){
  const positions=[],tones=[];
  const loop=(a,b,z)=>[[-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]];
  const mouth=loop(.5,1,depth/2),lip=loop(.455,.95,depth/2-.06),well=loop(.455,.95,depth/2-1.38);
  function quad(a,b,c,d,v,u){
    for(const [p,t] of [[a,v],[b,v],[c,u],[a,v],[c,u],[d,u]]){
      positions.push(...p);tones.push(t,t,t);
    }
  }
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    quad(mouth[i],mouth[j],lip[j],lip[i],.44,.13);
    quad(lip[i],lip[j],well[j],well[i],.069,.004);
  }
  quad(...well,.004,.002);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  g.computeVertexNormals();
  return g;
}
