import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';
import { build } from 'vite';

// Opt-in local runner for restricted Windows jobs without GPU child processes.
// Render the real VFX lab on a self-contained local document, optionally isolating it from other trees.
const launch = puppeteer.launch.bind(puppeteer);
puppeteer.launch = async opts => {
  const browser = await launch({
    ...opts, waitForInitialPage:false,
    executablePath:process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    args:[...opts.args.filter(a=>!a.startsWith('--use-angle=')), '--use-angle=swiftshader',
      '--in-process-gpu','--single-process','--disable-gpu-shader-disk-cache']
  });
  const newPage=browser.newPage.bind(browser);
  browser.newPage=async()=>{
    const page=await newPage();
    page.setDefaultNavigationTimeout(180000);
    const goto=page.goto.bind(page);
    page.goto=async (url,options)=>{
      const {hostname,search}=new URL(url);
      if(hostname!=='127.0.0.1' || !search.includes('lab=vfx')) return goto(url,options);
      const html=readFileSync('index.html','utf8');
      const css=readFileSync('src/styles/base.css','utf8').replace(/@font-face\s*\{[^}]+\}/g,'');
      const data=readFileSync('public/assets/spacex/vfx/scatter.webp').toString('base64');
      const project=await build({configFile:false,logLevel:'error',build:{
        write:false, target:'es2020', rollupOptions:{input:process.env.VFX_ISOLATE?'tools/blender/vfx/trial.js':'src/main.js', output:{inlineDynamicImports:true}}
      },plugins:[{ name:'inline-local-scatter', transform(code,id) {
        if (id.endsWith('spacex/vfx/smoke.js'))
          return code.replace("ctx.asset('spacex/vfx/scatter.webp')","'data:image/webp;base64,"+data+"'");
      }}]});
      const js=project.output.find(x=>x.type==='chunk').code;
      await goto('data:text/html,<!doctype html><!--'+search,options);
      await page.setContent(html.replace(/<link rel="stylesheet"[^>]+>/,()=>'<style>'+css+'</style>')
        .replace(/<script type="module"[^>]+><\/script>/,()=>'<script type="module">'+js+'</script>'));
      await page.waitForFunction(()=>window.__debug?.vfx,{timeout:180000});
    };
    return page;
  };
  return browser;
};
