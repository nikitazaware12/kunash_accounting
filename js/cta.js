// Call-to-action: same design on every page, content changes per page. Edit the content in PAGES.
(() => {
  const PAGES = {
    "index": {
      "k": "Your next evening at work",
      "t": "Grow your business",
      "em": "with smarter accounting.",
      "p": "See Kunash Accounting with your own items and bills in a free walkthrough.",
      "btn": "Book a free demo",
      "link": [
        "pricing.html",
        "View plans and pricing"
      ],
      "steps": [
        [
          "Bills made",
          "GST invoices sent to customers"
        ],
        [
          "Payments matched",
          "Received and pending, clearly split"
        ],
        [
          "Stock updated",
          "Low items flagged for reorder"
        ],
        [
          "Day closed",
          "Reports ready for tomorrow"
        ]
      ]
    },
    "services": {
      "k": "From quote to payment",
      "t": "See your billing run",
      "em": "on Kunash Accounting.",
      "p": "Bring a few items and a customer name. We will make an invoice together.",
      "btn": "Book a walkthrough",
      "link": [
        "pricing.html",
        "View plans and pricing"
      ],
      "steps": [
        [
          "Quotation shared",
          "Send your price to the customer"
        ],
        [
          "Order confirmed",
          "Turn it into a sales order"
        ],
        [
          "Goods dispatched",
          "Delivery challan linked to the order"
        ],
        [
          "Payment recorded",
          "Know what is still pending"
        ]
      ]
    },
    "features": {
      "k": "Start where you need it",
      "t": "Which feature",
      "em": "do you need first?",
      "p": "Tell us, and the demo starts there.",
      "btn": "Show me in a demo",
      "link": [
        "pricing.html",
        "View plans and pricing"
      ],
      "steps": [
        [
          "Dashboard",
          "Sales, receivables and stock at a glance"
        ],
        [
          "Reports",
          "Filter by date, client or item"
        ],
        [
          "Users and roles",
          "Decide who can see and change what"
        ],
        [
          "Audit logs",
          "Check who changed an entry"
        ]
      ]
    },
    "pricing": {
      "k": "Choosing a plan",
      "t": "Not sure which",
      "em": "plan fits you?",
      "p": "Tell us your team size and what you bill. We will suggest one.",
      "btn": "Help me choose",
      "link": [
        "about.html#contact",
        "Contact our team"
      ],
      "steps": [
        [
          "Share your team size",
          "How many people will use it"
        ],
        [
          "Tell us what you bill",
          "Products, services or both"
        ],
        [
          "See it in a demo",
          "With your own items"
        ],
        [
          "Pick your plan",
          "Choose what suits your business"
        ]
      ]
    },
    "solutions": {
      "k": "Built around your trade",
      "t": "Run your kind of business",
      "em": "on Kunash Accounting.",
      "p": "We set up the demo around your industry.",
      "btn": "Book an industry demo",
      "link": [
        "pricing.html",
        "View plans and pricing"
      ],
      "steps": [
        [
          "Pick your industry",
          "Retail, manufacturing, trading and more"
        ],
        [
          "Share your daily work",
          "Billing, stock and purchases"
        ],
        [
          "Watch your workflow",
          "Shown step by step"
        ],
        [
          "Ask your questions",
          "Get clear answers in the session"
        ]
      ]
    },
    "about": {
      "k": "Talk to our team",
      "t": "Let’s talk about",
      "em": "your business.",
      "p": "Questions about setup, data or plans are welcome.",
      "btn": "Book a demo",
      "link": [
        "mailto:hello@kunashaccounting.com",
        "hello@kunashaccounting.com"
      ],
      "steps": [
        [
          "Send your question",
          "Use the form or email us"
        ],
        [
          "Tell us about your work",
          "What you sell and how you bill"
        ],
        [
          "See a walkthrough",
          "Focused on your needs"
        ],
        [
          "Plan your setup",
          "Organisation, items and users"
        ]
      ]
    },
    "resources": {
      "k": "Learned enough to try?",
      "t": "Put it into practice",
      "em": "with your own data.",
      "p": "See the steps you read about, shown live in Kunash Accounting.",
      "btn": "Book a free demo",
      "link": [
        "pricing.html",
        "View plans and pricing"
      ],
      "steps": [
        [
          "Read a guide",
          "Pick the topic you need"
        ],
        [
          "Note your questions",
          "What is unclear in your process"
        ],
        [
          "Join a demo",
          "See the screens live"
        ],
        [
          "Get started",
          "Add your items and customers"
        ]
      ]
    },
    "software": {
      "k": "See the software live",
      "t": "Bills, stock and accounts",
      "em": "in one place.",
      "p": "Take a free walkthrough of Kunash Accounting with your own items.",
      "btn": "Book a free demo",
      "link": [
        "pricing.html",
        "View plans and pricing"
      ],
      "steps": [
        [
          "Set up organisation",
          "Profile and document numbering"
        ],
        [
          "Add your items",
          "Products and stock"
        ],
        [
          "Raise an invoice",
          "For your customer"
        ],
        [
          "Review reports",
          "See how the business is doing"
        ]
      ]
    }
  };
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const c = PAGES[page] || PAGES.index;
  const steps = c.steps.map(([title, note], i) => `<li style="--d:${i}"><i>✓</i><span><b>${title}</b><small>${note}</small></span></li>`).join('');
  const html = `<section class="fin"><div class="fin-in reveal"><div><p class="fin-k">${c.k}</p><h2 class="font-display">${c.t} <em>${c.em}</em></h2><p>${c.p}</p><div class="fin-act"><button type="button" class="fin-main" data-open-demo>${c.btn} →</button><button type="button" class="fin-play" data-open-video>▶ Watch the demo</button><a class="fin-play" href="about.html#contact">Start free trial</a></div><a href="${c.link[0]}">${c.link[1]}</a></div><ol class="fin-list">${steps}</ol></div></section>`;
  document.querySelectorAll('[data-cta]').forEach(el => { el.outerHTML = html; });
})();
