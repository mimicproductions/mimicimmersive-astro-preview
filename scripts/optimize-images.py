"""Rebuild committed responsive WebP derivatives. Requires Pillow; originals are preserved."""
import json
from pathlib import Path
from PIL import Image,ImageOps
root=Path(__file__).resolve().parents[1];public=root/'public';out=public/'optimized';out.mkdir(exist_ok=True);manifest={}
files=sorted([*public.glob('*.png'),*public.glob('media/*.jpg'),*public.glob('motion/*.jpg')])
for path in files:
 if path.name.endswith('-social.jpg'):continue
 image=ImageOps.exif_transpose(Image.open(path)).convert('RGB');w,h=image.size
 if w<480:continue
 key=path.relative_to(public).as_posix();variants=[]
 for width in sorted(set([x for x in [480,800,1280] if x<w]+[min(w,1920)])):
  height=round(h*width/w);dest=out/(path.stem+'-'+str(width)+'.webp');image.resize((width,height),Image.Resampling.LANCZOS).save(dest,'WEBP',quality=84,method=6)
  variants.append({'src':'optimized/'+dest.name,'width':width,'height':height,'bytes':dest.stat().st_size})
 manifest[key]={'width':w,'height':h,'variants':variants}
(root/'src/data/image-variants.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps({'images':len(files),'optimizedSources':len(manifest),'originalBytes':sum(p.stat().st_size for p in files),'variantBytes':sum(p.stat().st_size for p in out.iterdir())}))
