import {readFileSync} from 'node:fs';
const base=new URL('../docs/v1.7/v1.6.56/',import.meta.url);
const deps=readFileSync(new URL('battle-deps.js',base),'utf8');
const seen=[];
class FakeImage{
 constructor(){this.complete=false;this.naturalWidth=1672;}
 set src(v){this._src=v;seen.push(v);this.complete=true;this.onload?.();}
 get src(){return this._src;}
}
const lib=new Function('window','location','URL','Image','setTimeout','clearTimeout',deps+';return GedouBattleDeps;')({}, {href:'https://example.test/v1.7/v1.6.56/two-part-encounter.html'},URL,FakeImage,()=>0,()=>{});
await lib.loadCutinAsset('メイジ','rush');await lib.loadCutinAsset('メイジ','fire');await lib.loadCutinAsset('レイン','core');
if(!seen[0].endsWith('/v1.6.56/mage-wear-1226/rush-clean.webp?v=1226'))throw Error('Mage Rush still uses damaged original');
if(!seen[1].endsWith('/v1.6.25/cutin-assets/mage/fire.jpg')||!seen[2].endsWith('/v1.6.56/rain-bun/core.webp'))throw Error('Other cut-ins changed');
for(const route of ['two-part-encounter.html','encounter-fit.html','rain-finale-encounter.html','versus-fit.html']){
 const html=readFileSync(new URL(route,base),'utf8');if(!html.includes('battle-deps.js?v=rushclean1226'))throw Error('old shared dependency in '+route);
}
console.log('Mage clean rush and four shared entry points verified.');
