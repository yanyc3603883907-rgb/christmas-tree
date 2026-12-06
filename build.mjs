import * as esbuild from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const marker = '__WISH_TREE_INLINE_BUNDLE__';

const result = await esbuild.build({
  absWorkingDir: root,
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  write: false,
  legalComments: 'none',
  logLevel: 'info'
});

const js = result.outputFiles[0].text
  .replace(/<\/script/gi, '<\\/script')
  .replace(/<!--/g, '<\\!--');

const htmlPath = resolve(root, 'src/index.html');
const html = readFileSync(htmlPath, 'utf8');
if (!html.includes(marker)) {
  throw new Error('src/index.html 缺少 ' + marker + ' 标记');
}
if (html.split(marker).length !== 2) {
  throw new Error(marker + ' 在 src/index.html 中必须只出现一次');
}

// 不能用 String.replace 的字符串替换：压缩后的库代码里若出现 $&、$1 等会被误展开
const out = html.split(marker).join('\n' + js + '\n');
const distDir = resolve(root, 'dist');
mkdirSync(distDir, { recursive: true });
const outPath = resolve(distDir, 'index.html');
writeFileSync(outPath, out, 'utf8');
console.log('wrote', outPath, '(' + out.length + ' bytes)');
