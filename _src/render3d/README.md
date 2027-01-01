# Serie "cursore"
Oggetti 3D originali fatti con Blender (modulo Python `bpy`, motore Cycles). Nessuna immagine di terzi, nessun generatore AI.

- `scene.py` tutte le scene, comprese le 18 idee di partenza · `base.py` funzioni comuni · `luce-cursore.py` immagini di luce del cursore in tempo reale
- Cursore del sito (modello per il browser): `OUT=. python scene.py esporta` → `assets/media/cursore.bin`
- Serie "opaca" (servizi, percorsi, RistoPulse): `OUT=out RW=1400 RH=1260 SPP=64 Z=1 python scene.py op_strategie op_identita op_sito op_foto op_social op_ristopulse`, poi `esporta-opaco.py` per i WebP trasparenti
- Per la lettera serve Inter Tight 800 in TTF: `FONT=percorso.ttf`
