/* Kunash Accounting - website behaviour
   Settings you may want to change are in CFG, CHAPTERS and KB below. */
const CFG = {
  loginUrl: '',      // POST endpoint for login (JSON: email, password). Empty = show "contact support" message
  signupUrl: '',     // POST endpoint for sign up (JSON form data)
  demoUrl: '',       // POST endpoint for demo booking
  subscribeUrl: '',  // POST endpoint for newsletter / subscribe box
  email: 'hello@kunashaccounting.com',
  phone: '+91 98765 43210',      // dummy number, replace with the real one
  whatsapp: '919876543210'       // country code + number, no + or spaces
};

// Demo video chapters: [start second, title, description]
const CHAPTERS = [
  [4, 'Dashboard overview', 'Sales, receivables, stock and invoice status on one live dashboard.'],
  [7, 'Invoicing', 'Moving from quotation to invoice with items, quantities, rates and tax totals.'],
  [11, 'Payments & reminders', 'Sending payment reminders with amount, due date and customer details.'],
  [14, 'Mobile access', 'Checking sales, receivables and transactions from a phone.'],
  [18, 'Stock & reports', 'Tracking stock levels and reviewing business performance.'],
  [21, 'Users & roles', 'Role-based access control and an audit trail.'],
  [25, 'Call to action', 'Book a free demo and subscribe.']
];

// Chatbot knowledge base: add a line to extend. k = keywords, a = answer (HTML allowed)
const KB = [
  { k: ['price', 'pricing', 'plan', 'cost', 'subscribe', 'subscription', 'charge'], a: 'We have three plans: <b>Starter</b> Rs 499/month, <b>Business</b> Rs 1,499/month and <b>Enterprise</b> (custom). Annual billing gives two months free. <a href="pricing.html">See Pricing</a>' },
  { k: ['demo', 'book', 'walkthrough', 'meeting', 'call', 'enquiry', 'inquiry'], a: 'Send us an enquiry or ask for a free live walkthrough. <a href="about.html#contact">Open the enquiry form</a> or chat on <a href="https://wa.me/' + CFG.whatsapp + '?text=Hi%2C%20I%20would%20like%20a%20demo%20of%20Kunash%20Accounting" target="_blank" rel="noopener">WhatsApp</a>.' },
  { k: ['video', 'watch', 'youtube', 'recording'], a: 'Opening the 28-second demo video for you...', act: 'video' },
  { k: ['sign up', 'signup', 'register', 'account', 'create'], a: 'Creating an account takes a minute. <a href="signup.html">Sign Up</a>' },
  { k: ['login', 'log in', 'sign in', 'password'], a: 'Use your registered email and password. <a href="login.html">Log in</a>' },
  { k: ['inventory', 'stock', 'item', 'product'], a: 'Yes. Inventory gives real-time stock and updates automatically from billing. <a href="services.html#inventory">Inventory module</a>' },
  { k: ['invoice', 'billing', 'bill', 'quotation', 'gst'], a: 'Billing covers quotation to invoice, sales orders and delivery challans. <a href="services.html#billing">Billing module</a>' },
  { k: ['purchase', 'vendor', 'supplier', 'payable'], a: 'Purchase orders, vendor master and payables are all connected to billing. <a href="services.html#purchase">Purchase module</a>' },
  { k: ['crm', 'lead', 'customer', 'client'], a: 'CRM keeps customers and leads linked to every transaction. <a href="services.html#crm">CRM module</a>' },
  { k: ['project', 'costing', 'profit'], a: 'Project accounting tracks costs, billing and profitability per project. <a href="services.html#projects">Project module</a>' },
  { k: ['payment', 'expense', 'receipt', 'outstanding'], a: 'Receipts, vendor payments and expenses with live outstanding balances. <a href="services.html#payments">Payments module</a>' },
  { k: ['role', 'user', 'permission', 'access', 'team'], a: 'Yes, role-based access for every team member. <a href="features.html#users">Users & Roles</a>' },
  { k: ['audit', 'log', 'activity'], a: 'Every action is recorded in an audit trail. <a href="features.html#audit">Audit logs</a>' },
  { k: ['report', 'analytics', 'dashboard'], a: 'Live dashboard plus filterable reports. <a href="features.html#dashboard">Executive Dashboard</a>' },
  { k: ['support', 'contact', 'email', 'help', 'talk', 'phone', 'whatsapp', 'number'], a: 'You can reach us here:<br>Phone: <a href="tel:' + CFG.phone.replace(/\s/g, '') + '">' + CFG.phone + '</a><br>WhatsApp: <a href="https://wa.me/' + CFG.whatsapp + '" target="_blank" rel="noopener">Message us</a><br>Email: <a href="mailto:' + CFG.email + '">' + CFG.email + '</a><br><a href="about.html#contact">Send an enquiry</a>' },
  { k: ['onboard', 'setup', 'set up', 'start'], a: 'Yes, our team helps set up your organisation profile, items, customers and vendors.' },
  { k: ['hi', 'hello', 'hey', 'namaste'], a: 'Hello! I can help with plans, demo booking and modules. What would you like to know?' }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = s => String(Math.floor(s / 60)) + ':' + String(s % 60).padStart(2, '0');

/* ---------- mobile drawer ---------- */
const drawer = $('#drawer'), dpanel = $('#drawerPanel');
const openD = () => { drawer.classList.remove('hidden'); requestAnimationFrame(() => dpanel.classList.remove('translate-x-full')); };
const closeD = () => { dpanel.classList.add('translate-x-full'); setTimeout(() => drawer.classList.add('hidden'), 300); };
$('#menuBtn')?.addEventListener('click', openD);
$('#closeMenu')?.addEventListener('click', closeD);
$('#drawerBg')?.addEventListener('click', closeD);
$$('#drawer a, #drawer button[data-open-demo], #drawer button[data-open-video]').forEach(a => a.addEventListener('click', closeD));

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.setProperty('--d', Math.min(sibs.indexOf(el) * .06, .3) + 's');
  io.observe(el);
});

/* ---------- counters ---------- */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const to = +e.target.dataset.count, t0 = performance.now();
  const step = t => { const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* ---------- pricing toggle ---------- */
const pr = $('#pricing');
if (pr) {
  const pill = $('#billPill'), btns = $$('[data-bill]');
  const set = m => {
    pill.style.transform = m === 'annual' ? 'translateX(100%)' : 'none';
    btns.forEach(b => { const on = b.dataset.bill === m; b.classList.toggle('text-white', on); b.classList.toggle('text-muted', !on); });
    $$('.p-m', pr).forEach(e => e.classList.toggle('hidden', m === 'annual'));
    $$('.p-a', pr).forEach(e => e.classList.toggle('hidden', m !== 'annual'));
  };
  btns.forEach(b => b.addEventListener('click', () => set(b.dataset.bill))); set('monthly');
}

/* ---------- modals + video ---------- */
const demoM = $('#demoModal'), vidM = $('#videoModal'), mv = $('#modalVideo');
const openM = m => { m.classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeM = m => { m.classList.remove('open'); document.body.style.overflow = ''; if (m === vidM) mv.pause(); };
const seek = (v, t) => { const go = () => { v.currentTime = t; v.play().catch(() => {}); }; v.readyState > 0 ? go() : (v.addEventListener('loadedmetadata', go, { once: true }), v.load()); };
function openVideo(t) { openM(vidM); mv.preload = 'auto'; if (t) seek(mv, t); else mv.play().catch(() => {}); }
document.addEventListener('click', e => {
  if (e.target.closest('[data-open-demo]')) { e.preventDefault(); if ($('#videoModal.open')) closeM(vidM); openM(demoM); }
  else if (e.target.closest('[data-open-video]')) { e.preventDefault(); openVideo(0); }
  else if (e.target.closest('[data-close]') || e.target.classList.contains('modal-bg')) { $$('.modal.open').forEach(closeM); }
});
const featM = $('#featModal');
document.addEventListener('click', e => {
  const bt = e.target.closest('[data-feat]'); if (!bt || !featM) return;
  $('#featBody').innerHTML = bt.closest('[data-tpl]').querySelector('template').innerHTML; openM(featM);
});
addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal.open').forEach(closeM); });

/* chapters */
const pv = $('#pageVideo');
$$('[data-chapters]').forEach(box => {
  const kind = box.dataset.chapters;
  CHAPTERS.forEach(([t, title, desc]) => {
    const b = document.createElement('button');
    if (kind === 'chips') { b.className = 'qbtn'; b.textContent = fmt(t) + ' ' + title; }
    else { b.className = 'chap'; b.innerHTML = `<span class="chap-t">${fmt(t)}</span><span><span class="block font-display text-sm font-bold text-ink">${title}</span><span class="block text-xs text-muted">${desc}</span></span>`; }
    b.addEventListener('click', () => { if (kind === 'inline' && pv) { seek(pv, t); pv.scrollIntoView({ behavior: 'smooth', block: 'center' }); } else if (vidM.classList.contains('open')) seek(mv, t); else openVideo(t); });
    box.appendChild(b);
  });
});

/* ---------- forms ---------- */
const MSG = {
  login: 'Login is not connected yet. Please contact support at ' + CFG.email + ' for access.',
  signup: 'Thank you! Your account request is received. Our team will contact you shortly to help with onboarding.',
  demo: 'Thank you! Your demo request is received. Our solutions team will confirm a time by email.',
  subscribe: 'Subscribed! Watch your inbox for product news.'
};
const URLS = { login: CFG.loginUrl, signup: CFG.signupUrl, demo: CFG.demoUrl, subscribe: CFG.subscribeUrl };
$$('form[data-form]').forEach(f => f.addEventListener('submit', async e => {
  e.preventDefault();
  const k = f.dataset.form, out = f.parentElement.querySelector('.form-msg') || f.querySelector('.form-msg');
  const show = t => { if (out) { out.textContent = t; out.classList.remove('hidden'); } };
  const data = Object.fromEntries(new FormData(f));
  if (URLS[k]) {
    try {
      const r = await fetch(URLS[k], { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (k === 'login' && r.ok) { const j = await r.json().catch(() => ({})); location.href = j.redirect || URLS[k]; return; }
      if (!r.ok) throw 0;
    } catch (err) { show('Sorry, something went wrong. Please try again or email ' + CFG.email + '.'); return; }
  }
  show(MSG[k]); if (k !== 'login') f.reset();
}));
const ps = $('#planSel'), pp = new URLSearchParams(location.search).get('plan');
if (ps && pp) ps.value = pp;
$$('[data-email]').forEach(a => { a.href = 'mailto:' + CFG.email; a.textContent = CFG.email; });

/* ---------- chatbot ---------- */
const chat = $('#chat'), log = $('#chatLog'), quick = $('#chatQuick');
const say = (h, who) => { const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = h; log.appendChild(d); log.scrollTop = log.scrollHeight; };
let greeted = false;
$('#chatClose')?.addEventListener('click', () => chat.classList.remove('open'));
$('#chatBtn')?.addEventListener('click', () => {
  chat.classList.toggle('open');
  if (!greeted) { greeted = true; say('Hi! I am the Kunash assistant. Ask me about plans, the demo or any module.', 'bot'); ['Pricing', 'Book a demo', 'Watch video', 'Inventory', 'Contact'].forEach(q => { const b = document.createElement('button'); b.className = 'qbtn'; b.textContent = q; b.onclick = () => ask(q); quick.appendChild(b); }); }
});
function ask(q) {
  say(q.replace(/</g, '&lt;'), 'me');
  const t = q.toLowerCase();
  let hit = null, best = 0;
  KB.forEach(x => { const s = x.k.filter(w => t.includes(w)).length; if (s > best) { best = s; hit = x; } });
  setTimeout(() => {
    if (hit) { say(hit.a, 'bot'); if (hit.act === 'video') openVideo(0); }
    else say('I am not sure about that one. You can <a href="about.html#contact">send an enquiry</a>, message us on <a href="https://wa.me/' + CFG.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a> or email <a href="mailto:' + CFG.email + '">' + CFG.email + '</a>.', 'bot');
  }, 450);
}
$('#chatForm')?.addEventListener('submit', e => { e.preventDefault(); const i = $('#chatInput'); if (i.value.trim()) { ask(i.value.trim()); i.value = ''; } });


/* ---------- header shadow ---------- */
const hdr = $('#siteHeader');
const onScroll = () => hdr?.classList.toggle('shadow-md', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- services dropdown: close after a click, reopen on next hover ---------- */
$$('.nav-item').forEach(ni => {
  $$('.drop-item', ni).forEach(a => a.addEventListener('click', () => ni.classList.add('dd-closed')));
  ni.addEventListener('mouseleave', () => ni.classList.remove('dd-closed'));
});

/* ---------- sell / buy flow strips: steps light up one after another ---------- */
$$('.flow-row').forEach((row, ri) => {
  const steps = $$('.flow-step', row); let i = -1;
  const tick = () => {
    i = (i + 1) % (steps.length + 2);
    steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('done', k < i); });
  };
  setTimeout(() => { tick(); setInterval(tick, 1100); }, ri * 600);
});

/* ---------- product tour: a cursor clicks through the screens ---------- */
const tb = $('#tourBox');
if (tb) {
  const tabs = $$('.tour-tab', tb), shots = $$('.tour-shot', tb), view = $('#tourView'), cur = $('#tourCursor');
  const cap = $('#tourCap'), url = $('#tourUrl'), dur = +tb.dataset.dur || 5000;
  tb.style.setProperty('--dur', dur + 'ms');
  let idx = 0, timer = null, started = false, visible = false;
  const rel = (el, box) => { const a = el.getBoundingClientRect(), b = box.getBoundingClientRect(); return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2]; };
  const activate = i => {
    idx = i;
    tabs.forEach((t, k) => { t.classList.remove('on'); if (k === i) { void t.offsetWidth; t.classList.add('on'); } });
    shots.forEach((s, k) => s.classList.toggle('on', k === i));
    cap.textContent = shots[i].dataset.cap; url.textContent = shots[i].dataset.name;
  };
  const ripple = (x, y) => { const r = document.createElement('span'); r.className = 'ripple'; r.style.left = x - 7 + 'px'; r.style.top = y - 7 + 'px'; tb.appendChild(r); setTimeout(() => r.remove(), 650); };
  const moveTo = (x, y) => { cur.style.transform = `translate(${x}px, ${y}px)`; };
  const inView = () => { const v = view.getBoundingClientRect(), b = tb.getBoundingClientRect(); return [v.left - b.left + v.width * (.3 + Math.random() * .4), v.top - b.top + v.height * (.3 + Math.random() * .4)]; };
  const go = (i, clicked) => {
    clearTimeout(timer);
    if (window.innerWidth >= 1024 && !clicked) {
      cur.style.display = 'block';
      const [tx, ty] = rel(tabs[i], tb);
      moveTo(tx, ty);
      setTimeout(() => { ripple(tx, ty); activate(i); setTimeout(() => moveTo(...inView()), 500); }, 950);
    } else { cur.style.display = 'none'; activate(i); }
    timer = setTimeout(() => go((i + 1) % tabs.length), dur);
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => { go(i, true); }));
  const tio = new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible && !started) { started = true; cur.style.transition = 'none'; moveTo(...inView()); void cur.offsetWidth; cur.style.transition = ''; timer = setTimeout(() => go(1), dur); tabs[0].classList.add('on'); }
    if (!visible) clearTimeout(timer); else if (started) { clearTimeout(timer); timer = setTimeout(() => go((idx + 1) % tabs.length), 1200); }
  }), { threshold: .35 });
  tio.observe(tb);
}

/* ---------- live activity feed ---------- */
const feed = $('#feed');
if (feed) {
  const F = [
    ['file', 'Invoice INV-2042 created', 'Rs 54,280 for Mahalaxmi Traders'],
    ['wallet', 'Payment received', 'Rs 25,000 from ABC Traders'],
    ['box', 'Low stock alert', 'Binding wire, 140 left in Main Warehouse'],
    ['users', 'Lead moved to Proposal', 'Prime Solutions'],
    ['cart', 'PO-311 sent to vendor', 'Shree Steel, Rs 48,200'],
    ['truck', 'Challan DC-519 dispatched', 'Against SO-2212, Gaikwad Stores'],
    ['shield', 'Role updated', 'Accountant, changed by Admin']
  ];
  const ICO = {
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>'
  };
  let n = 0;
  const add = () => {
    const [ic, t, d] = F[n % F.length]; n++;
    const el = document.createElement('div'); el.className = 'feed-item flex items-center gap-3 rounded-lg bg-soft/70 p-2.5';
    el.innerHTML = `<span class="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-orange-500 text-white"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICO[ic]}</svg></span><span class="min-w-0"><span class="block truncate text-[13px] font-medium text-ink">${t}</span><span class="block truncate text-xs text-muted">${d}</span></span>`;
    feed.prepend(el); while (feed.children.length > 3) feed.lastElementChild.remove();
  };
  add(); add(); add();
  setInterval(add, 2400);
}


/* tabbed explorer (Services, Solutions) */
document.querySelectorAll('[data-ex]').forEach(ex => {
  const tabs = [...ex.querySelectorAll('[data-ex-tab]')], panels = [...ex.querySelectorAll('[data-ex-panel]')];
  const show = k => {
    tabs.forEach(t => t.classList.toggle('on', t.dataset.exTab === k));
    panels.forEach(p => p.classList.toggle('on', p.dataset.exPanel === k));
    ex.querySelectorAll('[data-ex-line]').forEach(l => l.classList.toggle('on', l.dataset.exLine === k));
  };
  if (ex.hasAttribute('data-ex-hover') && matchMedia('(hover: hover)').matches) tabs.forEach(t => t.addEventListener('mouseenter', () => show(t.dataset.exTab)));
  tabs.forEach(t => t.addEventListener('click', () => { show(t.dataset.exTab); try { history.replaceState(null, '', '#' + t.dataset.exTab); } catch (e) {} }));
  const fromHash = () => {
    const k = location.hash.slice(1);
    if (k && tabs.some(t => t.dataset.exTab === k)) { show(k); ex.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  };
  fromHash(); addEventListener('hashchange', fromHash);
});
