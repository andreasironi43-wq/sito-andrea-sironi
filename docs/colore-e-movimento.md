# Stile "minimal digitale" (gennaio 2027)

- **Idea**: la parola "direzione" è storta, il cursore di Andrea la raddrizza. Lo stesso gesto torna solo due volte: nelle cinque fasi del Metodo e nei contatti.
- **Colore**: interfaccia in tre tinte: chiaro `#F6F6F4`, nero `#0B0B0D`, blu `#1230FF`. Gli altri colori vivono solo negli oggetti 3D opachi (arancio, giallo, rosa, verde, lilla), sempre su nero.
- **Fasce**: si apre e si chiude in blu (`.blu`), il Metodo è l'unica fascia nera (`.nero`) insieme al piede, il resto è chiaro. La testata prende il colore della fascia che ha sotto.
- **Cursore 3D**: WebGL scritto a mano in `site.js` (`Cursor3D`), modello `cursore.bin` (19 KB) e luce `cursore-blu.webp` / `cursore-bianco.webp`. Senza WebGL disegna la sagoma piatta. Gira solo quando è sullo schermo.
- **Tocco**: toccando "direzione" la parola si storta di nuovo e il cursore la sistema.
- **Movimento ridotto**: tutto già al suo posto, niente animazioni.
- **Stile**: blocco "Minimal digitale" in fondo a `site.css` (`.theme-min`, attivo su tutte le pagine).
