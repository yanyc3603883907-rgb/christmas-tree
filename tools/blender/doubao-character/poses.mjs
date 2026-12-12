/** Fast contact sheet inputs using the same dev server + Puppeteer as tools/shot. */
import {createServer} from 'vite'
import browser from 'puppeteer-core'
import './local-preview.mjs'
import {materialViews} from './checks.mjs'
const server=await createServer({logLevel:'error',configFile:false,cacheDir:'node_modules/.vite-doubao-character',server:{watch:null,hmr:false,port:0,host:'127.0.0.1'}})
await server.listen()
const url='http://127.0.0.1:'+server.httpServer.address().port+'/src/trees/doubao-character/preview.html?'
const b=await browser.launch({headless:'new',executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']})
try {
  const page=await b.newPage()
  page.on('pageerror',e=>{console.error(e);process.exitCode=1})
  page.on('console',m=>{if(m.type()==='error'){console.error(m.text());process.exitCode=1}})
  const final=process.argv[2]==='final'
  const round2=process.argv[2]==='r2'
  const list=round2?materialViews:final?[
    ['full','time=1',844,390,2],
    ['match','time=.4',680,1200,1],
    ['three-quarter','angle=36&time=1',844,390,2],
    ['face','view=face&time=.7&angle=0',1280,800,1],
    ['scarf','view=scarf&time=1&angle=15',1080,720,1],
    ['walk','anim=walk&time=.06&angle=56',844,390,2],
    ['portrait','time=1&quality=low',390,844,2],
    ['turn','view=face&time=3.3&angle=43',1000,700,1],
    ['blink','view=face&time=3.84',900,600,1],
    ['back','time=1&angle=166',900,620,1],
    ['close2','view=face&time=3.84&angle=-22',900,620,1],
    ['side','time=.6&angle=-85',860,620,1]
  ]: ['idle','walk','read_sit','sit_sofa','warm_hands','startle','drink','eat','adjust_scarf','pickup','take_scarf'].map((name,i)=>[
    'pose-'+name,'anim='+name+'&time='+[1,.26,1,1,1,.4,1.2,1.2,1.2,1.3,1.6][i]+'&angle='+[25,77,37,58,26,15,-36,25,15,-68,38][i],640,570,1])
  for(const [file,q,width,height,deviceScaleFactor] of list){
    if(round2&&process.argv.length>3&&!process.argv.slice(3).includes(file))continue
    await page.setViewport({width,height,deviceScaleFactor})
    await page.goto(url+((round2||final)&&!q.includes('quality')?'quality=mid&':'')+q,{waitUntil:'load',timeout:150000})
    const stats=await page.evaluate(async()=>{
      await window.ready
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
      let calls=0,body=0,hair=0
      window.__debug.actor.object3d.traverse(m=>{if(m.isMesh){calls++;const count=m.geometry.index.count/3;if(m.name.startsWith("Hair"))hair+=count;else body+=count}})
      return {calls,body,hair}
    })
    console.log(file,stats)
    if(stats.body>40000||stats.hair>15000||stats.calls===0)throw new Error('Invalid mesh budget')
    await page.screenshot({path:'shots/doubao-character/'+file+'.png'})
  }
  await page.evaluate(()=>{
    const actor=window.__debug.actor
    if(actor.play('missing'))throw new Error('Unknown clip accepted')
    const target=actor.object3d.position.clone().set(1,1.4,2)
    actor.lookAt(target)
    for(const speed of [.45,1.1,0]){
      actor.setWalkSpeed(speed)
      for(let i=0;i<45;i++)actor.update(1/60)
    }
    actor.lookAt(null)
    for(const name of ['pickup','drink','eat','adjust_scarf','take_scarf']){
      if(!actor.play(name))throw new Error(name)
      for(let i=0;i<260;i++)actor.update(1/60)
    }
    actor.object3d.updateMatrixWorld(true)
    actor.object3d.traverse(m=>{
      if(!m.matrixWorld.elements.every(Number.isFinite))throw new Error(m.name)
    })
    actor.dispose()
    actor.dispose()
  })
  console.log('Playback and disposal OK')
}finally{
  await b.close()
  await server.close()
}
