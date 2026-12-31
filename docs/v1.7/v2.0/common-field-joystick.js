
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
    cleanups = [];
    pointerType = '';
    touchId = null;
    touchStarts = new Map();
    downPoint = null;
    listen(node, type, handler, options) {
        node.addEventListener(type, handler, options);
        this.cleanups.push(() => node.removeEventListener(type, handler, options));
    }
    constructor(root, knob, onDashChanged = () => undefined) {
        this.root = root;
        this.knob = knob;
        this.onDashChanged = onDashChanged;
        this.doc = root.ownerDocument;
        this.win = this.doc?.defaultView || window;
        this.listen(root,'pointerdown',this.onDown);
        this.listen(root,'lostpointercapture',this.onEnd);
        // Capture at window level even when Safari refuses pointer capture or the thumb leaves the control.
        this.listen(this.win,'pointermove',this.onMove,{capture:true,passive:false});
        this.listen(this.win,'pointerup',this.onEnd,true);
        this.listen(this.win,'pointercancel',this.onEnd,true);
        this.listen(this.win,'touchstart',this.onTouchStart,{capture:true,passive:true});
        this.listen(this.win,'touchend',this.onTouchEnd,{capture:true,passive:true});
        this.listen(this.win,'touchcancel',this.onTouchEnd,{capture:true,passive:true});
        for(const type of ['blur','pagehide','orientationchange','gedou-viewport-reset','gedou-input-cancel']){
            this.listen(this.win,type,this.onLayout);
        }
        if(this.doc)this.listen(this.doc,'visibilitychange',()=>{if(this.doc.hidden)this.onLayout()});
    }
    onLayout=()=>{this.touchStarts.clear();this.reset(false);};
    ownsTouch(t){return t.target===this.root||this.root.contains?.(t.target);}
    pairTouch(){
        if(this.pointerType!=='touch'||this.activePointer===null||this.touchId!==null||!this.downPoint)return;
        let nearest=null,best=28;
        for(const [id,p] of this.touchStarts){
            const distance=Math.hypot(p.x-this.downPoint.x,p.y-this.downPoint.y);
            if(distance<=best){best=distance;nearest=id;}
        }
        if(nearest!==null)this.touchId=nearest;
    }
    onTouchStart=(event)=>{
        for(const t of Array.from(event.changedTouches||[])){
            if(this.ownsTouch(t))this.touchStarts.set(t.identifier,{x:t.clientX,y:t.clientY});
        }
        this.pairTouch();
    };
    onTouchEnd=(event)=>{
        const changed=Array.from(event.changedTouches||[]),remaining=Array.from(event.touches||[]);
        for(const t of changed)this.touchStarts.delete(t.identifier);
        if(this.activePointer===null||this.pointerType!=='touch')return;
        // A touch-release fallback for iOS; never reset while only an unrelated attack finger is lifted.
        const ended=this.touchId!==null
            ? changed.some(t=>t.identifier===this.touchId)||remaining.length===0
            : remaining.length===0||changed.some(t=>this.ownsTouch(t))&&!remaining.some(t=>this.ownsTouch(t));
        if(ended)this.onEnd({pointerId:this.activePointer,type:event.type==='touchend'?'pointerup':'pointercancel',timeStamp:event.timeStamp});
    };
    setActiveDash() {
        const next = this.activePointer !== null && (this.dashFromEdge || this.dashFromDoubleTap);
        if (next === this.activeDash)
            return;
        this.activeDash = next;
        this.onDashChanged(next);
        this.root.classList.toggle('dash-active', next);
    }
    onDown = (event) => {
        if(event.pointerType==='mouse'&&event.button!==0)return;
        if(this.activePointer!==null){
            // A fresh primary contact cannot be the same still-held touch. Recover from a lost release.
            if(event.pointerId===this.activePointer||event.isPrimary===true&&event.pointerType===this.pointerType)this.reset(false);
            else return;
        }
        event.preventDefault();
        this.downAt = event.timeStamp;
        this.dashFromDoubleTap = this.downAt - this.lastTapUpAt <= this.doubleTapWindowMs;
        this.lastTapUpAt = -Infinity;
        this.activePointer = event.pointerId;
        this.pointerType=event.pointerType||'';
        this.downPoint={x:event.clientX,y:event.clientY};
        this.touchId=null;
        this.pairTouch();
        try {
            this.root.setPointerCapture(event.pointerId);
        }
        catch { /* pointerup still handled */ }
        this.updatePosition(event);
    };
    onMove = (event) => {
        if (event.pointerId === this.activePointer) {
            if(this.pointerType==='mouse'&&event.buttons===0){this.reset(false);return;}
            event.preventDefault();
            this.updatePosition(event);
        }
    };
    onEnd = (event) => {
        if (event.pointerId !== this.activePointer)
            return;
        // Only a quick release counts toward the next double tap, not a long hold.
        const quick=event.type==='pointerup'&&!this.dashFromDoubleTap&&Number.isFinite(event.timeStamp)&&event.timeStamp-this.downAt>=0&&event.timeStamp-this.downAt<240;
        this.reset(quick,event.timeStamp);
    };
    reset(quick=false, upAt=0){
        const id=this.activePointer, touch=this.touchId;
        this.lastTapUpAt=quick?upAt:-Infinity;
        this.activePointer=null;
        this.pointerType='';
        this.touchId=null;
        this.downPoint=null;
        if(touch!==null)this.touchStarts.delete(touch);
        this.dashFromEdge=this.dashFromDoubleTap=false;
        this.vector={x:0,y:0};
        this.knob.style.transform='translate(0px, 0px)';
        this.setActiveDash();
        this.root.classList.toggle('dash-active',false);
        if(id!==null){try{this.root.releasePointerCapture(id)}catch{}}
    }
    updatePosition(event) {
        const rect = this.root.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const len = Math.hypot(dx, dy);
        // On narrow phones the 94px joystick must still reach magnitude=1.
        const scale=Math.max(.01,rect.width/Math.max(1,this.root.offsetWidth));const travel = Math.max(10*scale, (rect.width - this.knob.getBoundingClientRect().width) / 2 - 3*scale);
        const magnitude = Math.min(1, len / travel);
        const nx = len > 0 ? dx / len : 0;
        const ny = len > 0 ? dy / len : 0;
        // Dead zone, then a progressive curve; full travel still gives full speed.
        const effort = Math.max(0, (magnitude - 0.15) / 0.85);
        const response = effort ** 1.6;
        this.vector = { x: nx * response, y: ny * response };
        this.knob.style.transform = `translate(${nx * magnitude * travel/scale}px, ${ny * magnitude * travel/scale}px)`;
        this.dashFromEdge = magnitude >= (this.dashFromEdge ? 0.76 : this.edgeDashThreshold);
        this.setActiveDash();
    }
    direction() { return this.vector; }
    dispose() {
        this.onLayout();
        for(const cleanup of this.cleanups.splice(0))cleanup();
    }
}
globalThis.GedouCommonJoystickInput=JoystickInput;
