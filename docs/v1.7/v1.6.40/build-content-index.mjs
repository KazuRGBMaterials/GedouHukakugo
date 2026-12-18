import fs from 'node:fs';
import path from 'node:path';
import {validateText} from './content-core.js';
const root=process.argv.find(a=>!a.startsWith('-')&&a!==process.argv[0]&&a!==process.argv[1])||new URL('../user-content/',import.meta.url).pathname;
const catalog={version:1};
for(const group of ['maps','characters']){
 const ids=new Set();
 catalog[group]=fs.readdirSync(path.join(root,group),{withFileTypes:true}).filter(f=>f.isFile()&&f.name.endsWith('.json')).map(f=>f.name).sort();
 for(const name of catalog[group]){if(!/^[a-zA-Z0-9_-]+\.json$/.test(name))throw Error('Invalid filename '+name);const d=validateText(fs.readFileSync(path.join(root,group,name),'utf8'));if(d.schema!==(group==='maps'?'gedou.map':'gedou.character')||ids.has(d.id))throw Error('Wrong schema or duplicate ID '+name);ids.add(d.id);if(d.sprite&&!fs.existsSync(path.join(root,d.sprite.path)))throw Error('Missing sprite '+d.sprite.path);}
}
if(process.argv.includes('--check'))console.log(JSON.stringify(catalog,null,2));else fs.writeFileSync(path.join(root,'catalog.json'),JSON.stringify(catalog,null,2)+'\n');
