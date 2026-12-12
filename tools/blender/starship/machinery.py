from dims import *
from forms import *

def engine(low,vac,moving):
    f=Form()
    r,L,H=EXITS[vac],LENGTHS[vac],BELL_HEIGHT[vac]
    n=12 if low else (56 if vac else 40)
    profile=BELL[::4] if low else BELL
    # Continuous rolled lip and darker oxidised interior. Reverse inner winding.
    shell=[(r*w,H*h-L,(.039+.04*h,.045+.04*h,.055+.042*h)) for h,w in profile]
    wall=HARDWARE['nozzle_lip']
    inside=[(r*w-wall,H*h-L,tuple(v*(1-.94*h)**1.9 for v in (.34,.136,.059))) for h,w in profile]
    f.lathe(shell,n=n)
    f.lathe(inside[::-1],n=n)
    f.lathe([inside[0],shell[0]],n=n)
    f.rod(Z*(H-L),ZERO,.19,SEAL,n)
    if low:
        return f
    f.ring(r-wall/2,-L+.016,wall*.85,SLATE,n)
    for i in (2,3,4,5,6):
        h,w=BELL[i]
        f.ring(r*w,H*h-L,.012 if i!=5 else .021,SLATE,n,k=4)
    # Jacket, annular manifold, two asymmetric pump casings and curved pipes
    z=Z*(H-L)
    f.lathe(HEAD,SLATE,24,z,caps=True)
    for i,(x,y,h,b) in enumerate(PUMPS):
        p=z+V((x,y,h))
        f.lathe([(b*.52,-.24),(b,-.13),(b,.08),(b*.65,.16),(b*.6,.31)],ALLOY,16,p,caps=True)
        f.ring(b,.058,.021,EDGE,16,p)
        f.rod(p+X*b,p-X*b,b*.69,SLATE,12)
    for h,r0 in ((.15,.215),(.47,.226),(.61,.33),(.71,.288),(1.33,.289)):
        f.ring(r0,h,.025,EDGE if h<.6 else ALLOY,20,z)
    for s in (-1,1):
        f.path([z+V((s*x,y,h)) for x,y,h in (
            (.15,0,-.06),(.27,0,.03),(.32,.01,.25),(.32,.015,.44),
            (.39,.06,.62),(.39,.1,.78),(.28,.12,.93))],.053,ALLOY,10)
        f.path([z+V((s*x,y,h)) for x,y,h in (
            (.05,-.17,.24),(.21,-.21,.3),(.25,-.24,.58),
            (.23,-.305,.67),(.12,-.31,1.1),(.075,-.12,1.4))],.031,EDGE)
        if moving:
            d=V((s*.707,-.707,0))
            f.rod(z+.31*d+.655*Z,.47*d,.066,SEAL)
            f.rod(z+.31*d+.614*Z,z+.41*d+1.1*Z,.085,SLATE)
    for i in range(12):
        a=radial(i*30)
        f.rod(z+.255*a+.523*Z,z+.255*a+.578*Z,.023,ALLOY,6)
    return f

def propulsion(root,low,ship):
    idx=0
    templates={}
    for j,(r,h,angles) in enumerate(ENG_S if ship else ENG_B):
        vac=bool(ship and j)
        moving=j<(1 if ship else 2)
        L=LENGTHS[vac]
        for a in angles:
            pivot=polar(a,r,h+L)
            name='raptor_%02d'%idx
            info=dict(tvc=moving,exit=L,vacuum=vac,azimuth=a)
            if j not in templates:
                ob=engine(low,vac,moving).emit(root,name,kind='engine',**info)
                ob.location=pivot
                templates[j]=ob.data
            else:
                ob=link(root.name+'/'+name,root,pivot,templates[j],kind='engine',**info)
            ob.rotation_euler[2]=radians(a)
            idx+=1
    f=Form()
    c,m,e,r=SHIELD_S if ship else SHIELD
    n=40 if low else 120
    f.lathe([(0,c),(1.45,c),(3,m),(r,e),(r,e+.18),(0,e+.18)],SLATE,n)
    if not low:
        for radius0,y in ((1.4,c),(3,m),(r-.07,e)):
            f.ring(radius0,y-.022,.049,SEAL,n)
        for i in range(40):
            a=i*9
            f.bar(polar(a,1.45,c-.013),polar(a,3,m-.013),.025,.028,SEAL)
            f.bar(polar(a,3,m-.013),polar(a,r,e-.013),.026,.028,SEAL)
            for j in range(3):
                p=polar(a+4.5,3.16+j*.49,m-.017)
                f.rod(p-Z*.013,p+Z*.015,.035,EDGE,6)
    f.emit(root,'shield',Z*c)

def aft(root,low):
    f=Form()
    f.lathe([(RADIUS,SKIRT),(RADIUS,BAND)],SEAL,48 if low else 144)
    for h,r in (PIPES[::3] if low else PIPES):
        f.ring(RADIUS+r,h,r,SLATE if h<4 else ALLOY,48 if low else 120,k=4 if low else 8)
    for i in range(40):
        a=i*9
        x=radial(a+90)
        y=-radial(a)
        f.box(polar(a,4.57,4.1),.22,.15,.45,SLATE,x,y)
        if i%2:
            f.box(polar(a,4.55,3.03),.56,.27,.55,SEAL,x,y)
            if not low:
                f.rod(polar(a,4.4,2.57),polar(a,4.4,2.82),.293,SEAL,20)
        if not low:
            f.box(polar(a,4.65,4.18),.16,.028,.14,EDGE,x,y)
            f.box(polar(a+3.5,4.59,4.2),.049,.11,1.4,SLATE,radial(a+93.5),-radial(a+3.5))
    f.emit(root,'conduits',Z*(SKIRT+BAND)/2)

def truss(root,low):
    count,d,w,t=TRUSS
    f=Form()
    n=48 if low else 120
    f.lathe([(RADIUS-.13,HEIGHT_B-w),(RADIUS,HEIGHT_B-w),
             (RADIUS,HEIGHT_B),(RADIUS-.13,HEIGHT_B),(RADIUS-.13,HEIGHT_B-w)],ALLOY,n)
    f.lathe([(RADIUS*cos(pi*i/24),DOME+BULGE*sin(pi*i/24))
             for i in range(0,13,3 if low else 1)],SLATE,n)
    for j in range(count):
        a=j*360/count
        f.box(polar(a,RADIUS,DOME-t/2),.31,.25,t,SLATE,radial(a+90),-radial(a))
        for s in (-1,1):
            p=polar(a,RADIUS,DOME-.10)
            q=polar(a+s*6.6,RADIUS-.06,HEIGHT_B-w+.05)
            f.rod(p,q,d/2,ALLOY,6 if low else 12,False)
            if not low:
                for b,other in ((p,q),(q,p)):
                    f.rod(b,b.lerp(other,.085),d*.62,SLATE)
        if not low:
            for k in range(10):
                b=pi*k/20
                v=pi*(k+1)/20
                f.rod(polar(a,4.51*cos(b),DOME+BULGE*sin(b)),polar(a,4.51*cos(v),DOME+BULGE*sin(v)),.016,ALLOY,5,False)
    f.emit(root,'hsr',Z*DOME)

def fins(root,low):
    angles,h,length,width,depth,gap=FIN
    pod,drop,reach=POD
    for i,a in enumerate(angles):
        f=Form()
        d=radial(a)
        y=radial(a+90)
        p=polar(a,RADIUS,h)
        o=p+d*gap
        f.rod(p-d*.08,o,pod,SLATE,12 if low else 40)
        f.rod(p+Z*2-d*.08,p+Z*2+d*.11,.2,SLATE,16)
        if not low:
            for j in range(24):
                g=o+pod*.88*radial(j*15).x*y+pod*.88*radial(j*15).y*Z
                f.rod(g,g+.042*d,.035,EDGE,6)
            f.ring(.182,.115,.025,ALLOY,20,p+Z*2,d)
        f.emit(root,'bearing_'+str(i),p)
        f=Form()
        shape=[(x*(length-gap),b*width) for x,b in FIN_PLAN]
        def pt(t):
            return o+t[0]*d+t[1]*y
        edges=list(zip(shape,shape[1:]+shape[:1]))
        spacing,wall,rim,stud=GRID
        for b,e in edges:
            f.bar(pt(b),pt(e),wall,depth,SLATE)
            if not low:
                for side in (-1,1):
                    up=Z*side*depth/2
                    f.bar(pt(b)+up,pt(e)+up,wall+rim,rim,ALLOY)
                    for k in range(3):
                        bolt=pt(b).lerp(pt(e),(k+.5)/3)+up
                        f.rod(bolt,bolt+up*.119,stud,SEAL,6)
        rootplan=[pt(shape[j]) for j in (0,1,6,7)]
        f.prism([b-Z*depth/2 for b in rootplan],[b+Z*depth/2 for b in rootplan],SLATE)
        # Intersect each diagonal grid plane with the chamfered outline.
        # Both families need the full signed range of offsets. Clip at the
        # solid root to prevent coplanar bars showing through the plate.
        boundary=[shape[i] for i in range(1,7)]
        cells=list(zip(boundary,boundary[1:]+boundary[:1]))
        limit=int((length+width/2)/spacing)+1
        for sign in (-1,1):
            for j in range(-limit,limit+1):
                hits=[]
                for (x,b),(u,v) in cells:
                    a1=b-sign*x+j*spacing+.013
                    a2=v-sign*u+j*spacing+.013
                    if a1*a2<0:
                        hits.append(pt((x+(u-x)*a1/(a1-a2),b+(v-b)*a1/(a1-a2))))
                if len(hits)==2:
                    f.bar(*hits,HARDWARE['grid_web'],depth*.94,SLATE)
        if i:
            b=o+.18*d-depth*.5*Z
            f.box(b-Z*drop/2,.26,.24,drop,SEAL,d,y)
            f.box(b-Z*(drop-.045)-y*reach/2,.19,reach+.12,.09,ALLOY,d,y)
        f.emit(root,'gridfin_'+str(i),o,azimuth=a)
