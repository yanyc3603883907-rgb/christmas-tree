"""Portrait in reference pixels relative to the chin. Geometry and skinning in mm."""
from mesh import *

unit=1.64
def pt(x,y,z): return x*unit,1135+y*unit,z*unit
profile=[(0,3,56,4),(3,20,47,28),(10,38,32,52),(20,55,18,72),
 (35,75,6,91),(50,87,1,100),(66,94,-2,106),(82,98,-4,109),
 (100,100,-5,110),(120,101,-5,110),(142,101,-6,112),(164,100,-7,113),
 (187,96,-8,108),(213,88,-10,99),(236,71,-11,81),(252,45,-11,53),(260,1,-11,1)]
def relief(x,y):
    x=abs(x)
    return (5*bell(x/10)*bell((y-82)/26)+10*bell(x/10)*bell((y-68)/7)
          +4.1*bell((x-8)/5)*bell((y-66)/5)
          +2.8*bell(x/26)*bell((y-42)/14)+2*bell(x/27)*bell((y-18)/10)
          -4*bell((x-50)/24)*bell((y-104)/19)+2.5*bell((x-65)/23)*bell((y-79)/20))
def front(x,y):
    i=next(i for i in range(len(profile)-1) if y<=profile[i+1][0])
    t=(y-profile[i][0])/(profile[i+1][0]-profile[i][0])
    _,w,z,d=spline(profile,(i+t)/(len(profile)-1))
    return z+d*sqrt(max(0,1-(x/w)**2))+relief(x,y)
def face(u,v):
    y,w,z,d=spline(profile,v)
    a=2*u-1
    a=1.42*a+(pi-1.42)*a**5
    x=w*sin(a)
    return pt(x,y,z+d*cos(a)+relief(x,y)*sat(cos(a)*4))
def complexion(x,y,z):
    x,y=x/unit,(y-1135)/unit
    blush=.76*bell((abs(x)-69)/27)*bell((y-79)/17)+.32*bell(x/18)*bell((y-67)/11)
    blush+=.32*bell((abs(x)-50)/30)*bell((y-107)/25)+.42*bell(x/30)*bell((y-40)/13)
    ao=.24*bell((abs(x)-50)/29)*bell((y-118)/10)+.25*bell(x/16)*bell((y-61)/5)
    ao+=.53*smooth((y-188+.65*abs(x-10))/33)+.58*smooth((-x-68)/22)+.32*smooth((44-y)/34)
    return mix(col('ffc4b2'),col('f87669'),blush)*(1-ao)
grid('Skin',80,54,face,'Head',complexion,wrap=True)
lathe('Skin',[(990,0,0,83,76),(1080,0,0,54,54),(1140,0,3,55,58),(1215,0,0,72,70)],
      lambda x,y,z:blend('Chest','Head',(y-1080)/132),lambda x,y,z: col('d88f75')*(.48+.31*bell((y-1101)/24)))
for s in [-1,1]:
    oval('Skin',pt(s*(97 if s>0 else 85),88,0),(43 if s>0 else 25,44,24),'Head',lambda x,y,z:mix(col('f18e79'),col('ffc3a6'),bell((abs(x)-179)/17)*bell((y-1275)/39)),20,12)
    # UVs follow projected coordinates, keeping the pupil circular as the eyelids curve.
    def eye(t,v):
        x=52+28*t
        f=max(0,1-t*t)**.56
        y=101+4*t+f*(-19+41*v)
        return s*x,y,front(x,y)+1+f*(4+5*sin(pi*v))
    def eyeuv(u,v):
        x,y,z=eye(2*u-1,v)
        return .5+(x-s*50)/72,.5-(y-102)/54
    grid('Eyes',32,12,lambda u,v:pt(*eye(u*2-1,v)),'Head','ffffff',eyeuv,s<0)
    def rim(u,v):
        x,y,z=eye(u*2-1,1)
        f=sin(pi*u)
        y+=v*6*f
        return pt(x,y,mix(z,front(x,y)-.7,v)+sin(pi*v)*f)
    grid('Lids',32,4,rim,'Head','edaa96',reverse=s<0)
    def lash(u,v):
        t=u*1.82-1
        x,y,z=eye(t,1)
        return pt(x,y+(v-.48)*u**.38*(4.9+4*u),z+2.6+v*.7)
    grid('Lashes',28,3,lash,'Head','1a0d11',reverse=s<0)
    def wing(u,v):
        x,y,z=eye(.82,1)
        return pt(x+s*14*u,y+5*u+(v-.42)*8*(1-u),z+2.6+v*.7-13*u)
    grid('Lashes',6,2,wing,'Head','1a0d11',reverse=s<0)
    for t in [.59,.73]:
        x,y,z=eye(t,1)
        line('Lashes',[(*pt(x+s*a,y+b,z+c),r) for a,b,c,r in [(0,0,1,2),(2,4,-1,1.4),(3,8,-2,.07)]],'Head','1a0d11',5,5)
    for t in [.48,.73]:
        x,y,z=eye(t,0)
        line('Detail',[(*pt(x,y,z),2),(*pt(x+s*2,y-2,z),1.8),(*pt(x+s*3,y-3,z),.1)],'Head','4a2220',5,3)
    def brow(u,v):
        x=26+58*u
        y=136+6.5*sin(pi*u**.84)-1*u+(v-.5)*13*(1-u)**.54*sat(12*u)**.42
        return pt(s*x,y,front(x,y)+.7+sin(v*pi)*1.25)
    grid('Detail',24,4,brow,'Head','35201c',reverse=s<0)
for top in [0,1]:
    def lip(u,v):
        t=2*u-1; x=32*t; f=1-t*t
        y=42+3.5*t**4+v*f*((6+2*bell((abs(t)-.28)/.23)) if top else -12)
        return x,y,front(x,y)+.5+f*((1-v)*2.4+(1.1 if top else 2)*sin(v*pi))
    grid('Lips',28,5,lambda u,v:pt(*lip(u,v)),'Head','d07668' if top else 'df8875',reverse=not top)
line('Detail',[(*pt(*lip(i/16,0)),.32+1.68*sin(pi*i/16)**.5) for i in range(17)],'Head','883e36',6,24)

from bob import comb
comb(pt)
