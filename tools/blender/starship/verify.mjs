// Reuse a single clean browser for all of the vehicle lab URLs.
import { createServer, preview } from 'vite'
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const root='shots/spacex-vehicle'
mkdirSync(root,{recursive:true})
const built=process.env.VEHICLE_PREVIEW==='1'
const server=built
  ? await preview({logLevel:'error',preview:{port:0,host:'127.0.0.1'}})
  : await createServer({logLevel:'error',server:{port:0,host:'127.0.0.1',hmr:false}})
if(!built) await server.listen()
const base='http://127.0.0.1:'+server.httpServer.address().port+'/?tree=spacex&lab=vehicle&view='
const browser=await puppeteer.launch({
  executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless:'new',args:['--use-angle=d3d11','--enable-gpu','--enable-unsafe-swiftshader']
})
const page=await browser.newPage()
const failures=[]
page.on('console',m=>{
  if (m.type()!=='error') return
  if (m.location().url===new URL('/favicon.ico',base).href) return console.warn('Missing shell favicon',m.text())
  failures.push(m.text())
  console.error(m.text())
})
page.on('pageerror',e=>{failures.push(e.message);console.error(e.message)})
const views=process.argv.slice(2)
try {
  await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.50')
  for(const arg of views){
    const [view,name=view]=arg.split(':')
    const portrait=name.includes('portrait')
    await page.setViewport({width:portrait?390:844,height:portrait?844:390,deviceScaleFactor:2,isMobile:true,hasTouch:true})
    await page.goto(base+view,{timeout:120000})
    await page.waitForFunction(()=>window.__debug?.vehicle?.stats().frame>2,{timeout:80000})
    if(name==='stamp') {
      await page.touchscreen.tap(422,195)
      const hit=await page.evaluate(()=>window.__debug.vehicle.decals.list().at(-1))
      if (hit?.decalId!=='gift') throw new Error('Touch projection failed')
      console.log('Touch hit',hit.part,hit.decalId)
    }
    if(name==='verify')console.log('CHECKS',await page.evaluate(async () => {
  const v = window.__debug.vehicle
  const { parts, decals, decorations } = v
  const ensure = (test,msg) => { if (!test) throw new Error(msg) }
  const fin=parts['booster/gridfin_0'], wing=parts['ship/flap_fwd_L']
  const index=Object.keys(parts)
  const base=index.map(k=>parts[k].position.clone())
  v.setGridFins([.32,-.2,.44])
  v.setFlaps({fwdL:.4,fwdR:-.1,aftL:.25,aftR:-.2})
  ensure(Math.abs(fin.quaternion.w-1)>.001 && Math.abs(wing.quaternion.w-1)>.001,'axis')
  ensure(v.setEngineGimbal(1,.1,.1)&&v.setEngineGimbal(12,.1,.05)&&!v.setEngineGimbal(13,.05,.05),'TVC')
  ensure(v.setEngineGimbal(35,.1,.1)&&!v.setEngineGimbal(36,.1,.1),'RVAC')
  v.openPayloadDoor(1)
  const door=parts['ship/payload_door'], closed=base[index.indexOf(door.name)]
  ensure(door.rotation.x<0 && door.position.z>closed.z && door.position.y>closed.y+door.userData.top-door.userData.base,'inward door')
  const open=door.position.clone()
  v.explode(1)
  v.explode(0)
  ensure(door.position.distanceTo(open)<1e-6,'door stays open after reassembly')
  v.openPayloadDoor(0)
  const height=v.ship.position.y
  v.separate(.6)
  ensure(v.ship.position.y>height,'separation')
  for (const mode of ['radial','axial']) {
    v.explode(1,{mode})
    ensure(wing.position.length()>7,'spread')
    v.explode(0,{mode})
    ensure(index.every((k,i)=>parts[k].position.distanceTo(base[i])<1e-6),'reassembly')
  }
  v.separate(0)
  ensure(Math.abs(v.ship.position.y-height)<1e-6,'rest height')
  v.setGridFins([0,0,0])
  v.setFlaps({fwdL:0,fwdR:0,aftL:0,aftR:0})
  v.openPayloadDoor(0)
  for(const i of [1,12,35])v.setEngineGimbal(i,0,0)
  v.group.updateWorldMatrix(true,true)
  const obj=parts['booster/ring_10']
  const p=obj.localToWorld(obj.position.clone().set(0,0,4.5))
  const n=p.clone().set(0,0,1)
  const ids=decals.ids.map(k=>decals.apply(k,obj,p,n,.91,.2))
  ensure(ids.length===11 && ids.every(Boolean),'art')
  const json=decals.serialize()
  ensure(decals.remove(ids[0])&&decals.list().length===10,'remove')
  ensure(decals.load(json)===11 && decals.load()===11,'reload')
  ensure(decals.load('{')===0 && decals.list().length===11,'bad JSON')
  ids.forEach(id=>decals.remove(id))
  decorations.dress()
  decorations.place('bell',p,n)
  decorations.place('lights',p,n)
  ensure(decorations.count===9,'ornaments')
  decorations.setTwinkle(.2)
  for (const [event,expected] of [['maxq',6],['staging',1],['reentry',0]]) {
    decorations.detach(event)
    for(let i=0;i<153;i++)v.update(.05)
    ensure(decorations.count===expected,event)
  }
  decorations.clear()
  return {parts:index.length,decals:ids.length,events:true,poses:true}
}))
    if(portrait)await page.click('.og-skip')
    await new Promise(r=>setTimeout(r,1200))
    await page.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))))
    console.log(name,JSON.stringify(await page.evaluate(()=>window.__debug.vehicle.stats())))
    await page.screenshot({path:root+'/'+name+'.png'})
  }
} finally {
  await browser.close()
  if(built) server.httpServer.close()
  else await server.close()
}
if(failures.length)process.exitCode=1
