"""Camera-space Cycles bake. blender -b --factory-startup -P tools/blender/claude/study.py -- day|night|draft
Dimensions in metres. In three.js (x,y,z) becomes (x,z,-y)."""
import bpy, math, random, sys
from mathutils import Vector
from math import sin, cos, pi, radians
from pathlib import Path
random.seed(27)
mode = sys.argv[-1]
root = Path(__file__).resolve().parents[3]
out = root / ('shots/tree-claude' if mode == 'draft' else 'public/assets/claude')
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=5 if mode=='draft' else (12 if mode=='night' else 20)
sc.cycles.use_denoising=True
sc.cycles.max_bounces=6
sc.cycles.sample_clamp_indirect=3
sc.cycles.use_adaptive_sampling=True
sc.cycles.adaptive_threshold=.08
sc.render.resolution_x,sc.render.resolution_y=(1024,640) if mode=='draft' else (2048,1280)
sc.render.resolution_percentage=100
sc.world=bpy.data.worlds.new("December")
sc.world.color=(.004,.006,.012)
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.view_settings.exposure=-.65
sc.render.image_settings.file_format='WEBP' if mode!='draft' else 'PNG'
sc.render.image_settings.quality=96
sc.render.filepath=str(out/(mode+'.png' if mode=='draft' else mode+'.webp'))

def mat(name,c,rough=.45,metal=0,light=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1)
    p.inputs['Metallic'].default_value=metal
    p.inputs['Roughness'].default_value=rough
    if light:
        p.inputs['Emission Color'].default_value=(*c,1)
        p.inputs['Emission Strength'].default_value=light
    return m

def texture(m,scale,a,b,bump=.00016,grain=0):
    nt=m.node_tree
    p=nt.nodes.get('Principled BSDF')
    def node(kind,**props):
        n=nt.nodes.new('ShaderNode'+kind)
        for k,v in props.items(): setattr(n,k,v)
        return n
    def link(n,i,d,j): nt.links.new(n.outputs[i], d.inputs[j])
    co=node('TexCoord')
    vec=node('VectorMath',operation='MULTIPLY')
    if grain:
        twist=node('TexNoise')
        twist.inputs['Scale'].default_value=7
        twist.inputs['Detail'].default_value=4
        link(co,'Object',twist,0)
        amp=node('VectorMath',operation='SCALE')
        amp.inputs['Scale'].default_value=.026
        link(twist,1,amp,0)
        warp=node('VectorMath',operation='ADD')
        link(amp,0,warp,0)
        link(co,'Object',warp,1)
        link(warp,0,vec,0)
    else: link(co,'Object',vec,0)
    vec.inputs[1].default_value=scale
    n=node('TexNoise')
    n.inputs['Scale'].default_value=1
    n.inputs['Detail'].default_value=6
    n.inputs['Roughness'].default_value=.68
    n.inputs['Distortion'].default_value=.32
    link(vec,0,n,0)
    val=n
    if grain:
        w=node('TexWave',bands_direction='Y')
        link(vec,0,w,0)
        w.inputs['Scale'].default_value=1.6
        w.inputs['Distortion'].default_value=13
        w.inputs['Detail'].default_value=4
        w.inputs['Detail Scale'].default_value=.125
        f=node('Math',operation='MULTIPLY')
        link(w,'Fac',f,0)
        f.inputs[1].default_value=.14
        v=node('Math',operation='ADD')
        link(f,0,v,0)
        link(n,0,v,1)
        val=v
    ramp=node('ValToRGB')
    L,H=ramp.color_ramp.elements
    L.position,H.position=(.31,.87) if grain else (.28,.73)
    L.color,H.color=(*a,1),(*b,1)
    link(val,0,ramp,0)
    link(ramp,0,p,'Base Color')
    bn=node('Bump')
    bn.inputs['Strength'].default_value=.32
    bn.inputs['Distance'].default_value=bump
    link(val,0,bn,'Height')
    link(bn,0,p,'Normal')
    rg=node('MapRange')
    r=p.inputs['Roughness'].default_value
    rg.inputs['To Min'].default_value=max(.06,r-.21)
    rg.inputs['To Max'].default_value=r+.17
    link(n,0,rg,0)
    link(rg,0,p,'Roughness')
    return m

def finish(o,m,bevel=0):
    o.data.materials.append(m)
    if bevel:
        b=o.modifiers.new('hand eased','BEVEL')
        b.width=bevel
        b.segments=3
        b.harden_normals=True
        o.modifiers.new('plane normals','WEIGHTED_NORMAL')
    return o
def box(pos,size,m,b=.001,angle=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos)
    o=bpy.context.object
    o.dimensions=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler.z=angle
    return finish(o,m,b)
def lathe(pos,prof,m,ribs=0,n=96):
    vs=[]; faces=[]
    for j,(r,z) in enumerate(prof):
        for i in range(n):
            a=i*2*pi/n
            R=max(r,.000005)+(i%2)*r*ribs
            vs.append((R*cos(a),R*sin(a),z))
            if j:
                k=j*n+i; h=j*n+(i+1)%n
                faces.append((k-n,h-n,h,k))
    mesh=bpy.data.meshes.new('lathe')
    mesh.from_pydata(vs,[],faces)
    o=bpy.data.objects.new(m.name,mesh)
    sc.collection.objects.link(o)
    o.location=pos
    for p in mesh.polygons:p.use_smooth=not ribs
    return finish(o,m)
def line(points,diam,m):
    c=bpy.data.curves.new('curve','CURVE')
    c.dimensions='3D'
    c.resolution_u=12
    c.bevel_resolution=3
    c.bevel_depth=diam/2
    s=c.splines.new('BEZIER')
    s.bezier_points.add(len(points)-1)
    for q,pos in zip(s.bezier_points,points):
        q.co=pos
        q.handle_left_type=q.handle_right_type='AUTO'
    o=bpy.data.objects.new('sweep',c)
    sc.collection.objects.link(o)
    return finish(o,m)
def bead(pos,r,m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=pos,radius=r)
    return finish(bpy.context.object,m)
def ring(pos,r,t,m):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=96,location=pos)
    return finish(bpy.context.object,m)
def light(kind,pos,col,power,size,look=None):
    bpy.ops.object.light_add(type=kind,location=pos)
    o=bpy.context.object
    o.data.energy=power
    o.data.color=col
    if kind=='AREA': o.data.shape='DISK'; o.data.size=size
    else: o.data.shadow_soft_size=size
    if look: o.rotation_euler=(Vector(look)-o.location).to_track_quat('-Z','Y').to_euler()
    return o.data

brass=texture(mat('patinated brass',(.3,.16,.07),.31,.87),(390,390,240),(.22,.12,.056),(.56,.336,.145),.000035)
gold=mat('polished edge',(.72,.43,.17),.18,.87)
black=mat('ebonite',(.009,.008,.007),.26)
linen=texture(mat('cloth',(.5,.4,.28),.83),(330,330,330),(.26,.18,.12),(.65,.54,.38))
walnut=texture(mat('frame',(.055,.031,.02),.4),(57,57,8),(.018,.007,.003),(.104,.053,.024))
wall=texture(mat('lime wash',(.1,.1,.1),.85),(24,24,24),(.052,.048,.037),(.14,.126,.097),.0012)
# Wide planks with interrupted growth bands, dents and worn varnish.
wood=texture(mat('cherry',(.2,.07,.028),.42),(3.3,92,32),(.037,.010,.004),(.315,.125,.043),.00031,1)
scrape=mat('worn',(.275,.119,.042),.68)
stain=mat('tea mark',(.086,.028,.009),.7)
for j in range(-4,4):
    box((random.uniform(-.17,.17),.175*j+.04,-.024),(2,.1746,.048),wood,.0007)
for i in range(132):
    x=random.uniform(-.59,.61); y=random.uniform(-.35,.33)
    box((x,y,.000015),(random.uniform(.001,.029),random.uniform(.00006,.00042),.00003),random.choice([scrape,stain]),0,random.gauss(0,.12))
for r in [.037,.038,.0384,.0355]:
    for j in range(6):
        a=random.uniform(0,6)
        line([(.316+r*cos(a+i*.078),-.159+r*sin(a+i*.078),.000035) for i in range(random.randint(3,18))],random.uniform(.00018,.00068),random.choice([scrape,stain,stain]))
box((.32,.442,.38),(1.36,.03,.94),wall)
for z,dy,dz in [(.045,.022,.09),(.09,.031,.009),(.102,.018,.015)]:
    box((.3,.415,z),(1.46,dy,dz),walnut,.003)
# Window recess. Local u runs along the sill, v points into the room.
ang=radians(64)
def win(u,v,z): return (-.455+u*cos(ang)+v*sin(ang),.1+u*sin(ang)-v*cos(ang),z)
def trim(u,v,z,l,w,h,m=walnut,b=.002): return box(win(u,v,z),(l,w,h),m,b,ang)
trim(-.15,.012,.012,1.24,.285,.024)
trim(-.15,.144,.017,1.24,.018,.018)
trim(-.15,-.02,.047,1.22,.087,.05)
trim(-.15,.02,.076,1.22,.022,.012)
trim(-.15,-.008,.089,1.22,.017,.015)
for u in [-.57,-.214,.306]:
    trim(u,-.029,.45,.039,.059,.83)
    for d in [-1,1]:trim(u+d*.023,-.037,.45,.011,.043,.83)
trim(.386,-.022,.45,.119,.16,.84)
glass=texture(mat('night',(.022,.049,.095),.43,0,.52),(4,4,4),(.011,.02,.04),(.044,.091,.16),.001)
trim(-.16,-.086,.56,1.3,.006,1,glass)
frost=texture(mat('snow',(.55,.67,.8),.63,0,.115),(78,78,78),(.4,.55,.7),(.76,.85,.9),.006)
trim(-.16,-.066,.09,1.19,.048,.025,frost,.01)
# Faint pinpricks of light in distant flats.
for i in range(16):
    u=random.choice([-.44,-.29,.04,.175])+random.random()*.095
    z=random.choice([.17,.24,.26,.345])+random.random()*.015
    trim(u,-.079,z,.009,.004,.013,mat('window',(1,.54,.22),.5,0,random.uniform(.18,2)))
# Tea in a thrown, iron-speckled ivory cup.
cup=(.361,-.064,.0003)
china=texture(mat('stoneware',(.5,.4,.3),.26),(530,530,480),(.23,.158,.093),(.78,.67,.52),.0001)
rim=mat('iron oxide',(.093,.038,.017),.24)
tea=mat('tea',(.04,.009,.001),.088,.15)
lathe(cup,[(0,.003),(.026,.003),(.027,0),(.032,0),(.032,.005),(.034,.008),(.040,.012),(.048,.035),(.052,.072),(.053,.085),(.052,.087),(.05,.087),(.049,.085),(.047,.055),(.038,.016),(0,.012)],china)
for z,r in [(.086,.052),(.079,.0525),(.012,.039)]:
    ring(cup[:2]+(z,),r,.00072,rim)
lathe(cup,[(0,.055),(.048,.055),(.048,.069),(.0478,.068),(0,.068)],tea)
line([(.409,-.064,.067),(.431,-.069,.072),(.44,-.071,.056),(.431,-.070,.033),(.403,-.066,.019)],.011,china)
for i in range(22):
    t=random.uniform(0,2*pi)
    bead((cup[0]+.046*cos(t),cup[1]+.046*sin(t),.0681),random.uniform(.0002,.0013),tea)
# A few cloth-bound books by the wall.
pages=texture(mat('page edges',(.42,.29,.14),.77),(11,9,1700),(.135,.081,.045),(.57,.45,.25))
def book(x,y,z,w,h,t,a,m):
    def part(u,v,k,l,d,b,ma,f=.001):
        return box((x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z+k),(l,d,b),ma,f,a)
    part(0,0,t/2,w-.008,h-.009,t-.005,pages)
    for k in [.002,t-.002]:part(0,0,k,w,h,.004,m)
    part(0,-h/2,t/2,w,.014,t,m,.005)
    for u in [-.43,-.41,-.23,.25,.43]:part(u*w,-h/2-.007,t/2,.001,.00026,t-.004,gold,.0001)
    for i in range(22):part(random.gauss(0,.029),-h/2-.007,t/2,.00085,.0003,random.uniform(.002,.006),brass,.0001)
red=texture(mat('oxblood',(.095,.01,.005)),(90,90,90),(.046,.008,.005),(.139,.029,.013))
blue=mat('clothbound',(.016,.041,.038),.79)
book(-.029,.305,0,.26,.175,.041,-.05,red)
book(-.017,.308,.041,.235,.154,.026,.088,linen)
book(-.022,.301,.067,.241,.157,.038,-.12,blue)
book(.53,.263,0,.203,.145,.037,-.17,blue)
book(.55,.265,.037,.245,.176,.029,.04,walnut)
# Fountain pen on the blotter, uncapped.
def pen(y,x,L,a):
    prof=[(0,0),(.001,.008),(.005,.019),(.005,.024),(.006,.025),(.005,.046),(.0067,.049),(.007,.076),(.006,.128),(.004,.139),(0,.14)]
    for p,m in [(prof,black), ([(.00012,0),(.004,.014),(.004,.021),(.0001,.021)],gold)]:
        o=lathe((x,y,.0074),p,m)
        o.rotation_euler=(0,pi/2,a)
    for k in [.025,.046,.049,.051,.127,.13,.135]:
        r=.007 if .045<k<.055 else .006
        o=ring((x+k*cos(a),y+k*sin(a),.0074),r,.0008,gold)
        o.rotation_euler=(0,pi/2,a)
pen(-.137,.105,.14,.94)
# Articulated brass reading lamp. Turned foot, knuckles, screwed joints, cord and pull.
base=(.341,.166,0)
lathe(base,[(0,0),(.085,0),(.089,.005),(.089,.011),(.084,.016),(.078,.017),(.076,.024),(.062,.031),(.048,.035),(.029,.039),(.025,.046),(.023,.049),(.018,.05),(.013,.065),(.011,.072),(.01,.315),(.015,.319),(.013,.343),(0,.344)],brass)
for z,r in [(.012,.087),(.02,.077),(.046,.025),(.065,.014),(.079,.011),(.28,.011),(.314,.012)]:
    ring(base[:2]+(z,),r,.0014,gold)
line([(.35,.199,.012),(.462,.241,.005),(.508,.151,.003),(.715,.078,.003)],.005,black)
line([(.341,.166,.32),(.328,.154,.389),(.256,.124,.413),(.173,.064,.396),(.158,.045,.353)],.017,brass)
for p in [(.341,.166,.32),(.158,.045,.353)]:bead(p,.019,brass)
shade=(.158,.045,0)
lit=mode!='night'
# Enamel shade has an opaque outer shell and a warm reflecting inner surface.
ivory=mat('lit lining',(1,.66,.29),.38,0,4 if lit else 0)
lathe(shade,[(.134,.246),(.132,.253),(.115,.274),(.072,.304),(.057,.324),(.052,.343),(.047,.351),(.024,.354),(.022,.363),(0,.365)],brass)
lathe(shade,[(.016,.35),(.049,.339),(.061,.31),(.13,.245)],ivory)
for r,z,t in [(.133,.246,.0032),(.13,.254,.0012),(.051,.344,.002),(.022,.361,.002)]:
    ring(shade[:2]+(z,),r,t,gold)
ring(shade[:2]+(.242,),.133,.003,mat('rim light',(1,.5,.14),.38,0,9 if lit else 0))
ring(shade[:2]+(.238,),.133,.0016,brass)
line([(.254,.046,.274),(.254,.046,.157)],.001,gold)
for i in range(22):bead((.254,.046,.16+.005*i),.0016,brass)
bead((.254,.046,.155),.0055,gold)
if lit:
    key=light('SPOT',(.142,.033,.242),(1,.524,.229),7.8,.032,(-.024,-.014,0))
    key.spot_size=radians(86);key.spot_blend=.23
    light('POINT',(.16,.035,.228),(1,.54,.25),.54,.065)
    light('AREA',(.39,-.35,.48),(1,.58,.31),1.4,.34,(.3,.14,.18))
    light('AREA',(-.18,-.19,.49),(1,.66,.37),.74,.3,(.15,.02,.3))
light('AREA',win(-.15,.05,.37),(.38,.59,1),1.7,.55,(.18,.07,.012))
light('AREA',(-.2,-.36,.72),(.46,.63,1),.29,.5,(.05,0,.1))
bpy.ops.object.camera_add()
cam=bpy.context.object
target=Vector((0,0,.169))
cam.location=target+Vector((0,-cos(radians(32)),sin(radians(32))))*1.43
cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=40
cam.data.dof.use_dof=True
cam.data.dof.focus_distance=1.49
cam.data.dof.aperture_fstop=1.25
cam.data.dof.aperture_blades=9
sc.camera=cam
bpy.ops.render.render(write_still=True)
