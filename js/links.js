// Put each product's website address between the quotes, for example 'https://example.com'.
// While a link is empty, the button shows a short "coming soon" note.
window.PRODUCT_LINKS = {
  scraper: '',   // Lead Scraper
  leads: '',     // Lead Management
  hrms: '',      // HRMS
  crm: ''        // CRM
};
document.addEventListener('DOMContentLoaded', () => {
  let note, timer;
  const soon = () => {
    note ||= document.body.appendChild(Object.assign(document.createElement('p'), { role: 'status' }));
    note.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:90;margin:0;padding:10px 18px;border-radius:999px;background:#3b2416;color:#fff;font-size:14px;white-space:nowrap';
    note.textContent = 'Website link will be added soon';
    note.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { note.hidden = true; }, 2500);
  };
  document.querySelectorAll('[data-product-link]').forEach(a => {
    const url = window.PRODUCT_LINKS[a.dataset.productLink];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; return; }
    a.href = '#';
    a.addEventListener('click', e => { e.preventDefault(); soon(); });
  });
});
