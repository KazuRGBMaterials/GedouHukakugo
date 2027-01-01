/* Battle presentation preferences only. Never scales gameplay or audio clocks. */
(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouBattlePresentation=api;})(globalThis,root=>{
 const KEY='gedou.battle-presentation.v1',SEEN='gedou.battle-presentation.seen.v1';
 const MODES=Object.freeze({normal:{label:'通常',ratio:1},fast:{label:'高速',ratio:.60},cinematic:{label:'演出重視',ratio:1.30}});
 const ids=Object.keys(MODES),safeMode=v=>ids.includes(v)?v:'normal';
 let fallback='normal',seenFallback=[];
 const getStorage=()=>{try{return root.localStorage}catch{return null}};
 function read(storage=getStorage()){try{const v=storage?.getItem(KEY);return v===null||v===undefined?fallback:safeMode(v);}catch{return fallback;}}
 function write(mode,storage=getStorage()){mode=safeMode(mode);fallback=mode;try{storage?.setItem(KEY,mode)}catch{}try{root.dispatchEvent?.(new CustomEvent('gedou-battle-presentation-changed',{detail:{mode}}));}catch{}return mode;}
 function seen(storage=getStorage()){try{const v=JSON.parse(storage?.getItem(SEEN)||'null');if(Array.isArray(v))return v.filter(s=>typeof s==='string'&&s.length<=160).slice(-400);}catch{}return seenFallback.slice();}
 function mark(key,storage=getStorage()){if(typeof key!=='string'||!key||key.length>160)return;seenFallback=[...new Set([...seen(storage),key])].slice(-400);try{storage?.setItem(SEEN,JSON.stringify(seenFallback))}catch{}}
 function protectedEntry(entry){return !entry||entry.finalBite||entry.finalMonitor||entry.rainQuote||entry.rainFinish||entry.finalSupply||entry.torrent;}
 function entryKey(entry,actor){if(!entry)return '';const id=entry.id|| (entry.stanceCutin!==undefined?'stance:'+entry.stanceCutin:entry.centaurClash?'centaurClash':entry.cyborgRush?'cyborgRush':entry.harvest?'harvest':entry.candle?'candle':null);return id?String(actor||'')+':'+String(id):'';}
 function profile(entry,{mode=read(),online=false,scripted=false,campaign=false,actor='',storage=getStorage()}={}){
  const chosen=safeMode(mode),key=entryKey(entry,actor);
  if(online||scripted||protectedEntry(entry))return {mode:'normal',ratio:1,key:'',first:false,locked:true};
  const first=campaign&&!!key&&!seen(storage).includes(key);
  return {mode:first?'normal':chosen,ratio:first?1:MODES[chosen].ratio,key:campaign?key:'',first,locked:false};
 }
 function duration(ms,plan){if(!Number.isFinite(ms)||ms<=0)return 0;const ratio=Number(plan?.ratio)||1;if(ratio===1)return ms;if(ratio<1)return Math.max(Math.min(ms,35),Math.round(ms*ratio));return Math.min(Math.round(ms*ratio),ms+500);}
 function bind(control,{online=false,storage=getStorage(),type='select'}={}){
  if(!control)return ()=>{};
  const sync=()=>{const mode=read(storage),effective=online?'normal':mode;control.disabled=!!online;
   if(type==='button'){control.textContent='演出：'+MODES[effective].label;control.setAttribute('aria-label','戦闘演出：'+MODES[effective].label+'（'+(online?'オンラインは通常固定':'押して切り替え')+'）');}
   else {control.value=effective;}
   control.title=online?'オンライン対戦では通常固定。':'通常／高速／演出重視。判定・ターン・目押し・音楽は変えません。初回と重要演出は通常。';
  };
  const change=()=>{if(online)return;const mode=type==='button'?ids[(ids.indexOf(read(storage))+1)%ids.length]:control.value;write(mode,storage);sync();};
  const event=type==='button'?'click':'change';control.addEventListener(event,change);root.addEventListener?.('gedou-battle-presentation-changed',sync);root.addEventListener?.('storage',sync);sync();return ()=>{control.removeEventListener(event,change);root.removeEventListener?.('gedou-battle-presentation-changed',sync);root.removeEventListener?.('storage',sync);};
 }
 return Object.freeze({MODES,KEY,SEEN,read,write,mark,profile,duration,bind});
});
