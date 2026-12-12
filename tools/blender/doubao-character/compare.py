"""Print sheets from actual lab captures. Keep the official still outside runtime assets."""
from pathlib import Path
from PIL import Image,ImageDraw
import sys
base=Path(__file__).resolve().parents[3]
shots=base/'shots/doubao-character'
if 'audit' in sys.argv:
    names=['idle','walk','read_sit','sit_sofa','warm_hands','startle','drink','eat','adjust_scarf','pickup','take_scarf','take_scarf']+['walk']*5
    views=[0,62,37,92,115,172,-50,30,-19,-82,40,90,0,-62,-125,180,119]
    for label,seq,cols in [('walk',[12,1,16,15,14,13],3),('poses',range(12),4)]:
        sheet=Image.new('RGB',(cols*360,len(seq)//cols*420),'#eeeae2')
        pen=ImageDraw.Draw(sheet)
        for i,k in enumerate(seq):
            tile=Image.open(shots/f'r2-a{k}.png').convert('RGB')
            x,y=i%cols*360,i//cols*420
            sheet.paste(tile.crop((40,0,580,600)).resize((356,396),Image.Resampling.LANCZOS),(x,y))
            pen.text((x+14,y+399),f'{names[k]}   {views[k]} deg',fill='#332722')
        sheet.save(shots/f'{label}-r2.png')
elif 'poses' in sys.argv:
    grid=Image.new('RGB',(4*365,3*350),'#eeeae2')
    draw=ImageDraw.Draw(grid)
    for i,photo in enumerate(sorted(shots.glob('pose-*.png'))):
        tile=Image.open(photo).convert('RGB')
        x,y=i%4*365,i//4*350
        grid.paste(tile.crop((10,0,630,570)).resize((359,320),Image.Resampling.LANCZOS),(x,y))
        draw.text((x+14,y+325),photo.stem[5:],fill='#332722')
    grid.save(shots/'poses.png')
else:
    official=Image.open(base/'docs/brand/ref/doubao-official-crop.jpg').convert('RGB')
    official=official.crop((17,102,519,1147))
    suffix='-r2' if 'r2' in sys.argv else ''
    full=Image.open(shots/f'match{suffix}.png').convert('RGB')
    # Equivalent sole-to-crown heights; no change to either silhouette.
    x,y=full.size
    h=round(y*.934)
    w=round(h*502/1045)
    cx=x//2
    full=full.crop((cx-w//2,(y-h)//2,cx-w//2+w,(y-h)//2+h))
    out=Image.new('RGB',(1010,1045),'#efe9df')
    out.paste(official)
    out.paste(full.resize((502,1045),Image.Resampling.LANCZOS),(508,0))
    out.save(shots/f'compare{suffix}.png')
