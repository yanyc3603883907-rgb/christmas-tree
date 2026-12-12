import {readFile} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
// Add optional follow-up shots in the same test browser to avoid GPU restarts.
// The first capture and server are still handled by tools/shot.mjs.
import puppeteer from 'puppeteer-core'
const launch=puppeteer.launch.bind(puppeteer)
puppeteer.launch=async opts=>{
  const browser=await launch({...opts,headless:true,pipe:true,timeout:180000,protocolTimeout:240000,
    args:['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1','--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--single-process','--in-process-gpu','--disable-gpu-shader-disk-cache','--autoplay-policy=no-user-gesture-required']})
  const newPage=browser.newPage.bind(browser)
  browser.newPage=async()=>{
    const p=await newPage()
    if(process.env.GPT_DIST){
      const dir=resolve('shots/tree-gpt/.ready')
      const mime={'.js':'text/javascript','.json':'application/json','.woff2':'font/woff2','.css':'text/css','.jpg':'image/jpeg','.webp':'image/webp','.html':'text/html;charset=utf-8'}
      await p.setRequestInterception(true)
      p.on('request',async req=>{
        const url=new URL(req.url())
        if(url.hostname!=='127.0.0.1')return req.abort()
        if(url.pathname==='/favicon.ico')return req.respond({status:204})
        const path=resolve(dir,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)))
        if(!path.startsWith(dir+sep))return req.abort()
        try{await req.respond({body:await readFile(path),contentType:mime[extname(path)]})}
        catch{await req.respond({status:404})}
      })
    }
    await p.evaluateOnNewDocument(tier=>{
      if(tier)localStorage.setItem('trees2026.settings.v1',JSON.stringify({quality:tier}))
    },process.env.GPT_QUALITY)
    const nav=p.goto.bind(p)
    p.goto=(url,options)=>nav(url,{...options,timeout:240000,waitUntil:'domcontentloaded'})
    const shot=p.screenshot.bind(p)
    p.screenshot=async options=>{
      await p.waitForFunction(()=>window.__debug?.frame>=0,{timeout:60000})
      await p.evaluate(async()=>{
        await document.fonts.ready
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
      })
      const first=await shot(options)
      if(process.env.GPT_FLOW){
        const summary=await p.evaluate(async()=>{
          const debug=window.__debug
          const frames=async(n=1)=>{for(let i=0;i<n;i++)await new Promise(requestAnimationFrame)}
          const list=[], q=sel=>document.querySelector('.gpt-stage '+sel)
          let id
          window.addEventListener('trees:memento',e=>id=e.detail.memento.id)
          if(debug.scene==='preview'){
            debug.enter()
            for(let i=0;i<620&&debug.scene!=='play';i++)await frames()
            if(debug.scene!=='play')throw Error('enter')
          }else debug.goto('room')
          await frames()
          for(const act of ['circle','sol','luna','terra','astra','triangle','tree','real']){
            q('.suggest button').click()
            for(let i=0;i<420&&debug.state.act!==act;i++)await frames()
            if(debug.state.act!==act)throw Error('unexpected act '+debug.state.act)
            list.push(act)
          }
          for(let i=0;i<640&&!id;i++)await frames()
          if(id!=='yellow-circle')throw Error('missing memento')
          debug.goto('room')
          return {list,id}
        })
        console.log('dialogue test',summary)
              }
      if(process.env.GPT_TOUCH){
        await p.evaluate(()=>{
          window.__debug.goto('room')
          window.inputEvents=[]
          for(const n of ['pointerdown','pointerup','dblclick'])document.addEventListener(n,e=>window.inputEvents.push([e.type,e.target.id,e.isPrimary,e.timeStamp]))
        })
        await p.mouse.click(352,120)
        await p.mouse.click(352,120)
        console.log('input events',await p.evaluate(()=>window.inputEvents))
        await p.waitForFunction(()=>document.querySelector('.gpt-stage img')?.naturalWidth>0,{timeout:13000})
        await shot({path:'shots/tree-gpt/photo.png'})
        await p.evaluate(()=>document.querySelector('.gpt-stage aside button').click())
        async function drag(act,start,end,check){
          const [from,to]=await p.evaluate(async(act,start,end)=>{
            const d=window.__debug
            d.goto(act)
            await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
            const a=d.hit(0,0),b=d.hit(1,1)
            return [start,end].map(v=>[(v[0]-a[0])/(b[0]-a[0]),(v[1]-a[1])/(b[1]-a[1])])
          },act,start,end)
          await p.mouse.move(...from)
          await p.mouse.down();await p.mouse.move(...to,{steps:7});await p.mouse.up()
          const state=await p.evaluate(()=>window.__debug.state)
          console.log('drag test',act,state.angle,state.tilt,state.temp,state.wet,state.lines.length)
          if(!check(state))throw Error(act+' drag')
        }
        await drag('sol',[863,199],[728,199],s=>s.tilt===0)
        await drag('luna',[742,337],[804,262],s=>Math.abs(s.angle)<.08)
        await drag('terra',[550,211],[878,96],s=>s.temp===-5&&s.wet>.75)
        await drag('astra',[215,116],[601,303],s=>s.lines.length>0)
      }
      for(const token of (process.env.GPT_SHOTS||'').split(' ').filter(Boolean)){
        const [key,a]=token.split(':')
        if(key==='portrait'){
          await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true})
          await p.evaluate(()=>document.querySelector('.og-skip')?.click())
        }
        await p.evaluate(async({key,a})=>{
          const dbg=window.__debug
          dbg.goto(key==='portrait'?'luna':key,a?Number(a):undefined)
          if(key==='thinking')document.querySelector('.gpt-stage .thought').click()
          dbg.freeze()
          await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done))))
        },{key,a})
        await shot({path:'shots/tree-gpt/'+key+'.png'})
        console.log('checked',key)
      }
      return first
    }
    return p
  }
  return browser
}

