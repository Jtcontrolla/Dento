"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, Info, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import QtyStepper from "@/components/ui/QtyStepper";
import { formatPrice, imgFit, imgStyle } from "@/lib/utils";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1];

export function Gallery({ images }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const n = images.length;
  const go = (d) => {
    setDir(d);
    setI((v) => (v + d + n) % n);
  };

  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <div
        className="perspective group relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_30%_20%,#ffffff,#bfe9ff_75%)]"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        tabIndex={0}
        role="region"
        style={{ touchAction: "pan-y" }}
        aria-roledescription="carousel"
        aria-label="Product images — use arrow keys to navigate"
      >
        <motion.div className="absolute inset-0 z-[1]" onPanEnd={(_, info) => { if (info.offset.x < -50) go(1); else if (info.offset.x > 50) go(-1); }} />
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: dir * 120, rotateY: dir * 25, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -120, rotateY: dir * -25, scale: 0.92 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-0"
          >
            <Image src={images[i].src} alt={images[i].alt} fill priority={i === 0} sizes="(min-width:1024px) 50vw, 100vw" style={imgStyle(images[i])} className={imgFit(images[i])} />
          </motion.div>
        </AnimatePresence>
        {n > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous image" className="focus-ring absolute z-[2] left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-frost/85 text-navy opacity-100 backdrop-blur transition hover:bg-frost lg:opacity-0 lg:group-hover:opacity-100">
              <ArrowLeft size={18} />
            </button>
            <button onClick={() => go(1)} aria-label="Next image" className="focus-ring absolute z-[2] right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-frost/85 text-navy opacity-100 backdrop-blur transition hover:bg-frost lg:opacity-0 lg:group-hover:opacity-100">
              <ArrowRight size={18} />
            </button>
            <span className="absolute z-[2] bottom-4 right-4 rounded-full bg-navy-deep/60 px-3 py-1 text-xs tabular-nums text-frost backdrop-blur">
              {i + 1} / {n}
            </span>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((im, k) => (
            <button
              key={im.src + k}
              onClick={() => {
                setDir(k > i ? 1 : -1);
                setI(k);
              }}
              aria-label={`Show image ${k + 1}: ${im.alt}`}
              aria-pressed={k === i}
              className="focus-ring relative aspect-square overflow-hidden rounded-xl opacity-60 ring-navy ring-offset-2 ring-offset-frost transition hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2"
            >
              <Image src={im.src} alt="" fill sizes="120px" style={imgStyle(im)} className={im.fit === "contain" ? "object-contain p-1" : "object-cover"} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Panel({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="focus-ring flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-serif text-2xl text-navy">{title}</span>
        <ChevronDown size={18} className={`text-navy transition-transform duration-500 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-sm leading-relaxed text-ink/70">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetail({ product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <section className="bg-frost pb-24 pt-[calc(var(--header-h)+2rem)] md:pt-[calc(var(--header-h)+3rem)]">
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-ink/55">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-navy">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/shop" className="hover:text-navy">Shop</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-navy">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Gallery images={product.images} />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow text-azure">{product.categoryLabel}</span>
              <span className={`rounded-full px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] ${product.verified ? "bg-ice text-navy" : "bg-navy text-frost"}`}>
                {product.verified ? product.badge : "Demo product"}
              </span>
            </div>
            <h1 className="display mt-5 text-[clamp(3rem,6vw,5.5rem)] text-navy">{product.name}</h1>
            <div className="mt-5 flex items-baseline gap-3">
              <p className="text-2xl font-semibold tabular-nums text-navy">{formatPrice(product.price)}</p>
              {product.compareAt && <p className="text-base tabular-nums text-ink/40 line-through">{formatPrice(product.compareAt)}</p>}
              <p className="text-sm text-ink/55">· {product.size}</p>
            </div>
            <p className="mt-7 max-w-lg text-[1.02rem] leading-relaxed text-ink/75">{product.description}</p>

            {product.claims.length > 0 && (
              <div className="mt-8">
                <ul className="flex flex-wrap gap-2">
                  {product.claims.map((c) => (
                    <li key={c} className="rounded-full border border-navy/15 bg-ice/60 px-4 py-2 text-sm text-navy">{c}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-ink/50">{product.claimsNote}</p>
              </div>
            )}

            {!product.verified && (
              <p className="mt-8 flex gap-3 rounded-2xl bg-mist p-4 text-sm leading-relaxed text-ink/70">
                <Info size={18} className="mt-0.5 shrink-0 text-azure" />
                This is a demonstration listing. Size, ingredients, usage and benefits will be published once the formulation is confirmed.
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <QtyStepper value={qty} onChange={setQty} />
              <button onClick={() => addItem(product.slug, qty)} className="btn btn-primary min-w-[220px] flex-1">
                Add to bag · {formatPrice(product.price * qty)}
              </button>
            </div>

            <ul className="mt-8 grid gap-3 text-sm text-ink/70 sm:grid-cols-2">
              <li className="flex items-center gap-3"><Truck size={18} className="text-azure" /> Free delivery over {formatPrice(site.freeShippingThreshold)}</li>
              <li className="flex items-center gap-3"><ShieldCheck size={18} className="text-azure" /> Secure checkout (demo)</li>
            </ul>

            <div className="mt-12 border-t border-line">
              <Panel title="Product information" defaultOpen>
                <dl className="grid grid-cols-[120px_1fr] gap-y-2">
                  <dt className="text-ink/50">Product</dt><dd>DENTO {product.name}</dd>
                  <dt className="text-ink/50">Size</dt><dd>{product.size}</dd>
                  <dt className="text-ink/50">Category</dt><dd>{product.categoryLabel}</dd>
                  {product.verified && (<><dt className="text-ink/50">Made by</dt><dd>{site.contact.manufacturer}</dd></>)}
                </dl>
              </Panel>
              <Panel title="Ingredients">
                {product.ingredients ? (
                  <>
                    <p>{product.ingredients.join(", ")}.</p>
                    <p className="mt-3 text-xs text-ink/50">As listed on the DENTO Daily Care Toothpaste (120 g) pack.</p>
                    <Link href="/ingredients" className="link-underline mt-4 inline-flex items-center gap-2 pb-0.5 font-medium text-navy">
                      What each ingredient does <ArrowRight size={14} />
                    </Link>
                  </>
                ) : (
                  <p>Ingredient list to be confirmed.</p>
                )}
              </Panel>
              <Panel title="How to use">
                {product.usage ? <p>{product.usage}</p> : <p>Usage instructions to be confirmed.</p>}
              </Panel>
              <Panel title="Benefits">
                {product.claims.length ? (
                  <ul className="list-disc space-y-1 pl-5">
                    {product.claims.map((c) => <li key={c}>{c}</li>)}
                    <li>Fresh mint flavour</li>
                  </ul>
                ) : (
                  <p>Benefits to be confirmed.</p>
                )}
              </Panel>
              <Panel title="Delivery & returns">
                <p>Flat-rate delivery of {formatPrice(site.shippingFlat)}, free on orders over {formatPrice(site.freeShippingThreshold)}. Delivery and returns policies are placeholders until fulfilment partners are confirmed.</p>
              </Panel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
