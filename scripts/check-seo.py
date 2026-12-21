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

# Validate source quality as well as faithful rendering.
titles={}; descriptions={}
for slug, original in pages.items():
    metas={m.get('property',m.get('name')):m.get('content','') for m in original['metas']}
    for label, value, seen in [('title',original['title'],titles),('description',metas.get('description',''),descriptions)]:
        if not value.strip():errors.append(f'Missing {label}: /{slug}')
        elif value in seen:errors.append(f'Duplicate {label}: /{slug} and /{seen[value]}')
        else:seen[value]=slug
    if 'Mimic Minds' in metas.get('twitter:title',''):errors.append(f'Wrong Twitter brand: /{slug}')
    if metas.get('og:image')!=metas.get('twitter:image'):errors.append(f'Social images disagree: /{slug}')
    if metas.get('og:image','').split('?')[0].endswith('.svg'):errors.append(f'SVG social image: /{slug}')
    if slug.startswith('post/'):
        for node in original['jsonld']:
            if node.get('@type') in ['BlogPosting','Article']:
                img=node.get('image');img=img[0] if isinstance(img,list) else img
                url=img.get('url',img.get('contentUrl','')) if isinstance(img,dict) else img
                identity=lambda u: re.sub(r'/v1/.*','',u or '')
                if identity(url)!=identity(metas.get('og:image')):errors.append(f'Article/social image mismatch: /{slug}')
for slug in ['', 'services']:
    if 'mimicminds.com' in json.dumps(pages[slug]['jsonld']):errors.append(f'Wrong structured-data brand: /{slug}')
website_nodes=[n for n in pages['']['jsonld'] if n.get('@type')=='WebSite']
if len(website_nodes)!=1:errors.append('Homepage must define exactly one WebSite')
brand_list=next(n for n in pages['mimicverse']['jsonld'] if n.get('@type')=='ItemList')
if brand_list['numberOfItems']!=27 or len(brand_list['itemListElement'])!=27:errors.append('Mimicverse schema must list all 27 brands')

result={'routesChecked':checked,'articleCount':sum(p.startswith('post/') for p in pages),'categoryCount':sum(p.startswith('blog/categories/') for p in pages),'errors':errors,'passed':not errors}
(ROOT/'seo-check-results.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))
raise SystemExit(1 if errors else 0)
