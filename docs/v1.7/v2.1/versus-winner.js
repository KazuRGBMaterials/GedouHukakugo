/* Local presentation of authoritative versus outcomes. No input, network or game-state changes. */
import {spriteCrop} from './versus-picker.js?v=variants0101';
import {victoryComment} from './versus-victory-comments.js?v=winquotes0101';
import {victoryArt} from './versus-victory-art.js?v=tachibanafix0101';
const A=['player','ally','ally2','ally3'],B=['enemy','enemy2','enemy3','enemy4'];
const asRow=(row,id)=>typeof row==='string'?{id,character:row,label:id==='player'?'1P':id==='enemy'?'2P':id}:row?.character?{...row,id}:null;
export function winnerResult({rule,roster,field,battle,finished,outcome,winner}={}){
 if(field){if(field.phase!=='finished')return null;winner=field.winner;finished=true;}
 else if(battle){if(battle.phase!=='finished')return null;outcome=battle.outcome;winner=battle.grid?.versusWinner;finished=true;}
 if(!finished)return null;
 const draw={title:'引き分け',rows:[],draw:true};
 if(field?.winner==='draw'||outcome==='相打ち'||outcome==='引き分け')return draw;
 let ids,team;
 if(rule==='ffa'){if(!winner)return draw;ids=[winner];}
 else {
  team=field?winner:outcome==='勝利'?'A':outcome==='敗北'?'B':null;
  if(team!=='A'&&team!=='B')return null;
  ids=team==='A'?A:B;
 }
 const rows=ids.map(id=>asRow(roster?.[id],id)).filter(Boolean);
 if(!rows.length)return draw;
 const hp=id=>field?.p?.[id]?.hp??battle?.[id]?.hp;
 // Celebrate the entire winning team, with survivors first. Never replace the winner using local perspective.
 rows.sort((a,b)=>(Number(hp(b.id)>0)-Number(hp(a.id)>0)));
 return {draw:false,title:rule==='team'?team+'チーム 勝利':rows[0].character+(rule==='ffa'?' 優勝':' 勝利'),rows};
}
export function makeVersusWinner(root,bar){
 const doc=root.ownerDocument,win=doc.defaultView,deps=win.GedouBattleDeps;
 const standing={'レイン':'./rain-bun/versus-standing.webp?v=1226','メイジ':'../v1.6.25/cutin-assets/mage/standing.jpg','ロザ':'../v1.6.25/cutin-assets/roza/standing.jpg','那由多':'../v1.6.25/cutin-assets/nayuta/standing.webp'};
 const make=(tag,cls,txt)=>{const el=doc.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el};
 const title=make('h2','vw-title'),badge=make('div','vw-badge'),stage=make('div','vw-stage'),note=make('p','vw-note'),dismiss=make('button','vw-dismiss','結果を閉じる');
 dismiss.type='button';root.append(badge,title,stage,note,dismiss);
 let token='',active=[],deck=null;
 const fit=()=>{root.style.top=bar.offsetHeight+'px'};
 const resize=typeof win.ResizeObserver==='function'?new win.ResizeObserver(fit):null;resize?.observe(bar);
 function cleanup(){for(const a of active){a.observer?.disconnect();if(a.timer)win.clearTimeout(a.timer);try{deck?.update(a.box,{enabled:false})}catch{}}active=[];stage.replaceChildren();}
 function clear(){token='';root.hidden=true;cleanup();}
 dismiss.onclick=()=>{root.hidden=true;cleanup();};
 function art(box,row){
  const fallback=make('img','vw-fallback');fallback.alt='';fallback.decoding='async';
  // A known authored full figure appears immediately while the victory sprite loads.
  if(standing[row.character])fallback.src=new URL(standing[row.character],import.meta.url).href;
  else {const url=deps?.standingUrl?.(row.character);if(url)fallback.src=url;}
  fallback.onerror=()=>fallback.remove();box.append(fallback);
  const spec=victoryArt[row.character];
  if(spec?.src){
   const image=make('img');image.decoding='async';
   image.onload=()=>{
    if(!box.isConnected)return;
    try{
     const {x,y,w,h}=spec;if(!(w>0&&h>0&&x>=0&&y>=0&&x+w<=image.naturalWidth&&y+h<=image.naturalHeight))throw Error('victory crop outside image');
     const sheet=make('canvas');sheet.width=w;sheet.height=h;
     const sc=sheet.getContext('2d',{willReadFrequently:true});sc.drawImage(image,x,y,w,h,0,0,w,h);
     const r=spriteCrop(sc.getImageData(0,0,w,h).data,w,h,true)||{x:0,y:0,w,h};
     const out=make('canvas','vw-crop');out.width=r.w;out.height=r.h;out.setAttribute('aria-hidden','true');
     out.getContext('2d').drawImage(sheet,r.x,r.y,r.w,r.h,0,0,r.w,r.h);
     box.append(out);box.dataset.cropped='true';box.dataset.victoryArt=spec.kind||'existing';fallback.hidden=true;
    }catch{renderDeck();}
   };
   image.onerror=renderDeck;image.src=new URL(spec.src,import.meta.url).href;
   return;
  }
  renderDeck();
  function renderDeck(){
  if(!box.isConnected||!deps?.createBattleSpriteDeck)return;
  try{deck??=deps.createBattleSpriteDeck(doc,win);}catch{return;}
  const a={box,observer:null,timer:null};active.push(a);
  function crop(){
   if(!box.isConnected)return;
   const source=box.querySelector('canvas.authored-battle-sprite');if(!source||source.hidden||box.dataset.authored!=='true')return;
   try{
    const ctx=source.getContext('2d',{willReadFrequently:true}),r=spriteCrop(ctx.getImageData(0,0,source.width,source.height).data,source.width,source.height,true);if(!r)return;
    let out=box.querySelector('canvas.vw-crop');if(!out){out=make('canvas','vw-crop');out.width=280;out.height=340;out.setAttribute('aria-hidden','true');box.append(out);}
    const c=out.getContext('2d'),scale=Math.min(260/r.w,326/r.h),w=r.w*scale,h=r.h*scale;
    c.clearRect(0,0,out.width,out.height);c.imageSmoothingEnabled=false;c.drawImage(source,r.x,r.y,r.w,r.h,(out.width-w)/2,out.height-h-4,w,h);
    box.dataset.cropped='true';fallback.hidden=true;
   }catch{}
  }
  a.observer=typeof win.MutationObserver==='function'?new win.MutationObserver(crop):null;
  a.observer?.observe(box,{attributes:true,attributeFilter:['data-authored','data-authored-frame','data-authored-action']});
  a.timer=win.setTimeout(()=>a.observer?.disconnect(),9000);
  try{deck.update(box,{enabled:true,name:row.character,heading:deps.victoryHeading?.(row.character)||{x:0,y:1},action:'victory',event:'versus-winner',reduced:win.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches===true});crop();}catch{}
  }
 }
 function show(key,data){
  if(!data)return;
  if(token===key)return;
  cleanup();token=key;
  root.hidden=false;root.dataset.draw=String(data.draw);fit();
  badge.textContent=data.draw?'MATCH DRAW':'★  WINNER  ★';
  title.textContent=data.title;
  note.textContent=data.draw?'互いの健闘を称えよう！':data.rows.length>1?'見事な勝利！ 勝者たちに拍手を！':'見事な勝利！ 勝者に大きな拍手を！';
  stage.dataset.count=String(data.rows.length);
  for(const row of data.rows){
   const card=make('article','vw-fighter'),box=make('div','vw-art'),label=make('strong','vw-name',row.character),seat=make('small','vw-seat',row.label||''),line=victoryComment(row.character,row.variant),quote=make('p','vw-quote',line.startsWith('［')?line:'「'+line+'」');
   box.setAttribute('aria-hidden','true');card.append(box,label,quote,seat);stage.append(card);art(box,row);
  }
 }
 return {show,clear};
}
