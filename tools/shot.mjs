// 无头 Chrome 截图自测工具。会自己起一个 Vite 开发服务器。
// 用法：
//   node tools/shot.mjs "/?tree=spacex" --out shots/spacex.png --wait 5000
//   （默认 iPhone 横屏 844x390；--size 390x844 测竖屏降级）
//   node tools/shot.mjs "/?skip=1" --size 1440x900 --out shots/hub-desktop.png
//   node tools/shot.mjs "/?tree=spacex&act=launch" --seq 6 --interval 1500 --out shots/launch.png   （输出 launch-0.png … launch-5.png）
//   --eval "window.__debug.goto('liftoff')"  在截图前执行一段 JS
//   --tap 200,700   截图前在该位置点一下（可重复多次）
// 会把页面的 console 报错和未捕获异常打印出来。退出码非 0 表示页面有报错。
import { createServer } from 'vite';
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const path = args[0] && !args[0].startsWith('--') ? args[0] : '/';
function opt(name, def) {
  const i = args.indexOf('--' + name);
  return i >= 0 ? args[i + 1] : def;
}
function opts(name) {
  const out = [];
  args.forEach((a, i) => { if (a === '--' + name) out.push(args[i + 1]); });
  return out;
}
const out = resolve(root, opt('out', 'shots/shot.png'));
const wait = +opt('wait', 4000);
const [w, h] = opt('size', '844x390').split('x').map(Number);
const mobile = Math.min(w, h) < 600;
const seq = +opt('seq', 1);
const interval = +opt('interval', 1000);
const evalJs = opts('eval');
const taps = opts('tap').map((s) => s.split(',').map(Number));

const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const server = await createServer({ root, logLevel: 'error', server: { port: 0, host: '127.0.0.1' } });
await server.listen();
const port = server.httpServer.address().port;
const url = `http://127.0.0.1:${port}${path.startsWith('/') ? path : '/' + path}`;

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: 'new',
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required']
});
let errors = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  if (mobile) {
    await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.50');
  }
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') {
      console.log(`[console.${m.type()}] ${m.text()}`);
      if (m.type() === 'error') errors++;
    }
  });
  page.on('pageerror', (e) => { console.log('[pageerror] ' + e.message); errors++; });
  page.on('requestfailed', (r) => console.log('[requestfailed] ' + r.url() + ' ' + (r.failure() && r.failure().errorText)));

  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  for (const [x, y] of taps) {
    await new Promise((r) => setTimeout(r, 600));
    if (mobile) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
  }
  for (const js of evalJs) {
    try { console.log('[eval] ' + JSON.stringify(await page.evaluate(js))); } catch (e) { console.log('[eval error] ' + e.message); errors++; }
  }
  await new Promise((r) => setTimeout(r, wait));
  mkdirSync(dirname(out), { recursive: true });
  for (let i = 0; i < seq; i++) {
    const file = seq > 1 ? out.replace(/\.png$/, `-${i}.png`) : out;
    await page.screenshot({ path: file });
    console.log('saved ' + file);
    if (i < seq - 1) await new Promise((r) => setTimeout(r, interval));
  }
  const fps = await page.evaluate(() => new Promise((res) => {
    let n = 0; const t0 = performance.now();
    function f() { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else res(n); }
    requestAnimationFrame(f);
  }));
  console.log(`[fps≈${fps}] (无头浏览器，仅供参考)`);
} finally {
  await browser.close();
  await server.close();
}
process.exit(errors ? 1 : 0);
