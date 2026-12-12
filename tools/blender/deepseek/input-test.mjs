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
 await page.evaluateOnNewDocument(()=>{
    localStorage.setItem('trees2026.settings.v1',JSON.stringify({quality:'mid'}))
    window.drops=[]
    window.addEventListener('trees:memento',e=>window.drops.push(e.detail))
 })
 await page.goto(url+'&time=1')
 await page.waitForFunction(()=>!!window.__debug)
 await new Promise(r=>setTimeout(r,1800))
 // Keep down/up in the same browser task so a slow software frame cannot
 // turn a short test tap into a long press.
 await page.evaluate(()=>{
   const c=document.querySelector('canvas')
   for(const type of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(type,
     {pointerId:13,clientX:303,clientY:271,pointerType:'touch',button:0}))
 })
 await new Promise(r=>setTimeout(r,410))
 console.log(await page.evaluate(()=>{
   const scene=window.__debug
   const canvas=document.querySelector('canvas')
   const state={}
   const emit=(type,x=180,id=3)=>canvas.dispatchEvent(new PointerEvent('pointer'+type,{pointerId:id,clientX:x,clientY:142,button:0,pointerType:'touch'}))
   scene.step(.1);state.ping=scene.stats().pulse
   scene.step(5.6);state.afterEcho=scene.stats().pulse
   if(state.ping<=0||state.afterEcho<32)throw Error('pulse timing')
   emit('down');scene.step(1.4);emit('up');state.held=scene.stats().depth
   scene.step(.5);state.hover=scene.stats().depth
   scene.goto('1280')
   emit('down');emit('move',62);emit('up',62)
   scene.step(.3);state.drag=scene.stats().move
   emit('down');emit('up');emit('down');emit('up')
   scene.step(2.6);state.startled=scene.stats().collected;scene.step(2.6);state.off=scene.stats()
   emit('down');emit('down',212,4);emit('up');emit('up',212,4)
   scene.step(1.5);state.on=scene.stats().lamp
   scene.goto('4000')
   scene.frame(56)
   document.querySelector('#tree-ui>div>div:nth-child(2)>div').click()
   return {...state,thought:document.querySelector('#tree-ui').innerText}
 }))
 await new Promise(r=>setTimeout(r,1100))
 await page.screenshot({path:'shots/tree-deepseek/r2/expanded.png'})
 console.log(await page.evaluate(()=>{
   const game=window.__debug
   game.goto('0')
   const canvas=document.querySelector('canvas')
   canvas.dispatchEvent(new PointerEvent('pointerdown',{pointerId:3,clientX:180,clientY:154,button:0}))
   game.step(85)
   canvas.dispatchEvent(new PointerEvent('pointerup',{pointerId:3,clientX:180,clientY:154,button:0}))
   game.step(11)
   return {end:game.stats(),mementos:JSON.stringify(window.drops)}
 }))
 await page.screenshot({path:'shots/tree-deepseek/r2/finish.png'})
}finally{await browser.close();server.httpServer.close()}