// Test end-to-end del sito con Playwright (preinstallato nell'ambiente).
// Uso: avvia un server statico sulla radice (npx http-server -p 8080 -s) e poi
//      node tests/qa.mjs http://localhost:8080
// Opzionale: AXE=/percorso/axe.min.js per il controllo di accessibilità automatico.
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8080';
const AXE = process.env.AXE && existsSync(process.env.AXE) ? readFileSync(process.env.AXE, 'utf8') : null;

import { site as SITE_CFG } from '../_src/content.mjs';
const SITE = SITE_CFG.url;
const PAGES = ['/', '/servizi/', '/servizi/strategie-marketing/', '/servizi/sito-web/', '/servizi/content-creator/',
  '/servizi/social-media-manager/', ...(SITE_CFG.showClients ? ['/lavori/', '/lavori/carlambroeus/', '/lavori/brut-merate/', '/lavori/p-stop/'] : []),
  '/chi-sono/', '/ristoranti/', '/pmi/', '/contatti/', '/privacy-policy/', '/cookie-policy/', '/404.html',
  '/ristoranti/check-up/', '/ristoranti/check-up/grazie/'];
// pagine delle campagne: escluse da Google e dalla sitemap, nessuna navigazione
const NOINDEX = ['/404.html', '/ristoranti/check-up/', '/ristoranti/check-up/grazie/'];
const WIDTHS = [320, 375, 390, 768, 1024, 1280, 1440, 1920];
// con showClients spento nessuna pagina può nominare un cliente o usarne le immagini
const CLIENTS = /carlambroeus|\bbrut\b|brutland|p\.stop|al\.sil|flytech|blackmood|\bipm\b|montevecchia|\/(img|video)\/(indexhtml|lavori|ipm|film)/i;
const FORBIDDEN = /da inserire|da completare|lorem ipsum|\bTODO\b|placeholder|immagine mancante|segnaposto|P\.IVA da/;

let failures = 0;
const fail = (msg) => { failures++; console.log('  ✗ ' + msg); };
const ok = (msg) => console.log('  ✓ ' + msg);

const browser = await chromium.launch();
const titles = new Map();
const links = new Set();

for (const path of PAGES) {
  console.log(path);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: AXE ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  const res = await page.goto(base + path, { waitUntil: 'networkidle' });
  if (!res || res.status() !== 200) fail(`status ${res && res.status()}`);

  if (!SITE_CFG.showClients) { const m = (await page.content()).match(CLIENTS); if (m) fail('riferimento a un cliente: ' + m[0]); }
  const info = await page.evaluate(() => ({
    title: document.title,
    desc: document.querySelector('meta[name=description]')?.content || '',
    canonical: document.querySelector('link[rel=canonical]')?.href || '',
    robots: document.querySelector('meta[name=robots]')?.content || '',
    h1: document.querySelectorAll('h1').length,
    lang: document.documentElement.lang,
    text: document.body.innerText,
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
    emptyLinks: [...document.querySelectorAll('a,button')].filter((a) => !(a.innerText.trim() || a.getAttribute('aria-label'))).length,
    order: [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]),
  }));
  if (info.h1 !== 1) fail(`h1 = ${info.h1}`);
  if (info.lang !== 'it') fail('lang mancante');
  if (!info.desc || info.desc.length < 70 || info.desc.length > 170) fail(`meta description lunga ${info.desc.length}`);
  if (path !== '/404.html' && !info.canonical.endsWith(path)) fail(`canonical ${info.canonical}`);
  if (path === '/404.html' && !/noindex/.test(info.robots)) fail('404 indicizzabile');
  if (titles.has(info.title)) fail(`titolo duplicato con ${titles.get(info.title)}`); titles.set(info.title, path);
  if (FORBIDDEN.test(info.text)) fail(`testo provvisorio: "${info.text.match(FORBIDDEN)[0]}"`);
  if (info.imgsNoAlt) fail(`${info.imgsNoAlt} immagini senza alt`);
  if (info.emptyLinks) fail(`${info.emptyLinks} link/pulsanti senza nome`);
  for (let i = 1; i < info.order.length; i++) if (info.order[i] - info.order[i - 1] > 1) { fail(`salto di titolo h${info.order[i - 1]} → h${info.order[i]}`); break; }
  for (const j of info.ld) { try { JSON.parse(j); } catch { fail('JSON-LD non valido'); } }
  info.links.forEach((l) => links.add(l));

  // immagini: scorro la pagina per caricare quelle lazy, poi verifico che siano tutte decodificate
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    for (const g of document.querySelectorAll('.gal')) { g.scrollIntoView(); for (let x = 0; x <= g.scrollWidth; x += 200) { g.scrollLeft = x; await new Promise((r) => setTimeout(r, 40)); } } });
  await page.waitForLoadState('networkidle');
  const broken = await page.evaluate(() => [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
  if (broken.length) fail('immagini non caricate: ' + broken.join(', '));

  // larghezze
  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 900 });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 0) fail(`overflow orizzontale di ${over}px a ${w}px`);
  }

  if (AXE) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.addScriptTag({ content: AXE });
    const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations
      .map((x) => `${x.id} (${x.impact}) ×${x.nodes.length}: ${x.nodes[0].target.join(' ')}`));
    v.forEach((x) => fail('axe ' + x));
  }
  if (errors.length) fail('errori console: ' + errors.join(' | '));
  if (!failures) ok('ok');
  await ctx.close();
}

console.log('link interni');
const ctx = await browser.newContext();
const req = ctx.request;
for (const l of [...links].filter((l) => l.startsWith('/'))) {
  const r = await req.get(base + l.split('#')[0]);
  if (r.status() !== 200) fail(`${l} → ${r.status()}`);
}
for (const l of [...links].filter((l) => l.startsWith('#'))) { /* ancore verificate a mano */ }
ok(`${[...links].filter((l) => l.startsWith('/')).length} link interni controllati`);
for (const a of ['/sitemap.xml', '/robots.txt', '/favicon.svg', '/favicon.ico', '/apple-touch-icon.png', '/og/andrea-sironi.jpg', '/video/lavori-01-8f1e0e66a9.mp4']) {
  const r = await req.get(base + a); if (r.status() !== 200) fail(`${a} → ${r.status()}`);
}
const sm = await (await req.get(base + '/sitemap.xml')).text();
for (const p of PAGES.filter((p) => !NOINDEX.includes(p))) if (!sm.includes(`<loc>${SITE}${p}</loc>`)) fail(`sitemap senza ${p}`);
for (const p of NOINDEX) if (sm.includes(`${SITE}${p}<`)) fail(`sitemap contiene la pagina esclusa ${p}`);
ok('sitemap e file statici');

console.log('menu mobile');
{
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto(base + '/');
  await page.click('.burger');
  await page.waitForTimeout(500);
  if (!(await page.isVisible('#menu-mobile a[href="/servizi/"]'))) fail('il menu non si apre');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  if (await page.getAttribute('.burger', 'aria-expanded') !== 'false') fail('Esc non chiude il menu');
  else ok('apertura, chiusura con Esc');
  await page.close();
}

console.log('modulo di contatto');
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base + '/contatti/?tipo=regia');
  if ((await page.inputValue('#f-type')) !== 'Comunicazione continuativa') fail('preselezione da ?tipo non funziona');
  await page.click('button[type=submit]');
  const errs = await page.$$eval('.err', (e) => e.filter((x) => x.textContent).length);
  if (errs < 4) fail(`errori di validazione mostrati: ${errs}`); else ok('validazione dei campi obbligatori');
  if (await page.evaluate(() => document.activeElement.id) !== 'f-name') fail('il focus non va al primo campo errato');
  await page.fill('#f-name', 'Mario Rossi');
  await page.fill('#f-email', 'mario@example.com');
  await page.fill('#f-msg', 'Abbiamo un ristorante e vorremmo rifare sito e social.');
  await page.check('input[name=privacy]');
  await page.waitForTimeout(3100); // supera il controllo antispam sul tempo minimo
  // Senza funzione server (server statico): il sito NON deve dichiarare un invio riuscito.
  await page.click('button[type=submit]');
  await page.waitForSelector('#form-status[data-kind]');
  const kind = await page.getAttribute('#form-status', 'data-kind');
  const text = await page.textContent('#form-status');
  const mailto = await page.getAttribute('#form-status a[href^="mailto:"]', 'href');
  if (kind !== 'info' || /Messaggio inviato/.test(text)) fail('falso successo con server non configurato');
  else if (!mailto || !decodeURIComponent(mailto).includes('Mario Rossi')) fail('email di riserva non compilata');
  else ok('ripiego onesto: email e WhatsApp precompilati');

  // Con il server che risponde ok → conferma
  await page.route('**/api/contact', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await page.fill('#f-name', 'Mario Rossi'); await page.fill('#f-email', 'mario@example.com');
  await page.fill('#f-msg', 'Abbiamo un ristorante e vorremmo rifare sito e social.');
  await page.selectOption('#f-type', 'Comunicazione continuativa'); await page.check('input[name=privacy]');
  await page.click('button[type=submit]');
  await page.waitForFunction(() => document.querySelector('#form-status')?.dataset.kind === 'ok');
  ok('conferma solo dopo risposta positiva del server');
  await page.close();
}

console.log('telefono con animazioni attive');
{
  const mctx = await browser.newContext({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const mp = await mctx.newPage();
  await mp.goto(base + '/', { waitUntil: 'networkidle' });
  // nessun blocco visibile deve finire sopra un altro, in tutta la home
  const overlaps = await mp.evaluate(async () => {
    const found = new Set();
    const H = document.body.scrollHeight;
    for (let y = 0; y < H; y += innerHeight * 0.5) {
      scrollTo(0, y); await new Promise((r) => setTimeout(r, 120));
      const els = [...document.querySelectorAll('main section, main > div, .scrub-card, .pull, .panel-card, .band-card, .work-ph, .soft, .glass')]
        .filter((e) => e.offsetParent && parseFloat(getComputedStyle(e).opacity) > 0.99);
      const rs = els.map((e) => [e, e.getBoundingClientRect()]);
      for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
        const [a, ra] = rs[i], [c, rc] = rs[j];
        if (a.contains(c) || c.contains(a)) continue;
        const oy = Math.min(ra.bottom, rc.bottom) - Math.max(ra.top, rc.top), ox = Math.min(ra.right, rc.right) - Math.max(ra.left, rc.left);
        if (oy > 4 && ox > 4) found.add(`${String(a.className).slice(0, 24)} × ${String(c.className).slice(0, 24)}`);
      }
    }
    scrollTo(0, 0);
    return [...found];
  });
  if (overlaps.length) fail('blocchi sovrapposti su telefono: ' + overlaps.join(' | ')); else ok('nessun blocco sovrapposto scorrendo la home');
  // "Perché nel tempo": sezione normale; al passaggio i pallini si accendono in sequenza
  await mp.goto(base + '/servizi/', { waitUntil: 'networkidle' });
  const dots = await mp.evaluate(async () => {
    const st = document.querySelector('.story'), list = st.querySelector('.story-list');
    const tall = st.offsetHeight / innerHeight;
    list.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 2000));
    const lit = [...list.querySelectorAll('.sdot')].filter((d) => getComputedStyle(d, '::before').backgroundColor !== 'rgba(0, 0, 0, 0)').length;
    return { tall, lit, n: list.children.length, play: list.classList.contains('play') };
  });
  if (dots.tall > 1.6) fail(`"Perché nel tempo" è ancora fissata o troppo alta: ${dots.tall.toFixed(2)} schermate`);
  else if (!dots.play || dots.lit !== dots.n) fail(`"Perché nel tempo": pallini accesi ${dots.lit}/${dots.n}`);
  else ok(`"Perché nel tempo": ${dots.lit}/${dots.n} pallini accesi al passaggio, nessuno scorrimento bloccato`);

  // Metodo: ogni fase sta su una riga e dentro la sezione
  await mp.goto(base + '/chi-sono/', { waitUntil: 'networkidle' });
  const titles = await mp.evaluate(() => [...document.querySelectorAll('.m-step h3')].filter((h) => {
    const r = document.createRange(); r.selectNodeContents(h);
    const lines = new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size;
    return lines > 1 || h.scrollWidth > h.closest('.m-center').getBoundingClientRect().width + 1;
  }).map((h) => h.textContent));
  if (titles.length) fail('Metodo: titoli su più righe o tagliati: ' + titles.join(', ')); else ok('Metodo: ogni fase su una riga');

  // Metodo: cinque fasi in ordine, sezione ferma durante lo scorrimento, "Salta" porta oltre
  const meth = await mp.evaluate(async () => {
    const m = document.querySelector('.method'), stage = m.querySelector('.m-stage'), seq = []; let base = null, move = 0;
    const range = m.offsetHeight - innerHeight;
    for (let y = m.offsetTop + 5; y <= m.offsetTop + range - 5; y += 11) {
      scrollTo(0, y); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const r = stage.getBoundingClientRect(); if (!base) base = r.top; else move = Math.max(move, Math.abs(r.top - base));
      const vis = [...m.querySelectorAll('.m-step')].find((e) => +getComputedStyle(e).opacity > 0.9);
      const name = vis ? vis.querySelector('h3').textContent.replace(/\u00ad/g, '') : null;
      if (name && seq[seq.length - 1] !== name) seq.push(name);
    }
    const skip = document.querySelector('.m-skip').getAttribute('href');
    return { seq, move, skipOk: !!document.querySelector(skip) };
  });
  if (meth.seq.join(',') !== 'Analisi,Strategia,Identità,Produzione,Ottimizzazione') fail('Metodo, sequenza: ' + meth.seq.join(' → '));
  else if (meth.move > 0.5) fail(`Metodo: la sezione si muove mentre è fissata (${meth.move.toFixed(1)}px)`);
  else if (!meth.skipOk) fail('Metodo: il link "Salta" non porta a nessuna sezione');
  else ok('Metodo: ' + meth.seq.join(' → ') + ', sezione ferma, "Salta" funzionante');
  await mctx.close();
}

console.log('home desktop');
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const hd = await page.evaluate(() => ({ film: document.querySelector('.film').getBoundingClientRect().height, scenes: document.querySelectorAll('.scene').length, shots: document.querySelectorAll('.shot').length }));
  if (hd.film < 880 || hd.scenes !== 8 || hd.shots !== (SITE_CFG.showClients ? 5 : 0)) fail('home desktop: ' + JSON.stringify(hd));
  else ok('apertura a tutto schermo, 8 scene');
  await page.waitForTimeout(800);
  if (await page.evaluate(() => document.querySelector('.film video')?.error)) fail('il film di apertura non si carica');
  await page.close();
}

console.log('movimento ridotto');
{
  const ctx2 = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx2.newPage();
  await page.goto(base + '/');
  const hidden = await page.$$eval('[data-rv]', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length);
  if (hidden) fail(`${hidden} elementi nascosti con prefers-reduced-motion`); else ok('contenuti visibili senza animazioni');
  await ctx2.close();
}

console.log('telefono');
{
  const ctxM = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  const page = await ctxM.newPage();
  for (const path of PAGES) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    // aree di tocco: link e pulsanti visibili alti almeno 44px (escluse le caselle dentro un'etichetta e i link nel testo corrente)
    const small = await page.evaluate(() => [...document.querySelectorAll('a[href],button,summary,select,input:not([type=checkbox]):not([type=hidden])')]
      .filter((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && !e.closest('.hp,[aria-hidden="true"],.check,.prose p,.legal') && r.height < 44; })
      .map((e) => `${e.tagName.toLowerCase()} "${(e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(e.getBoundingClientRect().height)}px`));
    if (small.length) fail(`${path}: aree di tocco < 44px: ${small.slice(0, 5).join('; ')}`);
    if (AXE) {
      await page.addScriptTag({ content: AXE });
      const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations
        .map((x) => `${x.id} ×${x.nodes.length}: ${x.nodes[0].target.join(' ')}`));
      v.forEach((x) => fail(`${path} 390px axe ${x}`));
    }
  }
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  // home su telefono: compatta, con il primo passo (prima lettura gratuita) presto
  const home = await page.evaluate(() => ({ screens: document.body.scrollHeight / innerHeight, width: innerWidth,
    example: (document.querySelector('.example, .scene').getBoundingClientRect().top + scrollY) / innerHeight }));
  const rails = await page.evaluate(() => document.querySelectorAll('[data-rail]').length);
  if (rails) fail(`caroselli orizzontali ancora presenti: ${rails}`);
  if (home.width !== 390) fail(`la pagina si allarga oltre lo schermo: ${home.width}px`);
  if (home.screens > 12) fail(`home troppo lunga su telefono: ${home.screens.toFixed(1)} schermate`);
  else ok(`home su telefono: ${home.screens.toFixed(1)} schermate, nessun carosello`);
  if (home.example > 3) fail(`primo contenuto visivo a schermata ${home.example.toFixed(1)}`); else ok(`primo contenuto visivo a schermata ${home.example.toFixed(1)}`);
  const clipped = await page.evaluate(() => [...document.querySelectorAll('.panel-card,.soft,.glass')].filter((el) => {
    const r = el.getBoundingClientRect(); return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1); }).length);
  if (clipped) fail(`${clipped} card tagliate ai lati`); else ok('nessuna card tagliata ai lati');
  const dockAt = async (sel) => { await page.evaluate((s) => s ? document.querySelector(s).scrollIntoView() : window.scrollTo(0, 0), sel); await page.waitForTimeout(500); return page.evaluate(() => document.getElementById('dock').classList.contains('on')); };
  const top = await dockAt(null), mid = await dockAt('#scene'), end = await dockAt('.contact-cta');
  if (top || !mid || end) fail(`barra fissa: in alto ${top}, a metà ${mid}, sui contatti ${end}`); else ok('barra fissa: nascosta in alto e sui contatti, visibile a metà pagina');
  await page.goto(base + '/contatti/');
  if (await page.$('#dock')) fail('barra fissa presente nella pagina contatti'); else ok('nessuna barra fissa nella pagina contatti');
  await ctxM.close();
}

await browser.close();
console.log(failures ? `\n${failures} problemi` : '\nTutti i controlli superati');
process.exit(failures ? 1 : 0);
