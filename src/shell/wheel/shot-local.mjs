// Windows 单进程 Edge 下用原版 tools/shot.mjs 检查同一份入口的离线内联构建。
// node --import ./src/shell/wheel/shot-local.mjs tools/shot.mjs ...
import puppeteer from 'puppeteer-core';
import {build} from 'vite';
import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {extname} from 'node:path';
const launch=puppeteer.launch.bind(puppeteer);
puppeteer.launch=async options=>{
  const start=()=>launch({...options,waitForInitialPage:false,pipe:false,timeout:120000,dumpio:false,
    executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    args:[...options.args.filter(arg=>!arg.startsWith('--use-angle=')),'--use-angle=swiftshader','--in-process-gpu','--single-process','--disable-gpu-shader-disk-cache']
  });
  if (process.env.SW_HTTP) return start();
  const dir='shots/shell-wheel/.qa';
  const hub=!!process.env.SW_HUB;
  const file=pathToFileURL(dir+(hub?'/hub.html':'/offline.html'));
  if (!process.env.SW_REUSE) {
  const out=await build({configFile:false,logLevel:'error',build:{
    write:false,copyPublicDir:false,target:'es2020',assetsInlineLimit:5000000,cssCodeSplit:false,
    rollupOptions:{input:hub?'src/shell/wheel/qa-hub.js':'src/main.js',output:{inlineDynamicImports:true}}
  }});
  const js=out.output.find(x=>x.type==='chunk').code;
  const css=readFileSync('src/styles/base.css','utf8')+out.output.find(x=>x.fileName.endsWith('.css')).source;
  const html=readFileSync('index.html','utf8').replace(/<link rel="stylesheet"[^>]+>/,()=>'<style>'+css+'</style>')
    .replace(/<script type="module"[^>]+><\/script>/,()=>'<script type="module">'+js+'</script>');
  console.log('inline build',html.length);
  mkdirSync(dir,{recursive:true});
  writeFileSync(file,html);
  }
  const browser=await start();
  const create=browser.newPage.bind(browser);
  browser.newPage=async()=>{
    const page=await create();
    const goto=page.goto.bind(page);
    // file: 中跨源读取本机纹理、JSON 会失败。仅为测试页面提供同一文件的数据 URL。
    if (!hub) {
      const assets={};
      const mime={'.webp':'image/webp','.bin':'application/octet-stream','.json':'application/json'};
      for (const id of ['claude','gemini']) {
        const source=dir+'/assets/'+id+'/';
        for (const name of readdirSync(source)) {
          const type=mime[extname(name)];
          if (!type) continue;
          assets[id+'/'+name]='data:'+type+';base64,'+readFileSync(source+name).toString('base64');
        }
      }
      await page.evaluateOnNewDocument(files=>{
        const local=url=>files[String(url).split('assets/').pop()] || url;
        const src=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
        Object.defineProperty(HTMLImageElement.prototype,'src',{...src,set(url){src.set.call(this,local(url))}});
        const fetchLocal=window.fetch;
        window.fetch=(req,options)=>{
          const url=req instanceof Request ? req.url : req;
          const data=local(url);
          return fetchLocal(data===url ? req : data,options);
        };
      },assets);
    }
    // file: 入口保留查询串，支持测试本地存档与重载。
    if(process.env.SW_TRACE) {
      await page.evaluateOnNewDocument(()=>{
        for (const k of ['pointerdown','pointerup','pointercancel','click']) document.addEventListener(k,e=>{
          console.log('event',k,e.target.className,e.clientX,e.clientY,innerWidth,innerHeight);
        },true);
      });
      page.on('console',m=>{if(m.text().startsWith('event'))console.log(m.text())});
    }
    page.goto=async url=>{
      console.log('loading shell');
      file.search=new URL(url).search;
      if (process.env.SW_DATA) {
        await goto('data:text/html,<!doctype html><!--'+file.search,{timeout:120000});
        await page.setContent(readFileSync(file,'utf8'),{timeout:120000});
      } else await goto(file.href,{timeout:120000});
      await page.waitForFunction(()=>window.__debug?.wheel,{timeout:60000});
      await page.evaluate(()=>document.fonts.ready);
      console.log('loaded');
    };
    return page;
  };
  return browser;
};

