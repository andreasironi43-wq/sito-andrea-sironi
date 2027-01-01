#!/bin/bash
# Converte i render 3D in file per il sito. Uso: media3d.sh <cartella stills> <cartella fotogrammi|-> 
D=assets/media; mkdir -p $D; S=$1; F=$2
python3 - "$S" "$D" <<'E'
import sys,os
from PIL import Image,ImageEnhance
S,D=sys.argv[1:]
M={'direzione':('percorso-direzione',1200),'identita':('percorso-identita',1200),'regia':('percorso-regia',1200),'pulse':('ristopulse',1200),'contatto':('contatto',1440),**{f'm{i}':(f'metodo-{i+1}',1080) for i in range(5)}}
for k,(n,w) in M.items():
    im=Image.open(f'{S}/{k}.png').convert('RGB'); im=ImageEnhance.Color(im).enhance(1.18)
    for suf,ww in (('',w),('-640',640)): im.resize((ww,round(ww*im.height/im.width)),Image.LANCZOS).save(f'{D}/{n}{suf}.webp',quality=82,method=6)
E
if [ "$F" != "-" ]; then
  L=$(ls $F/*.png | tail -1)
  ffmpeg -v error -y -framerate 20 -i $F/%03d.png -vf "eq=saturation=1.18,minterpolate=fps=40:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,tpad=stop_mode=clone:stop_duration=0.2" -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart $D/apertura.mp4
  ffmpeg -v error -y -i $D/apertura.mp4 -frames:v 1 /tmp/a0.png; ffmpeg -v error -y -sseof -0.1 -i $D/apertura.mp4 -frames:v 1 /tmp/a1.png
  python3 -c "
from PIL import Image
for a,b in (('a0','inizio'),('a1','fine')): Image.open(f'/tmp/{a}.png').convert('RGB').save(f'$D/apertura-{b}.webp',quality=82,method=6)"
fi
