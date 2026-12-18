// Presentation only. Both attacks must actually be in range in the same impact slot.
export function isFinalClash(attacks) {
  const mage=attacks.get('player'), boss=attacks.get('enemy');
  return mage?.command.color==='red' && boss?.command.color==='red' &&
    mage.targets.includes('enemy') && boss.targets.includes('player');
}

// Advance one step at a time so a large hit cannot skip the hearing transitions.
export function hearingStage(stage, tick, hp, maxHp, since) {
  if (tick-since<2) return stage;
  const ratio=maxHp>0 ? hp/maxHp : 1;
  if(stage===0&&(tick>=3||ratio<=.82))return 1;
  if(stage===1&&(tick>=6||ratio<=.64))return 2;
  if(stage===2&&(tick>=10||ratio<=.4))return 3;
  return stage;
}

export const memories = Object.freeze([
 ['ふたりの時間','戦火のあと、同じ家に帰るようになった。','home'],
 ['送り出す日','レインは戸口に立った。ロザの背が遠ざかる。','leave'],
 ['墓の前','レインは娘を抱きしめた。','embrace'],
 ['それからの日々','娘の笑い声。作業台の上には、まだ形にならないもの。','work'],
 ['年月','年老いたレインの椅子。その先に、二つの墓。','graves'],
 ['途切れた映像','風に揺れる草。やがて、それすらない荒野。','dust']
]);

const style=`
.finale-monitor {box-sizing:border-box;width:min(94vw,720px);max-height:92%;overflow:auto;padding:clamp(12px,3vw,28px);color:#f9ead8;background:#1c1320;border:1px solid #a66c68;border-radius:7px;box-shadow:0 0 40px #7c332e66;font:16px/1.5 system-ui;text-align:left}
.finale-monitor h2,.finale-monitor p{margin:.25em 0}
.finale-monitor small{color:#ffc4a1;letter-spacing:.13em}
.finale-monitor svg{display:block;width:100%;max-height:51vh;margin:9px 0;border:1px solid #9a6c68;background:#211c25}
.finale-monitor button{display:block;width:100%;max-width:260px;min-height:44px;margin:14px 0 0 auto;background:#3e2a35;border:1px solid #ab7d76;color:#fff1dc;border-radius:4px}
#battle-main[data-hearing="1"] #grid-playfield,#battle-main[data-hearing="2"] #grid-playfield,#battle-main[data-hearing="3"] #grid-playfield{transition:box-shadow .6s}
#battle-main[data-hearing="1"] #grid-playfield{box-shadow:0 0 13px #9a2f2f82}
#battle-main[data-hearing="2"] #grid-playfield{box-shadow:0 0 17px #8e242cca}
#battle-main[data-hearing="3"] #grid-playfield{box-shadow:0 0 22px #7b1725}
#final-hearing{font:600 14px/1.4 system-ui;color:#ffcbbe;margin:.3em 0;min-height:1.4em}
@media(prefers-reduced-motion:reduce){#battle-main[data-hearing] #grid-playfield{transition:none}}
`;
export function installFinaleStyle(doc=document) {
 const node=doc.createElement('style');node.textContent=style;doc.head.append(node);
}

const person=(x,y,hair,coat,scale=1,lean=0)=>`<g transform="translate(${x} ${y}) scale(${scale}) rotate(${lean})"><path d="M-22 3Q0-8 22 3L36 69H-34Z" fill="${coat}"/><path d="M-11 13L-22 54M11 13L24 46" stroke="#261b23" stroke-width="7" stroke-linecap="round"/><path d="M-16 -9Q-20-33 0-35Q20-33 18-9L9-4-8-4Z" fill="${hair}"/><ellipse cx="0" cy="-16" rx="11" ry="13" fill="#d09981"/><path d="M-13-14Q-20-36 0-36Q17-34 16-20Q5-20 0-30Q-5-21-13-14Z" fill="${hair}"/></g>`;
const grave=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-21 3V-24Q0-45 21-24V3Z" fill="#716775"/><path d="M-12-10H11M-9-4H7" stroke="#b2a19e" opacity=".65"/><path d="M-30 4H30" stroke="#958089" stroke-width="7"/></g>`;
const room=`<path d="M0 0H640V264H0Z" fill="#4d3840"/><path d="M0 209H640V264H0Z" fill="#3d292e"/><rect x="69" y="31" width="192" height="126" rx="4" fill="#d99e6f"/><path d="M72 118Q124 49 188 113Q213 84 258 125V153H72Z" fill="#a47c7e"/><path d="M164 33V155M70 96H259" stroke="#553642" stroke-width="7"/><path d="M108 208H542M125 238H610" stroke="#55373b" stroke-width="3"/>`;
const sky=`<path d="M0 0H640V264H0Z" fill="#564252"/><circle cx="495" cy="67" r="37" fill="#d0947b" opacity=".75"/><path d="M0 163L111 104 192 141 307 83 450 154 529 119 640 165V264H0Z" fill="#775764"/><path d="M0 171Q151 144 322 186Q461 201 640 162V264H0Z" fill="#4d444d"/>`;
const blue='#3c6387', rain='#47596c', roza='#8d6b60', silver='#bdb2aa', child='#933f49';
const scenes={
 home:room+person(322,151,blue,rain,1.08,8)+person(392,150,silver,roza,1.1,-8)+`<path d="M263 196H475L500 214H245Z" fill="#b28063"/><circle cx="352" cy="201" r="7" fill="#f1be80"/><circle cx="379" cy="201" r="7" fill="#f1be80"/>`,
 leave:room+`<path d="M389 28H543V214H389Z" fill="#ae7770"/><path d="M398 126L445 89 530 143V214H398Z" fill="#75595c"/>`+person(287,152,blue,rain)+person(469,126,silver,roza,.83),
 embrace:sky+grave(425,202,1.2)+person(245,157,blue,rain,1.02,12)+person(277,191,blue,child,.66,-13),
 work:room+person(277,146,blue,rain)+person(335,178,blue,child,.7)+`<path d="M391 187H574V199H391ZM402 199H409V240H402ZM560 199H568V240H560Z" fill="#b08367"/><path d="M436 181Q421 161 440 153L516 167 550 181Z" fill="#8c8994" opacity=".82"/>`,
 graves:sky+grave(265,206,1.06)+grave(373,211,1.12)+`<path d="M160 211H207V228H157ZM163 211L154 175H161L175 211ZM161 225H166V246H161ZM197 225H202V245H197Z" fill="#3b3139"/><path d="M211 216l5-18m8 17 2-10m192 14 10-20m11 18 1-15" stroke="#898378" stroke-width="3"/>`,
 dust:sky+`<path d="M0 209Q150 191 299 218Q510 247 640 219M170 250Q338 207 637 249" fill="none" stroke="#967374" stroke-width="4" opacity=".35"/>`
};
export function makeMonitor(doc=document){
 const card=doc.createElement('div');card.className='finale-monitor';card.setAttribute('role','group');card.setAttribute('aria-label','決戦のモニター');card.setAttribute('data-finale-monitor','');
 const label=doc.createElement('small'),title=doc.createElement('h2'),art=doc.createElement('div'),caption=doc.createElement('p'),skip=doc.createElement('button');
 caption.setAttribute('aria-live','polite');skip.type='button';skip.textContent='戦闘へ戻る';
 card.append(label,title,art,caption,skip);
 return {node:card,skip,show(i){
   const [heading,body,key]=memories[i];
   label.textContent='決戦のモニター　'+(i+1)+' / '+memories.length;
   title.textContent=heading;caption.textContent=body;
   art.innerHTML='<svg viewBox="0 0 640 264" role="img" aria-label="'+heading+'"><title>'+heading+'</title>'+scenes[key]+'</svg>';
 }};
}
