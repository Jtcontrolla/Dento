"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Eye, Plus, RotateCcw, Sparkles } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn, formatPrice, imgFit, imgStyle } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1];

const toneBg = {
  ice: "bg-[radial-gradient(circle_at_30%_20%,#ffffff,#bfe9ff_70%)]",
  mist: "bg-[radial-gradient(circle_at_70%_20%,#ffffff,#e4f4ff_70%)]",
  navy: "bg-[radial-gradient(circle_at_30%_20%,#3fa9ff,#003399_75%)]",
};

/** Letters that roll upward on hover. */
export function RollText({ text, className }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden", className)} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden className="relative inline-block">
          <span
            className="inline-block transition-transform duration-500 ease-[var(--ease-premium)] group-hover/card:-translate-y-full"
            style={{ transitionDelay: `${i * 14}ms` }}
          >
            {ch === " " ? " " : ch}
          </span>
          <span
            className="absolute left-0 top-full inline-block text-bright transition-transform duration-500 ease-[var(--ease-premium)] group-hover/card:-translate-y-full"
            style={{ transitionDelay: `${i * 14}ms` }}
          >
            {ch === " " ? " " : ch}
          </span>
        </span>
      ))}
    </span>
  );
}

export function AddButton({ onAdd, label = "Add to bag", className, dark }) {
  const [added, setAdded] = useState(false);
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.92 }}
      onClick={(e) => {
        e.stopPropagation();
        onAdd();
        setAdded(true);
        setTimeout(() => setAdded(false), 1600);
      }}
      className={cn(
        "group/add relative isolate inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-4 text-[0.72rem] font-semibold uppercase tracking-[0.1em]",
        dark ? "bg-frost text-navy" : "bg-navy text-frost",
        className
      )}
    >
      <span className={cn("absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-premium)] group-hover/add:scale-x-100", dark ? "bg-aqua" : "bg-bright")} />
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span key="ok" className="inline-flex items-center gap-2" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
            <Check size={15} /> Added
          </motion.span>
        ) : (
          <motion.span key="add" className="inline-flex items-center gap-2" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
            <Plus size={15} className="transition-transform duration-500 group-hover/add:rotate-90" /> {label}
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {added && (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-aqua"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 1.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/**
 * 3D product card:
 * – entrance: swings in from the side in 3D as it enters the viewport
 * – pointer: perspective tilt, moving glare, depth-layered image/badge/panel
 * – hover: image zoom + rotate, second image wipes in, letters roll
 * – flip: “Details” button (or swipe left on touch) turns it over to a details face
 */
export default function ProductCard({ product, priority = false, index = 0, className, entrance = true }) {
  const { addItem, openQuickView } = useCart();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [9, -9]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-11, 11]), { stiffness: 200, damping: 20 });
  const imgX = useSpring(useTransform(px, [0, 1], [12, -12]), { stiffness: 150, damping: 20 });
  const imgY = useSpring(useTransform(py, [0, 1], [12, -12]), { stiffness: 150, damping: 20 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.45), transparent 55%)`;

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const img = product.images[0];
  const alt = product.images[1] ?? product.images[0];
  const fromLeft = index % 2 === 0;

  return (
    <motion.article
      className={cn("group/card perspective relative", className)}
      initial={entrance && !reduce ? { opacity: 0, rotateY: fromLeft ? -40 : 40, rotateX: 18, y: 90, scale: 0.86 } : false}
      whileInView={{ opacity: 1, rotateY: 0, rotateX: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, ease: EASE, delay: (index % 4) * 0.09 }}
    >
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 60 && Math.abs(info.offset.y) < 50) setFlipped((f) => !f);
        }}
        style={{ rotateX: rx, rotateY: ry, touchAction: "pan-y" }}
        className="preserve-3d relative aspect-[3/4] w-full"
      >
        <motion.div
          className="preserve-3d absolute inset-0"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          {/* ---------- FRONT ---------- */}
          <div
            className={cn(
              "backface-hidden absolute inset-0 overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgb(0_51_153/0.45)] ring-1 ring-white/60",
              toneBg[product.tone] ?? toneBg.mist
            )}
            aria-hidden={flipped}
          >
            <Link href={`/products/${product.slug}`} tabIndex={flipped ? -1 : 0} className="focus-ring absolute inset-0 z-[1] rounded-[28px]" aria-label={product.name}>
              <motion.div style={{ x: imgX, y: imgY }} className="absolute inset-[-4%]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={priority}
                  sizes="(min-width:1280px) 26vw, (min-width:768px) 42vw, 90vw"
                  style={imgStyle(img)}
                  className={cn(imgFit(img), "transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover/card:rotate-[-2deg] group-hover/card:scale-[1.08]")}
                />
                <Image
                  src={alt.src}
                  alt=""
                  fill
                  sizes="(min-width:1280px) 26vw, (min-width:768px) 42vw, 90vw"
                  style={imgStyle(alt)}
                  className={cn(
                    imgFit(alt),
                    "[clip-path:inset(100%_0_0_0)] transition-[clip-path,transform] duration-[0.9s] ease-[var(--ease-premium)] group-hover/card:scale-[1.04] group-hover/card:[clip-path:inset(0_0_0_0)]",
                    alt.fit === "contain" && (product.tone === "navy" ? "bg-navy" : "bg-mist")
                  )}
                />
              </motion.div>
            </Link>

            {/* glare */}
            <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 z-[2] opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover/card:opacity-100" />

            {/* badges + actions */}
            <div className="pointer-events-none absolute inset-x-4 top-4 z-[3] flex items-start justify-between">
              <span className={cn("glass rounded-full px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em]", product.verified ? "text-navy" : "!bg-navy-deep/70 text-frost")}>
                {product.verified ? product.badge : "Demo product"}
              </span>
              <div className="pointer-events-auto flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  aria-label={`Show details for ${product.name}`}
                  className="glass grid h-10 w-10 place-items-center rounded-full text-navy transition-transform duration-500 hover:rotate-180"
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => openQuickView(product.slug)}
                  aria-label={`Quick view ${product.name}`}
                  className="glass grid h-10 w-10 translate-x-0 place-items-center rounded-full text-navy transition-all duration-500 hover:scale-110 lg:translate-x-14 lg:opacity-0 lg:group-hover/card:translate-x-0 lg:group-hover/card:opacity-100"
                >
                  <Eye size={16} />
                </button>
              </div>
            </div>

            {/* glass info panel */}
            <div className="glass absolute inset-x-3 bottom-3 z-[3] rounded-[22px] p-4 text-navy transition-transform duration-700 ease-[var(--ease-premium)] group-hover/card:-translate-y-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-azure/80">{product.categoryLabel} · {product.size}</p>
                  <h3 className="mt-1 font-serif text-[1.55rem] font-semibold leading-tight">
                    <RollText text={product.name} />
                  </h3>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-bold tabular-nums">{formatPrice(product.price)}</p>
                  {product.compareAt && <p className="text-[0.7rem] tabular-nums text-ink/45 line-through">{formatPrice(product.compareAt)}</p>}
                </div>
              </div>
              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[var(--ease-premium)] group-hover/card:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="flex items-center gap-2 pt-3">
                    <AddButton onAdd={() => addItem(product.slug, 1)} className="flex-1" />
                    <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`} className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 transition hover:bg-navy hover:text-frost">
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- BACK ---------- */}
          <div
            className="backface-hidden deep-gradient absolute inset-0 flex flex-col overflow-hidden rounded-[28px] p-6 text-frost [transform:rotateY(180deg)]"
            aria-hidden={!flipped}
          >
            <div className="flex items-start justify-between">
              <span className="glass-dark rounded-full px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em]">{product.categoryLabel}</span>
              <button
                type="button"
                tabIndex={flipped ? 0 : -1}
                onClick={() => setFlipped(false)}
                aria-label="Flip back"
                className="glass-dark grid h-10 w-10 place-items-center rounded-full transition-transform duration-500 hover:-rotate-180"
              >
                <RotateCcw size={16} />
              </button>
            </div>
            <h3 className="display mt-6 text-[2.2rem]">{product.name}</h3>
            <p className="mt-1 text-sm text-aqua">{product.size} · {formatPrice(product.price)}</p>
            <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-frost/75">{product.short}</p>
            {product.claims.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {product.claims.map((c) => (
                  <li key={c} className="glass-dark rounded-full px-3 py-1 text-[0.7rem]">{c}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 flex items-center gap-2 text-xs text-frost/60"><Sparkles size={14} /> Demo listing — details to be confirmed</p>
            )}
            <div className="mt-auto flex gap-2 pt-5">
              <AddButton dark onAdd={() => addItem(product.slug, 1)} className="flex-1" />
              <Link href={`/products/${product.slug}`} tabIndex={flipped ? 0 : -1} className="glass-dark grid h-11 w-11 place-items-center rounded-full hover:bg-frost/20" aria-label={`View ${product.name}`}>
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}
