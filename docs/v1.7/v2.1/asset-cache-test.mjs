import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {strict as assert} from 'node:assert';
import {webcrypto,createHash} from 'node:crypto';
const local=new URL('./',import.meta.url);
const coreSource=await readFile(new URL('asset-cache-core.js',local),'utf8');
const offlineSource=await readFile(new URL('offline-pack-core.js',local),'utf8');
const workerSource=await readFile(new URL('asset-cache-worker.js',local),'utf8');
const realOfflineCatalog=JSON.parse(await readFile(new URL('offline-pack-manifest.json',local),'utf8'));
const realCatalog=JSON.parse(await readFile(new URL('asset-cache-manifest.json',local),'utf8'));
let base='https://hosting.example/portable/v1.7/v2.1/';
class MockCache {
 constructor(){this.m=new Map();}
 async put(k,r){this.m.set(typeof k==='string'?k:new URL(k.url||k).href,r.clone());}
 async match(k){return this.m.get(typeof k==='string'?k:new URL(k.url||k).href)?.clone();}
 async keys(){return [...this.m.keys()].map(url=>({url}));}
 async delete(k){return this.m.delete(typeof k==='string'?k:k.url);}
}
const cacheMap=new Map(),caches={open:async name=>{if(!cacheMap.has(name))cacheMap.set(name,new MockCache());return cacheMap.get(name)},delete:async name=>cacheMap.delete(name)};
const makeEntry=(path,data,pack='common')=>({path,size:data.length,sha:createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex'),pack});
const aa=Buffer.from([1,2,3,4,5,6,7,8]),bb=Buffer.from([2,3,4,5,6,7,8,9]),cc=Buffer.from([9,8,7,6,5,4,3,2,1]);
const a=makeEntry('a.webp',aa),alias=makeEntry('../v1.6.54/alias.webp',aa),audio=makeEntry('music.mp3',bb);
let manifest={schema:1,version:'1',packs:[{id:'common',label:'共通'}],entries:[a,alias,audio]};
let net=0, requests=[],online=true,wrong=false;
const fetch=async(input)=>{
 const url=new URL(input.url||input),headers=input.headers;
 requests.push(url);net++;if(!online)throw Error('offline');
 if(url.pathname.endsWith('asset-cache-manifest.json'))return new Response(JSON.stringify(manifest),{headers:{'Content-Type':'application/json'}});
 const entry=manifest.entries.find(e=>new URL(e.path,base).pathname===url.pathname);
 if(!entry)return new Response('unlisted',{status:200});
 const body=wrong?cc:entry.sha===a.sha?aa:entry.sha===audio.sha?bb:cc;
 if(headers?.get('Range'))return new Response(body.slice(0,2),{status:206,headers:{'Content-Range':'bytes 0-1/'+body.length}});
 return new Response(body,{status:200});
};
const events={},self={registration:{scope:base},addEventListener:(n,fn)=>{events[n]=fn},skipWaiting:()=>Promise.resolve(),clients:{claim:()=>Promise.resolve()}};
const ctx=vm.createContext({self,caches,crypto:webcrypto,fetch,URL,Response,Request,Headers,TextEncoder,AbortController,DOMException,Uint8Array,Date,console,setTimeout,clearTimeout,importScripts:(...paths)=>{for(const path of paths){const scripts={'./asset-cache-core.js':coreSource,'./offline-pack-core.js':offlineSource};assert.ok(Object.hasOwn(scripts,path),'unexpected service worker script: '+path);vm.runInContext(scripts[path],ctx);}self.GedouAssetCache=ctx.GedouAssetCache;self.GedouOffline=ctx.GedouOffline;}});
vm.runInContext(workerSource,ctx);
const core=ctx.GedouAssetCache, offlinePack=ctx.GedouOffline;
const check=(name)=>console.log('PASS',name);
assert.equal(core.validateCatalog(realCatalog,base).entries.length,realCatalog.entries.length);
assert.equal(core.validateCatalog(realCatalog,'https://another.host/other/layout/v1.7/v2.1/').entries.length,realCatalog.entries.length);check('manifest validation and alternate host');
assert.equal(await core.gitBlobSHA(aa.buffer.slice(aa.byteOffset,aa.byteOffset+aa.byteLength)),a.sha);check('Git SHA calculation');
async function call(url,range,mode='cors',destination='image',referrer='',method='GET'){
 const wait=[];
 const e={request:{url:new URL(url,base).href,method,mode,destination,referrer,headers:new Headers(range?{'Range':range}:{})},respondWith:p=>{e.response=Promise.resolve(p)},waitUntil:p=>wait.push(Promise.resolve(p))};
 events.fetch(e);
 const r=e.response?await e.response:null;await Promise.all(wait);return r;
}
assert.equal(await call('two-part-story.html',null,'navigate','document'),null);
assert.equal(await call('two-part-boot.js'),null);
assert.equal(await call('https://outside.example/image.webp'),null);check('navigation, code, external origins pass through');
let x=await call('a.webp');assert.deepEqual(new Uint8Array(await x.arrayBuffer()),new Uint8Array(aa));let after=net;
x=await call('../v1.6.54/alias.webp');assert.deepEqual(new Uint8Array(await x.arrayBuffer()),new Uint8Array(aa));assert.equal(net,after);check('cache-first plus content-hash sharing across active paths');
x=await call('unlisted.webp');assert.equal(await x.text(),'unlisted');after=net;await call('unlisted.webp');assert.equal(net,after+1);check('unlisted media remains network-on-demand');
x=await call('music.mp3','bytes=0-1');assert.equal(x.status,206);let c=await caches.open(core.cacheName(base));assert.equal(await c.match(core.assetKey(base,audio)),undefined);check('first uncached streaming range remains network only');
await core.downloadEntry(base,c,audio);after=net;x=await call('music.mp3','bytes=1-3');assert.equal(x.status,206);assert.equal(x.headers.get('Content-Range'),'bytes 1-3/8');assert.deepEqual(new Uint8Array(await x.arrayBuffer()),new Uint8Array(bb.slice(1,4)));assert.equal(net,after);
x=await call('music.mp3','bytes=-2');assert.deepEqual(new Uint8Array(await x.arrayBuffer()),new Uint8Array(bb.slice(-2)));
x=await call('music.mp3','bytes=99-100');assert.equal(x.status,416);check('downloaded MP3 single/suffix/invalid ranges served locally');
const before=net;await core.downloadEntry(base,c,audio);assert.equal(net,before);check('repeated predownload skips cached blobs');
const next=makeEntry('a.webp',cc);manifest={...manifest,version:'2',entries:[next,audio]};let waiting=[];events.message({data:{type:'gedou-media-refresh'},waitUntil:p=>waiting.push(p)});await Promise.all(waiting);
x=await call('a.webp');assert.deepEqual(new Uint8Array(await x.arrayBuffer()),new Uint8Array(cc));assert.equal(requests.at(-1).searchParams.get('_gedou_sha'),next.sha);check('catalog refresh fetches only changed SHA');
const inspect=await core.inspect(base,manifest);assert.equal(inspect.present.size,2);assert.equal(inspect.stale.length,1);assert.equal(await core.removeObsolete(base,manifest),1);assert.ok(await c.match(core.assetKey(base,audio)));check('prune only old content; current content retained');
wrong=true;const mismatched=makeEntry('different.webp',aa);await assert.rejects(()=>core.downloadEntry(base,c,mismatched));check('corrupt/incorrect bytes rejected');
const other=await caches.open('unrelated-game');await other.put('https://hosting.example/keep',new Response('keep'));
await caches.delete(core.cacheName(base));assert.equal(await (await other.match('https://hosting.example/keep')).text(),'keep');check('clear preserves unrelated origin cache');
wrong=false;await core.readCatalog(base);online=false;const offline=await core.readCatalog(base);assert.equal(offline.online,false);assert.equal(offline.data.version,'2');check('stored manifest fallback when offline');
// Offline pack requests must work from immutable, pinned content even if the network is online.
assert.equal(offlinePack.validate(realOfflineCatalog).paths.size,realOfflineCatalog.entries.length);
const offlinePaths=['two-part-index.html','two-part-story.html','two-part-yard.html','two-part-encounter.html','field-story-fit.html'].map(name=>'v1.7/v2.1/'+name);
const pinnedAudio='v1.7/v2.1/fixture.mp3';
const html=Buffer.from('<!doctype html><title>offline</title>');
const pack={schema:1,id:'fixture-pack',timelineRev:99,entries:[...offlinePaths.map(path=>makeEntry(path,html)),makeEntry(pinnedAudio,bb)]};
const pinned=offlinePack.startURL(base,pack.id);
const pinURL=path=>new URL('__offline__/'+pack.id+'/'+path,base).href;
online=true;after=net;
x=await call(pinned,null,'navigate','document');assert.equal(x.status,503);assert.match(await x.text(),/保存版を開けません/);assert.equal(net,after);
await offlinePack.putMeta(base,'complete-'+pack.id,pack);
const pc=await caches.open(offlinePack.packCache(base,pack.id));
await pc.put(offlinePack.blobKey(base,pack.entries[0].sha),new Response(html));
await pc.put(offlinePack.blobKey(base,pack.entries.at(-1).sha),new Response(bb));
x=await call(pinned,null,'navigate','document');assert.equal(x.status,200);assert.equal(x.headers.get('Content-Type'),'text/html; charset=utf-8');assert.match(x.headers.get('Content-Security-Policy'),/connect-src 'self'/);assert.equal(await x.text(),html.toString());
online=false;x=await call(pinURL(pinnedAudio),'bytes=1-3');assert.equal(x.status,206);assert.equal(x.headers.get('Content-Range'),'bytes 1-3/8');assert.deepEqual(new Uint8Array(await x.arrayBuffer()),new Uint8Array(bb.slice(1,4)));
check('offline pack: incomplete navigation, cached HTML with CSP, and audio range');
x=await call(new URL(pinnedAudio,offlinePack.root(base)).href,null,'cors','audio',pinned);assert.deepEqual(new Uint8Array(await x.arrayBuffer()),new Uint8Array(bb));
x=await call(new URL(offlinePaths[1],offlinePack.root(base)).href,null,'navigate','document',pinned);assert.equal(x.status,302);assert.equal(x.headers.get('Location'),pinURL(offlinePaths[1]));
x=await call('https://outside.example/x.webp',null,'cors','image',pinned);assert.equal(x.status,503);
x=await call(pinURL(pinnedAudio),null,'cors','audio','','POST');assert.equal(x.status,405);
x=await call(pinURL('missing.webp'));assert.equal(x.status,503);
assert.equal(net,after);check('offline pack: same-pack routing, no network access, missing and non-GET rejection');
online=true;await offlinePack.remove(base,pack.id);events.message({data:{type:'gedou-offline-refresh'}});
x=await call(pinned,null,'navigate','document');assert.equal(x.status,503);assert.equal(net,after);check('offline pack: removal invalidates worker memoization even online');
console.log('All regression checks passed.');
