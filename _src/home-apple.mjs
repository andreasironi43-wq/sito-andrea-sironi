// Home in stile "prodotto": titoli centrati, oggetti grandi, poche parole. Solo questa pagina usa home.css e home.js.
import { site, paths } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';

const U = site.url;
const M = '/assets/media/home';
const obj = (n, cls = '') => `<img class="ob ${cls}" src="${M}/${n}.webp" srcset="${M}/${n}-600.webp 600w, ${M}/${n}.webp 1000w" sizes="(min-width:900px) 520px, 80vw" width="1000" height="1000" alt="" loading="lazy" decoding="async">`;
const more = (href, t) => `<a class="ap-more" href="${href}">${t}</a>`;
const fasi = [
  ['Analisi', 'Guardo come comunichi oggi e perché i clienti scelgono te.'],
  ['Strategia', 'Decidiamo cosa dire, a chi e in che ordine.'],
  ['Identità', 'Come appari e come parli, ovunque ti incontrino.'],
  ['Produzione', 'Sito, foto, video e social nascono dalla stessa idea.'],
  ['Ottimizzazione', 'Guardiamo cosa ha funzionato e correggiamo.'],
];
const frase = 'Logo, sito, foto, social e campagne nascono dalla stessa idea. Così chi ti incontra ti riconosce. Ovunque.';

export function homeApple() {
  const body = `
<section class="ap ap-hero nero" aria-labelledby="h1">
  <h1 id="h1">Do una direzione.<br>Poi la realizzo.</h1>
  <p class="ap-sub">Strategia, identità, sito e contenuti per la tua azienda. Con una persona sola.</p>
  <p class="ap-act"><a class="ap-btn" href="/contatti/" data-where="home-hero">Raccontami il progetto</a>${more('/servizi/', 'Scopri i servizi')}</p>
  <video class="ap-a" width="900" height="900" muted loop playsinline preload="metadata" poster="${M}/a.webp" aria-hidden="true" tabindex="-1"><source src="${M}/a.mp4" type="video/mp4"></video>
</section>

<section class="ap ap-seq nero" data-seq aria-labelledby="seq-t">
  <div class="ap-pin">
    <canvas aria-hidden="true"></canvas>
    <h2 class="ap-t" id="seq-t"><span>Molte aziende comunicano tanto.</span> <span>Poche in una direzione.</span> <span>Una regia sola.</span></h2>
  </div>
</section>

<section class="ap ap-say chiaro" aria-label="L'idea">
  <p data-luce>${frase.split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ')}</p>
</section>

<section class="ap ap-tiles chiaro" aria-labelledby="ti-t">
  <h2 class="ap-h" id="ti-t" data-rv>Di cosa hai bisogno?</h2>
  <div class="ap-grid">
    <article class="ap-tile wide" data-rv>
      <h3>Direzione</h3><p>Prima si decide.</p>
      <p class="ap-act"><a class="ap-btn" href="/servizi/#direzione">Scopri di più</a>${more('/contatti/?tipo=direzione', 'Parliamone')}</p>
      ${obj('cerchio')}
    </article>
    <article class="ap-tile dark" data-rv>
      <h3>Immagine e strumenti</h3><p>Tutto quello che si vede.</p>
      <p class="ap-act"><a class="ap-btn" href="/servizi/#identita">Scopri di più</a>${more('/contatti/?tipo=identita', 'Parliamone')}</p>
      <img class="ob" src="/assets/media/rigato-foto.webp" srcset="/assets/media/rigato-foto-640.webp 640w, /assets/media/rigato-foto.webp 1000w" sizes="(min-width:900px) 520px, 80vw" width="1000" height="900" alt="" loading="lazy" decoding="async">
    </article>
    <article class="ap-tile" data-rv style="--d:80ms">
      <h3>Ogni mese</h3><p>Tu approvi, il resto va avanti.</p>
      <p class="ap-act"><a class="ap-btn" href="/servizi/#regia">Scopri di più</a>${more('/contatti/?tipo=regia', 'Parliamone')}</p>
      ${obj('dialogo')}
    </article>
  </div>
</section>

<section class="ap ap-bento chiaro" aria-labelledby="be-t">
  <h2 class="ap-h" id="be-t" data-rv>Tutto quello che serve.</h2>
  <div class="be">
    <a class="be-c big" href="/servizi/sito-web/" data-rv><h3>Sito web</h3><p>Lo aggiorni anche tu.</p>${obj('finestra')}</a>
    <a class="be-c blu-c" href="/servizi/#regia" data-rv><h3>Google Ads</h3><p>Ti trova chi ti cerca.</p></a>
    <a class="be-c" href="/servizi/content-creator/" data-rv><h3>Foto e video</h3><p>Vengo da te, riprendo quello che fai.</p></a>
    <a class="be-c" href="/servizi/#identita" data-rv><h3>Stampa e insegne</h3><p>Ai fornitori penso io.</p></a>
    <a class="be-c scuro" href="/servizi/social-media-manager/" data-rv><h3>Social</h3><p>Vedi prima cosa esce.</p></a>
  </div>
</section>

<section class="ap ap-met nero" id="metodo" aria-labelledby="me-t">
  <h2 class="ap-h" id="me-t" data-rv>Prima si decide.<br>Poi si produce.</h2>
  <ol>${fasi.map(([t, d]) => `<li data-rv><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</section>

<section class="ap ap-chi chiaro" aria-labelledby="chi-t">
  <h2 class="ap-h" id="chi-t" data-rv>Parli sempre con me.</h2>
  <p class="ap-sub" data-rv>Sono Andrea Sironi, art director per formazione e strategist per metodo. Ho studiato alla NABA di Milano e lavoro da indipendente a Merate, in Brianza.</p>
  <p class="ap-act" data-rv>${more('/chi-sono/', 'Come lavoro')}</p>
</section>

<section class="ap ap-tiles ap-rp chiaro" id="ristopulse" aria-labelledby="rp-t">
  <div class="ap-grid"><article class="ap-tile wide dark" data-rv>
    <p class="ap-eye">In sviluppo</p>
    <h2 id="rp-t">RistoPulse</h2><p>La comunicazione del ristorante che va avanti anche quando la sala è piena.</p>
    <img class="ob" src="/assets/media/rigato-ristopulse.webp" srcset="/assets/media/rigato-ristopulse-640.webp 640w, /assets/media/rigato-ristopulse.webp 1200w" sizes="(min-width:900px) 760px, 92vw" width="1200" height="760" alt="" loading="lazy" decoding="async">
  </article></div>
</section>

<section class="ap ap-cta chiaro" id="contatto" aria-labelledby="ct-t">
  <h2 class="ap-h" id="ct-t" data-rv>Raccontami<br>dove vuoi arrivare.</h2>
  <p class="ap-sub" data-rv>La prima mezz'ora è gratuita.</p>
  <p class="ap-act" data-rv><a class="ap-btn" href="/contatti/" data-where="home-cta">Raccontami il progetto</a></p>
  <p class="ap-dir" data-rv><a href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-cta">WhatsApp</a><a href="mailto:${site.email}" data-where="home-cta">${site.email}</a><a href="tel:${site.phone}" data-where="home-cta">${site.phoneLabel}</a></p>
</section>`;

  return page({
    path: '/', current: '/', bodyClass: 'is-apple', dockHref: '/contatti/',
    title: 'Andrea Sironi — Art director e marketing strategist in Brianza',
    description: 'Strategia, identità, contenuti e siti per PMI, ristoranti e hotel tra Lecco, Monza e Milano. Definisco la direzione della comunicazione e la realizzo.',
    body,
    ld: [personLd(),
      { '@type': 'ProfessionalService', '@id': `${U}/#servizio`, name: 'Andrea Sironi — Art director e marketing strategist', url: `${U}/`, email: site.email, telephone: site.phone, founder: { '@id': `${U}/#andrea` }, image: `${U}/og/andrea-sironi.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.province, addressCountry: 'IT' },
        areaServed: ['Provincia di Lecco', 'Provincia di Monza e della Brianza', 'Provincia di Como', 'Provincia di Bergamo', 'Città metropolitana di Milano'].map((n) => ({ '@type': 'AdministrativeArea', name: n })),
        makesOffer: paths.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${p.name}: ${p.title}`, description: p.goal } })) },
      { '@type': 'WebSite', '@id': `${U}/#sito`, url: `${U}/`, name: 'Andrea Sironi', inLanguage: 'it-IT', publisher: { '@id': `${U}/#andrea` } }],
  });
}
