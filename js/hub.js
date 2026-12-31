// Solutions hub: selects a product from a tile, button or menu link, and cycles until the visitor interacts.
(() => {
  const root = document.querySelector('.hx');
  if (!root) return;
  const order = ['accounting', 'scraper', 'leads', 'crm', 'hrms'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0, timer = 0;

  const show = key => {
    current = order.indexOf(key);
    root.querySelectorAll('[data-k]').forEach(el => el.classList.toggle('on', el.dataset.k === key));
    root.querySelectorAll('[data-w]').forEach(el => el.classList.toggle('on', el.dataset.w === key));
    root.querySelectorAll('[data-p]').forEach(el => { el.hidden = el.dataset.p !== key; });
  };
  const stop = () => { clearInterval(timer); timer = 0; };
  const fromHash = () => {
    const key = location.hash.slice(1);
    if (!order.includes(key)) return false;
    stop();
    show(key);
    return true;
  };

  root.querySelectorAll('[data-k]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); stop(); show(el.dataset.k); });
    el.addEventListener('mouseenter', () => { stop(); show(el.dataset.k); });
  });
  root.querySelector('[data-p]').parentElement.addEventListener('mouseenter', stop);
  addEventListener('hashchange', fromHash);

  if (calm) root.querySelectorAll('animateMotion').forEach(a => a.parentElement.remove());
  if (!fromHash()) {
    show('accounting');
    if (!calm) timer = setInterval(() => show(order[(current + 1) % order.length]), 3500);
  }
})();
