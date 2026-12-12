import puppeteer from 'puppeteer-core'
import {preview} from 'vite'
const server=await preview({build:{outDir:'shots/tree-deepseek/'+(process.env.BUILD||'build5')},preview:{port:0,host:'127.0.0.1'}})
const url='http://127.0.0.1:'+server.httpServer.address().port+'/?tree=deepseek'
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,timeout:120000,args:['--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
const page=await browser.newPage()
page.on('pageerror',e=>{console.log(e.message);process.exitCode=1})
page.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,900));process.exitCode=1}})
await page.setViewport({width:844,height:390,deviceScaleFactor:+process.env.DPR||1,isMobile:true,hasTouch:true})
await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')

try{
 await page.evaluateOnNewDocument(()=>localStorage.setItem('trees2026.settings.v1',JSON.stringify({quality:'low'})))
 await page.goto(url+'&preview=1')
 await page.waitForFunction(()=>window.__debug?.stats().calls>0,{timeout:90000})
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,1600)))))
 console.log('standby',await page.evaluate(()=>__debug.stats()))
 await page.touchscreen.tap(398,214)
 await page.waitForFunction(()=>__debug.stats().entry>0,{timeout:30000})
 console.log('entry started',await page.evaluate(()=>__debug.stats()))
 await page.waitForFunction(()=>__debug.stats().entry>=1,{timeout:210000})
 console.log('entered',await page.evaluate(()=>__debug.stats()))
 await page.screenshot({path:'shots/tree-deepseek/r2/low.png'})
}finally {await browser.close();server.httpServer.close()}