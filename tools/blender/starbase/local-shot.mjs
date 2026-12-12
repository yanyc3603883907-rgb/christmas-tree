// For local QA hosts where Chrome resets Puppeteer's loopback WebSocket.
// Still run the project's unmodified tools/shot.mjs and the same viewport.
import puppeteer from 'puppeteer-core';
const launch = puppeteer.launch.bind(puppeteer);
puppeteer.launch = options => launch({
  ...options, pipe: true, timeout: 60000, protocolTimeout:300000, waitForInitialPage: false,
  args: [
    ...options.args.filter(a => !a.startsWith('--use-angle=')),
    '--use-angle=swiftshader', '--in-process-gpu', '--single-process', '--disable-gpu-shader-disk-cache'
  ]
});
