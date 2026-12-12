from forms import *
from dims import *
from math import ceil
import random
R=RADIUS

def shell(root,low,ship):
    rng=random.Random(42 if ship else 22)
    count=SHIP_RINGS if ship else B_RINGS
    pitch=PITCH if ship else B_PITCH
    n=48 if low else 144
    for i in range(count+int(ship)):
        nose=i==count
        h=i*pitch+(0 if ship else BAND)
        top=HEIGHT_S if nose else h+pitch
        seam=(i*SEAM_AZ[0]+SEAM_AZ[1])%360
        f=Form()
        lum=rng.uniform(.58,.72)
        color=(lum,lum*rng.uniform(.972,1.014),lum*rng.uniform(.96,1.04))
        if nose:
            m=16 if low else 56
            heights=[BASE+(HEIGHT_S-BASE)*(1-(1-k/m)**1.54) for k in range(m+1)]
            f.lathe([(radius(t),t) for t in heights],color,n)
        elif ship and h<DOOR[0]<top:
            lo,ht,arc=DOOR
            a=arc/(2*R)
            f.lathe([(R,h),(R,lo),(R,lo+ht),(R,top)],color,n*2//3,arc=(-pi+a,pi-a))
            for b,t in ((h,lo),(lo+ht,top)):
                f.lathe([(R,b),(R,t)],color,n//3,arc=(pi-a,pi+a))
        else:
            f.lathe([(R,h),(R,top)],color,n)
        if not low:
            rise,shoulder,grind=BEAD
            # Separate beads so the shell's vertex normals stay cylindrical.
            # Beads stop where the insulating blanket begins.
            edge=radians(TPS_LINE[0])
            visible=(edge,tau-edge) if ship else None
            f.lathe([(R-.002,h),(R+rise,h+shoulder*.46),(R-.002,h+shoulder)],
                    EDGE,round(n*(1-edge/pi)) if ship else n,arc=visible)
            a=seam
            if not nose and not (ship and (abs(a-180)>74 or (h<DOOR[0]<top and abs(a-180)<60))):
                f.box(polar(a,R,(h+top)/2),.018,.013,pitch,color,radial(a+90),-radial(a))
            if ship:
                # Outer row of individually bevelled tiles beyond the analytic field.
                for row in range(1+int(h/TILE_ROW),1+int(top/TILE_ROW)):
                    z=row*TILE_ROW
                    if z>BASE-.15: continue
                    for side in (-1,1):
                        center=side*(round(radians(TPS_LINE[0])*R/TILE)+.5*(row%2))
                        if row in (82,121) and side==1: continue
                        old=None
                        for scale,dr in ((1,-.012),(.985,TILE_RISE*.9),(.923,TILE_RISE)):
                            pts=[]
                            for k in range(6):
                                ang=tau*(k+.5)/6
                                delta=scale/sqrt(3)
                                pts.append(polar((center+delta*cos(ang))*TILE/R*180/pi,R+dr,z+delta*TILE*sin(ang)))
                            ids=f.verts(pts,SEAL)
                            if old: f.join(old,ids)
                            old=ids
                        f.face(old)
        # Nominal TPS in raw GLB viewers. Exact stair-step and felt drawn by shader.
        if ship:
            for j,v in enumerate(f.points):
                if abs(atan2(v.x,-v.y))<radians(TPS_LINE[v.z>TPS_LINE[2]]) or v.z>TPS_LINE[3]:
                    f.colors[j]=(*SEAL,1)
        if not low and not nose:
            # Folded-back edge catches grazing light when rings are separated.
            f.lathe([(R-.043,h),(R,h)],SLATE,n)
            f.lathe([(R,top),(R-.043,top)],SLATE,n)
        f.emit(root,'nose' if nose else 'ring_%02d'%i,Z*(h+top)/2,
               kind='nose' if nose else 'barrel',base=h,top=top,albedo=list(color),seam=seam)

def spines(root,low,ship):
    if not ship:
        depth,width,b,t=CHINE
        for i,(a,end) in enumerate(CHINES):
            d=radial(a)
            y=radial(a+90)
            p=polar(a,R-.07,BAND)
            f=Form()
            def contour(u,w):
                return [p+y*w+d*depth*u+Z*b*u,p+y*w+d*depth*u+Z*(end-BAND-t*u)]
            left=contour(0,-width*.5)+contour(1,-width*.29)[::-1]
            right=contour(0,width*.5)+contour(1,width*.29)[::-1]
            f.prism(left,right,SLATE)
            if not low:
                for s in (-1,1):
                    f.rod(*contour(1,width*.29*s),.036,ALLOY)
                    f.rod(*contour(.07,width*.49*s),.035,SLATE)
                for k in range(1,int((end-BAND-t)/PITCH)):
                    f.box(p+d*depth+Z*k*PITCH,.021,width*.62,.026,ALLOY,d,y)
            f.emit(root,'chine_'+str(i),p,azimuth=a)
    angles,w,lo,hi=RACE_S if ship else RACE_B
    for i,a in enumerate(angles if ship else [angles]):
        f=Form()
        d,y=radial(a),radial(a+90)
        o=polar(a,R,(lo+hi)/2)
        f.box(o+.071*d,.24,w,hi-lo,SLATE,d,y)
        f.box(o+.204*d,.048,w*.76,hi-lo,ALLOY,d,y)
        if not low:
            for s in (-1,1):
                p=o+y*s*w*.43+.148*d
                f.rod(p+Z*(lo-o.z),p+Z*(hi-o.z),.057,EDGE)
            for k in range(1,int((hi-lo)/PITCH)):
                p=polar(a,R+.14,lo+k*PITCH)
                f.box(p,.25,w+.056,.048,SLATE,d,y)
            if not ship:
                p=polar(a,R+.096,BAND+.5)
                f.rod(p,o,.109,SLATE,16)
                for s in (-1,1):
                    f.rod(p,p-Z*.55+y*s*.4,.085,SLATE)
        f.emit(root,'raceway_'+str(i),o,azimuth=a)
    f=Form()
    for a in QD[ship][:2]:
        d,y=radial(a),radial(a+90)
        p=polar(a,R+.11,QD[ship][2])
        f.box(p,.21,.54,.79,SEAL,d,y)
        for s in (-1,1):
            q=p+Z*.175*s
            f.rod(q,q+d*.18,.145,SLATE,12)
            if not low:
                f.ring(.128,.184,.024,EDGE,24,q,d)
    f.emit(root,'qd',polar(180,R,QD[ship][2]))

def payload(root,low):
    z,h,arc=DOOR
    a=arc/(2*R)
    n=18 if low else 60
    f=Form()
    f.lathe([(R-.04,z+.02),(R+.016,z+.02),(R+.016,z+h-.02),(R-.04,z+h-.02),
             (R-.04,z+.02)],ALLOY,n,arc=(pi-a,pi+a))
    f.emit(root,'payload_door',polar(180,R,z+h),kind='door',base=z,top=z+h,albedo=list(ALLOY),track=list(DOOR_TRACK))
    f=Form()
    depth,lip,jamb=DOOR_WELL
    f.lathe([(R+lip,z-.067),(R+lip,z),(R-depth,z),(R-depth,z+h),
             (R+lip,z+h),(R+lip,z+h+.067)],(.006,.009,.011),n,arc=(pi-a,pi+a))
    if not low:
        for j in range(31):
            angle=180+(j-15)/15*a*180/pi
            d=radial(angle)
            for side in (-1,1):
                p=d*(R+lip)+Z*(z+h/2+side*(h+lip)/2)
                f.rod(p,p+d*lip/2,lip*.35,ALLOY,8)
                if j%3==0:
                    p=d*(R-depth+lip)+Z*(z+h/2+side*h*.29)
                    f.box(p,jamb,jamb,h*.25,SLATE,d,Z.cross(d))
    for k in (-1,1):
        f.lathe([(R+.058,z+.5*h+k*.5*h-.019),(R+.058,z+.5*h+k*.5*h+.019)],EDGE,n,arc=(pi-a,pi+a))
        f.lathe([(R-depth+lip,z+h*.5+k*.19),(R-depth+lip,z+h*.5+k*.23)],SLATE,n,arc=(pi-a,pi+a))
        d=radial(180+k*a*180/pi)
        f.box(d*R+Z*(z+h*.5),.18,.108,h+.16,SLATE,d,Z.cross(d))
    for i in (0,1):
        d=radial(PORTS[i])
        p=d*R+Z*PORTS[2]
        f.lathe([(.32,0),(.225,.15),(.205,.15),(.14,.0)],SLATE,20,p,d)
    f.emit(root,'avionics',polar(180,R,z))
    bezel,standoff,depth=RADOME
    wind,lee,alt,width,height=ANTENNA
    for i,az in enumerate((wind,-wind,lee,-lee)):
        f=Form()
        d=radial(az)
        y=Z.cross(d)
        p=d*radius(alt)+Z*alt
        up=(Z*height+d*(radius(alt+height/2)-radius(alt-height/2))).normalized()
        normal=y.cross(up)
        f.box(p,depth,width,height,SEAL,normal,y,up)
        f.box(p+standoff*normal,bezel,width-bezel,height-bezel,SLATE if i<2 else EDGE,normal,y,up)
        f.emit(root,'antenna_'+str(i),p,azimuth=az)

def flaps(root,low):
    for side in (-1,1):
        label='R' if side==1 else 'L'
        h,out,rise,w=PIN
        d=radial(90*side)
        p=polar(90*side,R-.06,h)
        q=Z.cross(d)
        f=Form()
        def wedge(offset):
            return [p+offset,p+d*(out+.06)+offset,p+d*(out+.06)+offset+Z*.15,p+Z*rise+offset]
        f.prism(wedge(q*w/2),wedge(-q*w/2),SEAL)
        f.box(p+d*.22,.55,.6,.09,SLATE,d,q)
        f.emit(root,'catch_'+label,p)
        for front,config in enumerate((AFT,FWD)):
            a,lo,hi,span,bot,top,th,thin,n=config
            name=('fwd_' if front else 'aft_')+label
            d=radial(a*side)
            b=Z.cross(d)
            start=d*(radius(lo)+.13)+Z*lo
            end=d*(radius(hi)+.13)+Z*hi
            axis=(end-start).normalized()
            f=Form()
            # Clockwise profile viewed from leeward. Rounded edges run around the entire panel.
            outline=[start,d*(start.dot(d)+span)+Z*bot,d*(start.dot(d)+span)+Z*top,end]
            widths=[th/2,thin/2,thin/2,th/2]
            old=None
            for j in range(3 if low else 9):
                t=pi*(j/(2 if low else 8)-.5)
                pts=[]
                for k,p in enumerate(outline):
                    outward=(p-outline[(k+1)%4]).normalized()+(p-outline[(k-1)%4]).normalized()
                    pts.append(p+widths[k]*(b*sin(t)+outward.normalized()*cos(t)))
                ids=f.verts(pts,SEAL if not front or sin(t)*side<.1 else ALLOY)
                if old: f.join(ids,old,True)
                else: f.face(ids)
                old=ids
            f.face(old[::-1])
            if front and not low:
                # Raised edging and fasteners on the leeward skin. Each row
                # follows the taper of the panel, including the raked hinge.
                trim,gap,margin,stud=WING_TRIM
                normal=b*side
                def point(u,v):
                    root=start.lerp(end,v)
                    tip=outline[1].lerp(outline[2],v)
                    return root.lerp(tip,u)+normal*((th+(thin-th)*u)*.5+gap*.39)
                for u in (margin,1-margin):
                    f.bar(point(u,.04),point(u,.96),trim,gap,SLATE,normal)
                    for j in range(n*4):
                        q=point(u,.06+.88*j/(4*n-1))
                        f.rod(q,q+normal*gap,stud,ALLOY,6)
                for j in range(n+1):
                    v=.04+.92*j/n
                    f.bar(point(margin,v),point(1-margin,v),trim*.58,gap,SLATE,normal)
            f.emit(root,'flap_'+name,start,'panel',hinge=[axis.x,axis.z,-axis.y],side=side,forward=bool(front),span=span)
            f=Form()
            w,cap=COVER
            f.rod(start,end,w*.82,SEAL,12 if low else 32)
            if not front:
                f.lathe([(w,0),(.32,cap*.38),(.025,cap)],SEAL,16,end,axis,True)
            for j in range(n):
                p=start.lerp(end,(j+.34)/n)
                f.rod(p-axis*.25,p+axis*.25,w*1.05,SLATE,16)
                if not low:
                    for s in (-1,1):
                        f.ring(w*1.04,.21*s,.022,ALLOY,24,p,axis)
                    f.rod(p+d*.08,p+d*.45,.105,SLATE,12)
            f.emit(root,'hinge_'+name,start,'panel',cover=True,forward=bool(front))
