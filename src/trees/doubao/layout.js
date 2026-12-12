import {vec,clamp} from './studio.js'
// x, z, width, depth, top, bottom. Shared walk, camera and rigid body bounds.
export const bounds=[
  [-3.35,-3.17,2.12,.71,2.86],[-1.17,-3.1,2.13,.97,1.33],
  [-3.71,-1.788,.79,.74,.67],[-3.74,.265,1.19,2.96,.513],
  [-1.735,.287,1.12,1.81,.482],[1.33,-2.025,1.62,1.63,2.44],
  [4.102,-1.364,.814,4.287,.916],[2.921,1.827,1.577,1.16,.78],
  [1.722,1.827,.534,.51,1.05],[3.07,2.79,.54,.52,1.05],
  [-1.515,3.207,2.8,.61,1.95],[4.09,-2.99,.9,.99,2.168],
  [4.256,-.921,.53,3.315,2.95,1.635],[-4.03,.268,.49,2.86,1.124]
]
export const spawns={sofa:[-.249,.088],kitchen:[2.715,-.326],tree:[.35,-.62]}
// Reserve the swept area of the doors even while closed. No stale paths
// when a player opens the fridge and taps behind it in the same frame.
const obstacles=[...bounds,[-2.974,-1.628,.61,.525],[3.19,-2.985,.91,.9],[3.62,-.262,.61,.67],
  [1.446,-1.306,1.994,.935],[.45,-1.74,.59,.63],[-1.85,1.39,.24,.14],
  [.26,-1.379,.44,.47],[-.59,-1.76,.44,.194],[1.281,-.53,2.56,.428],[-2.51,-1.631,.39,.665]]
export const seatMark=[-2.77,.054],treeMark=[-.318,-1.018]
export function routePlanner(){
  const grid=.108,W=79,H=60,N=W*H
  const nodes=Array.from({length:N},(_,i)=>vec((i%W-39)*grid,0,(Math.floor(i/W)-29.5)*grid))
  function free(x,z){
    return Math.abs(x)<4.136&&Math.abs(z)<3.083&&!obstacles.some(([X,Z,w,d,,bottom])=>!bottom&&
      Math.max(0,Math.abs(X-x)-w/2)**2+Math.max(0,Math.abs(Z-z)-d/2)**2<.333**2)
  }
  // Reject isolated pockets between the dining chairs and the wall. Four-way
  // connectivity is sufficient because diagonal corner cutting is disallowed.
  const valid=nodes.map(p=>free(p.x,p.z)),walk=new Uint8Array(N)
  const flood=[31*W+39]
  walk[flood[0]]=1
  for(let i=0;i<flood.length;i++){
    for(const j of [flood[i]-1,flood[i]+1,flood[i]-W,flood[i]+W]){
      if(valid[j]&&!walk[j]){walk[j]=1;flood.push(j)}
    }
  }
  function nearest(p){
    let best=Infinity,node=0
    for(let i=0;i<N;i++){
      if(!walk[i])continue
      const d=(nodes[i].x-p.x)**2+(nodes[i].z-p.z)**2
      if(d<best){best=d;node=i}
    }
    return node
  }
  function clear(a,b){
    const n=Math.ceil(a.distanceTo(b)/.012)
    for(let i=1;i<n;i++)if(!free(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false
    return true
  }
  const plan=(start,end)=>{
    const first=nearest(start),last=nearest(end),cost=new Float32Array(N).fill(Infinity)
    const prev=new Int32Array(N).fill(-1),queue=new Set([first])
    cost[first]=0
    while(queue.size){
      let at,score=Infinity
      for(const i of queue){
        const guess=cost[i]+nodes[i].distanceTo(nodes[last])
        if(guess<score){at=i;score=guess}
      }
      if(at===last)break
      queue.delete(at)
      for(const dx of [-1,0,1])for(const dz of [-W,0,W]){
        const j=at+dx+dz
        if(!walk[j]||!walk[at+dx]||!walk[at+dz])continue
        const d=cost[at]+grid*(dx&&dz?Math.SQRT2:1)
        if(d<cost[j]-1e-6){cost[j]=d;prev[j]=at;queue.add(j)}
      }
    }
    if(!Number.isFinite(cost[last]))return []
    const path=[]
    for(let i=last;i!==first;i=prev[i])path.unshift(nodes[i])
    const out=[]
    if(!clear(start,path[0]||nodes[first]))out.push(nodes[first])
    while(path.length){
      let k=path.length-1
      while(k&&!clear(out[out.length-1]||start,path[k]))k--
      out.push(path[k]);path.splice(0,k+1)
    }
    return out
  }
  plan.free=free
  plan.nearest=p=>nodes[nearest(p)].clone()
  return plan
}

export function clipCamera(focus,delta){
  let min=1
  function test(x,z,w,d,top,bottom=0){
    let a=0,b=1
    for(const [o,v,t,s] of [[focus.x,delta.x,x,w],[focus.z,delta.z,z,d],[focus.y,delta.y,(top+bottom)/2,top-bottom]]){
      const d1=(t-s*.5-.081-o)/(v||1e-7),d2=(t+s*.5+.081-o)/(v||1e-7)
      a=Math.max(a,Math.min(d1,d2));b=Math.min(b,Math.max(d1,d2))
      if(a>b)return
    }
    if(a>.001)min=Math.min(min,a)
  }
  for(const rect of bounds)test(...rect)
  for(const s of [-1,1]){
    test(s*4.54,0,.275,8,4);test(0,s*3.562,10,.365,4)
  }
  test(0,0,10,8,4,3.14)
  return delta.multiplyScalar(clamp(min,.012,1)).add(focus)
}
