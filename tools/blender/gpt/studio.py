"""Blender 4.5 -b --factory-startup -P studio.py -- draft | bake | inspect
Camera projection bake, metres. Film back spans 9.6 x 6 metres at y=0.
"""
import bpy as b, random, math, sys, json
from pathlib import Path
from math import sin,cos,pi
from mathutils import Vector as V
r=random.Random(1979)
U=r.uniform
root=Path(__file__).resolve().parents[3]
shots=root/'shots/tree-gpt'
assets=root/'public/assets/gpt'
mode=sys.argv[-1]
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.max_bounces=5
s.cycles.diffuse_bounces=3
s.cycles.use_denoising=True
s.cycles.samples=6 if mode!='bake' else 16
s.cycles.sample_clamp_indirect=4
s.render.resolution_x=2048 if mode=='bake' else 1024
s.render.resolution_y=s.render.resolution_x*5//8
s.render.resolution_percentage=100
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=98
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('blue hour')
s.world.color=(.025,.031,.052)
def mat(name,c,rough=.5,metal=0,tex=0,grain=1,light=0):
 m=b.data.materials.new(name)
 m.use_nodes=True
 n=m.node_tree.nodes
 link=m.node_tree.links.new
 p=n.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*c,1)
 p.inputs['Roughness'].default_value=rough
 p.inputs['Metallic'].default_value=metal
 if light:
  p.inputs['Emission Color'].default_value=(*c,1)
  p.inputs['Emission Strength'].default_value=light
 if tex:
  noise=n.new('ShaderNodeTexNoise')
  noise.inputs['Scale'].default_value=tex
  noise.inputs['Detail'].default_value=4
  noise.inputs['Distortion'].default_value=.32
  v=n.new('ShaderNodeVectorMath')
  v.operation='MULTIPLY'
  v.inputs[1].default_value=(1,grain,grain)
  link(n.new('ShaderNodeTexCoord').outputs['Object'],v.inputs[0])
  link(v.outputs[0],noise.inputs[0])
  ramp=n.new('ShaderNodeValToRGB')
  for e,f,pos in zip(ramp.color_ramp.elements,[.43,1.32],[.25,.75]):
   e.position=pos
   e.color=(*(q*f for q in c),1)
  link(noise.outputs[0],ramp.inputs[0])
  link(ramp.outputs[0],p.inputs[0])
  bump=n.new('ShaderNodeBump')
  bump.inputs['Strength'].default_value=.19
  bump.inputs['Distance'].default_value=.0015
  link(noise.outputs[0],bump.inputs['Height'])
  link(bump.outputs[0],p.inputs['Normal'])
  link(noise.outputs[0],p.inputs['Roughness'])
 return m
wall=mat('chalk',(.41,.364,.323),tex=78)
oak=mat('oak',(.31,.168,.084),tex=1.6,grain=18)
wood=mat('rosewood',(.22,.075,.031),tex=3,grain=14)
fabric=mat('woven tobacco',(.157,.068,.029),tex=235)
fabric.node_tree.nodes['Principled BSDF'].inputs['Sheen Weight'].default_value=.18
black=mat('powder',(.013,.012,.014),.35,.54)
steel=mat('brushed alloy',(.4,.39,.38),.27,.92)
hide=mat('leather',(.018,.013,.011),tex=280)
red=mat('oxide enamel',(.43,.009,.007),.205,.3)
ivory=mat('bone',(.58,.47,.34),.26)
gold=mat('brass',(.61,.34,.11),.26,.78)
green=mat('monstera',(.031,.092,.018),.33,tex=36)
glow=mat('filament',(1,.57,.237),light=7)
screen=mat('screen',(.028,.022,.021))
glass=mat('window',(.058,.104,.217),light=.55)
def finish(o,m,bev=0,smooth=False):
 o.data.materials.append(m)
 if bev:
  a=o.modifiers.new('eased','BEVEL')
  a.width=bev
  a.segments=5
  a.harden_normals=True
  o.modifiers.new('normals','WEIGHTED_NORMAL')
 if smooth:
  for p in o.data.polygons:p.use_smooth=True
 return o
def box(c,d,m,a=0):
 b.ops.mesh.primitive_cube_add(size=1,location=c)
 o=b.context.object
 for v in o.data.vertices:v.co=V(q*k for q,k in zip(v.co,d))
 return finish(o,m,a)
def ball(c,d,m):
 b.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=18,location=c)
 o=b.context.object
 o.scale=d
 return finish(o,m,0,True)
def rod(a,z,w,m,w2=None):
 v=V(z)-V(a)
 b.ops.mesh.primitive_cone_add(vertices=32,radius1=w,radius2=w if w2 is None else w2,depth=v.length,location=(V(z)+V(a))*.5)
 o=b.context.object
 o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
 return finish(o,m,min(.003,w*.16))
def mesh(v,f,m):
 d=b.data.meshes.new(m.name)
 d.from_pydata(v,[],f)
 o=b.data.objects.new(m.name,d)
 s.collection.objects.link(o)
 return finish(o,m,0,True)
def bulb(c,target,watts,size,color):
 l=b.data.lights.new('softbox','AREA')
 l.energy=watts
 l.color=color
 l.shape='DISK'
 l.size=size
 o=b.data.objects.new('softbox',l)
 s.collection.objects.link(o)
 o.location=c
 o.rotation_euler=(V(target)-V(c)).to_track_quat('-Z','Y').to_euler()
 return o
# Set and cyclorama
for i in range(30):box((0,-.111-i*.222,-.025),(8,.221,.05),oak,.0015)
box((0,.08,1.85),(8,.15,3.7),wall)
for x in (-3.75,3.75):
 box((x,-3,1.85),(.12,6.2,3.7),wall)
 box((x*.98,-3,.057),(.04,6,.114),ivory,.004)
box((0,-3,3.68),(8,6,.1),wall)
box((0,-.012,.057),(7.38,.03,.114),ivory,.004)
box((0,-2.56,.009),(3.6,2.49,.018),fabric,.007)
for i in range(3):
 for k in [-1,1]:box((k*(1.75-.023*i),-2.56,.0185),(.006,2.46,.001),wood)
panel=box((-.20,-.025,1.78),(4.16,.03,2.34),screen)
# Snow window, recessed and split by thin mullions
first=list(s.objects)
pane=box((2.804,-.046,1.653),(1.626,.012,2.774),glass)
for x in [1.971,2.783,3.636]:box((x,-.084,1.65),(.046,.104,2.85),black,.004)
for z in [.243,2.342,3.059]:box((2.804,-.08,z),(1.71,.098,.038),black,.003)
box((2.804,-.119,.206),(1.755,.226,.048),wood,.006)
# radiused console, slatted doors, stacked books
for x in [-3.402,-2.31]:
 for y in [-.205,-.59]:rod((x,y,0),(x,y,.178),.014,black)
box((-2.856,-.397,.371),(1.46,.5,.4),wood,.018)
for i in range(43):
 box((-3.532+.0322*i,-.655,.369),(.024,.018,.347),wood,.004)
for i,m in enumerate([red,ivory,black]):
 o=box((-2.98,-.462,.591+i*.04),(.334+i*.014,.24,.04),m,.004)
 o.rotation_euler.z=.04*(i-1)
ball((-3.302,-.35,.743),(.112,.112,.172),ivory)
rod((-3.302,-.35,.87),(-3.302,-.35,.981),.046,ivory)
lampBefore=set(s.objects)
# lacquer mushroom
x,y=-2.504,-.48
rod((x,y,.571),(x,y,.603),.145,red,.13)
rod((x,y,.602),(x,y,1.446),.013,red)
rod((x,y,1.398),(x,y,1.474),.018,red,.088)
ball((x,y,1.481),(.222,.222,.038),glow)
v=[];f=[]
for i in range(17):
 a=i*pi/32
 for j in range(64):
  t=j*pi/32
  v.append((x+.25*cos(t)*cos(a),y+.25*sin(t)*cos(a),1.467+.183*sin(a)))
  k=i*64+j;h=i*64+(j+1)%64
  if i:f.append((k-64,h-64,h,k))
mesh(v,f,red)
bulb((x,y,1.423),(x,-.16,.7),21,.303,(1,.448,.193))
bulb((x,-.347,1.455),(x,0,1.35),6,.183,(1,.51,.26))
for o in set(s.objects)-lampBefore:
 if o.location.z>1.19 or o.type=='MESH' and o.data.name.startswith('oxide'):o.location.z+=.267
rod((x,y,1.43),(x,y,1.707),.013,red)
# Broad fenestrated leaves
def plant(x,y,h):
 rod((x,y,0),(x,y,.36),.178,ivory,.24)
 rod((x,y,.36),(x,y,.362),.222,hide)
 for i in range(17):
  a=i*2.399
  side=V((-sin(a),cos(a),0));out=V((cos(a),sin(a),0));up=V((0,0,1))
  p=V((x,y,.36))+out*U(.09,.38)+up*U(.41,h)
  rod((x,y,.36),p,.006,green,.003)
  v=[];f=[]
  for j in range(33):
   u=j/32
   mid=p+out*(u*.279)+up*(.117*sin(pi*u)-u*.22)
   for k in range(9):
    q=k/4-1
    w=.142*sin(u*pi)**.53*(1.39-u*.7)
    if j in [10,16,21,26]:w*=.38
    v.append(mid+side*q*w-up*(q*q*.048+.015*cos(j*.9)*abs(q)))
    n=j*9+k
    if j*k:f.append((n-10,n-9,n,n-1))
  mesh(v,f,green)
plant(-2.21,-2.19,1.08)
# Lounge in bent plywood. Seat faces positive Y.
b.ops.object.empty_add(location=(.541,-2.934,.018))
chair=b.context.object
chair.rotation_euler.z=.325
prev=set(s.objects)
for i in range(5):
 a=i*2*pi/5
 p=(.383*cos(a),.383*sin(a),.031)
 rod((0,0,.135),p,.034,black,.013)
 rod((p[0],p[1],0),p,.018,black)
rod((0,0,.11),(0,0,.29),.041,steel)
box((0,0,.293),(.783,.635,.069),wood,.033)
box((0,.036,.39),(.769,.588,.143),hide,.068)
for z,dep,w,h in [(.535,-.312,.816,.343),(.835,-.45,.777,.228)]:
 o=box((0,dep,z),(w,.055,h),wood,.026)
 o.rotation_euler.x=.43
 o=box((0,dep+.071,z+.035),(w-.01,.139,h+.006),hide,.065)
 o.rotation_euler.x=.43
for k in [-1,1]:
 rod((.218*k,-.344,.446),(.218*k,-.493,.788),.021,steel)
 for yy,zz in [(-.388,.528),(-.497,.764)]:
  rod((.218*k,yy,zz),(.218*k,yy-.024,zz),.028,black)
 rod((k*.41,-.131,.318),(k*.41,-.191,.55),.02,steel)
 box((k*.42,-.046,.563),(.151,.434,.095),hide,.045)
for o in set(s.objects)-prev:o.parent=chair
seat_parts=set(s.objects)-prev
# Turned side table and letter
rod((-.66,-2.61,.018),(-.66,-2.61,.482),.162,wood,.058)
rod((-.66,-2.61,.482),(-.66,-2.61,.517),.302,wood)
box((-.688,-2.694,.521),(.243,.145,.008),ivory,.002).rotation_euler.z=-.25
rod((-.591,-2.52,.517),(-.591,-2.52,.628),.047,red,.051)
# Fir, individual shoots and flattened needles, record actual tip positions
cx,cy=2.164,-1.141
rod((cx,cy,0),(cx,cy,.321),.181,fabric,.23)
rod((cx,cy,.321),(cx,cy,2.231),.039,wood,.007)
needles=mat('spruce',(.025,.072,.034),tex=15)
twigs=mat('spring',(.058,.123,.04),.52)
tips=[]
for level in range(15):
 v=[];f=[]
 def shoot(p,q,w):
  d=q-p;side=d.cross(V((0,0,1))).normalized()
  for i in range(5):
   t=i*pi*.4
   offset=side*cos(t)+d.normalized().cross(side)*sin(t)
   k=len(v)
   v.extend([p+offset*w,q+offset*w*.41])
   bidx=k+2 if i<4 else k-8
   f.append((k,k+1,bidx+1,bidx))
 def spray(p,q):
  shoot(p,q,.004)
  d=q-p
  for i in range(31):
   a=i*2.4
   pos=p+d*(i/31)
   tip=pos+d*.159+V((sin(a),cos(a),U(-.177,.97)))*U(.021,.046)
   mid=(pos+tip)*.5
   n=(tip-pos).cross(d).normalized()*.004
   k=len(v)
   v.extend([pos,mid+n,tip,mid-n])
   f.append((k,k+1,k+2,k+3))
 for j in range(10):
  a=(j+.5*level)*pi*.2+U(-.12,.12)
  out=V((cos(a),sin(a),0));side=V((-sin(a),cos(a),0))
  up=V((0,0,1))
  p=V((cx,cy,.583+level*.112+U(-.048,.048)))
  length=(1-level/16)*U(.335,.61)
  q=p+length*(out-up*U(.03,.35))+up*.073
  shoot(p,q,.009)
  if sin(a)<.29:tips.append(list(q))
  for h in range(3+int(length*22)):
   u=.12+.88*h/(2+int(length*22))
   st=p.lerp(q,u)
   end=st+out*.079+side*((-1)**h*(1.28-u)*length*.42)+up*U(.021,.114)
   spray(st,end)
   for sign in [-1,1]:
    base=st.lerp(end,.46)
    spray(base,end+side*sign*.067+up*U(-.026,.061))
 mesh(v,f,needles if level%4 else twigs)
(assets/'tips.json').write_text(json.dumps([[round(x,4) for x in p] for p in tips]))
cold=bulb((2.893,-.19,1.882),(.15,-2,.285),51,.92,(.31,.51,1))
bulb((-2.81,-4.32,2.65),(.612,-2.42,.93),43,1.52,(1,.581,.383))
bulb((3.21,-4,2.77),(2.21,-.49,1.11),23,1.7,(1,.579,.381))
modern=set(s.objects)-set(first)
lights=[bulb((x,-.111,1.77),(x,-3.6,1.15),86,2.19,c) for x,c in [(-1.22,(.31,.745,1)),(.825,(1,.437,.256))]]
b.ops.object.camera_add(location=(0,-6,1.42),rotation=(pi/2,0,0))
cam=b.context.object
cam.data.lens=22.5
s.camera=cam
def render(name):
 s.render.filepath=str(shots/(name+'.jpg'))
 b.ops.render.render(write_still=True)
if mode=='inspect':
 for i,(p,t) in enumerate([((-2.42,-4.41,1.41),(.18,-2.91,.45)),((3.52,-3.07,1.59),(2.1,-1,.88)),((-.94,-2.01,1.51),(-2.96,-.4,.72))]):
  cam.location=p
  cam.rotation_euler=(V(t)-cam.location).to_track_quat('-Z','Y').to_euler()
  render('detail'+str(i))
else:
 if mode!='archive':render('lit')
 if mode in ['bake','archive']:
  for l in lights:l.hide_render=True
  if mode=='bake':render('dim')
  # Same position, timber panelling and a seated spectator in 1979
  for o in modern-seat_parts:o.hide_render=True
  for o in set(s.objects)-lampBefore:
   if o.type=='LIGHT' and o not in modern:o.hide_render=True
  extras=set(s.objects)
  for k in (-1,1):
   box((k*3.181,-.051,1.73),(1.621,.071,3.46),oak,.003)
  bulb((1.23,-2.38,3.439),(.511,-3.27,.35),124,2,(1,.69,.412))
  bulb((0,-.16,1.64),(.34,-2.61,1.23),33,1.8,(.42,.76,.65))
  coat=mat('corduroy',(.17,.036,.016),tex=100)
  hair=mat('silver',(.23,.179,.13),tex=97)
  for o in [ball((0,-.09,.785),(.288,.151,.337),coat),
            ball((0,-.171,1.124),(.111,.118,.143),hair),
            ball((0,-.16,1.016),(.087,.094,.092),wood),
            ball((-.244,.053,.68),(.093,.282,.094),coat),
            ball((.244,.053,.68),(.093,.282,.094),coat)]:o.parent=chair
  s.cycles.samples=4
  render('archive')
  for o in set(s.objects)-extras:
   if o.parent!=chair:o.hide_render=True
  for o in modern:o.hide_render=False
  # Flat IDs behind chair and foliage. R = projection, G = window
  s.view_settings.view_transform='Standard'
  s.cycles.samples=3
  s.cycles.use_denoising=False
  s.cycles.max_bounces=0
  for m in b.data.materials:
   if not m.use_nodes:continue
   ns=m.node_tree.nodes
   e=ns.new('ShaderNodeEmission')
   e.inputs[0].default_value=(float(m==screen),float(m==glass),float(m in [hair,coat,wood,hide]),1)
   m.node_tree.links.new(e.outputs[0],ns.get('Material Output').inputs[0])
  s.render.image_settings.file_format='PNG'
  s.render.filepath=str(shots/'holdout.png')
  b.ops.render.render(write_still=True)
  if mode=='bake':
   for o in set(s.objects)-extras:
    if o.parent==chair:o.hide_render=True
   s.render.filepath=str(shots/'studio-mask.png')
   b.ops.render.render(write_still=True)

