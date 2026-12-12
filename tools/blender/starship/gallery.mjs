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
    await page.goto(base+view,{timeout:240000,waitUntil:'domcontentloaded'})
    await page.waitForFunction(()=>window.__debug?.vehicle?.stats().frame>2,{timeout:180000})
    if(portrait)await page.click('.og-skip')
    await new Promise(r=>setTimeout(r,1200))
    await page.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))))
    console.log(name,JSON.stringify(await page.evaluate(()=>window.__debug.vehicle.stats())))
    await page.screenshot({path:root+'/'+name+'.png'})
  }
} finally {
  await browser.close()
  if (built) server.httpServer.close()
  else await server.close()
}
if(failures.length)process.exitCode=1
