"""Parametric surfaces in millimetres, Y up. Pack shared bind space directly into GLB."""
from math import *
import json, struct
import numpy as np
from mathutils import Vector, Euler
from functools import lru_cache

bones={}
meshes={}
def joint(name,parent,*xyz):
    bones[name]=(parent,Vector(xyz))
    return name

def sat(x): return max(0,min(1,x))
def smooth(x):
    x=sat(x)
    return x*x*(3-2*x)
def mix(a,b,t): return a+(b-a)*t
def blend(a,b,t): return {a:1-smooth(t),b:smooth(t)}
def bell(x): return exp(-x*x)
@lru_cache(None)
def col(h):
    return np.array([((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4)])

def grid(key,n,m,fn,weight,color,uv=(1,1),reverse=False,wrap=False):
    # Keep seam normals continuous even though the UVs split there.
    pos,nor,tex,rgb,jnt,wgt,idx=meshes.setdefault(key,([],[],[],[],[],[],[]))
    start=len(pos)
    points=[]; faces=[]
    for j in range(m+1):
        v=j/m
        for i in range(n+1):
            u=i/n
            p=fn(u,v)
            points.append(p)
            w=weight if isinstance(weight,str) else weight(*p)
            if isinstance(w,str): w={w:1}
            jnt.append(([list(bones).index(k) for k in w]+[0]*4)[:4])
            wgt.append((list(w.values())+[0]*4)[:4])
            rgb.append(col(color) if isinstance(color,str) else color(*p))
            tex.append(uv(u,v) if callable(uv) else (u*uv[0],(1-v)*uv[1]))
            if i<n and j<m:
                a=j*(n+1)+i
                faces.extend([(a,a+1,a+n+1),(a+1,a+n+2,a+n+1)])
    p=np.array(points)
    f=np.array(faces)
    if reverse: f=f[:,::-1]
    normal=np.zeros_like(p,dtype=float)
    tri=p[f]
    cross=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0])
    for k in range(3): np.add.at(normal,f[:,k],cross)
    if wrap:
        ends=normal[::n+1]+normal[n::n+1]
        normal[::n+1]=normal[n::n+1]=ends
    normal/=np.maximum(1e-12,np.linalg.norm(normal,axis=1)[:,None])
    pos.extend(p*.001); nor.extend(normal); idx.extend(f.flatten()+start)

def spline(rows,t):
    f=sat(t)*(len(rows)-1)
    i=min(int(f),len(rows)-2)
    a,b,c,d=[rows[max(0,min(len(rows)-1,i+k))] for k in (-1,0,1,2)]
    f-=i
    return tuple(y+.5*f*((z-x)+f*((2*x-5*y+4*z-w)+f*(3*(y-z)+w-x))) for x,y,z,w in zip(a,b,c,d))

def lathe(key,rows,b,c,n=24,sub=1,uv=(1,1),shape=None):
    def point(u,v):
        y,x,z,r,d=spline(rows,v)
        a=(u-.5)*tau
        p=(x+r*sin(a),y,z+d*cos(a))
        return shape(*p,a,v) if shape else p
    grid(key,n,(len(rows)-1)*sub,point,b,c,uv,wrap=True)

def oval(key,xyz,r,b,c,n=12,m=8):
    x,y,z=xyz; w,h,d=r
    def fn(u,v):
        a=u*tau; t=(v-.5)*3.14
        return x+w*sin(a)*cos(t),y+h*sin(t),z+d*cos(a)*cos(t)
    grid(key,n,m,fn,b,c,wrap=True)

def line(key,rows,b,c,n=6,m=8):
    # Swept cross sections along a Catmull-Rom path
    axis=Vector(rows[-1][:3])-Vector(rows[0][:3])
    ref=Vector((0,0,1)) if abs(axis.normalized().z)<.85 else Vector((1,0,0))
    @lru_cache(None)
    def frame(t):
        a=Vector(spline(rows,t+.001)[:3])-Vector(spline(rows,t-.001)[:3])
        side=a.cross(ref).normalized()
        return spline(rows,t),side,side.cross(a).normalized()
    def point(u,t):
        p,l,r=frame(t)
        return Vector(p[:3])+p[3]*(l*sin(u*tau)+r*cos(u*tau))
    grid(key,n,m,point,b,c,wrap=True)

def export(path,clips):
    data=bytearray()
    views=[]; acc=[]; mats=[]; models=[]; animations=[]
    nodes=[dict(name='Doubao',children=[])]
    doc=dict(asset=dict(version="2.0",generator="Doubao / Blender parametric rig"),scene=0,scenes=[dict(nodes=[0])],
             nodes=nodes,meshes=models,materials=mats,bufferViews=views,accessors=acc,animations=animations)
    def pack(values,typ,kind=5126):
        a=np.asarray(values,dtype={5126:'<f4',5123:'<u2',5121:'u1'}[kind])
        views.append(dict(buffer=0,byteOffset=len(data),byteLength=a.nbytes))
        data.extend(a.tobytes()); data.extend(bytes(-len(data)%4))
        ac=dict(bufferView=len(views)-1,componentType=kind,count=len(a),type=typ)
        if typ in ('VEC3','SCALAR'):
            ac.update(min=a.reshape(len(a),-1).min(0).tolist(),max=a.reshape(len(a),-1).max(0).tolist())
        acc.append(ac)
        return len(acc)-1
    def node(k): return list(bones).index(k)+1 if k else 0
    bind=[]
    for name,(parent,xyz) in bones.items():
        pos=(xyz-bones[parent][1] if parent else xyz)*.001
        nodes[node(parent)]['children'].append(len(nodes))
        nodes.append(dict(name=name,translation=list(pos),children=[]))
        mat=np.eye(4); mat[3,:3]=-np.array(xyz)*.001
        bind.append(mat.flatten())
    doc['skins']=[dict(joints=list(range(1,len(bones)+1)),inverseBindMatrices=pack(bind,'MAT4'),skeleton=1)]
    for ob in nodes:
        if not ob['children']: del ob['children']
    total=hair=0
    for key,(p,no,uv,c,j,w,idx) in meshes.items():
        count=len(idx)//3
        if key.startswith('Hair'): hair+=count
        else: total+=count
        print(key,count)
        mats.append(dict(name=key,doubleSided=key.startswith('Hair'),pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.74)))
        attrs=dict(POSITION=pack(p,'VEC3'),NORMAL=pack(no,'VEC3'),TEXCOORD_0=pack(uv,'VEC2'),
                   COLOR_0=pack(c,'VEC3'),JOINTS_0=pack(j,'VEC4',5121),WEIGHTS_0=pack(w,'VEC4'))
        models.append(dict(primitives=[dict(attributes=attrs,indices=pack(idx,'SCALAR',5123),material=len(mats)-1)]))
        nodes[0]['children'].append(len(nodes))
        nodes.append(dict(name=key,mesh=len(models)-1,skin=0))
    print('body',total,'hair',hair)
    for name,(duration,frames) in clips.items():
        samplers=[]; channels=[]
        times=pack([t*duration for t,_ in frames],'SCALAR')
        for k in sorted(set().union(*(pose for _,pose in frames))):
            trans=k.endswith('@')
            target=k.rstrip('@')
            values=[]
            for _,pose in frames:
                v=pose.get(k,(0,0,0))
                if trans:
                    values.append(np.array(nodes[node(target)]['translation'])+np.array(v)*.001)
                else:
                    q=Euler(tuple(map(radians,v)),'XYZ').to_quaternion()
                    values.append([q.x,q.y,q.z,q.w])
            channels.append(dict(sampler=len(samplers),target=dict(node=node(target),path='translation' if trans else 'rotation')))
            samplers.append(dict(input=times,output=pack(values,'VEC3' if trans else 'VEC4')))
        animations.append(dict(name=name,samplers=samplers,channels=channels))
    doc['buffers']=[dict(byteLength=len(data))]
    raw=json.dumps(doc,separators=(',',':')).encode()
    raw+=b' '*(-len(raw)%4)
    path.write_bytes(struct.pack('<4sIII4s',b'glTF',2,len(raw)+len(data)+28,len(raw),b'JSON')+raw+struct.pack('<I4s',len(data),b'BIN\0')+data)
