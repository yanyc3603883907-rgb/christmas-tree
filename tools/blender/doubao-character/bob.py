"""Longitudinal locks. Each guide runs from the part to one point on the hem."""
from mesh import *

def comb(pt):
    # Front edge, brow, temple, ear, occipital arc, central nape.
    for s in (-1,1):
        tucked=s>0
        controls=[
          [(10,213,90),(-32,198,98),(-69,160,85),(-88,113,78),(-90,60,78),(-84,-5,76)],
          [(10,232,112),(-40,218,118),(-83,179,107),(-105,118,99),(-105,54,96),(-102,-5,89)],
          [(10,257,94),(-49,246,104),(-104,195,90),(-131,125,77),(-130,57,72),(-123,-5,68)],
          [(10,273,58),(-56,271,64),(-116,218,48),(-144,131,37),(-141,61,33),(-134,-4,30)],
          [(9,278,10),(-57,275,11),(-119,219,0),(-148,135,-12),(-146,65,-14),(-136,-4,-13)],
          [(6,276,-37),(-54,272,-46),(-111,218,-51),(-137,140,-58),(-134,68,-58),(-122,-3,-57)],
          [(4,267,-64),(-43,253,-88),(-89,210,-94),(-105,142,-105),(-102,71,-101),(-94,-2,-94)],
          [(3,264,-74),(-26,238,-109),(-49,199,-127),(-57,145,-136),(-56,73,-130),(-53,-1,-121)],
          [(2,263,-76),(1,232,-117),(0,195,-138),(0,148,-146),(0,75,-140),(0,0,-131)]]
        if tucked:
            controls[:8]=[
              [(10,213,90),(53,185,89),(89,144,58),(95,116,-15),(85,61,-46),(79,0,-54)],
              [(10,232,112),(61,204,101),(96,155,71),(105,110,-21),(95,59,-53),(91,0,-61)],
              [(10,257,94),(66,227,96),(101,169,60),(109,114,-29),(100,60,-60),(96,0,-68)],
              [(10,273,58),(69,246,69),(105,186,33),(111,118,-42),(106,62,-68),(100,0,-76)],
              [(9,278,10),(69,255,23),(109,192,-4),(112,123,-60),(108,64,-79),(102,0,-87)],
              [(6,276,-37),(64,254,-29),(103,203,-55),(106,137,-87),(101,67,-98),(95,0,-99)],
              [(4,267,-64),(50,248,-81),(81,205,-96),(83,139,-116),(79,70,-116),(75,0,-112)],
              [(3,264,-74),(29,237,-109),(45,199,-127),(46,145,-138),(43,73,-133),(42,0,-126)]]
        @lru_cache(None)
        def arc(v):
            return [spline(g,v) for g in controls]
        def point(u,v):
            t=min(1,v*1.07)
            # Drift the grooves together near the ear, taper them into the part.
            phase=u*14+.18*sin(u*23+s)+.42*sin(9*u+4*t)*sin(pi*u)
            w=u+.016*sin(phase*.93+5*t)*sin(pi*u)*sin(pi*t)
            x,y,z=spline(arc(t),w)
            q=smooth(t*6)*smooth((1-u)*9)
            a=pi*(.08+.92*u)
            groove=bell(sin(pi*phase)/.45)
            r=(1.15-2.0*groove+.7*cos(phase*3.1))*q
            r-=smooth((v-.94)/.06)*(8+3*sin(phase*2.2))
            y+=q*(7*bell((t-.123)/.125)*sin(pi*u)+r*(1-t)**2)
            y+=q*t**6*(1.5*sin(phase*1.76)+1.3*groove+.72*sin(phase*4.7))
            y+=smooth((v-.94)/.06)*4
            return pt(x+s*r*sin(a),y,z+r*cos(a))
        def weight(x,y,z):
            return blend('Head','TipL' if s>0 else 'TipR',sat((1270-y)/152)*smooth(abs(x)/82))
        n,m=80,39
        start=len(meshes['Hair'][0]) if 'Hair' in meshes else 0
        grid('Hair',n,m,point,weight,'422c26',lambda u,v:(u*5.5,v),reverse=s>0)
        p,no,uv,c,j,b,idx=meshes['Hair']
        for i in range(start,len(p)):
            u,v=uv[i]; u/=5.5
            phase=u*14+.18*sin(u*23+s)+.42*sin(9*u+4*min(1,v*1.07))*sin(pi*u)
            shade=(.48+.49*smooth(v*8)+.13*v)*(1-.32*bell(sin(pi*phase)/.48)+.055*sin(3*phase))
            c[i]=col('432e27')*shade*(.54+.46*smooth(u*15))*(1-.6*smooth((v-.93)/.06))
        # Restrained loose edge hairs, endpoints buried in their parent lock.
        for k,(u,v0,v1) in enumerate([(.025,.05,.55),(.24,.04,.42),(.32,.18,.98),(.59,.07,.39),(.72,.6,.96),(.087,.36,.97)]):
            path=[]
            for i in range(11):
                f=i/10
                x,y,z=point(u+.017*sin(f*4+k),mix(v0,v1,f))
                r=sin(f*pi)*4.5-1
                path.append((x+s*r*sin(u*pi),y+r*(1-v1),z+r*cos(u*pi),.11+.56*sin(pi*f)))
            line('Hair',path,weight,'38251f',3,14)
        if tucked:
            line('Hair',[(*pt(x,y,z),r) for x,y,z,r in [(84,158,74,4),(94,139,56,6),(98,112,38,4),(98,94,33,1.8),(96,87,32,.1)]],'Head','402921',6,14)
            for i in range(n,(n+1)*(m+1),n+1):
                avg=no[i]+no[i+start]
                no[i]=no[i+start]=avg/max(1e-6,np.linalg.norm(avg))
