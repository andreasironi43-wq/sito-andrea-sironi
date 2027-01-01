# Serie "trombe"
Render 3D originali fatti con Blender (modulo Python `bpy`, motore Cycles). Nessuna immagine di terzi, nessun generatore AI.

- `horn.py` forma, materiali, spettro di colore · `wall.py` + `anim.py` apertura · `stills.py` scene fisse
- `SPP=36 Z=1 python stills.py <cartella> direzione identita regia pulse contatto m0 m1 m2 m3 m4`
- `mkdir fr && python anim.py`, poi `bash _src/tools/media3d.sh <cartella> fr`
- Per reel e copertine basta cambiare `setup(larghezza, altezza)`.
