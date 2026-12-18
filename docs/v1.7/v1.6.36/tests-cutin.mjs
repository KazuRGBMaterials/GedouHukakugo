import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const s=fs.readFileSync('src/legacy/inline/encounter-4.ts','utf8');
const start=s.indexOf('function selectBattleCutins('),end=s.indexOf('const referenceImages',start);
const select=vm.runInNewContext(s.slice(start,end)+'\nselectBattleCutins;');
const cases=[[[{"from":"player","damage":20,"tick":4,"attack":{"color":"red","id":"fire"}}],{},1],[[{"from":"enemy","damage":20,"tick":4,"attack":{"color":"blue","id":"jumpSlash"}}],{},1],[[{"from":"enemy","damage":0,"tick":4,"attack":{"color":"red","id":"fire"}}],{},0],[[{"from":"player","damage":20,"tick":4,"attack":{"color":"red","id":"fire"},"evading":true}],{},0],[[{"from":"player","damage":20,"tick":4,"attack":{"color":"blue","id":"heavy"}}],{},0],[[{"from":"player","damage":20,"tick":4,"attack":{"color":"red","id":"fire"}},{"from":"player","damage":12,"tick":4,"attack":{"color":"red","id":"fire"}}],{},1],[[{"from":"player","damage":20,"tick":4,"attack":{"color":"red","id":"jumpSlash"}},{"from":"enemy","damage":20,"tick":4,"attack":{"color":"red","id":"fire"}}],{},2],[[{"from":"player","damage":20,"tick":4,"attack":{"color":"blue"}}],{"player":{"commandId":"jumpSlash"}},1],[[{"from":"player","damage":20,"tick":3,"attack":{"color":"red","id":"fire"}}],{},0]];
for(const [hits,p,n] of cases)assert.equal(select(hits,p,4).length,n);
console.log('9 cut-in selection cases passed');
