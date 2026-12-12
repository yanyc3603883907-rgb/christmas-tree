import puppeteer from 'puppeteer-core'
const launch=puppeteer.launch.bind(puppeteer)
puppeteer.launch=options=>launch({...options,waitForInitialPage:false,dumpio:true,timeout:25000,protocolTimeout:40000,args:[...options.args,'--no-proxy-server','--single-process','--in-process-gpu','--disable-gpu-shader-disk-cache']})
