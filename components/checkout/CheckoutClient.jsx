"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Lock } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { OrderTotals } from "@/components/cart/CartPageClient";
import { submitOrder, validateCheckout } from "@/lib/checkout";
import { formatPrice } from "@/lib/utils";

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name", span: 2 },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "address", label: "Delivery address", autoComplete: "street-address", span: 2 },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "country", label: "Country", autoComplete: "country-name" },
];

const EMPTY = { name: "", email: "", phone: "", address: "", city: "", country: "", notes: "" };

export default function CheckoutClient() {
  const { items, subtotal, shipping, total, clear, hydrated } = useCart();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | done
  const [order, setOrder] = useState(null);
  const formRef = useRef(null);

  const set = (k) => (e) => {
    const v = e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (touched[k]) setErrors(validateCheckout({ ...values, [k]: v }));
  };
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateCheckout(values));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validateCheckout(values);
    setErrors(errs);
    setTouched(Object.fromEntries(FIELDS.map((f) => [f.name, true])));
    if (Object.keys(errs).length) {
      const first = formRef.current?.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("submitting");
    const res = await submitOrder({
      customer: values,
      items: items.map(({ slug, qty, product }) => ({ slug, qty, price: product.price })),
      totals: { subtotal, shipping, total },
    });
    setOrder({ ...res, lines: items, totals: { subtotal, shipping, total } });
    clear();
    setStatus("done");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (status === "done" && order) {
    return (
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="container-x flex flex-col items-center pb-32 pt-10 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-navy text-frost"><Check size={34} /></span>
        <h2 className="display mt-8 text-[clamp(2.8rem,6vw,5rem)] text-navy">Thank you, {order.customer.name.split(" ")[0]}.</h2>
        <p className="mt-4 max-w-lg text-ink/70">
          Your demonstration order <strong className="text-navy">{order.reference}</strong> has been recorded in this browser only.
        </p>
        <p className="mt-6 max-w-lg rounded-2xl bg-mist px-6 py-4 text-sm text-ink/70">
          This is a frontend checkout demonstration. No payment was taken, no order was sent, and nothing will be delivered.
        </p>
        <div className="mt-10 w-full max-w-md rounded-[24px] border border-line p-6 text-left">
          <ul className="mb-5 space-y-2 text-sm">
            {order.lines.map((l) => (
              <li key={l.slug} className="flex justify-between"><span>{l.qty} × {l.product.name}</span><span className="tabular-nums">{formatPrice(l.lineTotal)}</span></li>
            ))}
          </ul>
          <OrderTotals {...order.totals} />
        </div>
        <Link href="/shop" className="btn btn-primary mt-10">Continue shopping</Link>
      </motion.div>
    );
  }

  if (!hydrated) return <div className="container-x py-32 text-center text-sm text-ink/50">Loading checkout…</div>;

  if (items.length === 0) {
    return (
      <div className="container-x flex flex-col items-center py-24 text-center">
        <h2 className="display text-5xl text-navy">Your bag is empty</h2>
        <p className="mt-4 text-ink/60">Add something to your bag to check out.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Explore the collection</Link>
      </div>
    );
  }

  const err = (k) => touched[k] && errors[k];

  return (
    <div className="container-x grid gap-14 pb-32 pt-4 lg:grid-cols-[1.4fr_1fr]">
      <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-10">
        <p className="rounded-2xl bg-mist px-5 py-4 text-sm text-ink/70">
          <strong className="text-navy">Demo checkout.</strong> No payment gateway is connected — no card details are collected and no real order is placed.
        </p>
        <fieldset>
          <legend className="display mb-6 text-3xl text-navy">Contact & delivery</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.name} className={f.span === 2 ? "sm:col-span-2" : ""}>
                <label htmlFor={f.name} className="mb-2 block text-sm font-medium text-ink/80">
                  {f.label} <span className="text-[#a5432f]" aria-hidden>*</span>
                </label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  value={values[f.name]}
                  onChange={set(f.name)}
                  onBlur={blur(f.name)}
                  aria-invalid={Boolean(err(f.name))}
                  aria-describedby={err(f.name) ? `${f.name}-err` : undefined}
                  required
                  className="field"
                />
                {err(f.name) && <p id={`${f.name}-err`} className="mt-1.5 text-xs text-[#a5432f]">{errors[f.name]}</p>}
              </div>
            ))}
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="mb-2 block text-sm font-medium text-ink/80">Delivery instructions <span className="text-ink/40">(optional)</span></label>
              <textarea id="notes" name="notes" rows={3} value={values.notes} onChange={set("notes")} className="field resize-none" placeholder="Gate code, preferred time, leave with neighbour…" />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="display mb-4 text-3xl text-navy">Payment</legend>
          <div className="rounded-2xl border border-dashed border-navy/25 p-6 text-sm text-ink/65">
            <p className="flex items-center gap-2 font-medium text-navy"><Lock size={15} /> Payment provider not connected</p>
            <p className="mt-2">This step is ready for a payment integration (e.g. a hosted card form). See <code className="rounded bg-mist px-1.5">lib/checkout.js</code>.</p>
          </div>
        </fieldset>

        <button type="submit" disabled={status === "submitting"} className="btn btn-primary w-full !py-4 disabled:opacity-70">
          {status === "submitting" ? <><Loader2 size={16} className="animate-spin" /> Placing demo order…</> : <>Place demo order · {formatPrice(total)}</>}
        </button>
      </form>

      <aside className="h-fit rounded-[28px] bg-mist p-8 lg:sticky lg:top-28">
        <h2 className="display text-3xl text-navy">Order summary</h2>
        <ul className="my-6 space-y-4">
          {items.map(({ slug, qty, product, lineTotal }) => (
            <li key={slug} className="flex items-center gap-4">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-frost">
                <Image src={product.images[0].src} alt="" fill sizes="56px" className="object-cover" />
                <span className="absolute -right-0 -top-0 grid h-5 min-w-5 place-items-center rounded-full bg-navy px-1 text-[0.6rem] font-bold text-frost">{qty}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-navy">{product.name}</p>
                <p className="text-xs text-ink/55">{product.size}</p>
              </div>
              <p className="text-sm tabular-nums">{formatPrice(lineTotal)}</p>
            </li>
          ))}
        </ul>
        <OrderTotals subtotal={subtotal} shipping={shipping} total={total} />
        <Link href="/cart" className="link-underline mt-6 inline-block pb-0.5 text-sm text-navy">Edit bag</Link>
      </aside>
    </div>
  );
}
