// Opt-in only for a disposable Chrome profile INSIDE an isolated runner.
// Restrict this fallback to the local Vite instance and software WebGL.
import puppeteer from 'puppeteer-core'
const launch = puppeteer.launch.bind(puppeteer)
puppeteer.launch = options => launch({
  ...options, pipe: true, timeout: 120000, protocolTimeout: 150000,
  args: [...options.args.filter(arg => !arg.startsWith('--use-angle=')),
    '--use-angle=swiftshader','--no-sandbox','--disable-gpu-shader-disk-cache',
    '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']
})

const start=puppeteer.launch
puppeteer.launch=async opts=>{
  const browser = await start(opts)
  const newPage=browser.newPage.bind(browser)
  browser.newPage=async (...args)=>{
    const page=await newPage(...args)
    // Several local Vite tasks can cold-start at once on the build machine.
    // Only extend the navigation deadline for loopback pages.
    const navigate=page.goto.bind(page)
    page.goto=(url,options={})=>navigate(url,new URL(url).hostname==='127.0.0.1'
      ? {...options,timeout:Math.max(240000,options.timeout||0)} : options)
    page.on('response', r=>{ if(r.status()>=400)console.log('[HTTP]',r.status(),r.url()) })
    return page
  }
  return browser
}
