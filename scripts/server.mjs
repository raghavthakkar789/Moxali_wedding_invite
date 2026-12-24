import http from 'node:http';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { byteRange } from './http-range.mjs';
const root = resolve(process.env.SERVE_DIST === '1' ? 'dist' : '.');
const port = Number(process.env.PORT || 4173);
const types = { '.mp3':'audio/mpeg', '.wasm':'application/wasm','.task':'application/octet-stream', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.ogg': 'audio/ogg', '.mp4':'video/mp4','.webm':'video/webm','.png':'image/png','.jpg':'image/jpeg', '.json': 'application/json' };
const server = http.createServer(async (request, response) => {
 try {
  const pathname=decodeURIComponent(new URL(request.url,'http://localhost').pathname);
  const path=resolve(root,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname));
  if(!path.startsWith(root+sep)||pathname.split('/').some(segment=>segment.startsWith('.'))){response.writeHead(403);response.end('Forbidden');return;}
  const file=await stat(path);if(!file.isFile())throw new Error('Not a file');
  const range=byteRange(request.headers.range,file.size);
  const headers={'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Accept-Ranges':'bytes'};
  if(range?.invalid){response.writeHead(416,{...headers,'Content-Range':`bytes */${file.size}`});response.end();return;}
  if(range){response.writeHead(206,{...headers,'Content-Length':range.length,'Content-Range':`bytes ${range.start}-${range.end}/${file.size}`});}
  else response.writeHead(200,{...headers,'Content-Length':file.size});
  if(request.method==='HEAD'){response.end();return;}
  const stream=createReadStream(path,range?{start:range.start,end:range.end}:{});stream.on('error',()=>response.destroy());stream.pipe(response);
 }catch{response.writeHead(404);response.end('Not found');}
});
server.on('error',error=>{
 if(error.code==='EADDRINUSE'){
  console.error(`Port ${port} is already in use. If the invitation is already running, open http://127.0.0.1:${port} .\nTo start another preview, run: PORT=${port+1} npm start`);
 }else console.error(`Could not start preview: ${error.message}`);
 process.exitCode=1;
});
server.listen(port,'127.0.0.1',()=>console.log(`Invitation preview: http://127.0.0.1:${port}`));
