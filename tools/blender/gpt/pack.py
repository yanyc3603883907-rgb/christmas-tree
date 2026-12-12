"""Pack Cycles camera bakes and the requested verification pair."""
from pathlib import Path
from PIL import Image,ImageOps
import sys
root=Path(__file__).resolve().parents[3]
out=root/'public/assets/gpt'
shots=root/'shots/tree-gpt'
if 'poster' in sys.argv:
 room=Image.open(shots/'preview.png').convert('RGB').resize((1688,780),Image.Resampling.LANCZOS)
 room.save(out/'poster.jpg',quality=94,optimize=True)
 ref=Image.open(root/'docs/brand/_frames/openai/BV1CJbc6JExi/sheet_02.jpg').crop((0,540,320,720))
 pair=Image.new('RGB',(1688,475))
 pair.paste(ref.resize((844,475),Image.Resampling.LANCZOS))
 pair.paste(room.resize((844,390),Image.Resampling.LANCZOS),(844,42))
 pair.save(shots/'compare.png')
elif 'review' in sys.argv:
 files=sys.argv[2:]
 pair=Image.new('RGB',(1688,390*((len(files)+1)//2)))
 for i,n in enumerate(files):
  im=ImageOps.contain(Image.open(shots/(n+'.png')),(844,390))
  pair.paste(im,(844*(i%2),390*(i//2)))
 pair.save(shots/'review.jpg',quality=94)
else:
 for n in ['lit','dim','archive','holdout']:
  f=shots/(n+('.png' if n=='holdout' else '.jpg'))
  im=Image.open(f).convert('RGB')
  if n=='holdout':
   # Red/green plate is from the unoccupied studio pass. Add only
   # the blue silhouette of the seated spectator from the archive pass.
   base=shots/'studio-mask.png'
   if base.exists():
    clean=Image.open(base).convert('RGB')
    im=Image.merge('RGB',(*clean.split()[:2],im.getchannel('B').resize(clean.size)))
  for w in [1024,2048]:
   im.resize((w,w*5//8),Image.Resampling.LANCZOS).save(out/(n+str(w)+'.webp'),lossless=n=='holdout',quality=94)
 if not (out/'poster.jpg').exists():ImageOps.fit(Image.open(shots/'lit.jpg'),(1688,780)).save(out/'poster.jpg',quality=85)

