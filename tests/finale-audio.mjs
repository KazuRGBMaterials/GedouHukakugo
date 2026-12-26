// Run: node tests/finale-audio.mjs
import {readFileSync} from 'node:fs';
const base=new URL('../docs/v1.7/v1.6.56/',import.meta.url);
const deps=readFileSync(new URL('battle-deps.js',base),'utf8');
const html=readFileSync(new URL('two-part-encounter.html',base),'utf8');
const check=(v,m)=>{if(!v)throw Error(m);console.log("PASS",m)};
const context={hidden:false,getElementById:()=>null};
const param=()=>({value:0,cancelScheduledValues(){},setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}});
let routed=0,bufferStarted=0;
const node=()=>({connect(){},gain:param(),pan:param(),frequency:param()});
class AC{constructor(){this.state='running';this.sampleRate=12;this.currentTime=0;this.destination={}}createGain(){return node()}createStereoPanner(){return node()}createMediaElementSource(){routed++;return node()}createBuffer(){return {getChannelData:()=>new Float32Array(6)}}createBufferSource(){return {...node(),start(){bufferStarted++},stop(){}}}decodeAudioData(bytes,ok){ok({})}}
const finale=deps.slice(deps.indexOf('function V1('),deps.indexOf('var U1=',deps.indexOf('function V1(')));
const create=new Function('window','document','fetch','console',finale+';return V1')({AudioContext:AC},context,async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(4)}),{warn(){}});
function media(){return {src:'algenon-finale-theme-long.mp3',paused:true,muted:false,plays:0,addEventListener(){},play(){this.paused=false;this.plays++;return Promise.resolve()},pause(){this.paused=true}}}
const a=media(),native=create(a,{nativeMusic:true});native.unlock();native.setMusic(true);await Promise.resolve();
check(!a.paused&&a.plays===1&&routed===0,'iOS native route starts without media element graph');
native.setPerspective(1);check(!a.paused&&!a.muted,'hearing sacrifice preserves native BGM');
native.setEnabled(false);check(a.paused,'sound off pauses native music');
native.setEnabled(true);await Promise.resolve();check(!a.paused,'sound on resumes native music');
native.setMusic(false);check(a.paused,'battle end stops native music');
const b=media(),web=create(b);web.unlock();web.setMusic(true);await Promise.resolve();check(routed===1&&!b.paused,'other browsers retain routed stereo playback');
web.setMusic(false);
const c=media(),fallback=create(c,{nativeMusic:true});c.play=()=>Promise.reject(new Error('native unavailable'));fallback.unlock();fallback.setMusic(true);for(let i=0;i<12;i++)await Promise.resolve();check(bufferStarted===1,'failed native playback uses decoded buffer fallback');fallback.setMusic(false);
const retry=media();retry.readyState=0;let attempts=0;retry.play=()=>{attempts++;if(attempts===1)return Promise.reject(new Error('gesture denied'));retry.paused=false;return Promise.resolve()};const retryAudio=create(retry,{nativeMusic:true});retryAudio.setMusic(true);await Promise.resolve();await Promise.resolve();retry.readyState=3;retryAudio.unlock();for(let i=0;i<12;i++)await Promise.resolve();check(attempts===2&&!retry.paused,'later trusted gesture retries native route without restarting decoded music');retryAudio.setMusic(false);
const d=media(),race=create(d,{nativeMusic:true});let reject;d.play=()=>new Promise((_,r)=>reject=r);race.unlock();race.setMusic(true);race.setMusic(false,{rewind:false});reject(Object.assign(new Error('paused'),{name:'AbortError'}));for(let i=0;i<8;i++)await Promise.resolve();check(bufferStarted===1,'intentional pause does not trigger fallback');
check(html.includes('function queue(id, destination) {\n  ensureFinaleMusic();')&&html.includes('if(battle.phase==="planning")ensureFinaleMusic();'),'both command and battle start explicitly request music');
check(html.includes('if(resume)pauseClock(false,true);')&&html.includes('if(!keepMusic)audio.setMusic(false,{rewind:false});'),'burn dialog pauses clock, not BGM');
check(html.includes("bgmElement.src=algenonMusicURL;bgmElement.loop=true;bgmElement.preload='auto';bgmElement.load();"),'Algenon track loads and loops');
