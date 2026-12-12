import './offline.mjs';
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
const browser=await puppeteer.launch({headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage();
  page.on('pageerror',e=>{console.error(e);process.exitCode=1;});
  page.on('console',m=>{if(m.type()==='error'){console.error(m.text());process.exitCode=1;}});
  const dir=process.argv.includes('--r3')?'shots/spacex-vfx/r3':'shots/spacex-vfx';
  mkdirSync(dir,{recursive:true});
  const portrait=process.argv.includes('--portrait');
  await page.setViewport({width:portrait?390:844,height:portrait?844:390,isMobile:true,hasTouch:true,deviceScaleFactor:2});
  const quality=process.env.VFX_QUALITY||'high';
  await page.goto('http://127.0.0.1/?tree=spacex&lab=vfx&fx=venting&t=0&quality='+quality+'&view='+(process.env.VFX_VIEW||''));
  for(const entry of process.argv.slice(2).filter(x=>!x.startsWith('--'))){
    const [out,fx,value,lighting,view]=entry.split('/');
    if(out==='reference'){
      await page.evaluate(()=>window.__trial.params.set('view','reference'));
      continue;
    }
    await page.evaluate((fx,t,lighting,view)=>{
      if(lighting) window.__trial.params.set('lighting',lighting);
      if(view) window.__trial.params.set('view',view);
      window.__debug.vfx.goto(fx,t);
    },fx,+value,lighting,view);
    await page.waitForFunction(()=>window.__debug.vfx.ready,{timeout:90000});
    await page.screenshot({path:dir+'/'+out+'.png'});
    console.log(out);
  }
  await page.evaluate(()=>window.__trial?.lab.dispose());
}finally{await browser.close();}
