/** Fast contact sheet inputs using the same dev server + Puppeteer as tools/shot. */
import {createServer} from 'vite'
import browser from 'puppeteer-core'
import './local-preview.mjs'
const server=await createServer({logLevel:'error',configFile:false,cacheDir:'node_modules/.vite-doubao-character',server:{watch:null,hmr:false,port:0,host:'127.0.0.1'}})
await server.listen()
const url='http://127.0.0.1:'+server.httpServer.address().port+'/?tree=doubao'
const b=await browser.launch({headless:'new',executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']})
try {
  const page=await b.newPage()
  page.on('pageerror',e=>{console.error(e);process.exitCode=1})
  page.on('console',m=>{if(m.type()==='error'){console.error(m.text());process.exitCode=1}})
  page.on('response',r=>{if(!r.ok()&&r.status()!==304)console.log('http',r.status(),r.url())})
  await page.setViewport({width:844,height:390,deviceScaleFactor:1.5,isMobile:true,hasTouch:true})
  await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.50')
  await page.goto(url,{waitUntil:'load',timeout:180000})
  await page.waitForFunction(()=>window.__debug?.doubao?.status().draws>0,{timeout:180000})
  console.log(await page.evaluate(()=>{
    const d=window.__debug.doubao
    d.freeze(true)
    d.act('tree','scarf')
    d.advance(10.8)
    d.teleport('sofa')
    d.angle(-.02,.07,2.43,[.355,1.005,0],34)
    return d.status()
  }))
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
  await new Promise(r=>setTimeout(r,3600))
  await page.screenshot({path:'shots/doubao-character/room-mid-r2.png'})
  console.log(await page.evaluate(()=>window.__debug.doubao.status()))
}finally{
  await b.close()
  await server.close()
}
