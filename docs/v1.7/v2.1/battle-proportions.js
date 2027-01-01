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
 "mage-proportions-extra-0101.webp":"story-assets/mage-proportions-extra-0101.webp",
 "rain-field-body.webp":"story-assets/rain-proportions-battle-0101.webp",
 "rain-active-shot.webp":"story-assets/rain-proportions-shot-0101.webp",
 "active-chibi-victory-rain.webp":"story-assets/rain-proportions-victory-0101.webp",
 "growth-skills-0101.webp":"story-assets/rain-proportions-growth-0101.webp",
 "active-chibi-tachibana.webp":"story-assets/tachibana-proportions-stand-0101.webp",
 "tachibana-technique-atlas-0101.webp":"story-assets/tachibana-proportions-techniques-0101.webp",
 "tachibana-proportions-actions-0101.webp":"story-assets/tachibana-proportions-actions-0101.webp",
 "hellor-redrawn-stand.webp":"story-assets/hellor-proportions-stand-0101.webp",
 "hellor-redrawn-actions.webp":"story-assets/hellor-proportions-actions-0101.webp",
 "hellor-separated-body-gun-actions.webp":"story-assets/hellor-proportions-gun-0101.webp",
 "nanashi-redrawn-stand.webp":"story-assets/nanashi-proportions-stand-0101.webp",
 "nanashi-redrawn-actions.webp":"story-assets/nanashi-proportions-actions-0101.webp",
 "nameless-redrawn-stand.webp":"story-assets/nameless-proportions-stand-0101.webp",
 "nameless-redrawn-actions.webp":"story-assets/nameless-proportions-actions-0101.webp",
 "algernon-redrawn-stand.webp":"story-assets/algernon-proportions-stand-0101.webp",
 "algernon-redrawn-actions.webp":"story-assets/algernon-proportions-actions-0101.webp"
});
const composite=new Set(["rain-field-body.webp","rain-active-shot.webp","active-chibi-victory-rain.webp","hellor-separated-body-gun-actions.webp","nanashi-redrawn-stand.webp","nameless-redrawn-stand.webp"]);
const isComposite=name=>composite.has(name);
const atlasPath=name=>Object.hasOwn(paths,name)?paths[name]:null;
const mageExtras=Object.freeze({hit:[0,285],charge:[2,380],fire:[3,465],fireTrained:[3,465],fireBoss:[3,465]});
const dirs=["S","SE","E","NE","N","NW","W","SW"];
const standFrame=(actor,dir)=>actor==="タチバナ"?{file:"active-chibi-tachibana.webp",x:Math.max(0,dirs.indexOf(dir))*128,y:0,w:128,h:128,pivotX:64,pivotY:112}:null;
const tachibanaActions=Object.freeze({quick:[0,0,270],heavy:[0,1,360],guard:[0,2,365],move:[0,3,400],walk:[0,3,400],dodge:[0,3,255],rush:[0,3,420],hit:[1,0,285],charge:[1,2,380],wire:[1,3,465],fire:[1,3,465]});
function extraFrame(actor,action,dir,elapsed,reduced){
 if(actor==="タチバナ"&&Object.hasOwn(tachibanaActions,action)){const [row,col,duration]=tachibanaActions[action];if(!reduced&&(elapsed<30||elapsed>=Math.min(duration,220)))return null;return {file:"tachibana-proportions-actions-0101.webp",x:(col+(["NW","W","SW"].includes(dir)?4:0))*128,y:row*144,w:128,h:144,pivotX:64,pivotY:118};}
 if(actor!=="メイジ"||!Object.hasOwn(mageExtras,action))return null;
 const [col,duration]=mageExtras[action];if(!reduced&&(elapsed<30||elapsed>=Math.min(duration,220)))return null;
 const left=["NW","W","SW"].includes(dir);
 return {file:"mage-proportions-extra-0101.webp",x:(col+(left?4:0))*128,y:144,w:128,h:144,pivotX:64,pivotY:118};
}
function widthScale(actor,file,original){
 // Old S-facing chibi file had 1.34x whole-figure width compensation.
 // The replacement already uses the intended silhouette.
 if(actor==="メイジ"&&file==="mage-field-idle-walk.webp")return 1;
 if(actor==="レイン"&&Object.hasOwn(paths,file))return 1.16;
 return original;
}
root.GedouBattleProportions=Object.freeze({atlasPath,extraFrame,widthScale,paths,isComposite,standFrame});
})(globalThis);
