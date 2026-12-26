// Story character themes are restricted to authored dialogue spans.
import {readFileSync} from 'node:fs';
const boot=readFileSync(new URL('../docs/v1.7/v1.6.56/two-part-boot.js',import.meta.url),'utf8');
const i=boot.indexOf('function selectedMusic()'), source=boot.slice(i,boot.indexOf('// Composition root',i));
const select=new Function('state','mode','rainRoute','data','resolvedMedia','window','startGround',source+';return selectedMusic()');
const data={4:{events:['intro','ロザ｜こっちだ！　早く逃げろ！','battle','ロザ｜怪我がなくてよかった。さあ、早く行ってくれ。','next']},6:{events:['intro','円卓の間｜ヘルオルが那由多に向けて発砲した。','レイン｜されど、空の深さを知る。','ロザ｜煙幕ゥ！','メイジ｜一旦引くぞ。追いつかれたら、私が止める。','next']},7:{events:[]}};
const cue=(c,i,mode='dialogue',bgm='auto')=>select({c,i},mode,false,data,()=>({bgm,volume:42}),{GedouStoryMusic:{cueFor:()=>'normal'}},()=>0);
const expect=(actual,want)=>{if(actual.cue!==want)throw Error('expected '+want+' received '+actual.cue);};
expect(cue(6,0),'normal');expect(cue(6,1),'rainRescue');expect(cue(6,2),'rainRescue');expect(cue(6,3),'rozaHero');expect(cue(6,4),'rozaHero');expect(cue(6,5),'normal');
expect(cue(4,0),'normal');expect(cue(4,1),'rozaHero');expect(cue(4,2,'field'),'normal');expect(cue(4,3),'rozaHero');expect(cue(4,4),'normal');
expect(cue(6,1,'dialogue','mute'),null);expect(cue(6,1,'dialogue','reflection'),'reflection');expect(cue(7,0),'normal');
console.log('14 character music scope checks passed.');
