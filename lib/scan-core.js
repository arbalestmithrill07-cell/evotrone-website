/*
 * Evotrone scan engine.
 * Fetches ONE public page of a website (plus one plain-HTTP request to test the
 * HTTPS redirect) and reads what any visitor's browser can already see.
 * It never logs in, never guesses hidden paths and never sends attack payloads.
 */
'use strict';
const http = require('http');
const https = require('https');
const dns = require('dns');
const net = require('net');
const zlib = require('zlib');

const MAX_BYTES = 1.5 * 1024 * 1024;
const TIMEOUT_MS = 12000;
const MAX_REDIRECTS = 5;
const UA = 'Mozilla/5.0 (compatible; EvotroneScanner/1.0; +https://evotrone.com)';

/* ---------- SSRF protection: only public internet addresses ---------- */
function isPrivateIP(ip) {
  if (net.isIPv4(ip)) {
    const p = ip.split('.').map(Number);
    return (
      p[0] === 0 || p[0] === 10 || p[0] === 127 ||
      (p[0] === 100 && p[1] >= 64 && p[1] <= 127) ||
      (p[0] === 169 && p[1] === 254) ||
      (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
      (p[0] === 192 && p[1] === 168) ||
      (p[0] === 192 && p[1] === 0 && p[2] === 0) ||
      (p[0] === 198 && (p[1] === 18 || p[1] === 19)) ||
      p[0] >= 224
    );
  }
  if (net.isIPv6(ip)) {
    const v = ip.toLowerCase();
    if (v === '::' || v === '::1') return true;
    if (v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe80')) return true;
    const mapped = v.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return isPrivateIP(mapped[1]);
    return false;
  }
  return true;
}

function safeLookup(hostname, options, cb) {
  dns.lookup(hostname, { all: true }, (err, addrs) => {
    if (err) return cb(err);
    if (!addrs.length || addrs.some(a => isPrivateIP(a.address))) {
      const e = new Error('This address is not on the public internet.');
      e.code = 'EBLOCKED';
      return cb(e);
    }
    if (options && options.all) return cb(null, addrs);
    cb(null, addrs[0].address, addrs[0].family);
  });
}

function normalizeUrl(input) {
  let s = String(input || '').trim();
  if (!s) throw new Error('Please enter a website address.');
  if (s.length > 300) throw new Error('That address is too long.');
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  const u = new URL(s);
  if (!['http:', 'https:'].includes(u.protocol)) throw new Error('Only http and https websites can be scanned.');
  if (u.username || u.password) throw new Error('Addresses with login details are not allowed.');
  if (u.port && !['80', '443'].includes(u.port)) throw new Error('Only standard web ports (80/443) can be scanned.');
  const host = u.hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(host)) {
    if (isPrivateIP(host)) throw new Error('This address is not on the public internet.');
  } else if (!host.includes('.') || /\.(local|internal|localhost|lan|home|corp)$/i.test(host) || host === 'localhost') {
    throw new Error('Please enter a public website domain, like example.com.');
  }
  u.hash = '';
  return u;
}

function requestOnce(u, { readBody = true } = {}) {
  return new Promise((resolve, reject) => {
    const host = u.hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(host) && isPrivateIP(host)) return reject(new Error('This address is not on the public internet.'));
    const lib = u.protocol === 'https:' ? https : http;
    const req = lib.request(u, {
      method: 'GET',
      lookup: safeLookup,
      rejectUnauthorized: false, // we REPORT bad certificates instead of failing
      servername: net.isIP(host) ? undefined : host,
      headers: {
        'user-agent': UA,
        accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5',
        'accept-encoding': 'gzip, deflate, br',
        'accept-language': 'en-US,en;q=0.8'
      },
      timeout: TIMEOUT_MS
    }, res => {
      let tlsInfo = null;
      if (res.socket && typeof res.socket.getPeerCertificate === 'function') {
        try {
          const c = res.socket.getPeerCertificate();
          tlsInfo = {
            authorized: res.socket.authorized,
            error: res.socket.authorizationError ? String(res.socket.authorizationError) : null,
            protocol: res.socket.getProtocol ? res.socket.getProtocol() : null,
            validTo: c && c.valid_to ? c.valid_to : null,
            issuer: c && c.issuer ? (c.issuer.O || c.issuer.CN || null) : null
          };
        } catch (_) { /* ignore */ }
      }
      const base = { status: res.statusCode, headers: res.headers, rawHeaders: res.rawHeaders, tls: tlsInfo };
      if (!readBody || (res.statusCode >= 300 && res.statusCode < 400)) {
        res.resume();
        return resolve({ ...base, body: '' });
      }
      const enc = String(res.headers['content-encoding'] || '').toLowerCase();
      let stream = res;
      if (enc.includes('br')) stream = res.pipe(zlib.createBrotliDecompress());
      else if (enc.includes('gzip')) stream = res.pipe(zlib.createGunzip());
      else if (enc.includes('deflate')) stream = res.pipe(zlib.createInflate());
      const chunks = [];
      let size = 0;
      stream.on('data', d => {
        size += d.length;
        if (size > MAX_BYTES) { req.destroy(); stream.destroy(); return resolve({ ...base, body: Buffer.concat(chunks).toString('utf8'), truncated: true }); }
        chunks.push(d);
      });
      stream.on('end', () => resolve({ ...base, body: Buffer.concat(chunks).toString('utf8') }));
      stream.on('error', () => resolve({ ...base, body: Buffer.concat(chunks).toString('utf8') }));
    });
    req.on('timeout', () => req.destroy(new Error('The website took too long to respond.')));
    req.on('error', reject);
    req.end();
  });
}

async function fetchFollow(startUrl, opts) {
  let u = startUrl;
  const chain = [];
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    const r = await requestOnce(u, opts);
    chain.push({ url: u.href, status: r.status });
    if (r.status >= 300 && r.status < 400 && r.headers.location) {
      const next = new URL(r.headers.location, u);
      if (!['http:', 'https:'].includes(next.protocol)) break;
      if (next.port && !['80', '443'].includes(next.port)) break;
      u = next;
      continue;
    }
    return { ...r, finalUrl: u.href, chain };
  }
  throw new Error('The website redirected too many times.');
}

/* ---------- helpers ---------- */
const has = (s, re) => re.test(s);
const count = (s, re) => (s.match(re) || []).length;
function textOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').toLowerCase();
}
function metaContent(html, name) {
  const re = new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*>`, 'i');
  const tag = html.match(re);
  if (!tag) return null;
  const c = tag[0].match(/content=["']([^"']*)["']/i);
  return c ? c[1].trim() : null;
}

const INDUSTRIES = {
  restaurant: ['menu', 'reservation', 'dine', 'restaurant', 'food', 'bar', 'cafe', 'order online', 'delivery', 'cuisine'],
  healthcare: ['clinic', 'patient', 'doctor', 'dental', 'medical', 'health', 'hospital', 'therapy', 'appointment'],
  'real-estate': ['property', 'properties', 'listing', 'real estate', 'realty', 'condo', 'for sale', 'for rent', 'broker'],
  ecommerce: ['add to cart', 'shop', 'cart', 'checkout', 'product', 'free shipping', 'store', 'collection'],
  'law-firms': ['attorney', 'law firm', 'lawyer', 'legal', 'litigation', 'counsel', 'notary'],
  construction: ['construction', 'contractor', 'builder', 'renovation', 'roofing', 'engineering', 'project site'],
  manufacturing: ['manufactur', 'factory', 'industrial', 'supplier', 'production', 'oem', 'machinery'],
  education: ['school', 'course', 'student', 'enroll', 'academy', 'tutor', 'training', 'learning'],
  agencies: ['agency', 'marketing', 'branding', 'clients', 'campaign', 'creative', 'seo'],
  logistics: ['freight', 'shipping', 'logistic', 'cargo', 'customs', 'brokerage', 'forwarding'],
  startups: ['saas', 'startup', 'platform', 'sign up', 'free trial', 'api', 'dashboard'],
  'local-businesses': ['near me', 'call us', 'visit us', 'local', 'family owned', 'service area', 'hours']
};

function detectIndustry(text) {
  const scores = {};
  for (const [k, words] of Object.entries(INDUSTRIES)) {
    scores[k] = words.reduce((n, w) => n + Math.min(count(text, new RegExp(w.replace(/ /g, '\\s'), 'g')), 6), 0);
  }
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return { best: ranked[0][1] > 0 ? ranked[0][0] : 'local-businesses', scores };
}

/* ---------- AUTOMATION signals ---------- */
function automationSignals(html, finalUrl) {
  const h = html.toLowerCase();
  const text = textOf(html);
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
  const cms =
    has(h, /wp-content|wp-includes/) ? 'WordPress' :
    has(h, /cdn\.shopify|shopify\.theme/) ? 'Shopify' :
    has(h, /wixstatic|wix\.com/) ? 'Wix' :
    has(h, /squarespace/) ? 'Squarespace' :
    has(h, /zyrosite|zyro|hostinger/) ? 'Hostinger Website Builder' :
    has(h, /webflow/) ? 'Webflow' :
    has(h, /__next|_next\/static/) ? 'Next.js (custom)' :
    has(h, /joomla/) ? 'Joomla' : null;
  const socials = ['facebook', 'instagram', 'linkedin', 'tiktok', 'youtube', 'twitter', 'x.com', 'threads', 'pinterest']
    .filter(s => has(h, new RegExp(`href=["'][^"']*${s.replace('.', '\\.')}`)));
  return {
    title: title ? title.replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim().slice(0, 140) : null,
    description: metaContent(html, 'description') || metaContent(html, 'og:description'),
    finalUrl,
    industry: detectIndustry(text),
    cms,
    words: text.split(' ').length,
    forms: count(h, /<form[\s>]/g),
    emailInputs: count(h, /type=["']email["']/g),
    mailto: has(h, /href=["']mailto:/),
    tel: has(h, /href=["']tel:/),
    whatsapp: has(h, /wa\.me|whatsapp/),
    messenger: has(h, /m\.me\/|messenger/),
    chatWidget: has(h, /intercom|tawk\.to|crisp\.chat|drift\.com|tidio|livechat|zendesk|hs-scripts|freshchat|chatbot|botpress|voiceflow/),
    booking: has(h, /calendly|acuityscheduling|simplybook|setmore|booksy|youcanbook|tidycal|cal\.com|reserv|book now|book an appointment|booking/),
    ecommerce: has(h, /add to cart|add-to-cart|woocommerce|shopify|checkout|add to bag/),
    analytics: has(h, /googletagmanager|gtag\(|google-analytics|clarity\.ms|hotjar|fbq\(|plausible/),
    pixel: has(h, /fbq\(|connect\.facebook\.net|tiktok\.com\/i18n\/pixel|snap\.licdn/),
    newsletter: has(h, /newsletter|subscribe|mailchimp|klaviyo|convertkit|mailerlite|brevo|sendinblue/),
    crm: has(h, /hubspot|salesforce|zoho|pipedrive|gohighlevel|leadconnector|keap/),
    blog: has(h, /\/blog|\/news|\/articles|<article/),
    video: has(h, /youtube\.com\/embed|player\.vimeo|<video/),
    careers: has(h, /careers|we're hiring|job openings|\/jobs/),
    faq: has(text, /faq|frequently asked/),
    pricing: has(text, /pricing|price|₱|\$\d/),
    login: has(h, /login|sign in|my account|portal/),
    reviews: has(h, /testimonial|reviews|trustpilot|rating/),
    multilingual: has(h, /hreflang/),
    socials
  };
}

/* ---------- SECURITY (passive) ---------- */
function securityReport(page, httpProbe, startHost) {
  const f = [];
  const add = (sev, title, detail, fix) => f.push({ sev, title, detail, fix });
  const hd = page.headers || {};
  const html = page.body || '';
  const h = html.toLowerCase();
  const isHttps = page.finalUrl.startsWith('https:');

  // Transport
  if (!isHttps) {
    add('critical', 'Website does not use HTTPS', 'Pages load over plain HTTP, so passwords, form entries and cookies can be read or changed by anyone on the same network (public Wi-Fi, ISP).', 'Install a free SSL certificate (Let\'s Encrypt / your host panel) and force all traffic to https://.');
  } else {
    if (page.tls && page.tls.authorized === false) {
      add('critical', 'SSL certificate is not trusted', `Browsers show a security warning. Reason: ${page.tls.error || 'unknown'}.`, 'Re-issue the certificate for the exact domain name and install the full certificate chain.');
    }
    if (page.tls && page.tls.validTo) {
      const days = Math.round((new Date(page.tls.validTo) - Date.now()) / 86400000);
      if (days < 0) add('critical', 'SSL certificate has expired', `It expired ${-days} days ago.`, 'Renew the certificate now and turn on auto-renewal.');
      else if (days < 14) add('high', `SSL certificate expires in ${days} days`, 'When it expires, visitors will see a full-page warning and leave.', 'Renew now and enable auto-renewal.');
      else if (days < 30) add('medium', `SSL certificate expires in ${days} days`, 'Expiry is close.', 'Confirm auto-renewal is switched on.');
    }
    if (page.tls && page.tls.protocol && /TLSv1(\.0|\.1)?$/.test(page.tls.protocol)) {
      add('high', `Outdated encryption (${page.tls.protocol})`, 'Old TLS versions have known weaknesses.', 'Allow only TLS 1.2 and TLS 1.3 in the server settings.');
    }
    if (httpProbe && httpProbe.ok && !httpProbe.redirectsToHttps) {
      add('medium', 'HTTP version does not redirect to HTTPS', 'Visitors who type the address without https:// stay on the insecure version.', 'Add a permanent (301) redirect from http:// to https://.');
    }
    const hsts = hd['strict-transport-security'];
    if (!hsts) add('medium', 'Missing HSTS header', 'Without Strict-Transport-Security an attacker can downgrade a visitor to plain HTTP on first visit.', 'Add header: Strict-Transport-Security: max-age=31536000; includeSubDomains');
    else {
      const ma = Number((hsts.match(/max-age=(\d+)/i) || [])[1] || 0);
      if (ma < 15552000) add('low', 'HSTS max-age is short', `max-age is ${ma} seconds (under 6 months).`, 'Raise max-age to at least 31536000 (1 year).');
    }
  }

  // Headers
  const csp = hd['content-security-policy'];
  if (!csp) add('medium', 'Missing Content-Security-Policy', 'A CSP limits which scripts can run, which blocks most injected-script (XSS) attacks and card-skimming code.', 'Start with a report-only CSP, review it, then enforce it.');
  else if (/unsafe-inline|unsafe-eval/.test(csp) && /script-src|default-src/.test(csp)) add('low', 'CSP allows unsafe-inline / unsafe-eval scripts', 'This weakens the protection the policy gives.', 'Move inline scripts to files or use nonces/hashes.');
  if (!hd['x-frame-options'] && !(csp && /frame-ancestors/i.test(csp))) add('medium', 'Site can be embedded in other sites (clickjacking)', 'Another site could load your pages in a hidden frame and trick visitors into clicking buttons.', 'Add header: X-Frame-Options: SAMEORIGIN (or CSP frame-ancestors \'self\').');
  if (String(hd['x-content-type-options'] || '').toLowerCase() !== 'nosniff') add('low', 'Missing X-Content-Type-Options', 'Browsers may guess file types, which can turn uploaded files into scripts.', 'Add header: X-Content-Type-Options: nosniff');
  if (!hd['referrer-policy']) add('low', 'Missing Referrer-Policy', 'Full page addresses (which can include private links or tokens) may leak to other sites.', 'Add header: Referrer-Policy: strict-origin-when-cross-origin');
  if (!hd['permissions-policy']) add('info', 'No Permissions-Policy', 'Optional hardening that turns off camera, microphone and location for embedded code.', 'Add header: Permissions-Policy: camera=(), microphone=(), geolocation=()');

  // Information leaks
  const server = hd['server'];
  if (server && /\d/.test(server)) add('low', `Server version is public (${String(server).slice(0, 60)})`, 'Attackers search for sites running a specific vulnerable version.', 'Hide version numbers in the web server configuration.');
  const powered = hd['x-powered-by'];
  if (powered) add('low', `Technology is advertised (X-Powered-By: ${String(powered).slice(0, 60)})`, 'This tells attackers exactly which software to target.', 'Remove the X-Powered-By header.');
  const gen = metaContent(html, 'generator');
  if (gen && /\d/.test(gen)) add('medium', `CMS version is public (${gen.slice(0, 60)})`, 'Bots scan the internet for this tag and attack sites on versions with known holes.', 'Update the CMS to the latest version and remove the generator tag.');

  const plugins = [...new Set([...h.matchAll(/wp-content\/plugins\/([a-z0-9_-]+)\//g)].map(m => m[1]))];
  if (plugins.length) {
    add(plugins.length > 12 ? 'medium' : 'low', `${plugins.length} WordPress plugins are visible`, `Visible plugins: ${plugins.slice(0, 12).join(', ')}${plugins.length > 12 ? '…' : ''}. Outdated plugins are the #1 way WordPress sites get hacked.`, 'Keep every plugin updated, delete unused ones, and add a web application firewall (e.g. Wordfence / Cloudflare).');
  }

  const jq = h.match(/jquery[.-]?(?:min\.)?(?:js\?ver=|-)?(\d)\.(\d+)(?:\.(\d+))?/);
  if (jq) {
    const major = +jq[1], minor = +jq[2];
    if (major < 3 || (major === 3 && minor < 5)) add('medium', `Outdated jQuery ${jq[1]}.${jq[2]}${jq[3] ? '.' + jq[3] : ''}`, 'jQuery versions below 3.5 have publicly known cross-site scripting (XSS) flaws.', 'Upgrade jQuery to 3.7+ (or update the theme/CMS that loads it).');
  }

  if (isHttps) {
    const mixed = [...h.matchAll(/(?:src|data-src)=["'](http:\/\/[^"']+)["']/g)].map(m => m[1]);
    if (mixed.length) add('medium', `${mixed.length} insecure (mixed-content) resources`, `Some files load over http:// on a secure page, e.g. ${mixed[0].slice(0, 80)}.`, 'Change these links to https:// or serve the files from your own domain.');
  }
  const insecureForms = count(h, /<form[^>]+action=["']http:\/\//g);
  if (insecureForms) add('high', 'Form sends data over plain HTTP', 'Form entries (names, emails, passwords) can be intercepted.', 'Point the form action to an https:// address.');
  if (!isHttps && /type=["']password["']/.test(h)) add('critical', 'Login form on an unencrypted page', 'Passwords are sent in clear text.', 'Move the site to HTTPS immediately.');

  // Cookies
  const setCookie = [].concat(hd['set-cookie'] || []);
  const weak = setCookie.filter(c => {
    const l = c.toLowerCase();
    return (isHttps && !l.includes('secure')) || !l.includes('httponly') || !l.includes('samesite');
  });
  if (weak.length) add('medium', `${weak.length} cookie(s) missing security flags`, 'Cookies without Secure / HttpOnly / SameSite are easier to steal or misuse.', 'Set Secure; HttpOnly; SameSite=Lax on session cookies.');

  const emails = [...new Set((textOf(html).match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/g) || []))].slice(0, 5);
  if (emails.length) add('info', 'Email addresses are published in plain text', `Found: ${emails.join(', ')}. Bots collect these for spam and phishing.`, 'Use a contact form, or protect addresses from scrapers.');

  if (!/cloudflare|sucuri|akamai|fastly|imperva|incapsula/i.test(JSON.stringify(hd))) add('info', 'No web firewall / CDN detected', 'A firewall blocks bots, brute-force logins and many automated attacks before they reach your server.', 'Put the site behind a WAF/CDN such as Cloudflare (free plan available).');

  const weights = { critical: 30, high: 18, medium: 9, low: 3, info: 0 };
  const score = Math.max(0, 100 - f.reduce((n, x) => n + weights[x.sev], 0));
  const grade = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : score >= 40 ? 'D' : 'F';
  const risk = score >= 85 ? 'Low' : score >= 65 ? 'Moderate' : score >= 40 ? 'High' : 'Critical';
  const order = ['critical', 'high', 'medium', 'low', 'info'];
  f.sort((a, b) => order.indexOf(a.sev) - order.indexOf(b.sev));

  const present = ['strict-transport-security', 'content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy', 'permissions-policy']
    .map(k => ({ name: k, present: !!hd[k] }));

  return {
    host: startHost, finalUrl: page.finalUrl, https: isHttps,
    tls: page.tls, score, grade, risk, findings: f, headers: present,
    server: server || null, cms: automationSignals(html, page.finalUrl).cms
  };
}

async function scan(input, mode) {
  const u = normalizeUrl(input);
  const started = Date.now();
  const page = await fetchFollow(u);
  if (page.status >= 400) {
    const e = new Error(`The website answered with error ${page.status}. Check the address and try again.`);
    e.status = 502;
    throw e;
  }
  const out = { mode, input: u.href, finalUrl: page.finalUrl, status: page.status, ms: 0 };
  if (mode === 'security') {
    let httpProbe = null;
    try {
      const hu = new URL(page.finalUrl);
      hu.protocol = 'http:';
      hu.pathname = '/'; hu.search = '';
      const r = await requestOnce(hu, { readBody: false });
      const loc = r.headers.location ? new URL(r.headers.location, hu) : null;
      httpProbe = { ok: true, redirectsToHttps: !!(loc && loc.protocol === 'https:') };
    } catch (_) { httpProbe = { ok: false }; }
    out.security = securityReport(page, httpProbe, u.hostname);
  } else {
    out.signals = automationSignals(page.body || '', page.finalUrl);
  }
  out.ms = Date.now() - started;
  return out;
}

module.exports = { scan, normalizeUrl, isPrivateIP };
