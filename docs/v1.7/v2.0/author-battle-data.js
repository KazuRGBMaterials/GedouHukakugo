/* Data-only campaign battle tuning section. Built-in values remain the fallback. */
(function(g){
 'use strict';
 const names=Object.freeze(['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','ナナシ','ネームレス','ヘルオル','クロイツ','シス','ジェド','モスキ','ヨシト','エマ','キスケ']);
 const attacks=Object.freeze(['quick','heavy','fire','jumpSlash']);
 const labels=Object.freeze({quick:'通常攻撃',heavy:'強打',fire:'赤技',jumpSlash:'空中攻撃'});
 const profiles=Object.freeze({
  メイジ:Object.freeze({fire:'灼紅砲',jumpSlash:'突撃'}),
  レイン:Object.freeze({quick:'速射',heavy:'コアショット',fire:'貫通射撃',jumpSlash:'空中射撃'}),
  ロザ:Object.freeze({quick:'一閃',heavy:'断空斬／瞬命閃',fire:'居合い',jumpSlash:'落月斬'}),
  那由多:Object.freeze({quick:'ビンタ',fire:'狐火／九煉宝燈',jumpSlash:'空中打撃'}),
  パッツェ:Object.freeze({quick:'レーザー（1基）',heavy:'レーザー（3基集中）',fire:'リップルレーザー'}),
  ヘルオル:Object.freeze({quick:'銃撃',heavy:'重兵器',fire:'蹂躙する人知',jumpSlash:'強襲'})
 });
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&(Object.getPrototypeOf(x)===Object.prototype||Object.getPrototypeOf(x)===null);
 const bounded=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
 function checkKeys(obj,keys,label){if(Object.keys(obj).some(k=>!keys.includes(k)))throw Error(label+' に未対応の項目があります。');}
 function validate(x){
  const out={version:1,characters:{}};
  if(x==null)return out;
  if(!obj(x))throw Error('戦闘設定の形式が不正です。');
  checkKeys(x,['version','characters'],'戦闘設定');
  if(x.version!==undefined&&x.version!==1)throw Error('未対応の戦闘設定バージョンです。');
  if(x.characters===undefined)return out;
  if(!obj(x.characters))throw Error('キャラ設定の形式が不正です。');
  for(const [name,row] of Object.entries(x.characters)){
   if(!names.includes(name)||!obj(row))throw Error('未対応のキャラクターまたは設定です。');
   checkKeys(row,['maxHp','damage'],name);
   const saved={},damage={};
   if(row.maxHp!==undefined){
    if(!bounded(row.maxHp,1,9999))throw Error(name+' の最大HPは1〜9999の整数にしてください。');
    saved.maxHp=row.maxHp;
   }
   if(row.damage!==undefined){
    if(!obj(row.damage))throw Error(name+' の技威力の形式が不正です。');
    checkKeys(row.damage,attacks,name+' の技威力');
    for(const [cmd,n] of Object.entries(row.damage)){
     if(!bounded(n,1,300))throw Error(name+' の技威力は1〜300の整数にしてください。');
     damage[cmd]=n;
    }
    if(Object.keys(damage).length)saved.damage=damage;
   }
   if(Object.keys(saved).length)out.characters[name]=saved;
  }
  return out;
 }
 // Values from the campaign encounter's built-in COMMANDS, character-combat.js and originalCharacterCommand.
 // All campaign entries request rozaFast=1. These are weapon power, NOT actual damage after combat modifiers.
 const defaults=Object.freeze({
  general:Object.freeze({quick:12,heavy:24,fire:26,jumpSlash:24}),
  レイン:Object.freeze({quick:11,heavy:28,fire:23,jumpSlash:16}),
  ロザ:Object.freeze({quick:6,heavy:8,fire:9,jumpSlash:16}),
  那由多:Object.freeze({quick:1,heavy:1,fire:66,jumpSlash:1}),
  パッツェ:Object.freeze({quick:9,heavy:16,fire:40,jumpSlash:24})
 });
 function defaultPower(name,cmd){return (defaults[name]||defaults.general)[cmd];}
 function attackLabel(name,cmd){return profiles[name]?.[cmd]||labels[cmd];}
 // Keep the party HP budget nearly unchanged: Roza +10, Rain -5.
 function adjustHP(name,baseline){return baseline+(name==='ロザ'?10:name==='レイン'?-5:0);}
 function defaultHP(name,side,mode){
  if(side==='player'&&mode==='six')return 135;
  if(side==='player'&&mode==='last')return 220;
  return adjustHP(name,side!=='player'?90:name==='メイジ'?135:105);
 }
 g.GedouAuthorBattle=Object.freeze({validate,names,attacks,defaultPower,attackLabel,defaultHP,adjustHP});
})(window);
