// Cloudflare preview config generator; no deployment or account access.
// Run from repository root: node tools/prepare-cloudflare.mjs
import {execFileSync} from 'node:child_process';
import {writeFile,readFile,readdir} from 'node:fs/promises';
import {resolve,relative,join} from 'node:path';
import {createHash} from 'node:crypto';
const report=JSON.parse(execFileSync(process.execPath,['tools/build-preview.mjs'],{encoding:'utf8'}));
const stage=resolve(report.stage);
if(relative(process.cwd(),stage).startsWith('..') || !stage.split(/[\\/]/).at(-1).startsWith('.preview-')) throw Error('Unexpected staging directory');
const expected=['index.html','samples/pet-duo.html'];
if(JSON.stringify(report.manifest.map(x=>x.file))!==JSON.stringify(expected)) throw Error('Unexpected manifest');
for(const x of report.manifest){const data=await readFile(join(stage,x.file));if(createHash('sha256').update(data).digest('hex')!==x.sha256)throw Error('Hash mismatch');}
if(JSON.stringify((await readdir(stage)).sort())!==JSON.stringify(['_headers','index.html','samples']))throw Error('Unexpected staging files');
if(JSON.stringify(await readdir(join(stage,'samples')))!==JSON.stringify(['pet-duo.html']))throw Error('Unexpected sample files');
const config={name:'huanchuang-ai-preview',compatibility_date:'2026-12-16',assets:{directory:relative(process.cwd(),stage).replaceAll('\\\\','/')}};
await writeFile('wrangler.preview.json',JSON.stringify(config,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({config,manifest:report.manifest,mode:'local preparation only; no deployment'},null,2));
