// NusaStat — serve.ts
// Server statis lokal untuk pengembangan saja (Node 22, pustaka standar).
// Menayangkan app/ di http://localhost:8080 supaya situs bisa dibuka dan
// ditangkap layarnya di Chrome. Bukan bagian dari entri: main.ts tidak
// memakainya, dan situs yang diserahkan berjalan dari berkasnya sendiri.
//
//   node serve.ts            -> http://localhost:8080
//   node serve.ts --port 9000

import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_ROOT = resolve(fileURLToPath(new URL('./app', import.meta.url)));

const TYPES = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
]);

function portFromArgs(argv) {
  const i = argv.indexOf('--port');
  const n = i === -1 ? NaN : Number(argv[i + 1]);
  return Number.isInteger(n) && n > 0 && n < 65536 ? n : 8080;
}

function safePath(rawPath) {
  let path = rawPath;
  if (path.endsWith('/')) path += 'index.html';
  const file = resolve(join(APP_ROOT, normalize(path)));
  if (file !== APP_ROOT && !file.startsWith(APP_ROOT + sep)) return null;
  return file;
}

const port = portFromArgs(process.argv.slice(2));

createServer((req, res) => {
  let pathname = '/';
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('bad request');
    return;
  }
  const file = safePath(pathname);
  if (file === null) {
    res.writeHead(403).end('forbidden');
    return;
  }
  let size = 0;
  try {
    const st = statSync(file);
    if (!st.isFile()) throw new Error('not a file');
    size = st.size;
  } catch {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, {
    'content-type': TYPES.get(extname(file).toLowerCase()) ?? 'application/octet-stream',
    'content-length': size,
    'cache-control': 'no-store',
  });
  createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => {
  console.log(`NusaStat app/ is on http://localhost:${port}`);
});
