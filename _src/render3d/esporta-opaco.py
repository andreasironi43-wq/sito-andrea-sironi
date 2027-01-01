from PIL import Image
S=[]
for n in 'strategie identita sito foto social ristopulse'.split():
    a=Image.open(f'/tmp/id/op/op_{n}.png').convert('RGBA'); b=a.getchannel('A').point(lambda v:255*(v>8)).getbbox(); print(n,a.size,b); a=a.crop(b)
    W,H=(1000,900) if n!='ristopulse' else (1200,760); k=min((W-40)/a.width,(H-40)/a.height); a=a.resize((round(a.width*k),round(a.height*k)),Image.LANCZOS); o=Image.new('RGBA',(W,H)); o.paste(a,((W-a.width)//2,(H-a.height)//2)); S.append(o)
    o.save(f'/home/claude/sito-andrea-sironi/assets/media/opaco-{n}.webp',quality=86,method=6); w=560; o.resize((w,round(w*H/W)),Image.LANCZOS).save(f'/home/claude/sito-andrea-sironi/assets/media/opaco-{n}-640.webp',quality=84,method=6)
s=Image.new('RGB',(1800,1080),'#0B0B0D')
for i,o in enumerate(S): q=o.resize((600,round(600*o.height/o.width))); s.paste(q,(i%3*600,i//3*540),q)
s.save('/tmp/id/sheet.png')
