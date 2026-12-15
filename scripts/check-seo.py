import json, re, html
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(); self.metas=[]; self.canonical=None; self.title=''; self.h1=[]; self.jsonld=[]; self.capture=None; self.buffer=''; self.feed(source)
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='meta' and ('name' in a or 'property' in a):
            key='name' if 'name' in a else 'property'
            self.metas.append({key:a[key], 'content':a.get('content','')})
        if tag=='link' and a.get('rel')=='canonical':self.canonical=a.get('href')
        if tag in ['title','h1'] or tag=='script' and a.get('type')=='application/ld+json':self.capture=tag;self.buffer=''
    def handle_data(self,text):
        if self.capture:self.buffer+=text
    def handle_endtag(self,tag):
        if tag!=self.capture:return
        if tag=='title':self.title=self.buffer
        if tag=='h1':self.h1.append(re.sub(r'\s+',' ',self.buffer).strip())
        if tag=='script':self.jsonld.append(json.loads(self.buffer))
        self.capture=None

errors=[]; checked=0
pages={p['slug']:p for p in json.loads((ROOT/'src/data/pages.json').read_text())}
for slug,original in pages.items():
    path=ROOT/'dist'/slug/'index.html'
    if not path.exists():errors.append(f'Missing route: /{slug}');continue
    p=Page(path.read_text());checked+=1
    if p.title!=original['title']:errors.append(f'Title changed: /{slug}')
    if p.canonical!=original.get('canonical'):errors.append(f'Canonical changed: /{slug}')
    for m in original['metas']:
        if m.get('name')=='robots':continue
        if m not in p.metas:errors.append(f'Metadata changed: /{slug}: {m}')
    if {'name':'robots','content':'noindex, nofollow'} not in p.metas:errors.append(f'Preview can be indexed: /{slug}')
    if p.jsonld!=original['jsonld']:errors.append(f'Structured data changed: /{slug}')
    if len(p.h1)!=1:errors.append(f'Expected one H1: /{slug}: {len(p.h1)}')
    original_h1=next((b['text'] for b in original['blocks'] if b['tag']=='h1'),None)
    if original_h1 and p.h1!=[original_h1]:errors.append(f'H1 changed: /{slug}: {p.h1}')
    if slug.startswith('post/'):
        # Preserve the complete article body in the HTML, including all paragraphs and links.
        source=path.read_text()
        for text in re.findall(r'<p\b[^>]*>(.*?)</p>', original['body'], re.S):
            plain=re.sub('<[^>]*>','',text)
            if len(plain)>50 and html.unescape(plain) not in html.unescape(re.sub('<[^>]*>','',source)):
                errors.append(f'Article paragraph missing: /{slug}');break

result={'routesChecked':checked,'articleCount':sum(p.startswith('post/') for p in pages),'categoryCount':sum(p.startswith('blog/categories/') for p in pages),'errors':errors,'passed':not errors}
(ROOT/'seo-check-results.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))
raise SystemExit(1 if errors else 0)
