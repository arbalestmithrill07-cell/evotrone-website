'use strict';
// Serverless handler (works on Vercel as /api/scan and inside server.js locally).
const { scan } = require('../lib/scan-core');

const hits = new Map(); // simple per-IP rate limit: 12 scans / 10 minutes
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 600000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 12;
}

module.exports = async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  try {
    const q = new URL(req.url, 'http://x').searchParams;
    const url = q.get('url');
    const mode = q.get('mode') === 'security' ? 'security' : 'automation';
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    if (limited(ip)) {
      res.statusCode = 429;
      return res.end(JSON.stringify({ error: 'Too many scans from your connection. Please wait a few minutes.' }));
    }
    const result = await scan(url, mode);
    res.statusCode = 200;
    res.end(JSON.stringify(result));
  } catch (e) {
    const known = /ENOTFOUND|EAI_AGAIN/.test(e.code || '') ? 'We could not find that website. Check the spelling of the domain.'
      : e.code === 'ECONNREFUSED' ? 'The website refused the connection.'
      : e.code === 'ECONNRESET' ? 'The website closed the connection.'
      : e.message;
    res.statusCode = e.status || 400;
    res.end(JSON.stringify({ error: known || 'Scan failed.' }));
  }
};
