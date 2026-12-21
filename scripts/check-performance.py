"""Guard the loading fixes that mobile performance audits depend on."""
import json,re
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
ROOT=Path(__file__).resolve().parents[1];DIST=ROOT/'dist';errors=[]
class Page(HTMLParser):
 def __init__(self):super().__init__();self.stack=[];self.fonts=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='link' and a.get('as')=='font':self.fonts.append(a.get('href'))
  if tag=='video':
   if a.get('preload')!='none':errors.append(f'{path}: video must defer preload')
   if 'poster' in a:errors.append(f'{path}: parser-discovered video poster downloads offscreen media')
   if not a.get('data-src') or a.get('src'):errors.append(f'{path}: video must defer its source')
  if tag=='img':
   if 'article-body' in self.stack and a.get('loading')!='lazy':errors.append(f'{path}: article image not lazy in HTML')
   for src in [a.get('src','')]+re.findall(r'(\S+)\s+\d+w',a.get('srcset','')):
    u=urlsplit(src)
    if not u.netloc and u.path:
     local=unquote(u.path).removeprefix('/mimicimmersive-astro-preview/').lstrip('/')
     if not (DIST/local).is_file():errors.append(f'{path}: missing {local}')
   if a.get('srcset') and not a.get('sizes'):errors.append(f'{path}: responsive image missing sizes')
  if tag not in ['img','input','meta','link','br','hr','source','wbr']:self.stack.append(a.get('class',''))
 def handle_endtag(self,tag):
  if tag not in ['img','input','meta','link','br','hr','source','wbr'] and self.stack:self.stack.pop()
files=list(DIST.rglob('*.html'));css=''.join(p.read_text() for p in (DIST/'_astro').glob('*.css'))
for file in files:
 path=file.relative_to(DIST);p=Page();p.feed(file.read_text())
 if len(p.fonts)!=1:errors.append(f'{path}: expected one font preload')
 for font in p.fonts:
  if font.split('/')[-1] not in css:errors.append(f'{path}: font preload differs from stylesheet')
result={'htmlFiles':len(files),'errors':errors,'passed':not errors};print(json.dumps(result,indent=2));raise SystemExit(bool(errors))
