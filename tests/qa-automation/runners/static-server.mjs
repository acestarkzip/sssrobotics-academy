import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = process.env.QA_TARGET_ROOT ? path.resolve(process.env.QA_TARGET_ROOT) : path.resolve(__dirname, '../../..');
const PORT = Number(process.env.QA_PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8',
  '.css': 'text/css; charset=utf-8'
};

export function createStaticServer(root = REPO_ROOT) {
  return http.createServer((req, res) => {
    const clean = decodeURIComponent((req.url || '/').split('?')[0]);
    let fp = path.join(root, clean === '/' ? 'index.html' : clean);
    if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
    if (!fp.startsWith(root) || !fs.existsSync(fp)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fp).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    const data = fs.readFileSync(fp);
    const compressible = /\.(html|js|mjs|json|svg|md|css)$/.test(ext);
    if (compressible && (req.headers['accept-encoding'] || '').includes('gzip')) {
      const gz = zlib.gzipSync(data);
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Encoding': 'gzip',
        'Cache-Control': 'no-cache'
      });
      res.end(gz);
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const srv = createStaticServer();
  srv.listen(PORT, '127.0.0.1', () => {
    console.log(`QA static server ready on http://127.0.0.1:${PORT}`);
  });
}
