// Home in stile Apple: nero, un servizio alla volta, i lavori mostrati dentro i dispositivi.
// Nessun effetto legato allo scorrimento. Stili in apple.css, pezzi comuni in apple.mjs.
import { site, paths } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';
import { F, ph, telefono, portatile, sitoLocale, sitoLargo, profilo, ricerca, testo, calendario, annuncio, domande, faqA, chiusura } from './apple.mjs';

const U = site.url;
const altri = [
  ['Strategia', '/servizi/strategie-marketing/'], ['Nome', '/servizi/#direzione'], ['Logo', '/servizi/identita-visiva/'],
  ['Testi', '/servizi/#direzione'], ['Video', '/servizi/content-creator/'], ['Menu', '/servizi/#identita'],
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
    <p class="ap-az"><a class="ap-bt" href="/contatti/" data-where="home-hero">Parliamone</a><a class="ap-ln" href="#servizi">I servizi</a></p>
  </div>
  <div class="ap-hd" aria-hidden="true">
    ${telefono(profilo(''), 'sx')}${telefono(ricerca, 'dx')}
    ${telefono(sitoLocale(su), 'ce')}
    ${portatile(sitoLargo(F.bar, 'Il tuo locale', ['Menu', 'Dove siamo', 'Prenota'], 'Stasera<br>siamo aperti.', 'Prenota un tavolo', { w: 880, h: 1100 }), 'ce')}
  </div>
</section>

<div class="ap-g" id="servizi">
  <section class="ap-t largo" aria-labelledby="s1">
    ${testo('s1', 'Sito web', 'Si capisce subito.', 'Cosa fai, dove sei, come chiamarti. Lo aggiorni tu, da solo.', '/servizi/sito-web/', 'Come faccio i siti')}
    <div class="ap-d" aria-hidden="true">${portatile(sitoLargo(F.mattoni, 'La tua azienda', ['Lavori', 'Azienda', 'Contatti'], 'Arredi per esterni,<br>fatti qui.', 'Chiedi un preventivo'))}</div>
  </section>
  <section class="ap-t ap-foto" aria-labelledby="s2">
    ${testo('s2', 'Foto e video', 'Bello come dal vivo.', 'Mezza giornata da te. Fotografo quello che fai davvero.', '/servizi/content-creator/', 'Come lavoro')}
    <div class="ap-f">${ph(F.luce, { alt: 'Lampadario di cristallo acceso in una sala buia, fotografato da Andrea Sironi' })}</div>
  </section>
  <section class="ap-t ap-soc" aria-labelledby="s3">
    ${testo('s3', 'Social', 'Un mese già pronto.', 'Ti mando il calendario. Tu dici sì, io pubblico.', '/servizi/social-media-manager/', 'Come li gestisco')}
    <div class="ap-d" aria-hidden="true">${calendario}</div>
  </section>
  <section class="ap-t largo" aria-labelledby="s4">
    ${testo('s4', 'Google Ads', 'Ti cercano già. Fatti&nbsp;trovare.', 'Annunci solo nella tua zona e solo per quello che vendi.', '/servizi/google-ads/', 'Come funzionano')}
    ${annuncio}
  </section>
</div>

<section class="ap-r ap-tt" aria-labelledby="s5">
  <h2 id="s5">E tutto quello che ci sta intorno.</h2>
  <ul>${altri.map(([t, l]) => `<li><a href="${l}">${t}</a></li>`).join('')}</ul>
  <p>Puoi chiedermi una cosa sola o tutto insieme. Se serve uno stampatore o uno sviluppatore, lo porto io.</p>
  <a class="ap-ln" href="/servizi/">Tutti i servizi</a>
</section>

<section class="ap-r ap-chi" aria-labelledby="s6">
  <h2 id="s6"><small>Chi sono</small> Piacere, Andrea.</h2>
  <p>Ho studiato Art Direction alla NABA di Milano e lavoro in proprio a Merate. Decido con te cosa dire, poi scrivo, fotografo, disegno e metto online.</p>
  <a class="ap-ln" href="/chi-sono/">Qualcosa in più su di me</a>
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
