// Campaign-only character command profiles. Values are provisional tuning.
const profiles={
 'レイン':{
 quick:{damage:11,range:12},heavy:{damage:28,range:12},
 fire:{name:'貫通射撃',tc:4,impact:3,sc:4,damage:23,range:12,area:'ray'},
 analyzer:{name:'アナライザー',tc:5,impact:5,sc:3,level:0,analysis:true},
 jumpSlash:{damage:16}
 },
 'ロザ':{dodge:{sc:1}},
 '那由多':{
 quick:{damage:1,level:0},heavy:{damage:1,level:0},jumpSlash:{damage:1,level:0},
 fire:{name:'狐火',tc:9,impact:8,sc:6,damage:66,level:4,area:'fox',radius:3}
 }
};
export function characterCommand(name,id,base){
 const p=profiles[name]?.[id];return p?{...base,...p,id}:base;
}
export function allowsCommand(name,id){return id!=='analyzer'||name==='レイン'}
export function straight(from,to,range=12){if(!from||!to)return false;const dx=to.x-from.x,dy=to.y-from.y,n=Math.max(Math.abs(dx),Math.abs(dy));return n>0&&n<=range&&(dx===0||dy===0||Math.abs(dx)===Math.abs(dy))}
export function foxRange(from,to,radius=3){return !!from&&!!to&&Math.max(Math.abs(to.x-from.x),Math.abs(to.y-from.y))<=radius}
export function rayCells(from,to,grid,range=12){
 if(!straight(from,to,range))return [];
 const dx=Math.sign(to.x-from.x),dy=Math.sign(to.y-from.y),cells=[];
 for(let i=1;i<=range;i++){const x=from.x+dx*i,y=from.y+dy*i;if(x<0||y<0||x>=grid.columns||y>=grid.rows)break;cells.push({x,y})}
 return cells;
}
export function foxCells(from,grid,radius=3){
 const cells=[];for(let y=Math.max(0,from.y-radius);y<=Math.min(grid.rows-1,from.y+radius);y++)for(let x=Math.max(0,from.x-radius);x<=Math.min(grid.columns-1,from.x+radius);x++)if(x!==from.x||y!==from.y)cells.push({x,y});return cells;
}
export const analysisDuration=10;
export const analysisMultiplier=2;
