import './local.mjs'
import puppeteer from 'puppeteer-core'
import {readFileSync} from 'node:fs'
import {extname,resolve,sep} from 'node:path'
import assert from 'node:assert/strict'

const launch=puppeteer.launch.bind(puppeteer)
puppeteer.launch=async options=>{
  const browser=await launch(options),newPage=browser.newPage.bind(browser)
  browser.newPage=async()=>{
    const page=await newPage(),shot=page.screenshot.bind(page)
    // Serve the exact build bytes. Running a second Vite transform over the
    // production chunks (especially Rapier) can time out under SwiftShader.
    const root=resolve('shots/tree-doubao',process.argv[2].split('/')[3])
    const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.woff2':'font/woff2','.jpg':'image/jpeg','.webp':'image/webp','.glb':'model/gltf-binary'}
    if(!/^\.build\d+$/.test(process.argv[2].split('/')[3]))throw Error('Use a local numbered build')
    await page.setRequestInterception(true)
    page.on('request',req=>{
      const u=new URL(req.url())
      if(u.protocol==='data:')return req.continue()
      const file=resolve('.'+u.pathname)
      if(u.hostname!=='127.0.0.1'||!file.startsWith(root+sep))return req.abort()
      try{return req.respond({contentType:mime[extname(file)]||'application/octet-stream',body:readFileSync(file)})}
      catch{return req.abort()}
    })
    page.screenshot=async opt=>{
      const result=await shot(opt)
      const stage=opt.path.split('r3-').pop().split('.')[0]
      if(stage==='polish'){
        await run(page,shot,'hands')
        await page.evaluate(()=>window.__debug.doubao.teleport('sofa'))
        await run(page,shot,'physics')
      }else if(stage==='all'){
        await run(page,shot,'physics')
        await run(page,shot,'final')
      }else await run(page,shot,stage)
      return result
    }
    return page
  }
  return browser
}
export async function run(page,shot,stage){
  const call=(name,...args)=>page.evaluate(([name,args])=>window.__debug.doubao[name](...args),[name,args])
  const status=()=>call('status')
  const step=async(seconds=0)=>{
    await call('advance',seconds)
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
  }
  const take=async(name,s=0)=>{
    await step(s)
    await shot({path:'shots/tree-doubao/r3-'+name+'.png'})
    console.log(name,JSON.stringify(await status()))
  }
  const pointer=(kind,x,y,id=1)=>page.evaluate(([kind,x,y,id])=>{
    document.querySelector('#gl').dispatchEvent(new PointerEvent('pointer'+kind,{pointerType:'touch',pointerId:id,clientX:x,clientY:y,bubbles:true}))
  },[kind,x,y,id])
  await call('freeze')
  const drag=async(dx,dy)=>page.evaluate(([dx,dy])=>{
    for(const [kind,x,y] of [['down',550,205],['move',550+dx,205+dy],['up',550+dx,205+dy]])
      document.querySelector('#gl').dispatchEvent(new PointerEvent('pointer'+kind,{pointerType:'touch',pointerId:4,clientX:x,clientY:y,bubbles:true}))
  },[dx,dy])
  const look=async(x,y,z,yaw,pitch,d=2,fov=43)=>{
    const p=(await status()).position
    await call('angle',yaw,pitch,d,[x-p[0],y-p[1],z-p[2]],fov)
    await step()
  }
  const focus=async(id,...params)=>look(...await call('location',id),...params)
  const tap=async(x,y)=>{
    await pointer('down',x,y)
    await pointer('up',x,y)
  }
  const touch=async(id,verb,yaw=0,pitch=.55,d=1.6)=>{
    await focus(id,yaw,pitch,d)
    const [x,y]=await call('point',id)
    const hit=await call('inspectHit',x,y)
    console.log('touch',id,hit)
    if(!(await status()).held)assert.equal(hit[0],id)
    await tap(x,y)
    await call('advance',.05)
    await call('settle')
    await step(.05)
    if(verb){
      assert.equal((await status()).selected,id)
      await page.evaluate(verb=>{
        const button=Array.from(document.querySelectorAll('#tree-ui button')).find(b=>b.innerText===verb)
        if(!button)throw Error('missing '+verb)
        button.click()
      },verb)
      await step(.65)
      if(verb==='拿起')assert.equal((await status()).held,id)
    }
  }
  if(stage==='eve'||stage==='final'||stage==='table'){
    const choose=async verb=>page.evaluate(verb=>{
      const button=Array.from(document.querySelectorAll('#tree-ui button')).find(b=>b.innerText===verb)
      if(!button)throw Error('missing '+verb)
      button.click()
    },verb)
    const use=async(id,yaw,pitch,d,seconds)=>{
      await focus(id,yaw,pitch,d)
      const [x,y]=await call('point',id)
      const hit=await call('inspectHit',x,y)
      console.log('use',id,hit)
      if(id.startsWith('tag'))assert.ok(hit[1]&&!hit[4]&&hit[5]==null,'missed card '+id)
      await tap(x,y)
      await step(seconds)
      if(id!=='pot'&&(await status()).held)await step(11)
      if(id!=='pot')assert.equal((await status()).held,undefined,id)
    }
    const check=async i=>assert.ok((await status()).done.includes(i),'task '+i)
    if(stage!=='table'){
    await touch('note','看看',-1.57,.05,1.12)
    await take('note')
    await tap(377,154)
    await touch('jug','拿起',.47,.74,1.03)
    await focus('jug',.42,.29,1.56)
    await take('water-jug')
    await use('bowl',.76,.5,1.19,1.72)
    await check(0)
    await look(-2.778,.188,-1.612,.6,.42,1.24)
    await take('cat')
    await touch('note','看看',-1.57,.05,1.21)
    await take('crossed')
    await tap(377,154)
    await touch('under','看看',1.51,.083,.6)
    await focus('sky',1.16,.094,.324)
    await take('under')
    await choose('拿起')
    await step(.8)
    await use('puzzle',.18,1.36,1.12,13)
    await check(1)
    await focus('puzzle',.14,1.34,.99)
    await take('puzzle')
    }
    await touch('pot','加热',-1.34,.69,1.14)
    await focus('pot',-1.34,.545,1.15)
    await take('heat',4.6)
    assert.ok((await status()).hot)
    await touch('mug','拿起',-1.48,.72,.72)
    await use('pot',-1.4,.72,1.15,.32)
    await choose('倒')
    await look(3.925,1.091,-.796,-1.2,.69,1.12)
    await take('pour',2)
    await touch('mallow','拿起',-1.4,.53,.78)
    await use('mug',-1.42,.75,.8,2.2)
    await check(2)
    await focus('mug',-1.16,.85,.635)
    await take('cocoa')
    await touch('mug','喝',-1.2,.64,.78)
    await call('advance',2.5)
    await touch('phone','看看',.08,1.36,.47)
    await focus('phone',.08,1.36,.47)
    await take('count')
    await tap(329,217)
    for(const i of [5,1,4,2,3,0]){
      await touch('gift'+i,'拿起',.14,1.18,1.12)
      await use('tag'+i,Math.PI,1.38,.87,7)
      console.log('gifts',(await status()).placed)
      if(i===1||i===0){
        await look(1.295,.221,-.809,0,1.29,2.17)
        await take('gifts-'+i)
      }
    }
    await check(3)
    if(stage==='table')return
    await touch('sock','拿起',1.1,.64,.91)
    await focus('hook',.14,.21,1.33)
    await tap(422,195)
    for(let i=0;i<52&&(await status()).held;i++)await call('advance',.2)
    await look(.68,1.48,-2.22,.046,.064,3.87,49)
    await take('rest',.52)
    await check(4)
    await look(-1.165,1.02,-2.68,-.06,.039,1.91)
    await take('socks')
    await touch('note','看看',-1.57,.08,1.2)
    await take('done')
    await tap(345,157)
    await focus('tree',-.37,.235,3.6)
    await tap(422,195)
    await call('advance',.1)
    for(let n=0;n<40&&(await status()).action!=='scarf';n++)await call('advance',.24)
    assert.equal((await status()).action,'scarf')
    await call('follow')
    await take('scarf',2.47)
    await take('end',1.39)
    assert.ok((await status()).scarf)
    console.log('audit',await call('audit'))
    await page.setViewport({width:390,height:844,deviceScaleFactor:1,isMobile:true,hasTouch:true})
    await take('portrait')
  }
  if(stage==='carry'||stage==='physics'){
    await touch('pillow','拿起',1.23,.33,.86)
    await call('view',1.57,.19)
    await page.keyboard.down('a')
    await call('advance',.29)
    await page.keyboard.up('a')
    const [x,y,z]=(await status()).position
    await look(x,.89,z,1.08,.26,1.81,48)
    await take('hold-walk')
    for(const [n,a,b] of [[1,.32,.3],[2,-.76,.49]]){
      await look(x,.86,z,a,b,1.26,43)
      await take('contact-'+n)
    }
    await look(-3.51,.503,-.5,2.21,.68,1.7)
    assert.equal((await call('inspectHit',422,195))[5],.503)
    await tap(422,195)
    await step(3)
    assert.ok(Math.abs((await call('location','pillow'))[1]-.72)<.01)
    await focus('pillow',2.43,.55,1.78)
    await take('sofa')
    await focus('pillow',.42,.29,1.13)
    await take('contact-3')
    assert.equal((await status()).held,undefined)
    await touch('pillow','拿起',1.28,.42,1)
    await call('teleport',-.44,1.83)
    await call('view',0,.33)
    await step(.5)
    await drag(102,-32)
    await step(.24)
    await focus('pillow',.08,.37,2.28)
    await take('flick')
    await step(.67)
    await focus('pillow',-1.43,.55,1.85)
    await take('bounce')
    await touch('gift5','拿起',.38,.58)
    await touch('gift1',null,.1,.72)
    await look(1.193,.293,-1.105,-.62,.42,1.59)
    await take('stack')
    await focus('gift1',.82,.21,1.26)
    await take('contact-4')
    await touch('bauble','拿起',-.65,1.13)
    await touch('tree',null,-.68,.23,3.4)
    await focus('bauble',-.92,.18,1.52)
    await take('hung')
    await focus('bauble',-.85,.31,.67)
    await take('contact-5')
    await focus('sock',1.8,.57,1.05)
    await take('contact-6')
  }
  if(stage==='hands'){
    await pointer('down',133,278)
    await pointer('move',103,304)
    await take('stick',.48)
    await pointer('down',662,164,2)
    await pointer('move',542,230,2)
    await take('orbit',.28)
    await pointer('up',542,230,2)
    await pointer('up',103,304)
    const {position:p,heading}=await status()
    await step(.5)
    assert.deepEqual((await status()).position,p)
    await pointer('down',810,355)
    await pointer('move',483,101)
    await pointer('up',483,101)
    await step(.25)
    assert.deepEqual((await status()).position,p)
    assert.equal((await status()).heading,heading)
    await page.keyboard.down('a')
    await step(1)
    await page.keyboard.up('a')
    assert.notDeepEqual((await status()).position,p)
    await pointer('down',538,230)
    await pointer('down',652,230,2)
    await pointer('move',721,230,2)
    await pointer('up',721,230,2)
    await pointer('up',538,230)
    assert.ok((await status()).zoom<.8)
    console.log('audit',await call('audit'))
  }
  if(stage==='original'){
    for(const id of (await call('audit')).culture){
      for(let i=0;i<2;i++){
        await call('act',id,'inspect')
        await call('close')
      }
    }
    assert.equal((await status()).found,15)
    await call('act','cookie','eat')
    await step(3)
    await call('act','book1','read')
    await step(10)
    assert.equal((await status()).reading,true)
    await call('close')
    await call('spill','milk')
    await step(3)
    await call('select','tree')
    await step(14)
    const state=await status()
    console.log('original',state)
    assert.ok(state.scarf&&state.ate&&state.spilled&&state.read&&!state.done.length)
  }
}
