// Verify shared face erasure in the two episodes containing Patze.
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../docs/v1.7/v1.6.56/memory-collection.js',import.meta.url),'utf8');
const make=()=>({dataset:{},style:{},children:[],classList:{add(){}},append(...nodes){this.children.push(...nodes)},setAttribute(){}});
const document={currentScript:{src:'https://test/game/memory-collection.js'},createElement:make,getElementById:()=>null,head:make()};
const window={};new Function('document','window','URL',source)(document,window,URL);
const walk=n=>[n,...n.children.flatMap(walk)];
const find=(ep,lost)=>walk(window.GedouMemoryCollection.card(ep,{lost})).find(x=>x.dataset.person==='パッツェ');
for(const id of ['ep08','ep10']){if(!find(id,[])||'lost' in find(id,[]).dataset||!('lost' in find(id,['パッツェ']).dataset))throw Error(id+' Patze linkage failed');}
const preview=window.GedouMemoryCollection.preview({id:'patze',lost:['パッツェ']},{lost:[]});
if(!walk(preview).some(x=>x.dataset.person==='パッツェ'))throw Error('missing individual memory');
console.log('Patze person and both episode cards linked.');
