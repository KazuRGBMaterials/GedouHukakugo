/* Common centaur rush rules shared by both battle entry pages. */
(function(root){
 'use strict';
 const NAME='ケンタウロス型サイボーグ';
 const here=typeof document!=='undefined'?document.currentScript.src:'https://example.invalid/centaur-rush.js';
 const asset=file=>new URL(file,here).href;
 const encounter=bridge=>!!bridge&&!bridge.freeVersus&&!bridge.tutorial&&!bridge.fieldEncounter&&!bridge.revisit&&bridge.c===4&&bridge.event?.[0]==='追手'&&String(bridge.event?.[3])==='2';
 const isRushActor=name=>name==='メイジ'||name===NAME;
 const command=(base,id)=>({...base,id,name:'突撃',area:'mageRush',centaurRush:true,radius:3,requires:null,tc:4,impact:3,sc:3,level:2,color:'blue',damage:24});
 // A shared impact slot and intersecting, oppositely directed paths are required.
 // Include diagonal segment crossings and face-to-face tile swaps.
 const orient=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
 const between=(a,b,p)=>p.x>=Math.min(a.x,b.x)&&p.x<=Math.max(a.x,b.x)&&p.y>=Math.min(a.y,b.y)&&p.y<=Math.max(a.y,b.y);
 function intersects(a,b,c,d){
  const x=orient(a,b,c),y=orient(a,b,d),z=orient(c,d,a),w=orient(c,d,b);
  return ((x>0&&y<0||x<0&&y>0)&&(z>0&&w<0||z<0&&w>0))||x===0&&between(a,b,c)||y===0&&between(a,b,d)||z===0&&between(c,d,a)||w===0&&between(c,d,b);
 }
 function collision(a,b,c,d,pathA=[b],pathB=[d]){
  if(!a||!b||!c||!d)return false;
  const dot=(b.x-a.x)*(d.x-c.x)+(b.y-a.y)*(d.y-c.y);
  if(dot>=0)return false;const p=[a,...pathA],q=[c,...pathB];
  return p.slice(1).some((v,i)=>q.slice(1).some((w,j)=>intersects(p[i],v,q[j],w)));
 }
 const graphics=Object.freeze({mode:'layered',width:64,height:64,columns:4,rows:2,order:['cast'],layers:{cast:asset('centaur-battle.webp')},hdMob:true,directionFrames:[0,1,2,3,4,5,6,7]});
 const api={NAME,encounter,isRushActor,command,collision,graphics,cutinURL:asset('centaur-rush-clash.webp')};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouCentaurRush=Object.freeze(api);
})(globalThis);
