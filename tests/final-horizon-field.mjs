import assert from 'node:assert/strict';
import fs from 'node:fs';

const src=path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const p='docs/v1.7/v1.6.56/';
const html=src(p+'field-story-fit.html');
const code=src(p+'final-horizon-field.js').replaceAll('export function ','function ');
const f=new Function(code+';return {finalHorizonScene,paintFinalHorizon,createFinalHorizonTrail}')();
const map=new Function(src('docs/v1.7/v1.6.9/field-maps.js').replace(/export /g,'')+';return campaignMap')();
const orig=map('赤銅色の地平線',['地平線']),scene=f.finalHorizonScene(orig),other=map('帰還・荒野',['a','b']);
const embedded=html.match(/^const modules=(\{.+\});$/m);
assert.ok(embedded,'embedded movement engine found');
const mod=JSON.parse(embedded[1])['/src/core/MovementSystem.ts'];
const ex={};new Function('exports',mod)(ex);
const mover=new ex.MovementSystem(68);
let marks=[],paint=[];
const context=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),stroke(){marks.push({color:this.strokeStyle,width:this.lineWidth})},drawImage(...a){paint.push(a)},fillRect(...a){paint.push(a)}},{get(o,k){return k in o?o[k]:(()=>{})}});
const trail=f.createFinalHorizonTrail(scene,()=>({getContext:()=>context}));
let player={...scene.spawn,halfSize:10,moving:false};trail.update(player);
for(let i=0;i<1800;i++){mover.update(player,{x:0,y:-1},1/60,scene.world);trail.update(player)}
const n=trail.marks;
for(let i=0;i<60;i++){mover.update(player,{x:0,y:-1},1/60,scene.world);trail.update(player)}
const blocked=trail.marks===n;
trail.draw(context);f.paintFinalHorizon(context,scene);
const checks={
 tall:scene.height>scene.width,spawnSouth:scene.spawn.y>scene.height*.9,goalNorth:scene.targets[0].y<scene.height*.15,
 goalPreserved:scene.targets[0].name===orig.targets[0].name&&scene.targets[0].type===orig.targets[0].type,
 routeMatches:scene.route[0][1]===scene.targets[0].y,centerReached:player.y<scene.targets[0].y,
 skyCollision:player.y>=168,trailCount:n>100,bothColors:marks.some(m=>m.color==='#30212b39')&&marks.some(m=>m.color==='#842f3248'),thinAndTranslucent:marks.every(m=>m.width<=4.5&&parseInt(m.color.slice(-2),16)<=0x48),irregularMarks:marks.length>n&&marks.length<n*4,
 noBlockedMarks:blocked,otherUntouched:f.finalHorizonScene(other)===other,fallbackNoTrail:f.createFinalHorizonTrail(other)===null,
 groundAndSkyPaint:paint.length>40
};
for(const [name,pass] of Object.entries(checks))assert.ok(pass,name);
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)){
 if(m[1].trim())new AsyncFunction(m[1].replace(/^\s*import\s+[^;]+;\s*$/gm,''));
}
console.log('Final horizon:',Object.keys(checks).length,'checks passed;',n,'drag marks; inline syntax OK');
