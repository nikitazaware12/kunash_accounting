// The one call-to-action used on every page. Edit it here.
(() => {
  const html = "<section class=\"fin\"><div class=\"fin-in reveal\"><div><p class=\"fin-k\">Your next evening at work</p><h2 class=\"font-display\">Close today\u2019s books <em>before you close the shop.</em></h2><p>See Kunash Accounting with your own items and bills in a free walkthrough.</p><div class=\"fin-act\"><button class=\"fin-main\" data-open-demo=\"\">Book a free demo \u2192</button><button class=\"fin-play\" data-open-video=\"\">\u25b6 Watch the demo</button><a class=\"fin-play\" href=\"about.html#contact\">Start free trial</a></div><a href=\"pricing.html\">View plans and pricing</a></div><ol class=\"fin-list\"><li style=\"--d:0\"><i>\u2713</i><span><b>Bills made</b><small>GST invoices sent to customers</small></span></li><li style=\"--d:1\"><i>\u2713</i><span><b>Payments matched</b><small>Received and pending, clearly split</small></span></li><li style=\"--d:2\"><i>\u2713</i><span><b>Stock updated</b><small>Low items flagged for reorder</small></span></li><li style=\"--d:3\"><i>\u2713</i><span><b>Day closed</b><small>Reports ready for tomorrow</small></span></li></ol></div></section>";
  document.querySelectorAll("[data-cta]").forEach(el => {
    const title = el.dataset.title;
    el.outerHTML = html;
    if (title) [...document.querySelectorAll(".fin h2")].pop().innerHTML = title;
  });
})();
