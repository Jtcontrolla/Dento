"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";
import QtyStepper from "@/components/ui/QtyStepper";
import { formatPrice } from "@/lib/utils";
import { site } from "@/lib/site";

export function OrderTotals({ subtotal, shipping, total }) {
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between"><dt className="text-ink/65">Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
      <div className="flex justify-between">
        <dt className="text-ink/65">Delivery</dt>
        <dd className="tabular-nums">{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
      </div>
      <div className="flex justify-between border-t border-line pt-4 text-base font-semibold text-navy">
        <dt>Total</dt><dd className="tabular-nums">{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}

export default function CartPageClient() {
  const { items, subtotal, shipping, total, setQty, removeItem, clear, hydrated } = useCart();

  if (!hydrated) {
    return <div className="container-x py-32 text-center text-sm text-ink/50">Loading your bag…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="container-x flex flex-col items-center py-28 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-mist text-azure"><ShoppingBag size={30} strokeWidth={1.3} /></span>
        <h2 className="display mt-8 text-5xl text-navy">Your bag is empty</h2>
        <p className="mt-4 max-w-sm text-ink/60">Begin your ritual with our signature Daily Care Toothpaste.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/products/daily-care-toothpaste" className="btn btn-primary">Shop Daily Care</Link>
          <Link href="/shop" className="btn btn-outline-dark">Explore the collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x grid gap-14 pb-32 pt-6 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <div className="hidden grid-cols-[1fr_140px_100px] border-b border-line pb-4 text-xs uppercase tracking-[0.14em] text-ink/50 md:grid">
          <span>Product</span><span>Quantity</span><span className="text-right">Total</span>
        </div>
        <ul>
          <AnimatePresence initial={false}>
            {items.map(({ slug, qty, product, lineTotal }) => (
              <motion.li
                key={slug}
                layout
                exit={{ opacity: 0, x: -30, height: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-[88px_1fr] items-center gap-5 border-b border-line py-6 md:grid-cols-[1fr_140px_100px]"
              >
                <div className="contents md:flex md:items-center md:gap-5">
                  <Link href={`/products/${slug}`} className="relative h-28 w-22 shrink-0 overflow-hidden rounded-2xl bg-mist md:w-24">
                    <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="96px" className="object-cover" />
                  </Link>
                  <div>
                    <Link href={`/products/${slug}`} className="font-serif text-2xl text-navy hover:underline">{product.name}</Link>
                    <p className="text-xs text-ink/55">{product.size} · {formatPrice(product.price)} each</p>
                    {!product.verified && <p className="mt-1 text-[0.7rem] text-azure">Demo product</p>}
                    <button onClick={() => removeItem(slug)} className="focus-ring mt-3 inline-flex items-center gap-1.5 rounded-full text-xs text-ink/55 hover:text-[#a5432f]">
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
                <div className="col-start-2 flex items-center justify-between md:col-start-auto md:block">
                  <QtyStepper size="sm" min={0} value={qty} onChange={(q) => setQty(slug, q)} />
                  <p className="font-semibold tabular-nums text-navy md:hidden">{formatPrice(lineTotal)}</p>
                </div>
                <p className="hidden text-right font-semibold tabular-nums text-navy md:block">{formatPrice(lineTotal)}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="mt-6 flex justify-between">
          <Link href="/shop" className="link-underline pb-0.5 text-sm text-navy">← Continue shopping</Link>
          <button onClick={clear} className="text-sm text-ink/55 hover:text-[#a5432f]">Clear bag</button>
        </div>
      </div>

      <aside className="h-fit rounded-[28px] bg-mist p-8 lg:sticky lg:top-28">
        <h2 className="display text-3xl text-navy">Order summary</h2>
        <div className="mt-6">
          <OrderTotals subtotal={subtotal} shipping={shipping} total={total} />
        </div>
        {subtotal < site.freeShippingThreshold && (
          <p className="mt-4 text-xs text-ink/60">Add {formatPrice(site.freeShippingThreshold - subtotal)} more for free delivery.</p>
        )}
        <Link href="/checkout" className="btn btn-primary mt-8 w-full">Proceed to checkout <ArrowRight size={15} /></Link>
        <p className="mt-4 text-center text-[0.7rem] text-ink/50">Taxes calculated at checkout where applicable.</p>
      </aside>
    </div>
  );
}
