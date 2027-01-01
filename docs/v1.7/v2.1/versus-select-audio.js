// The menu owns its BGM only while setup is visible. The arena owns battle sound.
const fieldKey='gedou.versus.field.audio',gridKey='gedo-field-sound-enabled-v1';
export function makeSelectAudio(setup,button,{win=window,doc=document,url=new URL('./versus-select-theme.mp3?v=selectmusic1230',import.meta.url).href}={}){
 const a=new win.Audio(url);a.loop=true;a.preload='auto';a.playsInline=true;
 let pending=null,blocked=false,epoch=0,active=false,suspended=false,enabled=true;
 const preference=()=>{try{const main=win.localStorage.getItem(gridKey);return main===null?win.localStorage.getItem(fieldKey)!=='off':main!=='off'}catch{return true}};
 const volume=()=>{try{const p=JSON.parse(win.localStorage.getItem('gedo-field-audio-v1')||'null');if(p&&Number.isFinite(Number(p.bgm)))return Math.max(0,Math.min(1,Number(p.bgm)))*.92}catch{}return .33};
 const paint=()=>{button.title='音 ON/OFF (F9)';button.setAttribute('aria-pressed',String(enabled));button.textContent=!enabled?'音 OFF':blocked?'音 ON（タップ）':'音 ON';};
 function halt(){epoch++;pending=null;a.pause();}
 function play(gesture=false){if(!active||!enabled||doc.hidden||suspended||pending&&!gesture||!a.paused||a.volume<=0)return;const ticket=epoch;let p;try{p=Promise.resolve(a.play())}catch{blocked=true;paint();return;}pending=p;p.then(()=>{if(ticket!==epoch){if(!active||!enabled||doc.hidden||suspended)a.pause();return;}blocked=false;paint();},()=>{if(ticket===epoch&&a.paused){blocked=true;paint();}}).finally(()=>{if(pending===p)pending=null;});}
 function sync(gesture=false){const next=!setup.hidden&&!suspended;const pref=preference();if(active!==next||enabled!==pref){active=next;enabled=pref;if(!active||!enabled)halt();}a.volume=volume();paint();if(active&&enabled)play(gesture===true);}
 function stop(){active=false;halt();}
 function gesture(e){if(!e?.isTrusted||e.repeat||e.key==='F9'||e.target===button||button.contains?.(e.target)||e.type==='pointerdown'&&e.pointerType==='touch')return;sync(true);}
 button.addEventListener('click',()=>{if(!active)return;enabled=!enabled;try{win.localStorage.setItem(fieldKey,enabled?'on':'off');win.localStorage.setItem(gridKey,enabled?'on':'off')}catch{}if(enabled){blocked=false;play(true);}else halt();paint();});
 for(const type of ['pointerdown','pointerup','touchend','click','keydown'])doc.addEventListener(type,gesture,{capture:true,passive:true});
 win.addEventListener('storage',e=>{if(e.key===gridKey||e.key===fieldKey||e.key===null)sync();});
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)halt();else sync();});
 win.addEventListener('pagehide',()=>{suspended=true;stop();});win.addEventListener('pageshow',()=>{suspended=false;sync();});
 new win.MutationObserver(sync).observe(setup,{attributes:true,attributeFilter:['hidden']});
 sync();return Object.freeze({stop,sync});
}
