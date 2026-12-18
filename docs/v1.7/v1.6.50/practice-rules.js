import {canWalkHeight} from './elevation.js';
import {mapPassable,reachableStep} from './content-core.js';
export const DUMMY_MODES=Object.freeze(['idle','quick','heavy','fire','guard']);
export function chooseDummy(mode,from,to,canReserve,map){
 if(!DUMMY_MODES.includes(mode)||mode==='idle')return null;
 if(mode==='guard')return canReserve('guard')?{id:'guard'}:{id:'wait'};
 const gap=Math.max(Math.abs(from.x-to.x),Math.abs(from.y-to.y));
 if(mode==='fire'||gap<=1)return canReserve(mode)?{id:mode}:{id:'wait'};
 const step=reachableStep(from,to,(p,from)=>mapPassable(map,p)&&canWalkHeight({elevation:map.tiles},from,p),map.width,map.height);
 return step&&canReserve('move',step)?{id:'move',destination:step}:{id:'wait'};
}
export function dummyHP(hp,maxHP,unlimited){return unlimited&&hp<=0?maxHP:hp;}
let cachedGraphics;
export function dummyGraphics(){
 if(cachedGraphics)return cachedGraphics;
 const c=document.createElement('canvas');c.width=160;c.height=112;const g=c.getContext('2d');
 for(let i=0;i<8;i++){g.save();g.translate(i%4*40,Math.floor(i/4)*56);
 const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 r(8,48,24,5,'#202129');r(12,46,16,2,'#97816a');r(18,27,4,22,'#8f6541');r(16,6,8,12,'#ceb98a');r(15,8,10,8,'#ae9466');r(17,8,6,3,'#ddd0a2');r(19,12,2,2,'#412e28');
 r(5,19,30,6,'#72513e');r(7,19,26,2,'#b68a58');r(10,17,20,20,'#bc945f');r(12,19,16,16,'#473128');r(14,21,12,12,'#bf663f');r(17,24,6,6,'#f8d09a');r(19,26,2,2,'#863727');r(10,34,20,3,'#79573e');r(15,38,10,3,'#bb8d53');g.restore()}
 return cachedGraphics={mode:'layered',width:40,height:56,columns:4,rows:2,order:['cast'],layers:{cast:c.toDataURL('image/png')}};
}
