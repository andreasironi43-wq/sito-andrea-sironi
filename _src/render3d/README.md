# Serie "cursore"
Oggetti 3D originali fatti con Blender (modulo Python `bpy`, motore Cycles). Nessuna immagine di terzi, nessun generatore AI.

- `scene.py` tutte le scene, comprese le 18 idee di partenza · `base.py` funzioni comuni · `luce-cursore.py` immagini di luce del cursore in tempo reale
- Cursore del sito (modello per il browser): `OUT=. python scene.py esporta` → `assets/media/cursore.bin`
- Immagini delle schede: `OUT=out RW=1200 RH=864 SPP=56 Z=1 python scene.py st_direzione st_identita st_regia st_ristopulse`, poi WebP in `assets/media/serie-*.webp` (più `-640`)
- Per la lettera serve Inter Tight 800 in TTF: `FONT=percorso.ttf`
