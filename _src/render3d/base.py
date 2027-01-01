import bpy, math, random, sys
from mathutils import Vector, Quaternion, Matrix
STOPS=[(0,(.10,.62,1)),(.25,(.06,.22,1)),(.5,(.26,.10,1)),(.75,(1,.10,.32)),(1,(1,.30,.05))]
def spec(t):
    t=max(0,min(1,t))
    for (a,c),(b,d) in zip(STOPS,STOPS[1:]):
        if t<=b: f=(t-a)/(b-a); return tuple(x+(y-x)*f for x,y in zip(c,d))
    return STOPS[-1][1]
def reset(w,h,spp,lens=70):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'
    s.cycles.samples=spp; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03
    s.cycles.use_denoising=True
    s.cycles.max_bounces=5; s.cycles.glossy_bounces=4; s.cycles.diffuse_bounces=2; s.cycles.caustics_reflective=False
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.image_settings.file_format='PNG'
    s.view_settings.view_transform='AgX'; 
    try: s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    wd=bpy.data.worlds.new('w'); s.world=wd
    wd.use_nodes=True
    for n in wd.node_tree.nodes:
        if n.type=='BACKGROUND': n.inputs['Color'].default_value=(0,0,0,1); n.inputs['Strength'].default_value=0
    cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); cam.data.lens=lens; s.collection.objects.link(cam); s.camera=cam
    return s,cam
def look(o,at): o.rotation_euler=(Vector(at)-o.location).to_track_quat('-Z','Y').to_euler()
def area(loc,at,size,power,col,sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=col
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); o.location=loc; look(o,at); bpy.context.scene.collection.objects.link(o); return o
# profilo della tromba: gola -> campana con bordo arrotolato. Asse +Z, bocca in z=1, raggio bocca 1
PET=12
def profile():
    P=[]; L=2.1
    for i in range(46):
        t=i/45; z=-L+ (L+1)*t
        r=.085+.915*(math.exp(4.1*t)-1)/(math.exp(4.1)-1)
        P.append((r,z))
    for k in range(1,9):                       # bordo
        a=math.pi*.95*k/8; P.append((1+.045*math.sin(a),1+.045*(1-math.cos(a))*.6-.0))
    return P
def horn_mesh(petals=12,seg=168,depth=.05,name='horn'):
    P=profile(); n=len(P); V=[];F=[];col=[]
    th=.022
    def ring(r,z):
        t=max(0,(r-.25)/.75); base=len(V)
        for j in range(seg):
            a=2*math.pi*j/seg; c=abs(math.sin(a*petals/2)); m=1+depth*t*(c**.55-.6)
            V.append((r*m*math.cos(a),r*m*math.sin(a),z+.05*t*(c**.6-.5)))
        return base
    inner=[ring(max(r-th,.05),z+.004) for r,z in P[:46]]
    outer=[ring(r,z) for r,z in P]
    def strip(A,B,flip):
        for j in range(seg):
            k=(j+1)%seg; q=(A+j,A+k,B+k,B+j); F.append(q if not flip else q[::-1])
    mats=[]
    for a,b in zip(outer,outer[1:]): strip(a,b,False); mats+=[0]*seg
    for a,b in zip(inner,inner[1:]): strip(a,b,True); mats+=[1]*seg
    strip(outer[-1],inner[-1],False); mats+=[0]*seg
    c0=len(V); V.append((0,0,P[0][1]+.05))         # fondo della gola, luminoso
    for j in range(seg): F.append((inner[0]+j,inner[0]+(j+1)%seg,c0)); mats.append(1)
    V=[(x,y,z-.8) for x,y,z in V]                 # perno vicino alla bocca
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); me.update()
    for p,m in zip(me.polygons,mats): p.material_index=m; p.use_smooth=True
    return me
def lacquer(name='lac',rough=.16,base=(.006,.006,.008)):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*base,1); b.inputs['Roughness'].default_value=rough
    b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.04
    return m
# interno: lacca + emissione che sfuma dalla gola alla bocca; intensità e colore per oggetto
def inner_mat(grad=None):
    m=bpy.data.materials.new('inn'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(.01,.01,.012,1); b.inputs['Roughness'].default_value=.22; b.inputs['Coat Weight'].default_value=1
    tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'],sx.inputs[0])
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=-1.3; mr.inputs['From Max'].default_value=.24
    mr.inputs['To Min'].default_value=1; mr.inputs['To Max'].default_value=0; nt.links.new(sx.outputs['Z'],mr.inputs['Value'])
    pw=nt.nodes.new('ShaderNodeMath'); pw.operation='POWER'; pw.inputs[1].default_value=2.5; nt.links.new(mr.outputs[0],pw.inputs[0])
    oi=nt.nodes.new('ShaderNodeObjectInfo'); mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'
    nt.links.new(pw.outputs[0],mu.inputs[0]); nt.links.new(oi.outputs['Alpha'],mu.inputs[1])
    at=nt.nodes.new('ShaderNodeMath'); at.operation='ARCTAN2'; nt.links.new(sx.outputs['Y'],at.inputs[0]); nt.links.new(sx.outputs['X'],at.inputs[1])
    k=nt.nodes.new('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=PET/2; nt.links.new(at.outputs[0],k.inputs[0])
    sn=nt.nodes.new('ShaderNodeMath'); sn.operation='SINE'; nt.links.new(k.outputs[0],sn.inputs[0])
    ab=nt.nodes.new('ShaderNodeMath'); ab.operation='ABSOLUTE'; nt.links.new(sn.outputs[0],ab.inputs[0])
    rr=nt.nodes.new('ShaderNodeMapRange'); rr.inputs['From Max'].default_value=.75; rr.inputs['To Min'].default_value=.3; nt.links.new(ab.outputs[0],rr.inputs['Value'])
    m2=nt.nodes.new('ShaderNodeMath'); m2.operation='MULTIPLY'; nt.links.new(mu.outputs[0],m2.inputs[0]); nt.links.new(rr.outputs[0],m2.inputs[1]); mu=m2
    if grad:
        cr=nt.nodes.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements
        e[0].position=0; e[0].color=(*grad[0],1); e[1].position=1; e[1].color=(*grad[-1],1)
        for i,c in enumerate(grad[1:-1],1): x=e.new(i/(len(grad)-1)); x.color=(*c,1)
        nt.links.new(mr.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],b.inputs['Emission Color'])
    else: nt.links.new(oi.outputs['Color'],b.inputs['Emission Color'])
    nt.links.new(mu.outputs[0],b.inputs['Emission Strength'])
    return m
def horn(me,loc,dir,scale=1,col=(1,1,1),power=0,roll=0):
    o=bpy.data.objects.new('h',me); bpy.context.scene.collection.objects.link(o)
    o.location=loc; o.rotation_mode='QUATERNION'
    o.rotation_quaternion=Vector(dir).to_track_quat('Z','Y')@Quaternion((0,0,1),roll); o.scale=(scale,)*3
    o.color=(*col,power); return o
def render(path):
    bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
