// Home diretta: cosa faccio, come funziona, quanto impegna. Nessun effetto legato allo scorrimento.
// Solo questa pagina usa home.css.
import { site, paths } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';

const U = site.url;
// Ogni servizio è un riquadro: colore, titolo, una riga, e dentro un esempio di quello che si riceve.
// "La tua azienda" è un marchio inventato: nessun cliente reale.
const ok = '<i class="v"></i>';
// Le foto sono di lavori reali: si usano senza nomi, loghi o volti riconoscibili.
const ph = (n, w = 440, h = 550, c = '') => `<img src="/img/${n}.webp"${c ? ` class="${c}"` : ''} width="${w}" height="${h}" alt="" loading="lazy" decoding="async">`;
const F = { bar: 'indexhtml-03-ed362df92f', vassoio: 'lavori-35-dfd39ddb98', sala: 'lavori-18-6e148a8099', dolce: 'lavori-33-40351bfcd4', polpo: 'lavori-24-27f0cb6bd5', drink: 'lavori-08-b4d1a27e79', luce: 'lavori-20-075cf9ecfd', piatto: 'lavori-12-5ee3474b96', margarita: 'lavori-13-b96b17a01b', biscotti: 'lavori-34-70b256d8f0', mattoni: 'lavori-22-5c092e2211', chef: 'lavori-25-48be583b57' };
// Ritmo della pagina: un blocco, poi testo libero sullo sfondo, poi di nuovo un blocco.
const altri = [
  ['Logo e identità', 'Ti riconoscono dal furgone al biglietto da visita.', '/servizi/identita-visiva/'],
  ['Strategia', 'Prima di spendere, capiamo dove ha senso farlo.', '/servizi/strategie-marketing/'],
  ['Newsletter', 'Una mail ogni tanto a chi ha già comprato da te.', '/servizi/#regia'],
  ['Stampa e insegne', 'Menu, cataloghi, vetrine. Con lo stampatore parlo io.', '/servizi/#identita'],
];
// Testi della home: si parla a un titolare, come di persona. Frasi intere, niente slogan in serie.
const passi = [
  ['Ci sentiamo', 'Mezz\'ora, gratis. Mi racconti come va e cosa vorresti cambiare.'],
  ['Ti scrivo una proposta', 'Una pagina con cosa farei, i tempi e il prezzo. Stampa e fornitori sono indicati a parte.'],
  ['Mi metto al lavoro', 'Hai un solo numero da chiamare, il mio. A te chiedo solo di approvare.'],
  ['Guardiamo com\'è andata', 'Ti mostro cosa ha funzionato e cosa no, con parole normali.'],
];
const domande = [
  ['Quanto costa?', 'Dipende da cosa ti serve, e non mi piace dire cifre a caso. Dopo la prima chiacchierata hai un prezzo scritto. Il budget per gli annunci su Google e Instagram è a parte, e lo decidi tu.'],
  ['Devo legarmi per un anno?', 'No. Si può fare anche un lavoro solo. Se andiamo avanti mese per mese, ti fermi quando vuoi.'],
  ['Quando vedo i risultati?', 'Con gli annunci qualche segnale arriva in poche settimane. Per farsi conoscere davvero servono mesi. Prima di partire decidiamo insieme cosa guardare per capire se funziona.'],
  ['Quanto tempo devo dedicarci?', 'Un\'ora all\'inizio per raccontarmi la tua attività, poi pochi minuti per dire sì o no.'],
];

export function homeApple() {
  const body = `
<section class="ho" aria-labelledby="h1">
  <div class="ho-t">
    <h1 id="h1">Fai bene il tuo lavoro. <em>Facciamolo sapere.</em></h1>
    <p>Mi occupo di sito, social, Google Ads, foto e grafica per aziende, ristoranti e hotel in Brianza. Sono Andrea Sironi, e parli sempre con me.</p>
    <p class="az"><a class="bt" href="/contatti/" data-where="home-hero">Parliamone</a><a class="ln" href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-hero">Scrivimi su WhatsApp</a></p>
  </div>
  <img src="/img/${F.bar}.webp" width="880" height="1100" alt="Bancone di un bar con bottiglie e due sgabelli, fotografato da Andrea Sironi" fetchpriority="high">
</section>

<section class="se" id="servizi" aria-labelledby="off-t">
  <h2 class="lg" id="off-t">Di cosa hai bisogno?</h2>

  <article class="bk bk-sito">
    <div><h3>Sito web</h3><p>Chi ti cerca capisce subito cosa fai e come contattarti. Quando cambia qualcosa, lo aggiorni tu.</p><a class="ln" href="/servizi/sito-web/">Come faccio i siti</a></div>
    <div class="tel" aria-hidden="true"><div><b>La tua azienda.</b><strong>Dolci fatti qui, ogni mattina.</strong><u>Ordina</u>${ph(F.vassoio)}</div></div>
  </article>

  <article class="fo">
    <div class="lb"><h3>Foto e video</h3><div><p>Passo mezza giornata da te e fotografo quello che fai davvero. Niente immagini comprate.</p><a class="ln" href="/servizi/content-creator/">Come lavoro</a></div></div>
    <div class="fo-g" aria-hidden="true">${[F.polpo, F.luce, F.drink, F.mattoni, F.dolce].map((n) => ph(n)).join('')}</div>
  </article>

  <div class="cp">
    <article class="bk bk-social">
      <h3>Social</h3><p>Ogni mese ti preparo il calendario. Tu lo guardi, dici sì o cambi qualcosa, e io pubblico.</p>
      <div class="cal" aria-hidden="true"><p>${ph(F.piatto)}<b>Lun</b><span>Il piatto di oggi</span>${ok}</p><p>${ph(F.chef)}<b>Mer</b><span>Chi sta in cucina</span>${ok}</p><p>${ph(F.margarita)}<b>Ven</b><span>Cosa fate sabato?</span><em>Approva</em></p></div>
      <a class="ln" href="/servizi/social-media-manager/">Come li gestisco</a>
    </article>
    <article class="ads">
      <h3>Google Ads e annunci</h3><p>Quando qualcuno cerca quello che vendi, può trovare te. Il budget lo decidiamo insieme.</p>
      <div class="cerca" aria-hidden="true"><p>serramenti su misura merate</p><small>Sponsorizzato</small><b>La tua azienda, a Merate</b><span>Chiedi un preventivo gratuito.</span></div>
      <a class="ln" href="/servizi/#regia">Come funzionano</a>
    </article>
  </div>

  <ul class="al">${altri.map(([t, d, l]) => `<li><a href="${l}"><h3>${esc(t)}</h3><p>${esc(d)}</p></a></li>`).join('')}</ul>
</section>

<section class="se" aria-labelledby="come-t">
  <h2 class="lg" id="come-t">Si comincia con una chiacchierata.</h2>
  <ol class="ps">${passi.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
</section>

<section class="bk bk-chi" aria-labelledby="chi-t">
  <h2 id="chi-t">Risponde sempre Andrea.</h2>
  <div><p>Ho studiato Art Direction alla NABA di Milano e lavoro in proprio a Merate. Scrivo, fotografo, disegno e metto online. Se serve uno stampatore o uno sviluppatore, lo coordino io.</p>
  <p class="ll"><a class="ln" href="/ristoranti/">Ho un locale</a><a class="ln" href="/pmi/">Ho un'azienda</a><a class="ln" href="/chi-sono/">Qualcosa in più su di me</a></p></div>
</section>

<section class="se dom" aria-labelledby="faq-t">
  <h2 class="lg" id="faq-t">Prima che tu me lo chieda.</h2>
  <div class="faq">${domande.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</section>

<section class="bk bk-cta" id="contatto" aria-labelledby="ct-t">
  <h2 id="ct-t">Allora,<br>ne parliamo?</h2>
  <p>Raccontami cosa fai e cosa vorresti cambiare. In mezz'ora, gratis, ti dico cosa farei al posto tuo.</p>
  <a class="bt" href="/contatti/" data-where="home-cta">Scrivimi due righe</a>
  <p class="ll"><a class="ln" href="${site.whatsapp}" target="_blank" rel="noopener" data-where="home-cta">WhatsApp</a><a class="ln" href="mailto:${site.email}" data-where="home-cta">${site.email}</a><a class="ln" href="tel:${site.phone}" data-where="home-cta">${site.phoneLabel}</a></p>
</section>`;

  return page({
    path: '/', current: '/', bodyClass: 'is-apple',
    title: 'Andrea Sironi — Sito, social e Google Ads per aziende in Brianza',
    description: 'Fai bene il tuo lavoro, facciamolo sapere. Sito, social, Google Ads, foto e grafica per aziende, ristoranti e hotel tra Lecco, Monza e Milano.',
    body,
    ld: [personLd(),
      { '@type': 'ProfessionalService', '@id': `${U}/#servizio`, name: 'Andrea Sironi — Art director e marketing strategist', url: `${U}/`, email: site.email, telephone: site.phone, founder: { '@id': `${U}/#andrea` }, image: `${U}/og/andrea-sironi.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.province, addressCountry: 'IT' },
        areaServed: ['Provincia di Lecco', 'Provincia di Monza e della Brianza', 'Provincia di Como', 'Provincia di Bergamo', 'Città metropolitana di Milano'].map((n) => ({ '@type': 'AdministrativeArea', name: n })),
        makesOffer: paths.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${p.name}: ${p.title}`, description: p.goal } })) },
      { '@type': 'WebSite', '@id': `${U}/#sito`, url: `${U}/`, name: 'Andrea Sironi', inLanguage: 'it-IT', publisher: { '@id': `${U}/#andrea` } }],
  });
}
