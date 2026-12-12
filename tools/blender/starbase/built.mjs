// Exercise the production shell and its real dynamic imports when Chromium
// cannot reach Vite on loopback. Only serve files inside the lab build output.
import './local-shot.mjs';
import puppeteer from 'puppeteer-core';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';

const root=resolve('shots/spacex-starbase/.build');
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html;charset=utf-8',
  '.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.jpg':'image/jpeg',
  '.png':'image/png','.webp':'image/webp','.json':'application/json','.glb':'model/gltf-binary'};
const launch=puppeteer.launch;
puppeteer.launch=async options=>{
  const browser=await launch(options),open=browser.newPage.bind(browser);
  browser.newPage=async()=>{
    const page=await open();
    await page.setRequestInterception(true);
    page.on('request',async req=>{
      const url=new URL(req.url());
      if(url.hostname!=='starbase.invalid')return req.abort();
      const name=decodeURIComponent(url.pathname.slice(1))||'index.html';
      const file=resolve(root,name);
      if(!file.startsWith(root+sep))return req.abort();
      if(name==='favicon.ico')return req.respond({status:204});
      let body;
      try{body=await readFile(file);}catch{return req.respond({status:404});}
      await req.respond({status:200,headers:{'Access-Control-Allow-Origin':'*'},contentType:types[extname(file)]||'application/octet-stream',body});
    });
    const go=page.goto.bind(page);
    page.goto=async(url,options)=>{
      const response=await go('data:text/html,<!doctype html>'+new URL(url).search,options);
      const html=await readFile(resolve(root,'index.html'),'utf8');
      await page.setContent(html.replace('<head>','<head><base href="https://starbase.invalid/">'));
      await page.waitForFunction(()=>window.__debug?.starbase?.stats().calls,{timeout:120000,polling:350});
      return response;
    };
    return page;
  };
  return browser;
};
