/* Evotrone 2027: router, pages and interactions. */
(function () {
  const D = window.EVO;
  const app = document.getElementById('app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const peso = n => '₱' + Number(n).toLocaleString('en-PH');
  window.EVOUtil = { esc, peso };

  /* ---------------- photos (from js/images.js) ---------------- */
  const IMG = window.EVO_IMG || {};
  const imgs = g => IMG[g] || [];
  const imgByOrig = (g, key) => key ? imgs(g).find(i => i.original.includes(key)) : null;
  const shot = (i, alt, cls = '', cap = '') => `<figure class="shot ${cls}" data-lb="${esc(i.file)}"><img src="${esc(i.file)}" alt="${esc(alt)}" loading="lazy" decoding="async" />${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  const cardImg = (i, alt, zoom = true) => i ? `<div class="card-img" ${zoom ? `data-lb="${esc(i.file)}"` : 'style="cursor:pointer"'}><img src="${esc(i.file)}" alt="${esc(alt)}" loading="lazy" decoding="async" /></div>` : '';
  const gallerySection = (g, eyebrow, title, alt, wide) => imgs(g).length ? `
    <section><div class="wrap">
      <div class="head-block reveal"><span class="eyebrow">${esc(eyebrow)}</span><h2 style="margin-top:18px">${title}</h2></div>
      <div class="gallery ${wide ? 'wide' : ''}">${imgs(g).map((i, n) => shot(i, `${alt} ${n + 1}`)).join('')}</div>
    </div></section>` : '';
  // pricing card image: package page path -> part of the original file name on the old site
  const PKG_IMG = {
    '/starter-ai-automation-service': '07_29_14', '/ai-automation-growth-membership': '07_30_38', '/enterprise-automation-membership': '07_31_39',
    '/ai-lead-generation-system-starter-package': '03_15_19', '/ai-lead-generation-system-enterprise-package': '03_16_30',
    '/ai-chatbot-solution-starter-package': 'dvelopment-starter', '/ai-chatbot-development-growth-package': 'devvelopment-growth', '/enterprise-ai-automation-package': 'development-enterprise',
    '/ai-website-starter-package': 'd703aa04', '/ai-website-growth-package': '5a904894', '/ai-website-and-app-enterprise-package': 'dfe55569',
    '/starter-seo-and-geo-package': 'seo-geo-starter', '/ai-growth-seo-and-geo-package': 'seo-geo-growth', '/ai-enterprise-seo-and-geo-package': 'seo-geo-enterprise',
    '/ai-super-novice-youtube-service-package': 'super-novice', '/ai-swordsman-youtube-growth-package': 'swordsman', '/ai-holy-crusader-video-content-service-package': 'holy-crusader',
    '/ai-auto-clip-video-starter-packages': 'clip-video-starter', '/ai-auto-clip-video-growth-packages': 'clip-video-growth', '/ai-auto-clip-video-enterprise-package': 'clip-video-enterprise'
  };

  // portfolio cards (same order as D.portfolio) -> [image group, index]
  const PORTFOLIO_IMG = [['clients/saas', 0], ['clients/saas', 1], ['clients/international', 0], ['clients/international', 2], ['clients/web', 2], ['clients/web', 1]];

  /* lightbox: click any photo to view it full screen */
  function openLightbox(start) {
    const all = [...new Set([...app.querySelectorAll('[data-lb]')].map(e => e.dataset.lb))];
    let i = Math.max(0, all.indexOf(start));
    const lb = document.createElement('div');
    lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = `<img alt="" /><button class="lb-close" aria-label="Close">✕</button>${all.length > 1 ? '<button class="lb-prev" aria-label="Previous photo">‹</button><button class="lb-next" aria-label="Next photo">›</button>' : ''}<div class="lb-count"></div>`;
    const im = lb.querySelector('img'), cnt = lb.querySelector('.lb-count');
    const show = () => { im.src = all[i]; cnt.textContent = `${i + 1} / ${all.length}`; };
    const close = () => { lb.remove(); removeEventListener('keydown', key); document.body.style.overflow = ''; };
    const step = d => { i = (i + d + all.length) % all.length; show(); };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    lb.addEventListener('click', e => {
      if (e.target.closest('.lb-prev')) return step(-1);
      if (e.target.closest('.lb-next')) return step(1);
      if (e.target === lb || e.target.closest('.lb-close')) close();
    });
    addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    document.body.appendChild(lb); show(); lb.querySelector('.lb-close').focus();
  }
  app.addEventListener('click', e => {
    const t = e.target.closest('[data-lb]');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    openLightbox(t.dataset.lb);
  });

  /* ---------------- shared blocks ---------------- */
  const arrow = '<span class="arrow">→</span>';
  const pageHero = (crumb, eyebrow, title, text, extra = '') => `
    <section class="page-hero"><div class="wrap">
      <div class="crumbs"><a href="#/">Home</a> / ${crumb}</div>
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h1 style="font-size:clamp(38px,6vw,76px);margin-top:18px">${title}</h1>
      ${text ? `<p class="lead">${esc(text)}</p>` : ''}
      ${extra}
    </div></section>`;

  const contactBlock = (title = 'Ready to Automate Your Business?', sub = D.servicesIntro.ctaText) => `
    <section id="contact-form"><div class="wrap">
      <div class="grid g2" style="gap:40px;align-items:start">
        <div class="reveal">
          <span class="eyebrow">Start Automating Today</span>
          <h2 style="margin-top:18px">${esc(title)}</h2>
          <p class="lead">${esc(sub)}</p>
          <div class="info-list" style="margin-top:30px">
            <div><h4>Address</h4>${esc(D.brand.address)}</div>
            <div><h4>Contacts</h4><a href="mailto:${D.brand.email}" style="color:var(--lime)">${D.brand.email}</a></div>
            <div><h4>Business Hours</h4>${esc(D.brand.hours)}</div>
            <div><h4>Response Time</h4>${esc(D.brand.response)}</div>
          </div>
        </div>
        <form class="card form reveal" data-contact novalidate>
          <div class="two">
            <div class="field"><label for="cf-name">Name*</label><input id="cf-name" name="name" required autocomplete="given-name" /></div>
            <div class="field"><label for="cf-last">Last name</label><input id="cf-last" name="last" autocomplete="family-name" /></div>
          </div>
          <div class="field"><label for="cf-email">Your email*</label><input id="cf-email" name="email" type="email" required autocomplete="email" /></div>
          <div class="field"><label for="cf-msg">Message*</label><textarea id="cf-msg" name="message" required placeholder="Tell us what slows your team down…"></textarea></div>
          <button class="btn btn-primary magnetic" type="submit">Submit ${arrow}</button>
          <p class="muted" style="font-size:13px;margin:0">Opens your email app with the message ready to send to ${D.brand.email}.</p>
        </form>
      </div>
    </div></section>`;

  const ctaBand = (eyebrow, title, text, btns) => `
    <section><div class="wrap"><div class="cta-band reveal">
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h2 style="margin-top:18px">${esc(title)}</h2>
      <p class="lead">${esc(text)}</p>
      <div class="row" style="margin-top:28px">${btns || `<a class="btn btn-primary magnetic" href="#/contact">Book Free Strategy Call ${arrow}</a><a class="btn btn-ghost" href="#/scan">Scan My Website</a>`}</div>
    </div></div></section>`;

  const serviceCard = s => `
    <a class="card reveal tilt" href="#/services/${s.slug}">
      <div class="ico">${icon(s.icon)}</div>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.text.split('. ')[0])}.</p>
      <span class="card-link">Explore ${arrow}</span>
    </a>`;

  const stat = s => `<div class="card stat reveal"><div class="num grad" ${s.value != null ? `data-count="${s.value}" data-suffix="${esc(s.suffix || '')}"` : ''}>${s.value != null ? '0' + esc(s.suffix || '') : esc(s.text)}</div><div class="lbl">${esc(s.label)}</div></div>`;

  /* ---------------- pages ---------------- */
  const pages = {};

  pages.home = () => {
    const h = D.home;
    return `
    <section class="hero"><div class="wrap hero-grid has-world">
      <div>
        <a class="eyebrow" href="#/services">${esc(h.eyebrow)}</a>
        <h1 style="margin-top:22px">${h.title.map((t, i) => `<span class="line"><span class="${i === 2 ? 'grad' : ''}">${esc(t)}</span></span>`).join('')}</h1>
        <p class="lead">${esc(h.lead)}</p>
        <form class="hero-scan" id="heroScan">
          <input name="url" placeholder="Enter your website, e.g. yourcompany.com" aria-label="Your website address" inputmode="url" autocomplete="url" />
          <button class="btn btn-primary magnetic" type="submit">Scan Free ${arrow}</button>
        </form>
        <div class="hero-note">Free AI scan · See what to automate and if hackers can target your site · 20 seconds</div>
      </div>
      <div class="world-wrap" id="world">
        <canvas tabindex="0" role="img" aria-label="Evotrone Digital World: an interactive 3D planet where Evotrone AI agents orbit and send tasks to client cities. Drag or use the arrow keys to spin it."></canvas>
        <div class="world-tip" hidden></div>
        <div class="world-badge"><span class="dot"></span> Evotrone Digital World</div>
        <div class="world-feed"><div class="world-feed-h">AI agents at work <small>live simulation</small></div><ul class="world-feed-list" aria-live="off"></ul></div>
        <div class="world-hint">Drag to spin · hover an agent</div>
      </div>
    </div></section>

    <div class="marquee" aria-label="Tools we use"><div class="marquee-track">${[...D.tools, ...D.tools].map(t => `<span>${esc(t)}</span>`).join('')}</div></div>

    <section><div class="wrap">
      <div class="head-block reveal">
        <span class="eyebrow">${esc(h.whyEyebrow)}</span>
        <h2 style="margin-top:18px">${esc(h.whyTitle)}</h2>
        <p class="lead">${esc(h.whyText)}</p>
      </div>
      <div class="grid g3">${h.pillars.map((p, i) => `<div class="card reveal tilt">${imgs('home')[i + 1] ? `<img class="pillar-img" src="${esc(imgs('home')[i + 1].file)}" alt="${esc(p.title)} illustration" loading="lazy" />` : `<div class="ico">${icon(p.icon)}</div>`}<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}</div>
    </div></section>

    <section><div class="wrap">
      <div class="head-block center reveal"><span class="eyebrow">${esc(h.infraEyebrow)}</span><h2 style="margin-top:18px">${esc(h.infraTitle)}</h2></div>
      <div class="grid g3">${h.stats.map(stat).join('')}</div>
    </div></section>

    <section><div class="wrap">
      <div class="head-block reveal"><span class="eyebrow">Free AI Tools</span><h2 style="margin-top:18px">Scan your website. <span class="grad">Get your automation &amp; security plan.</span></h2>
      <p class="lead">Our scanners read your website like an AI consultant would: what your business does, which tasks your team still does by hand, and which doors hackers look for.</p></div>
      <div class="grid g2">
        <a class="card reveal tilt" href="#/scan" style="min-height:260px">
          <div class="ico">${icon('bolt')}</div><h3>Automation Opportunity Scanner</h3>
          <p>Detects your industry, forms, booking, chat, store and tools, then lists the automations that remove manual work, with hours saved per week.</p>
          <span class="card-link">Find my automations ${arrow}</span>
        </a>
        <a class="card reveal tilt" href="#/scan/security" style="min-height:260px">
          <div class="ico" style="color:#ff8da0;border-color:rgba(255,77,106,.35);background:rgba(255,77,106,.1)">${icon('bug')}</div><h3>Hacker Risk Scanner</h3>
          <p>Checks SSL, security headers, exposed software versions, outdated libraries, insecure forms and cookies, then gives a risk score with step-by-step fixes.</p>
          <span class="card-link" style="color:#ff8da0">Check my risk ${arrow}</span>
        </a>
      </div>
    </div></section>

    <section><div class="wrap">
      <div class="head-block reveal"><span class="eyebrow">${esc(D.servicesIntro.sysEyebrow)}</span><h2 style="margin-top:18px">${esc(D.servicesIntro.sysTitle)}</h2><p class="lead">${esc(D.servicesIntro.sysText)}</p></div>
      <div class="bento">${D.services.map(serviceCard).join('')}</div>
    </div></section>

    <section><div class="wrap">
      <div class="head-block reveal"><span class="eyebrow">SaaS System Projects</span><h2 style="margin-top:18px">Ready-made AI systems for <span class="grad">11 industries</span></h2></div>
      <div class="grid g4">${D.saas.slice(0, 8).map(s => `<a class="card reveal tilt" href="#/saas/${s.slug}"><div class="ico">${icon(s.icon)}</div><h3 style="font-size:19px">${esc(s.name)}</h3><p style="font-size:14px">${esc(s.text)}</p></a>`).join('')}</div>
      <div class="row" style="margin-top:26px"><a class="btn btn-ghost" href="#/saas">See all SaaS systems ${arrow}</a></div>
    </div></section>

    <section><div class="wrap grid g2" style="align-items:center;gap:40px">
      <div class="reveal"><span class="eyebrow">Trusted by</span>
        <h2 style="margin-top:18px">Clients in the Philippines, Australia &amp; the US</h2>
        <div style="margin-top:18px">${[...D.clientsWeb.map(c => c.name), ...D.clientsIntl.map(c => c.name), 'PangPang Resto Bar'].map(n => `<span class="tag">${esc(n)}</span>`).join('')}</div>
        <a class="btn btn-ghost" style="margin-top:22px" href="#/clients">Meet our clients ${arrow}</a>
      </div>
      <div class="card reveal"><p class="quote">${esc(D.contact.quote)}</p><p class="muted" style="margin-top:14px">Evotrone client</p></div>
    </div></section>

    ${ctaBand(h.ctaEyebrow, h.ctaTitle, h.ctaText)}
    ${contactBlock()}`;
  };

  pages.services = () => {
    const s = D.servicesIntro;
    return `
    ${pageHero('Services', s.eyebrow, esc(s.title), s.text, `<div class="row" style="margin-top:28px"><a class="btn btn-primary magnetic" href="#/contact">Book Free Strategy Call ${arrow}</a><a class="btn btn-ghost" href="#services-list">View Our Services</a></div>`)}
    <section style="padding-top:20px"><div class="wrap grid g2">${s.stats.map(stat).join('')}</div></section>
    <section><div class="wrap">
      <div class="head-block reveal"><span class="eyebrow">${esc(s.archEyebrow)}</span><h2 style="margin-top:18px">${esc(s.archTitle)}</h2><p class="lead">${esc(s.archText)}</p></div>
      <div class="grid g2">${s.arch.map((a, i) => `<div class="card reveal tilt"><div class="ico">${icon(i ? 'agent' : 'flow')}</div><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div>`).join('')}</div>
    </div></section>
    <section id="services-list"><div class="wrap">
      <div class="head-block reveal"><span class="eyebrow">${esc(s.sysEyebrow)}</span><h2 style="margin-top:18px">${esc(s.sysTitle)}</h2><p class="lead">${esc(s.sysText)}</p></div>
      <div class="bento">${D.services.map(serviceCard).join('')}</div>
    </div></section>
    ${gallerySection('services/overview', 'Inside Evotrone', 'How our AI systems work', 'Evotrone AI automation services', true)}
    ${ctaBand(s.ctaEyebrow, s.ctaTitle, s.ctaText)}
    ${contactBlock()}`;
  };

  pages.service = slug => {
    const s = D.services.find(x => x.slug === slug);
    if (!s) return pages.notfound();
    const pk = D.pricing[s.pricing];
    return `
    ${pageHero(`<a href="#/services">Services</a> / ${esc(s.name)}`, s.name, esc(s.title), s.text, `<div class="row" style="margin-top:28px"><a class="btn btn-primary magnetic" href="#/contact">Get Started Now ${arrow}</a><a class="btn btn-ghost" href="#/scan">Scan My Website</a></div>`)}
    <section style="padding-top:20px"><div class="wrap grid g2" style="gap:30px;align-items:start">
      <div class="card reveal"><h3>What you get</h3><ul class="checks">${s.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>
      <div class="card reveal"><h3>How we deliver</h3>
        <div class="timeline" style="margin-top:18px">${D.clientsSaas.process.map(p => `<p><b>${esc(p.title)}:</b> <span class="muted">${esc(p.text)}</span></p>`).join('')}</div>
      </div>
    </div></section>
    ${gallerySection('services/' + s.slug, 'Step by step', `How we deliver ${esc(s.name)}`, s.name, true)}
    ${pk ? `<section><div class="wrap"><div class="head-block reveal"><span class="eyebrow">Packages</span><h2 style="margin-top:18px">${esc(pk.label)} pricing</h2></div>
      <div class="grid g3">${pk.packages.map(priceCard).join('')}</div></div></section>` : ''}
    <section><div class="wrap"><div class="head-block reveal"><span class="eyebrow">More services</span></div>
      <div class="grid g3">${D.services.filter(x => x.slug !== slug).slice(0, 3).map(serviceCard).join('')}</div></div></section>
    ${contactBlock()}`;
  };

  pages.solutions = () => `
    ${pageHero('Solutions', D.solutions.eyebrow, esc(D.solutions.title), D.solutions.text)}
    <section style="padding-top:20px"><div class="wrap">
      <div class="grid g3">
        ${[['bolt', 'Eliminate manual work', 'AI agents and n8n/Make/Zapier workflows take over data entry, follow-ups, reports and notifications.'],
          ['magnet', 'Generate qualified leads', 'Capture, qualify, nurture and book leads automatically across website, social, email and CRM.'],
          ['chat', 'Answer every customer', 'AI chatbots reply instantly 24/7 on your website, Messenger and WhatsApp.'],
          ['web', 'Launch smarter websites', 'AI-built websites and web apps in days, with booking, CRM and chat built in.'],
          ['search', 'Get found on Google & AI', 'SEO + GEO so ChatGPT, Gemini, Claude and Perplexity recommend your business.'],
          ['play', 'Scale content', 'Faceless YouTube production and AI auto-clipping for Reels, TikTok and Shorts.']]
        .map(([i, t, p]) => `<div class="card reveal tilt"><div class="ico">${icon(i)}</div><h3>${t}</h3><p>${p}</p></div>`).join('')}
      </div>
    </div></section>
    ${gallerySection('solutions', 'Our AI Solutions', 'Problems we solve, industries we serve &amp; results', 'Evotrone solutions', true)}
    <section><div class="wrap"><div class="head-block reveal"><span class="eyebrow">By industry</span><h2 style="margin-top:18px">Solutions built for your industry</h2></div>
      <div class="grid g4">${D.saas.map(s => `<a class="card reveal tilt" href="#/saas/${s.slug}"><div class="ico">${icon(s.icon)}</div><h3 style="font-size:18px">${esc(s.name)}</h3><p style="font-size:14px">${esc(s.text)}</p></a>`).join('')}</div>
    </div></section>
    ${ctaBand('Not sure where to start?', 'Let our scanner find your first automation.', 'Enter your website and get a personalised automation and security plan in seconds.', `<a class="btn btn-primary magnetic" href="#/scan">Scan My Website ${arrow}</a><a class="btn btn-ghost" href="#/contact">Talk to a Human</a>`)}
    ${contactBlock()}`;

  function priceCard(p) {
    return `<div class="card price-card reveal ${p.popular ? 'popular' : ''}">
      ${cardImg(imgByOrig('pricing', PKG_IMG[p.path]), p.name)}
      ${p.popular ? '<span class="badge">Most popular</span>' : ''}
      <h3 style="padding-right:90px">${esc(p.name)}</h3>
      <p style="font-size:14px">${esc(p.tag)}</p>
      <div class="price">${p.price ? peso(p.price) : esc(p.priceLabel || 'Custom')} ${p.price ? '<small>/ package</small>' : '<small>free 30-min call</small>'}</div>
      <ul class="checks">${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <a class="btn ${p.popular ? 'btn-primary' : 'btn-ghost'}" href="${D.brand.store}${p.path}" target="_blank" rel="noopener">${p.price ? 'Activate Now' : 'Book Now'} ${arrow}</a>
    </div>`;
  }

  pages.pricing = tab => {
    const keys = Object.keys(D.pricing);
    const active = keys.includes(tab) ? tab : keys[0];
    return `
    ${pageHero('Pricing', D.pricingIntro.eyebrow, `Fast, reliable <span class="grad">automation</span><br>production on-demand`, D.pricingIntro.text)}
    <section style="padding-top:10px"><div class="wrap">
      <div class="tabs" role="tablist">${keys.map(k => `<button role="tab" aria-selected="${k === active}" data-tab="${k}">${esc(D.pricing[k].label)}</button>`).join('')}</div>
      <div class="grid g3" id="priceGrid">${D.pricing[active].packages.map(priceCard).join('')}</div>
      <p class="muted center" style="margin-top:26px;font-size:14px">Prices in Philippine Peso. “Activate Now” opens secure checkout. Need something custom? <a href="#/contact" style="color:var(--lime)">Talk to us</a>.</p>
    </div></section>
    ${contactBlock()}`;
  };

  pages.contact = () => {
    const c = D.contact;
    return `
    ${pageHero('Contact', c.eyebrow, esc(c.title), c.text, `<p class="lead" style="margin-top:12px">${esc(c.text2)}</p>`)}
    <section style="padding-top:10px"><div class="wrap grid g3">${c.stats.map(stat).join('')}</div></section>
    <section style="padding-top:0"><div class="wrap"><div class="card reveal"><p class="quote">${esc(c.quote)}</p></div></div></section>
    ${contactBlock('Contact Us', 'Tell us what slows your team down, and we\'ll build the AI system to fix it.')}`;
  };

  pages.about = () => {
    const a = D.about;
    return `
    ${pageHero('About Us', 'About Evotrone', `Turn manual businesses into <span class="grad">AI-powered businesses.</span>`, a.intro)}
    <section style="padding-top:10px"><div class="wrap grid g2" style="gap:30px">
      <div class="prose reveal">${a.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="grid" style="gap:20px">
        <div class="card reveal"><div class="ico">${icon('rocket')}</div><h3>Our mission</h3><p>${esc(a.missionFull)}</p></div>
        <div class="card reveal"><div class="ico">${icon('globe')}</div><h3>Our vision</h3><p>${esc(a.vision)}</p></div>
      </div>
    </div></section>
    <section><div class="wrap" style="max-width:860px">
      <div class="reveal"><span class="eyebrow">Our Story</span><h2 style="margin-top:18px">${esc(a.storyTitle)}</h2></div>
      <div class="prose reveal">${a.story.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="timeline reveal" style="margin:26px 0">${a.problems.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="prose reveal">${a.story2.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="card reveal" style="margin-top:30px"><p class="muted">The name Evotrone reflects that journey.</p>${a.name.map(n => `<p style="font:600 24px var(--head);margin:8px 0 0;color:var(--text)">${esc(n)}</p>`).join('')}
      <p style="margin-top:18px">${esc(a.closing)}</p></div>
      <h2 class="grad reveal" style="margin-top:60px;text-align:center">${esc(D.brand.tagline)}</h2>
    </div></section>
    ${contactBlock()}`;
  };

  pages.clients = () => `
    ${pageHero('Our Clients', 'Our Clients', 'Businesses that run smarter with <span class="grad">Evotrone</span>', 'From local Philippine businesses to international agencies and construction companies, here is who we build for.')}
    <section style="padding-top:10px"><div class="wrap grid g3">
      ${[['agent', 'AI Systems / SaaS', '#/clients/saas', 'Custom AI tools, web apps and mobile apps for operations.'], ['web', 'AI Web Services', '#/clients/web', 'Websites for logistics, security, e-commerce and home brands.'], ['globe', 'International Clients', '#/clients/international', 'AI agents and automation for clients in Australia and the US.']]
      .map(([i, t, h, p]) => `<a class="card reveal tilt" href="${h}"><div class="ico">${icon(i)}</div><h3>${t}</h3><p>${p}</p><span class="card-link">View ${arrow}</span></a>`).join('')}
    </div></section>
    ${contactBlock()}`;

  pages.clientsSaas = () => {
    const c = D.clientsSaas;
    return `
    ${pageHero('<a href="#/clients">Our Clients</a> / AI Systems', 'Our Clients for AI Systems / SaaS', esc(c.title), c.text)}
    <section style="padding-top:10px"><div class="wrap">
      <div class="grid g2">${c.clients.map((x, i) => `<div class="card reveal tilt">${cardImg(imgs('clients/saas')[i], `${x.name} ${x.system}`)}<span class="tag">${esc(x.industry)}</span><h3 style="margin-top:10px">${esc(x.name)}</h3><p>${esc(x.system)}</p></div>`).join('')}</div>
    </div></section>
    <section><div class="wrap"><div class="head-block reveal"><span class="eyebrow">What We Build</span></div>
      <div class="grid g3">${c.build.map((b, i) => `<div class="card reveal tilt"><div class="ico">${icon(['doc', 'magnet', 'chart', 'users', 'bolt', 'web'][i])}</div><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join('')}</div>
    </div></section>
    <section><div class="wrap"><div class="head-block reveal"><span class="eyebrow">How We Work</span></div>
      <div class="grid g4 steps">${c.process.map(p => `<div class="card reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}</div>
    </div></section>
    <section><div class="wrap"><div class="head-block reveal"><span class="eyebrow">Why Businesses Choose Evotrone</span></div>
      <div class="grid g3">${c.why.map(([t, p]) => `<div class="card reveal"><h3 style="font-size:19px">${esc(t)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
    </div></section>
    ${ctaBand('Ready to Automate Your Business?', 'Tell us what slows your team down.', 'And we’ll build the AI system to fix it.', `<a class="btn btn-primary magnetic" href="#/contact">Get in Touch ${arrow}</a><a class="btn btn-ghost" href="#/projects">View Our Projects</a>`)}`;
  };

  pages.clientsWeb = () => `
    ${pageHero('<a href="#/clients">Our Clients</a> / Web Services', 'Our Clients for Website Services', 'Websites that <span class="grad">work for the business</span>', 'A selection of businesses whose websites we designed and built.')}
    <section style="padding-top:10px"><div class="wrap grid g2">
      ${D.clientsWeb.map((c, i) => `<div class="card reveal tilt">${cardImg(imgs('clients/web')[i], `${c.name} website`)}<span class="tag">${esc(c.industry)}</span><h3 style="margin-top:10px">${esc(c.name)}</h3><p>${esc(c.text)}</p></div>`).join('')}
    </div></section>
    ${contactBlock()}`;

  pages.clientsIntl = () => `
    ${pageHero('<a href="#/clients">Our Clients</a> / International', 'International Clients', 'Featured <span class="grad">international</span> projects', 'Clients that we serve across Australia and the United States.')}
    <section style="padding-top:10px"><div class="wrap grid g2">
      ${D.clientsIntl.map((c, i) => `<div class="card reveal tilt"><div class="row"><span class="tag">${esc(c.country)}</span><span class="tag">${esc(c.type)}</span></div><h3 style="margin-top:10px">${esc(c.name)}</h3><p class="muted" style="margin-bottom:10px">${esc(c.role)}</p><p>${esc(c.text)}</p>
        ${imgs('clients/international').slice(i * 2, i * 2 + 2).length ? `<div class="gallery" style="grid-template-columns:1fr 1fr;gap:10px;margin-top:20px">${imgs('clients/international').slice(i * 2, i * 2 + 2).map((im, n) => shot(im, `${c.name} project ${n + 1}`, 'crop')).join('')}</div>` : ''}</div>`).join('')}
    </div></section>
    ${contactBlock()}`;

  pages.projects = () => `
    ${pageHero('Projects', 'Automation Portfolio', 'Featured <span class="grad">projects</span>', 'Automation, AI systems and websites we have built and shipped.')}
    <section style="padding-top:10px"><div class="wrap grid g3">
      ${D.portfolio.map((p, k) => { const [g, n] = PORTFOLIO_IMG[k] || []; const im = g ? imgs(g)[n] : null; return `<div class="card reveal tilt">${im ? cardImg(im, p.title) : `<div class="mock" style="margin-bottom:18px"><div class="mock-bar"><i></i><i></i><i></i></div><div class="mock-body"><div class="mock-row" style="width:70%"></div><div class="mock-row" style="width:45%"></div><div class="bars" style="height:60px">${[40, 70, 55, 90, 65, 80].map(v => `<span style="height:${v}%"></span>`).join('')}</div></div></div>`}
        <h3 style="font-size:19px">${esc(p.title)}</h3><p class="muted" style="font-size:13px;margin-bottom:8px">${esc(p.client)}</p><p style="font-size:14px">${esc(p.text)}</p><div style="margin-top:14px">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>`; }).join('')}
    </div></section>
    ${imgs('projects').length ? `<section style="padding-top:0"><div class="wrap"><div class="head-block reveal"><span class="eyebrow">Automation platforms we build on</span></div>
      <div class="tool-logos reveal">${imgs('projects').map((i, n) => `<img src="${esc(i.file)}" alt="Automation platform logo ${n + 1}" loading="lazy" />`).join('')}</div></div></section>` : ''}
    ${ctaBand('SaaS System Projects', 'Need a system built for your industry?', 'Explore our ready-made SaaS systems for 11 industries.', `<a class="btn btn-primary magnetic" href="#/saas">SaaS System Projects ${arrow}</a>`)}`;

  pages.saas = () => `
    ${pageHero('SaaS System Projects', 'SaaS System Projects', 'AI-powered SaaS systems for <span class="grad">every industry</span>', 'From consulting and strategy development to implementation and support, our comprehensive services can help your business thrive. Pick your industry to see what the system does.')}
    <section style="padding-top:10px"><div class="wrap grid g3">
      ${D.saas.map(s => `<a class="card saas-card reveal tilt" href="#/saas/${s.slug}">${cardImg(imgs('saas/' + s.slug)[0], `${s.name} SaaS system screenshot`, false)}<div class="ico">${icon(s.icon)}</div><h3>${esc(s.name)} SaaS System</h3><p>${esc(s.text)}</p><span class="card-link">View system ${arrow}</span></a>`).join('')}
    </div></section>
    ${contactBlock()}`;

  pages.saasOne = slug => {
    const s = D.saas.find(x => x.slug === slug);
    if (!s) return pages.notfound();
    const kpis = [['AI', 'built in'], ['24/7', 'online'], ['Mobile', 'first']];
    const shots = imgs('saas/' + slug);
    return `
    ${pageHero(`<a href="#/saas">SaaS System Projects</a> / ${esc(s.name)}`, `${s.name} SaaS System`, `${esc(s.name)} <span class="grad">SaaS System</span>`, s.text)}
    <section style="padding-top:10px"><div class="wrap saas-detail">
      <div class="card reveal"><h3>Core features</h3><ul class="checks">${s.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <div class="row" style="margin-top:26px"><a class="btn btn-primary magnetic" href="#/contact">Request a demo ${arrow}</a><a class="btn btn-ghost" href="#/scan">Scan my website</a></div></div>
      ${shots.length ? `<div class="mock reveal"><div class="mock-bar"><i></i><i></i><i></i></div>${shot(shots[0], `${s.name} SaaS system screenshot`)}</div>` : `<div class="mock reveal"><div class="mock-bar"><i></i><i></i><i></i></div><div class="mock-body">
        <div class="mock-kpis">${kpis.map(([v, l]) => `<div>${v}<small>${l}</small></div>`).join('')}</div>
        <div class="bars">${[30, 55, 45, 70, 60, 85, 75, 95].map(v => `<span style="height:${v}%"></span>`).join('')}</div>
        <div class="mock-row" style="width:80%"></div><div class="mock-row" style="width:60%"></div><div class="mock-row" style="width:40%"></div>
      </div></div>`}
    </div></section>
    ${shots.length > 1 ? `<section style="padding-top:0"><div class="wrap"><div class="head-block reveal"><span class="eyebrow">Screens</span><h2 style="margin-top:18px">Inside the ${esc(s.name)} system</h2></div>
      <div class="gallery wide">${shots.slice(1).map((im, n) => shot(im, `${s.name} SaaS system screen ${n + 2}`)).join('')}</div></div></section>` : ''}
    <section><div class="wrap"><div class="head-block reveal"><span class="eyebrow">Other industries</span></div>
      <div class="grid g4">${D.saas.filter(x => x.slug !== slug).slice(0, 4).map(o => `<a class="card reveal tilt" href="#/saas/${o.slug}"><div class="ico">${icon(o.icon)}</div><h3 style="font-size:18px">${esc(o.name)}</h3></a>`).join('')}</div></div></section>
    ${contactBlock()}`;
  };

  pages.scan = mode => `
    ${pageHero('Website Scanner', mode === 'security' ? 'Hacker Risk Scanner' : 'Automation Scanner',
      mode === 'security' ? 'Is your website at risk <span style="color:#ff8da0">from hackers?</span>' : 'Find the manual work <span class="grad">AI can take over.</span>',
      mode === 'security' ? 'A passive check of what attackers can see from outside: SSL, security headers, exposed software versions, outdated libraries, insecure forms and cookies. No attacks, no login attempts.' : 'Enter your website. We read it like an AI consultant would, detect your industry and tools, and recommend the automations that remove the most manual work.')}
    <section style="padding-top:0"><div class="wrap"><div id="scannerMount"></div></div></section>
    ${ctaBand('Want this done for you?', 'We build, audit & deploy everything in your report.', 'Book a free strategy call and we will turn your scan results into a working automation and security plan.', `<a class="btn btn-primary magnetic" href="#/contact">Book Free Strategy Call ${arrow}</a><a class="btn btn-ghost" href="#/pricing">See Pricing</a>`)}`;

  pages.terms = () => `
    ${pageHero('Terms & Conditions', 'Legal', 'Terms and Conditions', '')}
    <section style="padding-top:0"><div class="wrap prose" style="max-width:860px">
      ${D.terms.map(([t, p]) => `<div class="reveal" style="margin-bottom:26px"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('')}
    </div></section>`;

  pages.notfound = () => `${pageHero('404', 'Lost?', 'This page wandered off.', 'Even our wolf could not sniff it out.', `<a class="btn btn-primary" style="margin-top:24px" href="#/">Back home ${arrow}</a>`)}`;

  /* ---------------- router ---------------- */
  const titles = { '': 'AI Automation Services & Solutions', services: 'AI Automation Services', solutions: 'Solutions', pricing: 'Pricing', contact: 'Contact', about: 'About Us', clients: 'Our Clients', projects: 'Projects', saas: 'SaaS System Projects', scan: 'Free Website Scanner', terms: 'Terms & Conditions' };

  function route() {
    const hash = location.hash.replace(/^#\/?/, '');
    if (hash && !hash.startsWith('/') && document.getElementById(hash)) return; // in-page anchor
    const [a = '', b] = hash.split('/');
    let html;
    switch (a) {
      case '': html = pages.home(); break;
      case 'services': html = b ? pages.service(b) : pages.services(); break;
      case 'solutions': html = pages.solutions(); break;
      case 'pricing': html = pages.pricing(b); break;
      case 'contact': html = pages.contact(); break;
      case 'about': html = pages.about(); break;
      case 'clients': html = b === 'saas' ? pages.clientsSaas() : b === 'web' ? pages.clientsWeb() : b === 'international' ? pages.clientsIntl() : pages.clients(); break;
      case 'projects': html = pages.projects(); break;
      case 'saas': html = b ? pages.saasOne(b) : pages.saas(); break;
      case 'scan': html = pages.scan(b === 'security' ? 'security' : 'automation'); break;
      case 'terms': html = pages.terms(); break;
      default: html = pages.notfound();
    }
    app.innerHTML = `<div class="page-enter">${html}</div>`;
    document.title = `${titles[a] || 'Evotrone'} | Evotrone`;
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    document.querySelectorAll('.nav a').forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#/' + a || (a === '' && l.getAttribute('href') === '#/')));
    closeMenu();
    enhance(app);
    if (window.EvoWorld) { const w = document.getElementById('world'); if (w) window.EvoWorld.mount(w); else window.EvoWorld.destroy(); }
    if (a === 'scan') window.Scanner.mount(document.getElementById('scannerMount'), b === 'security' ? 'security' : 'automation');
    setTimeout(() => window.dispatchEvent(new CustomEvent('evo:route', { detail: { page: a || 'home', sub: b } })), 0);
  }

  /* ---------------- interactions ---------------- */
  function enhance(root) {
    // reveal
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    root.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

    // counters
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      co.unobserve(e.target);
      const end = +e.target.dataset.count, suf = e.target.dataset.suffix || '';
      const t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1600); e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .5 });
    root.querySelectorAll('[data-count]').forEach(el => co.observe(el));

    // spotlight + tilt
    root.querySelectorAll('.card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty('--mx', x + 'px'); card.style.setProperty('--my', y + 'px');
        if (card.classList.contains('tilt') && matchMedia('(hover:hover)').matches) {
          card.style.transform = `perspective(900px) rotateX(${((y / r.height) - .5) * -6}deg) rotateY(${((x / r.width) - .5) * 6}deg) translateY(-4px)`;
        }
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    // magnetic buttons
    root.querySelectorAll('.magnetic').forEach(magnet);

    // hero scan
    const hs = root.querySelector('#heroScan');
    if (hs) hs.addEventListener('submit', e => {
      e.preventDefault();
      const v = hs.url.value.trim();
      if (v) sessionStorage.setItem('evo-scan-url', v);
      location.hash = '#/scan';
    });

    // pricing tabs
    root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
      history.replaceState(null, '', '#/pricing/' + b.dataset.tab);
      route();
    }));

    // contact forms
    root.querySelectorAll('form[data-contact]').forEach(f => {
      const pre = sessionStorage.getItem('evo-prefill');
      if (pre) { f.message.value = pre; sessionStorage.removeItem('evo-prefill'); }
      f.addEventListener('submit', e => {
        e.preventDefault();
        if (!f.reportValidity()) return;
        const name = `${f.name.value} ${f.last.value}`.trim();
        const body = `${f.message.value}\n\n— ${name}\n${f.email.value}`;
        location.href = `mailto:${D.brand.email}?subject=${encodeURIComponent('Website inquiry from ' + name)}&body=${encodeURIComponent(body)}`;
        toast('Opening your email app… thank you!');
        window.dispatchEvent(new CustomEvent('evo:contact'));
      });
    });
  }

  function magnet(el) {
    if (!matchMedia('(hover:hover)').matches) return;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }
  window.EVOUtil.toast = toast;

  /* mobile menu */
  const burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });

  /* cursor glow + progress */
  const glow = document.querySelector('.cursor-glow'), prog = document.querySelector('.progress');
  addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive: true });
  addEventListener('scroll', () => { const h = document.documentElement; prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100 || 0) + '%'; }, { passive: true });

  /* particle network background */
  (function particles() {
    const c = document.getElementById('bg'), x = c.getContext('2d');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let W, H, pts = [], mouse = { x: -999, y: -999 };
    const resize = () => {
      W = c.width = innerWidth * devicePixelRatio; H = c.height = innerHeight * devicePixelRatio;
      const n = Math.min(90, Math.floor(innerWidth * innerHeight / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }));
    };
    resize(); addEventListener('resize', resize);
    addEventListener('pointermove', e => { mouse.x = e.clientX * devicePixelRatio; mouse.y = e.clientY * devicePixelRatio; }, { passive: true });
    const link = 130 * devicePixelRatio;
    (function frame() {
      x.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 160 * devicePixelRatio) { p.x += (p.x - mouse.x) * .01; p.y += (p.y - mouse.y) * .01; }
        x.fillStyle = 'rgba(124,190,34,.55)'; x.beginPath(); x.arc(p.x, p.y, 1.4 * devicePixelRatio, 0, 7); x.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < link) { x.strokeStyle = `rgba(124,190,34,${.13 * (1 - d / link)})`; x.lineWidth = devicePixelRatio; x.beginPath(); x.moveTo(pts[i].x, pts[i].y); x.lineTo(pts[j].x, pts[j].y); x.stroke(); }
      }
      requestAnimationFrame(frame);
    })();
  })();

  /* command palette */
  const cmd = document.getElementById('cmd'), cin = document.getElementById('cmdInput'), clist = document.getElementById('cmdList');
  const entries = [
    ['Home', '#/'], ['Scan my website (automation)', '#/scan'], ['Hacker risk scan', '#/scan/security'], ['Services', '#/services'], ['Solutions', '#/solutions'], ['Pricing', '#/pricing'], ['Contact / Book a call', '#/contact'], ['About us', '#/about'],
    ['Our clients', '#/clients'], ['Clients: AI Systems / SaaS', '#/clients/saas'], ['Clients: Web Services', '#/clients/web'], ['Clients: International', '#/clients/international'], ['Projects / Automation portfolio', '#/projects'], ['SaaS System Projects', '#/saas'], ['Terms & Conditions', '#/terms'],
    ...D.services.map(s => [s.name, '#/services/' + s.slug]), ...D.saas.map(s => [s.name + ' SaaS System', '#/saas/' + s.slug]),
    ...Object.entries(D.pricing).map(([k, v]) => ['Pricing: ' + v.label, '#/pricing/' + k])
  ];
  let sel = 0;
  function renderCmd() {
    const q = cin.value.toLowerCase().trim();
    const list = entries.filter(([t]) => !q || t.toLowerCase().includes(q)).slice(0, 12);
    sel = Math.min(sel, Math.max(0, list.length - 1));
    clist.innerHTML = list.map(([t, h], i) => `<a href="${h}" class="${i === sel ? 'sel' : ''}" role="option">${esc(t)}<small>↵</small></a>`).join('') || '<p class="muted" style="padding:12px">No match. Try “pricing” or “scan”.</p>';
  }
  function openCmd() { cmd.hidden = false; cin.value = ''; sel = 0; renderCmd(); setTimeout(() => cin.focus(), 10); }
  function closeCmd() { cmd.hidden = true; }
  document.getElementById('cmdOpen').addEventListener('click', openCmd);
  cmd.addEventListener('click', e => { if (e.target === cmd || e.target.closest('a')) closeCmd(); });
  cin.addEventListener('input', () => { sel = 0; renderCmd(); });
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmd.hidden ? openCmd() : closeCmd(); }
    if (cmd.hidden) return;
    const items = clist.querySelectorAll('a');
    if (e.key === 'Escape') closeCmd();
    if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, items.length - 1); renderCmd(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); renderCmd(); e.preventDefault(); }
    if (e.key === 'Enter' && items[sel]) { location.hash = items[sel].getAttribute('href'); closeCmd(); }
  });

  /* footer + header data */
  const logo = document.querySelector('.logo-img');
  logo.onload = () => logo.classList.add('ok');
  logo.src = D.brand.logo; logo.alt = 'Evotrone';
  document.getElementById('footTag').textContent = D.brand.tagline + ' We build, audit & deploy AI automation for businesses worldwide.';
  document.getElementById('socials').innerHTML = D.brand.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.icon)}</a>`).join('');
  document.getElementById('footServices').innerHTML = D.services.map(s => `<a href="#/services/${s.slug}">${esc(s.name)}</a>`).join('');
  document.getElementById('footContact').innerHTML = `<a href="mailto:${D.brand.email}">${D.brand.email}</a><span>${esc(D.brand.address)}</span><span>${esc(D.brand.hours)}</span><a href="#/scan">Free Website Scan</a>`;
  document.querySelector('[data-menu="services"]').innerHTML = D.services.map(s => `<a href="#/services/${s.slug}">${esc(s.name)}</a>`).join('');
  document.getElementById('year').textContent = new Date().getFullYear();
  document.querySelectorAll('.top .magnetic').forEach(magnet);

  addEventListener('hashchange', route);
  route();
})();
