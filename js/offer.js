/* About page: module cards that slide right to left, one open at a time */
(() => {
  const stage = document.querySelector('.of-stage');
  if (!stage) return;

  const row = stage.querySelector('.of-row');
  const cards = [...row.querySelectorAll('.of-card')];
  const layers = [cards, ...['.of-scene', '.of-chip', '.of-detail'].map(s => [...stage.querySelectorAll(s)])];
  const count = cards.length;
  let current = 0;
  let slots = [];

  const place = () => {
    const width = row.clientWidth;
    const small = width < 820;
    const size = small ? 60 : 100, gap = small ? 8 : 10, before = small ? 0 : 2;
    const open = small ? width - size - gap : Math.min(480, width - (count - 1) * (size + gap));
    const start = small ? 0 : (width - open - (count - 1) * (size + gap)) / 2 + before * (size + gap);

    cards.forEach((card, i) => {
      /* position relative to the open card, from -before to count-1-before */
      const slot = (i - current + count + before) % count - before;
      const x = slot <= 0 ? start + slot * (size + gap) : start + open + gap + (slot - 1) * (size + gap);
      /* a card wrapping from the left end to the right end moves without sliding back */
      const wraps = slots[i] !== undefined && slot - slots[i] > 1 && slot === count - 1 - before;
      card.classList.toggle('jump', wraps);
      card.style.left = `${x}px`;
      card.style.width = `${slot === 0 ? open : size}px`;
      if (wraps) requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('jump')));
      slots[i] = slot;
    });
  };

  const show = index => {
    current = index;
    layers.forEach(list => list.forEach((el, i) => el.classList.toggle('on', i === index)));
    place();
  };

  cards.forEach((card, i) => {
    card.addEventListener('focus', () => { if (card.matches(':focus-visible')) show(i); });
    /* The first click opens a card, a click on the open card follows its link */
    card.addEventListener('click', event => {
      if (card.classList.contains('on')) return;
      event.preventDefault();
      show(i);
    });
  });

  stage.addEventListener('pointerenter', () => stage.classList.add('hold'));
  stage.addEventListener('pointerleave', () => stage.classList.remove('hold'));
  stage.addEventListener('animationend', event => {
    if (event.animationName === 'of-ring') show((current + 1) % count);
  });

  /* soft light that follows the pointer, as on the login page */
  stage.addEventListener('pointermove', event => {
    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--mx', `${event.clientX - box.left}px`);
    stage.style.setProperty('--my', `${event.clientY - box.top}px`);
  });

  new ResizeObserver(place).observe(row);
  new IntersectionObserver(([entry]) => stage.classList.toggle('go', entry.isIntersecting), { threshold: 0.3 }).observe(stage);
})();
