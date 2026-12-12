"""Deterministic periodic material bakes, RG = normal XY, B = roughness, A = local occlusion."""
import numpy as np
from PIL import Image
from pathlib import Path
out=Path(__file__).resolve().parents[3]/'public/assets/doubao-character'
rng=np.random.default_rng(241226)
n=384
y,x=np.mgrid[:n,:n]/n
pi=np.pi
sin,cos=np.sin,np.cos
def noise(w,h):
    p=rng.normal(size=(h,w))
    def interp(q):
        a=(q%1)**2*(3-2*(q%1))
        return q.astype(int),a
    i,u=interp(x*w)
    j,v=interp(y*h)
    return (1-v)*((1-u)*p[j,i]+u*p[j,(i+1)%w])+v*((1-u)*p[(j+1)%h,i]+u*p[(j+1)%h,(i+1)%w])
fine=noise(n,n)
grain=noise(96,96)
def bake(name,h,k,r,ao):
    h=h/(h.std()+1e-5)
    def slope(axis):
        return (np.roll(h,1,axis)-np.roll(h,-1,axis))*k
    dx,dy=slope(1),slope(0)
    length=np.sqrt(1+dx*dx+dy*dy)
    cavity=np.maximum(0,-h*.5)+.13*np.hypot(dx,dy)
    data=np.stack([.5+.5*dx/length,.5+.5*dy/length,r-.032*h+.025*fine,1-ao*cavity],axis=2)
    Image.fromarray(np.uint8(np.clip(data,.06,1)*255+.5)).save(out/(name+'.webp'),lossless=True,method=5)
# Several scales of waviness, with a shared drift down the lock.
u=x+.009*sin(2*pi*y+sin(2*pi*x)*2)+.003*sin(6*pi*y+6*sin(2*pi*x))
base=x
x=u%1
bake('silk',noise(185,3)*.63+noise(68,5)*.38+noise(27,4)*.48+.12*fine,.22,.49,.34)
x=base
a,b=2*pi*x,2*pi*y
def loops(cols,rows):
    t=a*cols+.09*grain
    z=b*rows+.15*grain
    d=np.abs((t+pi)%(2*pi)-pi)
    # Two slanted yarns cross at the bottom of each knitted V.
    return cos(d*1.02-1.52+.98*sin(z))+.38*cos(z-.85*d)+.155*sin(5*d+2*z)+.1*grain+.09*fine
# Stockinette, two interlocking tapered plies per needle, with fine twist.
def stockinette():
    u=x*8+.012*grain+.003*fine
    v=y*10+.016*grain
    d=abs(u%1-.5)
    h=np.full_like(u,-1.)
    for row in (-1,0,1):
        t=(v%1)+row
        w=.36-.23*t+.019*np.sin(t*6)
        r=((d-w)/.148)**2+((t-.47)/.65)**4
        ply=np.sqrt(np.clip(1-r,0,1))-.38*np.minimum(r,2.)
        h=np.maximum(h,ply+.078*sin((d*9+t*4)*2*pi))
    return h+.054*grain+.053*fine
bake('stitch',stockinette(),1.24,.91,.36)
bake('rib',cos(14*a)+.27*cos(28*a)+.33*loops(42,48)+.32*fine,.44,.93,.34)
bake('fleece',loops(36,42)*.46+.67*fine+.62*grain+.31*noise(26,28),.31,.92,.29)
bake('twill',cos(36*(a+b))+.34*cos(a*72)+.27*sin(72*b)+.33*fine+.27*grain,.31,.87,.3)
bake('hide',-.9*abs(noise(28,29))+.27*grain+.12*fine,.23,.62,.18)
bake('rubber',cos(8*b)+.18*grain+.16*fine,.34,.89,.27)
bake('yarn',cos(6*a+3*b)+.28*sin(32*a+16*b)+.24*grain+.2*fine,.48,.92,.38)
