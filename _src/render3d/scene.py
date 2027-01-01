import sys,os,math,random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from base import *
from mathutils import noise
RW=int(os.environ.get('RW',880)); RH=int(os.environ.get('RH',1760))
SPP=int(os.environ.get('SPP',24)); Z=float(os.environ.get('Z',.5)); OUT=os.environ.get('OUT','/tmp/id')
def hx(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
def mat(h,rough=.5,coat=0,sheen=0,emit=0,metal=0):
    m=bpy.data.materials.new('m'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; c=hx(h) if isinstance(h,str) else h
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=coat; b.inputs['Sheen Weight'].default_value=sheen; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emit
    return m
def link(o): bpy.context.scene.collection.objects.link(o); return o
def setup(lens=50,view='Standard',world=None,ws=1):
    s,c=reset(round(RW*Z),round(RH*Z),SPP,lens); s.cycles.max_bounces=7; s.cycles.diffuse_bounces=4
    s.view_settings.view_transform=view
    s.view_settings.look='None' if view=='Standard' else 'AgX - Medium High Contrast'
    if world:
        n=[x for x in s.world.node_tree.nodes if x.type=='BACKGROUND'][0]; n.inputs['Color'].default_value=(*hx(world),1); n.inputs['Strength'].default_value=ws
    return s,c
def mesh(V,F,m,smooth=False,bev=0,name='o'):
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); me.update(); me.materials.append(m)
    o=link(bpy.data.objects.new(name,me))
    for p in me.polygons: p.use_smooth=smooth
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3
    return o
BF=[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
def box(c,s,m,bev=.02,M=None):
    x,y,z=[v/2 for v in s]; V=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    o=mesh(V,BF,m,bev=bev); o.matrix_world=(M if M else Matrix.Translation(c)); return o
def cyl(a,b,r,m,r2=None,n=40):
    a,b=Vector(a),Vector(b); d=b-a; q=d.to_track_quat('Z','Y').to_matrix(); r2=r if r2 is None else r2; V=[];F=[]
    for i in range(n):
        t=2*math.pi*i/n; u=q@Vector((math.cos(t),math.sin(t),0)); V+=[a+u*r,b+u*r2]
    for i in range(n): j=(i+1)%n; F.append((2*i,2*j,2*j+1,2*i+1))
    F.append([2*i for i in range(n)][::-1]); F.append([2*i+1 for i in range(n)])
    o=mesh([tuple(v) for v in V],F,m,smooth=False); 
    for p in list(o.data.polygons)[:n]: p.use_smooth=True
    return o
def ball(c,r,m,sub=4):
    import bmesh; b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=sub,radius=r); me=bpy.data.meshes.new('s'); b.to_mesh(me); me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    o=link(bpy.data.objects.new('s',me)); o.location=c; return o
def sun(rot,power,col=(1,1,1),ang=.03):
    l=bpy.data.lights.new('s','SUN'); l.energy=power; l.color=col; l.angle=ang; o=link(bpy.data.objects.new('s',l)); o.rotation_euler=[math.radians(x) for x in rot]; return o
def plane(z,s,m): return mesh([(-s,-s,z),(s,-s,z),(s,s,z),(-s,s,z)],[(0,1,2,3)],m)
def cove(m,y=9,w=400):   # fondale curvo
    P=[(-60,0)]+[(y-5+5*math.sin(a),5-5*math.cos(a)) for a in [math.pi/2*i/24 for i in range(25)]]+[(y,60)]
    V=[];F=[]
    for p in P: V+=[(-w,p[0],p[1]),(w,p[0],p[1])]
    for i in range(len(P)-1): F.append((2*i,2*i+1,2*i+3,2*i+2))
    return mesh(V,F,m,smooth=True)

def specchio():
    s,c=setup(35,'AgX'); nt=s.world.node_tree; bg=[x for x in nt.nodes if x.type=='BACKGROUND'][0]
    tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); cr=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sx.inputs[0]); nt.links.new(sx.outputs['Z'],cr.inputs[0])
    e=cr.color_ramp.elements; e[0].position=0;e[0].color=(*hx('3F6C94'),1);e[1].position=.75;e[1].color=(*hx('071226'),1); x=e.new(.25);x.color=(*hx('1B3A63'),1)
    nt.links.new(cr.outputs[0],bg.inputs['Color']); bg.inputs['Strength'].default_value=.55
    def H(x,y):
        d=math.hypot(x,(y-17)); k=min(1,d/9)
        a=noise.noise((x*.045+3,y*.075,1.3)); r=1-abs(a)*2.2
        b=noise.noise((x*.12+9,y*.16+4,5)); return (r*2.3+b*.7-1.6)*(.25+.75*k)+max(0,(y-26))*.05-.3
    N=340;V=[];F=[]
    for j in range(N):
        for i in range(N): x=(i/(N-1)-.5)*80; y=j/(N-1)*80-4; V.append((x,y,H(x,y)))
    for j in range(N-1):
        for i in range(N-1): a=j*N+i; F.append((a,a+1,a+N+1,a+N))
    m=mat('C9A98A',.9); nt=m.node_tree; w=nt.nodes.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value=1.1; w.inputs['Distortion'].default_value=5; w.inputs['Detail'].default_value=3; w.bands_direction='Y'
    g=nt.nodes.new('ShaderNodeNewGeometry'); nt.links.new(g.outputs['Position'],w.inputs['Vector']); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.12; nt.links.new(w.outputs['Fac'],bp.inputs['Height']); nt.links.new(bp.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal'])
    mesh(V,F,m,smooth=True)
    R=3.5; C=Vector((.3,17,R-.55))
    # disco con un altro cielo dentro
    me=mat('FF8A3C'); nt=me.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(0,0,0,1)
    g=nt.nodes.new('ShaderNodeNewGeometry'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Position'],sx.inputs[0])
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=C.z-R; mr.inputs['From Max'].default_value=C.z+R; nt.links.new(sx.outputs['Z'],mr.inputs['Value'])
    cr=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(mr.outputs[0],cr.inputs[0]); e=cr.color_ramp.elements
    cols=[(0,'6B1F12'),(.27,'C2441C'),(.30,'FFD08A'),(.42,'FF9A4D'),(.68,'F2607A'),(1,'7A58C9')]
    e[0].position=0;e[0].color=(*hx(cols[0][1]),1);e[1].position=1;e[1].color=(*hx(cols[-1][1]),1)
    for p,h in cols[1:-1]: x=e.new(p); x.color=(*hx(h),1)
    nt.links.new(cr.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=1.5
    cyl(C+Vector((0,.02,0)),C+Vector((0,.1,0)),R,me,n=160)
    cyl(C+Vector((.9,-.02,-.35)),C+Vector((.9,0,-.35)),.72,mat('FFF1D0',emit=7),n=80)
    bpy.ops.mesh.primitive_torus_add(location=C,rotation=(math.pi/2,0,0),major_radius=R+.05,minor_radius=.09,major_segments=160); bpy.context.object.data.materials.append(mat('111111',.2,1,metal=1))
    area(C+Vector((0,-.3,0)),C+Vector((0,-8,-4)),5,900,(1,.45,.18))
    k=mat('06070A',.8); px,py=-1.5,13.2; z=H(px,py)
    for dx in(-.1,.1): cyl((px+dx,py,z-.1),(px+dx*.7,py,z+.85),.075,k,.1)
    cyl((px,py,z+.8),(px,py,z+1.42),.2,k,.25); ball((px,py,z+1.42),.25,k); ball((px,py,z+1.78),.16,k)
    for dx in(-1,1): cyl((px+dx*.24,py,z+1.42),(px+dx*.3,py,z+.8),.07,k,.05)
    sun((55,0,-50),.5,(.55,.7,1)); c.location=(0,0,2.5); look(c,(0,17,3.0)); c.data.shift_y=-.17

def domino():
    s,c=setup(60,world='FFF1E0',ws=.42); cove(mat('EFDCC4',.9),y=30)
    red=mat('F0431F',.35,.4); blu=mat('1E2A5A',.35,.4); n=25
    pts=[];
    for i in range(400):
        t=i/399; pts.append(Vector((1.75*math.sin(t*6.6+.9)*(1.15-.5*t),8.5-11.5*t,0)))
    L=[0]; 
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+(b-a).length)
    def at(d):
        for i in range(len(L)-1):
            if L[i+1]>=d: f=(d-L[i])/(L[i+1]-L[i]); return pts[i].lerp(pts[i+1],f),(pts[i+1]-pts[i]).normalized()
        return pts[-1],(pts[-1]-pts[-2]).normalized()
    d=.2; hs=[.5*1.062**i for i in range(n)]
    for i,h in enumerate(hs):
        p,t=at(d); d+=h*.5; ang=[70]*8+[66,58,46,32,17,6]+[0]*40; a=math.radians(ang[i]); th=h*.14; ax=Vector((0,0,1)).cross(t)
        R0=Matrix((( -ax.x,t.x,0),(-ax.y,t.y,0),(0,0,1))).to_4x4()
        M=Matrix.Translation(p+t*th/2)@Matrix.Rotation(a,4,ax)@Matrix.Translation(-t*th/2+Vector((0,0,h/2)))@R0
        box(None,(h*.52,th,h),red if i<n-1 else blu,.012+h*.012,M)
    sun((48,8,-38),2.3,(1,.93,.84),.02); area((-7,-4,8),(0,2,0),6,160,(.8,.88,1)); c.location=(0,-15,13); look(c,(0,2.4,.4)); c.data.shift_y=.13; c.data.lens=50

def filo():
    s,c=setup(60,world='2B4BFF',ws=.35); random.seed(11)
    w=mat('2340F0',.85); mesh([(-30,2.6,-30),(30,2.6,-30),(30,2.6,30),(-30,2.6,30)],[(0,1,2,3)],w)
    P=[];v=Vector((1,0,0)); p=Vector((.3,0,1.6)); C=Vector((.1,0,1.75))
    for i in range(120):
        v=(v+Vector([random.gauss(0,.55) for _ in range(3)])-(p-C)*.42).normalized(); p=p+v*.48; q=p-C
        if q.length>1.45: p=C+q*(1.45/q.length)
        P.append(Vector((p.x,p.y*.8,p.z)))
    e=P[-1]; xl=-1.63
    P+=[Vector((-1.0,-1.1,.7)),Vector((-1.45,-1.25,.2)),Vector((xl,-1.3,-.5))]+[Vector((xl,-1.3,-.5-k*.7)) for k in range(1,12)]
    cu=bpy.data.curves.new('f','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.1; cu.bevel_resolution=8; cu.resolution_u=14
    sp=cu.splines.new('NURBS'); sp.points.add(len(P)-1); sp.order_u=4; sp.use_endpoint_u=True
    for a,b in zip(sp.points,P): a.co=(*b,1)
    cu.materials.append(mat('FFC400',.3,.4,0,.12)); link(bpy.data.objects.new('f',cu))
    area((-4,-6,6),(0,0,1.5),3.5,900,(1,.97,.9)); area((5,-4,0),(0,0,1),4,120,(.7,.8,1)); c.location=(0,-15,0); look(c,(0,0,0)); c.data.shift_y=0

def tessuto():
    s,c=setup(66,world='C01820',ws=.35); m=mat('C8121C',.38,0,.5); nt=m.node_tree
    bg=mat('B80F1A',.8); fl=cove(bg,y=7)
    d=mat('888888'); parts=[box((0,-.1,.5),(1.35,1.25,1.0),d,.1),box((0,.5,1.35),(1.3,.26,2.7),d,.13),box((-.64,-.1,.78),(.2,1.25,1.5),d,.09),box((.64,-.1,.78),(.2,1.25,1.5),d,.09)]
    g=plane(0,8,d)
    for o in parts+[g]:
        o.modifiers.new('c','COLLISION'); o.collision.thickness_outer=.025; o.collision.cloth_friction=12
    N=170;S=5.6;V=[((i/(N-1)-.5)*S,(j/(N-1)-.5)*S-.15,2.95) for j in range(N) for i in range(N)]
    F=[(j*N+i,j*N+i+1,(j+1)*N+i+1,(j+1)*N+i) for j in range(N-1) for i in range(N-1)]
    k=mesh(V,F,m,smooth=True); k.rotation_euler=(0,0,.6); cm=k.modifiers.new('cl','CLOTH'); q=cm.settings; q.quality=6; q.mass=.35; q.tension_stiffness=18; q.compression_stiffness=18; q.shear_stiffness=8; q.bending_stiffness=.25; q.air_damping=2
    cm.collision_settings.distance_min=.02; cm.collision_settings.collision_quality=3; cm.point_cache.frame_end=75
    for f in range(1,76): s.frame_set(f)
    for o in parts+[g]: o.hide_render=True
    sm=k.modifiers.new('sub','SUBSURF'); sm.levels=1; sm.render_levels=1
    area((-5,-3,5.5),(0,0,1),2.2,900,(1,.93,.88)); area((5,1,3),(0,0,1),3,260,(1,.6,.6)); c.location=(4.2,-12.5,3.4); look(c,(0,0,1.25)); c.data.shift_y=-.19

def miniatura():
    s,c=setup(54,'AgX',world='2A2F63',ws=.5)
    cove(mat('3A3F86',.9),y=14); W=mat('F4E4CF',.7);T=mat('D9573F',.6);G=mat('2F6B57',.7);K=mat('15161C',.4,.3);Y=mat('FFC46B',emit=5);P=mat('E9DCC8',.8);Wd=mat('8A5A3B',.6);wh=mat('FFFFFF',.5)
    cyl((0,0,0),(0,0,.28),3.1,mat('EFE6DA',.6),n=120); cyl((0,0,.28),(0,0,.34),2.95,mat('B9AFA8',.8),n=120)
    z=.34; box((0,.9,z+1.25),(3.2,1.7,2.5),W,.04); box((0,.9,z+2.56),(3.4,1.9,.14),T,.03); box((.9,1.1,z+2.85),(.35,.35,.5),T,.02)
    for x in(-.95,.0,.95): box((x,.04,z+1.95),(.5,.05,.62),Y,.01); box((x,.0,z+1.6),(.62,.12,.06),wh,.01); [box((x+d*.36,.03,z+1.95),(.16,.05,.68),G,.01) for d in(-1,1)]
    box((-.75,.04,z+.72),(1.35,.05,.86),Y,.01); [box((-.75+d,.0,z+.72),(.04,.06,.9),K,.005) for d in(-.68,-.23,.23,.68)]
    box((.75,.03,z+.6),(.62,.06,1.15),G,.02); box((.75,-.01,z+.75),(.4,.04,.6),Y,.01)
    for i in range(11): # tenda a righe
        x=-1.5+i*.3; M=Matrix.Translation((x,-.38,z+1.38))@Matrix.Rotation(math.radians(28),4,'X'); box(None,(.3,.95,.035),T if i%2==0 else wh,.006,M)
    for x,y in((-1.5,-1.35),(.1,-1.75),(1.6,-1.2)):
        cyl((x,y,z),(x,y,z+.5),.03,K); cyl((x,y,z+.5),(x,y,z+.54),.3,wh); ball((x,y,z+.62),.05,Y)
        for d in(-1,1):
            cyl((x+d*.45,y,z),(x+d*.45,y,z+.3),.13,T); box((x+d*.58,y,z+.45),(.04,.26,.36),T,.015)
    for x in(-2.15,2.1): cyl((x,.1,z),(x,.1,z+.3),.2,Wd,.25); ball((x,.1,z+.62),.38,G,3); ball((x,.1,z+1.02),.26,G,3)
    # troupe: softbox, cinepresa, binario
    def stand(x,y,h):
        for a in(0,2.1,4.2): cyl((x+.4*math.cos(a),y+.4*math.sin(a),0),(x,y,.6),.025,K)
        cyl((x,y,.5),(x,y,h),.03,K)
    def soft(x,y,h,at,p):
        stand(x,y,h); d=(Vector(at)-Vector((x,y,h))).normalized(); q=d.to_track_quat('Z','Y').to_matrix().to_4x4(); box(None,(1.1,1.1,.3),K,.05,Matrix.Translation((x,y,h))@q); box(None,(1.02,1.02,.02),mat('FFF0D8',emit=6),.0,Matrix.Translation(Vector((x,y,h))+d*.17)@q); area(Vector((x,y,h))+d*.25,at,1,p,(1,.85,.65))
    soft(-3.3,-2.2,3.6,(0,0,1.2),260); soft(3.7,-1.2,4.3,(0,.3,1.4),170)
    stand(.2,-4.3,1.5); q=(Vector((0,0,1.2))-Vector((.2,-4.3,1.7))).to_track_quat('Y','Z').to_matrix().to_4x4(); M=Matrix.Translation((.2,-4.3,1.72))@q; box(None,(.34,.7,.42),K,.03,M); o=cyl((0,.3,0),(0,.68,0),.13,K,.17); o.matrix_world=M
    for dx in(-.17,.19): o=cyl((-.05,dx,.38),(.05,dx,.38),.19,K); o.matrix_world=M
    area((-6,-8,9),(0,0,1),6,420,(.62,.68,1)); c.location=(8.5,-13.5,9.2); look(c,(0,-.3,1.45)); c.data.shift_y=-.16

def _anam(cam2):
    s,c=setup(50,world='EDEBFF',ws=.5); cove(mat('CFC7F5',.9),y=15); random.seed(4)
    E=Vector((0,-16,3.2)); A=Vector((0,0,3.2)); cols=[mat(h,.45,.2) for h in('FF4B1F','FF7A2E','F22F46','FF5A3C')]
    u=Vector((1,0,1)).normalized(); v=Vector((-1,0,1)).normalized(); w=.42
    def bar(o,d,n,L,k,sk):  # barra tagliata in blocchi obliqui
        ts=[0]+sorted((i+random.uniform(-.25,.25))*L/k for i in range(1,k))+[L]; cut=[0]+[random.uniform(-.35,.35) for _ in range(k-1)]+[0]
        for i in range(k):
            q=[o+d*(ts[i]-cut[i]*w)-n*w,o+d*(ts[i+1]-cut[i+1]*w)-n*w,o+d*(ts[i+1]+cut[i+1]*w)+n*w,o+d*(ts[i]+cut[i]*w)+n*w]
            dep=1.42 if sk and i==k-1 else random.choice([.55,.66,.78,.9,1.02,1.14,1.26]); T=.5/dep; V=[]
            for off in(0,T):
                for p in q: x=E+(p-E)*dep; V.append(x+(Vector((0,off,0)) if off else Vector()))
            F=[(0,1,2,3),(7,6,5,4)]+[(a,(a+1)%4+0,(a+1)%4+4,a+4)[::-1] for a in range(4)]
            o2=mesh([tuple(x) for x in V],F,random.choice(cols),bev=.02)
    tip=A+Vector((1.25,0,1.35)); X=Vector((1,0,0)); Zz=Vector((0,0,1))
    bar(tip-u*4.3,u,v,4.3,7,1); bar(tip+X*w,-X,Zz,3.1,4,0); bar(tip-Zz*w,-Zz,X,2.68,4,0)
    sun((40,10,-35),2.6,(1,.94,.86),.03); area((-8,-6,17),(0,0,3),8,700,(.85,.88,1))
    if cam2: c.location=(-16,-13,6.5); look(c,(.1,-3.4,3.2)); c.data.lens=43
    else: c.location=E; look(c,A)
    c.data.shift_y=-.17
def anamorfosi(): _anam(False)
def anamorfosi2(): _anam(True)

def tube(P,r,m,order=4,cyc=False):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=6; cu.resolution_u=6
    sp=cu.splines.new('NURBS'); sp.points.add(len(P)-1); sp.order_u=order; sp.use_endpoint_u=not cyc; sp.use_cyclic_u=cyc
    for x,y in zip(sp.points,P): x.co=(*y,1)
    cu.materials.append(m); cu.use_fill_caps=True; return link(bpy.data.objects.new('t',cu))
def lente():
    s,c=setup(60,world='FFFFFF',ws=.45); mesh([(-30,0,-30),(30,0,-30),(30,0,30),(-30,0,30)],[(0,1,2,3)],mat('F3EEE4',.9)); K=mat('101014',.3,.4); O=mat('FF5A1F',.45,.3)
    C=(.25,1.75); R=1.32
    for i in range(44):
        x0=-4.3+i*.2; P=[]
        for k in range(70):
            z=-.35+k*.085; f=min(1,max(0,(z+.35)/1.1)); n=noise.noise((x0*.55,z*.55,2.2)); n2=noise.noise((x0*.9+7,z*.8,8)); P.append((x0+f*(n*1.5+n2*.5),-.03,z))
        tube(P,.052,K)
    cyl((C[0],-.1,C[1]),(C[0],-.22,C[1]),R,O,n=160)
    d=Vector((1,0,1)).normalized(); e=Vector((-1,0,1)).normalized()
    for i in range(-6,7):
        o=i*.2; h=math.sqrt(max(0,(R-.06)**2-o*o)); 
        if h>.1: A=Vector((C[0],-.25,C[1]))+e*o; tube([tuple(A-d*h),tuple(A),tuple(A+d*h)],.052,mat('FFF6EA',.3,.4),3)
    bpy.ops.mesh.primitive_torus_add(location=(C[0],-.26,C[1]),rotation=(math.pi/2,0,0),major_radius=R,minor_radius=.1,major_segments=160); t=bpy.context.object; t.data.materials.append(K); bpy.ops.object.shade_smooth()
    h=Vector((1,0,-1)).normalized(); A=Vector((C[0],-.26,C[1])); tube([tuple(A+h*(R+.05)),tuple(A+h*(R+.9)),tuple(A+h*(R+2.6))],.15,K,3)
    sun((52,0,-38),2.6,(1,.96,.9),.04); area((-5,-7,5),(0,0,1),5,160,(.9,.95,1)); c.location=(0,-15,0); look(c,(0,0,0))
def scale():
    s,c=setup(50,world='6DBBF5',ws=.75); A=mat('F0876B',.9);B=mat('F6B39B',.9);D=mat('E2604C',.9); Y=mat('FFD25A',.4,.3)
    mesh([(-9,-30,0),(9,-30,0),(9,9.5,0),(-9,9.5,0)],[(0,1,2,3)],A)
    for i in range(13): box((0,1+i*.42,(i+1)*.13),(2.3,.44,(i+1)*.26),B,.008)
    y=1+13*.42; H=13*.26; box((0,y+1.1,H/2),(5.2,2.4,H),B,.01)
    for x in(-1.0,1.0): box((x*1.02,y+1.2,H+1.25),(.5,.5,2.5),D,.01)
    box((0,y+1.2,H+2.72),(2.54,.5,.46),D,.01)
    box((-2.05,2.6,1.9),(1.75,7,3.8),D,.01); box((2.15,4.9,1.15),(1.95,2.6,2.3),A,.01); box((2.35,2.2,.5),(1.5,2.4,1.0),D,.01)
    cyl((2.35,2.2,1.0),(2.35,2.2,2.0),.1,mat('F7E6D5',.7)); ball((2.35,2.2,2.35),.42,Y,5)
    ball((-.45,1+5*.42,6*.26+.26),.26,Y,5)
    ball((-.55,y+5,H+1.5),.75,mat('FFF6DC',emit=1.6),5)
    sun((50,0,52),3.1,(1,.92,.8),.008); c.location=(4.2,-12.5,4.3); look(c,(.1,3.2,2.75)); c.data.shift_y=-.13
def tazza():
    s,c=setup(56,world='CFE8DC',ws=.5); cove(mat('1D5A49',.85),y=14); W=mat('FBF4E8',.18,.8)
    def lathe(P,m,n=160):
        V=[];F=[]
        for r,z in P:
            for j in range(n): a=2*math.pi*j/n; V.append((r*math.cos(a),r*math.sin(a),z))
        for i in range(len(P)-1):
            for j in range(n): k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
        return mesh(V,F,m,smooth=True)
    lathe([(0,.06),(1.2,.06),(1.5,.1),(2.5,.3),(2.62,.36),(2.6,.42),(2.45,.38),(1.4,.19),(0,.17)],W)
    out=[(0,.2),(.85,.2),(.95,.24),(.95,.34),(1.25,.55),(1.55,.95),(1.74,1.5),(1.82,2.05)]; lathe(out+[(1.81,2.1),(1.77,2.12),(1.73,2.1)]+[(1.72,2.0),(1.64,1.5),(1.45,1.0),(1.1,.6),(0,.45)],W)
    tube([(1.7,0,1.75),(2.2,0,1.95),(2.65,0,1.6),(2.45,0,1.0),(1.9,0,.75),(1.4,0,.75)],.13,W)
    N=220;V=[];F=[];zc=1.78; bx,by=-.15,-.1; dr=Vector((-.8,-.6)).normalized()
    for j in range(N):
        for i in range(N):
            x=(i/(N-1)-.5)*3.4;y=(j/(N-1)-.5)*3.4; r=math.hypot(x,y)
            if r>1.69: x*=1.69/r; y*=1.69/r
            q=Vector((x-bx,y-by)); al=-q.dot(dr); la=abs(q.x*dr.y-q.y*dr.x); wk=0
            if al>-.3: wk=.05*math.exp(-((la-.18-.34*max(al,0))/.07)**2)*math.exp(-max(al,0)*.9)
            V.append((x,y,zc+wk+.02*math.sin(7*x+3*y+3*noise.noise((x,y,0)))*.6+.016*noise.noise((x*3,y*3,4))))
    for j in range(N-1):
        for i in range(N-1): a=j*N+i; F.append((a,a+1,a+N+1,a+N))
    m=mat('3A1A0B',.12,.6); nt=m.node_tree; tc=nt.nodes.new('ShaderNodeNewGeometry'); ln=nt.nodes.new('ShaderNodeVectorMath'); ln.operation='LENGTH'; mp=nt.nodes.new('ShaderNodeVectorMath'); mp.operation='MULTIPLY'; mp.inputs[1].default_value=(1,1,0); nt.links.new(tc.outputs['Position'],mp.inputs[0]); nt.links.new(mp.outputs[0],ln.inputs[0])
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=2.2; nt.links.new(tc.outputs['Position'],nz.inputs['Vector']); ad=nt.nodes.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=.5; nt.links.new(nz.outputs[0],ad.inputs[0]); nt.links.new(ln.outputs['Value'],ad.inputs[2])
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=1.5; mr.inputs['From Max'].default_value=2.05; nt.links.new(ad.outputs[0],mr.inputs['Value']); cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(*hx('341608'),1); cr.color_ramp.elements[1].color=(*hx('C98A4B'),1); nt.links.new(mr.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
    mesh(V,F,m,smooth=True)
    M=Matrix.Translation((bx,by,zc))@Matrix.Rotation(math.atan2(dr.y,dr.x),4,'Z')@Matrix.Rotation(.13,4,'X')@Matrix.Scale(1.35,4); H=mat('E8472B',.35,.5); S=mat('FFFDF6',.7)
    V=[];n=14
    for i in range(n+1):
        t=i/n; x=-.36+.8*t; w=.15*(1-t**3.2)**.8*(.75+.25*min(1,t*4)); V+=[(x,-w,.1+.04*t*t),(x,0,-.06),(x,w,.1+.04*t*t)]
    F=[]
    for i in range(n): a=3*i; F+=[(a,a+3,a+4,a+1),(a+1,a+4,a+5,a+2),(a,a+2,a+5,a+3)]
    F.append((0,1,2)); o=mesh(V,F,H); o.matrix_world=M
    o=cyl((.05,0,.08),(.05,0,1.12),.013,mat('8A5A3B')); o.matrix_world=M
    def sail(P):
        k=14;V=[];F=[];A,B,Q=[Vector(p) for p in P]
        for i in range(k+1):
            for j in range(k+1): u=i/k;v=j/k; p=A.lerp(B,u).lerp(Q,v*1.0) if 0 else (A*(1-u)+ (B*(1-v)+Q*v)*u); p=p+Vector((0,.13*math.sin(math.pi*v)*u*(1-u*.35),0)); V.append(tuple(p))
        for i in range(k):
            for j in range(k): a=i*(k+1)+j; F.append((a,a+1,a+k+2,a+k+1))
        o=mesh(V,F,S,smooth=True); o.matrix_world=M
    sail([(.03,0,1.08),(.03,0,.2),(-.42,0,.2)]); sail([(.08,0,.98),(.09,0,.2),(.44,0,.16)])
    area((-5,2,7),(0,0,1.5),2.5,780,(1,.93,.82)); area((4,-8,5),(0,0,1.9),4,420,(.9,1,.97)); c.location=(1.2,-12.5,8.8); look(c,(.12,0,1.25)); c.data.shift_y=-.16
def spiaggia():
    s,c=setup(70,world='DDEEFF',ws=.45); N=300
    m=mat('EBD3A6',.95); nt=m.node_tree; L=nt.links; g=nt.nodes.new('ShaderNodeNewGeometry'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'],sx.inputs[0])
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.38; nz.inputs['Detail'].default_value=4; L.new(g.outputs['Position'],nz.inputs['Vector']); ma=nt.nodes.new('ShaderNodeMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=2.4; L.new(nz.outputs[0],ma.inputs[0]); L.new(sx.outputs['Y'],ma.inputs[2])
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=-9.5; mr.inputs['From Max'].default_value=2.5; L.new(ma.outputs[0],mr.inputs['Value']); cr=nt.nodes.new('ShaderNodeValToRGB'); L.new(mr.outputs[0],cr.inputs[0]); e=cr.color_ramp.elements
    st=[(0,'0B6E8F'),(.42,'1598AD'),(.66,'4CC9C4'),(.735,'8FE0D5'),(.75,'FFFFFF'),(.768,'FFFFFF'),(.775,'B6DFCB'),(.80,'C9A877'),(.87,'EBD3A6'),(1,'F0DBB2')]
    e[0].position=0;e[0].color=(*hx(st[0][1]),1);e[1].position=1;e[1].color=(*hx(st[-1][1]),1)
    for p,h in st[1:-1]: x=e.new(p); x.color=(*hx(h),1)
    L.new(cr.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color']); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.25; n2=nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=3; n2.inputs['Detail'].default_value=6; L.new(g.outputs['Position'],n2.inputs['Vector']); L.new(n2.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal'])
    plane(0,40,m); R=mat('F0391F',.6);W=mat('FFFBF2',.7);W2=mat('F3E6D0',.7);T=mat('FFFFFF',.8)
    arrow={(3,0),(3,1),(3,2),(3,3),(3,4),(2,3),(4,3),(1,2),(5,2)}; random.seed(3)
    for r in range(8):
        for q in range(-1,8):
            x=(q-3)*1.24+random.uniform(-.03,.03); y=8.35-r*1.18+random.uniform(-.03,.03); on=(q,r-2) in arrow; rr=.46; V=[(x,y,1.0)]+[(x+rr*math.cos(math.pi/4*k+.39),y+rr*math.sin(math.pi/4*k+.39),.78) for k in range(8)]
            me=bpy.data.meshes.new('u'); me.from_pydata(V,[],[(0,1+k,1+(k+1)%8) for k in range(8)]); me.materials.append(R if on else W); me.materials.append(W if on and 0 else (R if on else W2))
            for k,p in enumerate(me.polygons): p.material_index=k%2
            link(bpy.data.objects.new('u',me)); cyl((x,y,0),(x,y,1.05),.02,W)
            for d in(-1,1):
                if random.random()<.8: box((x+d*.3,y-.34,.07),(.2,.52,.08),R if on else mat('5CB8C4',.8) if random.random()<.25 else T,.01)
    sun((48,0,38),2.9,(1,.94,.84),.01); c.location=(0,0,30); c.rotation_euler=(0,0,0); c.data.lens=70; c.location=(0,.2,28)
def strati():
    s,c=setup(60,world='FFF1DC',ws=.35); cols=['0F3B3A','14504A','1E6B5C','3E8A6B','7FAE73','C2C676','F0CF74','F8AE5B','F47E4A']; 
    for i,h in enumerate(cols):
        n=360; R=2.05-.19*i; cx=.14*math.sin(i*1.1); cz=1.75+.1*math.cos(i*1.7); V=[];F=[]
        for j in range(n):
            a=2*math.pi*j/n; r=R*(1+.26*noise.noise((math.cos(a)*1.15+i*.35,math.sin(a)*1.15,i*.22)) + .05*math.sin(3*a+i)); V+=[(cx+r*math.cos(a),i*.3,cz+r*math.sin(a)),(cx+14*math.cos(a),i*.3,cz+14*math.sin(a))]
        for j in range(n): k=(j+1)%n; F.append((2*j,2*k,2*k+1,2*j+1))
        o=mesh(V,F,mat(h,.95)); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.07
    mesh([(-9,2.9,-9),(9,2.9,-9),(9,2.9,9),(-9,2.9,9)],[(0,1,2,3)],mat('FFE9C9',emit=.55)); cyl((.12,2.75,1.72),(.12,2.85,1.72),.2,mat('E8352B',emit=.5),n=100)
    area((-4.5,-6,7),(0,.5,1.5),1.6,1050,(1,.95,.88)); c.location=(0,-15,0); look(c,(0,0,0))
def lettera():
    s,c=setup(60,world='D6ECFF',ws=.7); cove(mat('6FB6F2',.9),y=7)
    f=bpy.data.fonts.load(''+os.environ.get('FONT','InterTight-800.ttf')+''); cu=bpy.data.curves.new('A','FONT'); cu.body='A'; cu.font=f; cu.size=4.6; cu.extrude=.16; cu.align_x='CENTER'; o=link(bpy.data.objects.new('A',cu))
    bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); o=link(bpy.data.objects.new('A',me)); bpy.context.view_layer.objects.active=o; o.select_set(True)
    rm=o.modifiers.new('r','REMESH'); rm.mode='VOXEL'; rm.voxel_size=.04; bpy.ops.object.modifier_apply(modifier='r'); bpy.ops.object.shade_smooth()
    cm=o.modifiers.new('c','CLOTH'); q=cm.settings; q.quality=5; q.mass=.3; q.use_pressure=True; q.uniform_pressure_force=12; q.shrink_min=-.2; q.tension_stiffness=12; q.compression_stiffness=12; q.shear_stiffness=6; q.bending_stiffness=.3; q.effector_weights.gravity=0; q.air_damping=4; cm.point_cache.frame_end=45
    for k in range(1,46): s.frame_set(k)
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); o=link(bpy.data.objects.new('A2',me)); me.materials.clear()
    for p in me.polygons: p.use_smooth=True; p.material_index=0
    sm=o.modifiers.new('s','SUBSURF'); sm.levels=1; sm.render_levels=1; m=mat('FF3F8F',.14,.6,metal=.8); o.data.materials.clear(); o.data.materials.append(m)
    o.rotation_euler=(math.radians(84),math.radians(-7),math.radians(-16)); o.location=(0,0,2.25)
    tube([(.95,-.2,2.35),(1.2,-.4,1.9),(1.45,-.8,1.2),(1.15,-1,.75),(1.6,-1.2,.35),(2.3,-1.6,.15),(4,-2,.1)],.018,mat('FFFFFF',.6))
    area((-6,-6,8),(0,0,3.5),4,1000,(1,.97,.92)); area((6,-5,2),(0,0,3.5),3,350,(1,.8,.9)); area((0,-9,10),(0,0,3.5),6,300,(1,1,1)); c.location=(0,-15,3.2); look(c,(0,0,3.6)); c.data.shift_y=-.23

def rings(cont,prof,m,n=200,cap=True):
    V=[];F=[]
    for o,z in prof:
        for j in range(n): x,y=cont(o,2*math.pi*j/n); V.append((x,y,z))
    for i in range(len(prof)-1):
        for j in range(n): k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    if cap: c=len(V); V.append((*[sum(V[-n+j][q] for j in range(n))/n for q in(0,1)],prof[-1][1])); F+=[((len(prof)-1)*n+j,(len(prof)-1)*n+(j+1)%n,c) for j in range(n)]
    return mesh(V,F,m,smooth=True)
def sq(e):
    def f(o,t): c,s=math.cos(t),math.sin(t); r=o/((abs(c)**e+abs(s)**e)**(1/e)); return r*c,r*s
    return f
def stad(L):
    def f(o,t): return o*math.cos(t)+(L if math.cos(t)>0 else -L),o*math.sin(t)
    return f
def arc(o0,z0,o1,z1,n=8,cvx=True):
    return [((o0+(o1-o0)*(1-math.cos(a)) if cvx else o0+(o1-o0)*math.sin(a)),(z0+(z1-z0)*math.sin(a) if cvx else z0+(z1-z0)*(1-math.cos(a)))) for a in [math.pi/2*i/n for i in range(n+1)]]
def parent(os,M):
    bpy.context.view_layer.update()
    for o in os: o.matrix_world=M@o.matrix_world
def studio(bg,lens,ws=.75):
    s,c=setup(lens,world='FFFFFF',ws=ws); cove(mat(bg,.95),y=18); return s,c
def cursore():
    s,c=studio('E2E2E7',64,.5); P=[(0,0),(0,-17),(3.9,-13.3),(6.5,-19.3),(9.3,-18.1),(6.75,-12.2),(12.1,-12.2)]; k=.2
    V=[((x-5)*k,(y+9.5)*k,z) for z in(-.28,.28) for x,y in P]; n=len(P); F=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    o=mesh(V,F,mat('1230FF',.16,.9)); import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)>.1],offset=.16,segments=8,affect='EDGES',profile=.5); bm.to_mesh(o.data)
    bv=o.modifiers.new('b','BEVEL'); bv.width=.17; bv.segments=8; bv.limit_method='ANGLE'; bv.angle_limit=math.radians(50)
    for p in o.data.polygons: p.use_smooth=True
    wn=o.modifiers.new('w','WEIGHTED_NORMAL'); wn.keep_sharp=False
    o.matrix_world=Matrix.Translation((0,0,2.6))@Matrix.Rotation(math.radians(22),4,'Z')@Matrix.Rotation(math.radians(62),4,'X')@Matrix.Rotation(math.radians(-4),4,'Z')
    area((-5,-3,9),(0,0,2.5),3,430,(1,1,1)); area((6,-5,4),(0,0,2.5),2.5,160,(1,1,1)); c.location=(0,-15,7.2); look(c,(0,0,2.35)); c.data.shift_y=-.17
def tasto():
    s,c=studio('DAD8D2',52,.5); O=mat('FF4A12',.42,.25); sh=sq(5.2)
    top=arc(1.08,1.02,.9,1.2,10); pr=[(1.42,.0),(1.42,.06),(1.38,.2)]+top+[(.9*(1-i/14),1.2-.09*math.sin(math.pi/2*i/14)) for i in range(1,14)]
    rings(sh,pr,O); rings(sh,[(1.95,0),(1.95,.1)]+arc(1.95,.1,1.85,.2,6)+[(1.62,.2)]+arc(1.62,.2,1.55,.1,5)+[(1.5,.02)],mat('F7F6F2',.5,.2))
    W=mat('FFFFFF',.5); z=1.135; tube([(-.46,0,z),(0,0,z-.015),(.44,0,z)],.055,W,3); tube([(.14,.32,z),(.3,.16,z),(.46,0,z)],.055,W,3); tube([(.14,-.32,z),(.3,-.16,z),(.46,0,z)],.055,W,3)
    for o in list(bpy.context.scene.objects):
        if o.type in('MESH','CURVE') and o.data.materials and o.data.vertices.__len__()>100 if o.type=='MESH' else o.type=='CURVE':
            if o.type=='MESH' and len(o.data.vertices)<200: continue
            o.matrix_world=Matrix.Rotation(math.radians(24),4,'Z')@o.matrix_world
    area((-5,-1,6.5),(0,0,.8),2,400,(1,.98,.95)); area((5,-7,5),(0,0,.8),4,130,(1,1,1)); c.location=(0,-12.5,10.5); look(c,(0,0,.55)); c.data.shift_y=-.17
def interruttore():
    s,c=studio('DEDFDB',55,.52); f=stad(1.15); G=mat('C6F52A',.45,.25)
    rings(f,[(1.32,0),(1.32,.06)]+arc(1.32,.06,1.2,.2,8)+arc(1.2,.2,1.06,.06,8,False)[1:]+[(1.03,-.0),(.9,.012),(.45,.012)],mat('FAFAF7',.45,.3),cap=False)
    rings(f,[(1.06,.08),(.9,.06),(.5,.06),(.02,.06)],G)
    k=rings(lambda o,t:(o*math.cos(t)+1.15,o*math.sin(t)),[(.8,.08),(.84,.16),(.86,.3)]+arc(.86,.42,.7,.58,8)+[(.7*(1-i/10),.58-.05*math.sin(math.pi/2*i/10)) for i in range(1,10)],mat('15161A',.28,.7))
    for o in list(bpy.context.scene.objects):
        if o.type=='MESH' and len(o.data.vertices)>300: o.matrix_world=Matrix.Rotation(math.radians(20),4,'Z')@o.matrix_world
    area((-5,0,6),(0,0,.4),2,370,(1,.99,.97)); area((5,-7,6),(0,0,.4),4,150,(1,1,1)); c.location=(0,-11.5,13); look(c,(0,0,.1)); c.data.shift_y=-.17
def vetro():
    s,c=setup(60,world='000000',ws=0); s.cycles.max_bounces=12; s.cycles.transmission_bounces=10; s.view_settings.view_transform='Standard'
    me=mat('FF5A1F'); nt=me.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(0,0,0,1); g=nt.nodes.new('ShaderNodeNewGeometry'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Position'],sx.inputs[0]); mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=3.3; nt.links.new(sx.outputs['Z'],mr.inputs['Value']); cr=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(mr.outputs[0],cr.inputs[0]); e=cr.color_ramp.elements; e[0].color=(*hx('FF2E12'),1); e[1].color=(*hx('FFB36B'),1); x=e.new(.5); x.color=(*hx('FF5B22'),1); nt.links.new(cr.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=1
    cyl((0,2.2,1.8),(0,2.3,1.8),1.62,me,n=200); mesh([(-30,3,-30),(30,3,-30),(30,3,30),(-30,3,30)],[(0,1,2,3)],mat('0A0A0C',.9))
    gl=mat('FFFFFF',.02); gl.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=1; gl.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.42
    V=[];F=[];w=.27;X=[];k=14
    for i in range(18):
        for j in range(k): t=j/k; X.append((.02+(i+t)*w,-.05*math.sin(math.pi*t)))
    for x,y in X: V+=[(x,y,-12),(x,y,12)]
    n=len(X)
    for x,y in X: V+=[(x,.12,-12),(x,.12,12)]
    for i in range(n-1): F+=[(2*i,2*i+2,2*i+3,2*i+1),(2*n+2*i,2*n+2*i+1,2*n+2*i+3,2*n+2*i+2)]
    F+=[(0,1,2*n+1,2*n),(2*n-2,4*n-2,4*n-1,2*n-1),]
    mesh(V,F,gl,smooth=False); area((-3,-6,7),(1.5,0,1.5),.6,60,(1,1,1),8); c.location=(0,-15,0); look(c,(0,0,0))
def finestre():
    s,c=studio('DDE1F2',54,.6); s.cycles.max_bounces=14; s.cycles.transmission_bounces=12; R=.3
    def pan(w,h,d,m):
        pts=[]
        for cx,cy,a0 in((w/2-R,h/2-R,0),(-w/2+R,h/2-R,90),(-w/2+R,-h/2+R,180),(w/2-R,-h/2+R,270)):
            for i in range(13): a=math.radians(a0+90*i/12); pts.append((cx+R*math.cos(a),cy+R*math.sin(a)))
        n=len(pts); V=[(x,0,y) for x,y in pts]+[(x,d,y) for x,y in pts]; F=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
        o=mesh(V,F,m); import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); v=o.modifiers.new('b','BEVEL'); v.width=.025; v.segments=3; v.limit_method='ANGLE'; return o
    Q=Matrix.Translation((0,0,2.75))@Matrix.Rotation(math.radians(-32),4,'Z')
    for i in range(5):
        g=mat(['3D5BFF','5B74FF','8C9BFF','B9C2FF','EEF0FF'][i],.16); b=g.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value=.94; b.inputs['IOR'].default_value=1.25
        o=pan(2.5,3.3,.07,g); M=Q@Matrix.Translation((0,1.9-i*.85,0)); o.matrix_world=M
        for dx in range(3): q=cyl((-1.0+dx*.17,-.012,1.4),(-1.0+dx*.17,0,1.4),.045,mat('FFFFFF',.5)); q.matrix_world=M
    q=ball((0,0,0),.62,mat('FF5A1F',.35,.5),5); q.matrix_world=Q@Matrix.Translation((.15,-2.4,-.15))
    area((-6,-3,9),(0,0,2.5),4,520,(1,1,1)); area((6,2,5),(0,0,2.5),4,420,(.8,.86,1)); c.location=(0,-15,6); look(c,(0,0,2.3)); c.data.shift_y=-.17

BLU='1230FF'
def cur_mesh(m,bevel=.17):
    import bmesh
    P=[(0,0),(0,-17),(3.9,-13.3),(6.5,-19.3),(9.3,-18.1),(6.75,-12.2),(12.1,-12.2)]; k=.2; n=len(P)
    V=[((x-5)*k,(y+9.5)*k,z) for z in(-.28,.28) for x,y in P]; F=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    o=mesh(V,F,m); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)>.1],offset=.17,segments=7,affect='EDGES',profile=.5); bm.to_mesh(o.data)
    bv=o.modifiers.new('b','BEVEL'); bv.width=bevel; bv.segments=6; bv.limit_method='ANGLE'; bv.angle_limit=math.radians(50)
    for p in o.data.polygons: p.use_smooth=True
    o.modifiers.new('w','WEIGHTED_NORMAL').keep_sharp=False; return o
def esporta():
    import struct,array
    s,c=setup(60); o=cur_mesh(mat(BLU)); bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.calc_loop_triangles()
    idx={};vb=[];ib=[]; N=me.corner_normals
    for t in me.loop_triangles:
        for l in t.loops:
            v=me.vertices[me.loops[l].vertex_index].co; n=N[l].vector; k=tuple(round(q,3) for q in(*v,*n))
            if k not in idx: idx[k]=len(idx); vb+=[max(-32767,min(32767,round(q/2.4*32767))) for q in v]+[round(q*32767) for q in n]
            ib.append(idx[k])
    open(OUT+'/cursore.bin','wb').write(struct.pack('<II',len(idx),len(ib))+array.array('h',vb).tobytes()+array.array('H',ib).tobytes()); print('verts',len(idx),'tris',len(ib)//3)
def _matcap(h):
    s,c=setup(60,world='FFFFFF',ws=.62); c.data.type='ORTHO'; c.data.ortho_scale=2.0; c.location=(0,-10,0); look(c,(0,0,0)); ball((0,0,0),1,mat(h,.16,.9),6)
    area((-3.2,-4,5),(0,0,0),2.6,260,(1,1,1)); area((4,-3,1.5),(0,0,0),1.8,70,(1,1,1)); area((1,-3,-5),(0,0,0),3,40,(.8,.85,1)); s.render.film_transparent=True
def matcap(): _matcap(BLU)
def matcapw(): _matcap('F4F5FF')
def st_direzione():
    s,c=studio('E3E3E8',76,.62); O=mat(BLU,.36,.4); sh=sq(5.2); M=Matrix.Rotation(math.radians(24),4,'Z'); L=[]
    top=arc(1.08,1.02,.9,1.2,10); L.append(rings(sh,[(1.42,.0),(1.42,.06),(1.38,.2)]+top+[(.9*(1-i/14),1.2-.09*math.sin(math.pi/2*i/14)) for i in range(1,14)],O))
    L.append(rings(sh,[(1.95,0),(1.95,.1)]+arc(1.95,.1,1.85,.2,6)+[(1.62,.2)]+arc(1.62,.2,1.55,.1,5)+[(1.5,.02)],mat('FAFAFA',.5,.2)))
    W=mat('FFFFFF',.5); z=1.135; L+=[tube([(-.46,0,z),(0,0,z-.015),(.44,0,z)],.055,W,3),tube([(.14,.32,z),(.3,.16,z),(.46,0,z)],.055,W,3),tube([(.14,-.32,z),(.3,-.16,z),(.46,0,z)],.055,W,3)]
    parent(L,M); area((-5,-1,6.5),(0,0,.8),2,300,(1,1,1)); area((5,-7,5),(0,0,.8),4,90,(1,1,1)); c.location=(0,-12.5,10.5); look(c,(0,0,.42))
def st_identita():
    s,c=studio('1230FF',80,.62); f=bpy.data.fonts.load(''+os.environ.get('FONT','InterTight-800.ttf')+''); cu=bpy.data.curves.new('A','FONT'); cu.body='A'; cu.font=f; cu.size=4.15; cu.extrude=.26; cu.bevel_depth=.07; cu.bevel_resolution=5; cu.offset=-.05; cu.align_x='CENTER'; cu.materials.append(mat('F6F7FF',.2,.8))
    o=link(bpy.data.objects.new('A',cu)); M=Matrix.Translation((0,0,.45))@Matrix.Rotation(math.radians(-24),4,'Z'); o.matrix_world=M@Matrix.Translation((0,0,-.1))@Matrix.Rotation(math.pi/2,4,'X')
    w=1.72; z0,z1=-.28,2.86; B=mat('FFFFFF',.4,.3); W=mat('FFFFFF',.4,.3); L=[]
    for a,b in(((-w,z0),(w,z0)),((w,z0),(w,z1)),((w,z1),(-w,z1)),((-w,z1),(-w,z0))): L.append(cyl((a[0],0,a[1]),(b[0],0,b[1]),.02,B))
    for x in(-w,0,w):
        for z in(z0,(z0+z1)/2,z1):
            if x==0 and z==(z0+z1)/2: continue
            L.append(box((x,0,z),(.17,.17,.17),W,.02))
            
    parent(L,M); area((-5,-5,8),(0,0,1.6),3,420,(1,1,1)); area((6,-5,4),(0,0,1.6),2.5,150,(1,1,1)); c.location=(0,-15,4.6); look(c,(0,0,1.62))
def st_regia():
    global studio
    st=studio; studio=lambda bg,lens,ws=.75: st('09090B',50,.42)
    finestre(); studio=st; c=bpy.context.scene.camera; c.data.shift_y=0; look(c,(0,0,2.6)); c.data.lens=72
    for o in bpy.context.scene.objects:
        if o.name.startswith('s') and o.type=='MESH': o.data.materials.clear(); o.data.materials.append(mat('FFFFFF',.25,.8))
def st_ristopulse():
    s,c=studio('0A0A0C',72,.34); W=mat('FBFBFB',.2,.7); n=180;V=[];F=[]
    P=[(0,.10),(1.25,.10),(1.38,.13),(1.5,.2),(2.0,.3),(2.08,.33),(2.1,.37),(2.07,.395),(1.98,.38),(1.48,.27),(1.36,.19),(1.2,.165),(0,.165)]
    for r,z in P:
        for j in range(n): a=2*math.pi*j/n; V.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(len(P)-1):
        for j in range(n): k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    p=mesh(V,F,W,smooth=True); p.modifiers.new('s','SUBSURF').render_levels=1
    o=cur_mesh(mat(BLU,.16,.9)); o.matrix_world=Matrix.Translation((.05,-.1,.5))@Matrix.Rotation(math.radians(-8),4,'Z')@Matrix.Scale(.62,4)
    def posata(x,den):
        m=mat('D9DADF',.18,0,metal=1)
        tube([(x,-1.9,.08),(x,-.6,.1),(x,.3,.12),(x,.75,.16)],.065,m,3)
        if den:
            for d in(-.17,-.057,.057,.17): tube([(x+d*.5,.7,.16),(x+d,.95,.13),(x+d,1.3,.14),(x+d,1.75,.2)],.036,m,3)
            box((x,.86,.14),(.36,.28,.06),m,.03)
        else: box((x,1.15,.15),(.3,1.35,.04),m,.02)
    posata(-2.65,True); posata(2.65,False)
    area((-5,2,7),(0,0,.3),3,330,(1,1,1)); area((5,-6,6),(0,0,.3),4,110,(1,1,1)); c.location=(0,-9.5,12); look(c,(0,0,.1))
def st_ristopulse2():
    s,c=studio('DCDCE2',72,.56); W=mat('FBFBFB',.2,.7); n=180;V=[];F=[]
    P=[(0,.10),(1.25,.10),(1.38,.13),(1.5,.2),(2.0,.3),(2.08,.33),(2.1,.37),(2.07,.395),(1.98,.38),(1.48,.27),(1.36,.19),(1.2,.165),(0,.165)]
    for r,z in P:
        for j in range(n): a=2*math.pi*j/n; V.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(len(P)-1):
        for j in range(n): k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    p=mesh(V,F,W,smooth=True); p.modifiers.new('s','SUBSURF').render_levels=1
    M=Matrix.Translation((0,0,.47))@Matrix.Rotation(math.radians(-14),4,'Z'); R=lambda o,t:sq(7)(o,t)
    def lastra(w,h,z0,z1,m):
        f=lambda o,t:(sq(6)(o,t)[0]*w,sq(6)(o,t)[1]*h); q=rings(f,[(.97,z0),(1,z0+.03),(1,z1-.03),(.97,z1)],m); q.matrix_world=M@q.matrix_world
    lastra(.62,1.2,-.07,.07,mat(BLU,.22,.8)); lastra(.56,1.13,.07,.078,mat('F7F8FF',.25,.5))
    for x,y,w,h,hh in((-.14,.78,.22,.07,BLU),(0,.28,.44,.3,'C9D1FF'),(-.14,-.2,.22,.045,'B9BCC8'),(-.06,-.36,.3,.045,'D5D7DF'),(0,-.78,.44,.1,BLU)):
        q=box(None,(w*2,h*2,.012),mat(hh,.4),.004,M@Matrix.Translation((x if x else 0,y,.085)))
    def posata(x,den):
        m=mat('D9DADF',.18,0,metal=1)
        tube([(x,-1.9,.08),(x,-.6,.1),(x,.3,.12),(x,.75,.16)],.065,m,3)
        if den:
            for d in(-.17,-.057,.057,.17): tube([(x+d*.5,.7,.16),(x+d,.95,.13),(x+d,1.3,.14),(x+d,1.75,.2)],.036,m,3)
            box((x,.86,.14),(.36,.28,.06),m,.03)
        else: box((x,1.15,.15),(.3,1.35,.04),m,.02)
    posata(-2.65,True); posata(2.65,False)
    area((-5,2,7),(0,0,.3),3,330,(1,1,1)); area((5,-6,6),(0,0,.3),4,110,(1,1,1)); c.location=(0,-9.5,12); look(c,(0,0,.1))
import time
for n in sys.argv[1:]:
    t=time.time(); globals()[n](); render(f'{OUT}/{n}.png'); print('SEC',n,round(time.time()-t),flush=True)
