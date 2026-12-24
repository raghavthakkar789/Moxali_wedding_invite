import {mkdir,rm,copyFile,stat,readFile} from 'node:fs/promises';
import {dirname,resolve,sep} from 'node:path';
const root=resolve('.');
const files=JSON.parse(await readFile('site-files.json','utf8'));
const unique=new Set(files);
if(unique.size!==files.length)throw Error('Duplicate paths in site-files.json');
let bytes=0,largest={file:'',bytes:0};
// Validate before replacing the existing build.
for(const file of files){
 const path=resolve(file);if(!path.startsWith(root+sep)||file.split('/').some(s=>s.startsWith('.')))throw Error(`Invalid public path: ${file}`);
 const info=await stat(path);if(!info.isFile())throw Error(`Not a file: ${file}`);
 if(info.size>25*1024*1024)throw Error(`${file} exceeds Cloudflare Pages' 25 MiB per-file limit.`);
 bytes+=info.size;if(info.size>largest.bytes)largest={file,bytes:info.size};
}
await rm('dist',{recursive:true,force:true});
for(const file of files){await mkdir(dirname(`dist/${file}`),{recursive:true});await copyFile(file,`dist/${file}`);}
console.log(`Built ${files.length} files (${(bytes/1024/1024).toFixed(2)} MiB) into dist/.`);
console.log(`Largest: ${largest.file} (${(largest.bytes/1024/1024).toFixed(2)} MiB; limit 25 MiB).`);
