/* "Evo" the chibi wolf: a site pet that guides visitors.
   Eyes follow the cursor · click to pet & open menu · wanders · sleeps when idle ·
   reacts to scans, pages and messages · can follow the cursor or be tucked away. */
(function () {
  const root = document.getElementById('wolf-root');
  if (!root) return;
  const NAME = 'Evo';
  const LS = k => 'evo-wolf-' + k;
  const store = { get: (k, d) => { try { const v = localStorage.getItem(LS(k)); return v == null ? d : JSON.parse(v); } catch (_) { return d; } }, set: (k, v) => { try { localStorage.setItem(LS(k), JSON.stringify(v)); } catch (_) { /* private mode */ } } };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const css = `
  .wolf { position: fixed; bottom: 14px; left: 0; z-index: 150; width: 118px; height: 118px; transition: left 2.4s cubic-bezier(.45,.05,.35,1), bottom .55s cubic-bezier(.3,1.5,.5,1); user-select: none; -webkit-user-select: none; }
  .wolf.fast { transition-duration: .5s; }
  .wolf-btn { all: unset; cursor: grab; display: block; width: 100%; height: 100%; border-radius: 30px; touch-action: none; }
  .wolf.dragging { transition: none; } .wolf.dragging .wolf-btn { cursor: grabbing; }
  .wolf.held .bob { animation: wdangle .6s ease-in-out infinite; transform-origin: 60px 22px; }
  .wolf.held .legF, .wolf.held .legB { transform: translateY(5px); }
  .wolf.held .tail { animation-duration: .25s; }
  .wolf.held .mouth-open { opacity: 1; } .wolf.held .mouth-closed { opacity: 0; }
  .wolf.held svg { filter: drop-shadow(0 26px 22px rgba(0,0,0,.45)); }
  .wolf.held ellipse:first-child { opacity: 0; }
  .wolf.bubble-below .wolf-bubble { bottom: auto; top: calc(100% + 6px); }
  @keyframes wdangle { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
  .wolf-btn:focus-visible { outline: 2px solid var(--lime); outline-offset: 2px; }
  .wolf svg { width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 10px 18px rgba(0,0,0,.5)); }
  .wolf .flip { transform-origin: 60px 60px; transition: transform .35s; }
  .wolf.left .flip { transform: scaleX(-1); }
  .wolf .bob { animation: wbob 2.6s ease-in-out infinite; transform-origin: 60px 110px; }
  .wolf .tail { transform-origin: 82px 86px; animation: wtail 1.4s ease-in-out infinite; }
  .wolf.happy .tail { animation-duration: .25s; }
  .wolf.sleep .tail { animation: none; transform: rotate(18deg); }
  .wolf .earL { transform-origin: 40px 30px; animation: wear 7s infinite; }
  .wolf .earR { transform-origin: 78px 30px; animation: wear 9s 2s infinite; }
  .wolf:hover .earL, .wolf:hover .earR { animation: wperk .4s ease forwards; }
  .wolf .lids { transform-origin: 60px 52px; transform: scaleY(0); }
  .wolf.blink .lids, .wolf.sleep .lids { transform: scaleY(1); }
  .wolf .pupils { transition: transform .12s linear; }
  .wolf .mouth-open { opacity: 0; } .wolf.happy .mouth-open, .wolf.howl .mouth-open { opacity: 1; } .wolf.happy .mouth-closed, .wolf.howl .mouth-closed { opacity: 0; }
  .wolf.walk .bob { animation: wwalk .32s ease-in-out infinite; }
  .wolf.walk .legF { animation: wleg .32s ease-in-out infinite; } .wolf.walk .legB { animation: wleg .32s .16s ease-in-out infinite; }
  .wolf.jump .bob { animation: wjump .6s cubic-bezier(.3,1.6,.5,1); }
  .wolf.howl .head { transform: rotate(-14deg) translateY(-3px); transform-origin: 60px 70px; transition: transform .3s; }
  .wolf .head { transition: transform .3s; }
  .wolf.sleep .bob { animation: wbreath 3.4s ease-in-out infinite; }
  .wolf .zzz { opacity: 0; } .wolf.sleep .zzz { opacity: 1; }
  .wolf .zzz text { animation: wz 2.4s infinite; font: 700 12px var(--head, sans-serif); fill: #cfe; }
  .wolf .zzz text:nth-child(2) { animation-delay: .8s; } .wolf .zzz text:nth-child(3) { animation-delay: 1.6s; }
  .wolf.scan .nose { animation: wsniff .25s infinite; }
  @keyframes wbob { 50% { transform: translateY(-3px) scaleY(1.02); } }
  @keyframes wbreath { 50% { transform: scaleY(1.035); } }
  @keyframes wtail { 50% { transform: rotate(-22deg); } }
  @keyframes wear { 0%, 92%, 100% { transform: none; } 95% { transform: rotate(-12deg); } }
  @keyframes wperk { to { transform: translateY(-3px) scaleY(1.08); } }
  @keyframes wwalk { 50% { transform: translateY(-4px); } }
  @keyframes wleg { 50% { transform: translateY(-3px); } }
  @keyframes wjump { 40% { transform: translateY(-34px) scale(1.05, .95); } 70% { transform: translateY(0) scale(1.08, .9); } }
  @keyframes wz { 0% { opacity: 0; transform: translate(0, 0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(10px, -22px); } }
  @keyframes wsniff { 50% { transform: translateY(-1px) scale(1.12); } }
  .wolf-bubble { position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-30%); width: max-content; max-width: min(290px, 80vw); padding: 12px 14px; border-radius: 16px 16px 16px 4px;
    background: #0e131a; border: 1px solid rgba(124,190,34,.4); color: #eef3ea; font: 500 14px/1.45 var(--body, sans-serif); box-shadow: 0 20px 50px -15px #000; animation: wpop .28s cubic-bezier(.2,.9,.3,1.3); }
  .wolf.right-edge .wolf-bubble { left: auto; right: 10px; transform: none; border-radius: 16px 16px 4px 16px; }
  .wolf-bubble b { color: var(--lime, #7cbe22); }
  .wolf-menu { display: grid; gap: 6px; margin-top: 10px; }
  .wolf-menu button { all: unset; cursor: pointer; padding: 8px 12px; border-radius: 10px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08); font-size: 13px; }
  .wolf-menu button:hover, .wolf-menu button:focus-visible { background: rgba(124,190,34,.14); color: var(--lime, #7cbe22); }
  .wolf-meta { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11px; color: #8b968a; }
  @keyframes wpop { from { opacity: 0; transform: translateX(-30%) scale(.8) translateY(8px); } }
  .wolf-heart { position: fixed; pointer-events: none; z-index: 151; font-size: 18px; animation: wheart 1.2s ease-out forwards; }
  @keyframes wheart { to { opacity: 0; transform: translate(var(--dx), -70px) scale(1.4); } }
  .wolf-dock { position: fixed; bottom: 16px; left: 16px; z-index: 150; width: 48px; height: 48px; border-radius: 16px; border: 1px solid rgba(124,190,34,.4); background: #0e131a; cursor: pointer; font-size: 22px; display: grid; place-items: center; box-shadow: 0 10px 30px -10px #000; }
  .wolf-dock:hover { transform: translateY(-3px); }
  @media (max-width: 620px) { .wolf { width: 88px; height: 88px; bottom: 8px; } }
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // Original chibi wolf artwork (SVG)
  const svg = `
  <svg viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <radialGradient id="wfur" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#9aa9bd"/><stop offset="1" stop-color="#5a6779"/></radialGradient>
      <radialGradient id="wbelly" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e2ec"/></radialGradient>
    </defs>
    <ellipse cx="60" cy="112" rx="30" ry="5" fill="rgba(0,0,0,.45)"/>
    <g class="flip"><g class="bob">
      <g class="tail"><path d="M80 88 C100 86 108 70 104 58 C100 66 92 70 84 74 Z" fill="url(#wfur)"/><path d="M104 58 C103 64 99 67 95 69 C99 64 101 61 104 58Z" fill="#eef3f8"/></g>
      <path d="M36 106 C30 80 40 68 60 68 C80 68 90 80 84 106 Z" fill="url(#wfur)"/>
      <path d="M46 106 C44 88 50 78 60 78 C70 78 76 88 74 106 Z" fill="url(#wbelly)"/>
      <g class="legB"><ellipse cx="44" cy="106" rx="8" ry="5" fill="#6b788b"/></g>
      <g class="legF"><ellipse cx="76" cy="106" rx="8" ry="5" fill="#6b788b"/><path d="M73 106h1M77 106h1" stroke="#3b4554" stroke-width="1.2" stroke-linecap="round"/></g>
      <path d="M44 72 Q60 82 76 72 L74 78 Q60 87 46 78 Z" fill="#7cbe22"/>
      <circle cx="60" cy="83" r="4.5" fill="#a3d94b" stroke="#4d7a10" stroke-width="1"/><text x="60" y="85.6" text-anchor="middle" font-size="6" font-weight="800" fill="#1d3305" font-family="sans-serif">E</text>
      <g class="head">
        <g class="earL"><path d="M30 40 L34 8 L54 28 Z" fill="url(#wfur)"/><path d="M35 32 L37 16 L48 27 Z" fill="#ffb3c7"/></g>
        <g class="earR"><path d="M90 40 L86 8 L66 28 Z" fill="url(#wfur)"/><path d="M85 32 L83 16 L72 27 Z" fill="#ffb3c7"/></g>
        <path d="M22 50 C22 28 40 20 60 20 C80 20 98 28 98 50 C98 66 86 74 60 74 C34 74 22 66 22 50 Z" fill="url(#wfur)"/>
        <path d="M22 54 L14 58 L24 60 L18 66 L30 64 Z M98 54 L106 58 L96 60 L102 66 L90 64 Z" fill="#7d8aa0"/>
        <path d="M60 30 C52 38 48 44 40 46 C44 60 50 70 60 70 C70 70 76 60 80 46 C72 44 68 38 60 30 Z" fill="url(#wbelly)"/>
        <g class="eyes">
          <ellipse cx="44" cy="50" rx="8.5" ry="10" fill="#1a1f2b"/><ellipse cx="76" cy="50" rx="8.5" ry="10" fill="#1a1f2b"/>
          <g class="pupils">
            <ellipse cx="44" cy="51" rx="5" ry="6" fill="#2b6b3a"/><ellipse cx="76" cy="51" rx="5" ry="6" fill="#2b6b3a"/>
            <circle cx="41" cy="46" r="3" fill="#fff"/><circle cx="73" cy="46" r="3" fill="#fff"/>
            <circle cx="46.5" cy="55" r="1.4" fill="#fff" opacity=".8"/><circle cx="78.5" cy="55" r="1.4" fill="#fff" opacity=".8"/>
          </g>
          <g class="lids"><path d="M35 40 h18 v20 h-18z M67 40 h18 v20 h-18z" fill="#8795aa"/><path d="M36 52 Q44 57 52 52 M68 52 Q76 57 84 52" stroke="#1a1f2b" stroke-width="2" fill="none" stroke-linecap="round"/></g>
        </g>
        <ellipse cx="34" cy="61" rx="5" ry="3" fill="#ff8fab" opacity=".55"/><ellipse cx="86" cy="61" rx="5" ry="3" fill="#ff8fab" opacity=".55"/>
        <g class="nose"><ellipse cx="60" cy="59" rx="4" ry="3" fill="#1a1f2b"/><ellipse cx="59" cy="58" rx="1.2" ry=".8" fill="#fff" opacity=".6"/></g>
        <path class="mouth-closed" d="M54 64 Q57 67 60 64 Q63 67 66 64" stroke="#1a1f2b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <g class="mouth-open"><path d="M53 63 Q60 74 67 63 Z" fill="#3a1520"/><path d="M56 67 Q60 73 64 67 Q60 69 56 67Z" fill="#ff7a96"/></g>
      </g>
    </g></g>
    <g class="zzz"><text x="92" y="24">z</text><text x="98" y="16">z</text><text x="104" y="8">Z</text></g>
  </svg>`;

  const el = document.createElement('div');
  el.className = 'wolf';
  el.innerHTML = `<button class="wolf-btn" aria-label="${NAME} the wolf. Click to open the helper menu." aria-haspopup="true">${svg}</button>`;
  const dock = document.createElement('button');
  dock.className = 'wolf-dock'; dock.textContent = '🐺'; dock.setAttribute('aria-label', `Bring back ${NAME} the wolf`);
  root.append(el, dock);
  const btn = el.querySelector('.wolf-btn');
  const pupils = el.querySelector('.pupils');

  let x = store.get('x', null);
  let y = store.get('y', null); // distance from the bottom of the screen; null = standing on the ground
  let follow = false, bubble = null, bubbleTimer = null, lastInput = Date.now(), asleep = false, busy = false, menuOpen = false;
  let pets = store.get('pets', 0);
  const hidden = () => store.get('hidden', false);

  function width() { return el.offsetWidth || 118; }
  function clampX(v) { return Math.max(8, Math.min(innerWidth - width() - 8, v)); }
  function ground() { return innerWidth <= 620 ? 8 : 14; }
  function setY(v, save = true) {
    if (v == null || v <= ground() + 6) { y = null; el.style.bottom = ''; }
    else { y = Math.max(ground(), Math.min(innerHeight - width() - 70, v)); el.style.bottom = y + 'px'; }
    el.classList.toggle('bubble-below', (y || 0) > innerHeight - 420);
    if (save) store.set('y', y);
  }
  function curY() { return y == null ? ground() : y; }
  function place(nx, fast) {
    nx = clampX(nx);
    const dir = nx < x ? 'left' : 'right';
    if (Math.abs(nx - x) > 4) {
      el.classList.toggle('left', dir === 'left');
      el.classList.toggle('fast', !!fast);
      el.classList.add('walk');
      clearTimeout(place.t);
      place.t = setTimeout(() => el.classList.remove('walk'), fast ? 500 : 2400);
    }
    x = nx; el.style.left = x + 'px';
    el.classList.toggle('right-edge', x > innerWidth - 320);
    store.set('x', x);
  }

  function setHidden(h) {
    store.set('hidden', h);
    el.style.display = h ? 'none' : '';
    dock.style.display = h ? 'grid' : 'none';
    if (!h) say(`I'm back! 🐾 Click me anytime.`);
  }

  /* --- speech bubble --- */
  function say(html, opts = {}) {
    if (hidden()) return;
    closeBubble();
    bubble = document.createElement('div');
    bubble.className = 'wolf-bubble'; bubble.setAttribute('role', opts.menu ? 'dialog' : 'status');
    if (opts.menu) bubble.setAttribute('aria-label', `${NAME} helper menu`);
    bubble.innerHTML = html;
    el.appendChild(bubble);
    menuOpen = !!opts.menu;
    if (!opts.sticky) bubbleTimer = setTimeout(closeBubble, opts.ms || 6500);
    return bubble;
  }
  function closeBubble() { clearTimeout(bubbleTimer); if (bubble) bubble.remove(); bubble = null; menuOpen = false; }

  function level() { return pets < 5 ? 'Stranger' : pets < 15 ? 'Friend' : pets < 40 ? 'Best Friend' : 'Pack Leader'; }

  function openMenu() {
    const b = say(`<div>Awoo! I'm <b>${NAME}</b>, Evotrone's AI pup. What can I sniff out for you?</div>
      <div class="wolf-menu">
        <button data-w="scan">🔎 Scan my website for automations</button>
        <button data-w="sec">🛡️ Is my site at risk from hackers?</button>
        <button data-w="price">💸 Show me pricing</button>
        <button data-w="human">💬 Talk to a human</button>
        <button data-w="follow">${follow ? '🪑 Stay here' : '🐾 Follow my cursor'}</button>
        <button data-w="trick">✨ Do a trick</button>
        ${y != null ? '<button data-w="ground">⬇️ Back to the ground</button>' : ''}
        <button data-w="hide">🙈 Tuck ${NAME} away</button>
      </div>
      <div class="wolf-meta"><span>Pets: ${pets} · Drag me anywhere!</span><span>Friendship: ${level()}</span></div>`, { menu: true, sticky: true });
    b.querySelectorAll('[data-w]').forEach(m => m.addEventListener('click', e => { e.stopPropagation(); action(m.dataset.w); }));
    const first = b.querySelector('button'); if (first) first.focus({ preventScroll: true });
  }

  function action(a) {
    closeBubble();
    if (a === 'scan') { location.hash = '#/scan'; setTimeout(() => { const i = document.getElementById('scanUrl'); if (i) i.focus(); }, 300); }
    if (a === 'sec') { location.hash = '#/scan/security'; setTimeout(() => { const i = document.getElementById('scanUrl'); if (i) i.focus(); }, 300); }
    if (a === 'price') location.hash = '#/pricing';
    if (a === 'human') location.hash = '#/contact';
    if (a === 'follow') { follow = !follow; say(follow ? `I'll follow you! 🐾 Click me to make me stay.` : `Okay, I'll stay right here. 🐺`); }
    if (a === 'trick') trick();
    if (a === 'ground') { setY(null); mood('jump', 650); say('Back on the ground! 🐾', { ms: 2200 }); }
    if (a === 'hide') setHidden(true);
  }

  function mood(cls, ms) { el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
  function hearts(n = 5, emoji) {
    const r = el.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const h = document.createElement('div');
      h.className = 'wolf-heart'; h.textContent = emoji || ['💚', '✨', '💛', '🐾'][i % 4];
      h.style.left = r.left + r.width / 2 - 9 + (Math.random() * 40 - 20) + 'px';
      h.style.top = r.top + 10 + 'px';
      h.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      h.style.animationDelay = i * 90 + 'ms';
      document.body.appendChild(h); setTimeout(() => h.remove(), 1500);
    }
  }
  function trick() {
    const t = ['jump', 'howl', 'spin'][Math.floor(Math.random() * 3)];
    if (t === 'jump') { mood('jump', 650); mood('happy', 900); hearts(4); say('Boing! 🐺'); }
    if (t === 'howl') { mood('howl', 1600); say('AWOOOOO! 🌕 (That means: automate everything!)'); }
    if (t === 'spin') { el.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)' }); mood('happy', 900); say('Tada! ✨'); }
  }

  /* --- interactions --- */
  /* --- drag & drop (mouse, pen and touch) --- */
  let drag = null, dragEndAt = 0;
  btn.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault(); // no text selection / native image drag while holding Evo
    drag = { sx: e.clientX, sy: e.clientY, ox: x, oy: curY(), lx: e.clientX, moved: false, id: e.pointerId };
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      try { btn.setPointerCapture(drag.id); } catch (_) { /* ignore */ }
      el.classList.add('dragging', 'held'); el.classList.remove('walk');
      closeBubble(); wake(); follow = false; busy = true;
    }
    if (Math.abs(e.clientX - drag.lx) > 3) { el.classList.toggle('left', e.clientX < drag.lx); drag.lx = e.clientX; }
    x = clampX(drag.ox + dx); el.style.left = x + 'px';
    el.classList.toggle('right-edge', x > innerWidth - 320);
    setY(drag.oy - dy, false);
  }, { passive: true });
  function endDrag() {
    if (!drag) return;
    const was = drag.moved;
    drag = null;
    if (!was) return;
    dragEndAt = Date.now(); busy = false;
    el.classList.remove('dragging', 'held');
    store.set('x', x); store.set('y', y);
    mood('jump', 650);
    const lines = y == null ? ['Thanks for the ride! 🐾', 'Wheee! Safe landing. 🐺', 'Back on solid ground! 🌱']
      : ['Nice view from up here! 👀', 'I\'ll keep watch from here. 🐺', 'Perched and ready! 🐾'];
    say(lines[Math.floor(Math.random() * lines.length)], { ms: 2600 });
  }
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);

  // keyboard: arrow keys move Evo when it has focus
  btn.addEventListener('keydown', e => {
    const step = e.shiftKey ? 60 : 20;
    const k = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
    if (!k || menuOpen) return;
    e.preventDefault();
    if (k[0]) place(x + k[0], true);
    if (k[1]) setY(curY() + k[1]);
  });

  let clickTimer = null;
  btn.addEventListener('click', e => {
    e.stopPropagation();
    if (Date.now() - dragEndAt < 350) return; // that was a drag, not a click
    wake();
    if (follow) { follow = false; say(`Okay, staying here! 🐾`); return; }
    pets++; store.set('pets', pets);
    mood('happy', 900); mood('jump', 650); hearts(5);
    if (menuOpen) { closeBubble(); return; }
    clearTimeout(clickTimer);
    clickTimer = setTimeout(openMenu, 120);
    if ([5, 15, 40].includes(pets)) setTimeout(() => say(`🎉 Friendship level up: <b>${level()}</b>!`, { ms: 3500 }), 50);
  });
  dock.addEventListener('click', () => setHidden(false));
  document.addEventListener('click', e => { if (menuOpen && !el.contains(e.target)) closeBubble(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) { closeBubble(); btn.focus(); } });

  // eyes follow pointer
  addEventListener('pointermove', e => {
    lastInput = Date.now();
    if (asleep) wake(true);
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * .42;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const d = Math.hypot(dx, dy) || 1;
    const m = Math.min(3.2, d / 60);
    let px = dx / d * m; if (el.classList.contains('left')) px = -px;
    pupils.style.transform = `translate(${px}px, ${dy / d * m}px)`;
    if (follow) {
      clearTimeout(addEventListener.ft);
      addEventListener.ft = setTimeout(() => place(e.clientX - width() / 2, true), 120);
    }
  }, { passive: true });
  ['keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); if (asleep) wake(true); }, { passive: true }));

  // blink
  (function blink() { if (!asleep) mood('blink', 140); setTimeout(blink, 2500 + Math.random() * 4000); })();

  // wander + sleep
  setInterval(() => {
    if (hidden() || busy) return;
    const idle = Date.now() - lastInput;
    if (idle > 45000 && !asleep) { asleep = true; el.classList.add('sleep'); closeBubble(); return; }
    if (!asleep && !follow && !menuOpen && !reduce && Math.random() < .35) place(Math.random() * (innerWidth - width()));
  }, 9000);
  function wake(talk) {
    if (!asleep) return;
    asleep = false; el.classList.remove('sleep');
    if (talk) say(['*yawn* Oh! You\'re back. 🐺', 'I was dreaming about automations… 💤', 'Wha—? I\'m awake! 🐾'][Math.floor(Math.random() * 3)], { ms: 3000 });
  }

  addEventListener('resize', () => { place(x == null ? innerWidth - width() - 24 : x, true); if (y != null) setY(y); });

  /* --- reactions to the site --- */
  const tips = {
    home: [`Hi! I'm <b>${NAME}</b> 🐺. Paste your website in the scanner and I'll sniff out what you can automate! You can also drag me anywhere.`,`Psst… click me for a <b>free hacker-risk check</b> of your website. 🛡️`],
    services: ['Not sure which service fits? The free scanner picks for you. 🔎'],
    service: ['Every system we build is audited and tested before it goes live. ✅'],
    pricing: ['Tip: the <b>Growth</b> plans are the most popular. Or scan your site to get a recommendation! 💡'],
    contact: ['A real human replies within 24 hours, Monday to Saturday. 💬'],
    about: ['Evotrone was built from years of real-world experience. Awoo! 🌕'],
    saas: ['Click any industry to see what its system does. 🏗️🏥🍽️'],
    clients: ['From the Philippines to Australia and the US. 🌏'],
    projects: ['Want something like this? Click me and pick “Talk to a human”. 🐾'],
    scan: ['Type your website and press scan. I\'ll do the sniffing! 👃']
  };
  let seen = store.get('seen', {});
  window.addEventListener('evo:route', e => {
    const p = e.detail.page === 'services' && e.detail.sub ? 'service' : e.detail.page;
    const list = tips[p];
    if (!list || asleep) return;
    const key = p + (e.detail.sub || '');
    if (seen[key] && Math.random() < .6) return;
    seen[key] = 1; store.set('seen', seen);
    setTimeout(() => say(list[Math.floor(Math.random() * list.length)]), p === 'home' && !store.get('met', false) ? 1600 : 900);
    store.set('met', true);
  });
  window.addEventListener('evo:scan-start', e => {
    busy = true; wake(); el.classList.add('scan');
    const sc = document.getElementById('scannerMount');
    if (sc && !reduce) { const r = sc.getBoundingClientRect(); place(r.left + r.width / 2 - width() / 2); }
    say(e.detail.mode === 'security' ? '🛡️ Sniffing for open doors and weak locks…' : '👃 Sniff sniff… reading your website…', { sticky: true });
  });
  window.addEventListener('evo:scan-done', e => {
    busy = false; el.classList.remove('scan');
    const d = e.detail;
    if (d.mode === 'security') {
      if (d.score >= 85) { mood('howl', 1600); say(`Great guarding! Score <b>${d.score}/100</b>. 🛡️ Just ${d.issues} small thing(s) to tidy up.`, { ms: 8000 }); }
      else { mood('happy', 400); say(`Grrr… I found <b>${d.issues}</b> issue(s). Risk: <b>${d.risk}</b>. Scroll down for the fixes! 🔧`, { ms: 8000 }); }
    } else { mood('howl', 1600); hearts(6); say(`Awoo! I found <b>${d.count}</b> automations that could save about <b>${d.hours} hours/week</b>! 🎉`, { ms: 8000 }); }
  });
  window.addEventListener('evo:scan-error', () => { busy = false; el.classList.remove('scan'); say('Hmm, I couldn\'t sniff that one. 🐾 Check the address, or click me to talk to a human.'); });
  window.addEventListener('evo:contact', () => { mood('howl', 1600); hearts(8, '💌'); say('Message ready! Thanks for reaching out. 💚'); });

  /* --- start --- */
  if (x == null || x > innerWidth) x = innerWidth - width() - 24;
  el.style.left = clampX(x) + 'px';
  el.classList.toggle('right-edge', x > innerWidth - 320);
  setY(y, false);
  if (hidden()) { el.style.display = 'none'; dock.style.display = 'grid'; } else dock.style.display = 'none';
  window.EvoWolf = { say, trick, openMenu };
})();
