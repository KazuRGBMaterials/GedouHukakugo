(function(g){'use strict';
// Read history is device-local and deliberately independent of campaign save slots.
const VERSION=1,MAX=16000,ROOT='gedou.shakudo.read-dialogue.v1';
const hash=text=>{let a=2166136261,b=0x9e3779b9;for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=(Math.imul(b^c,2246822519)+0x165667b1)>>>0;}return a.toString(36)+'-'+b.toString(36);};
function eventId(chapter,index){
 const raw=chapter?.events?.[index];if(typeof raw!=='string')return null;
 let occurrence=0;for(let i=0;i<=index;i++)if(chapter.events[i]===raw)occurrence++;
 return 'c'+String(chapter.id)+'-'+hash(raw)+'-'+occurrence;
}
function choicesKey(data,choices){
 const rows=Object.entries(choices||{}).map(([k,v])=>{
  const m=/^(\d+)-(\d+)$/.exec(k),id=m?eventId(data[Number(m[1])],Number(m[2])):null;
  return [id||k,String(v)];
 });
 rows.sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1]));
 return hash(JSON.stringify(rows));
}
function readKey({data,chapter,index,route,speaker,text,choices}){
 const id=eventId(chapter,index);
 if(!id||!['mage','rain'].includes(route)||typeof speaker!=='string'||typeof text!=='string'||!text.trim())return null;
 // The exact rendered speaker and text matter: a changed line or memory mask is unread.
 return route+':'+id+':'+choicesKey(data||[],choices)+':'+hash(JSON.stringify([speaker,text]));
}
function createHistory(storage,{qa=false}={}){
 const key=ROOT+(qa?'.qa':'');let keys=new Set(),storageOk=true;
 function reload(){try{const raw=storage?.getItem(key);if(!raw)return;const parsed=JSON.parse(raw);if(parsed?.version!==VERSION||!Array.isArray(parsed.keys)||parsed.keys.length>MAX)return;for(const id of parsed.keys){if(typeof id==='string'&&id.length<160&&/^[a-z0-9:-]+$/.test(id))keys.add(id);}}catch{storageOk=false;}}
 reload();
 return Object.freeze({key,get count(){return keys.size;},get storageOk(){return storageOk;},
  has(id){return typeof id==='string'&&keys.has(id);},
  mark(id){if(typeof id!=='string'||id.length>=160||!/^([a-z0-9:-]+)$/.test(id)||keys.has(id))return false;
   // Another open tab may have read additional dialogue. Merge before writing.
   reload();keys.add(id);while(keys.size>MAX)keys.delete(keys.values().next().value);
   try{if(storage)storage.setItem(key,JSON.stringify({version:VERSION,keys:[...keys]}));else storageOk=false;}catch{storageOk=false;}
   return true;
  }
 });
}
function createController({history,delay=160,setTimer=(f,t)=>setTimeout(f,t),clearTimer=t=>clearTimeout(t)}){
 let active=false,timer=null,automatic=false;
 function cancel(){if(timer!==null){clearTimer(timer);timer=null;}}
 function stop(){cancel();active=false;}
 return Object.freeze({get active(){return active;},get automated(){return automatic;},cancel,stop,
  start(id,eligible){if(!eligible||!history.has(id)){stop();return false;}active=true;return true;},
  queue({id,eligible,ready,advance,onStop=()=>{}}){cancel();if(!active)return false;
   if(!eligible||!history.has(id)){stop();onStop();return false;}
   timer=setTimer(()=>{timer=null;if(!active)return;
    if(!ready()){stop();onStop();return;}
    automatic=true;try{advance();}catch(error){stop();onStop();throw error;}finally{automatic=false;}
   },delay);return true;
  }
 });
}
g.GedouReadSkip=Object.freeze({eventId,readKey,createHistory,createController});
})(window);
