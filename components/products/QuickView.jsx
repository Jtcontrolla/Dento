"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { lockScroll } from "@/components/ui/SmoothScroll";
import { useCart } from "@/components/cart/CartProvider";
import QtyStepper from "@/components/ui/QtyStepper";
import { getProduct } from "@/lib/products";
import { formatPrice, imgFit, imgStyle } from "@/lib/utils";

export default function QuickView() {
  const { quickView, closeQuickView, addItem } = useCart();
  const product = quickView ? getProduct(quickView) : null;
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setQty(1);
    setActive(0);
    if (!quickView) return;
    const onKey = (e) => e.key === "Escape" && closeQuickView();
    window.addEventListener("keydown", onKey);
    lockScroll(true);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [quickView, closeQuickView]);

  return (
    <AnimatePresence>
      {product && (
        <div className="perspective fixed inset-0 z-[80] grid place-items-center p-4">
          <motion.button
            aria-label="Close quick view"
            onClick={closeQuickView}
            className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} quick view`}
            initial={{ opacity: 0, y: 60, scale: 0.9, rotateX: 25 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 40, scale: 0.94, rotateX: -15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] bg-frost md:grid-cols-2"
            data-lenis-prevent
          >
            <button
              onClick={closeQuickView}
              aria-label="Close"
              autoFocus
              className="focus-ring absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-frost/90 hover:bg-mist"
            >
              <X size={18} />
            </button>
            <div className="relative bg-mist p-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                    <Image src={product.images[active].src} alt={product.images[active].alt} fill sizes="(min-width:768px) 440px, 90vw" style={imgStyle(product.images[active])} className={imgFit(product.images[active])} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-3 flex gap-2">
                {product.images.slice(0, 4).map((im, i) => (
                  <button
                    key={im.src + i}
                    onClick={() => setActive(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-pressed={active === i}
                    className="focus-ring relative h-14 w-14 overflow-hidden rounded-lg ring-navy transition aria-pressed:ring-2"
                  >
                    <Image src={im.src} alt="" fill sizes="56px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col p-7 md:p-9">
              <p className="eyebrow text-azure">{product.categoryLabel} · {product.size}</p>
              <h2 className="display mt-3 text-[2.6rem] text-navy">{product.name}</h2>
              <p className="mt-3 text-xl font-semibold tabular-nums text-navy">{formatPrice(product.price)}</p>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-ink/70">{product.description}</p>
              {product.claims.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.claims.map((c) => (
                    <li key={c} className="rounded-full bg-ice px-3 py-1.5 text-xs font-medium text-navy">{c}</li>
                  ))}
                </ul>
              )}
              {!product.verified && (
                <p className="mt-5 rounded-xl bg-mist px-4 py-3 text-xs leading-relaxed text-ink/70">
                  Demonstration product — specifications, ingredients and pricing are placeholders pending confirmation.
                </p>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                <QtyStepper value={qty} onChange={setQty} />
                <button
                  className="btn btn-primary flex-1"
                  onClick={() => {
                    addItem(product.slug, qty);
                    closeQuickView();
                  }}
                >
                  Add to bag · {formatPrice(product.price * qty)}
                </button>
              </div>
              <Link href={`/products/${product.slug}`} onClick={closeQuickView} className="link-underline mt-5 inline-flex w-fit items-center gap-2 pb-0.5 text-sm font-medium text-navy">
                View full details <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
