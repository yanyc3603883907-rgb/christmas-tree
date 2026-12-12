"""Tileable sheet roughness + signed normal RG. B contains dirt and water trails."""
import bpy
import numpy as np

def maps(folder):
    rng=np.random.default_rng(260122)
    n=2048
    def noise(h,w):
        values=rng.standard_normal((h,w),dtype='f')
        for size,axis in ((w,1),(h,0)):
            if size==n: continue
            a=np.arange(n,dtype='f')*size/n
            i=a.astype(int)
            t=(a-i).astype('f')
            t=(t*t*(3-2*t)).reshape((1,n) if axis else (n,1))
            values=(1-t)*values.take(i,axis)+t*values.take((i+1)%size,axis)
        return values
    y,x=np.mgrid[0:n,0:n].astype('f')/n
    brush=noise(n,25)
    speck=noise(n,n)
    mill=noise(40,17)
    wash=np.maximum(0,noise(7,590)-1.1)*(noise(8,6)*.4+1)
    stain=noise(15,125)
    marks=np.zeros_like(x)
    for j in range(58):
        a,b=rng.uniform(.09,.91,2)
        u,v=x-a,y-b
        if j<7:
            # Partial ridged thumb marks in areas that receive handling.
            r=np.sqrt((u*1.55+v*.48)**2+v*v)
            marks+=np.sin(3700*r)*np.maximum(0,1-r*49)*1.38
        else:
            marks+=np.exp(-((u+rng.uniform(-3,3)*v)*2500)**2-(v*83)**2)*rng.uniform(.6,1.9)
    grain=.045*brush+.032*speck+.035*mill+.062*wash+.017*stain+.126*marks
    # Slight flatness variation of the steel. Weld runs at UV v = 0 and 0.5.
    dist=(y+.25)%(.5)-.25
    seam=.28*np.sin(dist*443)*np.exp(-(dist*66)**2)
    arr=np.stack([.5+.018*noise(18,31)+.007*speck+.006*stain,
                  .5+.027*noise(34,22)+.017*brush+.012*speck+seam,
                  .5+grain,np.ones_like(y)],axis=2).clip(0,1)
    for k in (n,n//2):
        im=bpy.data.images.new('rolled',width=k,height=k,alpha=False)
        im.colorspace_settings.name='Non-Color'
        im.pixels.foreach_set(arr.ravel())
        im.file_format='WEBP'
        im.filepath_raw=str(folder/('steel-%s.webp'%k))
        im.save()
        bpy.data.images.remove(im)
        if k==n: arr=arr.reshape(k//2,2,k//2,2,4).mean(axis=(1,3))
