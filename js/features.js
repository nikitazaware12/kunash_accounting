// Features page: scroll reveal, sticky category bar position and active category.
(() => {
  const page = document.querySelector('.feat-page'), header = document.getElementById('siteHeader');
  if (!page) return;
  const place = () => page.style.setProperty('--fp-top', (header ? header.offsetHeight : 0) + 'px');
  place(); addEventListener('resize', place); addEventListener('load', place);

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .08 });
  page.querySelectorAll('.fp-r').forEach(el => io.observe(el));

  const bar = page.querySelector('.fp-nav div'), links = [...bar.querySelectorAll('a')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const link = links.find(a => a.hash === '#' + e.target.id);
    link.classList.toggle('on', e.isIntersecting);
    if (e.isIntersecting) bar.scrollTo({ left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
  }), { rootMargin: '-45% 0px -54% 0px' });
  page.querySelectorAll('[data-cat]').forEach(s => spy.observe(s));
})();
