// Input bindings kept in sync with the single-player field runtime.
/** Analog input with dynamic thumb travel. Does not know ActionState or movement engine. */
export class JoystickInput {
    root;
    knob;
    onDashChanged;
    activePointer = null;
    vector = { x: 0, y: 0 };
    dashFromEdge = false;
    dashFromDoubleTap = false;
    activeDash = false;
    downAt = 0;
    lastTapUpAt = -Infinity;
    edgeDashThreshold = 0.86;
    doubleTapWindowMs = 300;
    constructor(root, knob, onDashChanged = () => undefined) {
        this.root = root;
        this.knob = knob;
        this.onDashChanged = onDashChanged;
        root.addEventListener('pointerdown', this.onDown);
        root.addEventListener('pointermove', this.onMove);
        root.addEventListener('pointerup', this.onEnd);
        root.addEventListener('pointercancel', this.onEnd);
        root.addEventListener('lostpointercapture', this.onEnd);
    }
    setActiveDash() {
        const next = this.activePointer !== null && (this.dashFromEdge || this.dashFromDoubleTap);
        if (next === this.activeDash)
            return;
        this.activeDash = next;
        this.onDashChanged(next);
        this.root.classList.toggle('dash-active', next);
    }
    onDown = (event) => {
        if (this.activePointer !== null)
            return;
        event.preventDefault();
        this.downAt = event.timeStamp;
        this.dashFromDoubleTap = this.downAt - this.lastTapUpAt <= this.doubleTapWindowMs;
        this.lastTapUpAt = -Infinity;
        this.activePointer = event.pointerId;
        try {
            this.root.setPointerCapture(event.pointerId);
        }
        catch { /* pointerup still handled */ }
        this.updatePosition(event);
    };
    onMove = (event) => {
        if (event.pointerId === this.activePointer) {
            event.preventDefault();
            this.updatePosition(event);
        }
    };
    onEnd = (event) => {
        if (event.pointerId !== this.activePointer)
            return;
        // Only a quick release counts toward the next double tap, not a long hold.
        if (event.type === 'pointerup' && !this.dashFromDoubleTap && event.timeStamp - this.downAt < 240) {
            this.lastTapUpAt = event.timeStamp;
        }
        else {
            this.lastTapUpAt = -Infinity;
        }
        this.activePointer = null;
        this.dashFromEdge = false;
        this.dashFromDoubleTap = false;
        this.setActiveDash();
        this.vector = { x: 0, y: 0 };
        this.knob.style.transform = 'translate(0px, 0px)';
    };
    updatePosition(event) {
        const rect = this.root.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const len = Math.hypot(dx, dy);
        // On narrow phones the 94px joystick must still reach magnitude=1.
        const travel = Math.max(10, (rect.width - this.knob.offsetWidth) / 2 - 3);
        const magnitude = Math.min(1, len / travel);
        const nx = len > 0 ? dx / len : 0;
        const ny = len > 0 ? dy / len : 0;
        // Dead zone, then a progressive curve; full travel still gives full speed.
        const effort = Math.max(0, (magnitude - 0.15) / 0.85);
        const response = effort ** 1.6;
        this.vector = { x: nx * response, y: ny * response };
        this.knob.style.transform = `translate(${nx * magnitude * travel}px, ${ny * magnitude * travel}px)`;
        this.dashFromEdge = magnitude >= (this.dashFromEdge ? 0.76 : this.edgeDashThreshold);
        this.setActiveDash();
    }
    direction() { return this.vector; }
    dispose() {
        this.root.removeEventListener('pointerdown', this.onDown);
        this.root.removeEventListener('pointermove', this.onMove);
        this.root.removeEventListener('pointerup', this.onEnd);
        this.root.removeEventListener('pointercancel', this.onEnd);
        this.root.removeEventListener('lostpointercapture', this.onEnd);
        this.activePointer = null;
        this.dashFromEdge = this.dashFromDoubleTap = false;
        this.setActiveDash();
    }
}


/** Double-tap a movement key, then hold the second press to dash. */
export class KeyboardInput {
    target;
    onDashChanged;
    held = new Set();
    lastReleased = new Map();
    allowed = new Set(['arrowup', 'arrowdown', 'arrowleft', 'arrowright']);
    dashKey = null;
    doubleTapWindowMs = 290;
    constructor(target, onDashChanged = () => undefined) {
        this.target = target;
        this.onDashChanged = onDashChanged;
        this.target.addEventListener('keydown', this.onDown);
        this.target.addEventListener('keyup', this.onUp);
        this.target.addEventListener('blur', this.onBlur);
    }
    onDown = (event) => {
        const key = event.key.toLowerCase();
        if (!this.allowed.has(key))
            return;
        if (event.isComposing || event.target?.closest?.('input,textarea,select,[contenteditable=true]'))
            return;
        event.preventDefault();
        if (event.repeat || this.held.has(key))
            return;
        const prev = this.lastReleased.get(key);
        if (prev !== undefined && event.timeStamp - prev >= 0 && event.timeStamp - prev <= this.doubleTapWindowMs) {
            this.dashKey = key;
            this.onDashChanged(true);
        }
        this.lastReleased.delete(key);
        this.held.add(key);
    };
    onUp = (event) => {
        const key = event.key.toLowerCase();
        if (!this.allowed.has(key))
            return;
        if(event.isComposing || event.target?.closest?.('input,textarea,select,[contenteditable=true]')){this.onBlur();return;}
        if(!this.held.has(key))return;
        event.preventDefault();
        if (!this.held.delete(key))
            return;
        this.lastReleased.set(key, event.timeStamp);
        if (this.dashKey === key) {
            this.dashKey = null;
            this.onDashChanged(false);
        }
    };
    onBlur = () => {
        this.held.clear();
        this.lastReleased.clear();
        this.dashKey = null;
        this.onDashChanged(false);
    };
    direction() {
        const x = Number(this.held.has('arrowright')) - Number(this.held.has('arrowleft'));
        const y = Number(this.held.has('arrowdown')) - Number(this.held.has('arrowup'));
        return { x, y };
    }
    dispose() {
        this.target.removeEventListener('keydown', this.onDown);
        this.target.removeEventListener('keyup', this.onUp);
        this.target.removeEventListener('blur', this.onBlur);
        this.onBlur();
    }
}


/** UI actions independent of DOM, engine and renderer. Movement collision remains in v0.2. */
export class ActionState {
    dash = false;
    dashSources = new Set();
    jumpElapsed = null;
    jumpDuration = 0.55;
    skill = 0;
    xSkill = 1;
    skillCount = 4;
    setDash(isHeld) { this.dash = isHeld; }
    /** Each input may request dash independently. Releasing Y must not cancel joystick dash. */
    setDashSource(source, active) {
        if (active)
            this.dashSources.add(source);
        else
            this.dashSources.delete(source);
    }
    isDashing() { return this.dash || this.dashSources.size > 0; }
    jump() {
        if (this.jumpElapsed !== null)
            return false;
        this.jumpElapsed = 0;
        return true;
    }
    tick(dt) {
        if (this.jumpElapsed === null)
            return;
        this.jumpElapsed += Math.max(0, dt);
        if (this.jumpElapsed >= this.jumpDuration)
            this.jumpElapsed = null;
    }
    jumpOffset() {
        if (this.jumpElapsed === null)
            return 0;
        const phase = this.jumpElapsed / this.jumpDuration;
        return 28 * Math.sin(Math.PI * phase);
    }
    skillIndex(slot='Y') { return slot==='X'?this.xSkill:this.skill; }
    changeSlot(slot,amount){ if(slot!=='X')return this.changeSkill(amount); this.xSkill=(this.xSkill+amount%this.skillCount+this.skillCount)%this.skillCount;return this.xSkill; }
    changeSkill(amount) {
        this.skill = (this.skill + amount % this.skillCount + this.skillCount) % this.skillCount;
        return this.skill;
    }
    reset() { this.dash = false; this.dashSources.clear(); this.jumpElapsed = null; this.skill = 0; this.xSkill = 1; }
}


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
        this.listen(win,'keyup',e=>{const key=e.key.toLowerCase();if(key!=='a'&&key!=='s')return;if(!this.gestures.has('key-'+key))return;if(e.isComposing||e.target?.closest?.('input,textarea,select,[contenteditable=true]')){this.cancelGesture('key-'+key);return;}e.preventDefault();this.endGesture('key-'+key,0,0);});
        this.listen(win,'blur',()=>this.cancelGestures());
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
        const index=this.state.skillIndex(slot);
        // Slot 1's Rain action commits on button-down, never after a charge or queued gesture.
        if(index===0&&this.win.__gedouRainShotActive?.()){if(this.win.__gedouRainFieldShot(this.getPlayer()))this.notify(slot+'：速射');return false;}
        const melee=this.win.__gedouMageMelee;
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
    queueSlash(facing,slot){
        const now=Date.now(),c=this.combo;
        if(now<c.lockedUntil)return;
        if(now-c.last>650&&!c.queue.length)c.count=0;
        if(c.count+c.queue.length>=3)return;
        c.queue.push({facing,slot,expires:now+700});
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
            if(c.count===3){c.queue=[];c.lockedUntil=now+650;c.count=0;return;}
        }
        if(c.queue.length)this.comboTimer=this.win.setTimeout(()=>this.drainCombo(),25);
    }
    execute(index,facing,slot,combo){
        if(this.win.__gedoRoomPort?.canAttack?.()===false)return false;
        const p=this.getPlayer(),previous=p.facing; p.facing=facing;
        const origin={x:p.x,y:p.y,facing};
        if(!this.skills.cast(index,p)){p.facing=previous;return false;}
        this.emitAttack(index,origin,combo);
        this.notify(slot+'：'+(index===1&&this.skills.aerialSlash?.roza?'落月斬':['炎弾','斬撃','レーザー','超高速突撃'][index]+(index===1?' '+combo+'/3':''))+' 発動');
        return true;
    }
    emitAttack(index,origin,combo){
        // Transport-neutral event emitted only when the existing skill system accepts a cast.
        const p=index===0?this.skills.projectiles?.at(-1):null;
        this.win.dispatchEvent(new CustomEvent('gedo-field-attack',{detail:{index,...origin,combo,kind:index===1&&this.skills.aerialSlash?'dive':'cast',
            ...(p?.kind==='fire'?{dx:p.dx,dy:p.dy,radius:p.radius}:{})}}));
    }
    updateHud(){
        const foxGuide=this.doc.getElementById('field-nayuta-fox-guide');
        const hasFox=this.win.__gedouNayutaFoxInput?.active();
        const melee=!!this.win.__gedouMageMelee?.active();
        const meleeGuide=this.doc.getElementById('field-mage-melee-guide'),slashGuide=this.doc.getElementById('field-slash-guide');
        if(meleeGuide)meleeGuide.hidden=!melee;
        if(slashGuide)slashGuide.hidden=melee;
        const two=this.doc.getElementById('field-skill-two-name');if(two)two.textContent=melee?'格闘':'斬撃';
        if(foxGuide)foxGuide.hidden=!hasFox;
        const oldKeyGuide=this.doc.getElementById('field-skill-one-key')?.closest('p');
        if(oldKeyGuide)oldKeyGuide.hidden=!!hasFox;
        if(hasFox){
            for(const id of ['field-fireball-guide','field-fan-guide']){const guide=this.doc.getElementById(id);if(guide)guide.hidden=true;}
            this.ui.hud.textContent='那由多 · X 周囲 / Y 直線・長押し誘導';
            for(const [slot,text] of [['X','狐火・周囲'],['Y','狐火・直線／誘導']]){
                const b=this.required('btn-'+slot.toLowerCase());
                b.querySelector('small').textContent=text;b.setAttribute('aria-label',slot+'：'+text);
            }
            return;
        }
        const names=[this.win.__gedouMageFanName?.()||'炎弾','斬撃','レーザー','突撃'];
        const rainShot=!!this.win.__gedouRainShotActive?.();
        if(rainShot)names[0]='速射';
        for(const id of ['field-skill-one-name','field-skill-one-key']){const title=this.doc.getElementById(id);if(title)title.textContent=names[0];}
        const old=this.doc.getElementById('field-fireball-guide'),fan=this.doc.getElementById('field-fan-guide');
        if(old&&fan){old.hidden=rainShot||names[0]==='灼紅砲';fan.hidden=rainShot||names[0]!=='灼紅砲';}
        const rainGuide=this.doc.getElementById('field-rain-shot-guide');if(rainGuide)rainGuide.hidden=!rainShot;
        const instructions=this.doc.getElementById('field-skill-one-key-guide');if(instructions)instructions.textContent=rainShot?'は割り当てたAまたはSキーを押した瞬間に発射。':'はAまたはSキーを押し続け、離すと発射。チャージ中は上下矢印で角度調整。';
        names[1]=melee?'格闘':(this.win.__gedouRozaAirName?.()||names[1]);
        const y=this.state.skillIndex('Y'),x=this.state.skillIndex('X');
        this.ui.hud.textContent='SKILL '+(y+1)+' · Y '+names[y]+' / X '+names[x];
        for(const slot of ['Y','X']){
            const b=this.required('btn-'+slot.toLowerCase());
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
            this.notify('決定（仮）');
            return;
        }
        if (!this.confirmInteraction?.()) this.notify('近くに話せる相手がいません');
    }
    jump() { if(this.win.__gedoRoomPort?.getHp?.()===0)return; if (this.state.jump())
        this.notify('B：ジャンプ'); }
    switchSkill(slot) {
        if(this.win.__gedouNayutaFoxInput?.active()){this.notify('那由多：X 周囲 / Y 直線・誘導');return;}
        this.state.changeSlot(slot,1);this.updateHud();
        this.notify(slot+' スキル切替');
    }
    toggleMenu(set) {
        this.menuOpen = set ?? !this.menuOpen;
        this.ui.menu.hidden = !this.menuOpen;
        if(this.menuOpen)this.cancelGestures();
    }
    reset() { this.cancelGestures();this.state.reset();this.skills.reset();this.updateHud();this.toggleMenu(false); }
    dispose() { this.cancelGestures(); for (const fn of this.cleanups)fn();if(this.toastId!==undefined)this.win.clearTimeout(this.toastId); }
}

