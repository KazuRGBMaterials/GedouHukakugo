// Optional archive/library detour. No campaign, route or save mutations.
const shelves = [
 {name:'計画資料',x:22,y:23,title:'調査計画・索引',body:[
 'ノア関連記録　閲覧制限あり',
 '確認用抄録は原本照合が完了するまで保管。',
 '計画の経緯については別冊参照。別冊は所在確認中。',
 '記録整理担当者へ：索引番号の欠番を補わないこと。']},
 {name:'連絡記録',x:78,y:23,title:'往復文書・受領簿',body:[
 'ウェイン宛の照会記録。回答書の添付なし。',
 '四谷真理に関する照会の写し。原本所在確認中。',
 '次回照合時まで保留。関連書類は別綴じ。',
 '受領簿の末尾数ページは欠損している。']},
 {name:'職員台帳',x:22,y:75,title:'退役者名簿（抄）',body:[
 'アーヴィン・ベル','アデル・クロフト','エルマー・レーン','オリヴァー・グレイ',
 'カイ・ノーランド','ゲイル・フォード','コリン・ヴァイス','サミュエル・リー',
 'セス・ハミルトン','ダリル・エヴァンス','ネッド・ブラウン','ハロルド・スミス',
 'フェリクス・グラント','マイルズ・コール','ライナス・モーガン','ロザ・ウィルハット',
 'ローランド・クラーク','ヴァン・リード']},
 {name:'保全記録',x:78,y:75,title:'資料室・保全記録',body:[
 '閲覧済みの書類は元の位置へ戻すこと。',
 '湿気による劣化あり。調査計画索引は複写を使用。',
 '未整理資料は奥の保管棚へ移管。',
 '貸出簿と返却簿の照合は次回点検時に実施。']}
];
const sprite = new URL('../v1.6.54/sprite-art/mage-field-idle-walk.webp', import.meta.url).href;
const css = `
#archive-room{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(96vw,760px);height:min(94dvh,705px);max-width:none;max-height:none;border:1px solid #9b816b;color:#eee5dc;background:#17191a;padding:12px;z-index:2147483646;overflow:hidden;display:flex;flex-direction:column;gap:10px;font:500 clamp(13px,2.3vmin,18px)/1.55 system-ui,sans-serif;touch-action:manipulation;user-select:none}
#archive-room::backdrop{background:rgba(0,0,0,.8)}
#archive-room .ar-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
#archive-room h2,#archive-room h3{margin:0;font-size:1.2em;color:#d9c1a2}
#archive-room button{appearance:none;box-sizing:border-box;border:1px solid #a18b6f;color:#f8eee2;background:#342e29;border-radius:4px;padding:8px 12px;font:inherit;cursor:pointer;touch-action:manipulation;user-select:none;white-space:normal}
#archive-room button:focus-visible{outline:2px solid #eedbbb;outline-offset:2px}
#archive-room .ar-layout{display:grid;grid-template-rows:minmax(145px,46%) minmax(0,1fr);gap:10px;min-height:0;flex:1}
#archive-room .ar-map{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(0deg,rgba(0,0,0,.32),transparent 27%),repeating-linear-gradient(90deg,#736b5b 0px,#736b5b 42px,#655f53 43px,#655f53 45px);border:8px solid #47413a;border-bottom-color:#5a5346;border-radius:6px}
#archive-room .ar-shelf{position:absolute;transform:translate(-50%,-50%);min-width:25%;height:32%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 0 #3c3126,0 6px 12px #2228;background:linear-gradient(#534132bb,#30271eea),repeating-linear-gradient(90deg,#ac815a 0 9px,#657578 9px 16px,#865c4d 16px 24px);z-index:2}
#archive-room .ar-shelf[aria-current="true"]{outline:2px solid #e5d5a8}
#archive-room .ar-token{position:absolute;left:50%;top:60%;width:58px;height:58px;transform:translate(-50%,-50%);transition:left .30s ease,top .30s ease;background-image:url("${sprite}");background-size:800% 300%;background-position:28.5714% 0;pointer-events:none;z-index:3;filter:drop-shadow(0px 3px 2px #0008)}
#archive-room .ar-reader{background:#232425;border:1px solid #77695b;padding:9px 12px;min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch}
#archive-room .ar-reader p{margin:0;padding:5px 0;border-bottom:1px solid #8d7b6428;white-space:normal;overflow-wrap:anywhere;line-height:1.55}
#archive-room .ar-reader .ar-note{margin:8px 0;color:#c8bdad;border:0}
@media(orientation:landscape) and (max-height:550px){#archive-room{height:96dvh}#archive-room .ar-layout{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){#archive-room .ar-token{transition:none}}
`;
let current=null;
export function openArchive({returnFocus}={}) {
 if(current?.isConnected){current.focus();return current}
 const d=document.createElement('dialog');d.id='archive-room';d.setAttribute('aria-labelledby','archive-title');d.setAttribute('aria-modal','true');
 const style=document.createElement('style');style.textContent=css;d.append(style);
 const head=document.createElement('header');head.className='ar-head';
 const heading=document.createElement('h2');heading.id='archive-title';heading.textContent='蔵書室';
 const close=document.createElement('button');close.type='button';close.textContent='中庭へ戻る';
 head.append(heading,close);d.append(head);
 const layout=document.createElement('div');layout.className='ar-layout';d.append(layout);
 const map=document.createElement('div');map.className='ar-map';map.setAttribute('aria-label','蔵書室内の書棚');
 const reader=document.createElement('section');reader.className='ar-reader';reader.tabIndex=0;reader.setAttribute('aria-live','polite');
 const title=document.createElement('h3');title.textContent='閲覧する資料を選ぶ';
 const hint=document.createElement('p');hint.className='ar-note';hint.textContent='気になる書棚を調べることができる。';reader.append(title,hint);
 const token=document.createElement('div');token.className='ar-token';token.setAttribute('aria-hidden','true');map.append(token);
 const shelfButtons=[];
 shelves.forEach((shelf)=>{
   const b=document.createElement('button');b.type='button';b.className='ar-shelf';b.style.left=shelf.x+'%';b.style.top=shelf.y+'%';b.textContent=shelf.name;
   b.addEventListener('click',()=>{
     token.style.left=(shelf.x<50?shelf.x+16:shelf.x-16)+'%';token.style.top=shelf.y+'%';
     for(const other of shelfButtons)other.removeAttribute('aria-current');b.setAttribute('aria-current','true');
     const nodes=shelf.body.map(line=>{const p=document.createElement('p');p.textContent=line;return p});
     const h=document.createElement('h3');h.textContent=shelf.title;reader.replaceChildren(h,...nodes);reader.scrollTop=0;
   });
   shelfButtons.push(b);map.append(b);
 });
 layout.append(map,reader);
 let disposed=false;const finish=()=>{if(disposed)return;disposed=true;if(d.open)d.close();d.remove();current=null;if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})};
 close.addEventListener('click',finish);d.addEventListener('cancel',e=>{e.preventDefault();finish()});d.addEventListener('close',finish);
 document.body.append(d);current=d;try{d.showModal()}catch(error){finish();throw error}
 close.focus({preventScroll:true});return d;
}
export function closeArchive(){if(current?.open)current.close()}
