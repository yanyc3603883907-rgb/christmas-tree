import {setTimeout as sleep} from 'node:timers/promises'
export async function run(page,dir,stage){
  await page.evaluate(()=>window.__debug.doubao.freeze())
  async function frame(name,id,act,time,view){
    const result=await page.evaluate(({id,act,time,view})=>{
      const d=window.__debug.doubao
      if(id){
        d.teleport('sofa')
        d.select(id)
        for(let i=0;i<200&&d.status().walking;i++)d.advance(.075)
        if(act)d.act(id,act)
        for(let i=0;i<200&&d.status().walking;i++)d.advance(.075)
      }
      if(view)d.angle(...view)
      d.advance(time)
      const s=d.status()
      return [s.position,s.action,s.selected,s.draws,s.scarf]
    },{id,act,time,view})
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
    await sleep(150)
    await page.screenshot({path:dir+'/'+stage+'-'+name+'.png'})
    console.log(name,result)
  }
  if(stage==='stage2'){
    await frame('drink','cocoa','drink',1.26)
    await frame('read','book1','read',1.16)
    await frame('warm','fire','warm',1.15)
    await frame('scarf','tree','scarf',1.51)
    return
  }
  console.log('route check',await page.evaluate(()=>window.__debug.doubao.audit()))
  if(stage==='stage5'){
    for(const id of ['caps','laundry','snow','tower']){
      await frame(id,id,'inspect',1.25)
      const hit=await page.evaluate(id=>{
        const d=window.__debug.doubao
        return d.pick(...d.point(id))
      },id)
      console.log('inspect hit',id,hit)
    }
    return
  }
  await page.evaluate(()=>window.__debug.doubao.walk(1.24,.694))
  await frame('walk',null,null,.56)
  await frame('drink','cocoa','drink',1.26)
  await frame('01-cup',null,null,0,[-2.46,.16,.85,[-.187,1.175,0],32])
  await frame('02-rim',null,null,.13,[-.22,.38,.845,[-.17,1.18,.024],31])
  await frame('eat','cookie','eat',1.07)
  await frame('03-cookie',null,null,0,[-2.64,.02,.756,[-.168,1.165,.034],34])
  await page.evaluate(()=>window.__debug.doubao.advance(2))
  await frame('read','book1','read',1.16)
  await frame('04-book',null,null,0,[2.66,.59,.87,[.056,.605,0],37])
  await frame('pages',null,null,1.18)
  await page.evaluate(()=>{const d=window.__debug.doubao;d.turn(1);if(d.status().page!==1)throw Error('page')})
  await frame('sit','sofa','sit',1.4)
  await frame('05-seat',null,null,0,[.28,.082,1.61,[-.17,.416,0],36])
  await frame('warm','fire','warm',1.15)
  await frame('06-hearth',null,null,0,[1.73,.37,1.48,[0,1.08,-.284],42])
  await frame('postcard','postcard','inspect',1.01)
  await frame('ponies','ponies','inspect',1.01)
  await frame('ticket','epic','inspect',1.01)
  await frame('album','album','inspect',2.35)
  await frame('receipt','receipt','inspect',2.5)
  await frame('phone','phone','inspect',1.25)
  if(stage==='final')for(const id of ['caps','tower','snow','spelling','soup','recipe','forecast','sleeve','laundry'])
    await frame(id,id,'inspect',1.2)
  await frame('spill','milk','knock',1.65)
  await page.evaluate(()=>{
    const d=window.__debug.doubao
    d.teleport('sofa');d.select('tree')
    for(let i=0;i<160&&d.status().action!=='scarf';i++)d.advance(.05)
    if(d.status().action!=='scarf')throw Error(JSON.stringify(d.status()))
  })
  await frame('scarf',null,null,1.42)
  await frame('07-wrap',null,null,1.1,[-2.57,.058,1.4,[.164,1.137,-.167],36])
  await frame('worn',null,null,1.35,[-.32,.08,1.91,[0,1.076,0],39])
  await page.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true})
  await page.evaluate(()=>{document.querySelector('.og-skip')?.click();window.__debug.doubao.teleport('sofa')})
  await frame('portrait',null,null,.66)
}
