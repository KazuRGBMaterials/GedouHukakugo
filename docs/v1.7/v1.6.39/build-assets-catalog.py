"""Build a manifest from public GitHub Pages docs/ files at a pinned Git commit.
Only asset paths and metadata are written; the catalog never imports or executes asset modules.
Run from the output directory with: python build-assets-catalog.py /path/to/checkout [ref]
"""
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from urllib.parse import quote
from urllib.request import urlopen
import json,re,subprocess,sys
repo=sys.argv[1]
ref=sys.argv[2] if len(sys.argv)>2 else 'HEAD'
def git(*args): return subprocess.check_output(['git','-C',repo,*args])
head=git('rev-parse',ref).decode().strip()
tree=defaultdict(list)
for entry in git('ls-tree','-rz',head,'docs').split(b'\0'):
 if not entry:continue
 header,raw=entry.split(b'\t',1)
 mode,kind,oid=header.decode().split()
 p=raw.decode()
 if kind!='blob' or mode not in ('100644','100755'):continue
 tree[oid].append(p[5:])
img='png webp jpg jpeg svg gif avif'.split()
aud='wav mp3 ogg m4a aac flac opus'.split()
vid='mp4 webm mov'.split()
data='mml mid midi'.split()
kind={k:v for typ,v in [(img,'image'),(aud,'audio'),(vid,'video'),(data,'data')] for k in typ}
def rk(p):
 v=re.search(r'^v1\.7/v1\.6\.(\d+)/',p)
 return (2,int(v[1])) if v else (1,0) if p.startswith('v1.7/') else (0,0)
def paths_for(paths):return sorted(set(paths),key=lambda p:(-rk(p)[0],-rk(p)[1],p))
items=[]
def record(mode,typ,paths,**more):
 paths=paths_for(paths);p=paths[0];label=more.pop('label',p.rsplit('/',1)[-1])
 verdict='rejected' if any(re.search(r'(?:^|[/_. -])(?:rejected|discarded|not-adopted)(?:[/_. -]|$)|没素材|不採用',name,re.I) for name in paths) else 'unjudged'
 if mode=='inline' and any(re.search(r'/event-(mage|rain|roza|nayuta)\.js$',x) for x in paths):verdict='selected'
 items.append(dict(mode=mode,type=typ,paths=paths,label=label,download=more.pop('download',label),verdict=verdict,**more))
chunks=defaultdict(list)
modules=[]
for oid,paths in tree.items():
 direct=defaultdict(list)
 for p in paths:
  ext=p.rsplit('.',1)[-1].lower()
  if ext in kind:direct[kind[ext]].append(p)
  if re.search(r'^v1\.7/user-content/(?:maps|characters)/[^/]+\.json$',p):direct['data'].append(p)
  if re.search(r'/\d+\.b64$',p):chunks[p.rsplit('/',1)[0]].append((int(Path(p).stem),p,oid))
 for typ,p in direct.items():record('file',typ,p)
 m=[p for p in paths if re.search(r'/(?:event-[^/]+|[^/]*(?:art|asset|sprite|portrait|sound|audio|music|cutin|scene)[^/]*)\.js$',p,re.I)]
 if m:modules.append((oid,m))
groups=defaultdict(dict)
for folder,parts in chunks.items():
 parts.sort()
 if [i for i,_,_ in parts]!=list(range(len(parts))):raise ValueError('Incomplete split asset: '+folder)
 groups[tuple(oid for _,_,oid in parts)][folder]=[p for _,p,_ in parts]
for folders in groups.values():
 first=paths_for(folders)[0]
 name=first.rsplit('/',1)[-1]
 record('chunks','image',list(folders),label=name,download=name+'.jpg',parts=folders[first])
allowed=re.compile(rb'data:(image/(?:png|jpeg|webp|gif|avif|svg\+xml)|audio/(?:wav|wave|x-wav|mpeg|ogg|mp4|webm|midi)|video/(?:mp4|webm));base64,([A-Za-z0-9+/=]{32,})',re.I)
def read_module(job):
 oid,m=job
 try: src=git('cat-file','-p',oid) if subprocess.run(['git','-C',repo,'cat-file','-e',oid],env={**__import__('os').environ,'GIT_NO_LAZY_FETCH':'1'},stderr=subprocess.DEVNULL).returncode==0 else None
 except Exception:src=None
 if src is None:
  p=paths_for(m)[0]
  with urlopen('https://raw.githubusercontent.com/KazuRGBMaterials/GedouHukakugo/'+head+'/docs/'+quote(p),timeout=18) as response:src=response.read()
 return m,[(i,x[1].decode(),sha256(x[2]).hexdigest()) for i,x in enumerate(allowed.finditer(src))]
seen=set()
with ThreadPoolExecutor(max_workers=12) as pool:
 for m,embedded in pool.map(read_module,modules):
  for i,mime,code in embedded:
   if code in seen:continue
   seen.add(code)
   p=paths_for(m)[0]
   name=Path(p).stem
   k,ext=mime.split('/',1)
   ext={'jpeg':'jpg','mpeg':'mp3','svg+xml':'svg','x-wav':'wav','wave':'wav'}.get(ext,ext)
   f=f'{name}-{i+1}.{ext}'
   record('inline',k,m,index=i,label=f,download=f)
items.sort(key=lambda a:(a['verdict']!='selected',-rk(a['paths'][0])[0],-rk(a['paths'][0])[1],a['label']))
Path('assets-catalog.json').write_text(json.dumps(dict(source=head,items=items),ensure_ascii=False,separators=(',',':'))+'\n')
from collections import Counter
print('catalog items',len(items),'types',dict(Counter(a['type'] for a in items)),'storage',dict(Counter(a['mode'] for a in items)))
