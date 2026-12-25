// Local arena catalog. Numeric IDs match the story author's map numbering.
import {campaignMap,mapNames} from '../v1.6.9/field-maps.js?v=1';
export const W=680,H=400;
const goalCounts=[2,2,2,3,4,2,3,3,1,2,2,2,3,2,2,2,1,2,4,1,2,1];
export const campaignChoices=mapNames.map((name,i)=>({id:'story-'+(i+1),no:numberForLater('story-'+(i+1)),label:name,name,index:i}));
function numberForLater(id){let h=2166136261;for(const c of 'id:'+id)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
export function campaignScene(item){return campaignMap(item.name,Array(goalCounts[item.index]).fill(''));}
export const numberFor=id=>{let h=2166136261;for(const c of 'id:'+id)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const ID=/^[a-z0-9][a-z0-9-]{0,79}$/;
const nameFor=m=>String(m.label||m.name||'').trim();
export function normalize(m){
 if(!m||!ID.test(m.id)||!Number.isInteger(m.width)||m.width<6||m.width>24||!Number.isInteger(m.height)||m.height<5||m.height>24)throw Error('マップのID・サイズ（6〜24列、5〜24行）を確認してください');
 if(typeof m.label!=='undefined'&&typeof m.label!=='string'||!Array.isArray(m.tiles)||m.tiles.length!==m.height||m.tiles.some(s=>typeof s!=='string'||s.length!==m.width||!/^[#g.]+$/.test(s)))throw Error('マップのマス情報が不正です（#＝壁、g＝床）');
 const label=nameFor(m);if(!label||label.length>100||/[<>\u0000]/.test(label))throw Error('マップ名は1〜100文字');
 const no=numberFor(m.id);if(m.no!=null&&m.no!==no)throw Error('マップ識別番号が一致しません');
 return {id:m.id,no,label,name:label,width:m.width,height:m.height,tiles:m.tiles.map(s=>s.replaceAll('.','g'))};
}
export function fresh(label='新規マップ',id='arena-'+crypto.randomUUID().replaceAll('-','').slice(0,24),width=12,height=8){return normalize({id,label,width,height,tiles:Array.from({length:height},()=> 'g'.repeat(width))});}
export function walls(m){if(!m)return null;const out=[],sx=W/m.width,sy=H/m.height;for(let y=0;y<m.height;y++)for(let x=0;x<m.width;){if(m.tiles[y][x]!=='#'){x++;continue}let e=x+1;while(e<m.width&&m.tiles[y][e]==='#')e++;out.push([x*sx,y*sy,(e-x)*sx,sy]);x=e}return out;}
export const presets=[fresh('障害物なし','preset-open'),normalize({...fresh('四つの障害物','preset-blocks'),tiles:['gggggggggggg','gggggggggggg','ggg#gggg#ggg','ggg#gggg#ggg','gggggggggggg','ggg#gggg#ggg','gggggggggggg','gggggggggggg']}),normalize({...fresh('中央の通路','preset-corridor'),tiles:['ggggg##ggggg','ggggg##ggggg','ggggg##ggggg','gggggggggggg','gggggggggggg','ggggg##ggggg','ggggg##ggggg','ggggg##ggggg']})];
export function placements(m,ids,scene=null){
 if(!m)return null;
 const width=scene?.width||W,height=scene?.height||H,ws=scene?scene.world.obstacles.map(o=>[o.x,o.y,o.w,o.h]):walls(m),points=[];for(let y=21;y<height-20;y+=20)for(let x=21;x<width-20;x+=20)if(!ws.some(([l,t,w,h])=>x>=l-15&&x<=l+w+15&&y>=t-15&&y<=t+h+15))points.push({x,y});
 const keys=new Map(points.map(p=>[p.x+','+p.y,p])),seen=new Set,components=[];
 for(const p of points){if(seen.has(p))continue;const q=[p];seen.add(p);for(let i=0;i<q.length;i++)for(const [dx,dy] of [[20,0],[-20,0],[0,20],[0,-20]]){const r=keys.get((q[i].x+dx)+','+(q[i].y+dy));if(r&&!seen.has(r)){seen.add(r);q.push(r)}}components.push(q);}
 const pool=components.sort((a,b)=>b.length-a.length)[0]||[],used=[],out={},counts=[0,0];
 for(const id of ids){const side=id.startsWith('enemy')?1:0,tx=side?width*.85:width*.15,ty=height*(.19+.20*counts[side]++);const p=pool.filter(p=>used.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>=40)).sort((a,b)=>Math.hypot(a.x-tx,a.y-ty)-Math.hypot(b.x-tx,b.y-ty))[0];if(!p)throw Error('キャラクター全員を置ける連続した通路が足りません');used.push(p);out[id]=p;}
 if(ids.length>1&&Math.max(...used.map(p=>p.x))-Math.min(...used.map(p=>p.x))<80)throw Error('対戦できる横幅が足りません');
 return out;
}
const KEY='gedou.versus.maps.56';
export function loadMaps(){try{return JSON.parse(localStorage.getItem(KEY)||'[]').map(normalize)}catch{return []}}
export function saveMaps(maps){localStorage.setItem(KEY,JSON.stringify(maps.map(normalize)))}
export function authoredMaps(){const out=[];for(const key of ['gedou.live-author.56.draft','gedou.live-author.56.release'])try{const data=JSON.parse(localStorage.getItem(key)||'null');for(const x of (data?.data||data)?.maps||[]){try{out.push(normalize(x))}catch{}}}catch{}return out;}
export function arenaFor(m,ids){if(!m)return null;const scene=m.index!=null?campaignScene(m):null;return {label:m.label,no:m.no,scene,width:scene?.width||W,height:scene?.height||H,walls:scene?scene.world.obstacles.map(o=>[o.x,o.y,o.w,o.h]):walls(m),spawn:placements(m,ids,scene)};}
export function imported(raw){const candidates=Array.isArray(raw)?raw:raw?.maps||raw?.data?.maps||[raw];if(!Array.isArray(candidates)||!candidates.length||candidates.length>400)throw Error('読み込めるマップがありません');return candidates.map(normalize);}
