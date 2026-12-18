import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const changes=[[5,3,"荒野｜レインはすぐに銃を構え、メイジとロザに目配せした。","荒野｜那由多が炎を放とうとした瞬間、レインの銃撃が出鼻をくじいた。レインはメイジとロザに目配せした。"],[5,7,"荒野｜ロザは倒れた妖狐に剣を向けなかった。彼女を見逃し、二人はその場を離れた。","荒野｜ロザは倒れた妖狐に剣を向けなかった。彼女を見逃し、一行はその場を離れた。"],[5,44,"レイン｜大事な話があるの。単刀直入に効くわね。あなた、人を殺したことはあるの？","レイン｜大事な話があるの。単刀直入に聞くわね。あなた、人を殺したことはあるの？"],[6,23,"円卓の間｜那由多の視界。迫った銃弾が、眼前に開いたバリアに弾かれた。","円卓の間｜那由多の視界。迫った銃弾が、眼前に開いたバリアに弾かれた。先に潜入していたレインが、那由多を守っていた。"],[6,27,"円卓の間｜レイン、ロザ、メイジが姿を現した。","アルゲノン｜どうやら客人が来たようだ"],[6,28,"アルゲノン｜どうやら客人が来たようだ","円卓の間｜ロザとメイジが姿を現し、先に入り込んでいたレインと合流した。"],[6,36,"ヘルオル｜空は真っ赤に染めてやるさ。","ヘルオル｜空ごと真っ赤に染めてやるよ"],[8,97,"ラボ｜パッツェの仕草を見ていたロザと那由多は、思わず顔を見合わせた。","ラボ｜パッツェの仕草がメイジやレインに似ていることに気づいたロザと那由多は、思わず顔を見合わせた。ロザは声をひそめた。"],[9,9,"前哨地｜記録の途中、ヘルオルがシントーシュラインを破壊した。","前哨地｜記録の途中、ヘルオルが上空から落下し、シントーシュラインを素手で破壊した。"]];
const castChanges=[[5,7,["メイジ","レイン","ロザ","那由多"]],[6,21,["那由多","ヘルオル","アルゲノン"]],[6,22,["那由多","ヘルオル","アルゲノン"]],[6,23,["レイン","那由多","ヘルオル","アルゲノン"]],[6,24,["レイン","那由多","ヘルオル","アルゲノン"]],[6,25,["レイン","那由多","ヘルオル","アルゲノン"]],[6,26,["レイン","那由多","ヘルオル","アルゲノン"]],[6,27,["レイン","那由多","ヘルオル","アルゲノン"]]];

function story(path){
 const boot=read(path);
 const script=boot.slice(boot.indexOf('const modules={}'),boot.indexOf('// First image-led cuts'));
 const window={location:{href:'https://example.test/v1.7/v1.6.36/index.html'}};
 return JSON.parse(vm.runInNewContext(script+'\nJSON.stringify(data.map(({id,title,events,origin,timelineCast,rev14Index,priorIndex})=>({id,title,events,origin,timelineCast,rev14Index,priorIndex})))',{window,location:window.location,URL,TextEncoder,Blob,Image:class{},document:{}}));
}
for(const p of ['boot.js','src/legacy/boot.ts']){
 const before=story('../v1.6.35/'+p),after=story('./'+p);
 assert.equal(after.length,15);
 assert.equal(after.reduce((n,c)=>n+c.events.length,0),811);
 assert.deepEqual(after.slice(5,10).map(c=>c.events.length),[76,73,48,135,54]);
 for(const [ch,i,old,next] of changes){assert.equal(before[ch].events[i],old);before[ch].events[i]=next;}
 for(const [ch,i,cast] of castChanges)before[ch].timelineCast[i]=cast;
 assert.deepEqual(after,before,'All unmodified events and mapping indices must remain identical');
 const c=after[6];
 assert(!c.timelineCast[22].includes('レイン'));
 assert(c.timelineCast[23].includes('レイン'));
 assert(!c.timelineCast[27].includes('メイジ')&&!c.timelineCast[27].includes('ロザ'));
 assert(c.timelineCast[28].includes('メイジ')&&c.timelineCast[28].includes('ロザ'));
 assert(c.events[27].startsWith('アルゲノン｜'));
 assert(c.events[28].includes('ロザとメイジが姿を現し'));
 assert(c.events[34]==='ヘルオル｜なんだお前……イカれてんな');
 assert(c.events[36]==='ヘルオル｜空ごと真っ赤に染めてやるよ');
 assert(after[7].events[36].startsWith('+那由多・最大火力'));
}
function published(p){const window={};vm.runInNewContext(read(p),{window});return JSON.parse(JSON.stringify(window.GEDOU_PUBLISHED));}
for(const p of ['published.js','src/legacy/published.ts']){
 const before=published('../v1.6.35/'+p),after=published('./'+p);
 for(const [ch,i,old,next] of changes){assert.equal(before.chapters[ch].rows[i].text,old);before.chapters[ch].rows[i].text=next;}
 for(const [ch,i,cast] of castChanges)before.chapters[ch].rows[i].cast=cast;
 assert.deepEqual(after,before);
}
console.log('386 mid-chapter events audited; 811 total retained. Corrected text, cast, and editor parity; non-target rows, origins and save mappings unchanged.');
