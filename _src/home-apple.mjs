// Home diretta: cosa faccio, come funziona, quanto impegna. Nessun effetto legato allo scorrimento.
// Solo questa pagina usa home.css.
import { site, paths, route, faqGeneral } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';

const U = site.url;
// Ogni servizio è un riquadro: colore, titolo, una riga, e dentro un esempio di quello che si riceve.
// "La tua azienda" è un marchio inventato: nessun cliente reale.
const ok = '<i class="v"></i>';
const offerta = [
  ['sito', 'Sito web', 'Chiaro, comodo da telefono. Lo aggiorni anche tu.', '/servizi/sito-web/',
    '<div class="tel"><div><b>La tua azienda.</b><strong>Quello che fai, spiegato bene.</strong><u>Chiedi un preventivo</u><s></s></div></div>'],
  ['social', 'Social', 'Preparo e pubblico i contenuti ogni mese. Tu approvi.', '/servizi/social-media-manager/',
    `<div class="cal"><p><b>Lun</b><span>Foto del nuovo prodotto</span>${ok}</p><p><b>Mer</b><span>Dietro le quinte</span>${ok}</p><p><b>Ven</b><span>Domanda ai clienti</span><em>Approva</em></p></div>`],
  ['ads', 'Google Ads e annunci', 'Ti fai trovare da chi cerca quello che offri.', '/servizi/#regia',
    '<div class="cerca"><p class="q">serramenti a merate</p><div><small>Sponsorizzato</small><b>La tua azienda, a Merate</b><span>Chiedi un preventivo gratuito.</span></div></div>'],
  ['logo', 'Logo e identità', 'Per farti riconoscere.', '/servizi/identita-visiva/', '<div class="ta"><i>ta.</i><i>ta.</i><i>ta.</i><i>ta.</i></div>'],
  ['foto', 'Foto e video', 'Vengo da te e riprendo quello che fai.', '/servizi/content-creator/', '<div class="mir"><i></i><i></i><i></i><i></i><b>0:12</b></div>'],
  ['strat', 'Strategia', 'Si decide prima di spendere.', '/servizi/strategie-marketing/', '<div class="pil"><i>Cosa dire</i><i>A chi</i><i>Con quale budget</i></div>'],
  ['news', 'Newsletter', 'Fai tornare chi ti conosce già.', '/servizi/#regia', '<div class="mail"><b>La tua azienda</b><span>Sabato siamo aperti, passi?</span></div>'],
  ['stampa', 'Stampa e insegne', 'Ai fornitori penso io.', '/servizi/#identita', '<div class="ins"><b>La tua azienda.</b></div>'],
];
const domande = ['Quanto costa?', 'Devo firmare un contratto lungo?', 'In quanto tempo si vedono i risultati?', 'Lavori da solo?'];

export function homeApple() {
  const body = `
<section class="bl-g bl-top" aria-labelledby="h1">
  <div class="bl bl-hero">
    <h1 id="h1">Sito, social, pubblicità. <em>Penso a tutto io.</em></h1>
    <p>Sono Andrea Sironi. Curo la comunicazione di aziende, ristoranti e hotel in Brianza e dintorni.</p>
    <a class="bl-btn" href="/contatti/" data-where="home-hero">Raccontami il progetto</a>
  </div>
  <a class="bl bl-gratis" href="/contatti/" data-where="home-gratis"><strong>30 minuti</strong><span>La prima conversazione è gratuita.</span></a>
  <a class="bl bl-wa" href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-hero"><strong>WhatsApp</strong><span>Scrivimi, ti rispondo io.</span></a>
</section>

<section class="bl-s" id="servizi" aria-labelledby="off-t">
  <h2 id="off-t">Cosa faccio per te.</h2>
  <ul class="bl-g bl-off">${offerta.map(([k, t, d, l, v]) => `<li class="o-${k}"><a class="bl" href="${l}"><h3>${esc(t)}</h3><p>${esc(d)}</p><div class="vi" aria-hidden="true">${v}</div></a></li>`).join('')}</ul>
  <p class="bl-riga">Puoi chiedermi un servizio solo o tutto insieme. <a href="/servizi/">Vedi i dettagli</a></p>
</section>

<section class="bl-s" aria-labelledby="come-t">
  <h2 id="come-t">Come funziona.</h2>
  <ol class="bl-g bl-come">${route.map(([t, d]) => `<li class="bl"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
</section>

<section class="bl-g bl-due" aria-label="Chi sono e domande frequenti">
  <div class="bl bl-chi">
    <h2>Parli sempre con chi fa il lavoro.</h2>
    <p>Mi sono formato in Art Direction alla NABA di Milano e lavoro da indipendente a Merate. Decido con te cosa comunicare, poi lo realizzo.</p>
    <p class="bl-links"><a href="/ristoranti/">Per ristoranti e locali</a><a href="/pmi/">Per PMI e aziende</a><a href="/chi-sono/">Chi sono</a></p>
  </div>
  <div class="bl bl-faq">
    <h2>Domande frequenti.</h2>
    <div class="faq">${faqGeneral.filter(([q]) => domande.includes(q)).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="bl-g" id="contatto" aria-labelledby="ct-t">
  <div class="bl bl-cta">
    <h2 id="ct-t">Raccontami di cosa hai bisogno.</h2>
    <p>Mezz'ora insieme, gratis. Ti dico cosa vedo e cosa farei.</p>
    <a class="bl-btn" href="/contatti/" data-where="home-cta">Raccontami il progetto</a>
    <p class="bl-dir"><a href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-cta">WhatsApp</a><a href="mailto:${site.email}" data-where="home-cta">${site.email}</a><a href="tel:${site.phone}" data-where="home-cta">${site.phoneLabel}</a></p>
  </div>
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
