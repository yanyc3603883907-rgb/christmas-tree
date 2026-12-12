"""Layered cowl, hanging panel and yarn, including the loose fibres in the same skin."""
from mesh import *
from random import Random
rng=Random(726)
def fuzzy(at,weight,count,edge=False):
    # Sparse tapered cards, buried at the root. Share the parent material and visibility.
    for _ in range(count):
        u=rng.random() if not edge else rng.choice([.25,.75])+rng.uniform(-.034,.034)
        v=rng.uniform(.08,.92)
        p=Vector(at(u,v))
        du=(Vector(at(u+.002,v))-p).normalized()
        dv=(Vector(at(u,v+.002))-p).normalized()
        normal=du.cross(dv).normalized()
        slope=rng.uniform(-3.2,3.2)
        length=rng.uniform(.9,2.6)
        def strand(a,b):
            return p+normal*(length*b-.4)+du*(slope*b)+dv*((a-.5)*.76*(1-b)+b*1.4)
        grid('Scarf',1,1,strand,weight,'b7473c',(.08,.05))

def knitted():
    # Rear panel is continuous at the nape. The diagonal fold returns inside it
    # behind each shoulder, so no two sheets share coplanar faces.
    rows=[(1019,85),(1021,114),(1031,130),(1047,133),(1060,127),(1066,116),
          (1074,122),(1087,121),(1098,109),(1105,101),(1116,104),(1129,96),
          (1136,78),(1131,60),(1110,57)]
    for s in [-1,1]:
        def at(u,v):
            y,r=spline(rows,v)
            a=tau*(u-.5) if s<0 else (u-.5)*3.72
            k=smooth((cos(a)+.15)/1.15)
            shift=0 if s<0 else smooth((cos(a)+.22)/.66)
            r+=shift*9+sin(16*a+.07*y)*.82+sin(32*a-3*v)*.46
            if s>0:r-=34*(1-shift)
            return (r*sin(a)-15*k,
                y+s*39*sin(a)*k-24*k-s*10*k-4*shift,
                r*cos(a)+24*shift*k)
        def tint(x,y,z):
            ao=.58+.42*sat((z+26)/149)
            if s<0:ao*=1-.55*smooth((x+105)/133)*smooth(z/95)
            crease=(y-1052-s*.35*x+24*sat(z/138)+s*11)%40
            return col('a82f2c')*ao*(1-.59*smooth((y-1089)/44))*(1-.24*bell((crease-14)/6))
        grid('Scarf',48 if s<0 else 32,28,at,'Wrap',tint,lambda u,v:(v*2.18,u*(8 if s<0 else 5)),wrap=s<0)
        fuzzy(at,'Wrap',150)
    def tail(x,y,z):
        if y>877:return blend('End2','End',(y-877)/92)
        return blend('Tassels','End2',(y-734)/85)
    drop=[(759,70,144,58,7),(763,70,144,66,16),(818,68,143,66,17),
      (910,62,142,62,18),(967,51,129,55,16),(1012,36,115,47,15),(1044,27,99,43,14)]
    def hanging(u,v):
        y,x,z,r,d=spline(drop,v)
        a=tau*(u-.5)
        x+=r*sin(a)
        z+=d*cos(a)-14*((x-33)/102)**2
        z-=8*smooth((y-912)/87)*smooth((x-57)/49)
        z+=1.8*sin(x*.144+y*.008)+.57*cos(x*.61)*cos(a)
        return x,y+6*sin(a)+6,z
    def tailuv(u,v):
        a=tau*(u-.5)
        return (3*u+.105*sin(2*a),(1044-spline(drop,v)[0])/94)
    grid('Scarf',40,16,hanging,tail,lambda x,y,z:col('a8302d')*(1-.69*smooth((y-906-.34*x)/73)),tailuv,wrap=True)
    fuzzy(hanging,tail,140,True)
    for i in range(8):
        x=12+16.5*i
        z=145-14*((x-33)/102)**2
        def yarn(u,v):
            a=tau*u
            r=(6+.87*sin(3*a+11*v))*(.56+.44*smooth(v*10))
            return (x+r*sin(a)+(i-3.5)*.81*(1-v)+1.07*sin(4*v+i),
                    700+1.7*i+68*v+1.9*sin(i*4)*(1-v),
                    z+r*1.25*cos(a)+1.5*sin(v*5+i))
        grid('Fringe',10,9,yarn,'Tassels','a42e2c',(1,1.25),wrap=True)
        for k in range(3):
            a=k/3+.08*i
            px,py,pz=yarn(a,.14)
            line('Fringe',[(px,py,pz,1.26),(px,py-6,pz+1,1.12),
                (px+sin(a*tau)*2,py-9-rng.random()*2,pz+3*cos(a*tau),.24)],'Tassels','ad342e',4,3)
