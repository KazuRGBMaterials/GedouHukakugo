/* Isolated trial completion marker. Never writes campaign progress. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouRainGate=api;})(globalThis,()=>{
 const CLEAR='gedou.shakudo.rain-finale.trial.clear.v1', RUN='gedou.shakudo.rain-finale.trial.run.v1';
 function cleared(storage){try{return storage.getItem(CLEAR)==='1'}catch{return false}}
 function start(session,token){try{session.setItem(RUN,token);return true}catch{return false}}
 function claim(session,token,c,i){if(!token||c!==1||i!==0)return false;try{if(session.getItem(RUN)!==token)return false;session.removeItem(RUN);return true}catch{return false}}
 function finish(storage,live,c,i,end){if(!live||c!==14||i!==end)return false;try{storage.setItem(CLEAR,'1');return cleared(storage)}catch{return false}}
 return Object.freeze({CLEAR,RUN,cleared,start,claim,finish});
});
