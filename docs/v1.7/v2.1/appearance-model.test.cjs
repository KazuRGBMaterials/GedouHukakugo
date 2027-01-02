/* Regression test for the production save contract. Run: node save-model.test.cjs */
'use strict';
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const source=name=>readFileSync(require('node:path').join(__dirname,name),'utf8');
const boot=source('two-part-boot.js'),gateSource=source('two-part-gate.js'),direction=source('direction.js'),title=source('two-part-index.html'),story=source('two-part-story.html');
let checks=0;
const check=(condition,label)=>{checks++;assert.ok(condition,label);};
function build(qa=false){
 const location={search:qa?'?qa=1':'',pathname:'/v2.1/two-part-index.html',href:'https://example.test/v2.1/two-part-index.html',origin:'https://example.test'};
 const module={exports:{}};
 new Function('module','location','URLSearchParams',gateSource)(module,location,URLSearchParams);
 const gate=module.exports;
 let state=null;
 const window={location,GedouRainGate:{...gate,configure(...args){state=args;return gate.configure(...args);}}};
 new Function('window',direction)(window);
 const document={baseURI:location.href,currentScript:{hasAttribute:k=>k==='data-save-model-only'},getElementById(){throw Error('Model read UI')},querySelector(){throw Error('Model read UI')}};
 const Forbidden=class{constructor(){throw Error('Model created media')}};
 const storage={getItem(){throw Error('Model accessed storage')}};
 const console={error(e){throw e},warn(){}};
 new Function('window','location','document','Image','Audio','URLSearchParams','URL','localStorage','sessionStorage','performance','matchMedia','console',boot)(window,location,document,Forbidden,Forbidden,URLSearchParams,URL,storage,storage,{now:()=>0},()=>({matches:false}),console);
 check(gate.ready()&&!!state,'title-only build configures gate without UI, media or storage');
 return {gate,data:state[0],rev:state[1],migrate:state[2],limit:state[3],routes:state[4]};
}
function memory(){
 const data=new Map;
 return {data,get length(){return data.size;},key:i=>[...data.keys()][i]??null,getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,String(value)),removeItem:key=>data.delete(key)};
}
const {data:D}=build();
const s=boot;
const helper=s.slice(s.indexOf('function appearanceVersionId('),s.indexOf('window.GedouCharacterAppearanceId='));
const functions=[
 ['const SKILL_MILESTONE=','function patzeCoreTransplanted'],
 ['function mageBeforeScarf','// The bed portrait'],
 ['function rozaCaptivityScene','// Childhood memory'],
 ['function childhoodPlantRecall','const childhoodRainFace='],
 ['function nayutaHasKanzashi','function nayutaTrainingComplete']
].map(([a,b])=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))).join('\n');
const scarfPutOn=D[2].events[4];
const get=new Function('data','scarfPutOn',functions+'\nconst nanashiBattleAt=data[6].events.findIndex(e=>e.startsWith("!ナナシ｜")),nanashiExitAt=data[6].events.indexOf("時系列｜アジトを脱出した後");const nanashiDownAfterBattle=(c,i)=>c===6&&nanashiBattleAt>=0&&i>nanashiBattleAt&&(nanashiExitAt<0||i<nanashiExitAt);\n'+helper+'\nreturn appearanceVersionId;')(D,scarfPutOn);
// Anchors are stable across inserted dialogue; the optional offset tests an adjacent response.
const cases=
[
 [
  "メイジ",
  1,
  "レイン｜立てる？急がなくていいわ。\nまず、身体の反応を確かめましょう。",
  0,
  "mage",
  "メイジ_01"
 ],
 [
  "メイジ",
  1,
  "@ラボ・歩行試験｜メイジ｜医療ベッド,記録端末",
  0,
  "mage",
  "メイジ_02"
 ],
 [
  "メイジ",
  2,
  "レイン｜あなたの中のワームよ。\n膨大な生体エネルギーを変換して、身体の周りに防壁を張るの。",
  0,
  "mage",
  "メイジ_02"
 ],
 [
  "メイジ",
  2,
  "外縁｜メイジは、差し出された赤いマフラーを首に巻いた。",
  0,
  "mage",
  "メイジ_03"
 ],
 [
  "メイジ",
  10,
  "ラボ｜パッツェの残したコアを、メイジの左腕へ組み込んだ。左腕の機能が更新された。",
  0,
  "mage",
  "メイジ_04"
 ],
 [
  "メイジ",
  11,
  "画家｜偉そうな事は言えないが……あなたが今一番に思い描いた人を書くべきだと思います",
  1,
  "mage",
  "メイジ_03"
 ],
 [
  "メイジ",
  11,
  "時系列｜現在　／　ラボ",
  0,
  "mage",
  "メイジ_04"
 ],
 [
  "メイジ",
  13,
  "!六幹部｜32｜メイジ｜6｜six",
  0,
  "mage",
  "メイジ_04"
 ],
 [
  "メイジ",
  13,
  "狭間｜何度も塗り直した絵の色を思い出そうとした。色の名前から先に、ひとつずつ消えていった。",
  0,
  "mage",
  "メイジ_05"
 ],
 [
  "メイジ",
  13,
  "!アルゲノン｜145｜メイジ｜1｜last",
  0,
  "mage",
  "メイジ_06"
 ],
 [
  "メイジ",
  14,
  "荒野｜砂の上に横たわるメイジの傍らに、ローブをまとった人影が膝をついた。そっと砂を払い、その身体を抱き上げた。",
  0,
  "mage",
  "メイジ_06"
 ],
 [
  "レイン",
  8,
  "回想｜幼いレインとジオ。父は、足もとの植物を一緒に見に行った。",
  0,
  "mage",
  "レイン_01"
 ],
 [
  "レイン",
  10,
  "レイン｜……パッツェ？",
  0,
  "mage",
  "レイン_03"
 ],
 [
  "レイン",
  11,
  "地上｜レインは無骨な半人型の兵器に乗り込んでいた。片眼にモノクル状のスカウター。機体から頭部に配線が伸びている。",
  0,
  "rain",
  "レイン_04"
 ],
 [
  "レイン",
  11,
  "時系列｜翌日　／　地上",
  0,
  "rain",
  "レイン_05"
 ],
 [
  "レイン",
  14,
  "地上｜年老いたレインが、ひとりで椅子に座っている。",
  0,
  "rain",
  "レイン_07"
 ],
 [
  "ロザ",
  8,
  "時系列｜一方　／　敵の収容区",
  0,
  "mage",
  "ロザ_01"
 ],
 [
  "ロザ",
  8,
  "収容区｜別の場所。閉ざされた部屋で、問い詰める声が響いた。",
  0,
  "mage",
  "ロザ_02"
 ],
 [
  "ロザ",
  8,
  "ロザ｜助かったよ。今度ばかりは死ぬかと思った",
  0,
  "mage",
  "ロザ_02"
 ],
 [
  "ロザ",
  8,
  "収容区｜どれだけ問い詰められても、居場所を明かさなかった。メイジは床に膝をつき、ロザを抱き起こした。",
  0,
  "mage",
  "ロザ_03"
 ],
 [
  "ロザ",
  8,
  "時系列｜さらに回復した頃　／　居住区",
  0,
  "mage",
  "ロザ_04"
 ],
 [
  "ロザ",
  11,
  "地上｜解析を続けたレインの片眼は充血し、血の涙が頬を伝った。",
  0,
  "rain",
  "ロザ_04"
 ],
 [
  "ロザ",
  11,
  "地上｜ロザは跳躍した。髪が白く変わっていく。",
  0,
  "rain",
  "ロザ_05"
 ],
 [
  "ロザ",
  11,
  "時系列｜翌日　／　地上",
  0,
  "rain",
  "ロザ_06"
 ],
 [
  "ロザ",
  14,
  "時系列｜メイジが帰らないまま、一年が過ぎた",
  0,
  "rain",
  "ロザ_07"
 ],
 [
  "那由多",
  7,
  "ロザ｜よし、俺がとってやる",
  0,
  "mage",
  "那由多_01"
 ],
 [
  "那由多",
  7,
  "街路｜ロザは何度も射的に挑戦した。ようやく簪を手に入れた頃には、ずいぶんお金を使ってしまっていた。",
  0,
  "mage",
  "那由多_02"
 ],
 [
  "那由多",
  11,
  "地上｜修行へ出ていた那由多が、戦線に戻った。",
  0,
  "rain",
  "那由多_03"
 ],
 [
  "那由多",
  11,
  "時系列｜翌日　／　地上",
  0,
  "rain",
  "那由多_04"
 ],
 [
  "那由多",
  14,
  "那由多｜前から決めてたんだけど……\n私、崑崙山に住むわ。",
  0,
  "rain",
  "那由多_05"
 ],
 [
  "ジェシカ",
  9,
  "ジェシカ｜電磁波カ……スマン、アタシハ　動ケナクナル……オ嬢ト　メイジモ　厳シソウダ",
  0,
  "mage",
  "ジェシカ_02"
 ],
 [
  "改造機体",
  9,
  "時系列｜後日　／　敵に捕らえられたジェシカとの再会",
  0,
  "mage",
  "ジェシカ_03"
 ],
 [
  "パッツェ",
  10,
  "@増援の発生源へ｜パッツェ｜残骸,巨体の懐｜逃走",
  0,
  "mage",
  "パッツェ_02"
 ],
 [
  "パッツェ",
  10,
  "戦場｜メイジの手に、小さなコアが残った。",
  0,
  "mage",
  "パッツェ_03"
 ],
 [
  "ヒルダ（幼少期）",
  14,
  "地上｜（無言のアニメーション）",
  0,
  "rain",
  "ヒルダ_01"
 ],
 [
  "ヒルダ",
  14,
  "時系列｜レインの生涯が終わり、長い時が過ぎた",
  0,
  "rain",
  "ヒルダ_02"
 ],
 [
  "ローブの人影",
  14,
  "ローブの人影｜彼がメイジ……",
  0,
  "mage",
  "テイマー_02"
 ],
 [
  "ニナ",
  14,
  "遠景｜ニナが小さな子の手を引いている。",
  0,
  "mage",
  "ニナ_02"
 ]
];
for(const [n,c,anchor,offset,r,x] of cases){const rows=D[c].events,found=rows.indexOf(anchor);assert(found>=0&&rows.lastIndexOf(anchor)===found,anchor);const i=found+offset;assert.equal(get(n,c,i,r),x,JSON.stringify([n,c,anchor,offset,r]));}

const ledger=JSON.parse(source('character-appearance-ledger.json'));
const root=require('node:path').resolve(__dirname,'../../..'); const exists=p=>require('node:fs').existsSync(require('node:path').join(root,p));
for (const [id,v] of Object.entries(ledger.variants)){assert.equal(id,v.id);for(const a of [v.start,v.endExclusive].filter(Boolean)){assert.equal(D[a.chapter].events[a.rowZeroBased],a.text,id+' anchor');}for(const a of v.assets){assert(a.startsWith('docs/')&&!a.includes('..')&&(process.env.GEDOU_SPARSE_QA==='1'||exists(a)),id+' missing asset '+a)}} 
for(const ch of D){const cast=ch.timelineCast;for(const [i,row] of Object.entries(cast)){if(!Array.isArray(row))continue;for(const n of row){let name=n;if(n==='武人')name='グスタフ';const id=get(name,ch.id,Number(i),ch.id===11||ch.id===14?'rain':'mage');assert(ledger.variants[id],id+' missing at '+ch.id+':'+i);}}}
console.log('PASS:',cases.length,'boundary cases,',Object.keys(ledger.variants).length,'ledger IDs, actual cast/asset/anchor references');
