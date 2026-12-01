/**
 * LuxeCart — Wishlist State & Operations
 */
(function (global) {
  "use strict";

  function getWishlist() {
    const Storage = global.LuxeCart.Storage;
    const raw = Storage.safeRead(Storage.KEYS.WISHLIST, []);
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const valid = [];
    for (const id of raw) {
      if (typeof id === "string" && !seen.has(id) && global.LuxeCart.getProductById(id)) {
        seen.add(id);
        valid.push(id);
      }
    }
    return valid;
  }

  function saveWishlist(ids) {
    const Storage = global.LuxeCart.Storage;
    Storage.safeWrite(Storage.KEYS.WISHLIST, ids);
    global.dispatchEvent(new CustomEvent("luxecart:wishlist-updated"));
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const product = global.LuxeCart.getProductById(productId);
    if (!product) return { ok: false, added: false, message: "Product not found." };

    const list = getWishlist();
    const idx = list.indexOf(productId);
    if (idx !== -1) {
      list.splice(idx, 1);
      saveWishlist(list);
      return { ok: true, added: false, message: `Removed ${product.name} from wishlist.` };
    }
    list.push(productId);
    saveWishlist(list);
    return { ok: true, added: true, message: `Saved ${product.name} to wishlist.` };
  }

  function removeFromWishlist(productId) {
    const product = global.LuxeCart.getProductById(productId);
    const next = getWishlist().filter((id) => id !== productId);
    saveWishlist(next);
    return {
      ok: true,
      message: product ? `Removed ${product.name} from wishlist.` : "Removed from wishlist."
    };
  }

  function moveToCart(productId) {
    const res = global.LuxeCart.Cart.addToCart(productId, 1);
    if (res.ok) {
      removeFromWishlist(productId);
    }
    return res;
  }

  function getWishlistProducts() {
    return getWishlist()
      .map((id) => global.LuxeCart.getProductById(id))
      .filter(Boolean);
  }

  function getWishlistCount() {
    return getWishlist().length;
  }

  global.LuxeCart = global.LuxeCart || {};
  global.LuxeCart.Wishlist = {
    getWishlist,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
    moveToCart,
    getWishlistProducts,
    getWishlistCount
  };
})(window);
