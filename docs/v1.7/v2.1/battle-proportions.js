/* v2.1-only visual remaps. All names/coordinates remain compatible with the
   v2.0 authored battle deck. Do not load in frozen v2.0. */
(function(root){
"use strict";
const paths=Object.freeze({
 "active-chibi-mage.webp":"story-assets/mage-proportions-active-0101.webp",
 "mage-field-idle-walk.webp":"story-assets/mage-proportions-fieldstand-0101.webp",
 "active-chibi-victory-mage.webp":"story-assets/mage-proportions-victory-0101.webp",
 "mage-one-two-axe-kick-0101.webp":"story-assets/mage-proportions-combo-0101.webp",
 "mage-growth-techniques-0101.webp":"story-assets/mage-proportions-growth-0101.webp",
 "mage-proportions-extra-0101.webp":"story-assets/mage-proportions-extra-0101.webp"
});
const atlasPath=name=>Object.hasOwn(paths,name)?paths[name]:null;
const mageExtras=Object.freeze({hit:[0,285],charge:[2,380],fire:[3,465],fireTrained:[3,465],fireBoss:[3,465]});
function extraFrame(actor,action,dir,elapsed,reduced){
 if(actor!=="メイジ"||!Object.hasOwn(mageExtras,action))return null;
 const [col,duration]=mageExtras[action];if(!reduced&&(elapsed<30||elapsed>=Math.min(duration,220)))return null;
 const left=["NW","W","SW"].includes(dir);
 return {file:"mage-proportions-extra-0101.webp",x:(col+(left?4:0))*128,y:144,w:128,h:144,pivotX:64,pivotY:118};
}
function widthScale(actor,file,original){
 // Old S-facing chibi file had 1.34x whole-figure width compensation.
 // The replacement already uses the intended silhouette.
 return actor==="メイジ"&&file==="mage-field-idle-walk.webp"?1:original;
}
root.GedouBattleProportions=Object.freeze({atlasPath,extraFrame,widthScale,paths});
})(globalThis);
