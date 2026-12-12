"""Blender 4.5 • -b --factory-startup -P tools/blender/doubao/build.py
Append -- preview for a quick bake.
Dimensions below are metres, Y up, as in the game.
"""
import bpy, math, random, os, sys, numpy as np
from math import sin,cos,pi
from pathlib import Path
out=Path(__file__).resolve().parents[3]/'public/assets/doubao'
out.mkdir(parents=True,exist_ok=True)
rng=random.Random(1226)
r=rng.uniform
def clear():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
def rgb(col):
    return tuple((int(col[i:i+2],16)/255.)**2.2 for i in (0,2,4))
def xyz(x,y,z):return (x,-z,y)
def mesh(name,v,f,c):
    data=bpy.data.meshes.new(name)
    data.from_pydata(v,[],f)
    data.update()
    attr=data.color_attributes.new(name='Color',type='FLOAT_COLOR',domain='POINT')
    attr.data.foreach_set('color', np.array(c,'f').ravel())
    ob=bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(ob)
    return ob
def export(name,selection=False):
    bpy.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),export_format='GLB',
        use_selection=selection,export_materials='NONE',export_vertex_color='ACTIVE',
        export_active_vertex_color_when_no_material=True,export_apply=True,
        export_texcoords=True,export_normals=True,export_tangents=False)

clear()
# Each surface gets a separate, padded lightmap island. The runtime adds
# high frequency material detail in world space, independent of atlas scale.
faces=[]
def box(col,x,y,z,w,h,d,kind=0):
    p=[(x+w*i/2,y+h*j/2,z+d*k/2) for k in (-1,1) for j in (-1,1) for i in (-1,1)]
    for inds,a,b in [((0,2,3,1),h,w),((4,5,7,6),w,h),((0,4,6,2),d,h),
                     ((5,1,3,7),d,h),((6,7,3,2),w,d),((0,1,5,4),w,d)]:
        q=[p[i] for i in inds]
        if min(v[1] for v in q)>=3.25 or max(v[1] for v in q)<-.003:continue
        if min(v[0] for v in q)>4.51 or max(v[0] for v in q)<-4.51:continue
        if min(v[2] for v in q)>3.51 or max(v[2] for v in q)<-3.51:continue
        if b>a:q=q[1:]+q[:1];a,b=b,a
        faces.append((a,b,q,col,kind))
oak='90715a';trim='72513d';cream='ebd7ad';dark='47322a';wall='8b897b';green='456057'
box(oak,-0,-.065,0,9,.13,7,1)
box('d9c4a3',0,3.26,0,9,.12,7)
for s in (-1,1):
    box(wall,s*4.55,1.6,0,.1,3.2,7)
    box(trim,s*4.477,.479,0,.046,.958,7,2)
    for i in range(12):box('694431',s*4.436,.49,-3.45+i*.62,.046,.9,.065,2)
    for y,h,t in [(.071,.142,.113),(.97,.08,.115),(3.104,.12,.12),(3.179,.042,.19)]:
        box(trim if y<1 else cream,s*(4.5-t/2),y,0,t,h,7,2)
        box(trim if y<1 else cream,0,y,s*(3.5-t/2),9,h,t,2)
    box(trim,0,.455,3.474,9,.91,.052,2)
    for i in range(14):box(dark,-4.42+.68*i,.48,3.421,.065,.93,.06,2)
box(wall,0,1.6,3.55,9,3.2,.1)
for l,b in [(-4.5,-.03),(3.05,4.5)]:
    box(wall,(l+b)/2,1.6,-3.55,b-l,3.2,.1)
box(trim,1.51,.287,-3.55,3.08,.574,.1,2)
box(wall,1.51,3.02,-3.55,3.08,.36,.1)
for x in [-.024,1.013,2.027,3.05]:
    box(cream,x,1.717,-3.45,.077 if .1<x<3 else .128,2.4,.16,2)
for y in [.575,1.52,2.26,2.84]:box(cream,1.51,y,-3.46,3.2,.062,.14,2)
box(cream,1.51,.558,-3.368,3.35,.085,.32,2)
# Firebox and herringbone-toned brick surround.
fx=-1.175
box('31212a',fx,1.57,-3.414,1.88,3.14,.17)
box('bfa784',fx,2.23,-3.227,1.86,1.84,.23)
for s in (-1,1):box('988472',fx+s*.759,.62,-3.166,.36,1.02,.36)
box('988472',fx,1.07,-3.166,1.19,.219,.36)
for i in range(11):
    for s in (-1,1):
        box(rng.choice(['875846','775044','785346','664337']),fx+s*.759,.162+i*.09,-3.151,.358,.082,.36,3)
for i in range(6):box('795040',fx-.493+i*.197,1.055,-3.151,.188,.198,.36,3)
box('715142',fx,.058,-3,2.108,.116,.94)
for y,w,h,d in [(1.182,1.95,.1,.53),(1.254,2.11,.09,.613),(1.32,2.23,.06,.68)]:
    box(trim,fx,y,-3.134,w,h,d,2)
# Bookshelves, side table and upholstered sofa
for x in [-4.345,-2.347]:box(trim,x,1.41,-3.18,.097,2.82,.61,2)
box('503429',-3.346,1.42,-3.452,2.05,2.84,.084,2)
for y in [.091,.467,.844,1.221,1.598,1.975,2.352,2.729,2.812]:
    box(oak,-3.346,y,-3.182,2.04,.055,.61,2)
for i in range(2):
    box('684331',-3.84+i*.99,.444,-2.852,.96,.712,.048,2)
    box(trim,-3.84+i*.99,.444,-2.823,.814,.58,.022,2)
def table(x,z,y,w,d):
    box(oak,x,y-.047,z,w,.094,d,4)
    box(trim,x,y-.141,z,w-.146,.095,d-.145,2)
    for s in (-1,1):
        for j in (-1,1):box(trim,x+s*(w/2-.107),(y-.094)/2,z+j*(d/2-.107),.085,y-.094,.085,2)
table(-3.71,-1.788,.67,.778,.716)
table(-1.735,.287,.482,1.12,1.81)
table(2.921,1.827,.78,1.577,1.16)
box('675044',-3.789,.222,.267,1.1,.255,2.829)
for z in [1.827,2.79]:
    x=1.722 if z<2 else 3.07
    box(trim,x,.442,z,.512,.075,.491,2)
    for s in (-1,1):
        for j in (-1,1):box(trim,x+s*.202,.214,z+j*.187,.046,.429,.046,2)
        if z<2:box(oak,x-.218,.736,z+.19*s,.045,.599,.045,2)
        else:box(oak,x+.19*s,.736,z+.215,.045,.599,.045,2)
    box(oak,x-(.218 if z<2 else 0),.898,z+(.215 if z>2 else 0),.048 if z<2 else .51,.226,.51 if z<2 else .048,2)
# Lacquered kitchen with vertical stiles, splashback, opening for drawer
box('364339',4.175,.425,-.918,.647,.85,3.286)
box('d2c5a9',4.126,.878,-.918,.755,.076,3.286)
box('a99e81',4.411,1.292,-.918,.11,.756,3.286)
for i in range(5):
    z=-2.233+i*.657
    box(green,3.815,.348,z,.07,.515,.642,2)
    box('526e5f',3.774,.348,z,.022,.431,.559,2)
    if i!=3:box(green,3.807,.726,z,.085,.193,.642,2)
    box(green,4.248,2.22,z,.483,1.143,.65,2)
    box('516958',3.998,2.22,z,.046,.999,.559,2)
box('cfc6a5',4.16,2.858,-.916,.62,.139,3.42,2)
box('c2bda2',4.122,1.073,-2.996,.736,2.146,.878)
box('555247',3.752,1.098,-2.996,.01,2.052,.78)
for i in range(4):box(cream,3.703,.303+.456*i,-2.996,.127,.04,.765)
# Low television console, interior door and trim.
box('604230',-1.515,.326,3.203,2.713,.6,.535,2)
for i in range(4):box(trim,-2.516+i*.664,.345,2.918,.641,.475,.034,2)
box(oak,-1.515,.652,3.218,2.8,.055,.62,2)
box('5a4032',-4.39,1.21,2.575,.14,2.42,1.208,2)
for z in [2.02,3.125]:box(cream,-4.311,1.24,z,.079,2.48,.086,2)
for y in [.582,1.756]:box('744f39',-4.303,y,2.57,.056,.928,.832,2)
box(cream,-4.31,2.445,2.575,.113,.089,1.216,2)

size=1024 if 'preview' in sys.argv else 2048
margin=4
faces.sort(key=lambda x:-x[1])
def pack(scale):
    rows=[];rect=[];height=0
    for a,b,*_ in faces:
        w=round(a*scale)+2*margin+1;h=round(b*scale)+2*margin+1
        row=next((q for q in rows if q[0]+w<=size and q[2]>=h),None)
        if row is None:
            if height+h>size or w>size:return
            row=[0,height,h];rows.append(row);height+=h
        rect.append((row[0]+margin,row[1]+margin,w-margin*2,h-margin*2))
        row[0]+=w
    return rect
scale=104
while not (rect:=pack(scale)):scale-=1
print('texels/m',scale,flush=True)
v=[];c=[];f=[];uv=[]
for (a,b,verts,col,kind),(x,y,w,h) in zip(faces,rect):
    i=len(v);v.extend([xyz(*p) for p in verts]);c.extend([(*rgb(col),1)]*4)
    f.append((i,i+1,i+2,i+3))
    uv.extend([(x,y),(x+w,y),(x+w,y+h),(x,y+h)])
ob=mesh('Home',v,f,c)
layer=ob.data.uv_layers.new(name='Light')
layer.data.foreach_set('uv',(np.array(uv,'f')/size).ravel())
# Material type stored separately to keep vertex colour alpha opaque.
layer=ob.data.uv_layers.new(name='Surface')
layer.data.foreach_set('uv',np.array([(p[4]/3.,0) for p in faces for _ in range(4)],'f').ravel())
ob.data.uv_layers.active_index=0
ob.data.uv_layers[0].active_render=True
ob.select_set(True)
bpy.context.view_layer.objects.active=ob
export('home',True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=8 if size<2048 else 64
scene.cycles.max_bounces=3
scene.cycles.diffuse_bounces=2
scene.cycles.use_denoising=True
scene.cycles.use_adaptive_sampling=False
scene.world.color=(.016,.032,.078)
target=bpy.data.images.new('Irradiance',size,size,float_buffer=True,alpha=False)
m=bpy.data.materials.new('Bake');m.use_nodes=True
nodes=m.node_tree.nodes
img=nodes.new('ShaderNodeTexImage')
img.image=target
nodes.active=img
mat=nodes.get('Principled BSDF')
color=nodes.new('ShaderNodeVertexColor')
color.layer_name='Color'
m.node_tree.links.new(color.outputs[0],mat.inputs['Base Color'])
mat.inputs['Roughness'].default_value=1
ob.data.materials.append(m)
def light(x,y,z,power,col,radius):
    data=bpy.data.lights.new('Bulb','POINT')
    data.color=col;data.energy=power;data.shadow_soft_size=radius
    lamp=bpy.data.objects.new('Bulb',data);lamp.location=xyz(x,y,z)
    bpy.context.collection.objects.link(lamp)
tungsten=(1,.465,.185)
light(-3.71,1.25,-1.788,105,tungsten,.207)
light(-1.175,.425,-2.92,82,(1,.23,.058),.246)
for x in [-1.917,-.48]:light(x,1.63,-2.91,12,(1,.334,.071),.084)
light(2.921,2.021,1.827,158,tungsten,.237)
light(-3,1.94,2.31,39,tungsten,.38)
light(0,2.69,.18,13,(1,.59,.31),1.2)
light(-1.51,1.21,2.72,22,(.39,.66,1),.65)
for i in range(3):
    light(.52+i*.962,1.9,-3.85,188,(.218,.49,1),.55)
    light(4.03,1.492,-2.205+1.2*i,18,tungsten,.22)
    light(1.31,.42+.685*i,-2,15,(1,.47,.121),.49)
# Contact occluders for movable set dressing, excluded from glTF.
for x,y,z,w,h,d in [(-3.795,.49,.242,1.16,.56,2.801),(-3.71,.79,-1.788,.245,.24,.245),(-1.52,1.316,2.99,2.15,1.207,.074),(1.324,.93,-2.04,1.199,1.86,1.199),
                    (-3.337,1.54,-3.211,1.877,1.379,.297),(4.061,1.05,-.604,.30,.187,.30)]:
    bpy.ops.mesh.primitive_cube_add(size=1,location=xyz(x,y,z))
    bpy.context.object.dimensions=(w,d,h)
bpy.ops.object.select_all(action='DESELECT')
ob.select_set(True)
bpy.context.view_layer.objects.active=ob
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=margin,margin_type='EXTEND',uv_layer='Light')
img=np.empty(size*size*4,'f')
target.pixels.foreach_get(img)
img=img.reshape(size,size,4)
print('irradiance',np.percentile(img[:,:,:3],[10,50,80,95,99,100]),flush=True)
# Separable cross-bilateral denoise within the padded atlas. Encode in
# sqrt space with headroom for the tungsten pools, then use raw JPEG.
img[:,:,:3]=np.sqrt(np.clip(img[:,:,:3]/4,0,1))
for step in [1,2,1]:
    for axis in [1,0]:
        buf=img.copy();den=1
        for s in [-step,step]:
            q=np.roll(img,s,axis=axis)
            weight=.89/(1+np.sum((img[:,:,:3]-q[:,:,:3])**2,axis=2,keepdims=True)*68)
            den=den+weight
            buf+=weight*q
        img=buf/den
img[:,:,3]=1
scene.view_settings.view_transform='Raw'
scene.render.image_settings.file_format='JPEG'
scene.render.image_settings.quality=97
scene.render.image_settings.color_mode='RGB'
target.pixels.foreach_set(img.ravel())
target.save_render(str(out/'hearth.jpg'),scene=scene)
if size>1024:
    target.scale(1024,1024)
    target.save_render(str(out/'hearth-small.jpg'),scene=scene)

