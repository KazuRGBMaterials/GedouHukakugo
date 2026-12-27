(function(g){'use strict';
const slots=['quick','heavy','fire','jumpSlash'];
const num=id=>{let h=2166136261;const s='id:'+id;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
const actorNo=name=>num('actor-'+name);
const motionNo=(name,slot)=>num('motion-'+name+'-'+slot);
const validNum=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const base={quick:[2,1,2,1,'yellow',12],heavy:[3,3,3,2,'blue',24],fire:[5,3,4,3,'red',26],jumpSlash:[3,2,3,2,'blue',24]};
function template(actor,slot){
 const B=g.GedouAuthorBattle;if(!B?.names.includes(actor)||!slots.includes(slot))throw Error('未対応の技です');
 let [tc,impact,sc,level,color,damage]=base[slot];damage=B.defaultPower(actor,slot);
 if(actor==='メイジ'&&slot==='jumpSlash')impact=1;
 if(actor==='ロザ'){if(slot==='jumpSlash'){tc=2;impact=2;sc=2;}else{tc=1;impact=1;sc=1;}}
 if(actor==='レイン'&&slot==='fire'){tc=4;impact=3;sc=4;}
 if(actor==='那由多'){if(slot==='fire'){tc=9;impact=8;sc=6;level=4;}else level=0;}
 if(actor==='パッツェ'&&slot==='fire'){tc=7;impact=6;sc=4;}
 const id='skill-'+actor+'-'+slot;return {id,no:num(id),label:B.attackLabel(actor,slot).split('／')[0],source:id,params:{tc,impact,sc,level,color,damage}};
}
function validate(raw){raw??={};const B=g.GedouAuthorBattle,skills=raw.skills??[],bindings=raw.bindings??[];if(!Array.isArray(skills)||!Array.isArray(bindings)||skills.length>200||bindings.length>100)throw Error('技登録データの件数が不正です');const out={skills:[],bindings:[]},known=new Set(),used=new Set();
 for(const s of skills){if(typeof s.id!=='string'||!/^skill-[a-z0-9-]{6,50}$/.test(s.id)||s.no!==num(s.id)||known.has(s.no)||typeof s.label!=='string'||!s.label.trim()||s.label.length>40||/[<>\u0000]/.test(s.label))throw Error('技の番号／名前が不正です');const p=s.params;if(!p||!validNum(p.tc,1,12)||!validNum(p.impact,1,p.tc)||!validNum(p.sc,0,10)||!validNum(p.level,0,5)||!['yellow','blue','red'].includes(p.color)||!validNum(p.damage,1,300))throw Error('技の時間・消費・威力を確認してください');known.add(s.no);out.skills.push({id:s.id,no:s.no,label:s.label.trim(),source:String(s.source||'').slice(0,100),params:{tc:p.tc,impact:p.impact,sc:p.sc,level:p.level,color:p.color,damage:p.damage}})}
 for(const b of bindings){if(!B.names.includes(b.actor)||!slots.includes(b.slot)||!slots.includes(b.motion)||b.actorNo!==actorNo(b.actor)||b.motionNo!==motionNo(b.actor,b.motion)||!known.has(b.skillNo)||used.has(b.actorNo+':'+b.slot))throw Error('技とキャラ／動作の接続が不正です');used.add(b.actorNo+':'+b.slot);out.bindings.push({actor:b.actor,actorNo:b.actorNo,slot:b.slot,skillNo:b.skillNo,motion:b.motion,motionNo:b.motionNo})}
 return out;
}
function binding(data,actor,slot){const b=data?.bindings?.find(x=>x.actorNo===actorNo(actor)&&x.slot===slot);const s=b&&data.skills.find(x=>x.no===b.skillNo);return s?{...b,skill:s}:null;}
function apply(command,b){if(!b)return command;const p=b.skill.params;return {...command,name:b.skill.label,tc:p.tc,impact:command.area==='mageRush'?1:p.impact,sc:p.sc,level:p.level,color:p.color,damage:p.damage};}
g.GedouSkillMotion=Object.freeze({slots,num,actorNo,motionNo,template,validate,binding,apply});
})(globalThis);
