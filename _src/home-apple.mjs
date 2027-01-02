// Home diretta: cosa faccio, come funziona, quanto impegna. Nessun effetto legato allo scorrimento.
// Solo questa pagina usa home.css.
import { site, paths, route, faqGeneral } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';

const U = site.url;
const offerta = [
  ['Strategia', 'Decidiamo cosa dire, a chi e con quale budget.', '/servizi/strategie-marketing/'],
  ['Logo e identità', 'Logo, colori e materiali che ti fanno riconoscere.', '/servizi/identita-visiva/'],
  ['Sito web', 'Chiaro, comodo da telefono. Lo aggiorni anche tu.', '/servizi/sito-web/'],
  ['Foto e video', 'Vengo da te e riprendo prodotti, ambienti e persone.', '/servizi/content-creator/'],
  ['Social', 'Preparo e pubblico i contenuti ogni mese. Tu approvi.', '/servizi/social-media-manager/'],
  ['Google Ads e annunci', 'Ti fai trovare da chi cerca quello che offri.', '/servizi/#regia'],
  ['Newsletter', 'Una mail a chi ti conosce già, per farlo tornare.', '/servizi/#regia'],
  ['Stampa e insegne', 'Menu, brochure, packaging, insegne. Ai fornitori penso io.', '/servizi/#identita'],
];
const domande = ['Quanto costa?', 'Devo firmare un contratto lungo?', 'In quanto tempo si vedono i risultati?', 'Lavori da solo?'];

export function homeApple() {
  const body = `
<section class="hm hm-hero chiaro" aria-labelledby="h1">
  <h1 id="h1">Sito, social, pubblicità. <em>Penso a tutto io.</em></h1>
  <p class="hm-sub">Sono Andrea Sironi. Curo la comunicazione di aziende, ristoranti e hotel in Brianza e dintorni.</p>
  <p class="hm-act"><a class="hm-btn" href="/contatti/" data-where="home-hero">Raccontami il progetto</a><a class="hm-more" href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-hero">Scrivimi su WhatsApp</a></p>
  <p class="hm-nota">La prima mezz'ora è gratuita.</p>
</section>

<section class="hm hm-off chiaro" id="servizi" aria-labelledby="off-t">
  <h2 id="off-t">Cosa faccio per te.</h2>
  <ul class="off">${offerta.map(([t, d, l]) => `<li><a href="${l}"><h3>${esc(t)}</h3><p>${esc(d)}</p></a></li>`).join('')}</ul>
  <p class="hm-riga">Puoi chiedermi un servizio solo o tutto insieme. <a class="hm-more" href="/servizi/">Vedi i servizi nel dettaglio</a></p>
</section>

<section class="hm hm-come chiaro" aria-labelledby="come-t">
  <h2 id="come-t">Come funziona.</h2>
  <ol>${route.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
</section>

<section class="hm hm-chi chiaro" aria-labelledby="chi-t">
  <div class="due">
    <h2 id="chi-t">Parli sempre con chi fa il lavoro.</h2>
    <div><p>Mi sono formato in Art Direction alla NABA di Milano e lavoro da indipendente a Merate. Decido con te cosa comunicare, poi lo realizzo: testi, grafica, foto, sito, campagne.</p>
    <p class="hm-links"><a class="hm-more" href="/ristoranti/">Per ristoranti e locali</a><a class="hm-more" href="/pmi/">Per PMI e aziende</a><a class="hm-more" href="/chi-sono/">Chi sono</a></p></div>
  </div>
</section>

<section class="hm hm-faq chiaro" aria-labelledby="faq-t">
  <div class="due">
    <h2 id="faq-t">Domande frequenti.</h2>
    <div class="faq">${faqGeneral.filter(([q]) => domande.includes(q)).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="hm hm-cta chiaro" id="contatto" aria-labelledby="ct-t">
  <h2 id="ct-t">Raccontami di cosa hai bisogno.</h2>
  <p class="hm-sub">Mezz'ora insieme, gratis. Ti dico cosa vedo e cosa farei.</p>
  <p class="hm-act"><a class="hm-btn" href="/contatti/" data-where="home-cta">Raccontami il progetto</a></p>
  <p class="hm-dir"><a href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-cta">WhatsApp</a><a href="mailto:${site.email}" data-where="home-cta">${site.email}</a><a href="tel:${site.phone}" data-where="home-cta">${site.phoneLabel}</a></p>
</section>`;

  return page({
    path: '/', current: '/', bodyClass: 'is-apple',
    title: 'Andrea Sironi — Sito, social e comunicazione per aziende in Brianza',
    description: 'Strategia, logo, sito, foto, social, Google Ads e stampa per PMI, ristoranti e hotel tra Lecco, Monza e Milano. Tutto con una persona sola.',
    body,
    ld: [personLd(),
      { '@type': 'ProfessionalService', '@id': `${U}/#servizio`, name: 'Andrea Sironi — Art director e marketing strategist', url: `${U}/`, email: site.email, telephone: site.phone, founder: { '@id': `${U}/#andrea` }, image: `${U}/og/andrea-sironi.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.province, addressCountry: 'IT' },
        areaServed: ['Provincia di Lecco', 'Provincia di Monza e della Brianza', 'Provincia di Como', 'Provincia di Bergamo', 'Città metropolitana di Milano'].map((n) => ({ '@type': 'AdministrativeArea', name: n })),
        makesOffer: paths.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${p.name}: ${p.title}`, description: p.goal } })) },
      { '@type': 'WebSite', '@id': `${U}/#sito`, url: `${U}/`, name: 'Andrea Sironi', inLanguage: 'it-IT', publisher: { '@id': `${U}/#andrea` } }],
  });
}
