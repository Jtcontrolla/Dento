// Checkout + forms service layer.
//
// FRONTEND DEMONSTRATION ONLY: no payment is taken and no order is sent anywhere.
// To go live, replace `submitOrder` with a call to your order API / payment provider
// (e.g. create a payment intent server-side, then confirm on the client).

export function validateCheckout(values) {
  const errors = {};
  const req = (k, label) => {
    if (!String(values[k] ?? "").trim()) errors[k] = `${label} is required`;
  };
  req("name", "Full name");
  req("email", "Email");
  req("phone", "Phone number");
  req("address", "Delivery address");
  req("city", "City");
  req("country", "Country");
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Enter a valid email address";
  if (values.phone && !/^[+()\d\s-]{7,20}$/.test(values.phone)) errors.phone = "Enter a valid phone number";
  return errors;
}

export async function submitOrder({ customer, items, totals }) {
  await new Promise((r) => setTimeout(r, 1100));
  return {
    ok: true,
    demo: true,
    reference: "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    customer,
    items,
    totals,
  };
}

export async function submitForm(kind, values) {
  // Placeholder for newsletter / contact integrations.
  await new Promise((r) => setTimeout(r, 800));
  return { ok: true, kind, values };
}

export function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || ""));
}
