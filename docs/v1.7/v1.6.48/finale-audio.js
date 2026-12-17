// Shared battle sound engine and original victory cue.
export function createBattleAudio(music,{victoryEffect}={}) {
  let enabled = true;
  let musicWanted = false;
  let context;
  let output, perspective, pan, stage=0;
  let mediaInGraph=false;
  const ramp=(parameter,value,seconds)=>{
    const t=context.currentTime;
    parameter.cancelScheduledValues(t);
    parameter.setTargetAtTime(value,t,seconds);
  };
  function setPerspective(value){
    stage=value;
    if(perspective){
      const level=[1,.82,.72,.0001][stage];
      ramp(perspective.gain,level,stage===3?.38:.08);
      if(pan)ramp(pan.pan,stage===0?0:-.97,.11);
    }
    if(!mediaInGraph){
      // Media element volume may be platform-limited. No audio failure blocks battle.
      try{music.volume=[.85,.65,.5,0][stage];music.muted=stage===3;}catch{}
    }
  }
  let seVolume=.72;
  let noiseBuffer;
  const activeSources = new Set();

  music.volume = .85;
  let fallbackSource=null, fallbackURL="", fallbackBuffer=null, fallbackPending=null, mediaFailed=false, observedURL=music.src, playPending=false;
  const wanted=()=>enabled&&musicWanted&&!document.hidden;
  function stopFallback(){if(fallbackSource){try{fallbackSource.stop()}catch{}fallbackSource=null;}}
  function reportMusic(message){const label=document.getElementById("battle-sound-state");if(label){label.title=message;label.textContent=enabled?"ON":"OFF";}console.warn("Battle BGM:",message);}
  function fallbackMusic(){
    if(!wanted()||!context||context.state!=="running"||fallbackSource)return;
    const src=music.src;
    if(fallbackURL!==src){fallbackURL=src;fallbackBuffer=null;fallbackPending=null;}
    if(fallbackBuffer){try{const node=context.createBufferSource();node.buffer=fallbackBuffer;node.loop=true;const gain=context.createGain();gain.gain.value=.85;node.connect(gain);gain.connect(perspective||context.destination);node.start();fallbackSource=node;music.pause();}catch(e){reportMusic(e.message)}return;}
    if(fallbackPending)return;
    const owner=src;
    const task=fetch(src).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.arrayBuffer()}).then(bytes=>new Promise((resolve,reject)=>context.decodeAudioData(bytes,resolve,reject))).then(buffer=>{if(fallbackURL===owner){fallbackBuffer=buffer;fallbackPending=null;fallbackMusic();}}).catch(e=>{if(fallbackURL===owner){fallbackPending=null;reportMusic("曲の取得・復号失敗: "+e.message);}});
    fallbackPending=task;
  }
  function syncMusic() {
    if(music.src!==observedURL){observedURL=music.src;stopFallback();mediaFailed=false;playPending=false;}
    if(!wanted()){music.pause();stopFallback();return;}
    if(mediaFailed){fallbackMusic();return;}
    if(music.paused&&!playPending){
      playPending=true;
      const attempted=music.src;
      try{Promise.resolve(music.play()).then(()=>{if(attempted===music.src){playPending=false;if(!wanted()||fallbackSource)music.pause();}}).catch(e=>{if(attempted!==music.src)return;playPending=false;mediaFailed=true;reportMusic("HTML音声再生失敗: "+e.message);fallbackMusic();});}
      catch(e){playPending=false;mediaFailed=true;reportMusic(e.message);fallbackMusic();}
    }
  }
  music.addEventListener("error",()=>{mediaFailed=true;reportMusic("音源読込エラー");fallbackMusic();});

  function setMusic(wanted,{rewind=true}={}) {
    musicWanted = wanted;
    syncMusic();
    if (!wanted && rewind) {try{music.currentTime = 0}catch{}}
  }

  function setEnabled(value) {
    enabled = value;
    if (!value) stopEffects();
    syncMusic();
  }

  function stopEffects() {
    for (const source of activeSources) {try{source.stop()}catch{}}
    activeSources.clear();
  }

  function unlock() {
    if (!enabled || document.hidden) return;
    syncMusic();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    try {
      if (!context) {
        context = new AudioContext();
        output = context.createGain();
        output.gain.value = seVolume;
        perspective=context.createGain();
        pan=context.createStereoPanner?.();
        if(pan){perspective.connect(pan);pan.connect(context.destination);}
        else perspective.connect(context.destination);
        output.connect(perspective);
        try{const source=context.createMediaElementSource(music);source.connect(perspective);mediaInGraph=true;music.muted=false;music.volume=.85;}catch{}
        setPerspective(stage);
        noiseBuffer = context.createBuffer(1, Math.ceil(context.sampleRate / 2), context.sampleRate);
        const samples = noiseBuffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      }
      if (context.state !== "running") return context.resume().then(syncMusic).catch(e=>reportMusic(e.message));
      else syncMusic();
    } catch {
      // The BGM and battle remain usable if Web Audio is unavailable.
    }
  }

  function envelope(start, duration, volume) {
    const gain = context.createGain();
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + .015);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    gain.connect(output);
    return gain;
  }

  function schedule(source, start, duration) {
    activeSources.add(source);
    source.onended = () => activeSources.delete(source);
    source.start(start);
    source.stop(start + duration);
  }

  function tone(start, duration, from, to, volume, type = "sine") {
    const source = context.createOscillator();
    source.type = type;
    source.frequency.setValueAtTime(from, start);
    source.frequency.exponentialRampToValueAtTime(to, start + duration);
    source.connect(envelope(start, duration, volume));
    schedule(source, start, duration);
  }

  function noise(start, duration, frequency, volume) {
    const source = context.createBufferSource();
    source.buffer = noiseBuffer;
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    source.connect(filter);
    filter.connect(envelope(start, duration, volume));
    schedule(source, start, duration);
  }

  const effects = {
    sensoryStatic(t){noise(t,.1,970,.04);tone(t+.15,.11,340,280,.036);noise(t+.31,.09,650,.034);},
    start: t => tone(t, .22, 260, 520, .12, "triangle"),
    heavyWarning: t => {
      tone(t, .20, 113, 90, .17, "triangle");
      tone(t + .14, .26, 145, 112, .14, "triangle");
    },
    fireWarning: t => {
      tone(t, .36, 355, 660, .11, "triangle");
      noise(t + .04, .32, 1550, .13);
    },
    yellow: t => noise(t, .16, 2700, .36),
    blue: t => {
      noise(t, .21, 1030, .31);
      tone(t, .20, 175, 83, .16, "triangle");
    },
    red: t => {
      noise(t, .39, 850, .32);
      tone(t, .27, 190, 72, .15, "triangle");
    },
    damage: t => tone(t, .20, 185, 103, .20, "triangle"),
    critical: t => {
      tone(t, .23, 252, 102, .23, "triangle");
      tone(t + .07, .21, 198, 88, .15, "triangle");
    },
    dodge: t => tone(t, .20, 940, 490, .10, "triangle"),
    guard: t => {
      tone(t, .26, 765, 731, .15);
      tone(t, .13, 1250, 1043, .09);
    },
    clash: t => {
      tone(t, .31, 1046, 795, .18, "triangle");
      noise(t, .22, 1950, .14);
    },
    recover: t => {
      tone(t, .12, 520, 530, .09);
      tone(t + .08, .18, 695, 705, .10);
    },
    victory: t => victoryEffect ? victoryEffect(t,{tone,noise}) : notes(t, [392, 494, 587, 784]),
    defeat: t => notes(t, [349, 294, 220, 147]),
    draw: t => notes(t, [349, 440, 392])
  };

  function notes(start, frequencies) {
    frequencies.forEach((frequency, index) => {
      const duration = index === frequencies.length - 1 ? .50 : .21;
      tone(start + index * .14, duration, frequency, frequency, .16, "triangle");
    });
  }

  function play(effect, delay = 0) {
    if (enabled && !document.hidden && context?.state === "running" && output && noiseBuffer) {
      effects[effect]?.(context.currentTime + delay + .008);
    }
  }

  return { setPerspective, unlock, setEnabled, setMusic, syncMusic, play, stopEffects, setVolume(value){seVolume=Math.max(0,Math.min(1,value));if(output)output.gain.value=seVolume;} };
}
export function victoryFanfare(t,{tone,noise}){
 const phrase=[[0,.15,392],[.16,.15,494],[.32,.16,587],[.50,.30,784],[.85,.15,659],[1.02,.16,784],[1.20,.72,1046.5]];
 for(const [offset,duration,f] of phrase){
  tone(t+offset,duration,f,f,.095,"triangle");
  tone(t+offset,duration,f,f,.036,"sawtooth");
  tone(t+offset,duration,f/2,f/2,.043,"triangle");
 }
 for(const [offset,duration,root,third,fifth] of [[0,.46,196,247,294],[.50,.60,196,262,330],[1.20,1.32,130.81,164.81,196]]){
  for(const f of [root,third,fifth])tone(t+offset,duration,f,f,.046,"triangle");
 }
 for(const offset of [0,.32,.50,.85,1.20]){
  tone(t+offset,.13,85,43,.13,"sine");
  noise(t+offset,.11,2200,.075);
 }
 noise(t+1.20,.85,6200,.065);
 tone(t+1.20,1.2,523.25,523.25,.075,"triangle");
 tone(t+1.20,1.2,659.25,659.25,.055,"triangle");
 tone(t+1.20,1.2,783.99,783.99,.055,"triangle");
}
