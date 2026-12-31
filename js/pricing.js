// Pricing page: billing switch and the four-product showcase. All product figures are sample data.
(() => {
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  all('.period').forEach(b => b.onclick = () => {
    const yearly = b.dataset.period === 'yearly';
    all('.period').forEach(x => x.setAttribute('aria-pressed', x === b));
    all('.pm').forEach(e => e.classList.toggle('hidden', yearly));
    all('.pa').forEach(e => e.classList.toggle('hidden', !yearly));
  });

  const PRODUCTS = {
    scraper: { name: 'Lead Scraper', price: '₹799', badge: 'Most Used Add-on', win: 'New contacts',
      desc: 'Find verified leads from Google, Maps & LinkedIn in seconds. Export, enrich and connect directly to your pipeline.',
      chips: ['Google & Maps Data', 'Verified Emails', '1-Click Data Export'],
      points: ['Unlimited Searches', 'Real-time Verified Contacts', 'City, Keyword & Industry Filters', 'Direct Integration with Lead Management'],
      rows: [['Aarav Sharma', 'Textile trader, Pune', 'Verified'], ['Priya Mehta', 'Hardware store, Surat', 'Verified'], ['Rohan Patil', 'Caterer, Nashik', 'New'], ['Sneha Iyer', 'Clinic, Chennai', 'New']],
      more: ['Bulk search by city', 'Duplicate removal', 'CSV and Excel export', 'Saved search lists'] },
    leads: { name: 'Lead Management', price: '₹699', badge: 'For sales teams', win: 'Pipeline',
      desc: 'Capture every enquiry, assign it to the right person and follow up on time, so fewer deals slip away.',
      chips: ['Auto Assignment', 'Follow-up Alerts', 'Stage Tracking'],
      points: ['All enquiries in one list', 'Follow-up reminders', 'Pipeline stages you can edit', 'Team performance reports'],
      rows: [['Kiran Joshi', 'Quotation sent', 'Hot'], ['Fatima Shaikh', 'Call today', 'Warm'], ['Vikram Rao', 'Meeting fixed', 'Hot'], ['Neha Gupta', 'First contact', 'New']],
      more: ['Web form capture', 'Lead source report', 'Notes and call log', 'Bulk import'] },
    hrms: { name: 'HRMS', price: '₹1,299', badge: 'For HR teams', win: 'Today',
      desc: 'Attendance, leave and salary slips in one place, so month-end payroll takes less effort.',
      chips: ['Attendance', 'Leave Requests', 'Salary Slips'],
      points: ['Daily attendance records', 'Leave apply and approve', 'Payroll with salary slips', 'Employee documents'],
      rows: [['Amit Kulkarni', 'In at 9:32', 'Present'], ['Pooja Nair', 'Casual leave', 'Leave'], ['Sameer Khan', 'In at 9:45', 'Present'], ['Divya Shah', 'Work from home', 'Present']],
      more: ['Holiday calendar', 'Shift planning', 'Employee self-service', 'Payroll reports'] },
    crm: { name: 'CRM', price: '₹999', badge: 'For growing firms', win: 'Customers',
      desc: 'Keep each customer’s calls, deals and tasks together, so anyone on the team knows what happens next.',
      chips: ['Customer History', 'Deal Tracking', 'Task Reminders'],
      points: ['One record per customer', 'Deals with expected value', 'Tasks and reminders', 'Sales dashboard'],
      rows: [['Shree Traders', 'Deal ₹85,000', 'Open'], ['Om Industries', 'Renewal due', 'Due'], ['Galaxy Foods', 'Deal ₹1,20,000', 'Won'], ['Nova Interiors', 'Support call', 'Open']],
      more: ['Contact management', 'Activity timeline', 'Custom fields', 'Role-based access'] }
  };
  const tick = '<span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-[11px] text-white">✓</span>';
  const item = t => `<li class="flex items-center gap-3">${tick}<span>${t}</span></li>`;
  const tabs = all('.tab');
  const show = tab => {
    const p = PRODUCTS[tab.dataset.product];
    tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
    const site = $('#soSite'), key = tab.dataset.product, url = window.PRODUCT_LINKS?.[key];
    site.href = url || '#more'; site.onclick = url ? null : e => e.preventDefault(); if (url) { site.target = '_blank'; site.rel = 'noopener'; } else site.removeAttribute('target');
    $('#soIcon').innerHTML = tab.querySelector('svg').outerHTML.replace('h-4 w-4', 'h-7 w-7');
    ['name', 'desc', 'price', 'badge'].forEach(k => $('#so' + k[0].toUpperCase() + k.slice(1)).textContent = p[k]);
    $('#soWin').textContent = p.win;
    $('#soChips').innerHTML = p.chips.map(c => `<li class="rounded-lg bg-white px-3 py-2 text-xs font-medium text-navy shadow-soft">${c}</li>`).join('');
    $('#soPoints').innerHTML = p.points.map(item).join('');
    $('#soRows').innerHTML = p.rows.map(([n, d, s], i) => `<li style="--i:${i}"><i>${n[0]}</i><span><b>${n}</b><small>${d}</small></span><em>${s}</em></li>`).join('');
    const at = tabs.indexOf(tab);
    $('#soChart').innerHTML = [30, 52, 42, 70, 100].map((h, i) => `<i style="--i:${i};height:${i < 4 ? Math.min(90, h + at * 6) : h}%"></i>`).join('');
    $('#soAllTitle').textContent = p.name + ': all features';
    $('#soList').innerHTML = p.points.concat(p.more).map(item).join('');
  };
  tabs.forEach(t => t.onclick = () => show(t));
  show(tabs[0]);
  // Cards lie tilted at first, then stand up once the panel is on screen.
  const panel = $('#soPanel');
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { setTimeout(() => panel.classList.add('up'), 600); o.disconnect(); }
  }, { threshold: .35 }).observe(panel);
  $('#soMore').onclick = e => e.currentTarget.setAttribute('aria-expanded', !$('#soAll').classList.toggle('hidden'));
})();

// Middle plan card: rotates front to back, holds while hovered or focused.
(() => {
  const card = document.querySelector('#plans .pr-grid > article.pop');
  if (!card) return;
  const inner = document.createElement('div'), front = document.createElement('div');
  inner.className = 'flip-in'; front.className = 'face front';
  front.append(...[...card.children].filter(c => !c.classList.contains('absolute')));
  const back = front.cloneNode(true);
  back.className = 'face back';
  const extra = document.createElement('ul');
  extra.className = 'all-plans space-y-3 text-left text-sm';
  document.querySelectorAll('#plans ul.mt-9 li').forEach(li => {
    const item = document.createElement('li');
    item.className = 'flex items-start gap-2.5';
    item.textContent = li.textContent.trim();
    extra.append(item);
  });
  back.querySelector('a').before(extra);
  inner.append(front, back);
  card.append(inner);
  card.classList.add('flip');

  // Turns without a break; on hover it settles on the nearest readable side.
  let angle = 0, held = false, last = 0;
  const draw = () => {
    inner.style.transform = `rotateY(${angle}deg)`;
    back.inert = Math.cos(angle * Math.PI / 180) > 0;
    front.inert = !back.inert;
  };
  card.onmouseenter = card.onfocusin = () => { held = true; };
  card.onmouseleave = card.onfocusout = () => { held = false; };
  draw();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const spin = now => {
    const dt = Math.min(now - (last || now), 50);
    last = now;
    if (held) {
      const side = Math.round(angle / 180) * 180;
      angle = Math.abs(side - angle) < .5 ? side : angle + (side - angle) * Math.min(dt / 120, 1);
    }
    else angle += dt * 0.045;
    draw();
    requestAnimationFrame(spin);
  };
  requestAnimationFrame(spin);
})();
