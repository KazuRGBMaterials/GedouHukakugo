import './rpg-growth.js?v=0101';
const RPG=globalThis.GedouRpgGrowth;
// Versus-only strength policy, independent of the story save and UI.
// Source: composed story events at v2.1, two-part-boot.js; encounter HP and hit
// adjustments in two-part-encounter.html. When multiple authored fights exist,
// choose the strongest actual incarnation (not a made-up average).
const entry=(hp,attackMultiplier,source,extra={})=>Object.freeze({hp,attackMultiplier,source,...extra});
export const STORY_POWER=Object.freeze({
 'ワガハイ':entry(76,1,'シェルター外縁：手合わせ'),
 'パウロ':entry(90,1,'岩場・出力試験：賞金首'),
 '鉄牙のガルド':entry(34,1,'遺跡・外周：賞金首'),
 '灰掌のヴァルク':entry(76,1,'アジト潜入：賞金首'),
 '蒼眼のリゼル':entry(64,1,'シェルター深部：賞金首'),
 '錆王のバルグ':entry(104,1,'遺跡・父の足跡：賞金首'),
 'クリーチャー':entry(54,1,'蒼髪の探究者'),
 '侵入体':entry(44,1,'寒色の姉妹たち'),
 '追手':entry(40,1,'臆病な番犬'),
 'サイボーグ':entry(252,1.5,'臆病な番犬：63×4'),
 '那由多':entry(170,1.5,'茜色の妖狐：85×2'),
 'ナナシ':entry(64,1,'因果無き災厄 I'),
 'タチバナ':entry(135,1,'鳥籠の厳父：手合わせのHP上書き',{levelBonus:4,minTechniqueLevel:5}),
 'ＣＡＧＥ':entry(770,3,'鳥籠の厳父：110×7、強化戦'),
 '監視兵':entry(42,1,'無機の心'),
 'ヘルオル':entry(390,2,'私たちの世界：130×3、再戦'),
 '追撃隊':entry(45,1,'蹂躙する人知'),
 '改造機体':entry(68,1,'蹂躙する人知'),
 'ピエロ':entry(90,1,'因果無き災厄 II'),
 'ネームレス':entry(32,1,'因果無き災厄 II：初戦、1体あたり'),
 '空絶のカクリ':entry(72,1,'因果無き災厄 II'),
 '先遣隊':entry(42,1,'私たちの世界'),
 '巨大魔法機械':entry(920,2.2,'私たちの世界：レイン編決戦',{defense:40,stamina:12}),
 '狭間の敵':entry(32,1,'あのあかりを横切って'),
 '武人':entry(180,1,'炎のさだめ：六幹部'),
 '幹部1':entry(155,1,'炎のさだめ：六幹部'),
 '幹部2':entry(210,1,'炎のさだめ：六幹部'),
 '幹部3':entry(165,1,'炎のさだめ：六幹部'),
 '幹部4':entry(190,1,'炎のさだめ：六幹部'),
 '幹部5':entry(160,1,'炎のさだめ：六幹部'),
 // Boss damage multipliers in the story are dynamic. 46 is the exact
 // finalBurnIncomingMultiplier(20), at the complete final-burn stage.
 'アルゲノン':entry(2850,46,'炎のさだめ：最終決戦（全焚べ時）',{dynamicBoss:true}),
});
export const SPECIAL_POWER=Object.freeze({
 burn:entry(4400,20,'炎のさだめ：メイジ全焚べ（220×20）',{baseCharacter:'メイジ',random:false}),
 final:entry(2850,46,'炎のさだめ：アルゲノン最終決戦（全焚べ時）',{baseCharacter:'アルゲノン',random:false,dynamicBoss:true})
});
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
export function storyPower(character){return own(STORY_POWER,character)?STORY_POWER[character]:null;}
const calamityPower=entry(500,Math.sqrt(20),'蠢動：裏ボス対戦用の暫定設定',{baseCharacter:'災厄の懐刀',random:false});
export function specialPower(character,variant){if(character==='災厄の懐刀'&&variant==='burn')return calamityPower;const p=own(SPECIAL_POWER,variant)?SPECIAL_POWER[variant]:null;return p?.baseCharacter===character?p:null;}
export const manualHP=n=>Number.isFinite(Number(n))&&Number(n)>0?Math.max(1,Math.min(500,Math.round(Number(n)))):100;
export const validExp=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=1e9?Math.floor(n):0;
// Transfer the same campaign level/HP curve; old EXP-only JSON is still valid.
export const expFromTier=tier=>RPG.threshold(Math.max(1,Math.min(10,1+Math.floor(Number(tier)||0))));
export function savedGrowth(exp,character){const xp=validExp(exp),level=RPG.level(xp),tier=level-1;return {exp:xp,level,tier,bonusHp:RPG.hpBonus(character,level)};}
// Explicit modes only. Unsupported story entries fall back to manual, rather
// than fabricating stats. The explicit special variant takes priority.
export function resolveVersusPower(character,{mode='manual',hp=100,exp=0,variant=''}={}){
 const baseHp=manualHP(hp),xp=validExp(exp);
 const special=specialPower(character,variant);
 if(special)return {...special,mode:'special',exp:xp,baseHp,bonusHp:0};
 if(mode==='story'){
   const story=storyPower(character);
   if(story)return {...story,mode:'story',exp:xp,baseHp,bonusHp:0};
 }
 if(mode==='save'){
   const g=savedGrowth(xp,character);
   return {mode:'save',hp:manualHP(baseHp+g.bonusHp),attackMultiplier:1,source:'本編と同じLv・HP成長',baseHp,...g};
 }
 return {mode:'manual',hp:baseHp,attackMultiplier:1,source:mode==='story'?'本編戦闘データなし':'手動設定',baseHp,exp:xp,bonusHp:0};
}
