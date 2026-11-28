import { readFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
const root = path.resolve(process.argv[2]);
const port = Number(process.argv[3] || 3002);
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      let name = decodeURIComponent(url.pathname);
      if (
        name.includes('..') ||
        name.includes('\\') ||
        name.split('/').some((s) => s.startsWith('.'))
      )
        throw Error();
      if (name.endsWith('/') && name !== '/') name = name.slice(0, -1);
      let file = path.join(root, name);
      if (name === '/') file = path.join(root, 'index.html');
      else if (!path.extname(name)) file += '.html';
      let data;
      try {
        data = await readFile(file);
      } catch {
        res.statusCode = 404;
        data = await readFile(path.join(root, '404.html')).catch(() => Buffer.from('Not found'));
        file = '404.html';
      }
      const types = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
        '.xml': 'application/xml',
        '.pdf': 'application/pdf',
        '.txt': 'text/plain',
      };
      res.setHeader(
        'Cache-Control',
        url.pathname.startsWith('/assets/')
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=0, must-revalidate'
      );
      res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
      try {
        const rules = (await readFile(path.join(root, '_headers'), 'utf8')).split('\n');
        for (const line of rules.slice(1)) {
          if (!line.startsWith('  ')) break;
          const sep = line.indexOf(':');
          res.setHeader(line.slice(2, sep), line.slice(sep + 1).trim());
        }
      } catch {}
      if (req.headers['accept-encoding']?.includes('gzip')) {
        res.setHeader('Content-Encoding', 'gzip');
        data = gzipSync(data);
      }
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  })
  .listen(port, '127.0.0.1', () => console.log('Static server ' + port));
