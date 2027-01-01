import sys,os; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__))); from wall import *
N=48; H=build(880,880,20)
for i in list(range(0,N,6))+[47]+[k for k in range(N) if k%6]:
    f=f'fr/{i:03d}.png'
    if os.path.exists(f): continue
    pose(H,i/(N-1)); render(f)
print('FINE')
