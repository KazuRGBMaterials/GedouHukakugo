/* Stock opening sheet and the strict, inert opening project schema. */
(function(global){
 'use strict';
 const movements=[
   [['01',4850],['02',5100],['03',5150],['04',4450],['05',3950],
    ['06',4750],['07',4300],['08',7700],['09',2350],['protect',2500],['rita-geo-reading',2150],['jessica-ange-workbench',2750],['10',2550]],
   [['crash',4650],['11',4050],['12',3800],['12a',3850],['12b',3850],['13',1350],['rita-secret',2250],['15',680],['rita-eye',1650],['14',2200],['nameless-shadows',750],
    ['ambush-charge',1450],['riri-intervenes',1480],['16',1690],['17a',3500],['17b',4900],['18',4700],['19',7750]]
 ];
 const scoreMs=52550;
 const labels={
 '01':'研究所の警告', '02':'始祖とワーム', '03':'学生時代：リタの説明', '04':'ボクシング', '05':'リタを狙うネームレス',
 '06':'被検体のリタ', '07':'取り残されたリタ', '08':'ジオがリタに近づく', '09':'ジオとリタの暮らし',
 protect:'リタを守るジオ', 'protect-scar':'リタを守り、頬に傷を負うジオ', 'rita-geo-reading':'並んで読書するリタとジオ', 'jessica-ange-workbench':'ジオはジェシカを制作し、リタはアンジェを設計', '10':'レインの誕生', crash:'トラックの場面',
 '11':'アルゲノンとヘルオル', '12':'バラード一家が吏理を見つける', '12a':'レインが吏理に飲み物を渡す', '12b':'レインと吏理が外を歩く',
 '13':'シェルターへ迫る影', 'rita-secret':'レインとニナの写真を前に、転移先を選ぶリタ', 'rita-secret-nina':'ニナの写真に印を付けるリタ（旧構図）', 'rita-secret-nina-facing':'リタの側へ向けた写真（旧構図）', 'rita-secret-nina-quarterturn':'写真を約90度回して見るリタ', 'rita-eye-frontal':'ネームレスを正面から見据えるリタ', 'rita-eye':'リタの瞳に映るネームレス', 'ambush-charge':'レインに迫る車とネームレス', 'riri-intervenes':'吏理がレインの危機に気づく','riri-shields-rain':'吏理がレインを押しのけて車からかばう', '14':'リタの葬儀', 'nameless-shadows':'暗躍するネームレス', '15':'ネームレスの顔', '16':'レインをかばって倒れた吏理', '17a':'吏理のコールドスリープ',
 '17b':'那由多とアルゲノン', '18':'現地調査中のレインとジオがワームを発見', 'calamity-council':'因果無き災厄の幹部会議', 'umi-news':'失踪報道を見て拳を握る須藤宇海', '19':'レインとM-AGEの保存装置'
 };
 const added=[{id:'calamity-council',ms:3100},{id:'umi-news',ms:5600}];
 const assetName=id=>id==='jessica-ange-workbench'?'jessica-ange-workbench-coveralls':id==='11'?'11-algenon-light-black':id==='10'?'10-rain-birth-jessica-cradle-polished':id==='16'?'16-rain-outfit-continuity':id==='rita-geo-reading'?'rita-geo-reading-scar':id==='04'?'04-boxing-headgear':id==='03'?'03-academy-extras':id==='08'?'08-rita-creature-mound':id==='18'?'18-field-survey-hats':id==='protect'?'protect-scar':id==='rita-secret'?'rita-secret-nina-quarterturn':id==='rita-eye'?'rita-eye-frontal-reach':id;
 const stock=movements.flatMap((movement,section)=>{
   const weight=movement.reduce((sum,[,ms])=>sum+ms,0);
   const base=movement.map(([id,ms])=>({id,ms:ms*scoreMs/weight}));
   if(section===1){
     // Preserve the music, short beats, discovery and final cut. Recover time only from longer intervening shots.
     const room=s=>['18','19'].includes(s.id)?0:Math.max(0,s.ms-1500);
     const available=base.reduce((sum,s)=>sum+room(s),0),extra=added.reduce((sum,s)=>sum+s.ms,0);
     const last=base.pop();
     for(const s of base)s.ms-=room(s)*extra/available;
     base.push(...added,last);
     // Add the protection beat immediately before the aftermath without moving
     // the music start, M-AGE discovery, or the final lab cut.
     const rescue={id:'riri-shields-rain',ms:1120};
     const donor=new Set(['crash','11','12','12a','12b','14','17a','17b']);
     const availableForRescue=base.reduce((t,s)=>t+(donor.has(s.id)?Math.max(0,s.ms-1450):0),0);
     for(const s of base)if(donor.has(s.id))s.ms-=Math.max(0,s.ms-1450)*rescue.ms/availableForRescue;
     base.splice(base.findIndex(s=>s.id==='16'),0,rescue);

   }
   return base.map(({id,ms})=>Object.freeze({id,asset:'opening-assets/'+assetName(id)+'.webp',ms,label:labels[id]}));
 });
 const assetSet=Object.freeze([...stock.map(s=>s.asset),'opening-assets/protect.webp','opening-assets/rita-secret.webp','opening-assets/rita-secret-nina.webp','opening-assets/rita-eye.webp','opening-assets/rita-secret-nina-facing.webp','opening-assets/rita-eye-close.webp','opening-assets/rita-eye-frontal.webp','opening-assets/18.webp','opening-assets/18-field-survey.webp','opening-assets/03.webp','opening-assets/04.webp','opening-assets/04-boxing-extras.webp','opening-assets/10-rain-birth-jessica.webp','opening-assets/10-rain-birth-jessica-rattle.webp','opening-assets/10-rain-birth-jessica-peek.webp','opening-assets/10-rain-birth-jessica-cradle.webp','opening-assets/16.webp','opening-assets/08.webp','opening-assets/jessica-ange-workbench.webp','opening-assets/11.webp','opening-assets/10.webp','opening-assets/rita-geo-reading.webp']);
 const pathRE=/^opening-assets\/[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}\.webp$/;
 const idRE=/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,31}$/;
 const keys=(x,allowed)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null)&&Object.keys(x).length===allowed.length&&allowed.every(k=>Object.prototype.hasOwnProperty.call(x,k));
 function validate(x){
   if(x===null)return null;
   if(!keys(x,['shots'])||!Array.isArray(x.shots)||x.shots.length<1||x.shots.length>80)throw Error('カットは1〜80枚にしてください。');
   const seen=new Set(); let sum=0;
   const shots=[];
   // for…of also rejects sparse arrays because an empty slot yields undefined.
   for(const s of x.shots){
     const n=shots.length+1;
     if(!keys(s,['id','asset','ms'])||typeof s.id!=='string'||!idRE.test(s.id)||seen.has(s.id))throw Error(n+'枚目の識別子が不正、または重複しています。');
     if(typeof s.asset!=='string'||!pathRE.test(s.asset))throw Error(n+'枚目：opening-assets/ 以下の直接の .webp を指定してください。');
     if(!Number.isSafeInteger(s.ms)||s.ms<250||s.ms>30000)throw Error(n+'枚目の表示時間は0.250〜30.000秒です。');
     seen.add(s.id); sum+=s.ms; shots.push({id:s.id,asset:s.asset,ms:s.ms});
   }
   if(sum>300000)throw Error('オープニング全体は300秒以内にしてください。');
   return {shots};
 }
 function defaults(){
   let total=0,rounded=0;
   return {shots:stock.map(({id,asset,ms})=>{
     total+=ms;
     const next=Math.round(total),duration=next-rounded;
     rounded=next;
     return {id,asset,ms:duration};
   })};
 }
 global.GedouAuthorOpening=Object.freeze({validate,defaults,stockPlan:Object.freeze(stock),labels:Object.freeze(labels),assetSet,assetPathIsValid:s=>typeof s==='string'&&pathRE.test(s),scoreMs:scoreMs*movements.length});
})(typeof window==='undefined'?globalThis:window);
