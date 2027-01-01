import './rpg-growth.js?v=curriculum0101';
import './field-bounties.js?v=wanted-board-chibi0102';
import './learned-techniques.js?v=curriculum0101';
import './inventory.js?v=curriculum0101';
const GEAR=globalThis.GedouInventory;
const RPG=globalThis.GedouRpgGrowth;
import {campaignChoices,presets,normalize,fresh,loadMaps,saveMaps,authoredMaps,imported,arenaFor} from './versus-arena-maps.js?v=1';
const $=id=>document.getElementById(id);
const clean=x=>JSON.parse(JSON.stringify(x));
const custom=loadMaps();let maps=[],draft=null,growth={},growthTech={},growthGear={gearOwned:{},equipment:{}},learned=[];
const classic={id:'classic',no:0,label:'従来の簡易フィールド'};
function msg(s){$('arena-message').textContent=s;}
function refresh(wanted=$('arena-select').value||campaignChoices[0].id){
 const unique=new Map();for(const m of [classic,...campaignChoices,...presets,...authoredMaps(),...custom])unique.set(m.id,m);maps=[...unique.values()];
 const select=$('arena-select');select.replaceChildren(...maps.filter(x=>x.index!=null).map(x=>new Option('本編｜'+x.label,x.id)),...maps.filter(x=>x.index==null).map(x=>new Option((x.no?'#'+x.no+' ':'')+x.label,x.id)));
 select.value=unique.has(wanted)?wanted:campaignChoices[0].id;
 updatePreview();
}
function updatePreview(){
 const m=maps.find(x=>x.id===$('arena-select').value);
 $('arena-label').textContent=m?(m.no?'#'+m.no+'　':'')+m.label:'';
 $('arena-edit').disabled=!m||m.index!=null||m.id==='classic';
}
function loadDraft(m){draft=clean(m);$('arena-name').value=draft.label;$('arena-w').value=draft.width;$('arena-h').value=draft.height;$('arena-editor').hidden=false;draw();}
function draw(){
 $('arena-id').textContent='#'+draft.no;$('arena-grid').style.gridTemplateColumns='repeat('+draft.width+',minmax(0,1fr))';
 $('arena-grid').replaceChildren(...draft.tiles.flatMap((row,y)=>[...row].map((tile,x)=>{const b=document.createElement('button');b.type='button';b.dataset.wall=String(tile==='#');b.textContent=tile==='#'?'■':'·';b.setAttribute('aria-label',(y+1)+'行 '+(x+1)+'列 '+(tile==='#'?'壁':'床'));b.onclick=()=>{draft.tiles[y]=draft.tiles[y].slice(0,x)+(tile==='#'?'g':'#')+draft.tiles[y].slice(x+1);draw()};return b;})));
}
function failSafe(fn){return async()=>{try{await fn()}catch(e){msg(e.message||String(e));$('growth-message').textContent=e.message||String(e);}}}
$('arena-select').onchange=updatePreview;
$('arena-new').onclick=()=>{loadDraft(fresh());msg('マスをタップして壁と床を切り替えます。')};
$('arena-edit').onclick=()=>{const m=maps.find(x=>x.id===$('arena-select').value);if(m&&m.index==null&&m.id!=='classic'){const persisted=custom.some(x=>x.id===m.id);loadDraft(persisted?m:fresh(m.label+'（コピー）',undefined,m.width,m.height));if(!persisted){draft.tiles=[...m.tiles];draw()}}};
$('arena-resize').onclick=failSafe(()=>{const m=fresh($('arena-name').value,draft.id,+$('arena-w').value,+$('arena-h').value);for(let y=0;y<Math.min(m.height,draft.height);y++)m.tiles[y]=draft.tiles[y].slice(0,m.width).padEnd(m.width,'g');draft=m;draw()});
$('arena-save').onclick=failSafe(()=>{if(!draft)return;const m=normalize({...draft,label:$('arena-name').value});arenaFor(m,['player','enemy']);const next=custom.filter(x=>x.id!==m.id);next.push(m);saveMaps(next);custom.splice(0,custom.length,...next);$('arena-editor').hidden=true;refresh(m.id);msg('マップを保存し、選択しました。')});
$('arena-cancel').onclick=()=>{$('arena-editor').hidden=true;draft=null;};
function dl(data,name){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
$('arena-export').onclick=failSafe(()=>{const m=maps.find(x=>x.id===$('arena-select').value);if(!m||m.index!=null||m.id==='classic')throw Error('作成または取り込んだマップを選択してください');dl(m,'arena-'+m.no+'.json')});
$('arena-import').onchange=failSafe(async()=>{const file=$('arena-import').files[0];if(!file)return;if(file.size>2e6)throw Error('マップJSONが大きすぎます');const incoming=imported(JSON.parse(await file.text()));const next=new Map(custom.map(m=>[m.id,m]));for(const m of incoming){if(m.id==='classic'||campaignChoices.some(x=>x.id===m.id)||presets.some(x=>x.id===m.id))throw Error('既定マップの番号は変更できません');arenaFor(m,['player','enemy']);if(maps.some(x=>x.id!==m.id&&x.no===m.no))throw Error('識別番号が重複しています');next.set(m.id,m);}saveMaps([...next.values()]);custom.splice(0,custom.length,...next.values());refresh(incoming[0].id);$('arena-import').value='';msg(incoming.length+'件のマップを取り込みました。')});
const heroes=['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','アンジェ','メイ'];
function parseGrowth(raw){const o=raw?.heroes||raw?.fieldGrowth?.heroes;if(!o||typeof o!=='object')throw Error('経験値情報が入っていません。本編から読み込むか、成長データJSONを選んでください。');const result={};for(const n of heroes){const x=o[n];if(x!=null){if(!Number.isFinite(x)||x<0||x>1e9)throw Error('経験値が不正です');result[n]=Math.floor(x)}}growthTech=RPG.normalize(raw?.fieldGrowth||raw).techniques;learned=globalThis.GedouLearnedTechniques.sanitize(raw?.bountySkills);const normalizedGear=GEAR.normalize(raw?.inventory||raw);growthGear={gearOwned:normalizedGear.gearOwned,equipment:normalizedGear.equipment,scarfReceived:normalizedGear.scarfReceived,scarfUnlocked:normalizedGear.scarfUnlocked};return result;}
function displayGrowth(){const s=Object.entries(growth).map(([n,x])=>n+' Lv'+RPG.level(x)+' '+x+' EXP').join(' ／ ');$('growth-state').textContent=s||'成長データなし';document.dispatchEvent(new Event('gedou-versus-growth'));}
$('growth-read').onclick=failSafe(()=>{const rec=window.GedouRainGate?.record(localStorage);const slot=$('growth-route').value==='rain'?rec?.rainProgress?.slot:rec?.progress?.slot;if(!slot)throw Error('選択した本編のセーブがありません');const p=$('growth-route').value==='rain'?rec?.rainProgress:rec?.progress;const raw=RPG.read(localStorage,slot,p?.growth);growth=parseGrowth({...raw,inventory:p?.inventory});learned=globalThis.GedouLearnedTechniques.sanitize([...globalThis.GedouBounties.skills(p?.flags),...($('growth-route').value==='rain'?globalThis.GedouBounties.skills(rec?.progress?.flags):[])]);displayGrowth();$('growth-message').textContent='本編の経験値・装備品をコピーしました。装備効果は成長データ使用のマス目戦闘のみ。本編セーブは変更しません。'});
$('growth-import').onchange=failSafe(async()=>{const file=$('growth-import').files[0];if(!file)return;if(file.size>2e6)throw Error('成長データJSONが大きすぎます');growth=parseGrowth(JSON.parse(await file.text()));displayGrowth();$('growth-import').value='';$('growth-message').textContent='成長データを取り込みました。'});
$('growth-export').onclick=()=>dl({schema:'gedou.field-growth',version:2,heroes:growth,techniques:growthTech,...growthGear,bountySkills:learned},'field-growth.json');
$('growth-reset').onclick=()=>{growth={};growthTech={};growthGear={gearOwned:{},equipment:{}};learned=[];displayGrowth();$('growth-message').textContent='成長データの選択を解除しました。'};
refresh();
export function localArena(ids){const selected=maps.find(x=>x.id===$('arena-select').value);if(!selected||selected.id==='classic')return {label:classic.label,no:0,walls:[[310,40,60,88],[310,272,60,88],[145,174,66,52],[469,174,66,52]],width:680,height:400,local:true};return {...arenaFor(selected,ids),local:true};}
export const expFor=name=>growth[name]||0;
export const masteryFor=name=>({...growthTech[name]});
export const learnedFor=name=>learned.filter(id=>id===globalThis.GedouLearnedTechniques.skillFor(name));
export const gearFor=name=>GEAR.gearFor(growthGear,name);
export function refreshArena(){refresh();}
