import {readFileSync} from 'node:fs';
const m=readFileSync(new URL('../docs/v1.7/v1.6.56/memory-collection.js',import.meta.url),'utf8');
function simulate(id){
 const callbacks=[],target={style:{},dataset:{},append(){}},field={dataset:{},classList:{remove(){},add(){}},isConnected:true,querySelector(){return target}},view={querySelector(){return field}};
 const w={matchMedia:()=>({matches:false})};
 new Function('document','window','URL','setTimeout',m)({currentScript:{src:'https://test/v1.6.56/memory-collection.js'}},w,URL,(f,ms)=>callbacks.push([f,ms]));
 const duration=w.GedouMemoryCollection.animate(view,{id});let poses=[[0,target.dataset.pose,target.style.backgroundImage]];
 for(const [f,ms] of callbacks.sort((a,b)=>a[1]-b[1])){f();poses.push([ms,target.dataset.pose,target.style.backgroundImage]);}
 return {duration,poses};
}
const rain=simulate('rain'),roza=simulate('roza');
if(rain.duration!==7020||rain.poses[1][1]!=='concerned'||rain.poses[2][1]!=='concealing-concern'||rain.poses[3][1]!=='resolute'||rain.poses[4][1]!=='wind-0'||rain.poses.at(-1)[0]<6800)throw Error('wrong Rain expression/wind timing');
if(roza.duration!==2870||roza.poses[1][1]!=='eyes-closed-sigh'||roza.poses[2][0]-roza.poses[1][0]<700||roza.poses[3][1]!=='farewell')throw Error('wrong Roza farewell pacing');
console.log('Rain and Roza farewell timing verified.');

const nanashi=simulate('nanashi');if(nanashi.duration!==2820||nanashi.poses[1][1]!=='collapsing'||nanashi.poses[2][1]!=='prone'||nanashi.poses[3][1]!=='ash')throw Error('wrong Nanashi collapse');
const callbacks=[],actors={};for(const name of ['アンジェ','メイ','コロ'])actors[name]={style:{setProperty(k,v){this[k]=v}},dataset:{}};
const field={dataset:{},classList:{remove(){},add(){}},isConnected:true,querySelector(q){return q==='.mem-figure'?actors['アンジェ']:actors[q.match(/data-person="([^"]+)"/)?.[1]]}};
const w={matchMedia:()=>({matches:false})};new Function('document','window','URL','setTimeout',m)({currentScript:{src:'https://test/game/memory-collection.js'}},w,URL,(f,ms)=>callbacks.push([f,ms]));
const dur=w.GedouMemoryCollection.animate({querySelector(){return field}},{id:'ange-mei-koro'});
if(dur!==4220||actors['コロ'].style['--chase-phase']!=='-0.76s'||actors['メイ'].style['--chase-phase']!=='-0.38s'||actors['アンジェ'].style['--chase-phase']!=='0s'||callbacks.length!==102)throw Error('wrong chase order or running frames');
console.log('Nanashi and trio chase timing verified.');

const tachibana=simulate('tachibana');if(tachibana.duration!==2370||tachibana.poses[1][1]!=='eyes-closing'||tachibana.poses[2][1]!=='closed-mouth-smile'||tachibana.poses[3][1]!=='satisfied')throw Error('wrong Tachibana farewell');
console.log('Tachibana smile timing verified.');

const riri=simulate('riri');if(riri.duration!==3420||riri.poses[1][1]!=='hand-to-heart'||riri.poses[2][1]!=='offer-self'||riri.poses[3][1]!=='entrust-rain')throw Error('wrong Riri farewell');console.log('Riri entrusts Rain before fading, timing verified.');
