import assert from 'node:assert/strict';
import fs from 'node:fs';import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const code=read('./mob-art.js');
const location={href:'https://example.com/v1.7/v1.6.31/index.html'};
const window={location};class FakeImage{
 set src(s){this._src=s;this.naturalWidth=768;this.naturalHeight=576;queueMicrotask(()=>this.onload());}
}
vm.runInNewContext(code,{window,document:{currentScript:{src:new URL('./mob-art.js',location.href).href}},Image:FakeImage,URL});
const art=window.GedouMobArt;assert.equal(art.graphics('追手'),null);await new Promise(resolve=>art.whenReady(resolve));
assert.equal(art.kind('追手'),'soldier');assert.equal(art.kind('クリーチャー'),'cyborg');assert.equal(art.kind('研究員'),'civilian');
for(const name of ['メイジ','レイン','ロザ','那由多','ナナシ','ネームレス','ヘルオル'])assert.equal(art.graphics(name),null);
const gfx=art.graphics('追手');assert.equal(gfx.hdMob,true);assert.equal(gfx.layers.cast,'https://example.com/v1.7/v1.6.31/mob-assets/soldier.webp');
const draws=[];const ctx={save(){},restore(){},drawImage(...args){draws.push(args)}};
for(const [i,d] of ['S','SE','E','NE','N','NW','W','SW'].entries()){
 assert(art.draw('追手',d,0,0,0,48,72,ctx));assert.equal(draws[i][1],i%4*192);assert.equal(draws[i][2],Math.floor(i/4)*288);
}
assert.equal(art.draw('メイジ','S',0,0,0,48,72,ctx),false);
assert.equal(art.portrait('追手').transparent,true);
const badWindow={location};class FailImage{set src(s){queueMicrotask(()=>this.onerror());}}
vm.runInNewContext(code,{window:badWindow,document:{currentScript:{src:new URL('./mob-art.js',location.href).href}},Image:FailImage,URL});await new Promise(resolve=>badWindow.GedouMobArt.whenReady(resolve));assert.equal(badWindow.GedouMobArt.graphics('追手'),null);
const boot=read('./boot.js'),prefix=boot.slice(boot.indexOf('const modules={}'),boot.indexOf('// Author correction, Dec 14:'));
const results=vm.runInNewContext(prefix+'\n({data:data[1].events,origin:data[1].origin})',{window,location,URL,TextEncoder,Blob,Image:FakeImage,document:{}});
const walk=results.data.findIndex(e=>e.startsWith('@ラボ・歩行試験｜'));
assert(walk>0);assert.equal(results.data[walk],'@ラボ・歩行試験｜メイジ｜医療ベッド,記録端末');assert(results.data.slice(0,walk).some(e=>e.includes('ベッドに横たわったまま')));assert(results.data.includes('レイン｜……リリ！'));assert(!results.data.some(e=>e.startsWith('蘇生槽｜')));assert.equal(results.origin.length,results.data.length);
const sceneCode=boot.slice(boot.indexOf('// Awakening picture remains'),boot.indexOf('const sprites=new Map();',boot.indexOf('// Awakening picture remains')));
const scenes={};vm.runInNewContext(sceneCode,{data:[null,{events:results.data}],scenes});
assert.equal(scenes['1.1'][0],'awakening');assert.equal(scenes['1.'+(walk-1)][0],'awakening');assert(!scenes['1.'+walk]);
assert(boot.includes("new URL('./story-assets/awakening-bed.webp',location.href)"));
for(const f of ['./mob-assets/soldier.webp','./mob-assets/cyborg.webp','./mob-assets/civilian.webp','./story-assets/awakening-bed.webp'])assert(fs.statSync(new URL(f,import.meta.url)).size>100000);
console.log('8-dir HD mob art, original character protections, asset-load fallback, and real chapter awakening scene/save-index tests passed.');
