// Downloads the content images from the old evotrone.com pages into the project's assets/img folder.
// Usage: node grab-images.js "<project folder>"
const fs = require('fs');
const path = require('path');
const OUT = path.join(process.argv[2], 'assets', 'img');
const SITE = 'https://evotrone.com';
const CDN = 'https://assets.zyrosite.com/';
const groups = {
  '/': 'home', '/ai-automation-services': 'services/overview', '/evotrone-ai-automation-services': 'services/ai-automation',
  '/ai-lead-generation': 'services/ai-lead-generation', '/ai-chatbot-development': 'services/ai-chatbot-development',
  '/ai-website-development': 'services/ai-website-development', '/ai-seogeo-optimization': 'services/ai-seo-geo-optimization',
  '/ai-video-and-youtube-automation': 'services/ai-video-youtube-automation', '/ai-auto-clip-video': 'services/ai-auto-clip-video',
  '/solutons': 'solutions', '/pricing': 'pricing', '/our-clients-for-ai-systems-saas': 'clients/saas',
  '/our-clients-for-ai-web-services': 'clients/web', '/international-clients': 'clients/international', '/automation-portfolio': 'projects',
  '/construction-saas-system': 'saas/construction', '/healthcare-saas-system': 'saas/healthcare', '/real-estate-saas-system': 'saas/real-estate',
  '/ecommerce-saas-system': 'saas/ecommerce', '/law-firms-saas-system': 'saas/law-firms', '/restaurant-saas-system': 'saas/restaurant',
  '/manufacturing-saas-system': 'saas/manufacturing', '/education-saas-system': 'saas/education', '/agencie-saas-system': 'saas/agencies',
  '/startups-saas-system': 'saas/startups', '/local-businesses-saas-system': 'saas/local-businesses'
};
// extra pages only used to work out which images are shared site-wide decoration
const extra = ['/contact', '/about-us', '/our-clients', '/projects', '/saas-system-projects'];
const norm = u => { const m = u.match(/assets\.zyrosite\.com\/(?:cdn-cgi\/image\/[^/]+\/)?(.+)$/); return m ? CDN + m[1].split('?')[0] : u; };

(async () => {
  const pages = {};
  for (const p of [...Object.keys(groups), ...extra]) {
    const h = await (await fetch(SITE + p)).text();
    pages[p] = [...new Set([...h.matchAll(/https?:\/\/assets\.zyrosite\.com\/[^"'\s)\\]+?\.(?:png|jpe?g|webp|gif)/gi)].map(m => norm(m[0])))];
  }
  const freq = {};
  Object.values(pages).forEach(l => l.forEach(u => { freq[u] = (freq[u] || 0) + 1; }));
  const manifest = {};
  let ok = 0, bytes = 0;
  for (const [p, g] of Object.entries(groups)) {
    const list = pages[p].filter(u => !/\.gif$/i.test(u) && (freq[u] < 3 || (g === 'home' && freq[u] < 20)));
    manifest[g] = [];
    fs.mkdirSync(path.join(OUT, g), { recursive: true });
    let i = 1;
    for (const u of list) {
      const name = `${g.split('/').pop()}-${String(i++).padStart(2, '0')}.webp`;
      const src = u.replace(CDN, CDN + 'cdn-cgi/image/format=webp,quality=82,w=1600,fit=scale-down/');
      const r = await fetch(src, { headers: { accept: 'image/webp,*/*' } });
      if (!r.ok || !String(r.headers.get('content-type')).includes('webp')) { console.log('FAIL', r.status, r.headers.get('content-type'), u); continue; }
      const buf = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync(path.join(OUT, g, name), buf);
      manifest[g].push({ file: `assets/img/${g}/${name}`, original: u.replace(CDN, '') });
      ok++; bytes += buf.length;
    }
  }
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1));
  console.log(`Downloaded ${ok} images, ${(bytes / 1048576).toFixed(1)} MB`);
})().catch(e => { console.error(e); process.exit(1); });
