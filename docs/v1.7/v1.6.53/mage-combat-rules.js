// Game-only M-AGE basics. One timeline reservation and impact, even for the two-hit animation.
export const MAGE_COMBO='mageCombo';
const combo=Object.freeze({name:'パンチ→キック',tc:4,impact:3,sc:4,level:3,color:'blue',damage:27,mageStrike:'combo'});
const strike=Object.freeze({
 quick:Object.freeze({name:'パンチ',tc:2,impact:1,sc:1,damage:11,mageStrike:'punch'}),
 heavy:Object.freeze({name:'キック',tc:3,impact:2,sc:2,damage:18,mageStrike:'kick'}),
 [MAGE_COMBO]:combo
});
export const MAGE_COMBO_SPEC=combo;
export const mageUnarmedProfile=(name,id,base)=>name==='メイジ'&&Object.hasOwn(strike,id)?{...base,...strike[id],id}:base;
export const mageMayUse=(name,id,baseAllows)=>id===MAGE_COMBO?name==='メイジ':baseAllows(name,id);
export function mageRejectUnavailable(name,action,baseAllows){
 if(action?.status!=='pending'||mageMayUse(name,action.commandId,baseAllows))return false;
 action.status='stopped';return true;
}
export function mageStrikeReach(from,to,kind,clear=()=>true){
 if(!from||!to)return false;
 const dx=to.x-from.x,dy=to.y-from.y,dist=Math.max(Math.abs(dx),Math.abs(dy));
 if(dist===1)return true;
 // Only a kick can reach a second tile in a straight/diagonal line; no hopping over blockers.
 return kind==='kick'&&dist===2&&(!dx||!dy||Math.abs(dx)===Math.abs(dy))&&clear({x:from.x+Math.sign(dx),y:from.y+Math.sign(dy)},to);
}
const css=`
#mage-martial-picker {color:#f4ecdd;background:#242937;border:1px solid #9d866b;border-radius:12px;width:min(92vw,298px);max-height:min(75dvh,330px);margin:auto;padding:12px;box-shadow:0 8px 40px #000d;z-index:30;overflow:auto}
#mage-martial-picker::backdrop {background:#0c1019b8}
#mage-martial-picker h2 {font-size:16px;margin:0 0 6px}
#mage-martial-picker p {font-size:11px;margin:0 0 8px;color:#d6cabb;line-height:1.4}
#mage-martial-picker [data-picks] {display:grid;gap:5px}
#mage-martial-picker button {min-height:43px;padding:4px 7px;font-size:13px;line-height:1.15;color:#f6eedf;text-align:left;border-radius:7px;border:1px solid #6d625e;background:#343341}
#mage-martial-picker button.yellow {border-left:4px solid #d5b568}
#mage-martial-picker button.blue {border-left:4px solid #7ca5d2}
#mage-martial-picker button:disabled {opacity:.45}
#mage-martial-picker button small {display:block;font-size:10px;margin-top:3px;color:#c8cada}
#mage-martial-picker button[data-close] {margin-top:7px;min-height:35px;width:100%}
#mage-martial-toggle[hidden] {display:none!important}
.grid-unit[data-actor="メイジ"]:is([data-acting="quick"],[data-acting="heavy"],[data-acting="mageCombo"]) .grid-unit-effect {width:28px;height:24px;border:1px solid #fff9;border-radius:45%;border-right-color:transparent;border-bottom-color:transparent;background:radial-gradient(ellipse at 48% 51%,#fff9 0%,#fea44b50 35%,transparent 67%);box-shadow:none}
`;
export function createMageMartialPicker(doc, commands){
 const style=doc.createElement('style');style.textContent=css;doc.head.append(style);
 const dialog=doc.createElement('dialog');dialog.id='mage-martial-picker';
 dialog.setAttribute('aria-labelledby','mage-martial-label');
 const title=doc.createElement('h2');title.id='mage-martial-label';title.textContent='メイジの格闘技';
 const hint=doc.createElement('p');hint.textContent='キックは間を遮られなければ2マス先にも届きます。';
 const picks=doc.createElement('div');picks.dataset.picks='true';
 const close=doc.createElement('button');close.type='button';close.dataset.close='true';close.textContent='閉じる';
 const toggle=doc.createElement('button');toggle.type='button';toggle.id='mage-martial-toggle';toggle.hidden=true;
 toggle.setAttribute('aria-haspopup','dialog');toggle.setAttribute('aria-controls',dialog.id);
 const label=doc.createElement('span');label.textContent='格闘技';const sub=doc.createElement('small');sub.textContent='パンチ／キック／連撃';toggle.append(label,sub);
 const shut=()=>{if(dialog.open)dialog.close();toggle.setAttribute('aria-expanded','false')};
 dialog.append(title,hint,picks,close);doc.body.append(dialog);
 close.addEventListener('click',shut);
 dialog.addEventListener('close',()=>toggle.setAttribute('aria-expanded','false'));
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut();}});
 toggle.addEventListener('click',()=>{if(!dialog.open){dialog.showModal();toggle.setAttribute('aria-expanded','true');}});
 toggle.setAttribute('aria-expanded','false');
 commands.prepend(toggle);
 const nodes=new Map();
 function register(id,node){if(!['quick','heavy',MAGE_COMBO].includes(id))return;const before=doc.createComment(id);commands.insertBefore(before,node);nodes.set(id,{before,node});}
 function update(mage,manual){
  toggle.hidden=!mage;toggle.disabled=!manual;toggle.setAttribute('aria-hidden',String(!mage));
  if(!mage||!manual)shut();
  for(const {before,node} of nodes.values()){
   if(mage){if(node.parentNode!==picks)picks.append(node);}
   else if(node.previousSibling!==before)before.after(node);
  }
 }
 return Object.freeze({register,update,closeIfStrike(id){if(nodes.has(id))shut();}});
}
