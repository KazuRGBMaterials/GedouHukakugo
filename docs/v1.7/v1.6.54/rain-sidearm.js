// Screen-space art only. Shared by story cut-ins and the field firing animation.
(function (root) {
 const polygon=(c,points,fill,stroke=null)=>{
  c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill();
  if(stroke){c.strokeStyle=stroke;c.lineWidth=.8;c.stroke();}
 };
 function draw(c,x,y,scale=1,angle=0) {
  if(!(scale>0))return;
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);c.lineJoin='round';
  const steel=c.createLinearGradient(0,-4,0,3);
  steel.addColorStop(0,'#9ba9b5');steel.addColorStop(.23,'#535e69');steel.addColorStop(.72,'#2d353e');steel.addColorStop(1,'#151d26');
  polygon(c,[[-25,-2],[-3,-2],[0,0],[0,2],[-13,2],[-15,4],[-17,12],[-25,12],[-26,10],[-23,3],[-26,1]],'#242c36','#101820');
  polygon(c,[[-25,-4],[-3,-4],[0,-3],[0,1],[-25,1],[-27,0],[-27,-2]],steel,'#141c24');
  polygon(c,[[-24,4],[-18,4],[-20,11],[-24,11],[-25,10]],'#434d56');
  c.strokeStyle='#252e37';c.lineWidth=1.3;c.beginPath();c.moveTo(-16.8,3);c.lineTo(-12.3,3);c.quadraticCurveTo(-11.9,8,-15.9,8);c.lineTo(-18.3,8);c.stroke();
  c.strokeStyle='#78838d';c.lineWidth=.6;c.beginPath();c.moveTo(-16,4);c.quadraticCurveTo(-14.5,4.8,-16,6.4);c.stroke();
  c.fillStyle='#afbac3';c.fillRect(-20,-3.3,15,.7);
  c.fillStyle='#1b222a';for(let j=0;j<4;j++)c.fillRect(-25+j*1.1,-2.3,.55,2.6);
  c.fillRect(-25,-6,2.6,2);c.fillRect(-4,-5.5,1.8,1.8);c.fillRect(-1.5,-2,1.5,2.2);
  c.restore();
 }
 root.GedouRainSidearm=Object.freeze({draw});
})(globalThis);
