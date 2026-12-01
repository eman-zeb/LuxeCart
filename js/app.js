/**
 * LuxeCart — Shared UI Shell, Components & Page Controllers
 */
(function (global) {
  "use strict";

  const LC = global.LuxeCart;

  /* --------------------------------------------------------------------------
     BRAND LOGO & ICONS (Inline crisp SVG)
     -------------------------------------------------------------------------- */
  const BRAND_LOGO_SVG = `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="10" fill="#6B1D2F" stroke="#C8A253" stroke-width="1.5"/>
      <path d="M15 19H33L31.2 35.5C31 37 29.8 38 28.3 38H19.7C18.2 38 17 37 16.8 35.5L15 19Z" stroke="#FAF7F2" stroke-width="2" stroke-linejoin="round"/>
      <path d="M19 19V15.5C19 12.5 21.2 10.5 24 10.5C26.8 10.5 29 12.5 29 15.5V19" stroke="#DFBE76" stroke-width="2" stroke-linecap="round"/>
      <path d="M21.5 25V31.5H27" stroke="#DFBE76" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  const ICONS = {
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    heart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    heartFilled: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    bag: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    sun: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    orders: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    eye: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`
  };

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function currentPageName() {
    const path = global.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  /* --------------------------------------------------------------------------
     TOASTS & CONFIRMATION MODAL
     -------------------------------------------------------------------------- */
  function showToast(message, type) {
    let container = document.getElementById("lc-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "lc-toast-container";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type ? "toast-" + type : ""}`;
    toast.innerHTML = `
      <span>${escapeHTML(message)}</span>
      <button type="button" aria-label="Dismiss notification" style="color:inherit;opacity:0.75">${ICONS.close}</button>
    `;
    toast.querySelector("button").addEventListener("click", () => toast.remove());
    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 3600);
  }

  function showConfirm({ title, message, confirmLabel, onConfirm }) {
    let backdrop = document.getElementById("lc-confirm-modal");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "lc-confirm-modal";
      backdrop.className = "modal-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.innerHTML = `
        <div class="modal-box modal-box-sm">
          <button type="button" class="modal-close" data-confirm-cancel aria-label="Close dialog">${ICONS.close}</button>
          <h2 id="lc-confirm-title" style="font-family:var(--font-serif);font-size:1.55rem;margin-bottom:8px;"></h2>
          <p id="lc-confirm-msg" style="color:var(--lc-text-muted);font-size:0.94rem;margin-bottom:22px;"></p>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="button" class="btn btn-outline btn-sm" data-confirm-cancel>Cancel</button>
            <button type="button" class="btn btn-primary btn-sm" id="lc-confirm-ok">Confirm</button>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop || e.target.closest("[data-confirm-cancel]")) {
          backdrop.classList.remove("open");
        }
      });
    }

    document.getElementById("lc-confirm-title").textContent = title || "Confirm Action";
    document.getElementById("lc-confirm-msg").textContent = message || "Are you sure?";
    const okBtn = document.getElementById("lc-confirm-ok");
    okBtn.textContent = confirmLabel || "Confirm";

    const newOk = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newOk, okBtn);
    newOk.addEventListener("click", () => {
      backdrop.classList.remove("open");
      if (typeof onConfirm === "function") onConfirm();
    });

    backdrop.classList.add("open");
    newOk.focus();
  }

  /* --------------------------------------------------------------------------
     HEADER, FOOTER, DRAWERS & QUICK VIEW MODAL
     -------------------------------------------------------------------------- */
  function renderShell() {
    const page = currentPageName();
    const isActive = (target) => (page === target ? "active" : "");

    const headerMount = document.getElementById("site-header-mount");
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="announcement-bar">
          Complimentary Nationwide Delivery on Orders Over <strong>PKR 15,000</strong> &middot; Use Code <strong>LUXE10</strong> for 10% Off (Demo Storefront)
        </div>
        <header class="site-header">
          <div class="container header-inner">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="icon-btn mobile-menu-btn" id="lc-mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false">
                ${ICONS.menu}
              </button>
              <a href="index.html" class="brand-logo" aria-label="LuxeCart Home">
                ${BRAND_LOGO_SVG}
                <span class="brand-wordmark">
                  <span class="brand-name">Luxe<span>Cart</span></span>
                  <span class="brand-tagline">Curated Maison</span>
                </span>
              </a>
            </div>

            <nav class="main-nav" aria-label="Primary Navigation">
              <a href="index.html" class="nav-link ${isActive("index.html")}">Home</a>
              <a href="shop.html" class="nav-link ${isActive("shop.html")}">Shop</a>
              <a href="orders.html" class="nav-link ${isActive("orders.html")}">My Orders</a>
              <a href="about.html" class="nav-link ${isActive("about.html")}">About</a>
              <a href="contact.html" class="nav-link ${isActive("contact.html")}">Contact</a>
            </nav>

            <form class="header-search" id="lc-header-search-form" role="search">
              <label for="lc-header-search-input" class="sr-only">Search products</label>
              <input type="search" id="lc-header-search-input" placeholder="Search curated pieces..." autocomplete="off" />
              <button type="submit" aria-label="Submit search">${ICONS.search}</button>
            </form>

            <div class="header-actions">
              <button type="button" class="icon-btn" id="lc-theme-toggle" aria-label="Toggle dark mode" title="Toggle theme">
                <span id="lc-theme-icon">${ICONS.moon}</span>
              </button>
              <a href="profile.html" class="icon-btn" aria-label="Demo Customer Profile" title="Profile & Shipping Info">
                ${ICONS.user}
              </a>
              <a href="wishlist.html" class="icon-btn" aria-label="Wishlist" title="Saved Wishlist">
                ${ICONS.heart}
                <span class="icon-badge is-empty" id="lc-wishlist-count">0</span>
              </a>
              <button type="button" class="icon-btn" id="lc-cart-open" aria-label="Open shopping cart" title="Shopping Cart">
                ${ICONS.bag}
                <span class="icon-badge is-empty" id="lc-cart-count">0</span>
              </button>
            </div>
          </div>
        </header>

        <!-- Mobile Navigation Drawer -->
        <div class="mobile-drawer" id="lc-mobile-drawer" aria-hidden="true">
          <div class="drawer-backdrop" data-close-mobile></div>
          <div class="mobile-drawer-panel" role="dialog" aria-label="Mobile Navigation">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <a href="index.html" class="brand-logo">
                ${BRAND_LOGO_SVG}
                <span class="brand-wordmark">
                  <span class="brand-name">Luxe<span>Cart</span></span>
                </span>
              </a>
              <button type="button" class="icon-btn" data-close-mobile aria-label="Close menu">${ICONS.close}</button>
            </div>
            <form class="shop-search-inline" id="lc-mobile-search-form" role="search">
              <label for="lc-mobile-search-input" class="sr-only">Search catalog</label>
              <input type="search" id="lc-mobile-search-input" class="input-field" placeholder="Search products..." />
            </form>
            <nav class="mobile-nav-list" aria-label="Mobile Menu">
              <a href="index.html" class="${isActive("index.html")}">Home</a>
              <a href="shop.html" class="${isActive("shop.html")}">All Products</a>
              <a href="wishlist.html" class="${isActive("wishlist.html")}">Wishlist</a>
              <a href="cart.html" class="${isActive("cart.html")}">Shopping Cart</a>
              <a href="orders.html" class="${isActive("orders.html")}">My Orders (Demo)</a>
              <a href="profile.html" class="${isActive("profile.html")}">Customer Profile</a>
              <a href="about.html" class="${isActive("about.html")}">About LuxeCart</a>
              <a href="contact.html" class="${isActive("contact.html")}">Contact &amp; FAQ</a>
            </nav>
          </div>
        </div>

        <!-- Slide-Out Cart Drawer -->
        <div class="cart-drawer" id="lc-cart-drawer" aria-hidden="true">
          <div class="drawer-backdrop" data-close-cart></div>
          <aside class="cart-drawer-panel" role="dialog" aria-label="Shopping Cart">
            <div class="drawer-head">
              <h2>Your Cart</h2>
              <button type="button" class="icon-btn" data-close-cart aria-label="Close cart">${ICONS.close}</button>
            </div>
            <div class="drawer-body" id="lc-cart-drawer-body"></div>
            <div class="drawer-foot" id="lc-cart-drawer-foot"></div>
          </aside>
        </div>
      `;
    }

    const footerMount = document.getElementById("site-footer-mount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-brand">
                <a href="index.html" class="brand-logo" aria-label="LuxeCart">
                  ${BRAND_LOGO_SVG}
                  <span class="brand-wordmark">
                    <span class="brand-name" style="color:#FAF7F2;">Luxe<span style="color:#DFBE76;">Cart</span></span>
                    <span class="brand-tagline" style="color:#C8A253;">Curated Maison</span>
                  </span>
                </a>
                <p>A curated multi-category boutique blending timeless craftsmanship with modern convenience. Built as a frontend-only demonstration storefront using browser LocalStorage.</p>
              </div>

              <div class="footer-col">
                <h4>Categories</h4>
                <ul>
                  ${LC.CATEGORIES.map(
                    (c) => `<li><a href="shop.html?category=${encodeURIComponent(c.id)}">${escapeHTML(c.name)}</a></li>`
                  ).join("")}
                </ul>
              </div>

              <div class="footer-col">
                <h4>Client Services</h4>
                <ul>
                  <li><a href="profile.html">Demo Profile</a></li>
                  <li><a href="orders.html">My Orders</a></li>
                  <li><a href="wishlist.html">Saved Wishlist</a></li>
                  <li><a href="cart.html">Shopping Cart</a></li>
                  <li><a href="checkout.html">Demo Checkout</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Maison &amp; Legal</h4>
                <ul>
                  <li><a href="about.html">About Us</a></li>
                  <li><a href="contact.html">Contact &amp; FAQ</a></li>
                  <li><a href="privacy.html">Privacy Policy</a></li>
                  <li><a href="terms.html">Terms &amp; Conditions</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>&copy; ${new Date().getFullYear()} LuxeCart. Frontend Demonstration Project — All prices in PKR.</span>
              <span>Data persists locally in your browser via LocalStorage.</span>
            </div>
          </div>
        </footer>
      `;
    }

    // Ensure Quick-View Modal exists
    if (!document.getElementById("lc-quickview-modal")) {
      const qv = document.createElement("div");
      qv.id = "lc-quickview-modal";
      qv.className = "modal-backdrop";
      qv.setAttribute("role", "dialog");
      qv.setAttribute("aria-modal", "true");
      qv.setAttribute("aria-label", "Product Details");
      qv.innerHTML = `
        <div class="modal-box">
          <button type="button" class="modal-close" id="lc-qv-close" aria-label="Close product details">${ICONS.close}</button>
          <div id="lc-qv-content"></div>
        </div>
      `;
      document.body.appendChild(qv);
      qv.addEventListener("click", (e) => {
        if (e.target === qv || e.target.closest("#lc-qv-close")) {
          qv.classList.remove("open");
        }
      });
    }
  }

  function updateThemeIcon() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const iconEl = document.getElementById("lc-theme-icon");
    const btnEl = document.getElementById("lc-theme-toggle");
    if (iconEl) {
      iconEl.innerHTML = current === "dark" ? ICONS.sun : ICONS.moon;
    }
    if (btnEl) {
      btnEl.setAttribute("aria-label", current === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  function updateHeaderBadges() {
    const cartCount = LC.Cart.getCartCount();
    const wishCount = LC.Wishlist.getWishlistCount();

    const cartBadge = document.getElementById("lc-cart-count");
    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.classList.toggle("is-empty", cartCount === 0);
    }

    const wishBadge = document.getElementById("lc-wishlist-count");
    if (wishBadge) {
      wishBadge.textContent = String(wishCount);
      wishBadge.classList.toggle("is-empty", wishCount === 0);
    }
  }

  function openCartDrawer() {
    renderCartDrawer();
    const drawer = document.getElementById("lc-cart-drawer");
    if (drawer) {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    }
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("lc-cart-drawer");
    if (drawer) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
  }

  function renderCartDrawer() {
    const body = document.getElementById("lc-cart-drawer-body");
    const foot = document.getElementById("lc-cart-drawer-foot");
    if (!body || !foot) return;

    const summary = LC.Cart.getDetailedCart();
    if (!summary.items.length) {
      body.innerHTML = `
        <div class="empty-state" style="border:none;padding:36px 10px;">
          <div class="empty-state-icon">${ICONS.bag}</div>
          <h3>Your cart is empty</h3>
          <p>Explore our six curated collections and add your favourite pieces.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Explore Catalog</a>
        </div>
      `;
      foot.innerHTML = "";
      return;
    }

    body.innerHTML = summary.items
      .map(
        ({ product, qty, lineTotal }) => `
        <div class="cart-item-row" style="grid-template-columns:72px 1fr;gap:12px;">
          <a href="product.html?id=${encodeURIComponent(product.id)}" class="cart-item-img" style="width:72px;height:72px;">
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" onerror="this.onerror=null;this.src='images/fallback.svg';" />
          </a>
          <div>
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
              <a href="product.html?id=${encodeURIComponent(product.id)}" style="font-weight:600;font-size:0.9rem;line-height:1.3;">${escapeHTML(product.name)}</a>
              <button type="button" class="icon-btn" style="width:28px;height:28px;" data-cart-remove="${escapeHTML(product.id)}" aria-label="Remove ${escapeHTML(product.name)}">${ICONS.trash}</button>
            </div>
            <div style="font-size:0.8rem;color:var(--lc-text-muted);margin:3px 0 8px;">${LC.formatPKR(product.price)} &times; ${qty} = <strong>${LC.formatPKR(lineTotal)}</strong></div>
            <div class="qty-control" style="height:30px;">
              <button type="button" data-cart-dec="${escapeHTML(product.id)}" aria-label="Decrease quantity">&minus;</button>
              <span>${qty}</span>
              <button type="button" data-cart-inc="${escapeHTML(product.id)}" ${qty >= product.stock ? "disabled" : ""} aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    foot.innerHTML = `
      <div class="summary-row" style="padding:4px 0;">
        <span>Subtotal</span>
        <strong>${LC.formatPKR(summary.subtotal)}</strong>
      </div>
      <div class="summary-row" style="padding:4px 0;">
        <span>Delivery</span>
        <span>${summary.deliveryFee === 0 ? "Free" : LC.formatPKR(summary.deliveryFee)}</span>
      </div>
      <div class="summary-total" style="padding-top:10px;margin-top:6px;margin-bottom:14px;font-size:1.08rem;">
        <span>Estimated Total</span>
        <span>${LC.formatPKR(summary.total)}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <a href="cart.html" class="btn btn-outline btn-sm">View Cart</a>
        <a href="checkout.html" class="btn btn-primary btn-sm">Checkout</a>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     PRODUCT CARD & QUICK VIEW RENDERER
     -------------------------------------------------------------------------- */
  function stockLabelHTML(stock) {
    if (stock <= 0) return `<span class="product-stock stock-out">Out of Stock</span>`;
    if (stock <= 5) return `<span class="product-stock stock-low">Only ${stock} left in stock</span>`;
    return `<span class="product-stock stock-in">In Stock (${stock} available)</span>`;
  }

  function renderProductCard(product) {
    const wishlisted = LC.Wishlist.isWishlisted(product.id);
    const catName = LC.getCategoryName(product.category);
    const badgeClass =
      product.badge === "Bestseller"
        ? "badge-burgundy"
        : product.badge === "New"
        ? "badge-gold"
        : product.badge === "Offer"
        ? "badge-sale"
        : "badge-dark";

    return `
      <article class="product-card" data-product-id="${escapeHTML(product.id)}">
        <div class="product-media">
          <div class="product-badges">
            ${product.badge ? `<span class="badge ${badgeClass}">${escapeHTML(product.badge)}</span>` : ""}
          </div>
          <button type="button"
            class="product-wishlist-btn ${wishlisted ? "active" : ""}"
            data-toggle-wishlist="${escapeHTML(product.id)}"
            aria-label="${wishlisted ? "Remove from wishlist" : "Add to wishlist"}"
            aria-pressed="${wishlisted}">
            ${wishlisted ? ICONS.heartFilled : ICONS.heart}
          </button>
          <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHTML(product.name)}">
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.onerror=null;this.src='images/fallback.svg';" />
          </a>
        </div>

        <div class="product-body">
          <div class="product-meta-row">
            <span class="product-category-label">${escapeHTML(catName)}</span>
            <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
              <span class="star">&#9733;</span> ${product.rating.toFixed(1)}
            </span>
          </div>

          <h3 class="product-title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
          </h3>

          ${stockLabelHTML(product.stock)}

          <div class="product-price-row">
            <span class="product-price">${LC.formatPKR(product.price)}</span>
            ${product.oldPrice ? `<span class="product-old-price">${LC.formatPKR(product.oldPrice)}</span>` : ""}
          </div>

          <div class="product-actions">
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${escapeHTML(product.id)}" ${product.stock <= 0 ? "disabled" : ""}>
              Add to Cart
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-quick-view="${escapeHTML(product.id)}" title="Quick View Details" aria-label="View details for ${escapeHTML(product.name)}">
              ${ICONS.eye}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function openQuickView(productId) {
    const product = LC.getProductById(productId);
    const modal = document.getElementById("lc-quickview-modal");
    const content = document.getElementById("lc-qv-content");
    if (!product || !modal || !content) return;

    const wishlisted = LC.Wishlist.isWishlisted(product.id);
    const related = LC.PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
    let selectedQty = 1;

    content.innerHTML = `
      <div class="product-detail-layout" style="gap:28px;">
        <div class="detail-gallery">
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" onerror="this.onerror=null;this.src='images/fallback.svg';" />
        </div>
        <div class="detail-info">
          <span class="product-category-label">${escapeHTML(LC.getCategoryName(product.category))}</span>
          <h2 class="detail-title" style="font-size:1.9rem;">${escapeHTML(product.name)}</h2>
          <div style="display:flex;align-items:center;gap:14px;">
            <span class="product-rating"><span class="star">&#9733;</span> ${product.rating.toFixed(1)} (${product.reviews} reviews)</span>
            ${stockLabelHTML(product.stock)}
          </div>
          <div style="display:flex;align-items:baseline;gap:12px;">
            <span class="detail-price">${LC.formatPKR(product.price)}</span>
            ${product.oldPrice ? `<span class="product-old-price">${LC.formatPKR(product.oldPrice)}</span>` : ""}
          </div>
          <p style="color:var(--lc-text-muted);font-size:0.94rem;">${escapeHTML(product.description)}</p>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:6px;">
            <div class="qty-control" aria-label="Quantity selector">
              <button type="button" id="qv-qty-dec" aria-label="Decrease quantity">&minus;</button>
              <span id="qv-qty-val">1</span>
              <button type="button" id="qv-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="qv-add-cart" ${product.stock <= 0 ? "disabled" : ""}>Add to Cart</button>
            <button type="button" class="btn btn-outline" id="qv-toggle-wish">${wishlisted ? "Saved in Wishlist" : "Add to Wishlist"}</button>
          </div>

          <div style="padding-top:10px;border-top:1px solid var(--lc-border);display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.8rem;color:var(--lc-text-subtle);">SKU: ${escapeHTML(product.id)}</span>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="nav-link" style="font-weight:600;color:var(--lc-burgundy);">Open Full Product Page &rarr;</a>
          </div>
        </div>
      </div>
      ${
        related.length
          ? `
        <div style="margin-top:28px;padding-top:22px;border-top:1px solid var(--lc-border);">
          <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:14px;">Related in ${escapeHTML(LC.getCategoryName(product.category))}</h3>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
            ${related
              .map(
                (r) => `
              <a href="product.html?id=${encodeURIComponent(r.id)}" style="display:flex;gap:10px;align-items:center;padding:8px;border:1px solid var(--lc-border);border-radius:var(--radius-sm);">
                <img src="${escapeHTML(r.image)}" alt="${escapeHTML(r.name)}" style="width:52px;height:52px;object-fit:cover;border-radius:6px;" onerror="this.onerror=null;this.src='images/fallback.svg';" />
                <div style="min-width:0;">
                  <div style="font-size:0.82rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(r.name)}</div>
                  <div style="font-size:0.78rem;color:var(--lc-burgundy);font-weight:600;">${LC.formatPKR(r.price)}</div>
                </div>
              </a>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }
    `;

    const qtySpan = document.getElementById("qv-qty-val");
    document.getElementById("qv-qty-dec").addEventListener("click", () => {
      if (selectedQty > 1) {
        selectedQty--;
        qtySpan.textContent = String(selectedQty);
      }
    });
    document.getElementById("qv-qty-inc").addEventListener("click", () => {
      if (selectedQty < product.stock) {
        selectedQty++;
        qtySpan.textContent = String(selectedQty);
      } else {
        showToast(`Maximum stock (${product.stock}) reached.`, "error");
      }
    });
    document.getElementById("qv-add-cart").addEventListener("click", () => {
      const res = LC.Cart.addToCart(product.id, selectedQty);
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) {
        modal.classList.remove("open");
        openCartDrawer();
      }
    });
    document.getElementById("qv-toggle-wish").addEventListener("click", (e) => {
      const res = LC.Wishlist.toggleWishlist(product.id);
      e.currentTarget.textContent = res.added ? "Saved in Wishlist" : "Add to Wishlist";
      showToast(res.message, "success");
      refreshWishlistButtons();
    });

    modal.classList.add("open");
  }

  function refreshWishlistButtons() {
    document.querySelectorAll("[data-toggle-wishlist]").forEach((btn) => {
      const id = btn.getAttribute("data-toggle-wishlist");
      const active = LC.Wishlist.isWishlisted(id);
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.setAttribute("aria-label", active ? "Remove from wishlist" : "Add to wishlist");
      btn.innerHTML = active ? ICONS.heartFilled : ICONS.heart;
    });
  }

  /* --------------------------------------------------------------------------
     GLOBAL EVENT DELEGATION
     -------------------------------------------------------------------------- */
  function bindGlobalEvents() {
    // Theme toggle
    const themeBtn = document.getElementById("lc-theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = LC.Storage.setTheme(current === "dark" ? "light" : "dark");
        updateThemeIcon();
        showToast(`Switched to ${next} mode.`);
      });
    }

    // Header Search & Mobile Search
    const handleSearchSubmit = (inputId) => (e) => {
      e.preventDefault();
      const input = document.getElementById(inputId);
      const query = input ? input.value.trim() : "";
      global.location.href = query ? `shop.html?q=${encodeURIComponent(query)}` : "shop.html";
    };

    const headerSearch = document.getElementById("lc-header-search-form");
    if (headerSearch) headerSearch.addEventListener("submit", handleSearchSubmit("lc-header-search-input"));
    const mobileSearch = document.getElementById("lc-mobile-search-form");
    if (mobileSearch) mobileSearch.addEventListener("submit", handleSearchSubmit("lc-mobile-search-input"));

    // Mobile drawer
    const mobileDrawer = document.getElementById("lc-mobile-drawer");
    const mobileOpen = document.getElementById("lc-mobile-menu-open");
    if (mobileOpen && mobileDrawer) {
      mobileOpen.addEventListener("click", () => {
        mobileDrawer.classList.add("open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        mobileOpen.setAttribute("aria-expanded", "true");
      });
      mobileDrawer.addEventListener("click", (e) => {
        if (e.target.closest("[data-close-mobile]") || e.target.closest("a")) {
          mobileDrawer.classList.remove("open");
          mobileDrawer.setAttribute("aria-hidden", "true");
          mobileOpen.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Cart drawer open/close
    const cartOpenBtn = document.getElementById("lc-cart-open");
    if (cartOpenBtn) cartOpenBtn.addEventListener("click", openCartDrawer);
    const cartDrawer = document.getElementById("lc-cart-drawer");
    if (cartDrawer) {
      cartDrawer.addEventListener("click", (e) => {
        if (e.target.closest("[data-close-cart]")) closeCartDrawer();
      });
    }

    // Escape key closes modals/drawers
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCartDrawer();
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
        if (mobileDrawer) mobileDrawer.classList.remove("open");
      }
    });

    // Delegated clicks for product actions & cart drawer actions
    document.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-cart]");
      if (addBtn) {
        const id = addBtn.getAttribute("data-add-cart");
        const res = LC.Cart.addToCart(id, 1);
        showToast(res.message, res.ok ? "success" : "error");
        return;
      }

      const wishBtn = e.target.closest("[data-toggle-wishlist]");
      if (wishBtn) {
        const id = wishBtn.getAttribute("data-toggle-wishlist");
        const res = LC.Wishlist.toggleWishlist(id);
        refreshWishlistButtons();
        showToast(res.message, "success");
        return;
      }

      const qvBtn = e.target.closest("[data-quick-view]");
      if (qvBtn) {
        openQuickView(qvBtn.getAttribute("data-quick-view"));
        return;
      }

      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) {
        const res = LC.Cart.updateQuantity(incBtn.getAttribute("data-cart-inc"), 1, false);
        if (!res.ok) showToast(res.message, "error");
        return;
      }

      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) {
        const id = decBtn.getAttribute("data-cart-dec");
        const item = LC.Cart.getCart().find((i) => i.id === id);
        if (item && item.qty === 1) {
          showConfirm({
            title: "Remove Item?",
            message: "Reducing quantity to zero will remove this item from your cart.",
            confirmLabel: "Remove",
            onConfirm: () => {
              const res = LC.Cart.removeFromCart(id);
              showToast(res.message);
            }
          });
        } else {
          LC.Cart.updateQuantity(id, -1, false);
        }
        return;
      }

      const remBtn = e.target.closest("[data-cart-remove]");
      if (remBtn) {
        const id = remBtn.getAttribute("data-cart-remove");
        const prod = LC.getProductById(id);
        showConfirm({
          title: "Remove from Cart",
          message: `Remove ${prod ? prod.name : "this item"} from your shopping cart?`,
          confirmLabel: "Remove",
          onConfirm: () => {
            const res = LC.Cart.removeFromCart(id);
            showToast(res.message);
          }
        });
      }
    });

    // Listen to storage events
    global.addEventListener("luxecart:cart-updated", () => {
      updateHeaderBadges();
      renderCartDrawer();
      if (typeof LC._onCartUpdated === "function") LC._onCartUpdated();
    });

    global.addEventListener("luxecart:wishlist-updated", () => {
      updateHeaderBadges();
      refreshWishlistButtons();
      if (typeof LC._onWishlistUpdated === "function") LC._onWishlistUpdated();
    });
  }

  /* --------------------------------------------------------------------------
     PAGE CONTROLLERS
     -------------------------------------------------------------------------- */
  function initHomePage() {
    const catGrid = document.getElementById("home-categories-grid");
    if (catGrid) {
      catGrid.innerHTML = LC.CATEGORIES.map((c) => {
        const count = LC.PRODUCTS.filter((p) => p.category === c.id).length;
        return `
          <a href="shop.html?category=${encodeURIComponent(c.id)}" class="category-card">
            <div class="category-card-img">
              <img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name)}" loading="lazy" onerror="this.onerror=null;this.src='images/fallback.svg';" />
            </div>
            <div class="category-card-body">
              <h3>${escapeHTML(c.name)}</h3>
              <span>${count} Curated Pieces</span>
            </div>
          </a>
        `;
      }).join("");
    }

    const bestGrid = document.getElementById("home-bestsellers-grid");
    if (bestGrid) {
      const best = LC.PRODUCTS.filter((p) => p.bestseller).slice(0, 8);
      bestGrid.innerHTML = best.map(renderProductCard).join("");
    }

    const newGrid = document.getElementById("home-new-arrivals-grid");
    if (newGrid) {
      const arrivals = LC.PRODUCTS.filter((p) => p.newArrival).slice(0, 4);
      newGrid.innerHTML = arrivals.map(renderProductCard).join("");
    }

    const offersGrid = document.getElementById("home-offers-grid");
    if (offersGrid) {
      const offers = LC.PRODUCTS.filter((p) => p.offer).slice(0, 4);
      offersGrid.innerHTML = offers.map(renderProductCard).join("");
    }

    const newsForm = document.getElementById("newsletter-form");
    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletter-email");
        const errorEl = document.getElementById("newsletter-error");
        const val = emailInput.value.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
          errorEl.textContent = "Please enter a valid email address (e.g., name@domain.com).";
          emailInput.classList.add("input-error");
          return;
        }

        errorEl.textContent = "";
        emailInput.classList.remove("input-error");
        const added = LC.Storage.addNewsletterEmail(val);
        showToast(
          added
            ? "Thank you! Subscribed to LuxeCart seasonal previews (demo)."
            : "This email is already subscribed on this browser.",
          "success"
        );
        newsForm.reset();
      });
    }
  }

  function initShopPage() {
    const grid = document.getElementById("shop-products-grid");
    if (!grid) return;

    const params = new URLSearchParams(global.location.search);
    const state = {
      category: params.get("category") || "all",
      query: params.get("q") || "",
      minPrice: "",
      maxPrice: "",
      sort: params.get("sort") || "featured",
      offerOnly: params.get("offer") === "true",
      inStockOnly: false
    };

    const catContainer = document.getElementById("filter-categories");
    const searchInput = document.getElementById("shop-search-input");
    const minInput = document.getElementById("filter-min-price");
    const maxInput = document.getElementById("filter-max-price");
    const sortSelect = document.getElementById("shop-sort-select");
    const offerToggle = document.getElementById("filter-offer-only");
    const stockToggle = document.getElementById("filter-instock-only");
    const clearBtn = document.getElementById("filter-clear-btn");
    const countLabel = document.getElementById("shop-results-count");

    if (searchInput && state.query) searchInput.value = state.query;
    if (sortSelect) sortSelect.value = state.sort;
    if (offerToggle) offerToggle.checked = state.offerOnly;

    const headerSearchInput = document.getElementById("lc-header-search-input");
    if (headerSearchInput && state.query) headerSearchInput.value = state.query;

    function renderCategoryFilters() {
      if (!catContainer) return;
      const allBtn = `
        <button type="button" class="filter-cat-btn ${state.category === "all" ? "active" : ""}" data-cat="all">
          <span>All Categories</span>
          <span>${LC.PRODUCTS.length}</span>
        </button>
      `;
      const catBtns = LC.CATEGORIES.map((c) => {
        const count = LC.PRODUCTS.filter((p) => p.category === c.id).length;
        return `
          <button type="button" class="filter-cat-btn ${state.category === c.id ? "active" : ""}" data-cat="${escapeHTML(c.id)}">
            <span>${escapeHTML(c.name)}</span>
            <span>${count}</span>
          </button>
        `;
      }).join("");
      catContainer.innerHTML = allBtn + catBtns;
    }

    function applyFilters() {
      let list = LC.PRODUCTS.slice();

      if (state.category !== "all") {
        list = list.filter((p) => p.category === state.category);
      }
      if (state.query.trim()) {
        const q = state.query.trim().toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            LC.getCategoryName(p.category).toLowerCase().includes(q)
        );
      }
      const minP = parseFloat(state.minPrice);
      const maxP = parseFloat(state.maxPrice);
      if (!Number.isNaN(minP) && minP >= 0) {
        list = list.filter((p) => p.price >= minP);
      }
      if (!Number.isNaN(maxP) && maxP > 0) {
        list = list.filter((p) => p.price <= maxP);
      }
      if (state.offerOnly) {
        list = list.filter((p) => p.offer);
      }
      if (state.inStockOnly) {
        list = list.filter((p) => p.stock > 0);
      }

      switch (state.sort) {
        case "price-asc":
          list.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          list.sort((a, b) => b.price - a.price);
          break;
        case "rating-desc":
          list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
          break;
        case "newest":
          list.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
          break;
        default:
          list.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.bestseller) - Number(a.bestseller));
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} of ${LC.PRODUCTS.length} products`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <div class="empty-state-icon">${ICONS.search}</div>
            <h3>No matching products found</h3>
            <p>Try adjusting your search keywords, price range, or category selection.</p>
            <button type="button" class="btn btn-primary btn-sm" id="empty-reset-filters">Clear All Filters</button>
          </div>
        `;
        const resetEmpty = document.getElementById("empty-reset-filters");
        if (resetEmpty) resetEmpty.addEventListener("click", resetFilters);
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join("");
    }

    function resetFilters() {
      state.category = "all";
      state.query = "";
      state.minPrice = "";
      state.maxPrice = "";
      state.sort = "featured";
      state.offerOnly = false;
      state.inStockOnly = false;
      if (searchInput) searchInput.value = "";
      if (minInput) minInput.value = "";
      if (maxInput) maxInput.value = "";
      if (sortSelect) sortSelect.value = "featured";
      if (offerToggle) offerToggle.checked = false;
      if (stockToggle) stockToggle.checked = false;
      renderCategoryFilters();
      applyFilters();
      showToast("All catalog filters cleared.");
    }

    if (catContainer) {
      catContainer.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        state.category = btn.getAttribute("data-cat");
        renderCategoryFilters();
        applyFilters();
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        applyFilters();
      });
    }
    if (minInput) {
      minInput.addEventListener("input", () => {
        state.minPrice = minInput.value;
        applyFilters();
      });
    }
    if (maxInput) {
      maxInput.addEventListener("input", () => {
        state.maxPrice = maxInput.value;
        applyFilters();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        applyFilters();
      });
    }
    if (offerToggle) {
      offerToggle.addEventListener("change", () => {
        state.offerOnly = offerToggle.checked;
        applyFilters();
      });
    }
    if (stockToggle) {
      stockToggle.addEventListener("change", () => {
        state.inStockOnly = stockToggle.checked;
        applyFilters();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", resetFilters);
    }

    renderCategoryFilters();
    applyFilters();
  }

  function initProductPage() {
    const mount = document.getElementById("product-detail-mount");
    if (!mount) return;

    const params = new URLSearchParams(global.location.search);
    const id = params.get("id");
    const product = LC.getProductById(id) || LC.PRODUCTS[0];

    document.title = `${product.name} | LuxeCart`;
    const bcName = document.getElementById("product-bc-name");
    if (bcName) bcName.textContent = product.name;

    let qty = 1;
    const wishlisted = LC.Wishlist.isWishlisted(product.id);
    const catName = LC.getCategoryName(product.category);

    mount.innerHTML = `
      <div class="product-detail-layout">
        <div class="detail-gallery">
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" onerror="this.onerror=null;this.src='images/fallback.svg';" />
        </div>
        <div class="detail-info">
          <span class="section-eyebrow">${escapeHTML(catName)}</span>
          <h1 class="detail-title">${escapeHTML(product.name)}</h1>
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
            <span class="product-rating" style="font-size:0.92rem;"><span class="star">&#9733;</span> ${product.rating.toFixed(1)} (${product.reviews} verified reviews)</span>
            ${stockLabelHTML(product.stock)}
          </div>
          <div style="display:flex;align-items:baseline;gap:14px;">
            <span class="detail-price">${LC.formatPKR(product.price)}</span>
            ${product.oldPrice ? `<span class="product-old-price" style="font-size:1rem;">${LC.formatPKR(product.oldPrice)}</span>` : ""}
          </div>
          <p style="color:var(--lc-text-muted);font-size:1rem;line-height:1.7;">${escapeHTML(product.description)}</p>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:10px 0;">
            <div class="qty-control">
              <button type="button" id="pd-qty-dec" aria-label="Decrease quantity">&minus;</button>
              <span id="pd-qty-val">1</span>
              <button type="button" id="pd-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary btn-lg" id="pd-add-cart" ${product.stock <= 0 ? "disabled" : ""}>Add to Cart</button>
            <button type="button" class="btn btn-outline btn-lg" id="pd-toggle-wish">${wishlisted ? "Saved in Wishlist" : "Add to Wishlist"}</button>
          </div>

          <div class="detail-meta-box">
            <div><strong>Product ID:</strong> ${escapeHTML(product.id)}</div>
            <div><strong>Category:</strong> ${escapeHTML(catName)}</div>
            <div><strong>Delivery:</strong> Free over PKR 15,000</div>
            <div><strong>Storefront:</strong> Browser LocalStorage Demo</div>
          </div>
        </div>
      </div>
    `;

    const qtyEl = document.getElementById("pd-qty-val");
    document.getElementById("pd-qty-dec").addEventListener("click", () => {
      if (qty > 1) {
        qty--;
        qtyEl.textContent = String(qty);
      }
    });
    document.getElementById("pd-qty-inc").addEventListener("click", () => {
      if (qty < product.stock) {
        qty++;
        qtyEl.textContent = String(qty);
      } else {
        showToast(`Only ${product.stock} unit(s) available in demo stock.`, "error");
      }
    });
    document.getElementById("pd-add-cart").addEventListener("click", () => {
      const res = LC.Cart.addToCart(product.id, qty);
      showToast(res.message, res.ok ? "success" : "error");
    });
    document.getElementById("pd-toggle-wish").addEventListener("click", (e) => {
      const res = LC.Wishlist.toggleWishlist(product.id);
      e.currentTarget.textContent = res.added ? "Saved in Wishlist" : "Add to Wishlist";
      showToast(res.message, "success");
    });

    const relatedMount = document.getElementById("related-products-grid");
    if (relatedMount) {
      const related = LC.PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
      relatedMount.innerHTML = related.map(renderProductCard).join("");
    }
  }

  function initCartPage() {
    const mount = document.getElementById("cart-page-mount");
    if (!mount) return;

    function render() {
      const summary = LC.Cart.getDetailedCart();
      if (!summary.items.length) {
        mount.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">${ICONS.bag}</div>
            <h3>Your Shopping Cart is Empty</h3>
            <p>Browse our curated collections across Fashion, Electronics, Skincare, Home, Accessories, and Footwear.</p>
            <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
          </div>
        `;
        return;
      }

      const freeRemaining = Math.max(0, summary.freeDeliveryThreshold - summary.subtotal);
      mount.innerHTML = `
        <div class="cart-layout">
          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--lc-border);margin-bottom:6px;">
              <h2 style="font-family:var(--font-serif);font-size:1.65rem;">Cart Items (${summary.itemCount})</h2>
              <button type="button" class="btn btn-danger-outline btn-sm" id="cart-clear-all">Clear Cart</button>
            </div>
            ${summary.items
              .map(
                ({ product, qty, lineTotal }) => `
              <div class="cart-item-row">
                <a href="product.html?id=${encodeURIComponent(product.id)}" class="cart-item-img">
                  <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" onerror="this.onerror=null;this.src='images/fallback.svg';" />
                </a>
                <div>
                  <span class="product-category-label">${escapeHTML(LC.getCategoryName(product.category))}</span>
                  <h3 style="font-family:var(--font-serif);font-size:1.25rem;margin:2px 0 4px;">
                    <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
                  </h3>
                  <div style="font-size:0.86rem;color:var(--lc-text-muted);">Unit Price: ${LC.formatPKR(product.price)} &middot; Max Stock: ${product.stock}</div>
                </div>
                <div class="cart-item-actions-end" style="display:flex;flex-direction:column;align-items:flex-end;gap:10px;">
                  <div style="font-weight:700;font-size:1.05rem;">${LC.formatPKR(lineTotal)}</div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <div class="qty-control">
                      <button type="button" data-cart-dec="${escapeHTML(product.id)}" aria-label="Decrease quantity">&minus;</button>
                      <span>${qty}</span>
                      <button type="button" data-cart-inc="${escapeHTML(product.id)}" ${qty >= product.stock ? "disabled" : ""} aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="icon-btn" data-cart-remove="${escapeHTML(product.id)}" aria-label="Remove item">${ICONS.trash}</button>
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <aside class="panel-card">
            <h2 style="font-family:var(--font-serif);font-size:1.6rem;margin-bottom:14px;">Order Summary</h2>
            <div style="padding:10px 14px;border-radius:var(--radius-sm);background:var(--lc-beige);font-size:0.82rem;margin-bottom:16px;">
              ${
                freeRemaining === 0
                  ? "Your order qualifies for <strong>Complimentary Delivery</strong>."
                  : `Add <strong>${LC.formatPKR(freeRemaining)}</strong> more for complimentary delivery.`
              }
            </div>
            <div class="summary-row"><span>Subtotal</span><span>${LC.formatPKR(summary.subtotal)}</span></div>
            <div class="summary-row"><span>Delivery Fee</span><span>${summary.deliveryFee === 0 ? "Free" : LC.formatPKR(summary.deliveryFee)}</span></div>
            <div class="summary-total"><span>Total</span><span>${LC.formatPKR(summary.total)}</span></div>
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:20px;">
              <a href="checkout.html" class="btn btn-primary btn-lg">Proceed to Demo Checkout</a>
              <a href="shop.html" class="btn btn-outline">Continue Shopping</a>
            </div>
          </aside>
        </div>
      `;

      const clearBtn = document.getElementById("cart-clear-all");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          showConfirm({
            title: "Clear Shopping Cart?",
            message: "This will remove all items currently in your cart.",
            confirmLabel: "Clear Cart",
            onConfirm: () => {
              LC.Cart.clearCart();
              showToast("Shopping cart cleared.");
            }
          });
        });
      }
    }

    LC._onCartUpdated = render;
    render();
  }

  function initWishlistPage() {
    const mount = document.getElementById("wishlist-page-mount");
    if (!mount) return;

    function render() {
      const items = LC.Wishlist.getWishlistProducts();
      if (!items.length) {
        mount.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">${ICONS.heart}</div>
            <h3>Your Wishlist is Empty</h3>
            <p>Save your favourite luxury pieces while browsing so you can revisit or move them to your cart anytime.</p>
            <a href="shop.html" class="btn btn-primary">Explore Catalog</a>
          </div>
        `;
        return;
      }

      mount.innerHTML = `
        <div class="products-grid">
          ${items
            .map(
              (p) => `
            <article class="product-card">
              <div class="product-media">
                <a href="product.html?id=${encodeURIComponent(p.id)}">
                  <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='images/fallback.svg';" />
                </a>
              </div>
              <div class="product-body">
                <div class="product-meta-row">
                  <span class="product-category-label">${escapeHTML(LC.getCategoryName(p.category))}</span>
                  <span class="product-rating"><span class="star">&#9733;</span> ${p.rating.toFixed(1)}</span>
                </div>
                <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(p.id)}">${escapeHTML(p.name)}</a></h3>
                ${stockLabelHTML(p.stock)}
                <div class="product-price-row">
                  <span class="product-price">${LC.formatPKR(p.price)}</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  <button type="button" class="btn btn-primary btn-sm" data-wish-move="${escapeHTML(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>Move to Cart</button>
                  <button type="button" class="btn btn-outline btn-sm" data-wish-remove="${escapeHTML(p.id)}">Remove</button>
                </div>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      `;
    }

    mount.addEventListener("click", (e) => {
      const moveBtn = e.target.closest("[data-wish-move]");
      if (moveBtn) {
        const res = LC.Wishlist.moveToCart(moveBtn.getAttribute("data-wish-move"));
        showToast(res.message, res.ok ? "success" : "error");
        return;
      }
      const remBtn = e.target.closest("[data-wish-remove]");
      if (remBtn) {
        const id = remBtn.getAttribute("data-wish-remove");
        const p = LC.getProductById(id);
        showConfirm({
          title: "Remove from Wishlist?",
          message: `Remove ${p ? p.name : "this item"} from your saved wishlist?`,
          confirmLabel: "Remove",
          onConfirm: () => {
            const res = LC.Wishlist.removeFromWishlist(id);
            showToast(res.message);
          }
        });
      }
    });

    LC._onWishlistUpdated = render;
    render();
  }

  function initCheckoutPage() {
    const mount = document.getElementById("checkout-page-mount");
    if (!mount) return;

    let appliedPromo = "";

    function renderForm() {
      const summary = LC.Cart.getDetailedCart(appliedPromo);
      if (!summary.items.length) {
        mount.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">${ICONS.bag}</div>
            <h3>Nothing to Checkout Yet</h3>
            <p>Your cart is currently empty. Add items from the shop before proceeding to the demonstration checkout.</p>
            <a href="shop.html" class="btn btn-primary">Browse Products</a>
          </div>
        `;
        return;
      }

      const profile = LC.Storage.getProfile();
      mount.innerHTML = `
        <div class="demo-banner">
          <div>
            <strong>Demonstration Checkout Notice:</strong> This is a frontend-only portfolio simulation. No real payment is processed, and no card numbers, CVV codes, or banking credentials are requested. Orders are saved locally in your browser.
          </div>
        </div>

        <div class="checkout-layout">
          <form class="panel-card" id="checkout-form" novalidate>
            <h2 style="font-family:var(--font-serif);font-size:1.7rem;margin-bottom:18px;">Shipping Details (Demo)</h2>
            <div class="form-grid">
              <div class="form-group">
                <label for="co-name">Full Name *</label>
                <input type="text" id="co-name" class="input-field" value="${escapeHTML(profile.name)}" placeholder="e.g., Ayesha Khan" required />
                <span class="form-error" data-err="name"></span>
              </div>
              <div class="form-group">
                <label for="co-email">Email Address *</label>
                <input type="email" id="co-email" class="input-field" value="${escapeHTML(profile.email)}" placeholder="e.g., ayesha@example.com" required />
                <span class="form-error" data-err="email"></span>
              </div>
              <div class="form-group">
                <label for="co-phone">Phone Number *</label>
                <input type="tel" id="co-phone" class="input-field" value="${escapeHTML(profile.phone)}" placeholder="e.g., 0300-1234567" required />
                <span class="form-error" data-err="phone"></span>
              </div>
              <div class="form-group">
                <label for="co-city">City *</label>
                <input type="text" id="co-city" class="input-field" value="${escapeHTML(profile.city)}" placeholder="e.g., Lahore / Karachi / Islamabad" required />
                <span class="form-error" data-err="city"></span>
              </div>
              <div class="form-group full">
                <label for="co-address">Street Shipping Address *</label>
                <input type="text" id="co-address" class="input-field" value="${escapeHTML(profile.address)}" placeholder="House / Flat, Street, Sector or Area" required />
                <span class="form-error" data-err="address"></span>
              </div>
              <div class="form-group">
                <label for="co-postal">Postal Code *</label>
                <input type="text" id="co-postal" class="input-field" value="${escapeHTML(profile.postalCode)}" placeholder="e.g., 54000" required />
                <span class="form-error" data-err="postalCode"></span>
              </div>
              <div class="form-group">
                <label for="co-method">Demo Settlement Mode</label>
                <input type="text" id="co-method" class="input-field" value="Cash on Delivery (Simulated Demo)" readonly />
              </div>
            </div>

            <div style="margin-top:24px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <a href="cart.html" class="btn btn-outline">Back to Cart</a>
              <button type="submit" class="btn btn-primary btn-lg" id="co-submit-btn">Place Demo Order</button>
            </div>
          </form>

          <aside class="panel-card">
            <h2 style="font-family:var(--font-serif);font-size:1.6rem;margin-bottom:14px;">Order Summary</h2>
            <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;max-height:290px;overflow-y:auto;">
              ${summary.items
                .map(
                  ({ product, qty, lineTotal }) => `
                <div style="display:flex;gap:10px;align-items:center;">
                  <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" style="width:54px;height:54px;object-fit:cover;border-radius:6px;" onerror="this.onerror=null;this.src='images/fallback.svg';" />
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:0.86rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(product.name)}</div>
                    <div style="font-size:0.78rem;color:var(--lc-text-muted);">Qty: ${qty}</div>
                  </div>
                  <strong style="font-size:0.88rem;">${LC.formatPKR(lineTotal)}</strong>
                </div>
              `
                )
                .join("")}
            </div>

            <div style="display:flex;gap:8px;margin-bottom:16px;">
              <label for="co-promo" class="sr-only">Promo Code</label>
              <input type="text" id="co-promo" class="input-field" placeholder="Promo code (try LUXE10)" value="${escapeHTML(appliedPromo)}" />
              <button type="button" class="btn btn-ghost btn-sm" id="co-apply-promo">Apply</button>
            </div>

            <div class="summary-row"><span>Subtotal</span><span>${LC.formatPKR(summary.subtotal)}</span></div>
            ${summary.discount > 0 ? `<div class="summary-row" style="color:var(--lc-success);"><span>Promo (LUXE10)</span><span>-${LC.formatPKR(summary.discount)}</span></div>` : ""}
            <div class="summary-row"><span>Delivery Fee</span><span>${summary.deliveryFee === 0 ? "Free" : LC.formatPKR(summary.deliveryFee)}</span></div>
            <div class="summary-total"><span>Final Total</span><span>${LC.formatPKR(summary.total)}</span></div>
          </aside>
        </div>
      `;

      document.getElementById("co-apply-promo").addEventListener("click", () => {
        const code = document.getElementById("co-promo").value.trim().toUpperCase();
        if (code === "LUXE10") {
          appliedPromo = "LUXE10";
          showToast("Promo code LUXE10 applied (10% demo discount).", "success");
          renderForm();
        } else if (!code) {
          appliedPromo = "";
          renderForm();
        } else {
          showToast("Invalid promo code. Try LUXE10.", "error");
        }
      });

      document.getElementById("checkout-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = {
          name: document.getElementById("co-name").value,
          email: document.getElementById("co-email").value,
          phone: document.getElementById("co-phone").value,
          address: document.getElementById("co-address").value,
          city: document.getElementById("co-city").value,
          postalCode: document.getElementById("co-postal").value
        };

        // Clear old error states
        mount.querySelectorAll("[data-err]").forEach((el) => (el.textContent = ""));
        mount.querySelectorAll(".input-error").forEach((el) => el.classList.remove("input-error"));

        const res = LC.Checkout.placeDemoOrder(formData, appliedPromo);
        if (!res.ok) {
          if (res.errors) {
            const fieldMap = {
              name: "co-name",
              email: "co-email",
              phone: "co-phone",
              address: "co-address",
              city: "co-city",
              postalCode: "co-postal"
            };
            Object.entries(res.errors).forEach(([k, msg]) => {
              const errSpan = mount.querySelector(`[data-err="${k}"]`);
              const inputEl = document.getElementById(fieldMap[k]);
              if (errSpan) errSpan.textContent = msg;
              if (inputEl) inputEl.classList.add("input-error");
            });
          }
          showToast(res.message, "error");
          return;
        }

        renderConfirmation(res.order);
        showToast(`Demo Order ${res.order.orderNumber} confirmed!`, "success");
      });
    }

    function renderConfirmation(order) {
      mount.innerHTML = `
        <div class="panel-card" style="max-width:780px;margin:0 auto;">
          <div style="text-align:center;padding-bottom:24px;border-bottom:1px solid var(--lc-border);margin-bottom:24px;">
            <span class="badge badge-burgundy" style="margin-bottom:12px;">Demo Order Confirmed</span>
            <h2 style="font-family:var(--font-serif);font-size:2.2rem;margin-bottom:6px;">Thank You, ${escapeHTML(order.customer.name)}</h2>
            <p style="color:var(--lc-text-muted);">Your demonstration order has been recorded locally in your browser.</p>
            <div style="margin-top:14px;font-size:1.05rem;">Order Number: <strong style="color:var(--lc-burgundy);">${escapeHTML(order.orderNumber)}</strong></div>
          </div>

          <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:12px;">Ordered Items</h3>
          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:20px;">
            ${order.items
              .map(
                (item) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px;background:var(--lc-bg);border-radius:var(--radius-sm);">
                <div style="display:flex;align-items:center;gap:12px;">
                  <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" style="width:52px;height:52px;object-fit:cover;border-radius:6px;" onerror="this.onerror=null;this.src='images/fallback.svg';" />
                  <div>
                    <div style="font-weight:600;">${escapeHTML(item.name)}</div>
                    <div style="font-size:0.8rem;color:var(--lc-text-muted);">Qty: ${item.qty} &times; ${LC.formatPKR(item.price)}</div>
                  </div>
                </div>
                <strong>${LC.formatPKR(item.lineTotal)}</strong>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="summary-row"><span>Shipping To</span><span>${escapeHTML(order.customer.address)}, ${escapeHTML(order.customer.city)} (${escapeHTML(order.customer.postalCode)})</span></div>
          <div class="summary-row"><span>Subtotal</span><span>${LC.formatPKR(order.subtotal)}</span></div>
          ${order.discount > 0 ? `<div class="summary-row"><span>Discount (${escapeHTML(order.promoApplied)})</span><span>-${LC.formatPKR(order.discount)}</span></div>` : ""}
          <div class="summary-row"><span>Delivery Fee</span><span>${order.deliveryFee === 0 ? "Free" : LC.formatPKR(order.deliveryFee)}</span></div>
          <div class="summary-total"><span>Total Paid (Demo)</span><span>${LC.formatPKR(order.total)}</span></div>

          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:28px;">
            <a href="orders.html" class="btn btn-primary">View My Orders</a>
            <a href="shop.html" class="btn btn-outline">Continue Shopping</a>
          </div>
        </div>
      `;
    }

    renderForm();
  }

  function initOrdersPage() {
    const mount = document.getElementById("orders-page-mount");
    if (!mount) return;

    function render() {
      const orders = LC.Storage.getOrders();
      if (!orders.length) {
        mount.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">${ICONS.orders}</div>
            <h3>No Demo Orders Yet</h3>
            <p>Once you place a demonstration order through checkout, it will appear here with simulated shipping statuses.</p>
            <a href="shop.html" class="btn btn-primary">Start Shopping</a>
          </div>
        `;
        return;
      }

      mount.innerHTML = `
        <div class="demo-banner">
          <div>
            <strong>Simulated Order Statuses:</strong> Order statuses (<em>Processing</em>, <em>Shipped</em>, <em>Delivered</em>) are browser-local demonstrations, not live courier updates. You can click "Simulate Next Status" on any order to preview status transitions.
          </div>
        </div>
        ${orders
          .map((o) => {
            const statusClass =
              o.status === "Delivered"
                ? "status-delivered"
                : o.status === "Shipped"
                ? "status-shipped"
                : "status-processing";
            const dateStr = new Date(o.createdAt).toLocaleDateString("en-PK", {
              year: "numeric",
              month: "short",
              day: "numeric"
            });
            return `
              <article class="order-card">
                <div class="order-header">
                  <div>
                    <div style="font-weight:700;font-size:1.05rem;">Order #${escapeHTML(o.orderNumber)}</div>
                    <div style="font-size:0.82rem;color:var(--lc-text-muted);">Placed on ${escapeHTML(dateStr)} &middot; Ship to ${escapeHTML(o.customer.city)}</div>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <span class="status-pill ${statusClass}">${escapeHTML(o.status)}</span>
                    <button type="button" class="btn btn-outline btn-sm" data-cycle-status="${escapeHTML(o.orderNumber)}">Simulate Next Status</button>
                  </div>
                </div>
                <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
                  ${o.items
                    .map(
                      (item) => `
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                      <div style="display:flex;align-items:center;gap:10px;">
                        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" style="width:46px;height:46px;object-fit:cover;border-radius:6px;" onerror="this.onerror=null;this.src='images/fallback.svg';" />
                        <div>
                          <div style="font-size:0.9rem;font-weight:600;">${escapeHTML(item.name)}</div>
                          <div style="font-size:0.78rem;color:var(--lc-text-muted);">Qty: ${item.qty}</div>
                        </div>
                      </div>
                      <span style="font-weight:600;">${LC.formatPKR(item.lineTotal)}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--lc-border);font-weight:700;">
                  <span>Total Amount</span>
                  <span style="color:var(--lc-burgundy);">${LC.formatPKR(o.total)}</span>
                </div>
              </article>
            `;
          })
          .join("")}
      `;
    }

    mount.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cycle-status]");
      if (!btn) return;
      const updated = LC.Checkout.advanceSimulatedOrderStatus(btn.getAttribute("data-cycle-status"));
      if (updated) {
        showToast(`Demo status updated to "${updated.status}".`, "success");
        render();
      }
    });

    render();
  }

  function initProfilePage() {
    const form = document.getElementById("profile-form");
    if (!form) return;

    const profile = LC.Storage.getProfile();
    document.getElementById("prof-name").value = profile.name;
    document.getElementById("prof-email").value = profile.email;
    document.getElementById("prof-phone").value = profile.phone;
    document.getElementById("prof-address").value = profile.address;
    document.getElementById("prof-city").value = profile.city;
    document.getElementById("prof-postal").value = profile.postalCode;

    const ordersCountEl = document.getElementById("prof-orders-count");
    const wishCountEl = document.getElementById("prof-wish-count");
    if (ordersCountEl) ordersCountEl.textContent = String(LC.Storage.getOrders().length);
    if (wishCountEl) wishCountEl.textContent = String(LC.Wishlist.getWishlistCount());

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("prof-email").value.trim();
      const name = document.getElementById("prof-name").value.trim();

      if (name.length < 2) {
        showToast("Please enter at least 2 characters for your name.", "error");
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showToast("Please enter a valid email address.", "error");
        return;
      }

      LC.Storage.saveProfile({
        name,
        email,
        phone: document.getElementById("prof-phone").value,
        address: document.getElementById("prof-address").value,
        city: document.getElementById("prof-city").value,
        postalCode: document.getElementById("prof-postal").value
      });
      showToast("Demo profile saved to your browser's LocalStorage.", "success");
    });

    const resetBtn = document.getElementById("prof-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        showConfirm({
          title: "Clear Demo Profile?",
          message: "This clears your saved local profile fields from this browser.",
          confirmLabel: "Clear Profile",
          onConfirm: () => {
            LC.Storage.saveProfile({});
            form.reset();
            showToast("Local demo profile cleared.");
          }
        });
      });
    }
  }

  function initContactAndFaq() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("cnt-name").value.trim();
        const email = document.getElementById("cnt-email").value.trim();
        const message = document.getElementById("cnt-message").value.trim();

        if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 10) {
          showToast("Please provide your name, a valid email, and a message (10+ characters).", "error");
          return;
        }
        contactForm.reset();
        showToast("Thank you! Your inquiry has been received (frontend demo confirmation).", "success");
      });
    }
  }

  /* --------------------------------------------------------------------------
     BOOTSTRAP
     -------------------------------------------------------------------------- */
  function init() {
    LC.Storage.setTheme(LC.Storage.getTheme());
    renderShell();
    updateThemeIcon();
    updateHeaderBadges();
    bindGlobalEvents();

    initHomePage();
    initShopPage();
    initProductPage();
    initCartPage();
    initWishlistPage();
    initCheckoutPage();
    initOrdersPage();
    initProfilePage();
    initContactAndFaq();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  LC.UI = {
    showToast,
    showConfirm,
    renderProductCard,
    openQuickView,
    openCartDrawer
  };
})(window);
