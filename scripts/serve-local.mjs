import http from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { resolve, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('../dist/', import.meta.url)));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.md': 'text/plain; charset=utf-8' };
const server = http.createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }).end(); return; }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + pathname);
    const inside = (path) => { const rel = relative(root, path); return rel !== '..' && !rel.startsWith('..' + sep) && !rel.includes(':'); };
    if (!inside(file)) { res.writeHead(403).end(); return; }
    file = await realpath(file);
    if (!inside(file)) { res.writeHead(403).end(); return; }
    if ((await stat(file)).isDirectory()) file = await realpath(resolve(file, 'index.html'));
    if (!inside(file)) { res.writeHead(403).end(); return; }
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': data.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch (error) {
    res.writeHead(error instanceof URIError ? 400 : 404).end('Ressource indisponible');
  }
});
server.on('error', (error) => { console.error(error.code === 'EADDRINUSE' ? 'Port 4173 deja utilise. Arretez le serveur existant puis relancez.' : error.message); process.exitCode = 1; });
console.log('Demarrage du serveur S25...');
server.listen(4173, '127.0.0.1', () => console.log('S25 disponible : http://127.0.0.1:4173 ? Ctrl+C pour arreter.'));
