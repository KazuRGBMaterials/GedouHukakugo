#!/usr/bin/env python3
"""Build a compact GitHub Pages artifact from docs without mutating source.
Run from repository root. --dry-run is read-only, --emit-config writes an exclusion proposal outside docs.
The two version subtrees and manifest bytes remain exactly as in source.
Legacy executable entry points become tiny explicit archive notices only.
"""
from __future__ import annotations
import argparse, hashlib, html, json, os, posixpath, re, shutil, sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit
VERSIONS=("v2.0","v2.1")
HARD_LIMIT=999_000_000
ENTRY=("two-part-index.html","two-part-story.html","two-part-encounter.html","two-part-yard.html","two-part-boot.js","field-story-fit.html","practice.html","versus-fit.html","sound-test.html","assets-current.html","live-author.html","lore-compendium.html","asset-cache-register.js","asset-cache-worker.js","asset-cache-manifest.json","offline-pack-manifest.json")
CAT="v1.7/v1.6.54/assets-catalog.json"
GALLERY="v1.7/v1.6.54/assets-gallery.js"
ARCHIVE_ROOT="https://github.com/KazuRGBMaterials/GedouHukakugo"
TEXT_EXT={".html",".htm",".css",".js",".mjs",".json",".b64"}
LITERAL=re.compile(r"(?:\.\.?/){1,5}[A-Za-z0-9_./%+@-]+\.(?:m?js|css|json|png|jpe?g|gif|webp|svg|avif|ico|mp3|wav|ogg|m4a|mp4|webm|midi|woff2?|ttf|b64|txt|md|ps1|cmd)(?=[?&#'\"\x60\s),;<>]|$)",re.I)
IMPORT=re.compile(r"(?m)^\s*(?:import|export)\s+(?:(?:[^;\n]+?)\s+from\s+)?['\"]([^'\"\n]+)['\"]")
CSS_URL=re.compile(r"url\(\s*['\"]?([^'\"\s)]+)")
class BuildError(Exception): pass
def normalize(base:str, ref:str):
    if not isinstance(ref,str) or not ref or ref.startswith(("#","data:","blob:","javascript:","//")): return None
    u=urlsplit(ref)
    if u.scheme or u.netloc:return None
    path=unquote(u.path)
    if not path or "\\" in path or "\0" in path:return None
    if path.startswith("/GedouHukakugo/"): path=path[len("/GedouHukakugo/"):]
    elif path.startswith("/"):return None
    else:path=posixpath.join(base,path)
    p=posixpath.normpath(path)
    if p in ("",".","..") or p.startswith("../") or p.startswith("/"):return None
    return p
def blobsha(path):
    n=path.stat().st_size
    h=hashlib.sha1(b"blob "+str(n).encode()+b"\0")
    with path.open("rb") as f:
        for chunk in iter(lambda:f.read(1<<20),b""):h.update(chunk)
    return h.hexdigest()
def archive_page(path,ref,title="旧版の公開を終了しました",dest="index.html"):
    relative=posixpath.relpath(dest,posixpath.dirname(path) or ".")
    current=posixpath.relpath("index.html",posixpath.dirname(path) or ".")
    fixed=posixpath.relpath("v2.0/index.html",posixpath.dirname(path) or ".")
    link=ARCHIVE_ROOT+"/tree/"+ref
    return ("<!doctype html><html lang='ja'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
     "<title>"+html.escape(title)+"｜外道不覚悟</title><style>body{font-family:sans-serif;color:#eee;background:#131923;max-width:42rem;margin:12vh auto;padding:1.5rem;line-height:1.75}a{color:#90dfff}</style>"
     "<h1>"+html.escape(title)+"</h1><p>旧試作・不採用実装は公開対象から外しました。元のファイルは削除しておらず、GitHubの保存版・Google Drive保管庫に保全されています。</p>"
     "<p><a href='"+html.escape(relative)+"'>対応する現行ページへ</a></p><p><a href='"+html.escape(current)+"'>最新版へ</a>　<a href='"+html.escape(fixed)+"'>固定版 Ver.2.0</a></p>"
     "<p><a href='"+html.escape(link)+"'>ソース保存版（GitHub）</a></p><p>この画面はセーブデータを読み込んだり書き換えたりしません。</p>").encode()
class Refs(HTMLParser):
    def __init__(self,path):super().__init__(convert_charrefs=True);self.base=posixpath.dirname(path);self.required=[];self.optional=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs); opt="data-optional" in a
        if tag=="base" and a.get("href"):
            raw=a["href"]; b=normalize(self.base,raw)
            if b:self.base=b if raw.endswith("/") else posixpath.dirname(b)
            return
        for key in ("src","poster","data-src"):
            if tag not in {"script","img","video","audio","source","iframe","track","embed"}:continue
            p=normalize(self.base,a.get(key))
            if p:(self.optional if opt else self.required).append(p)
        if tag=="link" and any(x in (a.get("rel") or "").split() for x in ("stylesheet","icon","preload","modulepreload","manifest")):
            p=normalize(self.base,a.get("href"))
            if p:(self.optional if opt else self.required).append(p)
def build(args):
    docs=args.source.resolve()
    if not docs.is_dir():raise BuildError("docsがありません: "+str(docs))
    chosen={}; generated={}; warnings=[]; strict={}; groups=Counter()
    def fp(p):
        q=(docs/PurePosixPath(p)).resolve()
        try:q.relative_to(docs)
        except ValueError:raise BuildError("docs外を参照: "+p)
        return q
    def keep(p,why,required=True):
        q=fp(p)
        if not q.is_file():
            if required:raise BuildError("必須ファイル不足: "+p+" ("+why+")")
            return False
        chosen.setdefault(p,why);return True
    def subtree(p,why,required=False):
        q=fp(p)
        if not q.is_dir():
            if required:raise BuildError("必須ディレクトリ不足: "+p)
            return
        for x in sorted(q.rglob("*")):
            if x.is_file():keep(x.relative_to(docs).as_posix(),why)
    for p in ("index.html","v2.0/index.html","v2.1/index.html","404.html"):keep(p,"public entry")
    for version in VERSIONS:
        base="v1.7/"+version
        subtree(base,"active release",True)
        for name in ENTRY:keep(base+"/"+name,"entry point")
        for name in ("offline-pack-manifest.json","asset-cache-manifest.json"):
            mf=base+"/"+name
            manifest=json.loads(fp(mf).read_text(encoding="utf-8"))
            for row in manifest["entries"]:
                path=normalize("" if name.startswith("offline") else base,row["path"])
                if not path:raise BuildError("不正manifestパス: "+str(row))
                keep(path,mf)
                expectation=(int(row["size"]),str(row["sha"]))
                if path in strict and strict[path]!=expectation:raise BuildError("manifest間で競合: "+path)
                strict[path]=expectation
    # Current practice catalogue and dynamically loaded user-authored assets.
    subtree("v1.7/user-content","practice public catalogue",True)
    # These are active shared implementations, not immutable old release trees.
    for p in ("assets","battle","shared","editor","studio","next","save-backup","v1.7/assets","v1.7/battle","v1.7/shared","v1.7/next","v1.7/editor","v1.7/studio","v1.7/save-backup"):
        q=fp(p)
        if q.is_dir():
            for x in sorted(q.rglob("*")):
                if not x.is_file():continue
                rel=x.relative_to(docs).as_posix()
                if rel in chosen:continue
                if x.suffix.lower() in {".html",".htm",".md"} or "tests" in x.relative_to(q).parts or x.name.startswith("test-"):continue
                keep(rel,"shared live runtime / tools")
    # Sound Test constructs some effect filenames dynamically. Keep just audio trees.
    for p in ("assets/audio","v1.7/assets/audio"):subtree(p,"dynamic sound test")
    for p in (CAT,GALLERY):keep(p,"asset gallery entry")
    # Gallery's grouped paths are alternatives, not all required. Publish one
    # original per group; chunks require every encoded part. Keep provenance.
    cat=json.loads(fp(CAT).read_text(encoding="utf-8"))
    for item in cat["items"]:
        mode=item["mode"]; paths=item.get("paths") or []
        if mode=="chunks":
            if not item.get("parts"):raise BuildError("分割素材の部品不足: "+item["label"])
            for p in item["parts"]:keep(p,"asset gallery chunks")
        elif mode in {"file","inline"}:
            valid=[p for p in paths if fp(p).is_file()]
            if not valid:raise BuildError("素材図鑑の原本不足: "+item["label"])
            # Preserve the source ordering unless a currently published equivalent
            # already exists. Inline assets must keep the same indexed source.
            canonical=valid[0]  # retain existing catalogue's first actual source unchanged in Jekyll mode
            if args.emit_config and canonical!=paths[0]:raise BuildError('Gallery primary source missing; update source catalogue explicitly: '+str(paths[0]))
            if not args.emit_config and mode=="file":canonical=next((x for x in valid if x in chosen),valid[0])
            keep(canonical,"asset gallery representative")
            item["paths"]=[canonical]+[p for p in paths if p!=canonical]
        else:raise BuildError("未対応素材形式: "+str(mode))
    if CAT in strict:raise BuildError("素材目録はoffline manifestの検証対象なので別の派生目録が必要")
    if not args.emit_config:generated[CAT]=(json.dumps(cat,ensure_ascii=False,separators=(",",":"))+"\n").encode()
    # Preserve every known archive root with a non-executing, tiny notice.
    archives={}
    for root in (docs,docs/"v1.7"):
        for d in root.iterdir():
            if d.is_dir() and re.fullmatch(r"v\d+(?:\.\d+){1,3}",d.name) and d.name not in VERSIONS and d!=docs/"v1.7":
                p=d.relative_to(docs).as_posix()+"/index.html"
                archives[p]="index.html"
    archives.update({
      "field-0.9.5.html":"index.html",
      "v1.7/v1.9/two-part-index.html":"index.html",
      "v1.7/v1.8/two-part-index.html":"index.html",
      "v1.7/v1.6.56/two-part-index.html":"index.html",
      "v1.7/v1.6.54/autofit.html":"index.html",
      "v1.7/v1.6.55/rain-finale.html":"v1.7/v2.1/two-part-index.html",
      "v1.7/v1.6.55/author.html":"v1.7/v2.1/live-author.html",
      "v1.7/v1.6.55/author-stage.html":"v1.7/v2.1/live-author.html",
      "v1.7/studio/index.html":"v1.7/v2.1/live-author.html",
      "v1.7/next/index.html":"v1.7/v2.1/practice.html",
    })
    for version in VERSIONS:
        p="v1.7/"+version+"/assets.html"
        if not fp(p).is_file():archives[p]="v1.7/"+version+"/assets-current.html"
    # Scan exact external dependencies recursively. HTML required tags are strict;
    # JS references use existing files only because bundle strings also encode
    # historical routes, optional variants and dynamically interpolated paths.
    scanned=set()
    while True:
        todo=[p for p in chosen if p not in scanned and Path(p).suffix.lower() in TEXT_EXT]
        if not todo:break
        for p in todo:
            scanned.add(p);q=fp(p)
            if q.stat().st_size>12_000_000 or Path(p).suffix.lower()==".b64" or p.endswith("manifest.json") or p==CAT:continue
            try:s=q.read_text(encoding="utf-8")
            except UnicodeDecodeError:continue
            base=posixpath.dirname(p);bases=[base]
            if p.endswith((".html",".htm")):
                parser=Refs(p);parser.feed(s)
                if parser.base not in bases:bases.insert(0,parser.base)
                for dep in parser.required:
                    if dep in archives and dep not in chosen:
                        # iframe pointing to an explicitly retired page is intentional.
                        continue
                    keep(dep,"HTML required by "+p)
                for dep in parser.optional:
                    if not keep(dep,"HTML optional "+p,False):warnings.append("optional "+p+" -> "+dep)
            if p.endswith((".js",".mjs")):
                for m in IMPORT.finditer(s):
                    ref=m.group(1)
                    if ref.startswith(("./","../")):
                        dep=normalize(base,ref)
                        if dep and not keep(dep,"JS static import "+p,False):warnings.append("import candidate "+p+" -> "+dep)
            refs=[m.group(0) for m in LITERAL.finditer(s)]
            if p.endswith(".css"):refs.extend(m.group(1) for m in CSS_URL.finditer(s))
            if p.startswith("v1.7/v2.") and p.endswith((".js",".mjs")):
                for extra in ("v1.7/v1.6.54","v1.7","v1.7/next/battle"):
                    if extra not in bases:bases.append(extra)
            for ref in set(refs):
                matches=[]
                for b in bases:
                    dep=normalize(b,ref)
                    if dep and fp(dep).is_file():matches.append(dep)
                # Avoid retaining the same historical copy solely because a
                # relative string resolves under several heuristic bases.
                if matches:keep(matches[0],"literal referenced by "+p)
    # Do not overwrite real active/manifest files with notices.
    for path,dest in archives.items():
        if not args.emit_config and path not in chosen:generated[path]=archive_page(path,args.archive_ref,dest=dest)
        if not args.emit_config and dest not in chosen and dest not in generated:raise BuildError("旧版案内の遷移先不足: "+dest)
    # Fallback for other legacy deep page URLs (Pages serves the custom 404).
    if not args.emit_config and "404.html" not in strict:generated["404.html"]=archive_page("404.html",args.archive_ref)
    if not args.emit_config and ".nojekyll" not in chosen:generated[".nojekyll"]=b""
    if (docs/"CNAME").is_file():keep("CNAME","domain configuration")
    if (docs/".nojekyll").is_file():keep(".nojekyll","branch Pages nojekyll")
    # Offline is an integrity-checked cache; stale manifests must fail BEFORE publish.
    for p,(size,sha) in strict.items():
        q=fp(p)
        if q.stat().st_size!=size or blobsha(q)!=sha:raise BuildError("offline/cache manifestのサイズまたはSHA不一致: "+p)
    allpaths=set(chosen)|set(generated)
    sizes={p:len(generated[p]) if p in generated else fp(p).stat().st_size for p in allpaths}
    total=sum(sizes.values())
    for p,size in sizes.items():
        parts=p.split("/")
        group="/".join(parts[:2]) if parts[0]=="v1.7" else parts[0]
        groups[group]+=size
    report={"schema":1,"file_count":len(allpaths),"total_bytes":total,"hard_limit":args.limit,"manifest_verified":len(strict),
       "gallery_items":len(cat["items"]),"archive_notices":max(0,len(generated)-2),"by_prefix":dict(groups.most_common()),
       "files":[{"path":p,"size":sizes[p],"reason":"generated publication metadata" if p in generated else chosen[p]} for p in sorted(allpaths)],
       "warnings":sorted(set(warnings))}
    print(json.dumps({k:v for k,v in report.items() if k not in ("files","warnings")},ensure_ascii=False,indent=2))
    if warnings:print("Optional/import candidate warnings:",len(set(warnings)),file=sys.stderr)
    if args.report:
        args.report.parent.mkdir(parents=True,exist_ok=True)
        args.report.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    if total>=args.limit:raise BuildError("公開容量が上限に達しました。公開は中止: "+str(total))
    if args.emit_config:
        # Jekyll's legacy exclude matcher may be prefix-like, so compress
        # only directories where no retained path shares the raw prefix.
        old=docs/"_config.yml"
        prior=old.read_text(encoding="utf-8") if old.exists() else ""
        other=[line for line in prior.splitlines() if line.strip() and not line.lstrip().startswith(("#","-")) and line.strip()!="exclude:"]
        if other:raise BuildError("既存Jekyll設定にexclude以外の設定があるため自動生成を中止:"+str(other))
        required=set(chosen)
        if ".nojekyll" in required:raise BuildError("Jekyll filtering cannot work with .nojekyll")
        excluded=[]
        def prefix_overlap(p):return any(k.startswith(p) for k in required)
        def visit(q):
            for f in sorted(q.iterdir()):
                rel=f.relative_to(docs).as_posix()
                if rel=="_config.yml":continue
                if f.is_dir():
                    if not prefix_overlap(rel):excluded.append(rel)
                    else:visit(f)
                elif f.is_file() and rel not in required:
                    if prefix_overlap(rel):raise BuildError("Jekyll prefix collision requires an explicit exact path policy: "+rel)
                    excluded.append(rel)
        visit(docs)
        source_files=[p.relative_to(docs).as_posix() for p in docs.rglob("*") if p.is_file() and p.name!="_config.yml"]
        surviving={p for p in source_files if not any(p.startswith(e) for e in excluded)}
        if surviving!=required:
            raise BuildError("Jekyll除外の閉包が一致しません: kept="+str(sorted(surviving-required)[:10])+" missing="+str(sorted(required-surviving)[:10]))
        actual=sum(fp(p).stat().st_size for p in surviving)
        if actual>=args.limit:raise BuildError("Jekyll公開量上限超過")
        current_bytes=sum(fp(p).stat().st_size for p in source_files)
        config="# Only deployment is filtered. Git preserves every archived release.\n# Generated by scripts/build-pages.py; no source file is removed.\n# Full literal prefix safety verified against all published paths.\nexclude:\n"+"".join("  - "+json.dumps(p,ensure_ascii=False)+"\n" for p in excluded)
        target=args.emit_config.resolve()
        if target.is_relative_to(docs):raise BuildError("確認前のdocs直接更新は禁止。別出力先を指定")
        target.parent.mkdir(parents=True,exist_ok=True);target.write_text(config,encoding="utf-8")
        print(json.dumps({"source_bytes":current_bytes,"published_bytes":actual,"removed_from_public_bytes":current_bytes-actual,"exclude_entries":len(excluded),"config":str(target)},ensure_ascii=False))
        return
    if args.dry_run:return
    out=args.output.resolve()
    if out==docs or out.is_relative_to(docs) or docs.is_relative_to(out):raise BuildError("出力先をdocsの外に指定してください")
    if out.exists() and any(out.iterdir()):raise BuildError("既存出力先は空でなければなりません")
    out.mkdir(parents=True,exist_ok=True)
    for p in sorted(allpaths):
        target=out/PurePosixPath(p);target.parent.mkdir(parents=True,exist_ok=True)
        if p in generated:target.write_bytes(generated[p])
        else:shutil.copyfile(fp(p),target)
    actual=sum(p.stat().st_size for p in out.rglob("*") if p.is_file())
    if actual!=total or actual>=args.limit:raise BuildError("ステージング後の容量不一致")
    print("STAGED",out,actual,"bytes")
def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--source",type=Path,default=Path("docs"))
    ap.add_argument("--output",type=Path,default=Path("pages-dist"))
    ap.add_argument("--report",type=Path)
    ap.add_argument("--emit-config",type=Path,help="generate Jekyll exclude YAML outside docs; no source changes")
    mode=ap.add_mutually_exclusive_group();mode.add_argument("--dry-run",action="store_true",default=True);mode.add_argument("--stage",action="store_false",dest="dry_run")
    ap.add_argument("--archive-ref",default="main")
    ap.add_argument("--limit",type=int,default=HARD_LIMIT)
    a=ap.parse_args()
    if not 0<a.limit<=HARD_LIMIT:ap.error("limit must be 1..999000000")
    if not re.fullmatch(r"[A-Za-z0-9_.\\/-]+",a.archive_ref):ap.error("invalid archive ref")
    try:build(a)
    except (BuildError,ValueError,KeyError,OSError) as e:print("PAGES GATE FAILED:",e,file=sys.stderr);return 2
    return 0
if __name__=="__main__":raise SystemExit(main())
