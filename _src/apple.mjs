// Pezzi comuni delle pagine in stile Apple: dispositivi, oggetti, domande, chiusura.
// Gli stili stanno in assets/css/apple.css.
import { site } from './content.mjs';
import { esc } from './layout.mjs';

// Le foto sono di lavori reali: si usano senza nomi, loghi o volti riconoscibili.
// "Il tuo locale" e "La tua azienda" sono esempi inventati.
export const F = { bar: 'indexhtml-03-ed362df92f', luce: 'lavori-20-075cf9ecfd', mattoni: 'lavori-22-5c092e2211' };
export const griglia = ['lavori-24-27f0cb6bd5', 'lavori-13-b96b17a01b', 'lavori-34-70b256d8f0', 'lavori-32-35af0985af', 'lavori-12-5ee3474b96', 'lavori-08-b4d1a27e79', 'lavori-33-40351bfcd4', 'lavori-23-946b552628', 'lavori-35-dfd39ddb98', 'indexhtml-02-db955eec7e-480', 'lavori-25-48be583b57', 'indexhtml-01-555be03776-480'];
// Foto del calendario: diverse da quelle della griglia, così nella stessa pagina non si ripetono.
const mese = { 2: 'lavori-07-4da4d59ab2-480', 5: 'lavori-21-1d6a8a902d', 11: 'lavori-22-5c092e2211', 16: 'lavori-27-a7cb653566', 19: 'lavori-15-f31db83a79', 25: 'lavori-31-ee916914c6' };
export const ph = (n, { w = 440, h = 550, alt = '', load = 'loading="lazy"' } = {}) => `<img src="/img/${n}.webp" width="${w}" height="${h}" alt="${esc(alt)}" ${load} decoding="async">`;
const barra = '<i></i><i></i>';

// Dispositivi disegnati in CSS: dentro, 1em = 1% della larghezza dello schermo.
export const telefono = (dentro, cls = '') => `<div class="ap-tel ${cls}"><div><div>${dentro}</div></div></div>`;
export const portatile = (dentro, cls = '') => `<div class="ap-lap ${cls}"><div><div>${dentro}</div></div><i></i></div>`;
export const sitoLocale = (load, nome = 'Il tuo locale', cls = '', foto = `${F.bar}-480`) => `<div class="ap-w ${cls}">${ph(foto, { w: 480, h: 600, load })}<p class="ap-wn"><b>${nome}</b><span class="ap-mn">${barra}</span></p><div><strong>Stasera<br>siamo aperti.</strong><p><u>Prenota</u><u class="o">Guarda il menu</u></p></div></div>`;
export const sitoLargo = (foto, nome, voci, titolo, tasto, o) => `<div class="ap-w">${ph(foto, o)}<p class="ap-wn"><b>${nome}</b><span>${voci.map((v) => `<em>${v}</em>`).join('')}</span></p><div><strong>${titolo}</strong><p><u>${tasto}</u></p></div></div>`;
export const profilo = (load) => `<div class="ap-ig"><p><s></s><span><b>Il tuo profilo</b><em>I tuoi post</em></span></p><div>${griglia.map((n) => ph(n, { load })).join('')}</div></div>`;
export const ricerca = `<div class="ap-ri"><p>serramenti merate</p><div><small>Sponsorizzato</small><b>Serramenti su misura a Merate</b><span>Sopralluogo in zona e preventivo scritto.</span></div><i></i><i></i></div>`;

// Un servizio: nome, frase, una riga, un link.
export const testo = (id, nome, frase, riga, href, link) => `<div class="ap-x"><h2 id="${id}"><small>${nome}</small> ${frase}</h2><p>${riga}</p><a class="ap-ln" href="${href}">${link}</a></div>`;

export const domande = [
  ['Quanto costa?', 'Dipende da cosa ti serve. Dopo la prima chiacchierata hai un prezzo scritto. Il budget per gli annunci è a parte, e lo decidi tu.'],
  ['Fai tutto da solo?', 'Strategia, testi, foto e grafica li faccio io. Per la stampa e lo sviluppo coinvolgo chi serve e lo coordino. Se un lavoro è troppo grande per i tuoi tempi, te lo dico prima di cominciare.'],
  ['Devo legarmi per un anno?', 'No. Si può fare anche un lavoro solo. Se andiamo avanti mese per mese, ti fermi quando vuoi.'],
  ['Quando vedo i risultati?', 'Con gli annunci qualche segnale arriva in poche settimane. Per farsi conoscere davvero servono mesi.'],
  ['Quanto tempo devo dedicarci?', 'Un\'ora all\'inizio per raccontarmi la tua attività, poi pochi minuti per dire sì o no.'],
];


// Foglio con la direzione scritta (pagina Strategia).
export const foglio = `<div class="ap-fg"><small>La tua azienda</small><b>Perché scegliere te, in una frase.</b><p><u>A chi parli</u><i></i><i style="width:62%"></i></p><p><u>Cosa dici per primo</u><i></i><i style="width:78%"></i></p><p><u>Dove investire</u><i></i><i style="width:54%"></i></p><p><u>Dove no</u><i></i><i style="width:70%"></i></p></div>`;
// Lo stesso marchio su biglietto, menu e sottobicchiere (pagina Identità). Marchio inventato.
export const oggetti = `<div class="ap-og"><div class="mnu"><b>locale.</b><p><u>Antipasti</u><i></i><i style="width:70%"></i><i style="width:82%"></i></p><p><u>Primi</u><i style="width:88%"></i><i style="width:64%"></i></p><p><u>Dolci</u><i style="width:74%"></i><i></i></p></div><div class="bgl"><b>locale.</b><span>Piazza del Paese, 1</span></div><div class="tnd"><b>l.</b></div></div>`;
export const annuncio = `<div class="ap-c" aria-hidden="true"><p>serramenti su misura merate</p><div><small><b>Sponsorizzato</b> · latuaazienda.it</small><strong>Serramenti su misura a Merate</strong><span>Sopralluogo in zona e preventivo scritto.</span></div></div>`;
// Un momento diverso per ogni pagina di dettaglio.
export const modifica = `<div class="ap-mf"><small>Orari</small><p>Aperti dal martedì alla domenica<i></i></p><u>Pubblica</u></div>`;
export const campioni = `<div class="ap-cm"><b>Aa</b><i style="background:#1E2BD6"></i><i style="background:#F5F5F7"></i><i style="background:#101014"></i></div>`;
export const primaDopo = `<div class="ap-pd"><p><small>Prima</small>Qualità e professionalità dal 1985.</p><p><small>Dopo</small>Cambiamo le finestre senza rompere i muri.</p></div>`;
export const zona = `<div class="ap-zo"><i></i><i></i><i></i><b>Merate</b><span style="left:30%;top:16%">Lecco</span><span style="left:22%;top:76%">Monza</span><span style="left:76%;top:55%">Bergamo</span><span style="left:8%;top:38%">Como</span></div>`;
// Lo stesso marchio su menu, sito e biglietto (home).
export const marca = `<div class="ap-og ap-ma"><div class="mnu"><b>locale.</b><p><u>Antipasti</u><i></i><i style="width:70%"></i><i style="width:82%"></i></p><p><u>Primi</u><i style="width:88%"></i><i style="width:64%"></i></p></div>${telefono(sitoLocale('loading="lazy"', 'locale.', 'mk', 'lavori-18-6e148a8099'))}<div class="bgl"><b>locale.</b><span>Piazza del Paese, 1</span></div></div>`;
// Il mese da approvare (Social e Ogni mese).
export const calendario = `<div class="ap-ca"><p><b>Il tuo mese</b><u>Approva</u></p><div>${['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((g) => `<em>${g}</em>`).join('')}${Array.from({ length: 31 }, (_, n) => n + 1).map((n) => `<span>${n in mese ? ph(mese[n]) : ''}<i>${n}</i></span>`).join('')}</div></div>`;
export const mosaico = (load) => `<div class="ap-mo" aria-hidden="true">${[[F.bar, 880, 1100], ['lavori-25-48be583b57'], [F.luce], [F.mattoni], ['lavori-31-ee916914c6']].map(([n, w, h], i) => ph(n, { w: w || 440, h: h || 550, load: i ? '' : load })).join('')}</div>`;

export const faqA = (lista, titolo, id = 'domande') => `
<section class="ap-q" id="${id}" aria-labelledby="${id}-t">
  <h2 id="${id}-t">${titolo}</h2>
  <div class="faq">${lista.map(([q, a]) => `<details><summary>${esc(q)}</summary>${a.split('\n').map((x) => `<p>${esc(x)}</p>`).join('')}</details>`).join('')}</div>
</section>`;

export const chiusura = ({ where, titolo = 'Allora, <span>ne parliamo?</span>', riga = 'Mezz\'ora, gratis. Rispondo sempre io.', tipo = '' } = {}) => `
<section class="ap-e" id="contatto" aria-labelledby="ct-t">
  <h2 id="ct-t">${titolo}</h2>
  <p>${riga}</p>
  <p class="ap-az"><a class="ap-bt" href="/contatti/${tipo ? `?tipo=${tipo}` : ''}" data-where="${where}">Scrivimi due righe</a><a class="ap-ln" href="${site.whatsapp}" target="_blank" rel="noopener" data-where="${where}">WhatsApp</a></p>
</section>`;
