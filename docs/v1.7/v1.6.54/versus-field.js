// Synchronized free-movement practice arena; no story save or campaign state.
export const WIDTH=680,HEIGHT=400;
export const WALLS=Object.freeze([[310,40,60,88],[310,272,60,88],[145,174,66,52],[469,174,66,52]]);
const radius=13,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const faces=['S','SE','E','NE','N','NW','W','SW'];
const tight=(x,y)=>WALLS.some(([l,t,w,h])=>x>=l-radius&&x<=l+w+radius&&y>=t-radius&&y<=t+h+radius);
function eligible(rule,side,foe){return side!==foe&&(rule==='ffa'||side.startsWith('enemy')!==foe.startsWith('enemy'));}
export function makeField(roster,rule){
 const p={};
 const teams=[0,0];
 for(const [id,s] of Object.entries(roster)){
  const group=id.startsWith('enemy')?1:0,n=teams[group]++;
  p[id]={x:group?588:92,y:78+80*n,dx:group?-1:1,dy:0,face:group?'W':'E',hp:s.hp,maxHp:s.hp,character:s.character,wait:0,flash:0};
 }
 return {p,rule,tick:0,phase:'running',winner:''};
}
function move(players,side,x,y){
 const p=players[side],ok=(x,y)=>!tight(x,y)&&!Object.entries(players).some(([id,e])=>id!==side&&e.hp>0&&Math.hypot(x-e.x,y-e.y)<radius*2);
 x=clamp(x,radius,WIDTH-radius);y=clamp(y,radius,HEIGHT-radius);
 if(ok(x,p.y))p.x=x;
 if(ok(p.x,y))p.y=y;
}
function openLine(a,b){
 for(let i=1;i<8;i++){const t=i/8;if(tight(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t))return false;}
 return true;
}
export function advanceField(field,roster,input){
 if(field.phase!=='running')return false;
 let changed=false;
 for(const [side,p] of Object.entries(field.p)){
  if(!p.hp)continue;
  if(p.wait)p.wait--;if(p.flash){p.flash--;changed=true;}
  const row=roster[side],opponents=Object.entries(field.p).filter(([id,e])=>e.hp&&eligible(field.rule,side,id)).map(([,e])=>e);
  let v=input[side];
  if(!row.uid){
   if(p.character==='テストダミー')continue;
   const near=opponents.sort((a,b)=>gap(p,a)-gap(p,b))[0];
   if(near){
    const dx=near.x-p.x,dy=near.y-p.y;
    const blocked=tight(p.x+Math.sign(dx)*18,p.y);
    const route=p.y<200?150:250;
    const detour=Math.abs(p.x-near.x)>100&&blocked&&Math.abs(p.y-route)>8;
    v={dx:detour?0:Math.abs(dx)>12?Math.sign(dx):0,dy:detour?Math.sign(route-p.y):Math.abs(dy)>12?Math.sign(dy):0,attack:gap(p,near)<=72};
   }
  }
  if(!v)continue;
  const {dx,dy}=v;
  if(dx||dy){
   p.dx=dx;p.dy=dy;p.face=faces[(Math.round(Math.atan2(dx,dy)/(Math.PI/4))+8)%8];
   const d=(row.uid?14:10)/Math.hypot(dx,dy);move(field.p,side,p.x+dx*d,p.y+dy*d);changed=true;
  }
  if(v.attack&&!p.wait){
   const reach=p.character==='レイン'?133:p.character==='那由多'?94:72;
   p.wait=p.character==='レイン'?4:5;p.flash=2;changed=true;
   const mag=Math.hypot(p.dx,p.dy)||1;
   for(const e of opponents.sort((a,b)=>gap(p,a)-gap(p,b))){
    const length=gap(p,e);
    if(length>reach||!length||((e.x-p.x)*p.dx+(e.y-p.y)*p.dy)/(length*mag)<.38||!openLine(p,e))continue;
    e.hp=Math.max(0,e.hp-(p.character==='メイジ'?22:18));
    if(p.character!=='那由多')break;
   }
  }
 }
 const alive=Object.keys(field.p).filter(s=>field.p[s].hp>0);
 const groups=new Set(alive.map(s=>field.rule==='ffa'?s:s.startsWith('enemy')?'B':'A'));
 if(groups.size<=1){field.phase='finished';field.winner=[...groups][0]||'draw';changed=true;}
 if(changed)field.tick++;
 return changed;
}
