// Genera con Chromium (Playwright): immagine social OG, favicon, screenshot del prototipo IPM.
// Uso: avvia un server statico sulla radice (es. npx http-server -p 8080) e poi
//      node _src/tools/media.mjs http://localhost:8080
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // preinstallato globalmente
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const base = process.argv[2] || 'http://localhost:8080';
const browser = await chromium.launch();

const mark = (s) => `<svg viewBox="0 0 64 64" width="${s}" height="${s}"><rect width="64" height="64" rx="16" fill="#050505"/><path d="M14 46 26.5 16h3L42 46" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.5 35h17" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>`;
writeFileSync(join(root, 'favicon.svg'), mark(64).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));

const shot = async (html, w, h, file, type = 'png') => {
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + '/404.html');
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(root, file), type, ...(type === 'jpeg' ? { quality: 88 } : {}), omitBackground: type === 'png' });
  await p.close();
};
const fonts = `<style>@font-face{font-family:IT;font-weight:100 900;src:url(${base}/assets/fonts/inter-tight-latin-wght-normal.woff2)}@font-face{font-family:JB;src:url(${base}/assets/fonts/jetbrains-mono-latin-500-normal.woff2)}html,body{margin:0}</style>`;

await shot(`${fonts}<div style="width:180px;height:180px">${mark(180).replace('rx="16"', 'rx="0"')}</div>`, 180, 180, 'apple-touch-icon.png');
await shot(`${fonts}<div style="width:32px;height:32px">${mark(32)}</div>`, 32, 32, '_src/tools/favicon-32.png');

await shot(`${fonts}<div style="width:1200px;height:630px;background:#050505;color:#F3EFE8;font-family:IT;position:relative;overflow:hidden">
  ${[1, .72, .5, .33, .2, .11].map((z) => `<div style="position:absolute;left:${930 - 260 * z}px;top:${315 - 462 * z}px;width:${520 * z}px;height:${924 * z}px;border:1.5px solid #F3EFE8;opacity:${(1.15 - z).toFixed(2)};box-shadow:-3px 0 0 #FF4B3E,3px 0 0 #6B8CFF"></div>`).join('')}
  <div style="position:absolute;left:926px;top:286px;width:8px;height:58px;background:#F3EFE8"></div>
  <div style="position:absolute;left:72px;top:64px;font-size:28px;font-weight:600;letter-spacing:-.02em">Andrea Sironi</div>
  <div style="position:absolute;left:68px;bottom:120px;font-size:128px;line-height:.86;font-weight:620;letter-spacing:-.055em;width:620px">A different point of view.</div>
  <div style="position:absolute;left:72px;bottom:60px;font-size:24px;color:#CECBC5">Art Direction &amp; Visual Communication</div>
</div>`, 1200, 630, 'og/andrea-sironi.jpg', 'jpeg');

if (process.argv.includes('--solo-marchio')) { await browser.close(); process.exit(0); }
// Screenshot reale della homepage del prototipo IPM (lavoro di Andrea, nello stesso repository).
const p = await browser.newPage({ viewport: { width: 600, height: 750 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
await p.goto(base + '/ipm-multiservice/', { waitUntil: 'networkidle' });
await p.addStyleTag({ content: '.ph-tag{display:none!important}' }); // nasconde le note interne del prototipo
await p.waitForTimeout(1500);
await p.screenshot({ path: join(root, 'img/ipm-multiservice-prototipo.jpg'), type: 'jpeg', quality: 82 });
await browser.close();
console.log('ok');
