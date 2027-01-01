/* Compact shared action rail; engine tracks remain authoritative. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouFaceBelt=api;})(globalThis,()=>{
'use strict';
const src=typeof document!=='undefined'?document.currentScript?.src:'';
const PORTRAITS={
 'メイジ':['story-assets/portrait-studio/portraits-01.webp',3,2,0,0],
 'ロザ':['story-assets/portrait-studio/portraits-03.webp',3,2,1,1],
 '那由多':['story-assets/portrait-studio/portraits-06.webp',3,2,2,0],
 'レイン':['rain-bun/neutral.webp',1,1,0,0]
};
const states=new WeakMap(),key='gedou.face-belt.v2';
function kind(node){return ['red','blue','yellow','movement-slot','interrupt-slot'].find(c=>node.classList.contains(c))||'neutral';}
function markers(cells){
 const out=[];let i=0;
 while(i<cells.length){
  const n=cells[i],v=n.textContent.trim();
  if(!v||v==='·'){i++;continue;}
  if(v.includes('★')){out.push({index:i,node:n});i++;continue;}
  // A visible start and its future impact are one action token, not two.
  let j=i+1,impact=-1;
  if(!n.classList.contains('movement-slot')&&!/^待機|硬直/.test(v)){
   while(j<cells.length){const z=cells[j],t=z.textContent.trim();if(t.includes('★')&&(!t.replaceAll('★','').trim()||t.startsWith('–'))){impact=j;break;}if(t!=='–')break;j++;}
  }
  if(impact>=0){out.push({index:impact,node:cells[impact]});i=impact+1;continue;}
  if(v!=='–')out.push({index:i,node:n});
  i++;
 }
 return out;
}
function actorName(doc,d){const node=doc.querySelector('.grid-unit-'+d.side);let who=doc.getElementById(d.side+'-select')?.textContent?.trim()||doc.getElementById('battle-'+d.side+'-name')?.textContent?.trim()||d.label;
 if(!who||who==='MAGE')who=node?.dataset.actor||who||d.label;
 return who==='MAGE'?'メイジ':who;
}
function badge(doc,d,name,typ){
 const b=doc.createElement('span');b.className='face-belt-avatar '+typ;b.dataset.team=d.side.startsWith('enemy')?'enemy':'ally';b.title=name;
 const p=PORTRAITS[name];
 if(p&&src){const [file,c,r,x,y]=p;b.style.backgroundImage='url("'+new URL(file,src).href+'")';b.style.backgroundSize=(c*100)+'% '+(r*100)+'%';b.style.backgroundPosition=(c>1?x/(c-1)*100:0)+'% '+(r>1?y/(r-1)*100:0)+'%';}
 else if(!/^(?:Unknown|\[?Null\]?)$/i.test(name)){
  const sprite=doc.querySelector('.grid-unit-'+d.side+' .grid-unit-sprite');
  if(sprite){
   const clone=sprite.cloneNode(true);clone.removeAttribute('id');clone.className='face-belt-sprite';const w=parseFloat(sprite.style.width)||30,h=parseFloat(sprite.style.height)||42;
   clone.style.setProperty('width',w+'px');clone.style.setProperty('height',h+'px');clone.style.setProperty('transform','translateX(-50%) scale('+Math.max(.3,20/w).toFixed(3)+')');
   clone.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));b.append(clone);
  }else b.textContent=[...name].slice(0,1).join('');
 }else b.textContent='?';
 return b;
}
function render(belt,axis,actors,detail){
 if(!belt||!axis||!actors||!detail)return false;
 const doc=belt.ownerDocument;let state=states.get(belt);
 if(!state){
  const rail=doc.createElement('div');rail.className='face-belt-rail';
  const list=doc.createElement('div');list.className='face-belt-detail';
  const toggle=doc.createElement('button');toggle.type='button';toggle.className='face-belt-toggle';
  let mode='detail';try{if(doc.defaultView.localStorage.getItem(key)==='faces')mode='faces';}catch{}
  state={rail,list,toggle,mode,previous:new Map(),pop:null};states.set(belt,state);
  toggle.addEventListener('click',()=>{state.mode=state.mode==='faces'?'detail':'faces';try{doc.defaultView.localStorage.setItem(key,state.mode)}catch{}setMode();state.pop?.remove();state.pop=null;});
  function setMode(){belt.dataset.faceBeltMode=state.mode;toggle.textContent=state.mode==='faces'?'詳細':'顔';toggle.title=state.mode==='faces'?'全員の行動ベルトを表示':'顔アイコンの共通ベルトを表示';}
  belt.replaceChildren(rail,list,toggle);setMode();
 }
 const times=[...axis.children].map(n=>n.textContent.trim()),slots=times.map(()=>[]),next=new Map();
 for(const d of actors){
  if(d.ko)continue;
  const name=actorName(doc,d);
  for(const {index,node} of markers([...d.track.children])){
   if(!slots[index])continue;
   const typ=kind(node),id=d.side+'|'+times[index]+'|'+(node.title||node.textContent),p={d,name,typ,index,id,mark:node.textContent.includes('★')?'★':node.classList.contains('movement-slot')?'→':node.textContent.startsWith('待機')?'+':'',description:node.title||node.textContent.trim()};
   slots[index].push(p);next.set(id,index);
  }
 }
 const cells=times.map((time,i)=>{
  const cell=doc.createElement('button');cell.type='button';cell.className='face-belt-slot';if(i===0)cell.dataset.next='true';
  const tick=doc.createElement('span');tick.className='face-belt-tick';tick.textContent=time;const faces=doc.createElement('span');faces.className='face-belt-avatars';
  for(const p of slots[i].slice(0,2)){
   const b=badge(doc,p.d,p.name,p.typ);const old=state.previous.get(p.id);if(Number.isInteger(old)&&old!==i&&typeof b.animate==='function'&&!doc.defaultView.matchMedia('(prefers-reduced-motion:reduce)').matches){const w=state.rail.clientWidth/Math.max(times.length,1);b.animate([{transform:'translateX('+((old-i)*w)+'px)'},{transform:'translateX(0)'}],{duration:160,easing:'ease-out'});}if(p.mark){const mark=doc.createElement('span');mark.className='face-belt-marker';mark.textContent=p.mark;b.append(mark);}faces.append(b);
  }
  if(slots[i].length>2){const n=doc.createElement('span');n.className='face-belt-count';n.textContent='+'+(slots[i].length-2);faces.append(n);}
  cell.title=time+'枠 '+slots[i].map(p=>p.name+' '+p.description).join('／');cell.setAttribute('aria-label',cell.title);
  cell.append(tick,faces);cell.addEventListener('click',()=>{
   state.pop?.remove();if(!slots[i].length){state.pop=null;return;}
   const pop=doc.createElement('div');pop.className='face-belt-popup';pop.setAttribute('role','status');
   const label=doc.createElement('b');label.textContent=time+'枠の予定';pop.append(label);
   for(const p of slots[i]){const line=doc.createElement('div');line.className=p.typ;line.textContent=p.name+'：'+p.description;pop.append(line);}
   const close=doc.createElement('button');close.type='button';close.textContent='閉じる';close.onclick=()=>{pop.remove();state.pop=null;};pop.append(close);
   belt.append(pop);state.pop=pop;state.popIds=slots[i].map(p=>p.id);
  });return cell;
 });
 if(state.pop&&state.popIds?.some(id=>!next.has(id))){state.pop.remove();state.pop=null;state.popIds=null;}
 state.previous=next;state.rail.style.setProperty('--face-belt-columns',String(Math.max(1,times.length)));
 state.rail.replaceChildren(...cells);state.list.replaceChildren(detail);return true;
}
return Object.freeze({markers,render});
});
