import sys,time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__))); from horn import *
def smooth(x): x=max(0,min(1,x)); return x*x*x*(x*(6*x-15)+10)
def build(w,h,spp):
    s,cam=reset(w,h,spp,85); me=horn_mesh(petals=12,seg=96)
    me.materials.append(lacquer(rough=.24,base=(.022,.022,.028))); me.materials.append(inner_mat())
    random.seed(8); H=[]; g=1.22
    for r in range(-5,6):
        for c in range(-6,7):
            x=(c+(r%2)*.5)*g+random.uniform(-.07,.07); z=r*g*.88+random.uniform(-.07,.07)
            sc=random.choice([.5,.55,.6,.64]); y=random.uniform(-.25,.35)
            while True:
                d=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized()
                if -.97<d.y<-.2: break
            o=horn(me,(x,y,z),d,sc); q0=o.rotation_quaternion.copy()
            q1=Vector((.62,-.66,.42)).to_track_quat('Z','Y'); 
            if q0.dot(q1)<0: q1.negate()
            H.append((o,q0,q1,x,z,random.random()))
    cam.location=(0,-15,0); look(cam,(0,0,0))
    area((-7,-6,7),(0,0,0),6,3200,(.62,.78,1)); area((8,-5,-3),(0,0,0),4,1300,(.72,.62,1)); area((1,-11,-7),(0,0,0),5,500,(.5,.7,1))
    return H
def pose(H,t):
    for o,q0,q1,x,z,rn in H:
        d=((x+z*.6)+6)/12; d=max(0,min(1,d))                 # onda dal basso a sinistra
        k=smooth((t-.10-d*.38-rn*.07)/.34)
        o.rotation_quaternion=q0.slerp(q1,k); u=max(0,min(1,(x*.8+z*.5+4)/8))
        o.color=(*spec(u),6.2*smooth((t-.28-d*.38-rn*.05)/.3))
if __name__=='__main__':
    H=build(600,600,32)
    for i,t in enumerate([0,.5,1]):
        pose(H,t); a=time.time(); render(f'/tmp/w{i}.png'); print('SEC',time.time()-a)
