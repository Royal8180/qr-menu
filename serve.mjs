// Локальный просмотр: node qr-menu/serve.mjs → http://localhost:5174
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const files = { '/': ['index.html', 'text/html'], '/dishes.js': ['dishes.js', 'text/javascript'], '/app.js': ['app.js', 'text/javascript'] };
createServer(async (q, r) => {
  const f = files[q.url.split('?')[0]];
  if (!f) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': f[1] + '; charset=utf-8', 'cache-control': 'no-store' });
  r.end(await readFile(new URL(f[0], import.meta.url)));
}).listen(5174, '127.0.0.1');
