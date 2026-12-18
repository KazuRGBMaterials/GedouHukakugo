import assert from 'node:assert/strict';
import fs from 'node:fs';
import {TERRAIN_ASSETS,installTerrainArt} from './terrain-art.js';
const styles=new Map();
function documentMock(fail=false){
 return {documentElement:{dataset:{},style:{setProperty:(k,v)=>styles.set(k,v)}},createElement(tag){
  if(tag==='canvas')return {getContext:()=>null};
  return {naturalWidth:623,set src(value){queueMicrotask(()=>fail?this.onerror():this.onload());}};
 }};
}
for(const [type,uri] of Object.entries(TERRAIN_ASSETS)){
 const file=fs.readFileSync(new URL(uri));assert(file.length>50000);assert.equal(file.subarray(0,4).toString(),'RIFF');assert.equal(file.subarray(8,12).toString(),'WEBP');
}
let doc=documentMock();assert(await installTerrainArt(doc));assert.equal(doc.documentElement.dataset.terrainArt,'hd');assert.equal(styles.size,4);assert(!(await installTerrainArt(doc)));
styles.clear();doc=documentMock(true);assert(!(await installTerrainArt(doc)));assert(!doc.documentElement.dataset.terrainArt);assert.equal(styles.size,0);
console.log('HD terrain assets, async installation, repeat guard, and fail-safe fallback passed.');
