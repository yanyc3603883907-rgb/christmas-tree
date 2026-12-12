import {MathUtils} from 'three'

export const span = {title:3.4,megabay:62,rollout:30,decorate:54,countdown:42,liftoff:68,staging:20,catch:64,orbit:38,reentry:72,end:Infinity}
export const order = Object.keys(span)
export const ease = (x,a=0,b=1)=>MathUtils.smoothstep(x,a,b)
export const mix = MathUtils.lerp
export const clamp = MathUtils.clamp
export function curve(x,points,k=1) {
  if(x<=points[0][0]) return points[0][k]
  for(let i=1;i<points.length;i++){
    const a=points[i-1], b=points[i]
    if(x<=b[0]) return mix(a[k],b[k],(x-a[0])/(b[0]-a[0]))
  }
  return points[points.length-1][k]
}

// Editorial clock vs mission clock. Flight 5 return, long orbital coast from
// Flight 15. Positions between published checkpoints are illustrative.
const clocks={
  countdown:[[0,-2133],[22,-170],[29,-30],[32,-10],[42,0]],
  liftoff:[[0,0],[21,21],[39,57],[42,60],[68,151]],
  staging:[[0,151],[5,156],[10,161],[20,165]],
  catch:[[0,165],[12,221],[22,335],[27,389],[50,412],[59,415],[64,420]],
  reentry:[[0,79846],[34,80720],[42,80974],[46,81013],[50,81136],[64,81150],[72,81158]]
}
const up=[[0,0,0],[2,0,0],[5,20,.008],[10,104,.106],[18,266,.5],[26,414,1.22],
  [38,694,3.15],[59,1310,9.1],[85,2040,19.8],[120,3490,40],[156,5179,67],[161,5235,70]]
const booster=[[161,5235,70],[165,5170,72],[211,1742,93],[221,1900,95],[246,2020,96],[335,3870,32],
  [372,2700,10],[389,1261,1.98],[397,247,.58],[403,135,.30],[408,60,.15],[412,26,.068],[415,0,.045]]
const ship=[[161,5235,70],[221,7350,97],[335,12676,134],[407,16569,144],[507,26500,173],
  [2101,26442,275],[77618,26434,251],[79350,26853,117],[79846,26732,85],[79938,26432,75],
  [80173,22991,69],[80412,17692,58],[80640,7918,42],[80974,1110,21],[81013,748,16],
  [81136,333,.94],[81140,288,.6],[81145,160,.21],[81149,32,.077],[81150,0,.073]]
const events=[[-2133,'PROP LOAD'],[-1300,'ENGINE CHILL'],[-130,'LOAD COMPLETE'],[-30,'GO FOR LAUNCH'],[-10,'WATER DELUGE'],[-3,'ENGINE START'],
 [0,'IGNITION'],[2,'LIFTOFF'],[21,'ASCENT'],[56,'MAX-Q'],[62,'ASCENT'],[156,'MECO'],[160,'STAGE SEP'],[165,'BOOSTBACK'],
 [221,'COAST'],[270,'DESCENT'],[389,'LANDING BURN'],[412,'CATCH'],[79846,'ENTRY'],[80173,'PEAK HEATING'],[80640,'DESCENT'],
 [80974,'TRANSONIC'],[81013,'SUBSONIC'],[81136,'LANDING BURN'],[81138,'FLIP'],[81143,'APPROACH'],[81150,'SHIP CATCH']]
export function telemetry(act,t){
  if(!clocks[act]) return null
  const met=curve(t,clocks[act])
  const read=series=>[curve(met,series),curve(met,series,2)]
  let event=''
  for(const e of events) if(met>=e[0])event=e[1]
  const bn=met<0?0:met<.34?Math.ceil(33*met/.34):met<156?33:met<165?3:met<211?13:met<221?3:met<389?0:met<397?13:met<415?3:0
  const sn=met<161?0:met<479?6:met<507?3:met<81136?0:met<81145?3:met<81149?2:met<81150?1:0
  return {met,event,bn,sn,b:read(met<161?up:booster),s:read(met<161?up:ship)}
}
// Pad and beach hear ignition. The roadside cut follows the release
// at T+2, when the jet clears the mount and the direct blast reaches it.
export const soundArrival = {pad:26/343,road:2+150/343,beach:5484/343}
