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
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

const mark = (s) => `<svg viewBox="0 0 64 64" width="${s}" height="${s}"><rect width="64" height="64" rx="15" fill="#1230FF"/><path d="M19 11v39l10.400-9.600 6.900 15.400 7.700-3.400-6.900-15.200 14.100-1.100z" fill="#fff"/></svg>`;
writeFileSync(join(root, 'favicon.svg'), mark(64).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));

const shot = async (html, w, h, file, type = 'png') => {
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + '/404.html');
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(root, file), type, ...(type === 'jpeg' ? { quality: 88 } : {}), omitBackground: type === 'png' });
  await p.close();
};
const fonts = `<style>@font-face{font-family:IT;font-weight:100 900;src:url(${base}/assets/fonts/inter-tight-latin-wght-normal.woff2)}@font-face{font-family:JB;src:url(${base}/assets/fonts/jetbrains-mono-latin-500-normal.woff2)}html,body{margin:0}</style>`;

await shot(`${fonts}<div style="width:180px;height:180px">${mark(180).replace('rx="15"', 'rx="0"')}</div>`, 180, 180, 'apple-touch-icon.png');
await shot(`${fonts}<div style="width:32px;height:32px">${mark(32)}</div>`, 32, 32, '_src/tools/favicon-32.png');

// Immagine social: l'apertura della home, ferma sul momento in cui la parola è dritta.
{
  const o = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await o.goto(base + '/');
  await o.addStyleTag({ content: '.nav .menu,.nav-cta,.burger,.cz-p,.cz .actions{display:none!important}.nav{background:none!important}.cz{--f:168px!important}.cz-stem{left:80%!important}.cz-deg{left:calc(80% - 12px)!important}.cz-in{min-height:630px!important;padding-top:66px!important;padding-bottom:44px!important}.cz-h{margin-top:8px!important}.cz-cur{width:225px!important}.cz-tag{display:none}' });
  await o.evaluate(() => document.fonts.ready); await o.setViewportSize({ width: 1201, height: 630 }); await o.setViewportSize({ width: 1200, height: 630 });
  await o.waitForTimeout(1500);
  await o.screenshot({ path: join(root, 'og/andrea-sironi.jpg'), type: 'jpeg', quality: 90 });
  await o.close();
}

// Screenshot reale della homepage del prototipo IPM (lavoro di Andrea, nello stesso repository).
const p = await browser.newPage({ viewport: { width: 600, height: 750 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
await p.goto(base + '/ipm-multiservice/', { waitUntil: 'networkidle' });
await p.addStyleTag({ content: '.ph-tag{display:none!important}' }); // nasconde le note interne del prototipo
await p.waitForTimeout(1500);
await p.screenshot({ path: join(root, 'img/ipm-multiservice-prototipo.jpg'), type: 'jpeg', quality: 82 });
await browser.close();
console.log('ok');
