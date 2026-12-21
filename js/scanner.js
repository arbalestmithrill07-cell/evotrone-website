/* Website scanners: Automation Opportunities + Hacker Risk. */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const emit = (n, d) => window.dispatchEvent(new CustomEvent(n, { detail: d }));
  const HOURLY = 250; // PHP per staff hour, used for the savings estimate

  const INDUSTRIES = {
    auto: 'Auto-detect from my website', restaurant: 'Restaurant / Food', healthcare: 'Healthcare / Clinic', 'real-estate': 'Real Estate', ecommerce: 'E-commerce / Retail',
    'law-firms': 'Law Firm / Legal', construction: 'Construction', manufacturing: 'Manufacturing', education: 'Education / Training', agencies: 'Agency / Marketing',
    logistics: 'Logistics / Freight', startups: 'Startup / SaaS', 'local-businesses': 'Local Business / Services'
  };

  const INDUSTRY_PACK = {
    restaurant: { t: 'Online orders straight to the kitchen', w: 'Orders from your site, Messenger and delivery apps are re-typed by staff.', how: 'Order form → kitchen display + inventory deduction + daily sales report', h: 7, s: 'restaurant' },
    healthcare: { t: 'Patient intake & appointment reminders', w: 'Front desk staff call patients, chase forms and re-type details.', how: 'AI intake form → patient record → SMS/email reminders → no-show follow-up', h: 8, s: 'healthcare' },
    'real-estate': { t: 'Instant lead qualification for listings', w: 'Agents spend hours replying to “is this still available?” messages.', how: 'AI agent qualifies budget/location → books viewings → syncs CRM', h: 8, s: 'real-estate' },
    ecommerce: { t: 'Order, inventory & abandoned-cart automation', w: 'Stock updates, order emails and cart follow-ups are done by hand.', how: 'Store → inventory sync, low-stock alerts, abandoned-cart email/SMS sequence', h: 9, s: 'ecommerce' },
    'law-firms': { t: 'AI client intake & contract drafting', w: 'Lawyers re-type intake details and draft standard documents from scratch.', how: 'Intake form → case file → AI first-draft contract → deadline reminders', h: 9, s: 'law-firms' },
    construction: { t: 'AI daily site reports & material requests', w: 'Site updates come by chat and photos and are compiled manually.', how: 'Crew submits photos/notes → AI daily report → client portal + PO requests', h: 7, s: 'construction' },
    manufacturing: { t: 'Production tracking & stock alerts', w: 'Production counts and supplier orders live in spreadsheets.', how: 'Production log → dashboards, low-stock alerts, auto purchase orders', h: 8, s: 'manufacturing' },
    education: { t: 'Enrollment, payment & attendance automation', w: 'Staff chase enrollment forms, payments and attendance manually.', how: 'Online enrollment → payment reminders → class lists → parent updates', h: 7, s: 'education' },
    agencies: { t: 'Automated client reporting', w: 'Account managers build monthly reports by copy-pasting from platforms.', how: 'Ads/GA/social data → AI-written report → auto-sent to each client', h: 10, s: 'agencies' },
    logistics: { t: 'Shipment status updates for clients', w: 'Clients call and email asking where their cargo is.', how: 'Status change → automatic email/SMS/WhatsApp update + client tracking portal', h: 10, s: 'construction' },
    startups: { t: 'User onboarding & churn alerts', w: 'Founders send onboarding emails and spot churn by hand.', how: 'Signup → onboarding sequence → usage tracking → churn-risk alerts to Slack', h: 6, s: 'startups' },
    'local-businesses': { t: 'Missed-call text-back & quote requests', w: 'Missed calls and quote requests go unanswered after hours.', how: 'Missed call/form → instant SMS reply → AI quote questions → booking link', h: 5, s: 'local-businesses' }
  };

  function recommend(sig, ind) {
    const r = [];
    const add = (pri, icon, title, why, how, hours, service) => r.push({ pri, icon, title, why, how, hours, service });
    const s = sig || {};
    const known = !!sig;
    const appt = ['healthcare', 'real-estate', 'law-firms', 'restaurant', 'local-businesses', 'education'].includes(ind);

    const pack = INDUSTRY_PACK[ind];
    if (pack) add('high', 'bolt', pack.t, pack.w, pack.how, pack.h, '#/saas/' + pack.s);

    if (!known || !s.chatWidget) add('high', 'chat', '24/7 AI chatbot that answers and qualifies visitors', known ? 'No live chat or chatbot was found, so after-hours visitors leave without answers.' : 'Most visitors leave without asking. An AI agent answers instantly, day and night.', 'AI chatbot trained on your services, prices and FAQs → captures name/email → sends hot leads to you', 10, '#/services/ai-chatbot-development');
    else add('med', 'agent', 'Upgrade your chat widget to an AI agent', 'You already have chat, but it likely needs a human to answer.', 'Connect an AI agent that answers FAQs and hands over only complex chats', 4, '#/services/ai-chatbot-development');

    if (known && s.forms > 0 && !s.crm) add('high', 'magnet', 'Send every form lead to a CRM with an instant reply', `We found ${s.forms} form(s) but no CRM, so leads likely sit in an inbox.`, 'Form → CRM record → AI-written instant reply → follow-up reminders → Slack/Email alert', 6, '#/services/ai-lead-generation');
    else if (known && s.forms === 0) add('high', 'magnet', 'Add a smart lead-capture form', 'No form was found. Visitors who are ready to buy have no fast way to reach you.', 'Lead form + AI qualification → CRM → automatic booking link', 5, '#/services/ai-lead-generation');
    else add('high', 'magnet', 'Automated lead capture & follow-up', 'Leads that are not followed up within 5 minutes are far less likely to convert.', 'All lead sources → CRM → instant reply → 7-day nurture sequence', 6, '#/services/ai-lead-generation');

    if (appt || (known && s.booking)) {
      if (known && s.booking) add('med', 'calendar', 'Booking reminders & no-show follow-ups', 'You take bookings; reminders and rebooking are often still manual.', 'Booking → SMS/email reminders → no-show rebooking → review request', 4, '#/services/ai-automation');
      else add('high', 'calendar', 'Online booking with automatic reminders', 'Appointments are likely booked by phone or chat and confirmed by hand.', 'Booking calendar on your site → confirmations → reminders → calendar sync', 8, '#/services/ai-automation');
    }

    if ((known && (s.ecommerce)) && ind !== 'ecommerce') add('high', 'cart', 'Order & abandoned-cart automation', 'Your site sells online; order follow-ups and cart recovery can run themselves.', 'Abandoned cart emails/SMS + order status updates + low-stock alerts', 7, '#/saas/ecommerce');

    if (known && (s.whatsapp || s.messenger)) add('med', 'chat', 'AI auto-replies on WhatsApp / Messenger', 'You use messaging apps, which usually means someone answers the same questions all day.', 'AI agent on WhatsApp/Messenger → answers FAQs → books → hands over to staff', 6, '#/services/ai-chatbot-development');

    if (['restaurant', 'healthcare', 'real-estate', 'local-businesses', 'construction', 'law-firms'].includes(ind) || (known && s.reviews)) add('med', 'star', 'Automatic Google review requests', 'Asking happy customers for reviews is easy to forget, and reviews drive local search.', 'Job done / visit finished → review request by SMS/email → alert on bad reviews', 2, '#/services/ai-automation');

    if (!known || s.newsletter) add('med', 'mail', known ? 'Automated email nurture sequences' : 'Email nurture & newsletter automation', 'Subscribers and past customers rarely get consistent follow-up.', 'Segmented AI-written sequences → re-engagement → offers based on behavior', 3, '#/services/ai-lead-generation');

    if (!known || (s.socials && s.socials.length >= 2) || s.video) add('med', 'clip', 'Turn long videos into daily short clips', known ? `You are active on ${(s.socials || []).length} social platform(s); content creation is likely manual.` : 'Posting short videos daily is the fastest way to grow reach, but it takes hours.', 'Long video → AI clips with captions → auto-posted to Reels, TikTok, Shorts', 6, '#/services/ai-auto-clip-video');

    if (!known || !s.description || s.words < 350 || !s.blog) add('med', 'search', 'AI SEO & GEO content engine', known ? `${!s.description ? 'Missing meta description. ' : ''}${!s.blog ? 'No blog found. ' : ''}${s.words < 350 ? 'Thin homepage content. ' : ''}You may be invisible to Google and AI assistants.` : 'AI assistants like ChatGPT and Gemini now recommend businesses. Most sites are not optimised for them.', 'Keyword + GEO research → AI-drafted, human-edited articles → auto-publish → rank tracking', 4, '#/services/ai-seo-geo-optimization');

    if (known && s.careers) add('med', 'users', 'AI candidate screening', 'You are hiring; screening CVs is slow and repetitive.', 'Application form → AI scoring → interview booking for top candidates', 4, '#/clients/saas');

    add('med', 'doc', 'Invoices, quotes & documents on autopilot', 'Quotes, invoices and contracts are usually typed and sent by hand.', 'CRM deal → AI-generated quote/invoice → e-sign → payment reminders', 3, '#/clients/saas');
    add(known && !s.analytics ? 'med' : 'low', 'chart', known && !s.analytics ? 'Install analytics + automatic weekly KPI report' : 'Automatic weekly KPI report', known && !s.analytics ? 'No analytics found, so decisions are based on guesses.' : 'Someone likely builds reports by copying numbers from several tools.', 'Website, sales and ads data → AI summary → sent every Monday', 2, '#/services/ai-automation');

    const order = { high: 0, med: 1, low: 2 };
    return r.sort((a, b) => order[a.pri] - order[b.pri] || b.hours - a.hours);
  }

  /* -------- UI -------- */
  let state = { mode: 'automation', last: null };

  function mount(el, mode) {
    state.mode = mode;
    const sec = mode === 'security';
    el.innerHTML = `
      <div class="scan-shell ${sec ? 'sec-mode' : ''}">
        <div class="mode-switch" role="tablist">
          <button role="tab" aria-selected="${!sec}" data-mode="automation">${icon('bolt', 'width="16" height="16"')} Automation Scan</button>
          <button role="tab" class="sec" aria-selected="${sec}" data-mode="security">${icon('bug', 'width="16" height="16"')} Hacker Risk Scan</button>
        </div>
        <form class="scan-form" id="scanForm" novalidate>
          <div class="field"><label for="scanUrl">Your website</label><input id="scanUrl" name="url" placeholder="yourcompany.com" inputmode="url" autocomplete="url" required /></div>
          ${sec ? `<div class="field"><label>&nbsp;</label><div class="muted" style="font-size:13px;line-height:1.5;padding-top:6px">Passive check only: we read one public page and its headers, like a normal visitor.</div></div>`
               : `<div class="field"><label for="scanInd">Industry</label><select id="scanInd" name="industry">${Object.entries(INDUSTRIES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>`}
          <button class="btn ${sec ? 'btn-danger' : 'btn-primary'}" type="submit">${sec ? 'Check Risk' : 'Scan Website'} <span class="arrow">→</span></button>
        </form>
        ${sec ? `<label class="consent"><input type="checkbox" id="scanConsent" checked /> I own or manage this website, or I have permission to check it. The scan is passive: no attacks, no login attempts, no hidden-path probing.</label>` : ''}
        <div class="scan-live" id="scanLive"><div class="radar"></div><div class="log" id="scanLog" aria-live="polite"></div></div>
        <div id="scanOut"></div>
      </div>`;
    el.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { location.hash = b.dataset.mode === 'security' ? '#/scan/security' : '#/scan'; }));
    const form = el.querySelector('#scanForm');
    const pre = sessionStorage.getItem('evo-scan-url') || (state.last && state.last.url) || '';
    form.url.value = pre;
    form.addEventListener('submit', e => { e.preventDefault(); run(el, form); });
    if (sessionStorage.getItem('evo-scan-url')) { sessionStorage.removeItem('evo-scan-url'); run(el, form); }
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  async function run(el, form) {
    const url = form.url.value.trim();
    const out = el.querySelector('#scanOut'), live = el.querySelector('#scanLive'), log = el.querySelector('#scanLog');
    if (!url || !/\.[a-z]{2,}/i.test(url)) { out.innerHTML = `<div class="notice err" style="margin-top:20px">Please enter a website address like <b>yourcompany.com</b>.</div>`; form.url.focus(); return; }
    const sec = state.mode === 'security';
    if (sec && !el.querySelector('#scanConsent').checked) { out.innerHTML = `<div class="notice err" style="margin-top:20px">Please confirm you own or may check this website.</div>`; return; }
    state.last = { url };
    out.innerHTML = ''; live.classList.add('on'); log.innerHTML = '';
    const btn = form.querySelector('button'); btn.disabled = true;
    emit('evo:scan-start', { mode: state.mode, url });

    const steps = sec
      ? ['Resolving domain…', 'Opening secure connection (TLS)…', 'Reading SSL certificate…', 'Checking security headers…', 'Looking for exposed software versions…', 'Checking forms, cookies & mixed content…', 'Calculating hacker risk score…']
      : ['Resolving domain…', 'Fetching your homepage…', 'Reading content & meta tags…', 'Detecting your industry…', 'Finding forms, booking, chat & store tools…', 'Mapping manual workflows…', 'Building your automation plan…'];
    let i = 0;
    const tick = setInterval(() => { if (i < steps.length) log.insertAdjacentHTML('beforeend', `<div>› ${steps[i++]}</div>`); }, 520);

    let data = null, err = null, offline = false;
    try {
      const r = await fetch(`/api/scan?mode=${sec ? 'security' : 'automation'}&url=${encodeURIComponent(url)}`, { headers: { accept: 'application/json' } });
      const ct = r.headers.get('content-type') || '';
      if (!ct.includes('json')) offline = true;
      else { data = await r.json(); if (!r.ok) err = data.error || 'Scan failed.'; }
    } catch (_) { offline = true; }
    while (i < steps.length) await sleep(160);
    await sleep(350);
    clearInterval(tick);
    log.insertAdjacentHTML('beforeend', `<div>✓ Done.</div>`);
    await sleep(300);
    live.classList.remove('on'); btn.disabled = false;

    if (err) { out.innerHTML = `<div class="notice err" style="margin-top:20px">${esc(err)}</div>`; emit('evo:scan-error', { msg: err }); return; }
    if (sec) {
      if (offline) { out.innerHTML = `<div class="notice" style="margin-top:20px">The live security engine is not connected on this server yet, so we can't check <b>${esc(url)}</b> right now. <a href="#/contact" style="color:var(--lime)">Request a manual security audit</a> and we'll send your report within 24 hours.</div>`; emit('evo:scan-error', { msg: 'offline' }); return; }
      renderSecurity(out, data.security);
    } else {
      const chosen = form.industry.value;
      const sig = offline ? null : data.signals;
      const ind = chosen !== 'auto' ? chosen : (sig ? sig.industry.best : guessFromDomain(url));
      renderAutomation(out, url, sig, ind, offline);
    }
  }

  function guessFromDomain(u) {
    const d = u.toLowerCase();
    const map = [['restaurant', /resto|food|cafe|grill|kitchen|bar\b|pizza/], ['healthcare', /clinic|dental|med|health|care|derma/], ['real-estate', /realty|estate|homes|property|condo/], ['ecommerce', /shop|store|mart|buy/], ['law-firms', /law|legal|attorney/], ['construction', /build|construct|roof/], ['logistics', /logistic|freight|cargo|express|shipping/], ['education', /school|academy|learn|edu|tutor/], ['agencies', /agency|media|marketing|digital|creative/]];
    for (const [k, re] of map) if (re.test(d)) return k;
    return 'local-businesses';
  }

  function gauge(score, color) {
    const c = 2 * Math.PI * 70;
    return `<div class="gauge"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,.08)" stroke-width="12" fill="none"/>
      <circle cx="80" cy="80" r="70" stroke="${color}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" style="transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)" data-off="${c * (1 - score / 100)}"/></svg>
      <div class="val"><div>${score}<small>/ 100</small></div></div></div>`;
  }
  function animateGauge(root) { requestAnimationFrame(() => setTimeout(() => root.querySelectorAll('[data-off]').forEach(c => c.style.strokeDashoffset = c.dataset.off), 60)); }

  function renderAutomation(out, url, sig, ind, offline) {
    const recs = recommend(sig, ind);
    const hours = recs.reduce((n, r) => n + r.hours, 0);
    const highs = recs.filter(r => r.pri === 'high').length;
    const potential = Math.min(96, 38 + highs * 9 + (recs.length - highs) * 3);
    const pkg = recs.length <= 4 ? 'Starter AI Automation Service' : highs <= 3 ? 'AI Automation Growth Membership' : 'Enterprise Automation Membership';
    const sigList = sig ? [
      ['Contact form', sig.forms > 0], ['CRM', sig.crm], ['Chatbot / live chat', sig.chatWidget], ['Online booking', sig.booking], ['Online store', sig.ecommerce], ['Analytics', sig.analytics],
      ['Newsletter', sig.newsletter], ['Blog', sig.blog], ['WhatsApp / Messenger', sig.whatsapp || sig.messenger], ['Meta description', !!sig.description], ['Video', sig.video], ['Reviews', sig.reviews]
    ] : [];
    const report = [`Automation scan for ${url}`, `Industry: ${INDUSTRIES[ind] || ind}`, `Estimated manual work that can be automated: ${hours} hours/week`, '', ...recs.map((r, i) => `${i + 1}. ${r.title} (~${r.hours} h/week)`)].join('\n');

    out.innerHTML = `<div class="results">
      ${offline ? `<div class="notice">Live website reading isn't connected on this server, so this plan is based on your industry and domain. Run it on the full Evotrone server for a site-specific scan.</div>` : ''}
      <div class="summary">
        ${gauge(potential, 'url(#g1)').replace('<svg viewBox="0 0 160 160">', '<svg viewBox="0 0 160 160"><defs><linearGradient id="g1"><stop offset="0" stop-color="#a6ff2e"/><stop offset="1" stop-color="#2ee6ff"/></linearGradient></defs>')}
        <div>
          <span class="eyebrow">Automation potential</span>
          <h2 style="font-size:clamp(26px,3vw,36px);margin:14px 0 6px">${sig && sig.title ? esc(sig.title) : esc(url)}</h2>
          <p class="muted" style="margin:0 0 18px">Industry: <b style="color:var(--text)">${esc(INDUSTRIES[ind] || ind)}</b>${sig && sig.cms ? ` · Built with <b style="color:var(--text)">${esc(sig.cms)}</b>` : ''}</p>
          <div class="kpis">
            <div class="kpi"><b class="grad">${hours}h</b><span>manual work / week you can automate</span></div>
            <div class="kpi"><b>₱${(hours * 4.3 * HOURLY).toLocaleString('en-PH', { maximumFractionDigits: 0 })}</b><span>saved / month (at ₱${HOURLY}/staff hour)</span></div>
            <div class="kpi"><b>${recs.length}</b><span>automations recommended (${highs} high-impact)</span></div>
          </div>
        </div>
      </div>
      ${sig ? `<div class="card"><h3 style="font-size:18px">What we found on your website</h3><div class="signals" style="margin-top:12px">${sigList.map(([n, y]) => `<span class="sig ${y ? 'yes' : 'no'}">${y ? '✓' : '✕'} ${esc(n)}</span>`).join('')}${(sig.socials || []).map(s => `<span class="sig yes">✓ ${esc(s)}</span>`).join('')}</div></div>` : ''}
      <h2 style="font-size:clamp(26px,3vw,36px);margin:20px 0 0">Your automation plan</h2>
      ${recs.map(r => `<div class="card rec reveal in"><div class="ico">${icon(r.icon)}</div>
        <div><h3>${esc(r.title)}<span class="prio ${r.pri}">${r.pri === 'med' ? 'medium' : r.pri}</span></h3><p>${esc(r.why)}</p><div class="how"><b style="color:var(--text)">How it works:</b> ${esc(r.how)}</div>
        <a class="card-link" href="${r.service}">Learn more →</a></div>
        <div class="save">~${r.hours}h<small>saved / week</small></div></div>`).join('')}
      <div class="cta-band">
        <span class="eyebrow">Recommended package</span>
        <h2 style="margin-top:16px;font-size:clamp(26px,3vw,40px)">${esc(pkg)}</h2>
        <p class="lead">We can build the top ${Math.min(recs.length, 5)} automations from this plan, audited and tested before they go live.</p>
        <div class="row" style="margin-top:22px">
          <button class="btn btn-primary" data-act="send">Send me this plan / book a call →</button>
          <a class="btn btn-ghost" href="#/pricing/automation">See pricing</a>
          <button class="btn btn-ghost" data-act="copy">Copy report</button>
          <a class="btn btn-ghost" href="#/scan/security" data-act="sec">Now check hacker risk</a>
        </div>
      </div>
    </div>`;
    animateGauge(out);
    wireActions(out, report, url);
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    emit('evo:scan-done', { mode: 'automation', hours, count: recs.length });
  }

  function renderSecurity(out, s) {
    const col = s.score >= 85 ? '#3ddc84' : s.score >= 65 ? '#ffb02e' : '#ff4d6a';
    const counts = ['critical', 'high', 'medium', 'low'].map(k => [k, s.findings.filter(f => f.sev === k).length]);
    const days = s.tls && s.tls.validTo ? Math.round((new Date(s.tls.validTo) - Date.now()) / 86400000) : null;
    const report = [`Hacker risk scan for ${s.host}`, `Score: ${s.score}/100 (Grade ${s.grade}, ${s.risk} risk)`, '', ...s.findings.map(f => `[${f.sev.toUpperCase()}] ${f.title}\n   Fix: ${f.fix}`)].join('\n');
    out.innerHTML = `<div class="results">
      <div class="summary">
        ${gauge(s.score, col)}
        <div>
          <span class="eyebrow" style="color:${col};border-color:${col}55;background:${col}12">${esc(s.risk)} risk · Grade ${esc(s.grade)}</span>
          <h2 style="font-size:clamp(26px,3vw,36px);margin:14px 0 6px">${esc(s.host)}</h2>
          <p class="muted" style="margin:0 0 18px">${s.https ? '🔒 HTTPS' : '⚠️ No HTTPS'}${s.tls && s.tls.issuer ? ` · Certificate by ${esc(s.tls.issuer)}` : ''}${days != null ? ` · expires in ${days} days` : ''}${s.tls && s.tls.protocol ? ` · ${esc(s.tls.protocol)}` : ''}${s.cms ? ` · ${esc(s.cms)}` : ''}</p>
          <div class="kpis" style="grid-template-columns:repeat(4,1fr)">${counts.map(([k, n]) => `<div class="kpi"><b style="color:${n ? (k === 'low' ? 'var(--cyan)' : k === 'medium' ? 'var(--warn)' : 'var(--danger)') : 'var(--ok)'}">${n}</b><span>${k}</span></div>`).join('')}</div>
        </div>
      </div>
      <div class="card"><h3 style="font-size:18px">Security headers</h3><div class="hdr-list" style="margin-top:12px">${s.headers.map(h => `<div class="${h.present ? 'ok' : 'bad'}">${h.present ? '✓' : '✕'} ${esc(h.name)}</div>`).join('')}</div></div>
      <h2 style="font-size:clamp(26px,3vw,36px);margin:20px 0 0">${s.findings.filter(f => f.sev !== 'info').length ? 'What hackers can see, and how to fix it' : 'No major issues found 🎉'}</h2>
      ${s.findings.map(f => `<div class="card finding ${f.sev}"><h3 style="font-size:18px"><span class="sev ${f.sev}">${f.sev}</span>${esc(f.title)}</h3><p>${esc(f.detail)}</p><div class="fix"><b>Fix:</b> ${esc(f.fix)}</div></div>`).join('')}
      <p class="muted" style="font-size:13px">This is a passive, outside-in check of one public page. It does not test passwords, admin panels or server software directly, so a good score is not a guarantee. For full protection, book a security audit.</p>
      <div class="cta-band">
        <span class="eyebrow">Protect your business</span>
        <h2 style="margin-top:16px;font-size:clamp(26px,3vw,40px)">Want us to fix ${s.findings.filter(f => f.sev !== 'info').length || 'these'} issue${s.findings.filter(f => f.sev !== 'info').length === 1 ? '' : 's'}?</h2>
        <p class="lead">Evotrone hardens websites: SSL, headers, firewall, updates and monitoring with alerts the moment something changes.</p>
        <div class="row" style="margin-top:22px">
          <button class="btn btn-danger" data-act="send">Fix this for me →</button>
          <button class="btn btn-ghost" data-act="copy">Copy report</button>
          <a class="btn btn-ghost" href="#/scan">Scan for automations</a>
        </div>
      </div>
    </div>`;
    animateGauge(out);
    wireActions(out, report, s.host);
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    emit('evo:scan-done', { mode: 'security', score: s.score, risk: s.risk, issues: s.findings.filter(f => f.sev !== 'info').length });
  }

  function wireActions(out, report, url) {
    out.querySelectorAll('[data-act="send"]').forEach(b => b.addEventListener('click', () => {
      sessionStorage.setItem('evo-prefill', `Hi Evotrone, I scanned my website (${url}) and would like help with this plan:\n\n${report}`);
      location.hash = '#/contact';
      setTimeout(() => { const f = document.getElementById('contact-form'); if (f) f.scrollIntoView({ behavior: 'smooth' }); }, 400);
    }));
    out.querySelectorAll('[data-act="copy"]').forEach(b => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(report); window.EVOUtil.toast('Report copied to clipboard'); } catch (_) { window.EVOUtil.toast('Could not copy. Please select the text manually.'); }
    }));
    out.querySelectorAll('[data-act="sec"]').forEach(a => a.addEventListener('click', () => sessionStorage.setItem('evo-scan-url', url)));
  }

  window.Scanner = { mount, recommend };
})();
