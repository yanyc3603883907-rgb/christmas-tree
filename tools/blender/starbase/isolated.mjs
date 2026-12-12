// Opt-in lab-only bundling for offline QA. The shared entry point can have
// unresolved imports during parallel development. No scene or shader overrides.
import './local-shot.mjs';
import puppeteer from 'puppeteer-core';
import {build} from 'vite';
import {readFileSync} from 'node:fs';

const launch=puppeteer.launch;
puppeteer.launch=async options=>{
  const browser=await launch(options);
  const newPage=browser.newPage.bind(browser);
  browser.newPage=async()=>{
    const page=await newPage();
    const goto=page.goto.bind(page);
    page.goto=async(url,options)=>{
      const {hostname,search,searchParams:params}=new URL(url);
      if(hostname!=='127.0.0.1'||params.get('lab')!=='starbase')return goto(url,options);
      const bundle=await build({configFile:false,logLevel:'error',
        build:{target:'es2020',write:false,rollupOptions:{
          input:'tools/blender/starbase/preview.js',output:{inlineDynamicImports:true}
        }}});
      const js=bundle.output.find(a=>a.type==='chunk').code;
      await goto('data:text/html,<!doctype html>'+search,options);
      const html=readFileSync('index.html','utf8').replace(/<link rel="stylesheet"[^>]*>/,'')
        .replace(/<script type="module"[^>]*><\/script>/,'');
      await page.setContent(html);
      if(params.get('stack')==='vehicle'){
        const data={};
        for(const file of ['starship-lod.glb','steel-1024.webp']){
          const type=file.endsWith('webp')?'image/webp':'model/gltf-binary';
          data['spacex/vehicle/'+file]='data:'+type+';base64,'+readFileSync('public/assets/spacex/vehicle/'+file).toString('base64');
        }
        await page.evaluate(files=>{window.previewFiles=files;},data);
      }
      await page.addStyleTag({content:'html,body,#gl{width:100%;height:100%;margin:0;display:block;overflow:hidden;background:#050507}'});
      await page.addScriptTag({type:'module',content:js});
      await page.waitForFunction(()=>window.__debug?.starbase?.stats().calls,{timeout:90000});
      if(process.env.STARBASE_SEQUENCE){
        const shots=JSON.parse(process.env.STARBASE_SEQUENCE);
        const capture=page.screenshot.bind(page);
        page.screenshot=async args=>{
          const [cam,tod]=shots.shift();
          await page.evaluate(async(name,tod)=>{
            const base=window.__debug.starbase;
            base.setTimeOfDay(tod);
            if(!base.cut(name))throw new Error(name);
            if(window.stepPreview)window.stepPreview();
            else await new Promise(requestAnimationFrame);
          },cam,tod);
          const result=await capture(args);
          const stats=await page.evaluate(()=>{
            const {stats,vehicle}=window.__debug.starbase;
            return {...stats(),vehicle:!!vehicle};
          });
          console.log(cam,tod,stats);
          return result;
        };
      }
    };
    return page;
  };
  return browser;
};
