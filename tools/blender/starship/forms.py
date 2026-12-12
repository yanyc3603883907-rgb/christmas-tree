"""Small mesh authoring helpers. One vertex-coloured primitive per movable part."""
from math import sin, cos, radians, tau, atan2, pi
import bpy
from mathutils import Vector as V
from dims import RADIUS
X,Y,Z = V((1,0,0)),V((0,1,0)),V((0,0,1))
ZERO=V((0,0,0))
ALLOY=(.57,.58,.6)
SLATE=(.16,.18,.2)
SEAL=(.023,.026,.031)
BRASS=(.52,.32,.15)
EDGE=(.72,.7,.64)
MATS={}
def radial(a):
    return V((sin(radians(a)),-cos(radians(a)),0))

def polar(a,r=RADIUS,h=0):
    return radial(a)*r+Z*h

def link(name,parent,pos,mesh=None,**info):
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent=parent
    obj.location=pos
    for k,v in info.items():
        obj[k]=v
    return obj

class Form:
    def __init__(self):
        self.points=[]
        self.faces=[]
        self.colors=[]
        self.sm=[]
    def verts(self,ps,c):
        i=len(self.points)
        for p in ps:
            self.points.append(V(p))
            self.colors.append((*c,1))
        return list(range(i,len(self.points)))
    def face(self,f,s=False):
        self.faces.append(f)
        self.sm.append(s)
    def join(self,b,t,s=False,loop=True):
        for i in range(0 if loop else 1,len(b)):
            self.face([b[i-1],b[i],t[i],t[i-1]],s)
    def prism(self,base,top,c=ALLOY):
        b=self.verts(base,c)
        t=self.verts(top,c)
        self.join(b,t)
        self.face(b[::-1])
        self.face(t)
    def box(self,p,w,d,h,c=ALLOY,x=X,y=Y,z=Z):
        t=[p+x*(i*w/2)+y*(j*d/2) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
        self.prism([a-z*h/2 for a in t],[a+z*h/2 for a in t],c)
    def bar(self,p,q,w,d,c=ALLOY,up=Z):
        x=(q-p).normalized()
        y=up.cross(x).normalized()
        self.box((p+q)/2,(p-q).length,w,d,c,x,y,x.cross(y))
    def lathe(self,profile,c=ALLOY,n=24,p=ZERO,axis=Z,caps=False,arc=None):
        axis=axis.normalized()
        u=(X if abs(axis.dot(Z))>.95 else Z).cross(axis).normalized()
        v=axis.cross(u)
        lo,hi=arc or (0,tau)
        ray=[u*cos(lo+(hi-lo)*i/n)+v*sin(lo+(hi-lo)*i/n) for i in range(n+bool(arc))]
        prev=None
        for row in profile:
            r,h=row[:2]
            ids=self.verts([p+axis*h+j*r for j in ray], row[2] if len(row)>2 else c)
            if prev is not None:
                self.join(prev,ids,True,not arc)
            elif caps:
                self.face(ids[::-1])
            prev=ids
        if caps:
            self.face(prev)
    def rod(self,p,q,r,c=ALLOY,n=10,cap=True):
        self.lathe([(r,0),(r,(q-p).length)],c,n,p,q-p,cap)
    def ring(self,r,h,t,c=ALLOY,n=48,p=ZERO,axis=Z,k=6):
        self.lathe([(r+t*cos(tau*i/k),h+t*sin(tau*i/k)) for i in range(k+1)],c,n,p,axis)
    def path(self,pts,r,c=ALLOY,n=8):
        prev=None
        for i,p in enumerate(pts):
            a=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
            if prev is None:
                u=a.orthogonal().normalized()
            v=a.cross(u).normalized()
            u=v.cross(a)
            ids=self.verts([p+r*(u*cos(tau*j/n)+v*sin(tau*j/n)) for j in range(n)],c)
            if prev is not None:
                self.join(prev,ids,True)
            prev=ids
    def emit(self,root,name,pivot=ZERO,kind='hardware',**info):
        label=root.name+'/'+name
        mesh=bpy.data.meshes.new(label)
        mesh.from_pydata([p-pivot for p in self.points],[],self.faces)
        mesh.polygons.foreach_set('use_smooth',self.sm)
        colors=mesh.color_attributes.new(name='Color',type='BYTE_COLOR',domain='POINT')
        for i,col in enumerate(self.colors):
            colors.data[i].color=col
        if kind in ('barrel','nose','door'):
            uv=mesh.uv_layers.new(name='Cylinder')
            for f in mesh.polygons:
                pts=[self.points[i] for i in f.vertices]
                angles=[atan2(v.x,-v.y)/tau for v in pts]
                wrap=max(angles)-min(angles)>.5
                for i,a,v in zip(f.loop_indices,angles,pts):
                    uv.data[i].uv=(a+(1 if wrap and a<0 else 0),1-v.z)
        if kind not in MATS:
            m=MATS[kind]=bpy.data.materials.new(kind)
            m.use_nodes=True
            bs=m.node_tree.nodes.get('Principled BSDF')
            bs.inputs['Metallic'].default_value=.85
            bs.inputs['Roughness'].default_value=.34
            vc=m.node_tree.nodes.new('ShaderNodeVertexColor')
            vc.layer_name='Color'
            m.node_tree.links.new(vc.outputs[0],bs.inputs['Base Color'])
        mesh.materials.append(MATS[kind])
        mesh.update()
        return link(label,root,pivot,mesh,kind=kind,**info)
