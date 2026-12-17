import assert from 'node:assert/strict';
import fs from 'node:fs';
const m=JSON.parse(fs.readFileSync(new URL('./sprite-art/manifest.json',import.meta.url)));
const ds='S SE E NE N NW W SW'.split(' ');
assert.equal(Object.keys(m.actors).length,12);
assert(Object.values(m.actors['那由多'].facing).every(f=>f.file==='nayuta-stand.webp'));
let count=0;
for(const [name,a] of Object.entries(m.actors)){
 if(name==='那由多')continue;
 assert.equal(a.displayScale,undefined);
 assert(ds.every(d=>a.facing[d]?.file.includes('-redrawn-')));
 assert(Object.keys(a.actions).length>=8,name);
 assert(Object.values(a.actions).every(c=>c.frames.length===12&&c.frames.every(f=>f.file.includes('-redrawn-'))),name);
 for(const f of new Set([...Object.values(a.facing).map(v=>v.file),...Object.values(a.actions).flatMap(x=>x.frames.map(v=>v.file))]))assert(fs.existsSync(new URL('./sprite-art/'+f,import.meta.url)));
 count+=Object.values(a.actions).filter(x=>!x.aliasOf).length;
}
console.log('11 redrawn sprites, established Nayuta kept, 8 directions each, '+count+' redrawn motion tracks');
