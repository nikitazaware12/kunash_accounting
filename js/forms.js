// Password show/hide on login and register; calendar on the Book Demo page.
(() => {
  document.querySelectorAll('.pw-eye').forEach(b => b.onclick = () => {
    const i = b.parentElement.querySelector('input'), show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    b.setAttribute('aria-pressed', show); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });

  const d = new Date(), min = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  document.querySelectorAll('[data-future]').forEach(i => { i.min = min; i.onclick = () => i.showPicker?.(); });
  const want = new URLSearchParams(location.search).get('product'), sel = document.querySelector('#demoForm [name=product]');
  if (want && sel) sel.value = want;
})();
