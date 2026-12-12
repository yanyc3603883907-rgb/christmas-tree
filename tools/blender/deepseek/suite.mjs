import puppeteer from 'puppeteer-core'
import {preview,createServer} from 'vite'
const server=process.env.DEEPSEEK_DEV?await (await createServer({server:{host:'127.0.0.1',port:0}})).listen():await preview({build:{outDir:'shots/tree-deepseek/'+(process.env.BUILD||'build5')},preview:{port:0,host:'127.0.0.1'}})
const url='http://127.0.0.1:'+server.httpServer.address().port+'/?tree=deepseek'
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,timeout:120000,args:['--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
const page=await browser.newPage()
page.on('pageerror',e=>{console.log(e.message);process.exitCode=1})
page.on('console',m=>{if(m.type()==='error'){console.log(m.location().url,m.text().slice(0,900));process.exitCode=1}})
await page.setViewport({width:844,height:390,deviceScaleFactor:+process.env.DPR||1,isMobile:true,hasTouch:true})
await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')
try{
 if(process.env.TIER)await page.evaluateOnNewDocument(q=>localStorage.setItem('trees2026.settings.v1',JSON.stringify({quality:q})),process.env.TIER)
 const previewOnly=process.argv[2]==='preview'
 await page.goto(url+(previewOnly?'&preview=1&time=0':'&act=sun&time=1'),{timeout:120000,waitUntil:'domcontentloaded'})
 await page.waitForFunction(()=>!!window.__debug,{timeout:90000})
 await new Promise(r=>setTimeout(r,1600))
 for(const act of process.argv.slice(2)){
   if(act==='portrait')await page.setViewport({width:390,height:844,deviceScaleFactor:1,isMobile:true,hasTouch:true})
   console.log(act,await page.evaluate(async (a,time)=>{
     if(a==='portrait'||a==='preview')document.getElementById('shell').style.visibility='hidden'
     __debug.goto(a==='portrait'?'dark':a==='preview'?'surface':a)
     __debug.frame(a==='preview'?0:time)
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
     return __debug.stats()
   },act,Number(process.env.FRAME||1.3)))
   await page.screenshot({path:'shots/tree-deepseek/'+(process.env.PREFIX||'')+act+'.png'})
 }
}finally {await browser.close();if(process.env.DEEPSEEK_DEV)await server.close();else server.httpServer.close()}
