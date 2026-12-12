"""All distances in mm. Raised seams share the panel's exact drape and weights."""
from mesh import *

def crease(d,w):
    t=d/w
    return .56*bell(t-1.16)-bell(t)+.3*bell(t+1.36)

def offset(x,y,z,a,r):
    return x+sin(a)*r,y,z+cos(a)*r

def waist(x,y,z,a,v):
    side=sin(a)
    h=y-7*cos(a)
    r=5*crease(y-663-16*sin(2*a+.6)-17*side,13)*(.14+side**2)
    r+=4*crease(y-703-32*cos(a-.64),18)*side**2
    r+=5*crease(y-892-35*cos(a+.2),16)*side**6
    r+=3*bell((y-777)/148)*sin(7*a+.006*y)
    return offset(x,h,z,a,r*smooth((y-616)/24))

def sleeveFold(x,y,z,a,v):
    s=copysign(1,x)
    r=4.8*crease(y-810-19*s*sin(a)-9*cos(a),12)*(.73+.36*cos(a))
    r+=3.7*crease(y-842+21*s*sin(a),12)*(.57+.44*cos(a))
    r+=4.8*crease(y-708+15*sin(a+.2),12)*(.54+.34*s*sin(a))
    r+=5.7*crease(y-919-18*cos(a),13)*(.5-.5*s*sin(a))
    r+=1.8*bell((y-768)/116)*sin(6*a+.009*y)
    return offset(x,y+4*s*sin(a),z,a,r*smooth((y-664)/22))

def trouser(x,y,z,a,v):
    s=copysign(1,x)
    r=3.9*crease(y-317-14*s*sin(a),13)*(.67-.37*cos(a))
    r+=3*crease(y-352+19*s*sin(a),16)*(.7+.24*sin(a))
    r+=4.5*crease(y-527-27*s*sin(a),14)*(.56+.42*cos(a))
    r+=2.8*crease(y-175-12*sin(a),13)
    r+=1.25*cos(5*a+.007*y)
    return offset(x,y,z,a,r)

def panel(key,rows,b,c,n,sub,repeat,scale,shape):
    def at(a,v):
        h,x,z,w,d=spline(rows,v)
        return shape(x+w*sin(a),h,z+d*cos(a),a,v)
    grid(key,n,(len(rows)-1)*sub,lambda u,v:at(tau*(u-.5),v),b,c,
         lambda u,v:(u*repeat,(rows[-1][0]-spline(rows,v)[0])/scale),wrap=True)
    # Bake the derivatives of the unsampled folds into the skinned vertex
    # normals. A face-average alone erases narrow compression valleys.
    pos,nor,_,rgb,*_=meshes[key]
    m=(len(rows)-1)*sub
    for j in range(1,m):
        v=j/m
        y,cx,cz,w,d=spline(rows,v)
        for i in range(n+1):
            a=tau*(i/n-.5)
            k=-(m+1-j)*(n+1)+i
            du=Vector(at(a+.01,v))-Vector(at(a-.01,v))
            dv=Vector(at(a,v+.008))-Vector(at(a,v-.008))
            normal=np.array(du.cross(dv).normalized())
            normal=normal*.78+nor[k]*.22
            nor[k]=normal/max(1.e-6,np.linalg.norm(normal))
            x,_,z=pos[k]*1000
            depth=(x-cx-w*sin(a))*sin(a)+(z-cz-d*cos(a))*cos(a)
            rgb[k]=rgb[k]*(1+max(-.39,min(.12,depth*.093)))
    return at

def stitch(curve,weight,count,color,width=.67,solid=False):
    # Tangential ribbon, batched with the other top stitching into one draw.
    def sample(u,v):
        t=(i+.8*v)/count if not solid else v
        p=Vector(curve(t))
        tangent=Vector(curve(t+.0004))-Vector(curve(t-.0004))
        outward=Vector((p.x-copysign(82,p.x),0,p.z-42)) if p.y<120 else Vector((p.x-copysign(146,p.x),max(0,p.y-968),p.z))
        return p+outward.normalized()*.75+tangent.cross(outward).normalized()*width*(u*2-1)
    for i in range(1 if solid else count):
        grid('Thread',1,count if solid else 1,sample,weight,color)

def seams(at,s,b):
    def ring(t):
        a=s*(t*3.6-.29)
        return at(a,.62+.043*cos(a*2))
    def shoulder(t):
        return at(s*(1.57+.25*t),.662+.29*t)
    for curve,count in [(ring,36),(shoulder,16)]:
        stitch(curve,b,count,'201f1f',1.46,True)
        stitch(curve,b,count,'413e3c',.55)

def bootDetail(s,boot,knee,shoe):
    def vamp(x,y,z,a,v):
        x,y,z=shoe(x,y,z,a,v)
        k=bell((z-105)/29)
        y+=k*(2.4*crease(z-101-8*sin(a),5)+1.7*crease(z-123+5*sin(a),6))*smooth((y-54)/22)
        return x,y,z
    rows=[(y,s*82,z,r,d) for y,z,r,d in [(22,42,69,116),(36,42,69,116),(61,37,66,110),
       (72,29,63,102),(79,20,60,93),(85,13,58,86),(90,6,55,77),(108,-1,51,57),(142,-3,49,51)]]
    def surface(t,v):
        y,x,z,w,d=spline(rows,v)
        a=t*tau
        return vamp(x+w*sin(a),y,z+d*cos(a),a,v)
    def joint(x,y,z):return blend(boot,knee,(y-79)/36)
    grid('Leather',28,16,surface,joint,lambda x,y,z:col('2c2a27')*(1-.48*bell((y-108)/13)-.31*bell((y-24)/7)),(1,1),wrap=True)
    stitch(lambda t:surface(t,.085),boot,70,'635c54',.64)
    stitch(lambda t:surface(t*.65-.325,.3+.12*cos(t*tau)),joint,50,'51483e',.55)
    # Slightly recessed tread under a raised welt, bounded at floor level.
    rim=[(y,82*s,42,r,d) for y,r,d in [(2,65,111),(4,72,119),(17,72,119),(19,71,118),(21,72,120),(25,72,119),(27,66,115)]]
    lathe('Sole',rim,boot,lambda x,y,z:col('383637')*(1-.5*bell((y-19)/1.2)),32,1,(4,1),shoe)
    for i in range(-6,7):
        z=42+16*i
        w=62*sqrt(1-((abs(z-42)+7)/112)**2)
        lathe('Sole',[(h,82*s,z,w*r,d) for h,r,d in [(0,0,0),(0,1,6),(4,1,7)]],boot,'292827',10,1,shape=shoe)
    lathe('Sole',[(2,82*s,42,0,0),(2,82*s,42,66,113)],boot,'252424',28,1,shape=shoe)
    for y,z in [(82,106),(91,84)]:
        line('Leather',[(s*(82+(z+20)*.29)+x,y-2-x*x*.008,z-x*x*.02,4) for x in range(-40,41,10)],boot,'1d1c1a',6,12)
