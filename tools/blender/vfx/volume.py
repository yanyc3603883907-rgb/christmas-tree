"""Bake extinction and two light integrals into a linear 4x4 lookup table.
Run with Python + numpy + Pillow. No Blender runtime or external art required.
"""
from pathlib import Path
import numpy as np
from PIL import Image

out = Path(__file__).resolve().parents[3] / "public/assets/spacex/vfx"
out.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7512)
N = 256
atlas = np.zeros((N*4, N*4, 3), np.uint8)
grid = rng.standard_normal(128**3, dtype=np.float32)


def noise(x, y, z):
    i, j, k = [np.floor(p).astype('i') for p in (x, y, z)]
    f, g, h = [p - v.astype('f') for p, v in zip((x, y, z), (i, j, k))]
    f, g, h = [v*v*(3-2*v) for v in (f, g, h)]
    key = (i + 128*j + 16384*k) % len(grid)

    def layer(d):
        def row(a):
            return (1-f)*grid[(key+a) % len(grid)] + f*grid[(key+a+1) % len(grid)]
        return (1-g)*row(d) + g*row(d+128)
    return layer(0)*(1-h) + layer(16384)*h


Y, X = np.mgrid[-1:1:complex(N), -1:1:complex(N)].astype('f')
for idx in range(16):
    offset = rng.uniform(0, 60, 3).astype('f')
    # An asymmetric loose cluster of rising lobes, domain-warped before integration.
    blobs = rng.uniform(-.41, .41, (20, 3)).astype('f')
    blobs[0] = 0
    size = rng.uniform(.25, .44, 20).astype('f')
    size[0] = .56
    trans = np.ones_like(X)
    result = np.zeros((N, N, 3), 'f')
    for Z in np.linspace(-.93, .93, 52, dtype='f'):
        x, y, z = X*3+offset[0], Y*3+offset[1], np.full_like(X, Z*3+offset[2])
        a = X + .085*noise(x, y, z)
        b = Y + .085*noise(y, z, x)
        c = Z + .085*noise(z, x, y)
        d = np.full_like(X, -1)
        for (i, j, k), r in zip(blobs, size):
            d = np.maximum(d, r - np.sqrt((a-i)**2 + (b-j)**2 + (c-k)**2))
        for freq, amp in ((6, .065), (13, .036), (26, .017), (53, .009)):
            d += amp * noise(a*freq+offset[0], b*freq+offset[1], c*freq+offset[2])
        rho = np.clip((d+.045)*5, 0, 1)*np.clip((.95-X*X-Y*Y)*5, 0, 1)
        sky = np.exp(-rho.cumsum(0)*.043)
        fire = np.exp(-rho.cumsum(1)*.032)
        w = trans * (1-np.exp(-rho*.235))
        result[..., 0] += w
        result[..., 1] += w*sky
        result[..., 2] += w*fire
        trans -= w
    row, col = divmod(idx, 4)
    atlas[row*N:(row+1)*N, col*N:(col+1)*N] = np.clip(result*255, 0, 255)
    print("volume", idx, flush=True)
Image.fromarray(atlas).save(out / "scatter.webp", lossless=True, method=6)
