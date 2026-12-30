// Put each product's website address between the quotes, for example 'https://example.com'.
// While a link is empty, the button opens the Book Demo page.
window.PRODUCT_LINKS = {
  scraper: '',   // Lead Scraper
  leads: '',     // Lead Management
  hrms: '',      // HRMS
  crm: ''        // CRM
};
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-product-link]').forEach(a => {
    const url = window.PRODUCT_LINKS[a.dataset.productLink];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  });
});
