/* Evotrone Digital World: an interactive 3D tech planet (canvas 2D, no libraries).
   Panelled armour plates, glowing circuit traces and hub stations in brand black & green.
   AI agents orbit the planet, beam tasks down to client cities and log them in a live feed.
   Drag to spin · hover an agent or city · click an agent to pin it. */
(function () {
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
  }
  const GREEN = [124, 190, 34];      // #7CBE22 brand green (from the logo)
  const EMERALD = [60, 207, 142];
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const D2R = Math.PI / 180;
  const v3 = (lat, lon) => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const rnd = (a, b) => a + Math.random() * (b - a);
  // seeded random so the planet looks the same on every visit
  let seed = 7; const srand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const AGENTS = [
    { id: 'lead', name: 'Lead Agent', role: 'AI Lead Generation', link: '#/services/ai-lead-generation', inc: 28, node: 10, speed: .16, phase: 0, tasks: ['Qualified a new lead', 'Booked a sales call', 'Enriched a CRM contact', 'Sent a follow-up email'] },
    { id: 'support', name: 'Support Agent', role: 'AI Chatbot', link: '#/services/ai-chatbot-development', inc: -22, node: 70, speed: .2, phase: 2.1, tasks: ['Answered a customer in 2 seconds', 'Resolved a support ticket', 'Replied on WhatsApp', 'Handed a chat to a human'] },
    { id: 'flow', name: 'Workflow Agent', role: 'n8n / Make automation', link: '#/services/ai-automation', inc: 55, node: 140, speed: .13, phase: 4.2, tasks: ['Synced orders to the CRM', 'Generated an invoice', 'Updated inventory', 'Sent the daily report'] },
    { id: 'seo', name: 'SEO Agent', role: 'AI SEO / GEO', link: '#/services/ai-seo-geo-optimization', inc: -48, node: 200, speed: .11, phase: 1.1, tasks: ['Published an article', 'Fixed a meta description', 'Tracked keyword rankings', 'Optimised for AI search'] },
    { id: 'content', name: 'Content Agent', role: 'AI Video & Clips', link: '#/services/ai-auto-clip-video', inc: 8, node: 260, speed: .18, phase: 3.3, tasks: ['Cut 6 short clips', 'Added captions to a Reel', 'Scheduled a TikTok post', 'Rendered an AI voice-over'] },
    { id: 'guard', name: 'Guard Agent', role: 'Security audit', link: '#/scan/security', inc: 75, node: 310, speed: .09, phase: 5.4, tasks: ['Checked an SSL certificate', 'Blocked a bad bot', 'Scanned security headers', 'Audited a deploy'] }
  ];
  const CITIES = [
    ['Manila', 14.6, 121], ['Cebu', 10.3, 123.9], ['Legazpi', 13.1, 123.7], ['Sydney', -33.9, 151.2], ['Melbourne', -37.8, 145], ['Singapore', 1.35, 103.8],
    ['Tokyo', 35.7, 139.7], ['Dubai', 25.2, 55.3], ['London', 51.5, -0.1], ['Berlin', 52.5, 13.4], ['New York', 40.7, -74], ['Toronto', 43.7, -79.4],
    ['Los Angeles', 34, -118.2], ['São Paulo', -23.5, -46.6], ['Hong Kong', 22.3, 114.2], ['Davao', 7.1, 125.6]
  ].map(([n, la, lo]) => ({ name: n, v: v3(la * D2R, lo * D2R), pulse: 0, last: '' }));

  /* ---------- planet geometry (built once) ---------- */
  const panels = [];
  for (let la = -80; la < 80; la += 10) {
    const segs = Math.max(8, Math.round(36 * Math.cos((la + 5) * D2R)));
    const step = 360 / segs;
    for (let s = 0; s < segs; s++) {
      const lo = s * step, g = 0.9, gl = g / Math.max(.25, Math.cos((la + 5) * D2R));
      const a = (la + g) * D2R, b = (la + 10 - g) * D2R, c = (lo + gl) * D2R, d = (lo + step - gl) * D2R;
      const r = srand();
      panels.push({
        c: [v3(a, c), v3(a, d), v3(b, d), v3(b, c)],
        n: v3((la + 5) * D2R, (lo + step / 2) * D2R),
        shade: .78 + srand() * .3,
        type: r < .08 ? 'light' : r < .2 ? 'vent' : 'plain',
        ph: srand() * 6.28,
        inner: r < .2 ? [v3(a + 2.4 * D2R, c + 1.4 * D2R / Math.cos(a)), v3(a + 2.4 * D2R, d - 1.4 * D2R / Math.cos(a)), v3(b - 2.4 * D2R, d - 1.4 * D2R / Math.cos(b)), v3(b - 2.4 * D2R, c + 1.4 * D2R / Math.cos(b))] : null
      });
    }
  }
  // hub stations: concentric glowing rings on the surface
  const hubs = [];
  for (let i = 0; i < 15; i++) {
    const h = i < 4 ? CITIES[[0, 3, 10, 8][i]].v : i > 12 ? [0, i === 13 ? 1 : -1, 0] : v3((srand() * 120 - 60) * D2R, srand() * 360 * D2R);
    let u = cross(h, [0, 1, 0]); if (Math.hypot(...u) < .1) u = cross(h, [1, 0, 0]); u = norm(u);
    const w = cross(h, u);
    const size = (i > 12 ? 11 : i < 4 ? 7 : 4 + srand() * 5) * D2R;
    const rings = [1, .66, .33].map(f => {
      const a = size * f, pts = [];
      for (let t = 0; t < 28; t++) { const q = t / 28 * 6.283; pts.push(norm([h[0] * Math.cos(a) + (u[0] * Math.cos(q) + w[0] * Math.sin(q)) * Math.sin(a), h[1] * Math.cos(a) + (u[1] * Math.cos(q) + w[1] * Math.sin(q)) * Math.sin(a), h[2] * Math.cos(a) + (u[2] * Math.cos(q) + w[2] * Math.sin(q)) * Math.sin(a)])); }
      return pts;
    });
    // spokes
    const spokes = [0, 1, 2, 3, 4, 5].map(k => { const q = k / 6 * 6.283; const a = size; return [h, norm([h[0] * Math.cos(a) + (u[0] * Math.cos(q) + w[0] * Math.sin(q)) * Math.sin(a), h[1] * Math.cos(a) + (u[1] * Math.cos(q) + w[1] * Math.sin(q)) * Math.sin(a), h[2] * Math.cos(a) + (u[2] * Math.cos(q) + w[2] * Math.sin(q)) * Math.sin(a)])]; });
    hubs.push({ h, rings, spokes, spin: srand() * 6.28, big: i < 4 || i > 12 });
  }
  // circuit traces: right-angle paths along the panel grid
  const traces = [];
  for (let i = 0; i < 34; i++) {
    let la = Math.round((srand() * 130 - 65) / 5) * 5, lo = Math.round(srand() * 72) * 5;
    const pts = [v3(la * D2R, lo * D2R)];
    const steps = 5 + Math.floor(srand() * 9);
    let dir = srand() < .5;
    for (let s = 0; s < steps; s++) {
      if (srand() < .35) dir = !dir;
      const sign = srand() < .5 ? -1 : 1;
      for (let k = 0; k < 2; k++) {
        if (dir) lo += sign * 2.5; else la = Math.max(-75, Math.min(75, la + sign * 2.5));
        pts.push(v3(la * D2R, lo * D2R));
      }
    }
    traces.push({ pts, p: srand(), sp: .002 + srand() * .004 });
  }
  // network links between cities
  const links = [[0, 3], [0, 10], [0, 8], [0, 5], [1, 6], [2, 7], [3, 12], [10, 8], [8, 9], [5, 14], [0, 13], [11, 12], [4, 15], [14, 6], [7, 9]].map(([a, b]) => ({ a, b, p: Math.random(), sp: .004 + Math.random() * .004 }));
  function slerp(a, b, t, lift) {
    const o = Math.acos(Math.max(-1, Math.min(1, dot(a, b)))), s = Math.sin(o) || 1e-6;
    const k1 = Math.sin((1 - t) * o) / s, k2 = Math.sin(t * o) / s, h = 1 + lift * Math.sin(Math.PI * t);
    return [(a[0] * k1 + b[0] * k2) * h, (a[1] * k1 + b[1] * k2) * h, (a[2] * k1 + b[2] * k2) * h];
  }
  const stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + .2, t: Math.random() * 6 }));

  /* ---------- instance ---------- */
  let current = null;

  function mount(wrap) {
    if (current) current.destroy();
    const canvas = wrap.querySelector('canvas'), ctx = canvas.getContext('2d');
    const tip = wrap.querySelector('.world-tip'), feed = wrap.querySelector('.world-feed-list');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, R = 0, CX = 0, CY = 0, dpr = 1;
    let yaw = -121 * D2R, pitch = .28, vy = 0, vp = 0;
    let drag = null, hover = null, pinned = null, running = true, visible = true, raf = 0, last = performance.now(), time = 0, orbitT = 0;
    let mouse = { x: -1, y: -1, inside: false };
    const agents = AGENTS.map(a => ({ ...a, done: 0, beam: null, next: 1 + Math.random() * 3, sx: 0, sy: 0, z: 0, task: a.tasks[0] }));
    const proj = [];
    wrap.__agents = agents; // read-only handle for automated tests

    function resize() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = wrap.clientWidth; H = W; // the planet area is always square
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      R = Math.min(W, H) * .31; CX = W / 2; CY = H / 2;
    }
    resize();
    const ro = new ResizeObserver(resize); ro.observe(wrap);

    let cy_, sy_, cx_, sx_;
    function rot(p) {
      const x = p[0] * cy_ + p[2] * sy_, z = -p[0] * sy_ + p[2] * cy_, y = p[1];
      return [x, y * cx_ - z * sx_, y * sx_ + z * cx_];
    }
    function scr(q) { const k = 4 / (4 - q[2]); return [CX + q[0] * R * k, CY - q[1] * R * k, k]; }
    const visibleQ = q => q[2] > 0 || q[0] * q[0] + q[1] * q[1] > 1.02;
    const L = norm([-.55, .6, .7]);

    function log(agent, city) {
      const li = document.createElement('li');
      li.innerHTML = `<b></b><span></span><i></i>`;
      li.children[0].textContent = agent.name;
      li.children[1].textContent = `${agent.task} · ${city.name}`;
      li.children[2].textContent = 'just now';
      feed.prepend(li);
      while (feed.children.length > 4) feed.lastChild.remove();
      [...feed.children].forEach((el, i) => { el.style.opacity = 1 - i * .22; if (i) el.children[2].textContent = `${i * 3 + 2}s ago`; });
    }

    function update(dt) {
      time += dt;
      if (!hover && !pinned) orbitT += dt;
      if (!drag) {
        yaw += vy; pitch += vp; vy *= .94; vp *= .94;
        if (!reduce && Math.abs(vy) < .0005) yaw += dt * (hover || pinned ? 0 : .09);
        pitch += (.28 + (mouse.inside ? (mouse.y / H - .5) * .25 : 0) - pitch) * .02;
      }
      pitch = Math.max(-1.1, Math.min(1.1, pitch));
      if (reduce) return;
      traces.forEach(t => { t.p = (t.p + t.sp * dt * 60) % 1; });
      links.forEach(l => { l.p = (l.p + l.sp * dt * 60) % 1; });
      CITIES.forEach(c => { c.pulse = Math.max(0, c.pulse - dt * .7); });
      agents.forEach(a => {
        a.next -= dt;
        if (!a.beam && a.next <= 0) {
          const city = CITIES[Math.floor(Math.random() * CITIES.length)];
          a.task = a.tasks[Math.floor(Math.random() * a.tasks.length)];
          a.beam = { city, t: 0 };
        }
        if (a.beam) {
          a.beam.t += dt / 1.3;
          if (a.beam.t >= 1) { a.beam.city.pulse = 1; a.beam.city.last = `${a.name}: ${a.task}`; a.done++; log(a, a.beam.city); a.beam = null; a.next = 2.5 + Math.random() * 5; if (hover === a || pinned === a) showTip(pinned || hover); }
        }
      });
    }

    function agentPos(a) {
      const th = a.phase + orbitT * a.speed * (reduce ? 0 : 1);
      const r = 1.38, i = a.inc * D2R, n = a.node * D2R;
      let p = [Math.cos(th) * r, 0, Math.sin(th) * r];
      p = [p[0], p[1] * Math.cos(i) - p[2] * Math.sin(i), p[1] * Math.sin(i) + p[2] * Math.cos(i)];
      return [p[0] * Math.cos(n) + p[2] * Math.sin(n), p[1], -p[0] * Math.sin(n) + p[2] * Math.cos(n)];
    }

    function drawAgent(a, front) {
      const s = 11 * a.k, x = a.sx, y = a.sy, hot = hover === a || pinned === a;
      const g = ctx.createRadialGradient(x, y, 0, x, y, s * 3.2);
      g.addColorStop(0, rgba(GREEN, front ? .55 : .15)); g.addColorStop(1, rgba(GREEN, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 3.2, 0, 7); ctx.fill();
      ctx.globalAlpha = front ? 1 : .35;
      // little robot drone
      ctx.fillStyle = '#071008'; ctx.strokeStyle = rgba(GREEN, hot ? 1 : .85); ctx.lineWidth = hot ? 2 : 1.4;
      ctx.beginPath(); ctx.roundRect(x - s, y - s * .75, s * 2, s * 1.5, s * .55); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y - s * .75); ctx.lineTo(x, y - s * 1.25); ctx.stroke();
      ctx.fillStyle = rgba(GREEN, 1); ctx.beginPath(); ctx.arc(x, y - s * 1.35, s * .18, 0, 7); ctx.fill();
      const blink = (Math.sin(time * 3 + a.phase * 5) > .96) ? .15 : 1;
      ctx.beginPath(); ctx.ellipse(x - s * .42, y, s * .2, s * .26 * blink, 0, 0, 7); ctx.ellipse(x + s * .42, y, s * .2, s * .26 * blink, 0, 0, 7); ctx.fill();
      if (front && a.k > .95) {
        ctx.font = `600 ${11}px Inter, system-ui, sans-serif`;
        const label = a.name, tw = ctx.measureText(label).width;
        let lx = x + s * 1.6; const ly = y - s * .2;
        if (lx + tw + 18 > W) lx = x - s * 1.6 - tw - 14;
        ctx.fillStyle = 'rgba(6,10,7,.82)'; ctx.strokeStyle = rgba(GREEN, hot ? .9 : .35); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(lx, ly - 9, tw + 14, 18, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = hot ? rgba(GREEN, 1) : '#dfe8da'; ctx.fillText(label, lx + 7, ly + 4);
      }
      ctx.globalAlpha = 1;
    }

    function draw() {
      cy_ = Math.cos(yaw); sy_ = Math.sin(yaw); cx_ = Math.cos(pitch); sx_ = Math.sin(pitch);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // stars
      stars.forEach(s => { ctx.fillStyle = `rgba(210,235,200,${.25 + .35 * Math.sin(time * 1.5 + s.t) ** 2})`; ctx.fillRect(s.x * W, s.y * H, s.r, s.r); });

      // agents + orbits behind the planet
      agents.forEach(a => { const q = rot(agentPos(a)); const p = scr(q); a.sx = p[0]; a.sy = p[1]; a.k = p[2]; a.z = q[2]; a.front = visibleQ(q); });
      ctx.lineWidth = 1;
      agents.forEach(a => {
        ctx.beginPath(); let first = true;
        for (let t = 0; t <= 64; t++) {
          const th = t / 64 * 6.283, r = 1.38, i = a.inc * D2R, n = a.node * D2R;
          let p = [Math.cos(th) * r, 0, Math.sin(th) * r];
          p = [p[0], -p[2] * Math.sin(i), p[2] * Math.cos(i)];
          p = [p[0] * Math.cos(n) + p[2] * Math.sin(n), p[1], -p[0] * Math.sin(n) + p[2] * Math.cos(n)];
          const q = rot(p); const s = scr(q);
          if (first) { ctx.moveTo(s[0], s[1]); first = false; } else ctx.lineTo(s[0], s[1]);
        }
        ctx.strokeStyle = rgba(GREEN, hover === a || pinned === a ? .35 : .07); ctx.stroke();
      });
      agents.filter(a => !a.front).forEach(a => drawAgent(a, false));

      // atmosphere glow
      const atm = ctx.createRadialGradient(CX, CY, R * .9, CX, CY, R * 1.35);
      atm.addColorStop(0, rgba(GREEN, .28)); atm.addColorStop(.35, rgba(GREEN, .08)); atm.addColorStop(1, rgba(GREEN, 0));
      ctx.fillStyle = atm; ctx.beginPath(); ctx.arc(CX, CY, R * 1.35, 0, 7); ctx.fill();
      // planet base
      ctx.fillStyle = '#030604'; ctx.beginPath(); ctx.arc(CX, CY, R * 1.0, 0, 7); ctx.fill();

      // armour panels
      for (const pn of panels) {
        const n = rot(pn.n);
        if (n[2] < -.02) continue;
        const lit = Math.max(0, dot(n, L));
        const b = (.1 + lit * .75) * pn.shade;
        const c = pn.c.map(v => scr(rot(v)));
        ctx.beginPath(); ctx.moveTo(c[0][0], c[0][1]); ctx.lineTo(c[1][0], c[1][1]); ctx.lineTo(c[2][0], c[2][1]); ctx.lineTo(c[3][0], c[3][1]); ctx.closePath();
        ctx.fillStyle = `rgb(${12 + 34 * b | 0},${18 + 48 * b | 0},${15 + 34 * b | 0})`;
        ctx.fill();
        const rim = 1 - n[2];
        ctx.strokeStyle = rgba(GREEN, .05 + .22 * rim * rim + lit * .05); ctx.lineWidth = .6; ctx.stroke();
        if (pn.inner) {
          const q = pn.inner.map(v => scr(rot(v)));
          ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[1][0], q[1][1]); ctx.lineTo(q[2][0], q[2][1]); ctx.lineTo(q[3][0], q[3][1]); ctx.closePath();
          if (pn.type === 'light') { ctx.fillStyle = rgba(GREEN, (.25 + .35 * Math.sin(time * 1.6 + pn.ph) ** 2) * (.4 + n[2] * .6)); ctx.fill(); }
          else { ctx.strokeStyle = `rgba(0,0,0,.55)`; ctx.lineWidth = 1; ctx.stroke(); ctx.strokeStyle = rgba(GREEN, .08 + lit * .1); ctx.lineWidth = .5; ctx.stroke(); }
        }
      }

      // circuit traces with data pulses
      ctx.lineWidth = 1.1;
      for (const t of traces) {
        ctx.beginPath(); let started = false, front = 0;
        const pts = t.pts.map(v => { const q = rot(v); if (q[2] > 0) front++; return [scr(q), q[2]]; });
        if (!front) continue;
        for (const [p, z] of pts) { if (z < 0) { started = false; continue; } if (!started) { ctx.moveTo(p[0], p[1]); started = true; } else ctx.lineTo(p[0], p[1]); }
        ctx.strokeStyle = rgba(GREEN, .28); ctx.stroke();
        const idx = Math.floor(t.p * (pts.length - 1)), [pp, z] = pts[idx];
        if (z > .05) { ctx.fillStyle = rgba(GREEN, .95); ctx.beginPath(); ctx.arc(pp[0], pp[1], 1.8, 0, 7); ctx.fill(); }
      }

      // hub stations
      for (const hb of hubs) {
        const hq = rot(hb.h); if (hq[2] < .05) continue;
        const fade = Math.min(1, hq[2] * 2);
        hb.rings.forEach((ring, ri) => {
          ctx.beginPath();
          ring.forEach((v, i) => { const s = scr(rot(v)); i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); });
          ctx.closePath();
          if (ri === 0) { ctx.fillStyle = `rgba(4,8,5,${.75 * fade})`; ctx.fill(); }
          ctx.strokeStyle = rgba(ri === 1 ? EMERALD : GREEN, (ri === 2 ? .9 : .55) * fade * (hb.big ? 1 : .7)); ctx.lineWidth = ri === 0 ? 1.6 : 1; ctx.stroke();
        });
        hb.spokes.forEach(([a, b]) => { const s1 = scr(rot(a)), s2 = scr(rot(b)); ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.strokeStyle = rgba(GREEN, .18 * fade); ctx.lineWidth = .8; ctx.stroke(); });
        const c = scr(hq);
        const pul = .5 + .5 * Math.sin(time * 2.2 + hb.spin);
        const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], (hb.big ? 14 : 8));
        g.addColorStop(0, rgba(GREEN, (.6 + .4 * pul) * fade)); g.addColorStop(1, rgba(GREEN, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c[0], c[1], hb.big ? 14 : 8, 0, 7); ctx.fill();
      }

      // terminator shading + specular
      const sh = ctx.createRadialGradient(CX - R * .45, CY - R * .5, R * .2, CX, CY, R * 1.05);
      sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(.7, 'rgba(0,0,0,.15)'); sh.addColorStop(1, 'rgba(0,0,0,.6)');
      ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7); ctx.fill();
      const sp = ctx.createRadialGradient(CX - R * .42, CY - R * .48, 0, CX - R * .42, CY - R * .48, R * .7);
      sp.addColorStop(0, rgba([200, 240, 160], .13)); sp.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sp; ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7); ctx.fill();
      // rim light
      ctx.strokeStyle = rgba(GREEN, .55); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(CX, CY, R + .5, 0, 7); ctx.stroke();

      // cities
      proj.length = 0;
      for (const c of CITIES) {
        const q = rot(c.v); if (q[2] < .02) continue;
        const s = scr(q);
        proj.push({ c, x: s[0], y: s[1] });
        ctx.fillStyle = rgba(GREEN, 1); ctx.beginPath(); ctx.arc(s[0], s[1], 2.4, 0, 7); ctx.fill();
        if (c.pulse > 0) { ctx.strokeStyle = rgba(GREEN, c.pulse); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(s[0], s[1], 4 + (1 - c.pulse) * 22, 0, 7); ctx.stroke(); }
      }

      // network arcs between cities with data packets
      for (const l of links) {
        const A = CITIES[l.a].v, B = CITIES[l.b].v;
        ctx.beginPath(); let started = false;
        for (let i = 0; i <= 28; i++) {
          const q = rot(slerp(A, B, i / 28, .16)); if (!visibleQ(q)) { started = false; continue; }
          const s = scr(q); if (!started) { ctx.moveTo(s[0], s[1]); started = true; } else ctx.lineTo(s[0], s[1]);
        }
        ctx.strokeStyle = rgba(EMERALD, .22); ctx.lineWidth = 1; ctx.stroke();
        const q = rot(slerp(A, B, l.p, .16));
        if (visibleQ(q)) { const s = scr(q); ctx.fillStyle = rgba([210, 255, 170], .95); ctx.beginPath(); ctx.arc(s[0], s[1], 2, 0, 7); ctx.fill(); }
      }

      // task beams from agents down to cities
      for (const a of agents) {
        if (!a.beam) continue;
        const cq = rot(a.beam.city.v), cs = scr(cq), t = a.beam.t;
        const alpha = (a.front ? .8 : .25) * (cq[2] > 0 ? 1 : .35);
        const grad = ctx.createLinearGradient(a.sx, a.sy, cs[0], cs[1]);
        grad.addColorStop(0, rgba(GREEN, alpha)); grad.addColorStop(1, rgba(GREEN, alpha * .2));
        ctx.strokeStyle = grad; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.lineDashOffset = -time * 30;
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(cs[0], cs[1]); ctx.stroke(); ctx.setLineDash([]);
        const px = a.sx + (cs[0] - a.sx) * t, py = a.sy + (cs[1] - a.sy) * t;
        ctx.fillStyle = rgba([220, 255, 180], alpha + .2); ctx.beginPath(); ctx.arc(px, py, 3, 0, 7); ctx.fill();
      }

      // agents in front
      agents.filter(a => a.front).sort((a, b) => a.z - b.z).forEach(a => drawAgent(a, true));
      if (pinned || hover) positionTip(pinned || hover);
    }

    /* ---------- tooltip ---------- */
    function showTip(t) {
      if (!t) { tip.hidden = true; return; }
      tip.hidden = false;
      if (t.tasks) {
        tip.innerHTML = `<b></b><small></small><p></p><div class="world-tip-row"><span></span><a></a></div>`;
        tip.querySelector('b').textContent = t.name;
        tip.querySelector('small').textContent = t.role;
        tip.querySelector('p').textContent = (t.beam ? 'Working: ' : 'Last task: ') + t.task;
        tip.querySelector('span').textContent = `${t.done} task${t.done === 1 ? '' : 's'} this visit`;
        const a = tip.querySelector('a'); a.href = t.link; a.textContent = 'See service →';
      } else {
        tip.innerHTML = `<b></b><p></p>`;
        tip.querySelector('b').textContent = '📍 ' + t.name;
        tip.querySelector('p').textContent = t.last || 'Connected to the Evotrone network';
      }
      positionTip(t);
    }
    function positionTip(t) {
      let x, y;
      if (t.tasks) { x = t.sx; y = t.sy; } else { const p = proj.find(p => p.c === t); if (!p) { if (!pinned) tip.hidden = true; return; } x = p.x; y = p.y; }
      const w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.max(6, Math.min(W - w - 6, x - w / 2)) + 'px';
      tip.style.top = Math.max(6, y - h - 22) + 'px';
    }

    function pick(x, y) {
      let best = null, bd = 34;
      agents.forEach(a => { const d = Math.hypot(a.sx - x, a.sy - y) - (a.front ? 6 : -6); if (d < bd) { bd = d; best = a; } });
      if (best) return best;
      bd = 12;
      proj.forEach(p => { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = p.c; } });
      return best;
    }

    /* ---------- input ---------- */
    const local = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    function onDown(e) {
      const [x, y] = local(e);
      drag = { x, y, lx: x, ly: y, moved: false, id: e.pointerId };
    }
    function onMove(e) {
      const [x, y] = local(e);
      mouse = { x, y, inside: x >= 0 && y >= 0 && x <= W && y <= H };
      if (drag) {
        const dx = x - drag.lx, dy = y - drag.ly;
        if (!drag.moved && Math.hypot(x - drag.x, y - drag.y) > 4) { drag.moved = true; try { canvas.setPointerCapture(drag.id); } catch (_) { /* ignore */ } wrap.classList.add('grabbing'); hover = null; }
        if (drag.moved) { yaw += dx * .008; pitch -= dy * .006; vy = dx * .008; vp = -dy * .006; }
        drag.lx = x; drag.ly = y;
        return;
      }
      if (!mouse.inside) return;
      const h = pick(x, y);
      if (h !== hover) { hover = h; canvas.style.cursor = h ? 'pointer' : 'grab'; if (!pinned) showTip(h); }
    }
    function onUp(e) {
      if (!drag) return;
      const wasClick = !drag.moved;
      drag = null; wrap.classList.remove('grabbing');
      if (wasClick) {
        const [x, y] = local(e);
        const h = pick(x, y);
        pinned = h && h.tasks ? (pinned === h ? null : h) : null;
        showTip(pinned || h);
        if (pinned) window.dispatchEvent(new CustomEvent('evo:agent', { detail: { name: pinned.name } }));
      }
    }
    function onLeave() { mouse.inside = false; if (!drag) { hover = null; if (!pinned) showTip(null); } }
    canvas.addEventListener('pointerdown', onDown);
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerup', onUp);
    addEventListener('pointercancel', onUp);
    canvas.addEventListener('pointerleave', onLeave);
    // keyboard: arrows spin the planet when it has focus
    canvas.addEventListener('keydown', e => {
      const k = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, .2], ArrowDown: [0, -.2] }[e.key];
      if (k) { e.preventDefault(); vy = k[0] * .2; vp = k[1] * .2; }
    });

    /* ---------- loop ---------- */
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && running && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }, { threshold: 0 });
    io.observe(wrap);
    function frame(now) {
      raf = 0;
      if (!running || !visible || document.hidden) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      update(dt); draw();
      raf = requestAnimationFrame(frame);
    }
    const onVis = () => { if (!document.hidden && running && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', onVis);
    // seed the feed so it is never empty
    agents.slice(0, 3).forEach((a, i) => { a.done = 1; log(a, CITIES[[0, 3, 10][i]]); });
    raf = requestAnimationFrame(frame);

    current = {
      destroy() {
        running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); removeEventListener('pointercancel', onUp);
        document.removeEventListener('visibilitychange', onVis);
        current = null;
      }
    };
    return current;
  }

  window.EvoWorld = { mount, destroy: () => current && current.destroy() };
})();
