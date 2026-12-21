"""Fail a build when editorial media is reused anywhere on the website."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote
from collections import defaultdict
import hashlib, json, sys
ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'dist'
PREFIX='/mimicimmersive-astro-preview'
ALIASES=json.loads((ROOT/'scripts/media-aliases.json').read_text())
VARIANTS=json.loads((ROOT/'src/data/image-variants.json').read_text())
ORIGINALS={'/'+v['src']:'/'+key for key,entry in VARIANTS.items() for v in entry['variants']}
VOID={'img','video-source','source','input','br','hr','meta','link','area','base','embed','param','track','wbr','col'}
def identity(src):
    src=src.split('/v1/')[0].split('?')[0]
    u=urlparse(src)
    if u.hostname=='mimicproductions.github.io' or not u.hostname:
        path=unquote(u.path)
        if path.startswith(PREFIX+'/'):path=path[len(PREFIX):]
        return ORIGINALS.get(path,path)
    return ALIASES.get(src,src)
class MediaParser(HTMLParser):
    def __init__(self,page):super().__init__();self.stack=[];self.page=page;self.items=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs);classes=a.get('class','').split();within=any(t=='main' for t,c in self.stack)
        branding=any('partner-logos' in c for t,c in self.stack)
        if within and not branding and tag in ['img','video']:
            src=a.get('src') if tag=='img' else a.get('data-src') or a.get('src')
            if src:self.items.append({'page':self.page,'type':tag,'asset':identity(src),'alt':a.get('alt') or a.get('aria-label','')})
        if tag not in VOID:self.stack.append((tag,classes))
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:self.stack=self.stack[:i];break
    def handle_startendtag(self,tag,attrs):self.handle_starttag(tag,attrs);self.handle_endtag(tag)
items=[]
for file in sorted(DIST.rglob('*.html')):
    p=MediaParser(str(file.relative_to(DIST)));p.feed(file.read_text());items+=p.items
owners=defaultdict(list);byte_owners=defaultdict(list)
for i in items:
    owners[(i['type'],i['asset'])].append(i)
    local=DIST/i['asset'].lstrip('/')
    if i['type']=='img' and i['asset'].startswith('/') and local.is_file():byte_owners[hashlib.sha256(local.read_bytes()).hexdigest()].append(i)
duplicates=[v for v in owners.values() if len(v)>1]
byte_duplicates=[v for v in byte_owners.values() if len(set(i['asset'] for i in v))>1]
missing=[i for i in items if i['asset'].startswith('/') and not (DIST/i['asset'].lstrip('/')).is_file()]
variant_missing=[v['src'] for entry in VARIANTS.values() for v in entry['variants'] if not (DIST/v['src']).is_file()]
if variant_missing:print('Missing responsive variants:',variant_missing);sys.exit(1)
empty_alt=[i for i in items if i['type']=='img' and not i['alt'].strip()]
result={'placements':len(items),'images':sum(i['type']=='img' for i in items),'videos':sum(i['type']=='video' for i in items),'duplicates':duplicates,'identicalFiles':byte_duplicates,'missingFiles':missing,'missingAlt':empty_alt,'placementsByAsset':items,'brandingException':'Shared site branding and partner logos only. Article teasers use text, not reused cover images.'}
(ROOT/'media-review.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if k not in ['placementsByAsset','brandingException']},indent=2))
if duplicates or byte_duplicates or missing or empty_alt:sys.exit(1)
