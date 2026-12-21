'use strict';
// Zero-dependency server: serves the site and the /api/scan endpoint.
// Run: node server.js   (PORT env var optional, default 5173)
const http = require('http');
const fs = require('fs');
const path = require('path');
const scanHandler = require('./api/scan');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 5173;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml'
};
const PUBLIC = ['index.html', 'css', 'js', 'assets', 'robots.txt', 'favicon.svg'];

const server = http.createServer((req, res) => {
  res.setHeader('x-content-type-options', 'nosniff');
  res.setHeader('referrer-policy', 'strict-origin-when-cross-origin');
  res.setHeader('x-frame-options', 'SAMEORIGIN');
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (urlPath === '/api/scan') return scanHandler(req, res);

  let rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const file = path.normalize(path.join(ROOT, rel));
  const top = rel.split('/')[0];
  if (!file.startsWith(ROOT) || !PUBLIC.includes(top)) rel = 'index.html';
  const target = PUBLIC.includes(top) && file.startsWith(ROOT) ? file : path.join(ROOT, 'index.html');
  fs.readFile(target, (err, data) => {
    if (err) {
      return fs.readFile(path.join(ROOT, 'index.html'), (e2, d2) => {
        res.writeHead(e2 ? 404 : 200, { 'content-type': TYPES['.html'] });
        res.end(e2 ? 'Not found' : d2);
      });
    }
    res.writeHead(200, { 'content-type': TYPES[path.extname(target)] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, () => console.log(`Evotrone running at http://localhost:${PORT}`));
