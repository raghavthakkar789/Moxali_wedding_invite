import {spawnSync} from 'node:child_process';
import {readFile,readdir} from 'node:fs/promises';
const publicFiles=JSON.parse(await readFile('site-files.json','utf8'));
const scripts=(await readdir('scripts')).filter(f=>f.endsWith('.mjs')).map(f=>`scripts/${f}`);
for(const file of [...new Set([...publicFiles.filter(f=>f.endsWith('.mjs')&&!f.startsWith('assets/')),...scripts])]){
 const r=spawnSync(process.execPath,['--check',file],{stdio:'inherit'});if(r.status)process.exit(r.status);
}
console.log('All application and tooling modules passed syntax checks.');
