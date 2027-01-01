(function(g){'use strict';
const KEY='gedou-field-camera-mode-v1',modes=['full','near'];
function valid(mode){return modes.includes(mode)?mode:null;}
function read(storage){try{return valid(storage?.getItem(KEY));}catch{return null;}}
function write(storage,mode){try{if(valid(mode))storage?.setItem(KEY,mode);}catch{}}
function positive(v,f=1){return Number.isFinite(Number(v))&&Number(v)>0?Number(v):f;}
function layout(width,height,worldWidth,worldHeight,mode,x,y){
 const w=positive(width),h=positive(height),mw=positive(worldWidth),mh=positive(worldHeight);
 const follow=mode==='near'&&Number.isFinite(x)&&Number.isFinite(y);
 const pad=Math.min(6,w*.01,h*.01);
 const full=Math.max(.000001,Math.min((w-pad*2)/mw,(h-pad*2)/mh));
 const zoom=follow?Math.max(w/Math.min(mw*.72,640),h/Math.min(mh*.72,420)):full;
 const vw=w/zoom,vh=h/zoom;
 const cx=follow?Math.min(mw,Math.max(0,x)):mw/2,cy=follow?Math.min(mh,Math.max(0,y)):mh/2;
 const ox=vw>=mw?(mw-vw)/2:Math.min(mw-vw,Math.max(0,cx-vw/2));
 const oy=vh>=mh?(mh-vh)/2:Math.min(mh-vh,Math.max(0,cy-vh/2));
 return {mode:follow?'near':'full',zoom,camX:ox,camY:oy,visibleWidth:vw,visibleHeight:vh};
}
function bind(button,{defaultMode='auto',onChange=()=>{},enabled=()=>true,win=window}={}){
 if(!button)return null;
 let storage;try{storage=win.localStorage;}catch{}
 let mode=read(storage)||defaultMode;
 function refresh(){const label=mode==='near'?'周囲':mode==='full'?'全体':'切替';button.textContent='視点：'+label;button.setAttribute('aria-label','表示範囲：'+(label==='切替'?'自動':label)+'。全体／自分の周囲を切り替える');button.setAttribute('aria-pressed',String(mode==='near'));onChange(mode);}
 const click=()=>{if(!enabled())return;mode=mode==='full'?'near':'full';write(storage,mode);refresh();};
 const key=e=>{if(e.defaultPrevented||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.code!=='KeyV'||/INPUT|SELECT|TEXTAREA/.test(e.target?.tagName||'')||e.target?.isContentEditable||!enabled()||!button.getClientRects().length)return;e.preventDefault();click();};
 const sync=e=>{if(e.key===KEY||e.key===null){mode=read(storage)||defaultMode;refresh();}};
 button.addEventListener('click',click);win.addEventListener('keydown',key,true);win.addEventListener('storage',sync);refresh();
 return {mode:()=>mode,dispose(){button.removeEventListener('click',click);win.removeEventListener('keydown',key,true);win.removeEventListener('storage',sync);}};
}
g.GedouFieldCamera=Object.freeze({KEY,layout,bind,read,write});
})(globalThis);
