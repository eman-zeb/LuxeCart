/**
 * LuxeCart — Shopping Cart State & Operations
 */
(function (global) {
  "use strict";

  const DELIVERY_THRESHOLD = 15000;
  const DELIVERY_FEE = 350;

  function getCart() {
    const Storage = global.LuxeCart.Storage;
    const raw = Storage.safeRead(Storage.KEYS.CART, []);
    if (!Array.isArray(raw)) return [];

    // Validate against current catalog & stock
    const valid = [];
    for (const entry of raw) {
      if (!entry || typeof entry.id !== "string") continue;
      const product = global.LuxeCart.getProductById(entry.id);
      if (!product || product.stock <= 0) continue;
      const qty = Math.max(1, Math.min(product.stock, parseInt(entry.qty, 10) || 1));
      valid.push({ id: product.id, qty });
    }
    return valid;
  }

  function saveCart(items) {
    const Storage = global.LuxeCart.Storage;
    Storage.safeWrite(Storage.KEYS.CART, items);
    global.dispatchEvent(new CustomEvent("luxecart:cart-updated"));
  }

  function addToCart(productId, quantity) {
    const product = global.LuxeCart.getProductById(productId);
    if (!product) {
      return { ok: false, message: "Product not found." };
    }
    if (product.stock <= 0) {
      return { ok: false, message: `${product.name} is currently out of stock.` };
    }

    const addQty = Math.max(1, parseInt(quantity, 10) || 1);
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId);

    if (existing) {
      if (existing.qty >= product.stock) {
        return {
          ok: false,
          message: `Maximum available demo stock (${product.stock}) reached for ${product.name}.`
        };
      }
      const nextQty = Math.min(product.stock, existing.qty + addQty);
      const addedActual = nextQty - existing.qty;
      existing.qty = nextQty;
      saveCart(cart);
      return {
        ok: true,
        message:
          addedActual < addQty
            ? `Updated quantity to max stock (${product.stock}) for ${product.name}.`
            : `Added ${product.name} to your cart.`
      };
    }

    const clamped = Math.min(product.stock, addQty);
    cart.push({ id: product.id, qty: clamped });
    saveCart(cart);
    return { ok: true, message: `Added ${product.name} to your cart.` };
  }

  function updateQuantity(productId, deltaOrExact, isExact) {
    const product = global.LuxeCart.getProductById(productId);
    if (!product) return { ok: false, message: "Product not found." };

    const cart = getCart();
    const index = cart.findIndex((item) => item.id === productId);
    if (index === -1) return { ok: false, message: "Item is not in cart." };

    const targetQty = isExact ? parseInt(deltaOrExact, 10) : cart[index].qty + deltaOrExact;

    if (targetQty <= 0) {
      cart.splice(index, 1);
      saveCart(cart);
      return { ok: true, removed: true, message: `Removed ${product.name} from cart.` };
    }

    if (targetQty > product.stock) {
      return {
        ok: false,
        message: `Only ${product.stock} unit(s) available in demo stock for ${product.name}.`
      };
    }

    cart[index].qty = targetQty;
    saveCart(cart);
    return { ok: true, message: `Updated ${product.name} quantity.` };
  }

  function removeFromCart(productId) {
    const product = global.LuxeCart.getProductById(productId);
    const cart = getCart().filter((item) => item.id !== productId);
    saveCart(cart);
    return {
      ok: true,
      message: product ? `Removed ${product.name} from cart.` : "Item removed from cart."
    };
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getDetailedCart(promoCode) {
    const cart = getCart();
    const items = cart
      .map((entry) => {
        const product = global.LuxeCart.getProductById(entry.id);
        if (!product) return null;
        return {
          product,
          qty: entry.qty,
          lineTotal: product.price * entry.qty
        };
      })
      .filter(Boolean);

    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const cleanCode = String(promoCode || "").trim().toUpperCase();
    const discount = cleanCode === "LUXE10" && subtotal > 0 ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const deliveryFee = items.length === 0 ? 0 : afterDiscount >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = afterDiscount + deliveryFee;

    return {
      items,
      itemCount: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      discount,
      promoApplied: discount > 0 ? "LUXE10" : null,
      deliveryFee,
      freeDeliveryThreshold: DELIVERY_THRESHOLD,
      total
    };
  }

  global.LuxeCart = global.LuxeCart || {};
  global.LuxeCart.Cart = {
    DELIVERY_THRESHOLD,
    DELIVERY_FEE,
    getCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartCount,
    getDetailedCart
  };
})(window);
