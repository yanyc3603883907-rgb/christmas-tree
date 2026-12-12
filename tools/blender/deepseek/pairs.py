"""Lay out captured frames without changing their exposure, colour or crop."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from sys import argv
root = Path(__file__).resolve().parents[3] / 'shots' / 'tree-deepseek' / 'r2'
prefix = argv[1] if len(argv)>1 else 'p4-'
pairs = {
    '01-sub': ['sub'],
    '02-whale': ['twilight'],
    '03-life': ['jelly','dark'],
    '03a-chain': ['1590'],
    '03b-comb': ['comb'],
    '03c-angler': ['2140'],
    '03d-squid': ['3130'],
    '03e-lantern': ['1070'],
    '04-sonar': ['sonar'],
    '05-sea': ['640','880','midnight']
}
font = ImageFont.truetype('C:/Windows/Fonts/consola.ttf', 22)
for name, scenes in pairs.items():
    result = Image.new('RGB',(2*1266+12,54+len(scenes)*593),(8,13,19))
    draw = ImageDraw.Draw(result)
    for x,label,run in [(0,'01     BEFORE','old-'),(1278,'02     AFTER',prefix)]:
        draw.text((x+14,15),label,font=font,fill='#adbfca')
        for y,scene in enumerate(scenes):
            frame = Image.open(root / (run + scene + '.png'))
            result.paste(frame.resize((1266,585),Image.Resampling.LANCZOS),(x,54+y*593))
    result.save(root/(name+'.png'))
