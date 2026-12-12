// node --import ./tools/blender/doubao/local.mjs tools/shot.mjs '/?tree=doubao' ...
// DOUBAO_TEST=series requests additional frames from the same browser process.
import {setTimeout as sleep} from 'node:timers/promises'
export async function checks(page,dir){
  if(['final','series'].includes(process.env.DOUBAO_TEST)||process.env.DOUBAO_TEST.startsWith('stage'))return (await import('./round2.mjs')).run(page,dir,process.env.DOUBAO_TEST)
  const snapshot=async(name,setup)=>{
    if(setup)await page.evaluate(setup)
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>done())))
    await sleep(450)
    await page.screenshot({path:dir+'/'+name+'.png'})
    console.log(name,await page.evaluate(()=>window.__debug.doubao.status()))
  }
  if(process.env.DOUBAO_TEST==='focus'){
    await snapshot('rehearsal-cocoa',()=>{const d=window.__debug.doubao;d.freeze();d.select('cocoa');d.advance(2);d.spill('cocoa');d.advance(.93)})
    await snapshot('rehearsal-kitchen',()=>{const d=window.__debug.doubao;d.teleport('kitchen');d.act('drawer','open');d.advance(2)})
    return
  }
  const at=await page.evaluate(()=>{
    const d=window.__debug.doubao
    d.freeze()
    return Object.fromEntries(['cocoa','cookie','book1','tree','fire','sofa','fridge','gift1'].map(id=>{
      const pt=d.point(id)
      return [id,[...pt.map(Math.round),d.pick(...pt)]]
    }))
  })
  console.log('hit test',JSON.stringify(at))
  if(process.env.DOUBAO_TEST==='short'){
    await snapshot('round2-kitchen',()=>{const d=window.__debug.doubao;d.teleport('kitchen');d.advance(.3)})
    await snapshot('round2-book',()=>{const d=window.__debug.doubao;d.act('book3','read');d.advance(1)})
    await page.evaluate(()=>{const d=window.__debug.doubao;d.close();d.teleport('sofa')})
  }
  await snapshot('walk',()=>{const d=window.__debug.doubao;d.walk(.32,-1.6);d.advance(.38)})
  await page.evaluate(()=>{const d=window.__debug.doubao;d.teleport('sofa');d.advance(.02)})
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>done())))
  const xy=await page.evaluate(()=>window.__debug.doubao.point('cookie'))
  await page.touchscreen.tap(...xy.map(Math.round))
  await snapshot('actions',()=>{const d=window.__debug.doubao;d.advance(3);if(d.status().selected!=='cookie')throw Error('touch failed')})
  await page.tap('#tree-ui button')
  await snapshot('cookie',()=>{const d=window.__debug.doubao;d.advance(.846);if(!d.status().ate)throw Error('eat failed')})
  await snapshot('cocoa',()=>{const d=window.__debug.doubao;d.advance(1.7);d.select('cocoa');d.advance(2);d.spill('cocoa');d.advance(1.05)})
  await snapshot('shelf',()=>{const d=window.__debug.doubao;d.advance(1.8);d.select('book1');d.advance(7)})
  await snapshot('book',()=>{const d=window.__debug.doubao;d.act('book1','read');d.advance(.81)})
  await page.touchscreen.touchStart(576,188)
  await page.touchscreen.touchMove(310,179)
  await page.touchscreen.touchEnd()
  await page.evaluate(()=>{if(window.__debug.doubao.status().page!==1)throw Error('Page turn failed')})
  await snapshot('scarf',()=>{const d=window.__debug.doubao;d.close();d.select('tree');for(let i=0;i<120&&d.status().action!=='scarf';i++)d.advance(.1);d.advance(2.36);if(!d.status().scarf)throw Error('Scarf missing')})
  await snapshot('dinner',()=>{const d=window.__debug.doubao;d.advance(4);d.select('lemon');d.advance(7)
    const s=d.status()
    if(s.selected!=='lemon'||s.position[0]<2.5)throw Error('Lemon unreachable')
  })
  await page.evaluate(()=>{
    const d=window.__debug.doubao
    d.advance(4)
    d.act('volume4','read');d.advance(1)
    if(!d.status().reading||d.status().bodies>60)throw Error('Slim book')
    d.close()
    for(const id of ['milk','cola','lemon','wine']){
      d.spill(id);d.advance(2.1)
      if(!d.status().empty.includes(id))throw Error(id+' spill failed')
    }
    for(const id of ['ginger','orange','pie','potato','bread']){
      d.act(id,'eat');d.advance(2.2)
      if(!d.status().finished.includes(id))throw Error(id+' food failed')
    }
    console.log('interaction checks completed')
  })
  await snapshot('kitchen',()=>{const d=window.__debug.doubao;d.advance(3);d.teleport('kitchen');d.act('fridge','open');d.advance(1.32);d.act('drawer','open');d.advance(1.45)})
  await snapshot('television',()=>{const d=window.__debug.doubao;d.teleport(-.62,1.65);d.view(3.013,.16,.96)})
  await page.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true})
  await page.evaluate(()=>document.querySelector('.og-skip')?.click())
  await snapshot('portrait',()=>{const d=window.__debug.doubao;d.teleport('sofa');d.advance(.62)})
}
