import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../docs/v1.7/v1.6.56/memory-collection.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../docs/v1.7/v1.6.56/two-part-encounter.html',import.meta.url),'utf8');
const images=[],timers=new Map();let clock=0,progress=[];
class MockImage{complete=false;naturalWidth=0;set src(url){this.url=url;images.push(this)} decode(){return Promise.resolve()}}
const w={},doc={currentScript:{src:"https://test.example/docs/v1.7/v1.6.56/memory-collection.js?v=preload1227"},createElement:tag=>({tag,style:{},dataset:{},classList:{add(){}},setAttribute(){}})};
new Function("window","document","Image","URL","setTimeout","clearTimeout",src)(w,doc,MockImage,URL,(f,ms)=>{timers.set(++clock,{f,ms});return clock;},id=>timers.delete(id));
const a=w.GedouMemoryCollection,urls=a.requiredMemoryUrls();
assert.ok(urls.some(x=>x.includes("dialogue-cast-1655.webp"))&&urls.some(x=>x.includes("rain-bun/dialogue-body.webp"))&&urls.some(x=>x.includes("mei-memory-run.webp"))&&urls.some(x=>x.includes("rain-memory-concern.webp?v=1226")));
assert.equal(new Set(urls).size,urls.length);assert.equal(images.length,0);
const p=a.preload(x=>progress.push(x));assert.equal(a.preloadStatus().pending,urls.length);assert.equal(a.preload(),p);
for(const im of images){if(im.url.includes("dialogue-cast-1655.webp")){im.complete=true;im.onerror();}else{im.complete=true;im.naturalWidth=100;im.onload();}}
const result=await p;assert.equal(result.pending,0);assert.equal(result.failed,1);assert.equal(progress.at(-1).pending,0);assert.equal(timers.size,0);
const mei=a.figure("メイ");assert.match(mei.style.backgroundImage,/mei-memory-run.webp/);assert.equal(a.figure("ロザ").textContent,"ロザ");
assert.ok(html.includes('if(burnFight&&(window.GedouMemoryCollection?.preloadStatus?.().pending??0)>0)return true;'));
assert.ok(html.includes("burningArtPreload?.then(()=>{syncBattleArtNotice();})")&&html.includes("waitingForBattleArt())return;"));
console.log("PASS memory asset preload pending, per-asset progress, fallback text, complete start gate",urls.length);
