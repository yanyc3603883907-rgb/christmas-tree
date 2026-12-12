// 切树泄漏测试：反复在几棵树之间切换，记录每次进入同一棵树时的 GPU 资源数量。
// 用法：node tools/leaktest.mjs [轮数=3] [树id,逗号分隔]
import { createServer, build, preview } from 'vite';
import puppeteer from 'puppeteer-core';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const rounds = +(process.argv[2] || 3);
const ids = (process.argv[3] || 'spacex,doubao,claude,gemini').split(',');

// 用打包后的版本测，避免开发服务器热更新刷新页面，加载时间也更接近线上
const usePreview = process.env.DEV !== '1';
let server, port;
if (usePreview) {
  await build({ root, logLevel: 'error' });
  server = await preview({ root, logLevel: 'error', preview: { port: 0, host: '127.0.0.1' } });
  port = server.httpServer.address().port;
} else {
  server = await createServer({ root, logLevel: 'error', server: { port: 0, host: '127.0.0.1' } });
  await server.listen();
  port = server.httpServer.address().port;
}
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  protocolTimeout: 900000,
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--enable-precise-memory-info', '--js-flags=--expose-gc']
});
const page = await browser.newPage();
await page.setViewport({ width: 844, height: 390, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`http://127.0.0.1:${port}/?skip=1`, { waitUntil: 'load', timeout: 60000 });

const rows = [];
for (let r = 0; r < rounds; r++) {
  for (const id of ids) {
    const t0 = Date.now();
    const res = await page.evaluate(async (id) => {
      const s = window.__debug && window.__debug.shell;
      if (!s) return { err: 'no debug' };
      s.select(id);
      const start = performance.now();
      while (performance.now() - start < 90000) {
        const a = s.active();
        if (a && a.id === id) break;
        await new Promise((r) => setTimeout(r, 250));
      }
      await new Promise((r) => setTimeout(r, 3000));
      if (window.gc) window.gc();
      return s.memory();
    }, id);
    rows.push({ round: r, id, ms: Date.now() - t0, ...res });
    console.log(`round ${r} ${id.padEnd(8)} load ${String(Date.now() - t0).padStart(6)}ms  geo ${res.geometries}  tex ${res.textures}  prog ${res.programs}  calls ${res.calls}  tris ${res.triangles}  heap ${res.heapMB}MB`);
  }
}
// 同一棵树在第一轮与最后一轮的差值
console.log('\n== 增长（最后一轮 - 第一轮）==');
for (const id of ids) {
  const a = rows.find((x) => x.id === id && x.round === 0);
  const b = rows.filter((x) => x.id === id).pop();
  console.log(`${id.padEnd(8)} geo ${b.geometries - a.geometries}  tex ${b.textures - a.textures}  heap ${b.heapMB - a.heapMB}MB`);
}
if (errors.length) console.log('\npage errors:\n' + errors.slice(0, 10).join('\n'));
await browser.close();
await (server.close ? server.close() : new Promise((r) => server.httpServer.close(r)));
