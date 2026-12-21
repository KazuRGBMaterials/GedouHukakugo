"use strict";
(function(root){
  function enabled(bridge,requested){
    return Boolean(requested&&bridge?.c===13&&bridge.event?.[0]==="アルゲノン"&&bridge.event?.[4]==="last"&&
      !bridge.freeVersus&&!bridge.networkVersus&&!bridge.networkView&&!bridge.practice&&!bridge.tutorial&&!bridge.fieldEncounter&&!bridge.revisit);
  }
  function resolve(battle,maxStamina){
    if(battle?.phase!=="running"||battle.finalSupply||!battle.grid||battle.tick<5||battle.grid.finalMonitorTick===battle.tick)return null;
    const actor=battle.player,foe=battle.enemy;
    if(!actor?.hp||!foe?.hp)return null;
    const hpRoom=Math.max(0,actor.maxHp-actor.hp);
    const staminaRoom=Math.max(0,maxStamina-actor.stamina);
    const need=hpRoom>=Math.ceil(actor.maxHp*.30)||staminaRoom>=4;
    if(!need&&foe.hp>foe.maxHp*.62&&battle.tick<12)return null;
    const hp=Math.min(hpRoom,Math.ceil(actor.maxHp*.30));
    const stamina=Math.round(Math.min(staminaRoom,3)*100)/100;
    actor.hp+=hp;
    actor.stamina=Math.min(maxStamina,Math.round((actor.stamina+stamina)*100)/100);
    return battle.finalSupply={tick:battle.tick,hp,stamina};
  }
  function sprite(name,file,rect,width,height){
    const c=document.createElement("canvas");c.className="final-supply-sprite";c.width=width;c.height=height;c.setAttribute("role","img");c.setAttribute("aria-label",name);
    const i=new Image();
    i.onload=()=>{const ctx=c.getContext("2d");if(!ctx)return;ctx.imageSmoothingEnabled=false;ctx.drawImage(i,...rect,0,0,width,height);};
    i.src=new URL("../v1.6.54/sprite-art/"+file,location.href).href;
    return c;
  }
  function make(supply){
    const wrap=document.createElement("section");wrap.className="final-supply";wrap.setAttribute("role","dialog");wrap.setAttribute("aria-modal","true");wrap.setAttribute("aria-label","アンジェとメイの補給");
    const title=document.createElement("strong");title.className="final-supply-title";title.textContent="補給到着";
    const cast=document.createElement("div");cast.className="final-supply-cast";
    cast.append(sprite("アンジェ","recast-ange-redraw-battle.webp",[32,22,62,101],62,101),
      sprite("メイ","recast-redraw-mei-1220.webp",[44,53,39,66],39,66));
    const lines=document.createElement("div");lines.className="final-supply-lines";
    for(const [name,words] of [["アンジェ","みんな避難させたよ！"],["メイ","ワン！"]]){
      const line=document.createElement("div"),tag=document.createElement("b");
      tag.textContent=name;line.append(tag,document.createTextNode("「"+words+"」"));lines.append(line);
    }
    const recovered=document.createElement("p");recovered.className="final-supply-recovery";
    const effects=[supply.hp?"HP ＋"+supply.hp:"",supply.stamina?"ST ＋"+supply.stamina:""].filter(Boolean);
    recovered.textContent=effects.join("　")||"HP・スタミナは満タン";
    recovered.setAttribute("role","status");
    const next=document.createElement("button");next.type="button";next.dataset.cutinContinue="";next.textContent="戦闘に戻る";
    wrap.append(title,cast,lines,recovered,next);return {node:wrap,next};
  }
  root.GedouFinalSupply=Object.freeze({enabled,resolve,make});
})(typeof window==="undefined"?globalThis:window);
