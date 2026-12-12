// Local shot.mjs compatibility for a Windows environment without GPU subprocess support.
// Use only for this local application. Does not alter the shared tool or runtime.
import puppeteer from 'puppeteer-core'
const launch=puppeteer.launch.bind(puppeteer)
puppeteer.launch=options=>launch({...options,headless:true,pipe:true,timeout:60000,args:[
  '--use-angle=swiftshader','--enable-unsafe-swiftshader','--single-process','--in-process-gpu','--disable-gpu-shader-disk-cache','--autoplay-policy=no-user-gesture-required'
]})
