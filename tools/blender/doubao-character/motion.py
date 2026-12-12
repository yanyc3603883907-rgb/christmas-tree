from math import sin,cos,pi,acos,atan2,degrees,hypot,radians
from mathutils import Vector
clips={}
def clip(name,duration,*keys):
    frames=[]
    for (t,a),(end,b) in zip(keys,keys[1:]):
        for j in range(6):
            f=j/6
            pose={}
            for k in a.keys()|b.keys():
                pose[k]=tuple(x+(y-x)*f*f*(3-2*f) for x,y in zip(a.get(k,(0,)*3),b.get(k,(0,)*3)))
            frames.append((t+(end-t)*f,pose))
    clips[name]=(duration,frames+[keys[-1]])
idle={'Head':(0,0,2)}
clip('idle',4.8,(0,idle),(.43,{'Chest':(-.7,0,.3),'Head':(.7,0,2.4)}),(1,idle))

def foot(side,down,z,roll=0):
    d=min(492,hypot(down,z))
    thigh=1.4-degrees(atan2(z,down)+acos((245**2+d*d-247**2)/(490*d)))
    bend=degrees(acos((d*d-245**2-247**2)/(2*245*247)))-2.79
    return {'Leg'+side:(thigh,0,0),'Knee'+side:(bend,0,0),'Boot'+side:(-thigh-bend+roll,0,0)}
def walk(t):
    a=t*2*pi
    drop=43-36*sin(a)**2
    p={'Hips@':(0,-drop,0),'Chest':(3,6*cos(a),-1.8*sin(a)),'Head':(-2,-4*cos(a),1)}
    for side,s in [('L',1),('R',-1)]:
        k=s*cos(a); lift=max(0,-s*sin(a))
        phase=(t+(0 if s==1 else .5))%1
        z=(.25-phase)*760 if phase<=.5 else -190*cos((phase-.5)*2*pi)
        p.update(foot(side,492-drop-65*lift**2,z,11*lift**2))
        p['Arm'+side]=(16*k,0,s*1.5)
        p['Elbow'+side]=(-8+5*k,0,0)
    return p
clips['walk']=(.8,[(i/40,walk(i/40)) for i in range(41)])
# Palm target in chest space. A lateral pole keeps the sleeves outside the torso.
def reach(side,x,y,z):
    s=1 if side=='L' else -1
    axis=Vector((s*(x-142),y-1000,z))
    a=Vector((s*49,-183,-9))
    b=Vector((s*24,-259,33))
    d=max(80,min(axis.length,a.length+b.length-.1))
    axis.normalize()
    along=(a.length_squared-b.length_squared+d*d)/(2*d)
    pole=Vector((s*.63,-1,.16))
    pole=(pole-axis*axis.dot(pole)).normalized()
    upper=axis*along+pole*max(0,a.length_squared-along*along)**.5
    q=a.rotation_difference(upper)
    fore=b.rotation_difference(q.inverted()@(axis*d-upper))
    def angles(r):return tuple(map(degrees,r.to_euler()))
    return {'Arm'+side:angles(q),'Elbow'+side:angles(fore)}
def both(*p):return {**reach('L',*p),**reach('R',*p)}
sit={'Hips@':(0,-237,-250),**foot('L',255,250),**foot('R',255,250),'Chest':(3,0,0)}
for name,pose in [('read_sit',{**sit,**both(127,815,362),'Head':(9,0,0)}),('sit_sofa',{**sit,**both(150,747,274)}),('warm_hands',{**both(99,927,427),'Head':(7,0,3),'Chest':(8,0,0)})]:
    clip(name,4,(0,pose),(.52,{**pose,'Head':(pose.get('Head',[2])[0]+2,-4,2)}),(1,pose))
for name,pose in [
 ('pickup',{'Chest':(30,6,0),'Head':(6,0,0),'ArmR':(-52,0,6),'ArmL':(-13,0,0),'Hips@':(0,-80,-98),**foot('L',412,98),**foot('R',412,98)}),
 ('startle',{**both(192,1030,318),'Head':(-7,10,3),'Chest':(-8,0,0)}),
 ('eat',{**reach('R',58,1160,231),'Head':(6,-8,0)}),
 ('drink',{**reach('R',80,1148,264),'Head':(-4,-8,0)}),
 ('adjust_scarf',{**reach('L',108,1008,180),'Head':(6,9,-4),'End':(-4,0,4)})]:
    clip(name,1.5 if name=='startle' else 2.6,(0,idle),(.16 if name=='startle' else .42,pose),(.59,{**pose,'Head':(pose['Head'][0]-4,2,-2)}),(1,idle))
high={'Wrap@':(0,124,394)}
clip('take_scarf',4,(0,{**idle,**high}),(.32,{**both(164,1194,394),'Head':(-11,0,0),**high}),(.5,{**both(161,1205,327),'Head':(-10,0,0),'Wrap@':(0,135,327)}),(.68,{**both(164,1054,224),'Head':(-7,0,0),'Wrap@':(0,-16,224)}),(.82,{**both(141,1032,148),'Head':(-4,0,0)}),(1,idle))
