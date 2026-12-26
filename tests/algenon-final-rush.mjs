import {readFileSync} from 'node:fs';
const h=readFileSync(new URL('../docs/v1.7/v1.6.56/two-part-encounter.html',import.meta.url),'utf8');
const constants=h.slice(h.indexOf('const ALGENON_FINAL_ART='),h.indexOf('const ALGENON_FINAL_ART=')+700).split("\n").filter(l=>l.startsWith("const ALGENON")).join("\n");
const code=h.slice(h.indexOf('function algenonRushPose('),h.indexOf('function presentBattleTick('));
function verify(reduced){const draws=[],hits=[],frames=new Map();let i=0,c={width:0,height:0,dataset:{},isConnected:true,getContext:()=>ctx,getBoundingClientRect:()=>({width:390,height:640}),setAttribute(){}};
const grad={addColorStop(){}};const ctx=new Proxy({drawImage(...a){draws.push(a)},createRadialGradient:()=>grad},{get:(o,k)=>k in o?o[k]:(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
const mock={createElement:()=>c},win={matchMedia:()=>({matches:reduced}),devicePixelRatio:2},Image=class{complete=true;naturalWidth=1536;naturalHeight=768}, raf=f=>{frames.set(++i,f);return i},cancel=id=>frames.delete(id);
const api=new Function('document','window','Image','URL','location','performance','requestAnimationFrame','cancelAnimationFrame',constants+"\n"+code+"\nreturn {algenonRushPose,makeAlgenonFinalRush,ALGENON_RUSH_IMPACTS,ALGENON_RUSH_DURATION};")(mock,win,Image,URL,{href:'https://test/game.html'},{now:()=>0},raf,cancel);
const rush=api.makeAlgenonFinalRush();rush.start(()=>true,n=>hits.push(n));for(let t=0;t<=3700;t+=16){const f=[...frames.entries()][0];if(f){frames.delete(f[0]);f[1](t)}}
if(hits.join(',')!=='0,1,2,3,4,5,6,7')throw Error('clash timing');if(!draws.some(a=>a[2]===0)||!draws.some(a=>a[2]===384))throw Error('both independent actor rows required');if(frames.size!==0||c.dataset.clashIndex!=='8')throw Error('rush did not finish');
const first=api.algenonRushPose(0,390,640,reduced),last=api.algenonRushPose(3650,390,640,reduced);if(Math.abs(last.mage.x-last.boss.x)>=Math.abs(first.mage.x-first.boss.x))throw Error('final approach absent');console.log('PASS',reduced?'reduced-motion':'normal','8 hits, two sprites, final approach',draws.length);}
verify(false);verify(true);
