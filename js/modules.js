/* Product page: start the module map animation when it scrolls into view */
(() => {
  const stage = document.querySelector('.hex-stage');
  if (!stage) return;
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    stage.classList.add('go');
    observer.disconnect();
  }, { threshold: 0.2 }).observe(stage);
})();
