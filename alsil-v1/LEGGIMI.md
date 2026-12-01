# AL.SIL. — sito per Vercel

Sito statico in HTML/CSS/JS più una serverless function per il modulo
contatti. Nessun database, nessun build step.

---

## 1. Pubblicare in cinque minuti

**Via interfaccia web (più semplice):**

1. Vai su [vercel.com](https://vercel.com), accedi e premi **Add New →
   Project**.
2. Scegli **Deploy** trascinando questa cartella, oppure collega un repo
   Git che la contiene.
3. Non toccare nulla nelle impostazioni di build: Framework Preset
   **Other**, nessun comando di build, output la root.
4. Premi Deploy. Dopo circa un minuto hai un indirizzo
   `alsil-sito.vercel.app` funzionante.

**Via terminale:**

    npm i -g vercel
    cd alsil-vercel
    vercel            # anteprima
    vercel --prod     # produzione

---

## 2. Far funzionare il modulo contatti

Vercel non esegue PHP e non ha un `mail()` integrato: le mail passano da
un servizio esterno. Ho usato **Resend**, che ha un piano gratuito da 3.000
mail al mese — molto più del necessario per un modulo preventivi.

1. Registrati su [resend.com](https://resend.com).
2. **Domains → Add Domain**, inserisci `alsil.it` e aggiungi i record DNS
   che ti indica (SPF, DKIM). Senza dominio verificato le mail partono ma
   finiscono in spam.
3. **API Keys → Create**, copia la chiave.
4. Su Vercel: **Settings → Environment Variables**, aggiungi

       RESEND_API_KEY = re_xxxxxxxxxxxx

   e facoltativamente `MAIL_TO` e `MAIL_FROM` se vuoi cambiare
   destinatario o mittente. Il default è `amministrazione@alsil.it`.
5. Rifai il deploy (**Deployments → … → Redeploy**): le variabili
   d'ambiente vengono lette solo al deploy.

Poi manda una richiesta di prova dal sito e controlla che la mail arrivi,
spam compreso.

**Alternative a Resend**, se l'azienda preferisce: SendGrid, Postmark,
Mailgun. Tutte hanno un'API REST simile — si cambiano URL e header in
`api/invia.js`, il resto della logica resta.

---

## 3. Dominio

**Settings → Domains**, aggiungi `alsil.it` e `www.alsil.it`. Vercel
indica i record DNS da impostare dal registrar. Il certificato HTTPS è
automatico e gratuito.

Imposta `www.alsil.it` come dominio principale e `alsil.it` come
redirect, così coincide con i canonical già presenti nelle pagine.

⚠️ **Il DNS punta ancora a WordPress.** Finché non lo sposti, il sito
nuovo vive solo sull'indirizzo `.vercel.app` — ottimo per farlo vedere al
cliente senza rischi.

---

## 4. Cosa manca prima di andare in produzione

**a) I caratteri.** Metti i file in `assets/fonts/` con questi nomi:

    onest-regular.woff2  onest-medium.woff2
    onest-semibold.woff2  onest-bold.woff2

Onest ha licenza SIL Open Font License, si scarica da Google Fonts o
fontsource.org. Ho tolto il caricamento da Google perché trasferiva l'IP
dei visitatori a un server esterno senza consenso. Finché i file mancano,
il sito usa il carattere di sistema.

**b) Le fotografie.** Le immagini sono segnaposto vettoriali, marcati nel
codice come `SLOT FOTO 01`, `02` e così via. Per sostituirle:

    <div class="photo" style="--img:url('/assets/img/cabina.jpg')">

**c) I dati tecnici.** Da confermare con l'azienda: le ore di resistenza
in nebbia salina, le norme citate (ISO 9227, ISO 2409), se i report sono
davvero consegnati per lotto, le classi di polvere nella pagina Finiture,
e i loghi dei produttori (serve l'autorizzazione all'uso del marchio).

**d) I redirect.** In `vercel.json` ne ho scritti cinque più una regola
generica. Estrai da Search Console l'elenco reale delle pagine indicizzate
e aggiungi una riga per ciascuna, altrimenti il posizionamento si perde.

---

## 5. Struttura

    index.html … settori.html    pagine del sito
    blog-*.html                  quattro articoli
    privacy.html  cookie.html    testi legali
    404.html                     pagina di errore (automatica su Vercel)
    api/invia.js                 serverless function del modulo
    vercel.json                  URL puliti, redirect, header
    package.json                 dichiara i moduli ES
    .env.example                 modello variabili d'ambiente
    sitemap.xml  robots.txt
    assets/logo.svg              logo vettoriale
    assets/fonts/                caratteri (da popolare)

Gli URL sono senza estensione (`/ciclo`, non `/ciclo.html`) grazie a
`cleanUrls` in `vercel.json`. I link interni sono già scritti così.

---

## 6. Note

**CSS e JS sono incorporati in ogni pagina.** Comodo per le anteprime,
ma significa che ogni pagina pesa circa 40 KB e il browser non riusa la
cache. Con la compressione automatica di Vercel il peso reale scende
molto, quindi non è urgente, ma in una fase successiva conviene estrarli.

**Aggiungere un articolo:** duplica un `blog-*.html`, cambia titolo, data
e contenuto dentro `<div class="prose">`, aggiungi l'anteprima in
`blog.html` e la riga in `sitemap.xml`.

**Privacy e cookie.** Il sito non carica nulla da domini esterni
all'apertura: niente font remoti, niente analytics, e la mappa di
OpenStreetMap si attiva solo dopo il consenso esplicito. Le due pagine
legali sono compilate con i dati reali dell'azienda, ma vanno fatte
validare dal consulente privacy: i tempi di conservazione che ho indicato
(24 mesi per le richieste, 10 anni per i rapporti commerciali) sono quelli
usuali, non necessariamente quelli praticati da AL.SIL.
