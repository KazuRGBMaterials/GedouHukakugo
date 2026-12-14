// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.
(function(g){'use strict';const key='gedou.shakudo.editor.v1.6.4',previewKey='gedou.shakudo.editor.v1.6.9.preview',copy=x=>JSON.parse(JSON.stringify(x));
function validate(p){
if(!p||p.schema!=='gedou.shakudo.scenario'||p.version!==1)throw Error('灼道シナリオJSON形式 v1 が必要です');
const good=(s,n=10000)=>typeof s==='string'&&s.length<=n&&!/[<>\u0000]/.test(s);
if(!good(p.name,150)||!Array.isArray(p.chapters)||p.chapters.length!==15)throw Error('名前・章数（15章）を確認してください');
let count=0;const chapters=p.chapters.map((c,j)=>{
if(!c||c.id!==j||![c.title,c.english,c.location].every(s=>good(s,200))||!Array.isArray(c.rows)||!c.rows.length||c.rows.length>3000)throw Error('第'+j+'章の構造が不正');
const rows=c.rows.map((r,i)=>{
const fail=()=>{throw Error('第'+j+'章 '+(i+1)+'行の形式が不正')};
if(!r||!good(r.text)||!r.text.trim()||/[\r\n]/.test(r.text))fail();
const text=r.text,parts=text.slice(1).split('｜'),k=text[0];
if(k==='%'){if(!['%記憶','%レイン'].includes(text))fail();}
else if(k==='!'){const [,hp,party,num,mode,span]=parts;const n=Number(num),h=Number(hp),names=party?.split(',');
if(parts.length<4||parts.length>6||!parts[0]||!Number.isInteger(h)||h<1||h>100000||!names?.length||names.length>4||names.some(x=>!x.trim())||!Number.isInteger(n)||n<1||n>6||n>4&&mode!=='six'||mode&&!['six','cage','hellor','last'].includes(mode)||span&&(!['1','2','3'].includes(span)||n!==1))fail();}
else if(k==='@'){if(parts.length<3||!parts[0]||!parts[1]||!parts[2])fail();}
else if(k==='?'){if(parts.length<3||parts.length>17||parts.length%2!==1||parts.some(x=>!x))fail();}
else if(k==='+'){if(parts.length!==2||!parts[0])fail();}
else if(!text.includes('｜')||!text.split('｜')[0])fail();
const origin=r.origin==null?null:r.origin;if(origin!==null&&(!Number.isInteger(origin)||origin<0||origin>10000))fail();
const cast=r.cast==null?null:r.cast;if(cast!==null&&(!Array.isArray(cast)||cast.length>20||cast.some(x=>!good(x,80))))fail();
const direction=g.GedouDirection.normalize('@!?+%'.includes(k)?null:r.direction);count++;return {text,origin,cast,direction};});return {id:j,title:c.title,english:c.english,location:c.location,rows};});
if(count>12000)throw Error('イベント数が上限を超えました');
return {schema:'gedou.shakudo.scenario',version:1,base:String(p.base||'unknown').slice(0,80),name:p.name,chapters};
}
g.GedouScenario={key,previewKey,validate,copy};})(window);