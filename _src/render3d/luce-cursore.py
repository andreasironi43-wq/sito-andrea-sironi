import numpy as np
from PIL import Image
N=384; y,x=np.mgrid[0:N,0:N]; x=(x+.5)/N*2-1; y=1-(y+.5)/N*2; r=np.sqrt(x*x+y*y); k=np.where(r>.995,.995/np.maximum(r,1e-6),1); x=x*k;y=y*k; z=np.sqrt(np.clip(1-x*x-y*y,0,1))
ss=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
L=np.array([-.5,.62,.6]);L/=np.linalg.norm(L); d=np.clip((x*L[0]+y*L[1]+z*L[2])*.5+.5,0,1)
def win(cx,cy,w,h,s,rot): c,q=np.cos(rot),np.sin(rot); u=(x-cx)*c+(y-cy)*q; v=-(x-cx)*q+(y-cy)*c; return ss(-s,s,w-abs(u))*ss(-s,s,h-abs(v))
key=win(-.38,.50,.26,.20,.07,.35); side=win(.66,-.02,.09,.42,.06,.12); low=win(.1,-.78,.5,.10,.12,0); rim=ss(.80,1.0,r)
def go(stops,rc,name,a):
    p=np.array([s[0] for s in stops]); C=np.array([s[1] for s in stops],float); im=np.stack([np.interp(d,p,C[:,i]) for i in range(3)],-1)
    for m,c,o in((rim,rc,.55),(low,rc,.35),(side,(255,255,255),a[1]),(key,(255,255,255),a[0])): im=im+(np.array(c,float)-im)*(m*o)[...,None]
    Image.fromarray(np.clip(im,0,255).astype('uint8')).save(f'assets/media/{name}.webp',quality=92,method=6)
go([(0,(4,10,120)),(.35,(8,24,196)),(.68,(18,48,255)),(.9,(62,92,255)),(1,(104,130,255))],(120,146,255),'cursore-blu',(.9,.42))
go([(0,(120,136,232)),(.35,(178,190,250)),(.68,(228,232,255)),(.9,(250,251,255)),(1,(255,255,255))],(255,255,255),'cursore-bianco',(1,.7))
