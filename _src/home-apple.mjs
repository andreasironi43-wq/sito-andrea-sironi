// Home in stile Apple: nero, un servizio alla volta, i lavori mostrati dentro i dispositivi.
// Nessun effetto legato allo scorrimento. Solo questa pagina usa home.css.
import { site, paths } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';

const U = site.url;
// Le foto sono di lavori reali: si usano senza nomi, loghi o volti riconoscibili.
// "Il tuo locale" e "La tua azienda" sono esempi inventati.
const F = { bar: 'indexhtml-03-ed362df92f', luce: 'lavori-20-075cf9ecfd', mattoni: 'lavori-22-5c092e2211' };
const griglia = ['lavori-24-27f0cb6bd5', 'lavori-13-b96b17a01b', 'lavori-34-70b256d8f0', 'lavori-32-35af0985af', 'lavori-12-5ee3474b96', 'lavori-08-b4d1a27e79', 'lavori-33-40351bfcd4', 'lavori-15-f31db83a79', 'lavori-35-dfd39ddb98', 'lavori-18-6e148a8099', 'lavori-25-48be583b57', 'lavori-21-1d6a8a902d'];
const ph = (n, { w = 440, h = 550, alt = '', load = 'loading="lazy"' } = {}) => `<img src="/img/${n}.webp" width="${w}" height="${h}" alt="${esc(alt)}" ${load} decoding="async">`;
const barra = '<i></i><i></i>';

// Dispositivi disegnati in CSS: dentro, 1em = 1% della larghezza dello schermo.
const telefono = (dentro, cls = '') => `<div class="ap-tel ${cls}"><div><div>${dentro}</div></div></div>`;
const portatile = (dentro, cls = '') => `<div class="ap-lap ${cls}"><div><div>${dentro}</div></div><i></i></div>`;
const sitoLocale = (load) => `<div class="ap-w">${ph(`${F.bar}-480`, { w: 480, h: 600, load })}<p class="ap-wn"><b>Il tuo locale</b><span class="ap-mn">${barra}</span></p><div><strong>Stasera<br>siamo aperti.</strong><p><u>Prenota</u><u class="o">Guarda il menu</u></p></div></div>`;
const sitoLargo = (foto, nome, voci, titolo, tasto, o) => `<div class="ap-w">${ph(foto, o)}<p class="ap-wn"><b>${nome}</b><span>${voci.map((v) => `<em>${v}</em>`).join('')}</span></p><div><strong>${titolo}</strong><p><u>${tasto}</u></p></div></div>`;
const profilo = (load) => `<div class="ap-ig"><p>${ph(F.luce, { load })}<span><b>Il tuo profilo</b><em>I tuoi post</em></span></p><div>${griglia.map((n) => ph(n, { load })).join('')}</div></div>`;
const ricerca = `<div class="ap-ri"><p>serramenti merate</p><div><small>Sponsorizzato</small><b>Serramenti su misura a Merate</b><span>Sopralluogo in zona e preventivo scritto.</span></div><i></i><i></i></div>`;

// Un servizio: nome, frase, una riga, un link.
const testo = (id, nome, frase, riga, href, link) => `<div class="ap-x"><h2 id="${id}"><small>${nome}</small> ${frase}</h2><p>${riga}</p><a class="ap-ln" href="${href}">${link}</a></div>`;

const altri = [
  ['Strategia.', '/servizi/strategie-marketing/'],
  ['Logo e immagine.', '/servizi/identita-visiva/'],
  ['Menu e cataloghi.', '/servizi/#identita'],
  ['Newsletter.', '/servizi/#regia'],
];
const domande = [
  ['Quanto costa?', 'Dipende da cosa ti serve. Dopo la prima chiacchierata hai un prezzo scritto. Il budget per gli annunci è a parte, e lo decidi tu.'],
  ['Fai tutto da solo?', 'Strategia, testi, foto e grafica li faccio io. Per la stampa e lo sviluppo coinvolgo chi serve e lo coordino. Se un lavoro è troppo grande per i tuoi tempi, te lo dico prima di cominciare.'],
  ['Devo legarmi per un anno?', 'No. Si può fare anche un lavoro solo. Se andiamo avanti mese per mese, ti fermi quando vuoi.'],
  ['Quando vedo i risultati?', 'Con gli annunci qualche segnale arriva in poche settimane. Per farsi conoscere davvero servono mesi.'],
  ['Quanto tempo devo dedicarci?', 'Un\'ora all\'inizio per raccontarmi la tua attività, poi pochi minuti per dire sì o no.'],
];

export function homeApple() {
  const su = 'fetchpriority="high"';
  const body = `
<section class="ap-h" aria-labelledby="h1">
  <div class="ap-ht">
    <h1 id="h1">Tutta la tua <b>comunicazione.</b> <span>Parli solo con me.</span></h1>
    <p>Sito, social, foto e Google Ads per aziende e locali in Brianza.</p>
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
    <div class="ap-d" aria-hidden="true">${telefono(profilo('loading="lazy"'))}</div>
  </section>
  <section class="ap-t largo" aria-labelledby="s4">
    ${testo('s4', 'Google Ads', 'Ti cercano già. Fatti&nbsp;trovare.', 'Annunci solo nella tua zona e solo per quello che vendi.', '/servizi/#regia', 'Come funzionano')}
    <div class="ap-c" aria-hidden="true"><p>serramenti su misura merate</p><div><small><b>Sponsorizzato</b> · latuaazienda.it</small><strong>Serramenti su misura a Merate</strong><span>Sopralluogo in zona e preventivo scritto.</span></div></div>
  </section>
</div>

<section class="ap-r" aria-labelledby="s5">
  <h2 id="s5"><small>E il resto</small></h2>
  <ul>${altri.map(([t, l]) => `<li><a href="${l}">${t}</a></li>`).join('')}</ul>
  <p>Se serve uno stampatore o uno sviluppatore, lo porto io. Tu continui a parlare con me.</p>
  <a class="ap-ln" href="/chi-sono/">Chi sono</a>
</section>

<section class="ap-q" aria-labelledby="faq-t">
  <h2 id="faq-t">Prima che tu me lo chieda.</h2>
  <div class="faq">${domande.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</section>

<section class="ap-e" id="contatto" aria-labelledby="ct-t">
  <h2 id="ct-t">Allora, <span>ne parliamo?</span></h2>
  <p>Mezz'ora, gratis. Rispondo sempre io.</p>
  <p class="ap-az"><a class="ap-bt" href="/contatti/" data-where="home-cta">Scrivimi due righe</a><a class="ap-ln" href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-cta">WhatsApp</a></p>
</section>`;

  return page({
    path: '/', current: '/', bodyClass: 'is-apple',
    title: 'Andrea Sironi — Sito, social e Google Ads per aziende in Brianza',
    description: 'Tutta la tua comunicazione, e parli solo con me. Sito, social, foto, Google Ads e grafica per aziende e locali tra Lecco, Monza e Milano.',
    body,
    ld: [personLd(),
      { '@type': 'ProfessionalService', '@id': `${U}/#servizio`, name: 'Andrea Sironi — Art director e marketing strategist', url: `${U}/`, email: site.email, telephone: site.phone, founder: { '@id': `${U}/#andrea` }, image: `${U}/og/andrea-sironi.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.province, addressCountry: 'IT' },
        areaServed: ['Provincia di Lecco', 'Provincia di Monza e della Brianza', 'Provincia di Como', 'Provincia di Bergamo', 'Città metropolitana di Milano'].map((n) => ({ '@type': 'AdministrativeArea', name: n })),
        makesOffer: paths.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${p.name}: ${p.title}`, description: p.goal } })) },
      { '@type': 'WebSite', '@id': `${U}/#sito`, url: `${U}/`, name: 'Andrea Sironi', inLanguage: 'it-IT', publisher: { '@id': `${U}/#andrea` } }],
  });
}
