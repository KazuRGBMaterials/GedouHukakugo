// World-space target height at the standard 45px avatar box. Shared by the
// story and versus field renderers. Collision/coordinates do not use this table.
const nameMap=Object.freeze({'M-AGE':'メイジ','MAGE':'メイジ','那由他':'那由多','社会的責任担当':'タチバナ','カクリ':'空絶のカクリ','ＣＡＧＥ':'CAGE'});
const stature=Object.freeze({
 'メイジ':49.5,'レイン':47.5,'ロザ':50,'那由多':42.5,'タチバナ':48.5,
 'ジェシカ':49,'ネームレス':49,'ナナシ':49,'CAGE':54,'空絶のカクリ':51,
 'アルゲノン':49.5,'ヘルオル':52
});
export function fieldStature(name,backup=49){
 const n=String(name||'').normalize('NFKC');return stature[nameMap[n]??n]??backup;
}
export function fieldViewScale(doc=document){
 const n=Number(doc.getElementById('next-avatar-scale')?.value||100);
 return Math.min(1.5,Math.max(.7,Number.isFinite(n)?n/100:1));
}
