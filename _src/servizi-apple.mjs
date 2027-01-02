// Servizi in stile Apple: la pagina con le tre situazioni e le cinque pagine di dettaglio.
import { site, doors, route, paths, services } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';
import { F, telefono, portatile, sitoLargo, sitoLocale, profilo, foglio, oggetti, calendario, mosaico, modifica, campioni, primaDopo, zona, annuncio, domande, faqA, chiusura } from './apple.mjs';

const U = site.url;
const crumbLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: U + path })) });
const faqLd = (list) => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const passi = (lista) => `<ol class="ap-p">${lista.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`;
const sitoAzienda = (o = {}) => sitoLargo(F.mattoni, 'La tua azienda', ['Lavori', 'Azienda', 'Contatti'], 'Arredi per esterni,<br>fatti qui.', 'Chiedi un preventivo', o);

const immagini = { direzione: foglio, identita: oggetti, regia: calendario };

export function servicesIndex() {
  const voce = ([t, sub, d, l]) => `<details><summary><span><b>${esc(t)}</b><i>${esc(sub)}</i></span></summary><p>${esc(d)}${l ? `<br><a class="ap-ln" href="${l}" aria-label="Come funziona: ${esc(t)}">Come funziona</a>` : ''}</p></details>`;
  const faq = [...domande, ['Lavori solo con ristoranti e hotel?', 'È il settore in cui ho lavorato di più, ma non l\'unico. Ho lavorato anche con aziende industriali e tecnologiche.']];
  const body = `
<section class="ap-h" aria-labelledby="h1">
  <div class="ap-ht"><h1 id="h1">Di cosa hai <b>bisogno?</b></h1><p>Scegli la frase che ti somiglia. Poi parli solo con me.</p></div>
  <ul class="ap-po">${doors.map((p) => `<li><a href="#${p.id}"><b>${esc(p.quote)}</b><span class="ap-ln">${esc(p.title.slice(0, -1))}</span></a></li>`).join('')}</ul>
</section>
${doors.map((p) => `
<section class="ap-s" id="${p.id}" aria-labelledby="${p.id}-t">
  <div class="ap-x"><h2 id="${p.id}-t"><small>${esc(p.title.slice(0, -1))}</small> ${esc(p.em)}</h2><p>${esc(p.text)}</p></div>
  <div class="ap-sg">
    <div class="ap-sv" aria-hidden="true">${immagini[p.id]}</div>
    <div>
      ${p.groups.map(([t, l]) => `${t ? `<h3>${esc(t)}</h3>` : ''}<div class="faq ap-v">${l.map(voce).join('')}</div>`).join('')}
      <dl><div><dt>Come funziona</dt><dd>${esc(p.how)}.</dd></div><div><dt>Cosa ti resta</dt><dd>${esc(p.keep)}.</dd></div></dl>
      <a class="ap-bt" href="/contatti/?tipo=${p.id}" data-where="servizi-${p.id}">Parliamone</a>
    </div>
  </div>
</section>`).join('')}

<section class="ap-k" aria-labelledby="mod-t"><h2 id="mod-t">Quattro passi.</h2>${passi(route)}</section>
${faqA(faq, 'Prima che tu me lo chieda.')}
${chiusura({ where: 'servizi-cta', titolo: 'Nessuna delle tre? <span>Raccontamela tu.</span>' })}`;

  return page({
    path: '/servizi/', current: '/servizi/', bodyClass: 'is-apple',
    title: 'Servizi: strategia, identità, sito e social | Andrea Sironi',
    description: 'Tutta la comunicazione per PMI, ristoranti e hotel in Brianza, con un solo referente: strategia, identità, sito, foto, video, stampa, social e Google Ads.',
    body,
    ld: [personLd(), crumbLd([['Home', '/'], ['Servizi', '/servizi/']]), faqLd(faq),
      ...paths.map((p) => ({ '@type': 'Service', name: `${p.name}: ${p.title}`, description: p.goal, provider: { '@id': `${U}/#andrea` }, url: `${U}/servizi/#${p.id}`, areaServed: 'Lombardia' }))],
  });
}

// Nome, frase, riga, immagine di apertura e un momento tutto suo per ogni pagina. Il resto viene da content.mjs.
const su = 'fetchpriority="high"';
const v1 = (x, c = '') => `<div class="ap-v1 ${c}" aria-hidden="true">${x}</div>`;
const schede = {
  'strategie-marketing': ['Strategia', 'Prima si capisce. <span>Poi si spende.</span>', 'Guardo il tuo settore, chi hai intorno e chi ti sceglie. Poi ti dico dove conviene investire, e dove no.', v1(foglio),
    ['Una frase che sia solo tua.', 'Un esempio inventato: la prima va bene per chiunque, la seconda per uno solo.', primaDopo, 1]],
  'identita-visiva': ['Logo e immagine', 'Ti riconoscono da&nbsp;lontano.', 'Logo, colori, caratteri e stile delle foto. Li disegno partendo da come lavori e li porto su quello che usi ogni giorno.', v1(oggetti),
    ['Pochi segni. Sempre gli stessi.', 'Un carattere, tre colori e due regole. Così chiunque lavori per te li usa bene.', campioni]],
  'sito-web': ['Sito web', 'Si capisce subito.', 'Struttura, testi e grafica, pensati prima per il telefono. È su WordPress, così lo aggiorni anche tu.', v1(portatile(sitoAzienda({ load: su })) + telefono(sitoLocale('')), 'ap-v2'),
    ['Cambi gli orari in un minuto.', 'Scrivi, premi Pubblica, fatto. Ti mostro come si fa finché non sei autonomo.', modifica]],
  'content-creator': ['Foto e video', 'Bello come dal vivo.', 'Vengo da te e fotografo prodotti, spazi e persone al lavoro. Ti consegno tutto pronto per sito, social e stampa.', mosaico(su), null],
  'social-media-manager': ['Social', 'Un mese già pronto.', 'Instagram e Facebook, seguiti ogni mese. Preparo il calendario, tu dici sì, io pubblico e guardo i messaggi.', v1(calendario),
    ['Si vede che è il tuo.', 'Stessi colori, stesso modo di parlare. Chi apre il profilo capisce subito dov\'è.', `<div class="ap-ta">${telefono(profilo('loading="lazy"'))}</div>`]],
  'google-ads': ['Google Ads', 'Ti cercano già. <span>Fatti trovare.</span>', 'Quando qualcuno cerca quello che vendi, nella tua zona, può trovare te. Il budget lo decidiamo insieme.', `<div class="ap-va">${annuncio}</div>`,
    ['Solo dove lavori.', 'Gli annunci escono nella zona che scegli tu, non in tutta Italia.', zona]],
};

export function servicePage(slug) {
  const s = services[slug];
  const [nome, frase, riga, img, momento] = schede[slug];
  // Come si svolge e cosa resta fuori stanno tra le domande: la pagina resta corta.
  const faq = [['Come si svolge?', s.steps.map(([t, d], i) => `${i + 1}. ${t}. ${d}`).join('\n')], ...s.faq, ['Cosa non è compreso?', s.out]];
  const path = `/servizi/${slug}/`;
  const altre = Object.entries(schede).filter(([k]) => k !== slug);
  const body = `
<section class="ap-h" aria-labelledby="h1">
  <div class="ap-ht"><h1 id="h1"><small>${esc(nome)}</small> ${frase}</h1><p>${esc(riga)}</p>
    <p class="ap-az"><a class="ap-bt" href="/contatti/?tipo=${s.path}" data-where="servizio-${slug}">Parliamone</a><a class="ap-ln" href="#comprende">Cosa comprende</a></p></div>
  ${img}
</section>

<section class="ap-w3" aria-labelledby="when-t"><h2 id="when-t">Ti riconosci?</h2><ul>${s.when.map((w) => `<li>${esc(w)}.</li>`).join('')}</ul></section>

${momento ? `<section class="ap-m" aria-labelledby="mom-t"><div class="ap-x"><h2 id="mom-t">${esc(momento[0])}</h2><p>${esc(momento[1])}</p></div><div class="ap-mv"${momento[3] ? '' : ' aria-hidden="true"'}>${momento[2]}</div></section>` : ''}

<section class="ap-i" id="comprende" aria-labelledby="inc-t"><h2 id="inc-t">Cosa comprende.</h2>
  <div class="n${s.items.length}">${s.items.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
  <div class="ap-o"><h3>Alla fine hai in mano</h3><ul>${s.outputs.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div></section>

${faqA(faq, 'Prima che tu me lo chieda.')}

<section class="ap-r ap-al" aria-labelledby="rel-t"><h2 id="rel-t"><small>Gli altri servizi</small></h2><ul>${altre.map(([k, [n]]) => `<li><a href="/servizi/${k}/">${esc(n)}</a></li>`).join('')}</ul></section>
${chiusura({ where: `servizio-${slug}-cta`, tipo: s.path })}`;

  return page({
    path, current: '/servizi/', bodyClass: 'is-apple', title: s.seoTitle, description: s.description, body,
    ld: [personLd(), crumbLd([['Home', '/'], ['Servizi', '/servizi/'], [s.h1, path]]), faqLd(faq),
      { '@type': 'Service', name: s.h1, serviceType: s.h1, description: s.description, provider: { '@id': `${U}/#andrea` }, url: U + path,
        areaServed: ['Provincia di Lecco', 'Provincia di Monza e della Brianza', 'Città metropolitana di Milano'].map((n) => ({ '@type': 'AdministrativeArea', name: n })) }],
  });
}
