/* Home: Complete Business Management diagrams */
(() => {
  const root = document.querySelector('#inside .hm-ex');
  if (!root) return;

  const colors = ['#f26b12', '#1f7a5c', '#1d3b6e', '#d98a1f'];
  const tabs = root.querySelector('.hm-tabs');
  const buttons = [...tabs.querySelectorAll('button')];
  const panels = [...root.querySelectorAll('.hm-pan')];
  const path = (d, color, delay) => `<path d="${d}" stroke="${color}" pathLength="1" style="--d:${delay}s"/>`;
  const glow = (d, delay) => `<path class="glow" d="${d}" pathLength="1" style="--d:${delay}s"/>`;
  const svg = cls => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    el.setAttribute('class', cls);
    el.setAttribute('aria-hidden', 'true');
    return el;
  };

  /* Wave that passes under, over, under, over the four circles */
  const wire = tabs.appendChild(svg('hm-wire'));
  const drawWire = () => {
    const width = tabs.clientWidth, half = width / 8, y = 108;
    const ry = width < 600 ? 40 : 48;
    let wave = `M0 ${y}`;
    const arc = i => `A${half} ${ry} 0 0 ${i % 2} ${(i + 1) * half * 2} ${y}`;
    wire.innerHTML = colors.map((color, i) => {
      const x = i * half * 2;
      wave += arc(i);
      return path(`M${x} ${y}${arc(i)}`, color, i * 0.5);
    }).join('')
      + glow(wave, 2.4)
      + `<circle class="tip" cx="0" cy="${y}" r="5" fill="#fff" stroke="${colors[0]}" stroke-width="3"/>`
      + `<path class="tip" d="M${width - 7} ${y + 2}L${width} ${y - 9}L${width + 7} ${y + 2}Z" style="fill:${colors[3]};stroke:none;animation-name:fl-fade"/>`;
  };

  /* Main circle and one line per card; works for any number of cards */
  const max = Math.max(...panels.map(p => p.querySelectorAll('li').length));
  const drawPanel = panel => {
    const width = panel.clientWidth;
    if (!width) return;
    const small = width < 430;
    const cards = [...panel.querySelectorAll('li')];
    const circle = small ? 62 : 100, gap = small ? 6 : 10, radius = small ? 12 : 26;
    const slope = 0.28, row = 78, height = 66;
    const top = 10 + (max - cards.length) * row / 2;
    const bottom = 10 + (max - 1) * row + 24;
    const firstX = circle / 2 + (cards.length - 1) / 2 * gap;
    const centerX = firstX + radius;
    const firstLeft = centerX + radius + (bottom - top) * slope;
    const cardWidth = width - firstLeft - 8;

    const lines = cards.map((card, i) => {
      const color = colors[i % colors.length];
      const r = radius + i * gap, x = firstX - i * gap, endX = centerX + r;
      const y = top + i * row, left = firstLeft - i * (row * slope - gap);
      card.style.cssText = `left:${left}px;top:${y}px;width:${cardWidth}px;--d:${0.35 + i * 0.18}s`;
      card.firstElementChild.style.setProperty('--t', color);
      card.querySelector('b').dataset.n = i + 1;
      const d = `M${x} ${circle / 2}V${bottom}A${r} ${r} 0 0 0 ${endX} ${bottom}`
        + `L${left + 9} ${y + 8}Q${left + 11.5} ${y} ${left + 24} ${y}H${left + cardWidth}`;
      return path(d, color, i * 0.18) + glow(d, 1 + i * 0.4);
    });

    panel.style.setProperty('--m', circle + 'px');
    panel.querySelector('ul').style.height = bottom + radius + (max - 1) * gap + 6 + 'px';
    panel.querySelector('.hm-lines').innerHTML = lines.join('');
  };

  panels.forEach(panel => {
    const tab = buttons.find(b => b.dataset.g === panel.dataset.p);
    const main = document.createElement('div');
    main.className = 'hm-main';
    main.setAttribute('aria-hidden', 'true');
    main.append(tab.querySelector('svg').cloneNode(true), tab.querySelector('b').textContent);
    panel.append(svg('hm-lines'), main);
  });

  const draw = () => { drawWire(); panels.forEach(drawPanel); };
  buttons.forEach(b => b.addEventListener('click', () => drawPanel(panels.find(p => p.dataset.p === b.dataset.g))));

  /* Replay the screen entrance whenever a card changes it */
  const view = document.querySelector('#exView');
  root.addEventListener('click', ({ target }) => {
    if (!target.closest('.hm-pan button, .hm-tabs button')) return;
    const screen = [...view.children].find(el => !el.hidden);
    screen.classList.remove('swap');
    void screen.offsetWidth;
    screen.classList.add('swap');
  });

  let lastWidth = 0;
  new ResizeObserver(() => {
    if (root.clientWidth !== lastWidth) { lastWidth = root.clientWidth; draw(); }
  }).observe(root);

  /* Start the line animation when the section scrolls into view */
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    draw();
    tabs.parentElement.classList.add('go');
    observer.disconnect();
  }, { threshold: 0.2 }).observe(tabs);
})();
