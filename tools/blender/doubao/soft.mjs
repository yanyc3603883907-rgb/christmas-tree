import puppeteer from 'puppeteer-core'
const launch=puppeteer.launch.bind(puppeteer)
puppeteer.launch=async options=>{
  const browser=await launch({...options,dumpio:true,timeout:34000,protocolTimeout:48000,args:[...options.args.filter(o=>!o.startsWith('--use-angle')),'--single-process','--in-process-gpu','--use-angle=swiftshader','--disable-gpu-shader-disk-cache']})
  console.log('attached')
  return browser
}
