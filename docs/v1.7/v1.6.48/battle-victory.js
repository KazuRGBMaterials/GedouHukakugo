// Presentation only: victory poses never change outcomes, party state or turn timing.
export const continuationLabel='To Be Continued';
const native=Object.freeze({'ロザ':{x:1,y:0},'那由多':{x:-1,y:0},'レイン':{x:-1,y:0},'メイジ':{x:-1,y:0}});
export function victoryMood(battle,side,party,foes,{competition=false}={}){
 if(battle?.phase!=='finished'||!(battle[side]?.hp>0))return '';
 if(battle.grid?.versusMode==='ffa')return competition&&battle.grid.versusWinner===side?'cheer':'';
 const won=battle.outcome==='勝利'||battle.outcome==='中枢停止';
 const team=won?party:competition&&battle.outcome==='敗北'?foes:[];
 if(!team.includes(side))return '';
 return battle.outcome==='中枢停止'||team.some(s=>battle[s]&&battle[s].hp<=0)?'quiet':'cheer';
}
export function victoryHeading(name){return Object.hasOwn(native,name)?native[name]:null;}
