# Stile "minimal digitale" (gennaio 2027)

- **Idea**: la parola "direzione" è storta, il cursore di Andrea la raddrizza. Lo stesso gesto torna solo due volte: nelle cinque fasi del Metodo e nei contatti.
- **Colore**: fondo `#F6F6F4`, schede bianche, testo `#111114`, un solo accento `#1230FF`. Il verde resta solo su WhatsApp in basso e sugli esiti dei moduli.
- **Fasce**: si apre e si chiude in blu (`.blu`), il Metodo è l'unica fascia nera (`.nero`) insieme al piede, il resto è chiaro. La testata prende il colore della fascia che ha sotto.
- **Cursore 3D**: WebGL scritto a mano in `site.js` (`Cursor3D`), modello `cursore.bin` (19 KB) e luce `cursore-blu.webp` / `cursore-bianco.webp`. Senza WebGL disegna la sagoma piatta. Gira solo quando è sullo schermo.
- **Tocco**: toccando "direzione" la parola si storta di nuovo e il cursore la sistema.
- **Movimento ridotto**: tutto già al suo posto, niente animazioni.
- **Stile**: blocco "Minimal digitale" in fondo a `site.css` (`.theme-min`, attivo su tutte le pagine).
