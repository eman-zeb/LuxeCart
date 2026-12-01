/**
 * LuxeCart — Demo Checkout & Order Generation
 * IMPORTANT: Demonstration checkout only. Never requests real payment credentials.
 */
(function (global) {
  "use strict";

  const SIMULATED_STATUSES = ["Processing", "Shipped", "Delivered"];

  function generateOrderNumber() {
    const year = new Date().getFullYear();
    const rand = Math.floor(10000 + Math.random() * 89999);
    return `LC-${year}-${rand}`;
  }

  function validateCheckoutFields(data) {
    const errors = {};
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const address = String(data.address || "").trim();
    const city = String(data.city || "").trim();
    const postalCode = String(data.postalCode || "").trim();

    if (name.length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number (10-15 digits).";
    }
    if (address.length < 8) {
      errors.address = "Please enter a complete street shipping address.";
    }
    if (city.length < 2) {
      errors.city = "Please enter your city.";
    }
    if (!/^[A-Za-z0-9\-\s]{4,10}$/.test(postalCode)) {
      errors.postalCode = "Please enter a valid postal code (4-10 characters).";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      clean: { name, email, phone, address, city, postalCode }
    };
  }

  function placeDemoOrder(formData, promoCode) {
    const detailed = global.LuxeCart.Cart.getDetailedCart(promoCode);
    if (!detailed.items.length) {
      return { ok: false, message: "Your shopping cart is empty." };
    }

    const validation = validateCheckoutFields(formData);
    if (!validation.isValid) {
      return { ok: false, errors: validation.errors, message: "Please correct the highlighted fields." };
    }

    const order = {
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toISOString(),
      status: "Processing",
      customer: validation.clean,
      items: detailed.items.map((entry) => ({
        id: entry.product.id,
        name: entry.product.name,
        category: entry.product.category,
        image: entry.product.image,
        price: entry.product.price,
        qty: entry.qty,
        lineTotal: entry.lineTotal
      })),
      subtotal: detailed.subtotal,
      discount: detailed.discount,
      promoApplied: detailed.promoApplied,
      deliveryFee: detailed.deliveryFee,
      total: detailed.total,
      isDemo: true
    };

    const existing = global.LuxeCart.Storage.getOrders();
    existing.unshift(order);
    global.LuxeCart.Storage.saveOrders(existing);

    // Update saved demo profile shipping info if currently empty
    const currentProfile = global.LuxeCart.Storage.getProfile();
    if (!currentProfile.name && !currentProfile.email) {
      global.LuxeCart.Storage.saveProfile(validation.clean);
    }

    global.LuxeCart.Cart.clearCart();
    return { ok: true, order };
  }

  function advanceSimulatedOrderStatus(orderNumber) {
    const orders = global.LuxeCart.Storage.getOrders();
    const idx = orders.findIndex((o) => o.orderNumber === orderNumber);
    if (idx === -1) return null;

    const currentIdx = SIMULATED_STATUSES.indexOf(orders[idx].status);
    const nextIdx = (currentIdx + 1) % SIMULATED_STATUSES.length;
    orders[idx].status = SIMULATED_STATUSES[nextIdx];
    global.LuxeCart.Storage.saveOrders(orders);
    return orders[idx];
  }

  global.LuxeCart = global.LuxeCart || {};
  global.LuxeCart.Checkout = {
    SIMULATED_STATUSES,
    validateCheckoutFields,
    placeDemoOrder,
    advanceSimulatedOrderStatus
  };
})(window);
