/* Desktop menu: orange curve that rises around the current / hovered item and glides between items. */
(() => {
  const nav = document.querySelector('.kn-nav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a.kn-link')];
  const page = location.pathname.split('/').pop() || 'index.html';
  const current = links.find(a => a.classList.contains('is-active')) || links.find(a => a.getAttribute('href') === page) || null;

  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
  const svg = make('svg', { class: 'kn-wave', 'aria-hidden': 'true' });
  const grad = make('linearGradient', { id: 'knLine', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, y2: 0 });
  [[0, '#f97316', 0], [.08, '#f97316', 1], [.6, '#ea580c', 1], [.9, '#fbbf24', 1], [1, '#fbbf24', 0]]
    .forEach(([offset, c, o]) => grad.appendChild(make('stop', { offset, 'stop-color': c, 'stop-opacity': o })));
  const fill = make('path', { fill: '#fffdfa' });
  const line = make('path', { fill: 'none', stroke: 'url(#knLine)', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  svg.append(grad, fill, line);
  nav.prepend(svg);

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let target = current, x = 0, w = 70, rise = 0, vx = 0, vw = 0, vr = 0, raf = 0, placed = false;

  const goal = () => {
    if (!target) return { x, w, rise: 0 };
    const r = target.getBoundingClientRect(), n = nav.getBoundingClientRect();
    return { x: r.left - n.left + r.width / 2, w: r.width, rise: 1 };
  };
  const draw = () => {
    const W = nav.clientWidth, H = nav.clientHeight;
    if (!W) return;
    const base = H - 6, top = base - (base - 2) * Math.max(0, rise);
    const l = x - w / 2, r = x + w / 2;
    const d = `M0 ${base}L${l - 16} ${base}C${l + 1} ${base} ${l - 3} ${top} ${l + 16} ${top}` +
      `L${r - 16} ${top}C${r + 3} ${top} ${r - 1} ${base} ${r + 16} ${base}L${W} ${base}`;
    grad.setAttribute('x2', W);
    line.setAttribute('d', d);
    fill.setAttribute('d', `${d}L${W} ${H}L0 ${H}Z`);
  };
  const step = () => {
    const g = goal();
    vx = (vx + (g.x - x) * .14) * .68; x += vx;
    vw = (vw + (g.w - w) * .14) * .68; w += vw;
    vr = (vr + (g.rise - rise) * .14) * .68; rise += vr;
    const done = Math.abs(g.x - x) + Math.abs(g.w - w) + Math.abs(g.rise - rise) * 50 + Math.abs(vx) < .3;
    if (done) ({ x, w, rise } = g);
    draw();
    raf = done ? 0 : requestAnimationFrame(step);
  };
  const snap = () => {
    cancelAnimationFrame(raf); raf = 0; vx = vw = vr = 0;
    if (!nav.clientWidth) return;
    ({ x, w, rise } = goal()); placed = true; draw();
  };
  const go = a => {
    target = a;
    links.forEach(l => l.classList.toggle('is-lit', l === a));
    if (calm.matches || !placed) return snap();
    if (rise < .05 && a) { const g = goal(); x = g.x; w = g.w; }
    if (!raf) raf = requestAnimationFrame(step);
  };

  links.forEach(a => {
    a.addEventListener('mouseenter', () => go(a));
    a.addEventListener('focus', () => go(a));
  });
  nav.addEventListener('mouseleave', () => go(current));
  nav.addEventListener('focusout', e => { if (!nav.contains(e.relatedTarget)) go(current); });
  new ResizeObserver(snap).observe(nav);
  document.fonts?.ready.then(snap);
  go(current);
})();

/* Run the first section's background up behind the header, without moving its content. */
(() => {
  const header = document.querySelector('#siteHeader');
  const hero = document.querySelector('main > :first-child');
  if (!header || !hero) return;
  const blend = () => {
    hero.style.marginTop = hero.style.paddingTop = hero.style.minHeight = '';
    const h = header.offsetHeight, css = getComputedStyle(hero), pad = parseFloat(css.paddingTop) || 0, min = parseFloat(css.minHeight) || 0;
    if (min) hero.style.setProperty('min-height', `${min + h}px`, 'important');
    hero.style.setProperty('margin-top', `${-h}px`, 'important');
    hero.style.setProperty('padding-top', `${pad + h}px`, 'important');
  };
  blend();
  addEventListener('resize', blend);
  addEventListener('load', blend);
})();
