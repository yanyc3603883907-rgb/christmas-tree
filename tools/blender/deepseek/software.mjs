// Optional preload for the headless Windows renderer. Only changes Puppeteer launch options.
import puppeteer from 'puppeteer-core'
const launch=puppeteer.launch.bind(puppeteer)
puppeteer.launch=({args=[],...options})=>launch({...options,pipe:true,
 args:[...args.filter(a=>!a.startsWith('--use-angle=')), '--use-angle=swiftshader','--in-process-gpu','--single-process','--no-sandbox','--disable-gpu-sandbox']})
