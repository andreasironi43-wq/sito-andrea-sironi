// Chi sono e Contatti in stile Apple.
import { site } from './content.mjs';
import { esc, page, personLd } from './layout.mjs';
import { ph, zona, chiusura } from './apple.mjs';

const U = site.url;
const crumbLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: U + path })) });
// Frase che si accende parola per parola mentre si scorre (apple.js).
const accesa = (t) => `<p class="ap-lu">${t.split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ')}</p>`;

export function about() {
  const regole = [
    ['Parli con me.', 'Nessuno in mezzo, nessun messaggio che si perde nei passaggi.'],
    ['Prima si decide, poi si spende.', 'Ogni lavoro parte da un\'analisi, anche breve. Se qualcosa non ti serve, te lo dico.'],
    ['Un\'idea sola.', 'Sito, social, foto e stampa nascono insieme. Per questo si riconoscono.'],
    ['Uso l\'AI, ma decido io.', 'Mi serve per esplorare e fare prima. Le scelte restano mie e tue.'],
  ];
  const breve = [
    ['Cosa faccio', 'Art director e marketing strategist, in proprio.'],
    ['Studi', 'NABA Milano, Art Direction & Graphic Design.'],
    ['Con chi ho lavorato di più', 'Ristoranti, bar e hotel. Ma anche aziende industriali e tecnologiche.'],
    ['Di persona', 'Brianza, Lecco, Monza, Como, Bergamo, Milano.'],
    ['A distanza', 'Strategia, sito e social in tutto il Nord Italia.'],
  ];
  const body = `
<section class="ap-h" aria-labelledby="h1">
  <div class="ap-ht"><h1 id="h1"><small>Andrea Sironi</small> Art director per formazione. <span>Strategist per metodo.</span></h1><p>Lavoro in proprio a Merate. Decido con te cosa dire, e poi lo realizzo.</p>
    <p class="ap-az"><a class="ap-bt" href="/contatti/" data-where="chi-sono">Parliamone</a><a class="ap-ln" href="/#come">Come lavoro</a></p></div>
  ${site.portrait ? `<div class="ap-rt">${ph(site.portrait, { w: 1200, h: 1500, alt: 'Andrea Sironi', load: 'fetchpriority="high"' })}</div>` : ''}
</section>

<section class="ap-lb" aria-label="Il mio percorso">${accesa('Vengo dalla grafica. Lavorando con locali, hotel e aziende ho visto che il problema quasi mai era la grafica. Era cosa dire, a chi, in che ordine. Così ho iniziato a lavorare su quello. Ma non ho smesso di fare: un\'idea che resta su carta non cambia niente.')}</section>

<section class="ap-foto-sola" aria-label="Una mia foto"><div class="ap-f">${ph('lavori-07-4da4d59ab2', { w: 640, h: 800, alt: 'Bancone di un bar con macchina del caffè e bottiglie, fotografato da Andrea Sironi' })}</div></section>

<section class="ap-w3 ap-w4" aria-labelledby="reg-t"><h2 id="reg-t">Quattro cose che non cambio.</h2><ul>${regole.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ul></section>

<section class="ap-i ap-br" aria-labelledby="br-t"><h2 id="br-t">In breve.</h2><div>${breve.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></section>

<section class="ap-r" aria-labelledby="con-t">
  <h2 id="con-t">Funziona bene con chi vuole decidere insieme.</h2>
  <p>Funziona peggio con chi cerca solo qualcuno che faccia i post.</p>
  <p class="ap-az"><a class="ap-ln" href="/ristoranti/">Ho un locale</a><a class="ap-ln" href="/pmi/">Ho un'azienda</a></p>
</section>
${chiusura({ where: 'chi-sono-cta' })}`;

  return page({
    path: '/chi-sono/', current: '/chi-sono/', bodyClass: 'is-apple',
    title: 'Chi sono: Andrea Sironi, art director e marketing strategist | Merate',
    description: 'Formazione NABA in Art Direction, base a Merate: aiuto PMI, ristoranti e hotel a decidere cosa dire e poi lo realizzo. Chi sono e come lavoro.',
    body,
    ld: [{ ...personLd(), description: 'Art director e marketing strategist indipendente con base a Merate (LC).' }, crumbLd([['Home', '/'], ['Chi sono', '/chi-sono/']]),
      { '@type': 'ProfilePage', url: `${U}/chi-sono/`, mainEntity: { '@id': `${U}/#andrea` } }],
  });
}

// I valori di "type" e "budget" devono restare quelli accettati da api/contact.js.
const tipi = [
  ['direzione', 'Strategia e posizionamento', 'Non so da dove partire'],
  ['identita', 'Identità, sito, foto e video', 'Devo sistemare o rifare'],
  ['regia', 'Comunicazione continuativa', 'Devo farmi trovare, sempre'],
  ['', 'Non lo so ancora', 'Te lo spiego a voce'],
];
const budget = ['Fino a 3.000 €', '3.000 – 8.000 €', '8.000 – 20.000 €', 'Oltre 20.000 €', 'Preferisco parlarne'];

export function contact() {
  const body = `
<section class="ap-h" aria-labelledby="h1">
  <div class="ap-ht"><h1 id="h1">Scrivimi. <span>Rispondo io.</span></h1><p>Non serve avere le idee chiare. Basta dirmi cosa non funziona.</p></div>
  <ul class="ap-co">
    <li><a href="${site.whatsapp}" target="_blank" rel="noopener" data-where="contatti-rapido"><b>WhatsApp</b><span>Per fare prima</span></a></li>
    <li><a href="tel:${site.phone}" data-where="contatti-rapido"><b>Telefono</b><span>${site.phoneLabel}</span></a></li>
    <li><a href="mailto:${site.email}" data-where="contatti-rapido"><b>Email</b><span>${site.email}</span></a></li>
  </ul>
</section>

<section class="ap-fm" aria-labelledby="form-t">
  <h2 id="form-t">Oppure da qui.</h2>
  <form class="form" id="contact-form" novalidate data-email="${site.email}" data-wa="${site.whatsapp}" aria-describedby="form-note">
    <fieldset class="field ap-ti" aria-describedby="err-type"><legend>Cosa ti serve?</legend><div>${tipi.map(([id, v, l]) => `<label><input type="radio" name="type" value="${v}" data-id="${id}" required><span>${l}</span></label>`).join('')}</div><p class="err" id="err-type" aria-live="polite"></p></fieldset>
    <div class="field"><label for="f-name">Come ti chiami?</label><input class="input" id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="err-name" maxlength="120"><p class="err" id="err-name" aria-live="polite"></p></div>
    <div class="field"><label for="f-email">La tua email</label><input class="input" id="f-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required aria-describedby="err-email" maxlength="200"><p class="err" id="err-email" aria-live="polite"></p></div>
    <div class="field"><label for="f-msg">Raccontami la situazione</label><p class="hint" id="hint-msg">Cosa fai, cosa non funziona, entro quando ti serve.</p><textarea class="input" id="f-msg" name="message" enterkeyhint="done" required aria-describedby="hint-msg err-message" maxlength="5000"></textarea><p class="err" id="err-message" aria-live="polite"></p></div>
    <details class="ap-pi"><summary>Aggiungi azienda e budget <span>(facoltativo)</span></summary>
      <div class="field"><label for="f-company">Azienda o locale</label><input class="input" id="f-company" name="company" type="text" autocomplete="organization" maxlength="160"></div>
      <div class="field"><label for="f-budget">Quanto pensavi di investire?</label><p class="hint" id="hint-budget">Mi serve solo per proporti la soluzione più adatta.</p><select class="input" id="f-budget" name="budget" aria-describedby="hint-budget"><option value="">Preferisco non indicarlo</option>${budget.map((b) => `<option>${b}</option>`).join('')}</select></div>
    </details>
    <div class="hp" aria-hidden="true"><label for="f-web">Non compilare questo campo</label><input id="f-web" name="website" type="text" tabindex="-1" autocomplete="off"></div>
    <div class="field"><label class="check"><input type="checkbox" name="privacy" required aria-describedby="err-privacy"><span>Ho letto l'<a href="/privacy-policy/">informativa privacy</a> e acconsento al trattamento dei dati per ricevere una risposta.</span></label><p class="err" id="err-privacy" aria-live="polite"></p></div>
    <div><button class="ap-bt" type="submit">Invia</button></div>
    <div class="form-status" id="form-status" role="status" aria-live="polite" tabindex="-1"></div>
    <p class="hint" id="form-note">Uso i dati solo per risponderti. Nessuna newsletter, nessuna cessione a terzi.</p>
  </form>
</section>

<section class="ap-k ap-k3" aria-labelledby="poi-t"><h2 id="poi-t">E poi?</h2>
  <ol class="ap-p"><li><h3>Ti rispondo</h3><p>Fissiamo quando sentirci. Se non sono la persona giusta, te lo dico subito.</p></li><li><h3>Ci sentiamo mezz'ora</h3><p>Di persona in Brianza o in videochiamata. Non si paga.</p></li><li><h3>Ti scrivo una proposta</h3><p>Cosa farei, in quanto tempo, quanto costa. Decidi con calma.</p></li></ol></section>

<section class="ap-m ap-fi" aria-labelledby="dove-t"><div class="ap-x"><h2 id="dove-t">Sono a Merate.</h2><p>Di persona in Brianza, a Lecco, Monza, Como, Bergamo e Milano. A distanza, in tutto il Nord Italia.</p></div><div class="ap-mv" aria-hidden="true">${zona}</div></section>
<script>
// Preseleziona la risposta quando si arriva da un servizio (es. /contatti/?tipo=regia)
(function(){var t=new URLSearchParams(location.search).get('tipo');if(!t)return;var o=document.querySelector('#contact-form input[data-id="'+t.replace(/[^a-z]/g,'')+'"]');if(o)o.checked=true;})();
</script>`;

  return page({
    path: '/contatti/', current: '/contatti/', bodyClass: 'is-apple',
    title: 'Contatti | Andrea Sironi, art director e marketing strategist',
    description: 'Scrivi ad Andrea Sironi: WhatsApp, telefono, email o modulo. Strategia, identità, sito, social e pubblicità. Prima mezz\'ora gratuita.',
    body,
    ld: [personLd(), crumbLd([['Home', '/'], ['Contatti', '/contatti/']]), { '@type': 'ContactPage', url: `${U}/contatti/`, mainEntity: { '@id': `${U}/#andrea` } }],
  });
}
