// Entry point for the bounded native-video wall correction; no generated media.
import {spawnSync} from 'node:child_process';
const r=spawnSync('python',['scripts/fix-picture-wall.py'],{stdio:'inherit'});if(r.status)process.exit(r.status);
