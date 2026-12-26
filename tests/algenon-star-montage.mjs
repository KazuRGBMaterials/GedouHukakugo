import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../docs/v1.7/v1.6.56/two-part-encounter.html',import.meta.url),'utf8');
function body(a,b){const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j);}
const geom=body("function algenonStarPositions","const ALL_BURNED_LINE");
const montage=body("const ALGENON_STAR_SHOTS","\nfunction algenonSurgeHP");
for(const m of html.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new Function(m[1]);
function check(reduced,finale){
 let frames=[],cues=[],draws=0,queue=[],cancelled=new Set(),nextId=0;
 const grad={addColorStop(){}},ctx=new Proxy({createRadialGradient(){return grad},drawImage(){draws++;}},{get(t,k){return k in t?t[k]:()=>{};},set(t,k,v){t[k]=v;return true;}});
 const doc={createElement(k){return {tagName:k.toUpperCase(),width:128,height:128,dataset:{},className:"",setAttribute(){},getContext(){return ctx},getBoundingClientRect(){return {width:360,height:210}},isConnected:true}}};
 const Image=class{constructor(){this.naturalWidth=1536;this.naturalHeight=768;this.complete=true;this.tagName="IMG";}};
 const f=new Function("window","document","Image","URL","location","performance","requestAnimationFrame","cancelAnimationFrame","mageCutinAsset","cutinArt","ALGENON_FINAL_ART","ALGENON_RUSH_ATLAS","ALGENON_MAGE_TRANSITIONS",geom+montage+"\nreturn {makeAlgenonStarStorm,algenonStarShotAt};");
 const {makeAlgenonStarStorm}=f({matchMedia:()=>({matches:reduced}),devicePixelRatio:1},doc,Image,class{constructor(u){this.href=u}},{href:"https://test/"},{now:()=>0},fn=>{queue.push([++nextId,fn]);return nextId;},id=>cancelled.add(id),async()=>new Image(),()=>new Image(),"art","atlas","trans");
 const storm=makeAlgenonStarStorm({finale});storm.start(()=>true,c=>cues.push(c));
 for(let t=0;t<=storm.duration+32;t+=16){const job=queue.shift();if(job&&!cancelled.has(job[0])){job[1](t);frames.push({t,cut:storm.canvas.dataset.cameraCut,count:Number(storm.canvas.dataset.starCount)});}}
 const unique=[...new Set(frames.map(f=>f.cut))],starCounts=[...new Set(frames.map(f=>f.count))];
 assert.deepEqual(starCounts,finale?[12,13]:[12]);
 assert.deepEqual(cues,finale?["orbit","thirteenth","impact"]:["orbit","impact"]);
 assert.equal(unique.length,reduced?(finale?6:3):(finale?10:5));assert.equal(storm.duration,finale?3750:1480);assert(draws>0);
 if(finale){assert.equal(frames.find(f=>f.count===13).t,1856);assert.equal(unique.includes("secret-star"),true);}
 else{assert.equal(unique.includes("secret-star"),false);}
 storm.stop();assert.equal(queue.length,0);
 console.log("PASS",finale?"finale":"ordinary",reduced?"reduced motion":"normal motion",unique.join(" / "));
}
for(const reduced of [false,true])for(const finale of [false,true])check(reduced,finale);
assert(html.includes("if(entry.clash){display(monitor.node)")&&html.includes("renderFrame(4);later(leave,1900)"));
console.log("PASS monitor clash and obscured branch retained");
