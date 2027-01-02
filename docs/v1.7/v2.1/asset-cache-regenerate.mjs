/* Run from the v2.1 checkout before deploying a changed image or audio file:
   node docs/v1.7/v2.1/asset-cache-regenerate.mjs
   No GitHub/hosting API is needed. The path layout is the same as the game.
   --metadata is for a Git tree inventory with {path,size,sha} entries relative
   to the v2.1 directory, where sha is the Git blob SHA. */
import {readdir,readFile,stat,writeFile} from 'node:fs/promises';
import {dirname,relative,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const base=dirname(fileURLToPath(import.meta.url));
const media=/\.(webp|png|jpe?g|gif|svg|avif|wav|mp3|m4a|ogg|opus|mp4|webm)$/i;
const packs=[
 {id:'common',label:'共通・フィールド素材',description:'基本キャラクター・顔グラ・地形・効果音'},
 {id:'opening',label:'プロローグ・序盤',description:'開幕映像・中庭・覚醒・回想'},
 {id:'story',label:'中盤・仲間の物語',description:'仲間・祭り・ヘルオル・重要場面'},
 {id:'battle',label:'戦闘・必殺技素材',description:'主要キャラクター・ボスの戦闘スプライト、演出曲と効果'},
 {id:'finale',label:'終盤・決戦・エンディング',description:'記憶、十二星、決戦と帰還の演出・音楽'}
];
const roots=['.','../v1.3/art','../v1.5/art','../v1.6.2','../v1.6.19/cutin-originals','../v1.6.25','../v1.6.31','../v1.6.38','../v1.6.51/sprite-art','../v1.6.52','../v1.6.54','../v1.6.55','../assets','../battle/assets','../battle/battle-loop.wav','../../assets','../../battle/assets','../../battle/battle-loop.wav'];
// Active v1.6.52 battle deck names, not the retired simple graphics.
const activeBattle=new Set(['mage-redrawn-stand.webp','mage-redrawn-actions.webp','mage-unarmed.webp','mage-victory.webp','roza-redrawn-stand.webp','roza-redrawn-actions.webp','roza-victory.webp','rain-redrawn-stand.webp','rain-redrawn-actions.webp','rain-victory.webp','nayuta-one-tail-stand.webp','nayuta-one-tail-actions.webp','nayuta-one-tail-victory.webp','tachibana-redrawn-stand.webp','tachibana-redrawn-actions.webp','jessica-redrawn-stand.webp','jessica-redrawn-actions.webp','nameless-redrawn-stand.webp','nameless-redrawn-actions.webp','nanashi-redrawn-stand.webp','nanashi-redrawn-actions.webp','cage-redrawn-stand.webp','cage-redrawn-actions.webp','kakuri-redrawn-stand.webp','kakuri-redrawn-actions.webp','algernon-redrawn-stand.webp','algernon-redrawn-actions.webp','hellor-redrawn-stand.webp','hellor-redrawn-actions.webp']);
// Active montage sources; remaining historical variations are on-demand only.
const openingScenes=new Set(['12.webp','12a.webp','12b.webp','14.webp','b007-opening-arranged.m4a','riri-shields-rain.webp','riri-intervenes.webp','rita-geo-reading-scar.webp','rita-secret.webp','rita-secret-nina.webp','rita-eye-frontal.webp','rita-eye-frontal-reach.webp','geo-young-field.webp','10-rain-birth-jessica-cradle-polished.webp','16-rain-outfit-continuity.webp','18-field-survey-hats.webp','calamity-council.webp','nameless-shadows.webp','crash.webp','protect.webp','protect-scar.webp']);
function packFor(path){
 const local=!path.startsWith('../');
 if(local){
  if(/^courtyard-sprites\//.test(path)||/^riri-(courtyard|playing)\.|^yard-nameless-pov\./.test(path)||/^story-assets\/(opening-cut-|awakening-bed)/.test(path))return 'opening';
  if(/^finale-(?:art-v2|blast-1226|memory-v2)\//.test(path)||/^mage-wear-1226\//.test(path))return 'finale';
  if(/^finale-memory\//.test(path))return /memory-(02|05|10|11)\.webp$/.test(path)?null:'finale';
  if(/^(?:algenon-finale-theme-long|rain-finale-theme-v4-leadin|bad-ending-wind-organ|wasteland-wind|refusal-shing|epilogue-music-box-0103)\.mp3$/.test(path))return 'finale';
  if(/^story-assets\/(?:algenon-|mage-rush-|.*memory-|dialogue-cast-epilogue|dialogue-hilda-child|six-executive-faces|finale-worn-|mage-collapse-|tamer-rescue-|rain-portrait-|roza-motorcycle-|nayuta-nine-tail-)/.test(path)){
   if(/^story-assets\/algenon-final-bite-(?:canon|max|sept)/.test(path)||path==='story-assets/algenon-final-bite.webp')return null;
   return 'finale';
  }
  if(/^rain-bun\/(?:final-|blood|core|recall-|analyzer)/.test(path))return 'finale';
  if(/^rain-bun\/(?:hellor-barrier|geo-remains)/.test(path))return /hellor-barrier-cinematic-left-no-kanzashi\.webp$/.test(path)||/geo-remains\.webp$/.test(path)?'story':null;
  if(path==='story-assets/art-lecturers-1229.webp')return null;
  if(/^story-assets\/(?:hellor-glasses|rain-hellor|nayuta-aftermath|nayuta-rehab|roza-nayuta-shoulder|roza-captive-chair|patze-farewell-battle|patze-exhausted-party|rain-patze-battleworn|art-lecturers|anchor-seahorse|anchor-beasts|anchor-blackiron|roza-mage-shoulder|table-drinks)/.test(path)){
   if(/roza-nayuta-shoulder(?:-walk)?\.webp$/.test(path))return null;
   if(/nayuta-aftermath-atlas\.webp$/.test(path))return null;
   return 'story';
  }
  if(/^story-assets\/portrait-studio\/(?:festival-|portraits-festival|portraits-rehab)/.test(path)||/^(?:rain-rescue-theme|roza-hero-theme)\.mp3$/.test(path))return 'story';
  if(/^story-assets\/(?:dialogue-cast-reference-study|dialogue-cast-refined)/.test(path))return path.endsWith('dialogue-cast-reference-study.webp')?'common':null;
  if(/^story-assets\/(?:portrait-studio\/|dialogue-cast-|dialogue-nayuta-|trial-neutral-faces|ange-serious-|adopted-|event-)/.test(path))return 'common';
  if(/^rain-bun\/(?:dialogue-|field\.|idle8\.|neutral\.|standing\.|shot-|weapon-props|daily\.|serious\.|play\.)/.test(path))return 'common';
  if(path==='nayuta-fox-fire.mp3'||path==='hundred-shadows.mp3')return 'battle';
  if(/^rain-bun\//.test(path)||/^centaur-|^evacuation-|(?:cage-march|nanashi-ritual|nayuta-duel|pierrot-nightmare)-theme\.mp3$/.test(path)||/^story-assets\/(?:patze-ripple|candle-end|mage-stance-)/.test(path))return 'battle';
  if(/^story-assets\/(?:mage-runway|rescue-(?:cyborg|rain|roza-shield)-1228)/.test(path))return 'story';
  return null;
 }
 if(/^\.\.\/assets\//.test(path)||/^\.\.\/battle\/(?:assets\/|battle-loop\.wav$)/.test(path))return 'common';
 if(/^\.\.\/v1\.6\.54\/(?:wasteland-shelter|rain-field-body|rescue-koro)\.webp$/.test(path))return 'common';
 if(/^\.\.\/v1\.6\.54\/(?:prologue-earth|story-assets\/council\/|story-assets\/awakening-bed|story-assets\/(?:mage-awake|rain-awake))/.test(path))return 'opening';
 if(/^\.\.\/v1\.6\.54\/opening-assets\//.test(path))return openingScenes.has(path.split('/').at(-1))?'opening':null;
 if(/^\.\.\/v1\.6\.54\/(?:finale-art\/)/.test(path)){
  return /(?:dust|graves|rift)\.webp$/.test(path)?'finale':null;
 }
 if(path==='../v1.6.54/author-lab-120.m4a')return 'opening';
 if(/^\.\.\/v1\.6\.54\/(?:mob-assets\/|terrain-assets\/)/.test(path))return 'common';
 if(/^\.\.\/v1\.6\.54\/sprite-art\//.test(path)){
  const name=path.split('/').at(-1);
  if(/^active-chibi-(mage|roza|jessica|tachibana|cage|kakuri|victory-.+)\./.test(name)||/^(mage-awakening-idle-walk|mage-field-idle-walk|roza-field-idle-walk)\.webp$/.test(name))return 'common';
  if(/^(?:recast-executive|recast-giant|recast-(?:rift|robed|redraw-hilda|redraw-tamer))/.test(name))return 'finale';
  if(/^recast-(?:patze|ange|nina-young|redraw-(?:geo|koro|mei|nina)|pursuer-|practice-|martial-|pierrot|torturer)/.test(name)||/nayuta-one-tail-.*-no-kanzashi/.test(name)||name==='rain-active-shot.webp')return 'battle';
  return null;
 }
 if(/^\.\.\/v1\.6\.52\/sprite-art\//.test(path)&&activeBattle.has(path.split('/').at(-1)))return 'battle';
 if(/^\.\.\/v1\.6\.52\/cutin-assets\//.test(path))return 'battle';
 // Current v2.1 still references other historical paths. They remain available
 // when requested and are intentionally not bulk-downloaded.
 if(/^\.\.\/v1\.[35]\/art\//.test(path))return 'story';
 return path.startsWith('../v1.6.54/story-assets/')&&/roza-retort|rain-cool-face|rain-tea-surprise/.test(path)?'story':null;
}
function isInRoots(path){
 return roots.some(r=>r==='.'?!path.startsWith('../'):path===r||path.startsWith(r.replace(/\/$/,'')+'/'));
}
function blobSHA(buffer){
 return createHash('sha1').update(Buffer.from('blob '+buffer.length+'\0')).update(buffer).digest('hex');
}
async function inventory(){
 const results=new Map();
 async function walk(abs){
  let info;try{info=await stat(abs);}catch(e){if(e.code==='ENOENT')return;throw e;}
  if(info.isDirectory()){
   for(const name of await readdir(abs))await walk(resolve(abs,name));
  }else if(info.isFile()&&media.test(abs)){
   const p=relative(base,abs).split('\\').join('/');
   if(results.has(p))return;
   const buffer=await readFile(abs);results.set(p,{path:p,size:buffer.length,sha:blobSHA(buffer)});
  }
 }
 for(const root of roots)await walk(resolve(base,root));
 return [...results.values()];
}
const metaArg=process.argv.indexOf('--metadata');
const files=metaArg>=0?JSON.parse(await readFile(process.argv[metaArg+1],'utf8')):await inventory();
const seen=new Set(), entries=[];
for(const e of files.sort((a,b)=>a.path.localeCompare(b.path,'en'))){
 if(!media.test(e.path)||!isInRoots(e.path)||seen.has(e.path)||e.size<1)continue;
 if(!/^[a-f0-9]{40}$/.test(e.sha)||!Number.isSafeInteger(e.size))throw Error('invalid tree metadata: '+e.path);
 seen.add(e.path);entries.push({path:e.path,size:e.size,sha:e.sha,pack:packFor(e.path)});
}
const contents={schema:1,packs,entries};
const version=createHash('sha256').update(JSON.stringify(contents)).digest('hex').slice(0,24);
const manifest={schema:1,version,packs,entries};
const outputArg=process.argv.indexOf('--output');
await writeFile(outputArg>=0?process.argv[outputArg+1]:resolve(base,'asset-cache-manifest.json'),JSON.stringify(manifest)+'\n');
console.log('Media manifest',version,'paths',entries.length,'unique blobs',new Set(entries.map(e=>e.sha)).size);
for(const p of packs){const unique=[...new Map(entries.filter(e=>e.pack===p.id).map(e=>[e.sha,e])).values()];console.log(p.label,unique.length,(unique.reduce((s,e)=>s+e.size,0)/1e6).toFixed(2),'MB');}
