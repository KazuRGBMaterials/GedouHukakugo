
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
        root.addEventListener('lostpointercapture', this.onEnd);this.win=root.ownerDocument?.defaultView||window;this.win.addEventListener('orientationchange',this.onLayout);this.win.addEventListener('gedou-viewport-reset',this.onLayout);
    }
    onLayout=()=>{if(this.activePointer!==null){const id=this.activePointer;this.onEnd({pointerId:id,type:'pointercancel',timeStamp:0});try{this.root.releasePointerCapture(id)}catch{}}};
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
        this.root.removeEventListener('pointerdown', this.onDown);
        this.root.removeEventListener('pointermove', this.onMove);
        this.root.removeEventListener('pointerup', this.onEnd);
        this.root.removeEventListener('pointercancel', this.onEnd);
        this.root.removeEventListener('lostpointercapture', this.onEnd);this.win.removeEventListener('orientationchange',this.onLayout);this.win.removeEventListener('gedou-viewport-reset',this.onLayout);
        this.activePointer = null;
        this.dashFromEdge = this.dashFromDoubleTap = false;
        this.setActiveDash();
    }
}
globalThis.GedouCommonJoystickInput=JoystickInput;
