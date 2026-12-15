// Zero-dependency staging builder. Run: node tools/build-preview.mjs
// Only allowlisted public demonstration files; no research, secrets or orders.
import {mkdir,readFile,writeFile,mkdtemp,rename} from 'node:fs/promises';
import {resolve,dirname,join} from 'node:path';
import {createHash} from 'node:crypto';
const root=resolve(import.meta.dirname ?? dirname(new URL(import.meta.url).pathname),'..');
const files=['index.html','samples/pet-duo.html'];
const stage=await mkdtemp(join(root,'.preview-'));
const manifest=[];
for(const file of files){
 const data=await readFile(join(root,file));
 const html=data.toString('utf8');
 if(!html.includes('不接單')&&!html.includes('不接受訂單')) throw Error('Missing non-transaction notice: '+file);
 if(/<form\b|<input\b|\bfetch\s*\(|XMLHttpRequest|https?:\/\/(?!www\.w3\.org\/2000\/svg)/i.test(html)) throw Error('Unexpected external endpoint or input: '+file);
 const target=join(stage,file);
 await mkdir(dirname(target),{recursive:true});
 await writeFile(target,data);
 manifest.push({file,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')});
}
await writeFile(join(stage,'_headers'),`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' blob: data:; connect-src 'none'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'
`);
console.log(JSON.stringify({stage,manifest,mode:'non-transaction preview only'},null,2));
