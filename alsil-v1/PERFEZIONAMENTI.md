# alsil-v1 — sito pubblicato su alsil.vercel.app, perfezionato

Copia esatta del sito pubblicato (zip `alsil-vercel`). Testi, layout, colori, animazioni e struttura sono invariati.
Le modifiche sono solo queste:

| Modifica | Dove | Effetto visibile |
|---|---|---|
| File del font Onest 400/500/600/700 (OFL) in `assets/fonts/`, con preload | tutte le pagine | Il sito ora usa Onest come previsto: prima i file mancavano (15 errori 404) e si vedeva il carattere di sistema |
| 6 foto reali negli SLOT FOTO, in WebP (800/1400/2000 px) con JPG di riserva, `alt`, `width`/`height`, caricamento differito | index (06), ciclo (04), azienda (09, 06), finiture (07), articolo "Verniciatura industriale a polvere" (prima figura) | Foto al posto delle illustrazioni. Le foto sotto i testi sono scurite (hero 50%, fasce 68%) per mantenere il contrasto del design scuro |
| Didascalia della prima figura dell'articolo: tolta la nota "Immagine segnaposto." | blog-verniciatura-polvere | La foto ora è reale, la nota non era più vera |
| Metadati di condivisione: og:title, og:description, og:url, og:image (1200×630), twitter:card | tutte le pagine | Anteprima con immagine quando si condivide un link |
| Titoletti del footer da `h4` a `h2` con lo stesso stile | tutte le pagine | Nessuno (verificato al pixel); ordine dei titoli corretto per l'accessibilità |

Lighthouse mobile (home, server locale): prestazioni 100, accessibilità 100, best practice 100, SEO 100.

## Pubblicazione su Vercel
Nuovo progetto collegato al repo, **Root Directory `alsil-v1`**, Framework Preset **Other**, nessun comando di build.
Variabili per il modulo: `RESEND_API_KEY` (obbligatoria), `MAIL_TO`, `MAIL_FROM` (vedi `.env.example` e `LEGGIMI.md`).

## Slot lasciati con l'illustrazione
- index, SLOT 01 (camera di nebbia salina) e le tre card del pretrattamento: nessuna foto corrispondente.
- ciclo, SLOT 05 (bocca del forno): manca una foto del forno.
- settori: nessuna foto dei settori citati.

## Da confermare prima della pubblicazione (contenuti invariati su richiesta)
Il sito contiene affermazioni non verificate dal Manuale della Qualità (rev. 19.02.24): mille ore in nebbia salina (ISO 9227) e "Nessuna alterazione"; 13 stadi (il manuale indica 19 fasi); "la media del settore è sei"; conversione nanotecnologica senza cromo esavalente (il manuale indica passivazione al cromo trivalente); doppia mano su ogni pezzo; fondazione nel 1998; settori e clienti; fax 035 4931922; "report per lotto"; "un solo passaggio dal grezzo all'imballo".
Foto: confermare diritti d'uso e liberatoria della persona ritratta in `operatore-pezzo`.
