import { tinX,tinZ } from './tin.js';

// Desk coordinates in metres, z toward the reader. Pad static footprints by the
// swept radius of Clawd, including space for the moving hands.
export const places={
  rest:[.236,.055], tea:[.269,.109], nap:[.181,-.091],
  snow:[-.245,-.039], tin:[-.248,.046], mail:[-.04,.022],
  ledge:[-.377,.012], stroll:[.222,-.027]
};
export const distance=([x,z],[a,b])=>Math.hypot(x-a,z-b);

export function clear([x,z]){
  if(z<-.164||z>.167||x>.29||.899*(x+.455)+.438*(z+.1)<.195)return false;
  if(x>-.234 && x<.17 && z>-.15+Math.max(0,-x-.14)*.65)return false;
  if(Math.hypot(x-tinX,z-tinZ)<.094||Math.hypot(x-.341,z+.166)<.13||
    Math.hypot(x-.361,z-.064)<.094)return false;
  const t=Math.min(.14,Math.max(0,(x-.105)*.59-(z-.137)*.807));
  return Math.hypot(x-.105-.59*t,z-.137+.807*t)>.046;
}

function line(a,b){
  const n=Math.ceil(distance(a,b)/.003);
  for(let j=0;j<=n;j++){
    const u=j/n;
    if(!clear([a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])]))return false;
  }
  return true;
}

// Visibility graph through the narrow corridor between the stationery and books.
// The left side opens out only at the front of the diagonal window sill.
const gates=[[-.236,-.093],[-.188,-.156],[.18,-.156],[.196,-.055],[.241,.025],[.215,.129],[.258,.15]];
const floor=[];
for(let i=-33;i<=29;i++)for(let j=-16;j<=16;j++){
  const p=[i*.01,j*.01];
  if(clear(p))floor.push(p);
}
export function nearest(p){
  if(clear(p))return p;
  let best=Infinity,result;
  for(const q of floor){
    const d=distance(p,q);
    if(d<best){result=q;best=d;}
  }
  return result;
}

export function route(a,b){
  const nodes=[a,...gates,b], cost=nodes.map(()=>Infinity),prev=[],seen=new Set();
  cost[0]=0;
  while(true){
    let u=-1;
    for(let j=0;j<nodes.length;j++)if(!seen.has(j)&&cost[j]<(cost[u]??Infinity))u=j;
    if(u<0)return [];
    if(u===nodes.length-1){
      const path=[];
      while(u>0){path.unshift(nodes[u]);u=prev[u];}
      return path;
    }
    seen.add(u);
    nodes.forEach((p,j)=>{
      const length=cost[u]+distance(nodes[u],p);
      if(!seen.has(j)&&length<cost[j]&&line(nodes[u],p)){
        cost[j]=length;prev[j]=u;
      }
    });
  }
}
