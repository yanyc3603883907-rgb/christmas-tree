"""Pillow contact-sheet pairs. Source clock is video time, never lab time."""
from pathlib import Path
import sys
from PIL import Image, ImageOps, ImageDraw, ImageFont
import json

root = Path(__file__).resolve().parents[3]
shots = root / 'shots/spacex-vfx'
ift5, ship = 'BV1dY2BYoEZe', 'BV1VL3u65EBh'
# Seconds read from the yellow stamps, with a separate local effects clock.
frames = {
    'liftoff': (ift5, 45, 7),
    'cloud': (ift5, 39, 4),
    'hotstaging': (ift5, 198, 1.55),
    'reentry': ('BV11Z26YEExk', 80*60, 5),
    'splashdown': (ship, 130, 1.04),
}
font = ImageFont.truetype('consola.ttf', 16)
for phase in sys.argv[1:] or ['before', 'after']:
    r3 = phase == 'r3'
    launch = {
        'day': (ift5, 39, 4),
        'dawn': (ift5, 42, 5.5),
        'night': (ift5, 45, 7),
    }
    for key, (video, sec, lab) in (launch if r3 else frames).items():
        folder = root / 'docs/brand/_frames/spacex' / video
        meta = json.loads((folder / 'meta.json').read_text(encoding='utf-8'))
        n = round((sec-meta['start'])/meta['every'])
        sheet = Image.open(folder / f'sheet_{n//16:02d}.jpg')
        w, h = sheet.width//4, sheet.height//4
        x, y = n%4*w, n//4%4*h
        left = sheet.crop((x, y, x+w, y+h))
        right = Image.open(shots / ('r3' if r3 else '.') / f'{phase}-{key}.png')
        # Keep both edges of the mobile viewport visible for the smoke review.
        width, height = (844, 390) if r3 else (640, 360)
        panel = Image.new('RGB', (2*width+2, height+38), '#101216')
        ref = ImageOps.contain(left, (width,height), Image.Resampling.LANCZOS)
        panel.paste(ref, ((width-ref.width)//2,0))
        panel.paste(ImageOps.fit(right,(width,height),Image.Resampling.LANCZOS),(width+2,0))
        draw = ImageDraw.Draw(panel)
        draw.text((14,height+10), f'{video}   {sec//60:02}:{sec%60:02}', font=font)
        label = key.upper()
        draw.text((width+16,height+10), f'{phase.upper()}   /   {label}   /   LAB {lab:g} s', font=font)
        panel.save(shots / (f'compare-r3-{key}.png' if r3 else f'compare-{key}-{phase}.png'))
