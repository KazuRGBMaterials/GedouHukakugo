/* Shakudo evacuation-guide contract. Story ledger only; no combat actor. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouEscapeGuide=api;})(globalThis,()=>{
'use strict';
const FEE=300, LIMIT=5, HIRE='escape_guide_hired', USED='escape_guide_separations';
const name='逃し屋', town='居住区', chapter=3;
const rows=Object.freeze({
 [HIRE]:Object.freeze({label:'逃し屋・契約中',type:'switch',defaultValue:false,value:false}),
 [USED]:Object.freeze({label:'逃し屋・はぐれた回数',type:'number',defaultValue:0,value:0})
});
function state(flags){const raw=flags?.entries?.[USED]?.value;
 const used=Number.isInteger(raw)&&raw>=0?Math.min(LIMIT,raw):0;
 return {hired:used<LIMIT&&flags?.entries?.[HIRE]?.value===true,used,remaining:LIMIT-used,available:used<LIMIT,flowers:used<LIMIT};}
function update(flags,flagsApi,next){
 const f=flagsApi?.normalize(flags);if(!f)return null;
 const extra=Object.keys(rows).filter(k=>!f.entries[k]).length;
 if(Object.keys(f.entries).length+extra>256)return null;
 for(const [k,d] of Object.entries(rows)){const old=f.entries[k];if(old&&(old.type!==d.type||old.defaultValue!==d.defaultValue))return null;f.entries[k]={...d};}
 f.entries[HIRE].value=next.hired===true;
 f.entries[USED].value=next.used;
 return f;
}
function hire(progress,scene,c,flagsApi,inventoryApi){
 if(!progress||scene!==town||c!==chapter||!inventoryApi)return {ok:false,reason:'ここでは契約できません。'};
 const before=state(progress.flags);
 if(!before.available)return {ok:false,reason:'逃し屋の姿がありません。'};
 if(before.hired)return {ok:false,reason:'すでに契約中です。'};
 const inventory=inventoryApi.normalize(progress.inventory);
 if(inventory.credits<FEE)return {ok:false,reason:'所持金が足りません。'};
 const flags=update(progress.flags,flagsApi,{hired:true,used:before.used});if(!flags)return {ok:false,reason:'記録を保存できません。'};
 return {ok:true,flags,inventory:{...inventory,credits:inventory.credits-FEE},data:state(flags)};
}
function cost(enemyName,enemyHp=0){if(enemyName==='ヘルオル')return 3;if(Number(enemyHp)>=90)return 2;return 1;}
function spend(progress,enemyName,enemyHp,flagsApi){
 if(!progress)return {ok:false,reason:'記録を確認できません。'};
 const s=state(progress.flags),n=cost(enemyName,enemyHp);
 if(!s.hired||s.remaining<n)return {ok:false,reason:'この敵からは逃がせない。'};
 const flags=update(progress.flags,flagsApi,{hired:false,used:s.used+n});
 return flags?{ok:true,flags,data:state(flags),cost:n}:{ok:false,reason:'記録を保存できません。'};
}
function boundary(p,cols,rows){return !!p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.y>=0&&p.x<cols&&p.y<rows&&(p.x===0||p.y===0||p.x===cols-1||p.y===rows-1);}
function canEscape({point,cols,rows,hostiles,guide,enemyName,enemyHp}={}){
 const edge=boundary(point,cols,rows);
 if(!edge)return {ok:false,edge:false,assisted:false,reason:'盤面の端まで移動してから離脱してください。'};
 const safe=(hostiles||[]).every(e=>Number.isFinite(e.distance)&&Number.isFinite(e.range)&&e.distance>e.range);
 if(safe)return {ok:true,edge:true,assisted:false,cost:0};
 const n=cost(enemyName,enemyHp);
 if(guide?.hired&&guide.remaining>=n)return {ok:true,edge:true,assisted:true,cost:n,reason:n>=3?'こいつは高くつきそうだな……？':''};
 return {ok:false,edge:true,assisted:false,reason:'敵の射程外へ出るか、逃し屋を雇ってください。'};
}
const visible=p=>p?.available!==false;
const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function place(scene,c,reserved=[],traps=[],enemies=[]){
 if(scene?.name!==town||c!==chapter||!valid(scene.spawn))return null;
 const w=scene.world,start=scene.spawn;if(!w)return null;
 const clear=(p,r=20)=>p.x>=r&&p.y>=r&&p.x<=w.width-r&&p.y<=w.height-r&&!w.obstacles?.some(o=>o.solid!==false&&p.x+r>o.x&&p.x-r<o.x+o.w&&p.y+r>o.y&&p.y-r<o.y+o.h);
 const queue=[start],seen=new Set([start.x+','+start.y]);
 for(let i=0;i<queue.length&&i<40000;i++)for(const [dx,dy] of [[16,0],[-16,0],[0,16],[0,-16]]){const p=queue[i],q={x:p.x+dx,y:p.y+dy},key=q.x+','+q.y;if(seen.has(key)||!clear(q)||!clear({x:(p.x+q.x)/2,y:(p.y+q.y)/2}))continue;seen.add(key);queue.push(q);}
 const fixed=[...(scene.targets||[]),...(scene.route||[]).map(a=>({x:a[0],y:a[1]})),...reserved,...enemies].filter(valid);
 const zone=scene.toriiSavePoint;
 const pool=queue.filter(p=>clear(p,40)&&d(p,start)>100&&fixed.every(q=>d(p,q)>75)&&(!valid(zone)||d(p,zone)>120)&&traps.every(t=>!valid(t)||d(p,t)>110));
 pool.sort((a,b)=>d(a,start)-d(b,start)||a.y-b.y||a.x-b.x);
 for(const p of pool){
   const grave=[{x:p.x+110,y:p.y},{x:p.x-110,y:p.y},{x:p.x,y:p.y-110},{x:p.x,y:p.y+110}].find(q=>clear(q,38)&&fixed.every(o=>d(q,o)>70)&&(!valid(zone)||d(q,zone)>100)&&traps.every(t=>!valid(t)||d(q,t)>100)&&Array.from({length:7},(_,i)=>({x:p.x+(q.x-p.x)*i/6,y:p.y+(q.y-p.y)*i/6})).every(a=>clear(a)));
   if(grave)return {npc:p,grave};
 }
 return null;
}
function drawGrave(ctx,p,flowers){
 ctx.save();ctx.fillStyle='#17222966';ctx.beginPath();ctx.ellipse(p.x,p.y+8,28,10,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#5b6160';ctx.fillRect(p.x-24,p.y-7,48,16);ctx.fillStyle='#737a76';ctx.beginPath();ctx.roundRect(p.x-17,p.y-48,34,39,4);ctx.fill();ctx.fillStyle='#3f4749';ctx.fillRect(p.x-1,p.y-42,2,25);
 if(flowers){for(let i=0;i<5;i++){const x=p.x-12+i*5,y=p.y-9-(i%2)*4;ctx.strokeStyle='#476c47';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x,p.y+8);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#fbf0d7';ctx.beginPath();ctx.arc(x,y,3.5,0,2*Math.PI);ctx.fill();ctx.fillStyle='#d6ac53';ctx.beginPath();ctx.arc(x,y,1,0,2*Math.PI);ctx.fill();}}
 ctx.fillStyle='#fbe8bb';ctx.strokeStyle='#101525';ctx.textAlign='center';ctx.font='bold 12px system-ui';ctx.lineWidth=2;ctx.strokeText('墓標',p.x,p.y-53);ctx.fillText('墓標',p.x,p.y-53);ctx.restore();
}
return Object.freeze({FEE,LIMIT,HIRE,USED,rows,name,town,chapter,state,hire,cost,spend,boundary,canEscape,visible,place,drawGrave});
});
