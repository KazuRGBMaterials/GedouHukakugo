import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
const manifest=JSON.parse(fs.readFileSync('build-manifest.json','utf8')),check=process.argv.includes('--check');
const read=p=>fs.readFileSync(p,'utf8');
function transpile(file,inline=false){
 const code=read(file);
 const result=ts.transpileModule(code,{fileName:path.basename(file),compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext,removeComments:false,newLine:ts.NewLineKind.LineFeed},reportDiagnostics:true});
 const errors=(result.diagnostics||[]).filter(d=>d.category===ts.DiagnosticCategory.Error);
 if(errors.length)throw Error(file+'\n'+ts.formatDiagnosticsWithColorAndContext(errors,{getCurrentDirectory:()=>process.cwd(),getCanonicalFileName:f=>f,getNewLine:()=> '\n'}));
 if(inline&&/<\/script\b/i.test(result.outputText))throw Error('Unsafe inline script text in '+file);
 return result.outputText;
}
const output=new Map();
for(const s of manifest.scripts)output.set(s.output,transpile(s.source));
for(const bundle of manifest.bundles??[])output.set(bundle.output,bundle.sources.map(source=>transpile(source)).join('\n'));
for(const page of manifest.pages){let html=read(page.template);for(const b of page.blocks){
 if(html.split(b.marker).length!==2)throw Error('Missing or duplicate inline marker: '+b.marker);
 html=html.replace(b.marker,()=>'<script'+b.attrs+'>'+transpile(b.source,true)+'</script>');
 }output.set(page.output,html);}
if(check){console.log('Compilation succeeded:',output.size,'outputs; no files overwritten.');}
else{for(const [file,code] of output)fs.writeFileSync(file,code);console.log('Built',output.size,'runtime files.');}
