import "./field-profile.js?v=pcfieldfix1231";
/** Touch / mouse / keyboard input, independent from movement input port. */
export class ActionButtons {
    state;
    doc;
    win;
    ui;
    cleanups = [];
    menuOpen = false;
    toastId;
    skills;
    getPlayer;
    constructor(state, doc, win, ui, skills, getPlayer, confirmInteraction) {
        this.confirmInteraction = confirmInteraction;
        this.skills=skills;
        this.getPlayer=getPlayer;
        this.state = state;
        this.doc = doc;
        this.win = win;
        this.ui = ui;
        this.bindClick('btn-a', () => this.confirm());
        this.bindPress('btn-b', () => this.jump());
        this.gestures=new Map();this.combo={count:0,last:0,lockedUntil:0,queue:[]};this.comboTimer=null;
        this.bindClick('btn-menu', () => this.toggleMenu());
        this.bindSkill('btn-y','Y');
        this.bindSkill('btn-x','X');
        this.bindPress('btn-l', () => this.switchSkill('Y'));
        this.bindPress('btn-r', () => this.switchSkill('X'));
        this.listen(ui.menuClose, 'click', () => this.toggleMenu(false));
        // Shift + arrows while holding a skill select its aimed direction without changing ordinary movement.
        this.listen(doc,'keydown',e=>{const v={ArrowUp:[0,-28],ArrowDown:[0,28],ArrowLeft:[-28,0],ArrowRight:[28,0]}[e.code];if(!e.shiftKey||!v||e.isComposing||e.target?.closest?.('input,textarea,select,[contenteditable=true]'))return;const id=['key-a','key-s'].find(k=>this.gestures.has(k));if(!id)return;const g=this.gestures.get(id);g.keyAim=v;this.moveGesture(id,...v);if(g.fire&&this.skills.fireCharge&&this.skills.fireCharge.elapsed<.20){this.skills.fireCharge.angle=Math.atan2(v[1],v[0]);this.skills.fireCharge.facing=this.direction(...v,this.getPlayer().facing);}e.preventDefault();e.stopPropagation();});
        const keyActions={z:()=>this.jump(),x:()=>this.confirm(),q:()=>this.switchSkill('Y'),w:()=>this.switchSkill('X'),m:()=>this.toggleMenu()};
        this.listen(win,'keydown',e=>{
            if(e.isComposing||e.target?.closest?.('input,textarea,select,[contenteditable=true]'))return;
            const key=e.key.toLowerCase();
            if(this.menuOpen&&key==='escape'){e.preventDefault();this.toggleMenu(false);return;}
            if((key==='arrowup'||key==='arrowdown')&&this.skills.fireCharge?.elapsed>=.20){
                e.preventDefault();this.skills.adjustFireAim(key==='arrowup'?-.045:.045);return;
            }
            if(key==='a'||key==='s'){e.preventDefault();if(!e.repeat)this.beginGesture('key-'+key,key==='a'?'Y':'X',0,0);if(e.shiftKey&&this.gestures.get('key-'+key)?.melee)this.gestures.get('key-'+key).sweep=true;return;}
            if(!e.repeat&&keyActions[key]){e.preventDefault();keyActions[key]();}
        });
        this.listen(win,'keyup',e=>{const key=e.key.toLowerCase();if(key!=='a'&&key!=='s')return;if(!this.gestures.has('key-'+key))return;if(e.isComposing||e.target?.closest?.('input,textarea,select,[contenteditable=true]')){this.cancelGesture('key-'+key);return;}e.preventDefault();this.endGesture('key-'+key,...(this.gestures.get('key-'+key)?.keyAim||[0,0]));});
        this.listen(win,'blur',()=>this.cancelGestures());this.listen(win,'gedou-input-cancel',()=>this.cancelGestures());this.listen(win,'orientationchange',()=>this.cancelGestures());this.listen(win,'gedou-viewport-reset',()=>this.cancelGestures());
        this.updateHud();
    }
    required(id) {
        const el = this.doc.getElementById(id);
        if (!el)
            throw new Error(`Missing action element #${id}`);
        return el;
    }
    listen(target, name, cb) {
        target.addEventListener(name, cb);
        this.cleanups.push(() => target.removeEventListener(name, cb));
    }
    bindClick(id, action) {
        this.listen(this.required(id), 'click', action);
    }
    /**
     * Immediate multitouch action input.
     * A second touch must act while the first pointer remains captured by the joystick.
     * Safari may suppress a synthesized click after a touchmove; pointerdown/touchstart
     * are independent of that click. Mouse and keyboard clicks remain supported.
     */
    bindPress(id, action) {
        const button = this.required(id);
        let lastTouchAt = -Infinity;
        const fireTouch = (event) => {
            if (event.cancelable) event.preventDefault();
            const now = Date.now();
            // Safari can deliver pointerdown and touchstart for the SAME finger.
            if (now - lastTouchAt < 80) return;
            lastTouchAt = now;
            action();
        };
        this.listen(button, 'pointerdown', (event) => {
            if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
            // Never require isPrimary: another finger is already using the joystick.
            fireTouch(event);
        });
        this.listen(button, 'touchstart', fireTouch);
        this.listen(button, 'click', (event) => {
            // Ignore synthetic click after a touch we already handled.
            // detail === 0 is the keyboard accessibility activation and must work.
            if (event.detail !== 0 && Date.now() - lastTouchAt < 800) return;
            action();
        });
    }
    bindSkill(id,slot){
        const button=this.required(id);let lastPointer=-Infinity;
        this.listen(button,'pointerdown',e=>{
            if(e.pointerType==='mouse'&&e.button!==0)return;
            e.preventDefault();lastPointer=Date.now();
            if(this.beginGesture(e.pointerId,slot,e.clientX,e.clientY))try{button.setPointerCapture(e.pointerId);}catch{}
        });
        this.listen(button,'pointermove',e=>{if(!this.gestures.has(e.pointerId))return;e.preventDefault();this.moveGesture(e.pointerId,e.clientX,e.clientY);});
        this.listen(button,'pointerup',e=>{lastPointer=Date.now();if(!this.gestures.has(e.pointerId))return;e.preventDefault();this.endGesture(e.pointerId,e.clientX,e.clientY);});
        const cancel=e=>{lastPointer=Date.now();this.cancelGesture(e.pointerId);};
        this.listen(button,'pointercancel',cancel);
        this.listen(button,'lostpointercapture',cancel);
        this.listen(button,'click',e=>{if(Date.now()-lastPointer<800)return;const key='click-'+slot;if(this.beginGesture(key,slot,0,0))this.endGesture(key,0,0);});
    }
    beginGesture(id,slot,x,y){
        if(this.win.__gedouFieldSkillsSealed?.())return false;
        if(this.menuOpen||this.win.__gedoRoomPort?.canAttack?.()===false||this.gestures.has(id)||Array.from(this.gestures.values()).some(g=>g.slot===slot))return false;
        // NAYUTA_FIELD_FOX_INPUT: fixed X/Y slots only while controlling Nayuta locally.
        const fox=this.win.__gedouNayutaFoxInput;
        if(fox?.active()){
            const shot=fox.cast(slot==='X'?'ring':'line',this.getPlayer());
            if(shot===null)return false;
            this.gestures.set(id,{slot,foxShot:shot,x,y});
            this.notify(slot==='X'?'X：狐火・周囲':'Y：狐火・直線（長押しで誘導）');
            return true;
        }
        const meleeOnly=!!this.win.__gedouFieldMeleeOnly?.();
        const index=meleeOnly?1:this.state.skillIndex(slot);
        if(this.win.__gedouFieldSkillAvailable?.(index)===false)return false;
        // Slot 1's Rain action commits on button-down, never after a charge or queued gesture.
        if(index===0&&this.win.__gedouRainShotActive?.()){if(this.win.__gedouRainFieldShot(this.getPlayer()))this.notify(slot+'：速射');return false;}
        if(index===3&&this.win.__gedouRainBarrierActive?.()){const ok=this.win.__gedouRainFieldBarrier?.();this.notify(ok?'バリア：BP20付与':(this.win.__gedouRainBarrierLabel?.()||'バリア再使用待ち'));return false;}
        const melee=this.win.__gedouMageMelee;
        if(meleeOnly&&!melee?.active())return false;
        if(melee?.active()){
            if(index===1){
                if(melee.inAir()){
                    if(melee.use('air',this.getPlayer(),this.getPlayer().facing))this.notify(slot+'：飛び蹴り');
                    return false;
                }
                this.gestures.set(id,{slot,index,x,y,melee:true,sweep:false});
                return true;
            }
            if(melee.busy())return false;
        }
        const fire=index===0,laser=index===2;
        if(fire&&!this.skills.beginFireCharge(this.getPlayer()))return false;
        if(laser&&!this.skills.beginLaserCharge(this.getPlayer()))return false;
        this.gestures.set(id,{slot,index,x,y,lastY:y,fire,laser});
        if(fire)this.notify(slot+'：'+(this.win.__gedouMageFanName?.()||'炎弾')+' 準備');
        if(laser)this.notify(slot+'：レーザー充填（1.5秒以上）');
        return true;
    }
    moveGesture(id,x,y){
        const g=this.gestures.get(id);if(!g)return;
        if(g.foxShot!==undefined){if(g.slot==='Y')this.win.__gedouNayutaFoxInput?.aim(g.foxShot,x-g.x,y-g.y);return;}
        if(g.melee){if(Math.hypot(x-g.x,y-g.y)>=18){g.sweep=true;g.aim=this.direction(x-g.x,y-g.y,this.getPlayer().facing);}return;}
        if(g.fire){this.skills.adjustFireAim((y-g.lastY)*.0075);g.lastY=y;}
        if(g.laser&&this.skills.laserCharge)this.skills.laserCharge.facing=this.direction(x-g.x,y-g.y,this.skills.laserCharge.facing);
    }
    direction(dx,dy,fallback){
        if(Math.hypot(dx,dy)<14)return fallback;
        const dirs=['E','SE','S','SW','W','NW','N','NE'];
        return dirs[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
    }
    endGesture(id,x,y){
        const g=this.gestures.get(id);if(!g)return;
        this.gestures.delete(id);
        if(g.foxShot!==undefined){this.win.__gedouNayutaFoxInput?.release(g.foxShot);return;}
        if(this.menuOpen||this.win.__gedoRoomPort?.canAttack?.()===false){if(g.fire)this.skills.cancelFireCharge();if(g.laser)this.skills.cancelLaserCharge();return;}
        const p=this.getPlayer(),dx=x-g.x,dy=y-g.y;
        const facing=this.direction(dx,dy,p.facing);
        if(g.melee){
            const api=this.win.__gedouMageMelee,swiped=g.sweep||Math.hypot(dx,dy)>=18,aim=g.aim&&Math.hypot(dx,dy)<18?g.aim:facing;
            const kind=api.inAir()?'air':swiped?'low':'punch';
            const text=api.use(kind,p,swiped?aim:p.facing);
            if(text)this.notify(g.slot+'：'+text);
            return;
        }
        if(g.fire){
            const charge=this.skills.fireCharge;
            if(!charge)return;
            if(Math.hypot(dx,dy)>=14&&charge.elapsed<.20){
                charge.angle=Math.atan2(dy,dx);charge.facing=facing;
            }
            const origin={x:p.x,y:p.y,facing:charge.facing};
            if(this.skills.releaseFireCharge(p)){
                this.emitAttack(0,origin,1);this.notify(g.slot+'：'+(this.win.__gedouMageFanName?.()||'炎弾')+' 発射');
            }
            return;
        }
        if(g.laser){
            const c=this.skills.laserCharge;if(!c)return;
            const aim=this.direction(dx,dy,c.facing),ready=c.elapsed>=this.skills.laserChargeMinSeconds;
            this.skills.cancelLaserCharge();
            if(!ready){this.notify(g.slot+'：レーザー充填不足');return;}
            this.execute(2,aim,g.slot,1);return;
        }
        if(g.index===1){
            if(this.win.__gedouRozaAirName?.()){this.clearCombo();this.execute(1,facing,g.slot,1);return;}
            this.queueSlash(facing,g.slot);return;
        }
        this.execute(g.index,facing,g.slot,1);
    }
    cancelGesture(id){const g=this.gestures.get(id);if(!g)return;this.gestures.delete(id);if(g.foxShot!==undefined){this.win.__gedouNayutaFoxInput?.release(g.foxShot);return;}if(g.fire)this.skills.cancelFireCharge();if(g.laser)this.skills.cancelLaserCharge();}
    cancelGestures(){for(const id of [...this.gestures.keys()])this.cancelGesture(id);this.clearCombo();}
    clearCombo(){
        if(this.comboTimer!==null)this.win.clearTimeout(this.comboTimer);
        this.comboTimer=null;this.combo={count:0,last:0,lockedUntil:0,queue:[]};
    }
    comboLimit(){return this.win.__gedouRozaActive?.()?globalThis.GedouFieldProfile.rozaCombo:3;}
    queueSlash(facing,slot){
        const now=Date.now(),c=this.combo;
        if(now<c.lockedUntil)return;
        if(now-c.last>650&&!c.queue.length)c.count=0;
        if(c.count+c.queue.length>=this.comboLimit())return;
        c.queue.push({facing,slot,expires:now+(this.comboLimit()===4?1200:700)});
        this.drainCombo();
    }
    drainCombo(){
        if(this.comboTimer!==null){this.win.clearTimeout(this.comboTimer);this.comboTimer=null;}
        const c=this.combo,now=Date.now();
        if(this.menuOpen){this.clearCombo();return;}
        c.queue=c.queue.filter(q=>q.expires>=now);
        if(!c.queue.length)return;
        if(now-c.last>650)c.count=0;
        const q=c.queue[0];
        if(this.execute(1,q.facing,q.slot,c.count+1)){
            c.queue.shift();c.count++;c.last=now;
            if(c.count===this.comboLimit()){c.queue=[];c.lockedUntil=now+650;c.count=0;return;}
        }
        if(c.queue.length)this.comboTimer=this.win.setTimeout(()=>this.drainCombo(),25);
    }
    execute(index,facing,slot,combo){
        if(this.win.__gedouFieldSkillsSealed?.()||this.win.__gedouFieldMeleeOnly?.())return false;
        if(this.win.__gedoRoomPort?.canAttack?.()===false)return false;
        const p=this.getPlayer(),previous=p.facing; p.facing=facing;
        const origin={x:p.x,y:p.y,facing};
        if(!this.skills.cast(index,p)){p.facing=previous;return false;}
        this.emitAttack(index,origin,combo);
        this.notify(slot+'：'+(index===1&&this.skills.aerialSlash?.roza?'落月斬':['炎弾','斬撃','レーザー','超高速突撃'][index]+(index===1?' '+combo+'/'+this.comboLimit():''))+' 発動');
        return true;
    }
    emitAttack(index,origin,combo){
        // Transport-neutral event emitted only when the existing skill system accepts a cast.
        const p=index===0?this.skills.projectiles?.at(-1):null;
        this.win.dispatchEvent(new CustomEvent('gedo-field-attack',{detail:{index,...origin,combo,kind:index===1&&this.skills.aerialSlash?'dive':'cast',
            ...(p?.kind==='fire'?{dx:p.dx,dy:p.dy,radius:p.radius}:{})}}));
    }
    updateHud(){
        const sealed=!!this.win.__gedouFieldSkillsSealed?.(),meleeOnly=!!this.win.__gedouFieldMeleeOnly?.();
        this.doc.body.toggleAttribute('data-mage-skills-sealed',sealed);
        this.doc.body.toggleAttribute('data-mage-melee-only',meleeOnly);
        for(const [key,slot] of [['l','Y'],['r','X']]){
            const button=this.required('btn-'+key);
            button.disabled=sealed||meleeOnly;button.hidden=meleeOnly;
            button.setAttribute('aria-label',slot+(sealed?'スキル切替：封印中':meleeOnly?'スキル切替：格闘のみ':'スキル切替'));
        }
        for(const slot of ['Y','X']){
            const b=this.required('btn-'+slot.toLowerCase());
            b.disabled=sealed;
            if(sealed){b.querySelector('small').textContent='封印中';b.setAttribute('aria-label',slot+'：スキル封印中');}
        }
        const switchGuide=this.doc.getElementById('field-switch-guide');
        if(switchGuide)switchGuide.hidden=sealed||meleeOnly||!!this.win.__gedouNayutaFoxInput?.active();
        if(sealed){for(const id of ['field-mage-melee-guide','field-fireball-guide','field-fan-guide','field-slash-guide','field-rain-shot-guide','field-nayuta-fox-guide']){const el=this.doc.getElementById(id);if(el)el.hidden=true;}this.ui.hud.textContent='スキル封印中';return;}
        if(meleeOnly){
            const guide=this.doc.getElementById('field-mage-melee-guide');if(guide)guide.hidden=false;
            const oldKeyGuide=this.doc.getElementById('field-skill-one-key')?.closest('p');if(oldKeyGuide)oldKeyGuide.hidden=true;
            for(const id of ['field-fireball-guide','field-fan-guide','field-slash-guide','field-rain-shot-guide','field-nayuta-fox-guide']){const el=this.doc.getElementById(id);if(el)el.hidden=true;}
            this.ui.hud.textContent='X 格闘 / Y 格闘';
            for(const slot of ['X','Y']){const button=this.required('btn-'+slot.toLowerCase());button.querySelector('small').textContent='格闘';button.setAttribute('aria-label',slot+'：格闘');}
            return;
        }
        const foxGuide=this.doc.getElementById('field-nayuta-fox-guide');
        const hasFox=this.win.__gedouNayutaFoxInput?.active();
        const melee=!!this.win.__gedouMageMelee?.active();
        const meleeGuide=this.doc.getElementById('field-mage-melee-guide'),slashGuide=this.doc.getElementById('field-slash-guide');
        if(meleeGuide)meleeGuide.hidden=!melee;
        if(slashGuide)slashGuide.hidden=melee||!!hasFox;
        const two=this.doc.getElementById('field-skill-two-name');if(two)two.textContent=melee?'格闘':'斬撃';
        if(foxGuide)foxGuide.hidden=!hasFox;
        const oldKeyGuide=this.doc.getElementById('field-skill-one-key')?.closest('p');
        if(oldKeyGuide)oldKeyGuide.hidden=!!hasFox;
        if(hasFox){
            for(const id of ['field-fireball-guide','field-fan-guide','field-rain-shot-guide']){const guide=this.doc.getElementById(id);if(guide)guide.hidden=true;}
            this.ui.hud.textContent='那由多 · X 周囲 / Y 直線・長押し誘導';
            for(const [slot,text] of [['X','狐火・周囲'],['Y','狐火・直線／誘導']]){
                const b=this.required('btn-'+slot.toLowerCase());
                b.querySelector('small').textContent=text;b.setAttribute('aria-label',slot+'：'+text);
            }
            return;
        }
        const names=[this.win.__gedouMageFanName?.()||'炎弾','斬撃','レーザー','突撃'];
        const rainShot=!!this.win.__gedouRainShotActive?.();
        if(rainShot){names[0]='速射';if(this.win.__gedouRainBarrierActive?.())names[3]='バリア';}
        for(const id of ['field-skill-one-name','field-skill-one-key']){const title=this.doc.getElementById(id);if(title)title.textContent=names[0];}
        const old=this.doc.getElementById('field-fireball-guide'),fan=this.doc.getElementById('field-fan-guide');
        if(old&&fan){old.hidden=rainShot||names[0]==='灼紅砲';fan.hidden=rainShot||names[0]!=='灼紅砲';}
        const rainGuide=this.doc.getElementById('field-rain-shot-guide');if(rainGuide)rainGuide.hidden=!rainShot;
        const instructions=this.doc.getElementById('field-skill-one-key-guide');if(instructions)instructions.textContent=rainShot?'は割り当てたAまたはSキーを押した瞬間に発射。':'はAまたはSキーを押し続け、離すと発射。チャージ中は上下矢印で角度調整。';
        names[1]=melee?'格闘':(this.win.__gedouRozaAirName?.()||names[1]);
        for(let i=0;i<4;i++){names[i]=this.win.__gedouFieldSkillName?.(i)||names[i];if(this.win.__gedouFieldSkillAvailable?.(i)===false)names[i]+='（未習得）';}
        const y=this.state.skillIndex('Y'),x=this.state.skillIndex('X');
        this.ui.hud.textContent='SKILL '+(y+1)+' · Y '+names[y]+' / X '+names[x]+(rainShot&&this.win.__gedouRainBarrierLabel?(' ｜ '+this.win.__gedouRainBarrierLabel()):'');
        for(const slot of ['Y','X']){
            const b=this.required('btn-'+slot.toLowerCase());
            b.disabled=this.win.__gedouFieldSkillAvailable?.(this.state.skillIndex(slot))===false;
            b.querySelector('small').textContent=names[this.state.skillIndex(slot)];
            b.setAttribute('aria-label',slot+'：'+names[this.state.skillIndex(slot)]);
        }
    }
    notify(message) {
        this.ui.toast.textContent = message;
        this.ui.toast.classList.add('shown');
        if (this.toastId !== undefined)
            this.win.clearTimeout(this.toastId);
        this.toastId = this.win.setTimeout(() => this.ui.toast.classList.remove('shown'), 950);
    }
    confirm() {
        if (this.menuOpen) {
            this.notify('メニューを閉じてから操作してください');
            return;
        }
        if (!this.confirmInteraction?.()) this.notify('近くに話せる相手がいません');
    }
    jump() { if(this.win.__gedoRoomPort?.getHp?.()===0)return; if (this.state.jump())
        this.notify('B：ジャンプ'); }
    switchSkill(slot) {
        if(this.win.__gedouFieldSkillsSealed?.()||this.win.__gedouFieldMeleeOnly?.())return;
        if(this.win.__gedouNayutaFoxInput?.active()){this.notify('那由多：X 周囲 / Y 直線・誘導');return;}
        for(let i=0;i<4;i++){this.state.changeSlot(slot,1);if(this.win.__gedouFieldSkillAvailable?.(this.state.skillIndex(slot))!==false)break;}this.updateHud();
        this.notify(slot+' スキル切替');
    }
    toggleMenu(set) {
        this.menuOpen = set ?? !this.menuOpen;
        this.ui.menu.hidden = !this.menuOpen;
        if(this.menuOpen){this.cancelGestures();this.win.dispatchEvent(new Event('gedou-input-cancel'));}
    }
    reset() { this.win.dispatchEvent(new Event('gedou-input-cancel'));this.cancelGestures();this.state.reset();this.skills.reset();this.updateHud();this.toggleMenu(false); }
    dispose() { this.cancelGestures(); for (const fn of this.cleanups)fn();if(this.toastId!==undefined)this.win.clearTimeout(this.toastId); }
}


globalThis.GedouCommonFieldActionButtons=ActionButtons;
