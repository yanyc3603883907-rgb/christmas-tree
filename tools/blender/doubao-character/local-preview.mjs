/** Optional local launcher for environments where a GPU subprocess fails to start.
 * node --import ./tools/blender/doubao-character/local-preview.mjs tools/shot.mjs ...
 */
import chromium from 'puppeteer-core'
const launch=chromium.launch.bind(chromium)
chromium.launch=async options=>{
  const b=await launch({...options,pipe:true,args:[
  ...options.args.filter(a=>!a.startsWith('--use-angle=')),
  '--use-angle=swiftshader','--disable-background-networking','--disable-gpu-shader-disk-cache',
  ...(process.env.DOUBAO_LOCAL_TEST==='1'?['--no-sandbox']:[])
]})
  // Allow a cold Vite dependency scan on a shared disk.
  const newPage=b.newPage.bind(b)
  b.newPage=async ()=>{
    const page=await newPage()
    const goto=page.goto.bind(page)
    page.goto=(url,opts)=>goto(url,{...opts,timeout:180000})
    return page
  }
  return b
}
