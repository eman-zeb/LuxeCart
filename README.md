# LuxeCart — Premium Multi-Category E-Commerce Boutique

![LuxeCart](images/fallback.svg)

> A complete, visually impressive, fully functional frontend-only e-commerce demonstration website built with pure HTML5, CSS3, and Vanilla JavaScript — ready for GitHub Pages deployment.

---

## Project Overview

**LuxeCart** is a curated lifestyle boutique featuring six refined shopping categories, 36 real products, full cart/wishlist/checkout functionality, dark mode, responsive design, and persistent browser storage — all with zero backend, zero frameworks, and zero paid APIs.

---

## Features

| Feature | Status |
|---|---|
| 36 curated products across 6 categories | ✅ Complete |
| Premium hero banner + trust strip | ✅ Complete |
| Category grid with counts | ✅ Complete |
| Bestsellers, New Arrivals, Special Offers | ✅ Complete |
| Product quick-view modal | ✅ Complete |
| Full product detail page | ✅ Complete |
| Search by name (live filtering) | ✅ Complete |
| Category filter sidebar | ✅ Complete |
| Price range filters | ✅ Complete |
| Sort: Price ↑↓, Rating, Newest, Featured | ✅ Complete |
| Add to Cart with stock validation | ✅ Complete |
| Slide-out cart drawer | ✅ Complete |
| Full cart page with quantity controls | ✅ Complete |
| Wishlist with move-to-cart | ✅ Complete |
| Demo checkout with form validation | ✅ Complete |
| Promo code LUXE10 (10% off) | ✅ Complete |
| Order confirmation page | ✅ Complete |
| My Orders with status simulation | ✅ Complete |
| Customer profile (browser-local) | ✅ Complete |
| Light ↔ Dark theme toggle | ✅ Complete |
| Responsive mobile navigation drawer | ✅ Complete |
| Toast notifications | ✅ Complete |
| Confirm dialogs before destructive actions | ✅ Complete |
| Empty state screens | ✅ Complete |
| Newsletter subscription (browser-local) | ✅ Complete |
| About, Contact, FAQ, Privacy, Terms pages | ✅ Complete |
| LocalStorage persistence (cart, wishlist, orders, profile, theme) | ✅ Complete |
| Fallback SVG for failed images | ✅ Complete |
| GitHub Pages compatible (all relative paths) | ✅ Complete |

---

## Technologies Used

- **HTML5** — Semantic markup, ARIA labels, accessible forms
- **CSS3** — Custom properties (design tokens), Grid, Flexbox, `backdrop-filter`, smooth transitions, light/dark themes
- **Vanilla JavaScript (ES6+)** — Modular IIFE pattern, event delegation, LocalStorage API
- **Google Fonts** — Cormorant Garamond (serif) + Plus Jakarta Sans (sans-serif)
- **Unsplash & Pexels** — Free-licence product photography

---

## Folder Structure

```
LuxeCart/
├── index.html          # Homepage (hero, categories, bestsellers, offers)
├── shop.html           # Catalog with filters, search, sorting
├── product.html        # Individual product detail page
├── cart.html           # Shopping cart management
├── wishlist.html       # Saved wishlist
├── checkout.html       # Demo checkout + order confirmation
├── orders.html         # Order history with status simulation
├── profile.html        # Browser-local customer profile
├── about.html          # Brand story & tech stack
├── contact.html        # Contact form + FAQ accordion
├── privacy.html        # Privacy policy
├── terms.html          # Terms & conditions
├── css/
│   ├── style.css       # Complete design system + all component styles
│   └── responsive.css  # Breakpoint overrides (1160px, 960px, 640px, 400px)
├── js/
│   ├── products.js     # 36-product catalogue & 6 categories
│   ├── storage.js      # Safe LocalStorage read/write layer
│   ├── cart.js         # Cart state, quantities, delivery calculation
│   ├── wishlist.js     # Wishlist toggle, move-to-cart
│   ├── checkout.js     # Form validation, demo order generation
│   └── app.js          # UI shell, page controllers, event delegation
├── images/
│   ├── fallback.svg    # SVG fallback for broken images
│   ├── hero-editorial.jpg
│   ├── promo-atelier.jpg
│   └── products/       # 36 product photos (fsh-01…ftw-06)
├── .gitignore
└── README.md
```

---

## Screenshots

> *After publishing to GitHub Pages, add screenshots here:*
> - `![Homepage](screenshots/homepage.png)`
> - `![Shop Catalog](screenshots/shop.png)`
> - `![Dark Mode](screenshots/dark-mode.png)`
> - `![Cart](screenshots/cart.png)`

---

## Running Locally

1. **Download or clone** this repository to your computer.
2. Open the `LuxeCart/` folder.
3. Double-click **`index.html`** — or right-click and **"Open with"** your browser (Chrome, Edge, Firefox).
4. No server, build step, or Node.js required.

> **Tip:** For the best experience with Google Fonts loading, use a modern browser with an active internet connection.

---

## Publishing on GitHub Pages

1. **Create a new repository** on your GitHub account (e.g., `luxecart`).
2. Upload all files from the `LuxeCart/` folder to the repository root.
3. Go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch**.
5. Choose **`main`** branch and **`/ (root)`** folder.
6. Click **Save**.
7. Wait ~60 seconds, then visit: `https://YOUR-USERNAME.github.io/luxecart/`

---

## Browser Storage Explanation

LuxeCart uses the **Web Storage API (`localStorage`)** to persist user data:

| Storage Key | Contents |
|---|---|
| `luxecart_cart_v1` | Array of `{id, qty}` objects |
| `luxecart_wishlist_v1` | Array of product ID strings |
| `luxecart_orders_v1` | Array of complete demo order objects |
| `luxecart_profile_v1` | Customer name, email, phone, address object |
| `luxecart_theme_v1` | `"light"` or `"dark"` |
| `luxecart_newsletter_v1` | Array of subscribed email strings |

**Important:** Each visitor's browser stores its own independent dataset. Data is not shared between devices or users.

---

## Demo Limitations

- No real products are sold; no physical fulfilment occurs
- No real payment is processed; no financial credentials are requested
- Order statuses (Processing, Shipped, Delivered) are simulated locally
- Cart/wishlist/orders data is stored only in this browser — clearing LocalStorage resets all data
- Product stock numbers are for demonstration purposes and do not represent real inventory
- Newsletter subscriptions are stored locally only — no external mailing list is contacted
- Contact form submissions are frontend-only confirmation messages

---

## Promo Code

Use **`LUXE10`** at demo checkout for a 10% discount simulation.

---

*Built with ♥ using HTML5, CSS3, and Vanilla JavaScript — no frameworks, no backend, no paid services.*
