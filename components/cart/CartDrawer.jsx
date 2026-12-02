"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { lockScroll } from "@/components/ui/SmoothScroll";
import { useCart } from "./CartProvider";
import QtyStepper from "@/components/ui/QtyStepper";
import { formatPrice } from "@/lib/utils";
import { site } from "@/lib/site";

export default function CartDrawer() {
  const { drawerOpen, closeDrawer, items, subtotal, setQty, removeItem, count } = useCart();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    lockScroll(true);
    const t = setTimeout(() => panelRef.current?.focus(), 50);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      clearTimeout(t);
    };
  }, [drawerOpen, closeDrawer]);

  const remaining = Math.max(0, site.freeShippingThreshold - subtotal);
  const pct = Math.min(100, (subtotal / site.freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.button
            type="button"
            aria-label="Close bag"
            onClick={closeDrawer}
            className="absolute inset-0 bg-navy-deep/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-frost outline-none"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="display text-3xl text-navy">
                Your bag <span className="font-sans text-sm font-medium text-ink/50">({count})</span>
              </h2>
              <button onClick={closeDrawer} aria-label="Close bag" className="focus-ring grid h-10 w-10 place-items-center rounded-full hover:bg-mist">
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-mist text-azure">
                  <ShoppingBag size={26} strokeWidth={1.4} />
                </span>
                <p className="display text-3xl text-navy">Your bag is empty</p>
                <p className="text-sm text-ink/60">Begin your ritual with our signature Daily Care Toothpaste.</p>
                <Link href="/shop" onClick={closeDrawer} className="btn btn-primary mt-2">
                  Explore the collection
                </Link>
              </div>
            ) : (
              <>
                <div className="border-b border-line px-6 py-4">
                  <p className="text-xs text-ink/70">
                    {remaining > 0 ? (
                      <>You’re <strong className="text-navy">{formatPrice(remaining)}</strong> away from free delivery</>
                    ) : (
                      <>You’ve unlocked <strong className="text-navy">free delivery</strong></>
                    )}
                  </p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-mist">
                    <div className="h-full rounded-full bg-azure transition-[width] duration-700" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6" data-lenis-prevent>
                  {items.map(({ slug, qty, product, lineTotal }) => (
                    <li key={slug} className="flex gap-4 py-5">
                      <Link href={`/products/${slug}`} onClick={closeDrawer} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-mist">
                        <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link href={`/products/${slug}`} onClick={closeDrawer} className="font-medium text-navy hover:underline">
                              {product.name}
                            </Link>
                            <p className="text-xs text-ink/55">{product.size}</p>
                          </div>
                          <p className="text-sm font-semibold tabular-nums">{formatPrice(lineTotal)}</p>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <QtyStepper size="sm" min={0} value={qty} onChange={(q) => setQty(slug, q)} />
                          <button
                            onClick={() => removeItem(slug)}
                            className="focus-ring inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs text-ink/60 hover:text-[#a5432f]"
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="space-y-4 border-t border-line bg-mist/60 px-6 py-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ink/70">Subtotal</span>
                    <span className="text-lg font-semibold tabular-nums text-navy">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="text-xs text-ink/50">Delivery calculated at checkout.</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/cart" onClick={closeDrawer} className="btn btn-outline-dark">View bag</Link>
                    <Link href="/checkout" onClick={closeDrawer} className="btn btn-primary">
                      Checkout <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
