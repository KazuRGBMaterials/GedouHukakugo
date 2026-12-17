import assert from 'node:assert/strict';
import {directionFromVector,spriteActor,spriteAction,createBattleSpriteDeck} from './battle-sprite-deck.js';
const E={x:3,y:0},NE={x:1,y:-1};
assert.equal(directionFromVector(E),'E');
assert.equal(directionFromVector(NE),'NE');
assert.equal(directionFromVector({x:-2,y:1}),'SW');
assert.equal(directionFromVector({x:0,y:0},'N'),'N');
const frame=(file,x=0)=>({file,x,y:0,w:96,h:112,pivotX:48,pivotY:94,ms:60});
const actor={facing:{E:frame('stand.webp'),W:frame('stand.webp',96),NE:frame('stand.webp',192)},actions:{quick:{facing:'E',frames:[frame('attack.webp'),frame('attack.webp',96)]},ko:{facing:'E',frames:[frame('attack.webp',192),frame('attack.webp',288)]}}};
const manifest={schemaVersion:1,actors:{'ロザ':actor,CAGE:{actions:{fire:{facing:'SE',frames:[frame('attack.webp')]}}}},aliases:{'ＣＡＧＥ':'CAGE'}};
assert.equal(spriteActor(manifest,'ＣＡＧＥ').key,'CAGE');
assert.equal(spriteAction(actor,'quick','W'),null);
assert.equal(spriteAction(manifest.actors.CAGE,'fire','E'),null);
assert.equal(spriteAction(manifest.actors.CAGE,'fire','SE').key,'fire');
assert.equal(spriteAction(actor,'down','E').key,'ko');
const flush=()=>new Promise(r=>setImmediate(r));
let now=0, drawCalls=[], fetches=0;const idleJobs=[];const images=[], jobs=new Map(), attrs=(()=>({}))();let raf=0;
const ctx={clearRect(){},drawImage(img,x){drawCalls.push([img.src,x])}};
const canvas={setAttribute(){},getContext:()=>ctx,removeAttribute(){},hidden:true};
const node={append(){},dataset:attrs,isConnected:true,removeAttribute(k){const n=k.replace(/^data-/,'').replace(/-([a-z])/g,(_,c)=>c.toUpperCase());delete this.dataset[n];}};
const doc={createElement:k=>(assert.equal(k,'canvas'),canvas)};
class MockImage{
  set src(v){this.url=v;this.naturalWidth=480;this.naturalHeight=112;images.push(v);queueMicrotask(()=>this.onload())}
  get src(){return this.url}
}
const win={fetch:async()=>{fetches++;return {ok:true,json:async()=>manifest}},Image:MockImage,requestIdleCallback:cb=>idleJobs.push(cb),performance:{now:()=>now},requestAnimationFrame:fn=>{jobs.set(++raf,fn);return raf},cancelAnimationFrame:id=>jobs.delete(id)};
const step=t=>{now=t;const work=[...jobs.values()];jobs.clear();for(const job of work)job();};
const deck=createBattleSpriteDeck(doc,win);
assert.equal(fetches,0);
const a={enabled:true,name:'ロザ',heading:E};
deck.update(node,a);assert.equal(node.dataset.authoredPending,'true');assert.equal(canvas.hidden,true);await flush();await flush();assert.equal(node.dataset.authoredPending,undefined);
assert.equal(fetches,1);assert.equal(images.length,1);assert.equal(node.dataset.authoredDir,'E');
assert.equal(node.dataset.authoredAction,'stand');assert.equal(canvas.hidden,false);assert.equal(idleJobs.length,1);
deck.update(node,{...a,heading:{x:-1,y:0},event:'42',action:'quick'});await flush();
assert.equal(images.length,1);assert.equal(node.dataset.authoredDir,'W');assert.equal(node.dataset.authoredAction,'stand');assert.equal(drawCalls.at(-1)[1],96);
deck.update(node,{...a,heading:NE,event:'43',action:'quick'});assert.equal(node.dataset.authoredDir,'NE');assert.equal(node.dataset.authoredAction,'stand');
idleJobs.shift()();await flush();assert.equal(images.length,2);
deck.update(node,{...a,event:'44',action:'quick'});await flush();
assert.equal(images.length,2);assert.equal(node.dataset.authoredAction,'quick');assert.equal(node.dataset.authoredFrame,'0');assert.equal(drawCalls.at(-1)[1],0);
step(80);assert.equal(node.dataset.authoredFrame,'1');assert.equal(drawCalls.at(-1)[1],96);
step(135);assert.equal(node.dataset.authoredAction,'stand');
deck.update(node,{...a,event:'45',action:'down',down:true,reduced:true});assert.equal(node.dataset.authoredAction,'ko');assert.equal(node.dataset.authoredFrame,'1');
deck.update(node,{enabled:false});assert.equal(canvas.hidden,true);assert.equal(node.dataset.authored,undefined);
console.log('sprite deck: true directions, no mirror, lazy assets, 12-frame clock API, reduced-motion, legacy fallback OK');
