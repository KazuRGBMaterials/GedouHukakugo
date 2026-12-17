// Data-only elevation rules. Slopes count as a transition, not a high attack platform.
export const heightTile=(grid,p)=>grid.elevation?.[p.y]?.[p.x]||'g';
export const isHigh=(grid,p)=>!!grid&&!!p&&heightTile(grid,p)==='h';
export const canWalkHeight=(grid,from,to)=>!isHigh(grid,to)||isHigh(grid,from)||heightTile(grid,from)==='s';
export function canClimbHeight(grid,from,to){
 return !!from&&!!to&&!isHigh(grid,from)&&isHigh(grid,to)&&Math.abs(from.x-to.x)+Math.abs(from.y-to.y)>=1&&Math.max(Math.abs(from.x-to.x),Math.abs(from.y-to.y))<=2;
}
export function defaultElevation(columns,rows,occupied=[]){
 const tiles=Array.from({length:rows},()=>Array(columns).fill('g'));
 const has=(x,y)=>occupied.some(p=>x>=p.x&&x<p.x+(p.span||1)&&y>=p.y&&y<p.y+(p.span||1));
 // Keep the central deployment zone clear; try corners until a complete platform fits.
 for(const [x,y,dx,dy] of [[0,0,1,1],[columns-1,0,-1,1],[0,rows-1,1,-1],[columns-1,rows-1,-1,-1]]){
  const high=[[x,y],[x+dx,y],[x,y+dy],[x+dx,y+dy]],slopes=[[x+2*dx,y],[x+2*dx,y+dy]];
  const all=[...high,...slopes];if(all.some(([a,b])=>a<0||b<0||a>=columns||b>=rows||has(a,b)))continue;
  for(const [a,b] of high)tiles[b][a]='h';for(const [a,b] of slopes)tiles[b][a]='s';break;
 }
 return tiles.map(r=>r.join(''));
}
