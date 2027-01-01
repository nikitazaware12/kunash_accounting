// Gentle 3D tilt of the login card following the mouse (desktop only).
(() => {
  const stage = document.querySelector('.lx-stage');
  if (!stage || !matchMedia('(hover: hover) and (min-width: 901px) and (prefers-reduced-motion: no-preference)').matches) return;
  const art = stage.querySelector('.lx-art');
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    if (art) art.style.transform = `translate(${x * 18}px, ${y * 14}px)`;
    stage.style.setProperty('--mx', `${e.clientX - r.left}px`);
    stage.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
  stage.addEventListener('pointerleave', () => { if (art) art.style.transform = ''; });
})();
