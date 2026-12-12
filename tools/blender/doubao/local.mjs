// Local-only Puppeteer run in a restricted Windows worker with no GPU child process.
import puppeteer from 'puppeteer-core'
const launch=puppeteer.launch.bind(puppeteer)
puppeteer.launch=async options=>{
  if(!/^\/(shots\/tree-doubao\/\.build(?:\d*|-baseline)\/index\.html)?\?tree=doubao/.test(process.argv[2]))throw Error('Local doubao preview only')
  const browser=await launch({...options,headless:true,pipe:true,timeout:300000,protocolTimeout:720000,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--single-process','--in-process-gpu','--disable-gpu-shader-disk-cache','--autoplay-policy=no-user-gesture-required']})
  const newPage=browser.newPage.bind(browser)
  browser.newPage=async()=>{
    const page=await newPage(),goto=page.goto.bind(page),shot=page.screenshot.bind(page)
    await page.evaluateOnNewDocument(()=>{
      const tier=new URLSearchParams(location.search).get('tier')
      if(['low','mid','high'].includes(tier))localStorage.setItem('trees2026.settings.v1',JSON.stringify({quality:tier}))
      document.addEventListener('DOMContentLoaded',()=>{
        const icon=document.createElement('link')
        icon.rel='icon';icon.href='data:,';document.head.append(icon)
      },{once:true})
    })
    page.on('requestfailed',req=>console.log('failed',req.url()))
    page.on('response',res=>{if(res.status()>=400)console.log('response',res.status(),res.url())})
    page.on('console',m=>{if(m.type()==='error')console.log('source',m.location())})
    page.goto=async (...args)=>{
      args[1].timeout=420000
      await goto(...args)
      console.log('loaded')
      if(args[0].includes('lab=character')){
        await page.waitForFunction(()=>window.__debug?.actor?.object3d,{timeout:240000})
        return
      }
      const log=setInterval(()=>page.evaluate(()=>[document.querySelector('.tl-msg')?.innerText,document.querySelector('.tl-bar i')?.style.width,performance.getEntriesByType('resource').slice(-1)[0]?.name]).then(x=>console.log('pending',x)).catch(()=>{}),20000)
      await page.waitForFunction(()=>window.__debug?.doubao?.status().draws,{timeout:630000,polling:1800}).finally(()=>clearInterval(log))
      console.log('ready',await page.evaluate(()=>window.__debug.doubao.status()))
    }
    page.screenshot=async (...args)=>{
      const result=await shot(...args)
      page.screenshot=shot
      if(process.env.DOUBAO_TEST==='tiers'){
        const url=new URL(page.url())
        for(const preset of ['low','high']){
          url.search='?tree=doubao&tier='+preset
          await page.setViewport({width:preset==='low'?844:1280,height:preset==='low'?390:720,deviceScaleFactor:1,isMobile:true,hasTouch:true})
          await page.goto(url.href,{waitUntil:'load'})
          const quality=await page.evaluate(()=>{window.__debug.doubao.freeze();return window.__debug.doubao.status().quality})
          if(quality!==preset)throw Error('Quality did not switch')
          await new Promise(r=>setTimeout(r,2400))
          await shot({path:'shots/tree-doubao/r2-'+preset+'.png'})
        }
      }else if(process.env.DOUBAO_TEST){
        const {checks}=await import('./checks.mjs')
        await checks(page,'shots/tree-doubao')
      }
      return result
    }
    return page
  }
  return browser
}
