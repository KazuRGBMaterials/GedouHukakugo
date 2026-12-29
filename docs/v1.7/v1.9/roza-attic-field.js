// The hidden loft in Roza's home is part of the actual map, not a dialogue-only decal.
// Preserve the four objective order and the checkpoint index, while moving Koro to a safe corner.
export function prepareRozaAttic(scene){
 if(scene.name!=='ロザの家・裏口'||scene.world.width!==1152||scene.world.height!==768)return scene;
 const koro=scene.targets.find(t=>t.type==='koro');
 if(!koro||scene.rozaAttic)return scene;
 const bed=scene.objects.find(o=>o.type==='bed'&&o.x===256&&o.y===128);
 // Make the upstairs corner usable; keep the bed elsewhere in the house.
 if(bed){const old={...bed};bed.x=640;bed.y=448;
  const collision=scene.world.obstacles.find(o=>o===bed||o.type===old.type&&o.x===old.x&&o.y===old.y&&o.w===old.w&&o.h===old.h);
  if(collision){collision.x=bed.x;collision.y=bed.y;}
 }
 // Left-hand access is the ladder. The two small beams are real collision and sight blockers.
 const rails=[{type:'beam',x:252,y:244,w:210,h:14,solid:true},{type:'beam',x:448,y:128,w:14,h:130,solid:true}];
 scene.objects.push(...rails);scene.world.obstacles.push(...rails);
 Object.assign(koro,{x:215,y:156,facing:'SE',attic:true});
 const i=scene.targets.indexOf(koro);scene.route[i]=[koro.x,koro.y];
 scene.rozaAttic={x:192,y:128,w:270,h:130,access:{x:207,y:240,w:36,h:50},koro,rails};
 return scene;
}
export function paintRozaAttic(ctx,scene){
 const a=scene.rozaAttic;if(!a)return;
 const {x,y,w,h}=a;ctx.save();
 // A recessed, dark timber floor, gabled braces and an actual ladder leading from the room.
 const g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#211d22');g.addColorStop(.45,'#544033');g.addColorStop(1,'#75543b');
 ctx.fillStyle='#1b151ccc';ctx.fillRect(x-2,y-3,w+3,h+9);
 ctx.fillStyle=g;ctx.fillRect(x,y,w-14,h-12);
 for(let i=0;i<8;i++){let yy=y+7+i*15;ctx.strokeStyle=i%2?'#b0875455':'#2b211cbb';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x+3,yy);ctx.lineTo(x+w-16,yy+1);ctx.stroke();
  for(let j=0;j<5;j++){let xx=x+14+((j*47+i*19)%(w-38));ctx.strokeStyle='#a780513f';ctx.beginPath();ctx.moveTo(xx,yy+3);ctx.lineTo(xx+18,yy+4);ctx.stroke();}
 }
 const beam=(x1,y1,x2,y2)=>{ctx.lineCap='square';ctx.strokeStyle='#241b1bcf';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.strokeStyle='#74543e';ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle='#a98458';ctx.lineWidth=1.6;ctx.stroke();};
 beam(x+4,y+7,x+w-19,y+7);beam(x+6,y+8,x+6,y+77);beam(x+w-19,y+8,x+w-19,y+h-16);
 beam(x+65,y+h-7,x+w-6,y+h-7);beam(x+84,y+7,x+52,y+43);beam(x+w-70,y+7,x+w-33,y+42);
 // Deep shade in the nook where Koro curls up.
 const shadow=ctx.createRadialGradient(x+23,y+27,4,x+23,y+27,76);shadow.addColorStop(0,'#110f17b8');shadow.addColorStop(1,'#110f1700');ctx.fillStyle=shadow;ctx.fillRect(x+3,y+10,125,97);
 // The ladder occupies the actual gap in the lower rail, with rungs visible from above.
 const l=a.access;ctx.fillStyle='#211b24b0';ctx.fillRect(l.x-3,l.y-4,l.w+6,l.h+7);
 ctx.fillStyle='#68472f';ctx.fillRect(l.x,l.y,5,l.h);ctx.fillRect(l.x+l.w-5,l.y,5,l.h);
 ctx.fillStyle='#c5a06c';ctx.fillRect(l.x+1,l.y,2,l.h);ctx.fillRect(l.x+l.w-4,l.y,2,l.h);
 for(let n=0;n<5;n++){const yy=l.y+4+n*10;ctx.fillStyle='#9a7048';ctx.fillRect(l.x+4,yy,l.w-8,4);ctx.fillStyle='#c2a174';ctx.fillRect(l.x+4,yy,l.w-8,1);}
 ctx.textAlign='right';ctx.font='bold 12px system-ui';ctx.fillStyle='#241c16b5';ctx.fillRect(x+w-88,y+13,68,19);ctx.fillStyle='#e1c59b';ctx.fillText('天井裏',x+w-25,y+27);
 ctx.restore();
}
