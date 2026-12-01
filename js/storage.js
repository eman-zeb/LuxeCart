/**
 * LuxeCart — Safe LocalStorage Persistence Layer
 * Stores demo cart, wishlist, orders, customer profile, newsletter, and theme locally in the user's browser.
 */
(function (global) {
  "use strict";

  const KEYS = {
    CART: "luxecart_cart_v1",
    WISHLIST: "luxecart_wishlist_v1",
    ORDERS: "luxecart_orders_v1",
    PROFILE: "luxecart_profile_v1",
    THEME: "luxecart_theme_v1",
    NEWSLETTER: "luxecart_newsletter_v1"
  };

  const DEFAULT_PROFILE = {
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: ""
  };

  function safeRead(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (raw === null || raw === undefined || raw === "") {
        return typeof fallback === "function" ? fallback() : structuredCloneSafe(fallback);
      }
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : structuredCloneSafe(fallback);
    } catch (err) {
      return typeof fallback === "function" ? fallback() : structuredCloneSafe(fallback);
    }
  }

  function safeWrite(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function structuredCloneSafe(obj) {
    if (obj === null || typeof obj !== "object") return obj;
    return JSON.parse(JSON.stringify(obj));
  }

  function getTheme() {
    try {
      const saved = global.localStorage.getItem(KEYS.THEME);
      if (saved === "dark" || saved === "light") return saved;
    } catch (err) {
      // Ignore storage access errors
    }
    return "light";
  }

  function setTheme(theme) {
    const valid = theme === "dark" ? "dark" : "light";
    try {
      global.localStorage.setItem(KEYS.THEME, valid);
    } catch (err) {
      // Ignore storage access errors
    }
    document.documentElement.setAttribute("data-theme", valid);
    return valid;
  }

  function getProfile() {
    const data = safeRead(KEYS.PROFILE, DEFAULT_PROFILE);
    if (typeof data !== "object" || Array.isArray(data)) {
      return { ...DEFAULT_PROFILE };
    }
    return {
      name: typeof data.name === "string" ? data.name : "",
      email: typeof data.email === "string" ? data.email : "",
      phone: typeof data.phone === "string" ? data.phone : "",
      address: typeof data.address === "string" ? data.address : "",
      city: typeof data.city === "string" ? data.city : "",
      postalCode: typeof data.postalCode === "string" ? data.postalCode : ""
    };
  }

  function saveProfile(profile) {
    const sanitized = {
      name: String(profile.name || "").trim(),
      email: String(profile.email || "").trim(),
      phone: String(profile.phone || "").trim(),
      address: String(profile.address || "").trim(),
      city: String(profile.city || "").trim(),
      postalCode: String(profile.postalCode || "").trim()
    };
    safeWrite(KEYS.PROFILE, sanitized);
    return sanitized;
  }

  function getOrders() {
    const list = safeRead(KEYS.ORDERS, []);
    return Array.isArray(list) ? list : [];
  }

  function saveOrders(orders) {
    const clean = Array.isArray(orders) ? orders : [];
    safeWrite(KEYS.ORDERS, clean);
    return clean;
  }

  function getNewsletterList() {
    const list = safeRead(KEYS.NEWSLETTER, []);
    return Array.isArray(list) ? list : [];
  }

  function addNewsletterEmail(email) {
    const normalized = String(email || "").trim().toLowerCase();
    const list = getNewsletterList();
    if (!list.includes(normalized)) {
      list.push(normalized);
      safeWrite(KEYS.NEWSLETTER, list);
      return true;
    }
    return false;
  }

  global.LuxeCart = global.LuxeCart || {};
  global.LuxeCart.Storage = {
    KEYS,
    safeRead,
    safeWrite,
    getTheme,
    setTheme,
    getProfile,
    saveProfile,
    getOrders,
    saveOrders,
    getNewsletterList,
    addNewsletterEmail
  };
})(window);
