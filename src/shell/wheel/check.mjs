// 独立临时浏览器配置，不写入用户的存档。
import {createServer} from 'vite';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
const dir='shots/shell-wheel/';
const hub=!!process.env.SW_HUB;
const offline=!process.env.SW_HTTP && process.execArgv.some(arg=>arg.endsWith('shot-local.mjs'));
const server=offline?null:await createServer({logLevel:'error',server:{host:'127.0.0.1',port:0}});
await server?.listen();
const base=offline?'file:///':'http://127.0.0.1:'+server.httpServer.address().port+'/';
let browser;
const delay=t=>new Promise(r=>setTimeout(r,t));
try {
  browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    timeout:120000,pipe:true,headless:true,args:['--in-process-gpu','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-angle=swiftshader']});
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>{console.log('pageerror',e.message);errors.push(e.message)});
  page.on('console',m=>{if(m.type()==='error'){console.log(m.text());errors.push(m.text())}});
  const state=()=>page.evaluate(()=>window.__debug.wheel.state);
  const settle=async mode=>{
    await page.waitForFunction(w=>window.__debug.wheel.state.settled && window.__debug.wheel.state.mode===w,{timeout:90000},mode);
    const s=await state();
    assert.equal(s.mode,mode,JSON.stringify(s));
    if (mode==='closed') assert.ok(await page.$eval('.sw-panel',el=>el.hidden));
  };
  const shot=async name=>{
    await page.screenshot({path:dir+name+'.png'});
    console.log(name,JSON.stringify(await state()));
  };
  const touch=page.touchscreen;
  const hold=async()=>{
    await touch.touchStart(810,356);
    await settle('wheel');
    assert.ok((await state()).held);
  };
  const release=async(mode='closed')=>{await touch.touchEnd();await settle(mode)};
  const aim=async i=>{
    const a=(i+.5)*Math.PI/12;
    await touch.touchMove(Math.round(844-132*Math.cos(a)),Math.round(390-132*Math.sin(a)));
    const id=['spacex','doubao','claude','gemini','gpt','deepseek'][i];
    await page.waitForFunction(id=>window.__debug.wheel.state.armed && window.__debug.wheel.state.focus===id,{timeout:60000},id);
    assert.equal((await state()).focus,id);
    assert.ok((await state()).armed);
  };
  const mobile={width:844,height:390,isMobile:true,hasTouch:true,deviceScaleFactor:2};
  await page.setViewport(mobile);
  await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 MicroMessenger/8.0.50');
  await page.goto(base+(hub?'?skip=1':'?tree=claude&unlock=all'),{timeout:120000});
  await page.waitForFunction(()=>window.__debug?.wheel);
  await page.evaluate(()=>document.fonts.ready);
  await delay(2900);
  if(hub) {
    await shot('hub');
    await touch.tap(810,356);
    await settle('closed');
    assert.equal(await page.evaluate(()=>localStorage.getItem('trees2026.wheel.selected')),null);
    await shot('edge');
    await hold();
    await shot('wheel');
    for (let i=0;i<6;i++) {
      await aim(i);
      await delay(1050);
      await shot(['in-motion','doubao','claude','gemini','locked','whale'][i]);
    }
    await release();
    assert.equal((await state()).active,undefined);
    await hold();
    await aim(3);
    await touch.touchMove(812,354);
    await page.waitForFunction(()=>!window.__debug.wheel.state.armed);
    assert.equal((await state()).armed,false);
    await release();
    await hold();
    await touch.touchMove(672,218);
    await page.waitForFunction(()=>window.__debug.wheel.state.pull);
    await settle('wheel');
    assert.ok((await state()).pull);
    await shot('pull');
    await release('settings');
    await shot('settings');
    await page.click('[data-tier=low]');
    await page.click('[data-toggle=haptics]');
    assert.equal(await page.$eval('[data-toggle=haptics]',el=>el.getAttribute('aria-checked')),'false');
    await page.$eval('.sw-scroll',el=>{el.scrollTop=el.scrollHeight});
    await delay(300);
    await shot('about');
    await touch.tap(123,175);
    await settle('closed');
    await page.keyboard.press('m');
    await page.keyboard.press('ArrowUp');
    await settle('settings');
    await page.click('.sw-close');
    await settle('closed');
    await page.setViewport({...mobile,width:390,height:844});
    await delay(1200);
    await shot('portrait-hub');
    await touch.touchStart(356,810);
    await touch.touchMove(300,727);
    await settle('wheel');
    await delay(900);
    await shot('portrait');
    await touch.touchMove(207,661);
    await release('settings');
    await shot('portrait-settings');
    await page.keyboard.press('Escape');
    await settle('closed');
    await page.evaluate(()=>{
      localStorage.setItem('trees2026.progress.v1',JSON.stringify({mementos:{spacex:{},gemini:{},doubao:{}}}));
      localStorage.removeItem('trees2026.settings.v1');
    });
    await page.setViewport({width:1440,height:900,isMobile:false,hasTouch:false,deviceScaleFactor:1});
    await page.goto(base+'?skip=1&unlock=all');
    await delay(7900);
    await shot('desktop');
    await page.mouse.move(1406,866);
    await page.mouse.down();
    await page.mouse.move(1318,850);
    await settle('wheel');
    await delay(1000);
    assert.equal((await state()).focus,'doubao');
    await shot('desktop-wheel');
    await page.mouse.move(1221,678);
    await page.mouse.up();
    await settle('settings');
    await shot('desktop-settings');
    await page.keyboard.press('Escape');
    await settle('closed');
    await page.keyboard.press('m');
    await page.keyboard.press('ArrowRight');
    await settle('wheel');
    await page.mouse.wheel({deltaY:100});
    await delay(500);
    assert.equal((await state()).focus,'claude');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await delay(1200);
    await shot('unlocked');
    await page.keyboard.press('Enter');
    await settle('closed');
    assert.equal((await state()).active,'gpt');
  } else {
    await page.waitForFunction(()=>!document.querySelector('.st-layers')?.childElementCount,{timeout:90000});
    await shot('game');
    assert.equal(await page.$eval('.sw-dot',el=>getComputedStyle(el).opacity),'0');
    await hold();
    await aim(2);
    await release();
    assert.equal((await state()).active,'claude');
    await hold();
    await aim(3);
    await page.waitForFunction(()=>document.querySelector('.st-layer:last-child')?.style.opacity==='1');
    await delay(1200);
    await shot('game-held');
    await release();
    await page.waitForFunction(()=>window.__debug.wheel.state.active==='gemini',{timeout:30000});
    await page.waitForFunction(()=>!document.querySelector('.st-layers')?.childElementCount,{timeout:90000});
    await delay(700);
    await shot('game-switched');
    if (await page.$('.st-hint.on')) {
      await touch.tap(400,190);
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('.sw-dot')).opacity==='0');
      await delay(1600);
      await shot('game-play');
    }
  }
  assert.equal(await page.evaluate(()=>localStorage.getItem('trees2026.wheel.selected')),'1');
  await page.evaluate(()=>window.__debug.wheel.destroy());
  assert.equal(await page.$('.sw-shell'),null);
  assert.deepEqual(errors,[]);
  console.log('OK');
} finally {
  await browser?.close();
  await server?.close();
}
