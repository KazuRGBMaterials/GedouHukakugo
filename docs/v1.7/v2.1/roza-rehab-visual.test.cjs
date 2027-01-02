/* Visual-state regression: Roza_03 is never dressed in the captive or combat costume.
   Run from the active version directory: node roza-rehab-visual.test.cjs */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const boot=read('two-part-boot.js'),gateSource=read('two-part-gate.js'),direction=read('direction.js');
const location={search:'',pathname:'/v2.1/two-part-index.html',href:'https://example.test/v2.1/two-part-index.html',origin:'https://example.test'};
const mg={exports:{}};new Function('module','location','URLSearchParams',gateSource)(mg,location,URLSearchParams);const gate=mg.exports;
let configured;const window={location,GedouRainGate:{...gate,configure(...args){configured=args;return gate.configure(...args);}}};
new Function('window',direction)(window);
const doc={baseURI:location.href,currentScript:{hasAttribute:k=>k==='data-save-model-only'},getElementById(){throw Error('Unexpected UI read')}};
const forbidden=class{constructor(){throw Error('Unexpected media construction')}};
const storage={getItem(){throw Error('Unexpected storage read')}}, consoleMock={warn(){},error(e){throw e}};
new Function('window','location','document','Image','Audio','URLSearchParams','URL','localStorage','sessionStorage','performance','matchMedia','console',boot)(window,location,doc,forbidden,forbidden,URLSearchParams,URL,storage,storage,{now:()=>0},()=>({matches:false}),consoleMock);
const data=configured[0];let tests=0;
const eq=(actual,expected,label)=>{tests++;assert.deepEqual(actual,expected,label);};
const cut=(a,b)=>{const start=boot.indexOf(a),end=boot.indexOf(b,start);assert(start>=0&&end>start);return boot.slice(start,end);};
const helpers=cut('const SKILL_MILESTONE=','function patzeCoreTransplanted')+'\n'+cut('function mageBeforeScarf','// The bed portrait')+'\n'+cut('function rozaCaptivityScene','// Childhood memory')+'\n'+cut('function childhoodPlantRecall','const childhoodRainFace=')+'\n'+cut('function nayutaHasKanzashi','function nayutaTrainingComplete');
const appearance=cut('function appearanceVersionId(','window.GedouCharacterAppearanceId=appearanceVersionId;');
const rehab=cut('function rozaRehabPhase','let illustrationGeneration=');
const imageClass=class{constructor(){this.complete=false;this.naturalWidth=0;this.naturalHeight=0;}};
const events=[];
const ctx={save(){},restore(){},drawImage(...a){events.push(a.slice(1));}};
const create=new Function('data','scarfPutOn','window','location','Image','ctx',helpers+'\nconst rainRoute=false;const nanashiDownAfterBattle=()=>false;\n'+appearance+'\nlet mode="dialogue",puppetStart=0;const puppetMotion={matches:false},trackStoryImage=()=>{};\n'+rehab+'\nreturn {phase:rozaRehabPhase,face:rozaRehabFaceSpec,cell:rozaRehabMotionCell,draw:drawRozaRehab,warm:warmRozaRehab,appearance:appearanceVersionId};');
const api=create(data,data[2].events[4],window,location,imageClass,ctx);
const rows=data[8].events;
const at=p=>rows.findIndex(e=>e.startsWith(p));
const start=at('収容区｜どれだけ問い詰められても'),ward=at('時系列｜救出後'),rail=at('療養室｜数週間。手すり'),end=at('時系列｜さらに回復した頃'),step=at('療養室｜手すりにつかまって立つ。');
assert(start>0&&ward>start&&rail>ward&&end>rail&&step>rail&&step<end);
for(const ch of data){
 for(let i=0;i<ch.events.length;i++){
  const target=ch.id===8&&i>=start&&i<end;
  const phase=target?(i<ward?'standing':i<rail?'bed':'rail'):'';
  eq(api.phase(ch.id,i),phase,ch.id+':'+i+' phase');
  const f=api.face(ch.id,i,'','neutral');
  eq(Boolean(f),target,ch.id+':'+i+' dedicated face exists only for phase 03');
  if(f)eq([f.width,f.height,f.x,f.y,f.w,f.h],[704,704,0,0,352,352]);
 }
}
eq(api.face(8,at('ロザ｜……なかなか'),'……なかなか、思うようにいかねえな。','neutral').x,352);
eq(api.face(8,at('ロザ｜そうだな'),'……ありがとな、那由多。','neutral').y,352);
eq(api.face(8,at('ロザ｜ん？なんか言った？'),'ん？なんか言った？','neutral').x,352);
window.GedouPortraitStudio={spec(){return {file:'portraits-rehab.webp',src:'old-coat-atlas'}}};
eq(api.face(8,step,'ありがとう','smile').src,'https://example.test/v2.1/story-assets/portrait-studio/roza-rehab-faces-0103.webp','a stale cached editor atlas cannot restore the coat');
delete window.GedouPortraitStudio;
for(const [phase,row,facing,age,reduced,cell] of [
 ['bed','','',0,false,5],['standing','','',0,false,0],['standing','','W',0,false,1],['standing','','E',0,false,2],
 ['rail',rows[step],'',100,false,3],['rail',rows[step],'',560,false,4],['rail',rows[step],'',1600,false,4],['rail',rows[step],'',0,true,4],['rail','ロザ｜……ありがとう。','',10000,false,3]
])eq(api.cell(phase,row,facing,age,reduced),cell);
eq(api.draw('ロザ',8,start-1,100,150,100,141,'',40),false,'captive phase retains existing art');
eq(api.draw('ロザ',8,start,100,150,100,141,'',40),true,'do not fallback during loading');
eq(events.length,0);
Object.assign(api.warm(),{complete:true,naturalWidth:768,naturalHeight:512});
for(const [i,facing,t,cell] of [[start,'',0,0],[start,'W',0,1],[start,'E',0,2],[ward,'',0,5],[step,'',0,3],[step,'',900,4]]){
 eq(api.draw('ロザ',8,i,100,150,145,141,facing,t),true);
 const [x,y,w,h]=events.at(-1);eq([x,y,w,h],[cell%3*256,Math.floor(cell/3)*256,256,256]);
}
eq(api.draw('ロザ',8,end,100,150,145,141,'',0),false,'normal clothing restored on recovery timecard');
eq(api.draw('レイン',8,step,100,150,145,141,'',0),false);
const drawBranch=boot.indexOf('const dedicated=paired||drawRozaRehab(');assert(drawBranch>=0&&drawBranch<boot.indexOf('drawWhiteRoza(n,x+w/2,soles,w*ratio,spriteH,t)',drawBranch));
assert(boot.indexOf('if(paintGeoDiscovery()||paintRehabHand(t))return;')<drawBranch);
assert(boot.includes("data[8].events[state.i]!=='那由多｜ん……。'||!data[8].events[state.i-1]?.includes('片手を差し出した')"));
const assets=['story-assets/portrait-studio/roza-rehab-faces-0103.webp','story-assets/roza-rehab-motion-0103.webp'];
for(const f of assets){const b=fs.readFileSync(path.join(__dirname,f));assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');tests++;}
console.log('PASS:',tests,'Roza recovery stage, appearance, cell, source and frame checks');
