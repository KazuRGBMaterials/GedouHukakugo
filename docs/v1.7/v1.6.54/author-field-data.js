/* Data-only edits for existing campaign fields. Leave all undesignated map data intact. */
(function (g) {
 'use strict';
 const TILE=64, MAX_PIXEL=20000;
 const maps=Object.freeze({"ラボ・歩行試験":[11,8,2],"シェルター外縁":[16,10,2],"遺跡・外周":[17,11,2],"居住区":[13,9,3],"ロザの家・裏口":[18,12,4],"荒野・追跡を振り切れ":[19,12,2],"アジト潜入":[17,12,3],"シェルター深部":[15,13,3],"バベル出口":[10,11,1],"収容区・ロザを捜せ":[16,12,2],"遺跡・父の足跡":[17,12,2],"帰路":[19,10,2],"中庭":[13,11,3],"前線・退路確保":[18,12,2],"盾の前":[12,10,2],"増援の発生源へ":[17,13,2],"岩場・出力試験":[13,10,1],"滑走路・加速":[22,7,2],"一本道・百の影":[24,9,4],"次元城・係留区":[15,13,1],"帰還・荒野":[16,11,2],"赤銅色の地平線":[20,10,1]});
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const record=o=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&(Object.getPrototypeOf(o)===Object.prototype||Object.getPrototypeOf(o)===null);
 const integer=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
 const validKeys=(o,keys)=>Object.keys(o).every(k=>keys.includes(k));
 const coord=p=>{
  if(!record(p)||!validKeys(p,['x','y'])||!integer(p.x,0,MAX_PIXEL)||!integer(p.y,0,MAX_PIXEL))throw Error('座標は 0〜20000 の整数です');
  return {x:p.x,y:p.y};
 };
 function validate(input={}){
  if(!record(input)||Object.keys(input).length>30)throw Error('フィールド編集データの形式が不正です');
  const out={};
  for(const [name,r] of Object.entries(input)){
   if(!own(maps,name)||!record(r)||!validKeys(r,['spawn','targets','tiles']))throw Error('マップ名または編集項目が無効です');
   const row={},[width,height,count]=maps[name];
   const inLayout=p=>{const q=coord(p);if(q.x>=width*TILE||q.y>=height*TILE)throw Error('マップ外の座標です：'+name);return q;};
   if(own(r,'spawn'))row.spawn=inLayout(r.spawn);
   if(own(r,'targets')){
    if(!record(r.targets)||Object.keys(r.targets).length>30)throw Error('目標指定の形式が不正です');
    const t={};
    for(const [k,p] of Object.entries(r.targets)){
     if(!/^(0|[1-9][0-9]?)$/.test(k)||Number(k)>=count)throw Error('目標番号が不正です');
     t[k]=inLayout(p);
    }
    if(Object.keys(t).length)row.targets=t;
   }
   if(own(r,'tiles')){
    if(!record(r.tiles)||Object.keys(r.tiles).length>1000)throw Error('マス指定の形式が不正です（最大1000）');
    const tiles={};
    for(const [xy,v] of Object.entries(r.tiles)){
     if(!/^(0|[1-9][0-9]?),([1-9][0-9]?|0)$/.test(xy)||!['wall','open'].includes(v))throw Error('マスの座標または壁／通行の指定が不正です');
     const [x,y]=xy.split(',').map(Number);if(x>=width||y>=height)throw Error('マップ外のマスです：'+name);
     tiles[xy]=v;
    }
    if(Object.keys(tiles).length)row.tiles=tiles;
   }
   if(Object.keys(row).length)out[name]=row;
  }
  return out;
 }
 const overlaps=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 const clip=(a,b)=>{const x=Math.max(a.x,b.x),y=Math.max(a.y,b.y),X=Math.min(a.x+a.w,b.x+b.w),Y=Math.min(a.y+a.h,b.y+b.h);return {x,y,w:X-x,h:Y-y};};
 function subtract(r,cut){
  if(!overlaps(r,cut))return [r];
  const i=clip(r,cut),X=r.x+r.w,Y=r.y+r.h;
  return [[r.x,r.y,r.w,i.y-r.y],[r.x,i.y+i.h,r.w,Y-i.y-i.h],[r.x,i.y,i.x-r.x,i.h],[i.x+i.w,i.y,X-i.x-i.w,i.h]]
   .filter(([, ,w,h])=>w>0&&h>0).map(([x,y,w,h])=>({...r,x,y,w,h}));
 }
 function apply(scene,raw){
  if(!raw)return scene;
  const edit=validate({[scene.name]:raw})[scene.name];
  if(!edit)return scene;
  const inside=(p,label,r=0)=>{
   if(p.x<r||p.x>=scene.width-r||p.y<r||p.y>=scene.height-r)throw Error(label+'がマップ外です');
   return p;
  };
  const objects=[...scene.objects];
  let obs=[...scene.world.obstacles];
  for(const [key,kind] of Object.entries(edit.tiles??{})){
   const [x,y]=key.split(',').map(Number),r={x:x*TILE,y:y*TILE,w:TILE,h:TILE,type:'wall',solid:true};
   if(r.x+r.w>scene.width||r.y+r.h>scene.height)throw Error('変更するマスがマップ外です：'+key);
   if(kind==='wall'){
    if(!obs.some(o=>o.type==='wall'&&o.x<=r.x&&o.y<=r.y&&o.x+o.w>=r.x+r.w&&o.y+o.h>=r.y+r.h)){obs.push(r);objects.push(r)}
   }else{
    obs=obs.flatMap(o=>subtract(o,r));
    // Remove an opened masonry span, but preserve non-masonry artwork and props.
    for(let i=objects.length-1;i>=0;i--)if(objects[i].type==='wall'&&overlaps(objects[i],r))objects.splice(i,1,...subtract(objects[i],r));
   }
  }
  const spawn=edit.spawn?inside(edit.spawn,'開始位置',14):scene.spawn;
  if((edit.spawn||edit.tiles)&&obs.some(o=>overlaps(o,{x:spawn.x-12,y:spawn.y-12,w:24,h:24}))){
   const blockedBefore=scene.world.obstacles.some(o=>overlaps(o,{x:scene.spawn.x-12,y:scene.spawn.y-12,w:24,h:24}));
   if(edit.spawn||!blockedBefore)throw Error('開始位置を壁のないマスに置いてください');
  }
  for(const k of Object.keys(edit.targets??{}))if(Number(k)>=scene.targets.length)throw Error('このマップにない目標番号です：'+(Number(k)+1));
  const targets=scene.targets.map((t,i)=>edit.targets?.[i]?{...t,...inside(edit.targets[i],'目標 '+(i+1))}:t);
  // Do not allow newly added walls on top of any existing or moved objective.
  for(const [k,kind] of Object.entries(edit.tiles??{}))if(kind==='wall'&&targets.some(t=>Math.floor(t.x/TILE)+','+Math.floor(t.y/TILE)===k))throw Error('目標があるマスには壁を置けません');
  return {...scene,spawn,targets,route:targets.map(p=>[p.x,p.y]),objects,world:{...scene.world,obstacles:obs}};
 }
 g.GedouAuthorFields=Object.freeze({TILE,validate,apply});
})(globalThis);
