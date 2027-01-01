import sys,os,time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__))); from horn import *
import mathutils
C=dict(cy=(.10,.62,1),bl=(.05,.22,1),vi=(.26,.10,1),ma=(.8,.08,.75),ro=(1,.10,.32),am=(1,.30,.05),hot=(1,.62,.25))
S=int(os.environ.get('SPP','40')); Z=float(os.environ.get('Z','1'))
def setup(w,h,lens=70,petals=12,seg=192,rough=.2):
    s,cam=reset(int(w*Z),int(h*Z),S,lens); me=horn_mesh(petals=petals,seg=seg)
    me.materials.append(lacquer(rough=rough,base=(.018,.018,.022))); me.materials.append(inner_mat()); return s,cam,me
def floor(z,rough=.12):
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,z)); o=bpy.context.object; m=lacquer('fl',rough,(.004,.004,.005)); o.data.materials.append(m); return o
def tube(pts,r,mat):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.resolution_u=24; c.use_fill_caps=True
    sp=c.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for b,(p,l,rr) in zip(sp.bezier_points,pts): b.co=p; b.handle_left=l; b.handle_right=rr
    o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); c.materials.append(mat); return o
def key(c1=(.62,.78,1),c2=(.72,.62,1),p=1):
    area((-6,-5,7),(0,0,0),5,1500*p,c1); area((7,-4,-1),(0,0,0),3,700*p,c2); area((0,5,4),(0,0,0),4,700*p,c2)
def direzione():
    s,cam,me=setup(1000,720,65)
    for i in range(7):
        t=i/6; horn(me,(-4.3+t*6.3,3.4-t*4.4,-.95+t*1.25),(.66,-.70,.28),.62+.62*t,spec(.04+t*.34),5.5)
    cam.location=(.2,-13,.2); look(cam,(0,0,0)); key()
def identita():
    s,cam,me=setup(1000,720,70)
    horn(me,(0,0,0),(0,-1,0),1.0,C['vi'],7)
    for k,(r,n,sc) in enumerate([(1.95,10,.52),(3.15,16,.58),(4.5,20,.68)]):
        for i in range(n):
            a=2*math.pi*(i+k*.5)/n; horn(me,(r*math.cos(a),.15+k*.1,r*math.sin(a)),(math.cos(a)*.35,-1,math.sin(a)*.35),sc,tuple(x for x in spec(.42+.1*k)),3.2-1.1*k)
    cam.location=(0,-15,0); look(cam,(0,0,0)); key(p=.7)
def regia():
    s,cam,me=setup(1000,720,60); m=lacquer('tb',.18,(.05,.05,.06))
    for i in range(9):
        a=math.radians(-76+19*i); odd=i%2; R=2.15 if odd else 3.2
        d=Vector((math.sin(a)*.75,-.95,math.cos(a)*.5)).normalized(); mouth=Vector((math.sin(a)*R*1.12,-.5 if odd else .3,-1.75+math.cos(a)*R)); sc=.74 if odd else .84
        horn(me,mouth,d,sc,spec(.46+.36*i/8),6); end=mouth-d*(2.88*sc); bx=.055*(i-4)
        tube([((bx,1.2,-4.2),(bx,1.2,-5),(bx,1.3,-2.4)),(tuple(end),tuple(end-d*.9),tuple(end+d*.3))],.066*sc+.012,m)
    cam.location=(0,-14,-.2); look(cam,(0,0,-.35)); key(p=1.3); area((0,-8,-5),(0,0,-2),3,500,(.9,.4,.9))
def pulse():
    s,cam,me=setup(1000,800,75); m=lacquer('pl',.25,(.015,.015,.018))
    pr=[(0,0),(1.25,0),(1.45,.03),(1.95,.16),(2.0,.19),(1.97,.2),(1.45,.075),(1.25,.04),(0,.04)]; n=160;V=[];F=[]
    for r,z in pr:
        for j in range(n): V.append((r*math.cos(2*math.pi*j/n),r*math.sin(2*math.pi*j/n),z))
    for a in range(len(pr)-1):
        for j in range(n): k=(j+1)%n; F.append((a*n+j,a*n+k,(a+1)*n+k,(a+1)*n+j))
    pm=bpy.data.meshes.new('p'); pm.from_pydata(V,[],F); pm.materials.append(m)
    for q in pm.polygons: q.use_smooth=True
    bpy.context.scene.collection.objects.link(bpy.data.objects.new('p',pm))
    horn(me,(0.05,.1,1.05),(.16,-.62,-.77),1.15,C['ro'],9)
    l=bpy.data.lights.new('in','POINT'); l.energy=60; l.color=(1,.08,.28); l.shadow_soft_size=.4; o=bpy.data.objects.new('in',l); o.location=(.05,-.35,.75); bpy.context.scene.collection.objects.link(o)
    cam.location=(0,-11,3.6); look(cam,(0,0,1.15)); area((-6,-4,6),(0,0,1),4,700,(.8,.7,1)); area((6,-3,2),(0,0,1),3,260,(1,.5,.6)); floor(0,.2)
def contatto():
    s,cam,me=setup(1200,1000,75)
    horn(me,(0,0,0),(-.34,-.93,.10),1.5,(1,.33,.07),10)
    cam.location=(0,-12,0); look(cam,(.25,0,0)); key((1,.75,.55),(1,.5,.5),.9)
# metodo: la stessa tromba, dai pezzi alla luce
def m_base(): return setup(900,760,70)
def metodo(i):
    s,cam,me=m_base(); cam.location=(0,-12,.4); look(cam,(0,0,0)); ax=Vector((.55,-.72,.42)).normalized()
    if i==0:                                            # analisi: la tromba scomposta
        key((.45,.8,1),(.6,.8,1),2.2); random.seed(5); bm_n=12
        import bmesh
        lac=me.materials[0]; 
        for k in range(12):
            b=bmesh.new(); b.from_mesh(me); 
            dele=[f for f in b.faces if int(((math.atan2(f.calc_center_median().y,f.calc_center_median().x)%(2*math.pi))/(2*math.pi))*12)!=k or f.calc_center_median().z<-1.05]
            bmesh.ops.delete(b,geom=dele,context='FACES'); m2=bpy.data.meshes.new('pt'); b.to_mesh(m2); b.free()
            for x in (lac,me.materials[1]): m2.materials.append(x)
            a=2*math.pi*(k+.5)/12; q=ax.to_track_quat('Z','Y'); out=q@Vector((math.cos(a),math.sin(a),0))
            o=horn(m2,Vector((0,0,0))+out*(.85+random.uniform(-.15,.3))+ax*random.uniform(-.3,.5),ax,1.15,C['cy'],0)
            o.rotation_quaternion=Quaternion((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1)),random.uniform(-.45,.45))@o.rotation_quaternion
        b=bmesh.new(); b.from_mesh(me); bmesh.ops.delete(b,geom=[f for f in b.faces if f.calc_center_median().z>=-1.05],context='FACES')
        m2=bpy.data.meshes.new('nk'); b.to_mesh(m2); b.free(); m2.materials.append(lac); m2.materials.append(me.materials[1]); horn(m2,-ax*.7,ax,1.15,C['cy'],0)
        area((2,-6,-5),(0,0,0),3,500,C['cy'])
    if i==1:                                            # strategia: il progetto, solo linee di luce
        o=horn(me,(0,0,0),ax,1.62); g=bpy.data.meshes.new('wf'); P=profile(); V=[];E=[]
        for j in range(36):
            a=2*math.pi*j/36; b0=len(V)
            for r,z in P[:46]: c=abs(math.sin(a*6)); V.append((r*(1+.05*max(0,(r-.25)/.75)*(c**.55-.6))*math.cos(a),r*(1+.05*max(0,(r-.25)/.75)*(c**.55-.6))*math.sin(a),z-.8))
            E+=[(b0+k,b0+k+1) for k in range(45)]
        for k in (0,12,20,26,31,35,38,41,43,45):
            r,z=P[k]; b0=len(V)
            for j in range(144): a=2*math.pi*j/144; c=abs(math.sin(a*6)); q=r*(1+.05*max(0,(r-.25)/.75)*(c**.55-.6)); V.append((q*math.cos(a),q*math.sin(a),z-.8))
            E+=[(b0+j,b0+(j+1)%144) for j in range(144)]
        g.from_pydata(V,E,[]); w=bpy.data.objects.new('wf',g); bpy.context.scene.collection.objects.link(w)
        bpy.context.view_layer.objects.active=w; w.select_set(True); bpy.ops.object.convert(target='CURVE'); w.data.bevel_depth=.0055
        em=bpy.data.materials.new('e'); em.use_nodes=True; b=em.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Emission Color'].default_value=(.06,.3,1,1); b.inputs['Emission Strength'].default_value=2.0; w.data.materials.append(em)
        w.rotation_mode='QUATERNION'; w.rotation_quaternion=o.rotation_quaternion; w.scale=o.scale; bpy.data.objects.remove(o)
    if i==2: horn(me,(0,0,0),ax,1.62,C['vi'],6); key()
    if i==3:
        for x,y,z,sc,t in [(-1.55,.6,-.55,.95,.5),(.25,0,.15,1.1,.62),(1.95,.5,1.0,.8,.74),(1.75,-.6,-1.15,.62,.8),(-1.35,-.6,1.35,.62,.56),(-2.9,.3,.75,.5,.46),(3.1,.2,-.3,.5,.84)]: horn(me,(x,y,z),ax,sc,spec(t),6)
        key()
    if i==4:
        horn(me,(0,0,0),ax,1.62,C['am'],13); key((1,.8,.65),(1,.5,.4)); 
if __name__=='__main__':
    for n in sys.argv[2:]:
        t=time.time()
        if n.startswith('m'): metodo(int(n[1]))
        else: globals()[n]()
        render(f'{sys.argv[1]}/{n}.png'); print('SEC',n,round(time.time()-t))
