import { site, nav } from './content.mjs';
import { typeset } from './typeset.mjs';

export const BUILD_ID = process.env.BUILD_ID || Date.now().toString(36);

export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Immagine responsive: WebP con JPG di riserva. `base` è il percorso senza estensione.
export function picture({ base, alt, w, h, eager = false, high = false, sizes = '100vw' }) {
  // high: immagine principale della pagina (LCP); eager: in vista ma non prioritaria
  const load = high ? 'loading="eager" fetchpriority="high"' : eager ? 'loading="eager" fetchpriority="low"' : 'loading="lazy"';
  // per le immagini grandi il browser sceglie tra la versione da 480 px (telefono) e quella piena
  const srcset = w >= 640 ? `${base}-480.webp 480w, ${base}.webp ${w}w` : `${base}.webp`;
  return `<picture data-px-img><source type="image/webp" srcset="${srcset}" sizes="${sizes}"><img src="${base}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" ${load} decoding="async" sizes="${sizes}"></picture>`;
}

// Immagini 3D della serie "cursore" (sorgenti in _src/render3d). Decorative: alt vuoto.
export const art = (name, w, h, cls = '', sizes = '100vw') => `<img class="art ${cls}" src="/assets/media/${name}.webp" srcset="/assets/media/${name}-640.webp 640w, /assets/media/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="" loading="lazy" decoding="async">`;

// Il cursore "Andrea": piccolo nelle sezioni, in 3D (WebGL, vedi site.js) in apertura e sui contatti.
export const cursor = (cls = '') => `<span class="cur ${cls}" aria-hidden="true"><svg viewBox="0 0 24 26" width="24" height="26"><path d="M3 2.5v18.2l4.9-4.5 3.2 7.2 3.6-1.6-3.2-7.1 6.6-.5z" fill="currentColor" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg><b>Andrea</b></span>`;
export const cursor3d = (cls = '', skin = 'blu') => `<canvas class="cur3d ${cls}" data-cur3d="${skin}" aria-hidden="true"></canvas>`;

export const mark = (size = 26) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="15" fill="#1230FF"/><path d="M19 11v39l10.400-9.600 6.900 15.400 7.700-3.400-6.900-15.200 14.100-1.100z" fill="#fff"/></svg>`;

const icons = {
  mail: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  phone: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/></svg>',
  wa: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.5-4.6A8.4 8.4 0 1 1 20.5 11.6z"/><path d="M9 9.2c0 3 2.3 5.3 5.3 5.3.6 0 1.1-.5 1.1-1.1l-1.7-.8-.9 1a5.6 5.6 0 0 1-2.6-2.6l1-.9-.8-1.7c-.6 0-1.1.5-1.1 1.1z" fill="currentColor" stroke="none"/></svg>',
};

export function quickContacts(where) {
  return `<div class="quick">
  <a href="mailto:${site.email}" data-where="${where}" style="--c:var(--blue)"><span class="ic">${icons.mail}</span><span><b>Email</b><em>${site.email}</em></span></a>
  <a href="${site.whatsapp}" target="_blank" rel="noopener" data-where="${where}" style="--c:var(--mint)"><span class="ic">${icons.wa}</span><span><b>WhatsApp</b><em>Per le domande veloci</em></span></a>
  <a href="tel:${site.phone}" data-where="${where}" style="--c:var(--cyan)"><span class="ic">${icons.phone}</span><span><b>Telefono</b><em>${site.phoneLabel}</em></span></a>
</div>`;
}

export function contactCta({ title = 'Raccontami<br><em>dove vuoi arrivare.</em>', text = 'Scrivimi due righe sul progetto. Ti propongo una prima conversazione di mezz\'ora, gratuita: ti dico cosa vedo e cosa farei.', where = 'cta', id = '' } = {}) {
  return `<section class="section blu cta-sec"${id ? ` id="${id}"` : ''} aria-labelledby="cta-t"><div class="wrap"><div class="contact-cta" data-rv>
  ${art('rigato-contatti', 1000, 900, 'cta-cur', '(min-width:900px) 46vw, 92vw')}
  <p class="label tag" style="--t:var(--amber)">Iniziamo</p>
  <h2 class="h2" id="cta-t">${title}</h2>
  <p class="lead">${text}</p>
  <div class="actions"><a class="btn btn-primary" href="/contatti/">Raccontami il progetto <span class="arr" aria-hidden="true">→</span></a></div>
  ${quickContacts(where)}
</div></div></section>`;
}

function header(current) {
  const links = nav.map((n) => `<li><a href="${n.href}"${current === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  return `<a class="skip" href="#main">Vai al contenuto</a>
<header class="nav" role="banner"><div class="wrap">
  <a class="brand" href="/"><i class="brand-dot" aria-hidden="true"></i>Andrea Sironi</a>
  <nav aria-label="Principale"><ul class="menu">${links}</ul></nav>
  <a class="nav-cta" href="/contatti/">Raccontami il progetto</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu-mobile" aria-label="Apri il menu"><span class="burger-in"><span></span><span></span></span></button>
</div></header>
<div class="sheet blu" id="menu-mobile">
  <nav aria-label="Menu mobile"><ul>${nav.map((n) => `<li><a href="${n.href}"${current === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}</ul></nav>
  <div class="sheet-foot">
    <a class="btn btn-primary" href="/contatti/">Raccontami il progetto</a>
    <a class="btn btn-ghost" href="${site.whatsapp}" target="_blank" rel="noopener" data-where="menu">WhatsApp</a>
  </div>
</div>`;
}

// Versione per le pagine delle campagne: nessuna navigazione, solo chi sono e i contatti diretti.
function bareHeader(cta) {
  return `<a class="skip" href="#main">Vai al contenuto</a>
<header class="nav nav-bare" role="banner"><div class="wrap">
  <span class="brand"><i class="brand-dot" aria-hidden="true"></i>Andrea Sironi</span>
  <a class="nav-cta nav-cta-bare" href="${cta.href}" data-where="bare-nav">${cta.label}</a>
</div></header>`;
}
function bareFooter() {
  const year = new Date().getFullYear();
  return `<footer class="foot foot-bare nero" role="contentinfo"><div class="wrap">
  <p class="body small">Andrea Sironi · ${esc(site.role)} · ${site.city} (${site.province})${site.vat ? ' · P.IVA ' + esc(site.vat) : ''}</p>
  <p class="body small">© ${year} · <a href="/privacy-policy/">Privacy</a> · <a href="/cookie-policy/">Cookie</a> · <a href="mailto:${site.email}" data-where="bare-foot">${site.email}</a></p>
</div></footer>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `<footer class="foot nero" role="contentinfo"><div class="wrap">
  <div class="foot-grid">
    <div>
      <h2>Direzione e realizzazione della comunicazione, per aziende che vogliono farsi capire.</h2>
      <p class="body small" style="margin-top:14px">${esc(site.role)} · ${site.city} (${site.province}) · ${site.areas.slice(1).join(', ')} e a distanza.</p>
    </div>
    <nav aria-label="Sito">
      <span class="label">Sito</span>
      <ul>
        <li><a href="/">Home</a></li>
        ${nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
        <li><a href="/ristoranti/">Per ristoranti e locali</a></li>
        <li><a href="/pmi/">Per PMI e aziende</a></li>
      </ul>
    </nav>
    <div>
      <span class="label">Contatti</span>
      <address>
        <a href="mailto:${site.email}" data-where="footer">${site.email}</a>
        <a href="tel:${site.phone}" data-where="footer">${site.phoneLabel}</a>
        <a href="${site.whatsapp}" target="_blank" rel="noopener" data-where="footer">WhatsApp</a>
        <span style="padding-top:4px">${site.city} (${site.province}), ${site.region}</span>
      </address>
    </div>
  </div>
  <p class="foot-mark" aria-hidden="true"><span data-px="-0.12">Andrea Sironi</span></p>
  <div class="foot-bottom">
    <span>© ${year} Andrea Sironi${site.vat ? ' · P.IVA ' + esc(site.vat) : ''}</span>
    <span><a href="/privacy-policy/">Privacy</a> · <a href="/cookie-policy/">Cookie</a></span>
  </div>
</div></footer>`;
}

export function personLd() {
  return {
    '@type': 'Person',
    '@id': `${site.url}/#andrea`,
    name: 'Andrea Sironi',
    jobTitle: 'Art director e marketing strategist',
    url: `${site.url}/`,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'NABA, Nuova Accademia di Belle Arti', address: { '@type': 'PostalAddress', addressLocality: 'Milano', addressCountry: 'IT' } },
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.province, addressCountry: 'IT' },
    knowsAbout: ['Strategia di marketing', 'Posizionamento di marca', 'Art direction', 'Identità visiva', 'Siti web', 'Fotografia', 'Social media management', 'Comunicazione per la ristorazione e l\'ospitalità'],
  };
}

// Pagina completa.
export function page({ path, title, description, body, current, noindex = false, ld = [], ogImage = '/og/andrea-sironi.jpg', bodyClass = '', dockHref = '/contatti/', dockLabel = 'Raccontami il progetto', light = true, bare = null }) {
  const url = site.url + path;
  const graph = ld.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>` : '';
  const analytics = site.analytics === 'vercel'
    ? '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script>'
    : '';
  const tone = bodyClass.includes('is-apple') ? 'nero' : (body.match(/<section class="[^"]*\b(nero|blu)\b/) || [])[1] && /^\s*<section class="[^"]*\b(nero|blu)\b/.test(body) ? body.match(/^\s*<section class="[^"]*\b(nero|blu)\b/)[1] : 'chiaro'; // colore della prima fascia
  return typeset(`<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="${{ blu: '#1230FF', nero: '#0B0B0D', chiaro: '#F6F6F4' }[tone]}">
<meta name="color-scheme" content="${light && !bodyClass.includes('is-apple') ? 'light' : 'dark'}">
<meta name="author" content="Andrea Sironi">
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:site_name" content="Andrea Sironi">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${site.url}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${site.url}${ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/inter-tight-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${BUILD_ID}">${bodyClass.includes('is-apple') ? `\n<link rel="stylesheet" href="/assets/css/apple.css?v=${BUILD_ID}">` : ''}
<script>document.documentElement.classList.add('js')</script>
${graph}
${analytics}
</head>
<body${bodyClass || light ? ` class="${[bodyClass, light ? 'theme-light theme-min' : ''].filter(Boolean).join(' ')}"` : ''}>
${light ? '' : '<div class="amb" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>\n'}${(bare ? bareHeader(bare) : bodyClass.includes('is-apple') ? header(current).replace('href="/contatti/">Raccontami il progetto</a>\n  <button', 'href="/contatti/">Parliamone</a>\n  <button') : header(current)).replace('<header class="nav', `<header class="${tone} nav`)}
${bodyClass.includes('is-case') ? '<div class="read-progress" aria-hidden="true"><i></i></div>' : ''}
<main id="main" tabindex="-1">
${body}
</main>
${bare ? bareFooter() : bodyClass.includes('is-apple') ? footer().replace('Direzione e realizzazione della comunicazione, per aziende che vogliono farsi capire.', 'Tutta la tua comunicazione. Parli solo con me.') : footer()}
${current === '/contatti/' ? '' : `<div class="dock" id="dock" aria-hidden="true">
  <a class="btn btn-primary" href="${dockHref}" tabindex="-1" data-where="dock">${dockLabel}</a>
  <a class="dock-wa" href="${site.whatsapp}" target="_blank" rel="noopener" tabindex="-1" data-where="dock" aria-label="Scrivimi su WhatsApp"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.5-4.6A8.4 8.4 0 1 1 20.5 11.6z"/><path d="M9 9.2c0 3 2.3 5.3 5.3 5.3.6 0 1.1-.5 1.1-1.1l-1.7-.8-.9 1a5.6 5.6 0 0 1-2.6-2.6l1-.9-.8-1.7c-.6 0-1.1.5-1.1 1.1z" fill="currentColor" stroke="none"/></svg></a>
</div>`}
<script src="/assets/js/site.js?v=${BUILD_ID}" defer></script>${bodyClass.includes('is-apple') ? `\n<script src="/assets/js/apple.js?v=${BUILD_ID}" defer></script>` : ''}
</body>
</html>
`);
}

