// Home in stile Apple: nero, un servizio alla volta, i lavori mostrati dentro i dispositivi.
// Nessun effetto legato allo scorrimento. Stili in apple.css, pezzi comuni in apple.mjs.
import { site, paths, doors } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';
import { F, ph, telefono, portatile, sitoLocale, sitoLargo, profilo, ricerca, testo, foglio, marca, calendario, annuncio, domande, faqA, chiusura } from './apple.mjs';

const U = site.url;
// L'approccio, in tre passaggi. Titoli e testi sono quelli della pagina Servizi (doors).
const approccio = [
  ['Prima', foglio, 'Da dove si parte'],
  ['Poi', marca, 'Cosa realizzo'],
  ['E ogni mese', calendario + annuncio, 'Come si va avanti'],
];
// Gli strumenti, tutti.
const altri = [
  ['Strategia', '/servizi/strategie-marketing/'], ['Nome', '/servizi/#direzione'], ['Logo', '/servizi/identita-visiva/'],
  ['Testi', '/servizi/#direzione'], ['Sito web', '/servizi/sito-web/'], ['Foto', '/servizi/content-creator/'], ['Video', '/servizi/content-creator/'], ['Social', '/servizi/social-media-manager/'], ['Google Ads', '/servizi/google-ads/'], ['Menu', '/servizi/#identita'],
  ['Cataloghi', '/servizi/#identita'], ['Insegne', '/servizi/#identita'], ['Vetrine', '/servizi/#identita'],
  ['Packaging', '/servizi/identita-visiva/'], ['Annunci social', '/servizi/#regia'], ['Newsletter', '/servizi/#regia'], ['Eventi', '/servizi/#regia'],
];
export function homeApple() {
  const su = 'fetchpriority="high"';
  const body = `
<section class="ap-h" aria-labelledby="h1">
  <div class="ap-ht">
    <h1 id="h1">Tutta la tua <b>comunicazione.</b> <span>Parli solo con me.</span></h1>
    <p>Sono Andrea Sironi. Dalla strategia al logo, dal sito ai social, dalle foto alla pubblicità. Per aziende e locali in&nbsp;Brianza.</p>
    <p class="ap-az"><a class="ap-bt" href="/contatti/" data-where="home-hero">Parliamone</a><a class="ap-ln" href="#come">Come lavoro</a></p>
  </div>
  <div class="ap-hd" aria-hidden="true">
    ${telefono(profilo(''), 'sx')}${telefono(ricerca, 'dx')}
    ${telefono(sitoLocale(su), 'ce')}
    ${portatile(sitoLargo(F.bar, 'Il tuo locale', ['Menu', 'Dove siamo', 'Prenota'], 'Stasera<br>siamo aperti.', 'Prenota un tavolo', { w: 880, h: 1100 }), 'ce')}
  </div>
</section>

<div class="ap-g ap-ap" id="come">
  ${approccio.map(([n, img, link], i) => `<section class="ap-t largo" aria-labelledby="s${i + 1}">
    ${testo(`s${i + 1}`, n, doors[i].em, doors[i].text, `/servizi/#${doors[i].id}`, link)}
    <div class="ap-d" aria-hidden="true">${img}</div>
  </section>`).join('\n  ')}
</div>

<section class="ap-r ap-tt" id="servizi" aria-labelledby="s5">
  <h2 id="s5">Con tutto quello che serve.</h2>
  <ul>${altri.map(([t, l]) => `<li><a href="${l}">${t}</a></li>`).join('')}</ul>
  <p>Puoi chiedermi una cosa sola o tutto insieme. Se serve uno stampatore o uno sviluppatore, lo porto io.</p>
  <a class="ap-ln" href="/servizi/">Tutti i servizi</a>
</section>

<section class="ap-r ap-chi" aria-labelledby="s6">
  <h2 id="s6"><small>Chi sono</small> Piacere, Andrea.</h2>
  <p>Ho studiato Art Direction alla NABA di Milano e lavoro in proprio a Merate. Decido con te cosa dire, poi scrivo, fotografo, disegno e metto online.</p>
  <a class="ap-ln" href="/chi-sono/">Qualcosa in più su di me</a>
  <div class="ap-f">${ph(F.luce, { alt: 'Lampadario di cristallo acceso in una sala buia, fotografato da Andrea Sironi' })}</div>
</section>
${faqA(domande, 'Prima che tu me lo chieda.')}
${chiusura({ where: 'home-cta' })}`;

  return page({
    path: '/', current: '/', bodyClass: 'is-apple',
    title: 'Andrea Sironi — Comunicazione per aziende e locali in Brianza',
    description: 'Tutta la tua comunicazione, e parli solo con me. Strategia, logo, sito, foto, social, stampa e pubblicità per aziende e locali tra Lecco, Monza e Milano.',
    body,
    ld: [personLd(),
      { '@type': 'ProfessionalService', '@id': `${U}/#servizio`, name: 'Andrea Sironi — Art director e marketing strategist', url: `${U}/`, email: site.email, telephone: site.phone, founder: { '@id': `${U}/#andrea` }, image: `${U}/og/andrea-sironi.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.province, addressCountry: 'IT' },
        areaServed: ['Provincia di Lecco', 'Provincia di Monza e della Brianza', 'Provincia di Como', 'Provincia di Bergamo', 'Città metropolitana di Milano'].map((n) => ({ '@type': 'AdministrativeArea', name: n })),
        makesOffer: paths.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${p.name}: ${p.title}`, description: p.goal } })) },
      { '@type': 'WebSite', '@id': `${U}/#sito`, url: `${U}/`, name: 'Andrea Sironi', inLanguage: 'it-IT', publisher: { '@id': `${U}/#andrea` } }],
  });
}
