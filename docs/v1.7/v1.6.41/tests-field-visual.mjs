import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldArtScale,paintCinematicField} from './field-cinematic.js';
import {campaignMap,mapNames} from './field-maps.js';
const counts=[2,2,2,3,4,2,3,3,1,2,2,2,3,2,2,2,1,2,4,1,2,1];
function mock(){
 let count=0,depth=0;
 const check=(...v)=>{for(const item of v)if(typeof item==='number')assert(Number.isFinite(item),'drawing coordinates must be finite');count++};
 const grad={addColorStop(at,color){assert(at>=0&&at<=1);assert(/^#[\da-f]{6}([\da-f]{2})?$/i.test(color));count++}};
 const c=Object.fromEntries(['beginPath','closePath','fill','stroke','rect','fillRect','ellipse','scale','translate','moveTo','lineTo','clip','bezierCurveTo','quadraticCurveTo','roundRect','fillText'].map(k=>[k,check]));
 c.save=()=>{depth++};c.restore=()=>{assert(depth>0);depth--};
 c.createLinearGradient=(...args)=>{check(...args);return grad};
 c.createRadialGradient=(...args)=>{check(...args);return grad};
 c.measureText=()=>({width:155});
 return {c,result:()=>({count,depth})};
}
test('all campaign layouts paint without changing their geometry',()=>{
 assert.equal(mapNames.length,counts.length);
 for(const [i,name] of mapNames.entries()){
  const scene=campaignMap(name,Array(counts[i]).fill('目標')),json=JSON.stringify(scene),{c,result}=mock();
  assert.equal(paintCinematicField(c,scene),true,name);
  assert(result().count>100,name);assert.equal(result().depth,0,name);
  assert.equal(JSON.stringify(scene),json,name);
 }
});
test('custom and dynamically generated runways keep legacy renderer',()=>{
 for(const scene of [{theme:'lab',userTiles:[[1]]},{theme:'runway',runway:true},{theme:'unknown'}]){
  const {c,result}=mock();assert.equal(paintCinematicField(c,scene),false);assert.equal(result().count,0);
 }
});
test('high-density backing surface stays under memory and size caps',()=>{
 for(const [w,h,dpr] of [[704,512,3],[1536,576,3],[5000,600,3],[2200,1900,4]]){
  const z=fieldArtScale(w,h,dpr);
  assert(z<=3&&z*w<=3800.0001&&z*h<=3800.0001&&z*z*w*h<=5800000.1);
 }
 assert.equal(fieldArtScale(704,512,3),3);
});
