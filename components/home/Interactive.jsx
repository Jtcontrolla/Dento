"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Hand, Quote } from "lucide-react";
import { ingredients } from "@/lib/ingredients";
import { reviews } from "@/lib/reviews";
import { IMG, cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1];
const wrap = (min, max, v) => ((((v - min) % (max - min)) + (max - min)) % (max - min)) + min;

/* ---------------------------------------------------------------- Velocity marquee */
function MarqueeRow({ items, baseVelocity = -2.5, className }) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [8, -8]);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    base.set(base.get() + move);
  });

  const row = [...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div style={{ x, skewX: skew }} className={cn("flex w-max", className)}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center">
                <span className="px-6">{t}</span>
                <span className="text-sky">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  const a = ["Whitening", "Cavity Protection", "Enamel Protection", "Fresh Mint", "Net wt 120 g"];
  const b = ["Brush twice daily", "Two minutes", "A pea-sized amount", "Everyday care", "Extraordinary smiles"];
  return (
    <section aria-label="DENTO highlights" className="deep-gradient relative overflow-hidden py-10 text-frost">
      <MarqueeRow items={a} baseVelocity={-3} className="font-sans text-[clamp(2rem,5vw,4.2rem)] font-extrabold italic tracking-tight" />
      <MarqueeRow items={b} baseVelocity={2.5} className="mt-3 font-serif text-[clamp(1.4rem,3vw,2.4rem)] italic text-aqua" />
    </section>
  );
}

/* ---------------------------------------------------------------- Count up */
export function CountUp({ to, suffix = "", className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: EASE, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {v}
      {suffix}
    </span>
  );
}

/* ---------------------------------------------------------------- Draggable polaroid */
export function DragCard({ children, className }) {
  const [hint, setHint] = useState(true);
  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.6}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
      whileDrag={{ scale: 1.08, rotate: 6, cursor: "grabbing", zIndex: 30 }}
      whileHover={{ rotate: -3, scale: 1.03 }}
      onDragStart={() => setHint(false)}
      className={cn("relative cursor-grab touch-none", className)}
    >
      {children}
      <AnimatePresence>
        {hint && (
          <motion.span
            exit={{ opacity: 0, scale: 0.6 }}
            className="glass absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-navy"
          >
            <Hand size={12} /> Drag me
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------------------------------------------------------------- Scroll-linked 3D image */
export function ScrollRotateImage({ src, alt, className, sizes = "50vw", rotate = 8, speed = 60, priority, imgClassName }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [rotate, -rotate]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -12]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.86, 1, 0.95]);
  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { y, rotate: rotateZ, rotateX, scale, transformPerspective: 1200 }}
      className={cn("relative overflow-hidden", className)}
    >
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
    </motion.div>
  );
}

/* ---------------------------------------------------------------- Ingredients */
export function IngredientShowcase() {
  const featured = ingredients.filter((i) => i.featured);
  const [active, setActive] = useState(0);
  const item = featured[active];

  return (
    <div className="grid items-stretch gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <ul className="flex flex-col divide-y divide-frost/10 border-y border-frost/10" role="tablist" aria-label="Featured ingredients">
        {featured.map((ing, i) => {
          const on = i === active;
          return (
            <motion.li
              key={ing.slug}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
            >
              <button
                role="tab"
                aria-selected={on}
                aria-controls="ingredient-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="focus-ring group flex w-full items-start gap-6 py-7 text-left"
              >
                <span className={`mt-2 font-sans text-xs tabular-nums transition-colors ${on ? "text-aqua" : "text-frost/40"}`}>0{i + 1}</span>
                <span className="flex-1">
                  <span
                    className={`display block text-[clamp(2rem,3.6vw,3.2rem)] transition-all duration-500 ${on ? "translate-x-3 text-frost" : "text-frost/40 group-hover:translate-x-1.5 group-hover:text-frost/70"}`}
                  >
                    {ing.name}
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="block overflow-hidden pl-3"
                      >
                        <span className="block pt-3 text-sm leading-relaxed text-frost/70">{ing.description}</span>
                        <span className="mt-3 block text-xs uppercase tracking-[0.16em] text-aqua">Role · {ing.role}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <ArrowUpRight size={18} className={`mt-3 transition-all duration-500 ${on ? "rotate-45 text-aqua" : "text-frost/30"}`} />
              </button>
            </motion.li>
          );
        })}
      </ul>

      <div id="ingredient-panel" role="tabpanel" className="perspective relative min-h-[420px] lg:min-h-[560px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, rotateY: 70, x: 120, scale: 0.85 }}
            animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: -70, x: -120, scale: 0.85 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute inset-0 overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]"
          >
            <Image src={item.image} alt={item.name} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
            <div className="glass-dark absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-[24px] p-5 text-frost">
              <div>
                <p className="eyebrow text-aqua">{item.family}</p>
                <p className="display mt-2 text-4xl">{item.name}</p>
              </div>
              <Link href="/ingredients" className="btn btn-light !py-3">All ingredients</Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Benefits rail (3D, drag to scroll) */
const benefits = [
  { title: "Whitening", text: "Whitening is one of three benefits printed on every Daily Care pack.", image: IMG("still-smile-close.webp"), tag: "On pack" },
  { title: "Cavity protection", text: "Formulated with sodium fluoride — and stated on pack as cavity protection.", image: IMG("still-molecules.webp"), tag: "On pack" },
  { title: "Enamel protection", text: "The third benefit on the Daily Care pack, part of your everyday care.", image: IMG("still-macro.webp"), tag: "On pack" },
  { title: "Fresh mint flavour", text: "Mint flavour and menthol for a cool, fresh-feeling finish.", image: IMG("tube-splash-mint.webp"), tag: "Ingredients" },
  { title: "Daily oral care", text: "Made for twice-daily brushing — morning and before bed.", image: IMG("still-brushing.webp"), tag: "Directions" },
];

export function BenefitsRail() {
  const ref = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
    el.querySelectorAll("[data-rail-card]").forEach((c) => {
      const r = c.getBoundingClientRect();
      const d = Math.max(-1.5, Math.min(1.5, (r.left + r.width / 2 - mid) / el.clientWidth));
      c.style.transform = `perspective(1200px) rotateY(${-d * 22}deg) translateZ(${-Math.abs(d) * 90}px) scale(${1 - Math.abs(d) * 0.05})`;
    });
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (dir) => {
    const el = ref.current;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * (card ? card.clientWidth + 24 : 320), behavior: "smooth" });
  };

  // Mouse drag-to-scroll
  const onDown = (e) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { down: true, x: e.clientX, left: ref.current.scrollLeft, moved: false };
    ref.current.style.scrollSnapType = "none";
  };
  const onMove = (e) => {
    if (!drag.current.down) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    ref.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    if (!drag.current.down) return;
    drag.current.down = false;
    ref.current.style.scrollSnapType = "";
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.18em] text-ink/45">Drag, swipe or use the arrows</p>
        <div className="flex gap-2">
          {[[-1, canPrev, ArrowLeft, "Previous"], [1, canNext, ArrowRight, "Next"]].map(([d, can, Icon, l]) => (
            <motion.button
              key={l}
              whileTap={{ scale: 0.85 }}
              onClick={() => go(d)}
              disabled={!can}
              aria-label={`${l} benefit`}
              className="focus-ring glass grid h-12 w-12 place-items-center rounded-full text-navy transition hover:bg-navy hover:text-frost disabled:pointer-events-none disabled:opacity-30"
            >
              <Icon size={18} />
            </motion.button>
          ))}
        </div>
      </div>
      <ul
        ref={ref}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={(e) => drag.current.moved && e.preventDefault()}
        className="no-scrollbar -mx-[clamp(1.25rem,4vw,3.5rem)] flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] py-6 active:cursor-grabbing"
      >
        {benefits.map((b, i) => (
          <motion.li
            key={b.title}
            initial={{ opacity: 0, x: 160, rotateY: -45 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
            className="w-[78vw] shrink-0 snap-center sm:w-[46vw] lg:w-[30vw] xl:w-[24vw]"
          >
            <div data-rail-card className="group relative aspect-[3/4] select-none overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgb(0_51_153/0.5)] transition-transform duration-200">
              <Image src={b.image} alt="" fill draggable={false} sizes="(min-width:1280px) 24vw, (min-width:1024px) 30vw, 78vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-110 group-hover:rotate-2" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent" />
              <span className="glass absolute left-5 top-5 rounded-full px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-navy">{b.tag}</span>
              <div className="glass-dark absolute inset-x-4 bottom-4 rounded-[22px] p-5 text-frost transition-transform duration-700 ease-[var(--ease-premium)] group-hover:-translate-y-2">
                <p className="font-sans text-xs tabular-nums text-aqua">0{i + 1}</p>
                <h3 className="display mt-1 text-[2rem]">{b.title}</h3>
                <p className="grid grid-rows-[0fr] text-sm leading-relaxed text-frost/75 transition-[grid-template-rows] duration-700 group-hover:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                  <span className="overflow-hidden pt-1">{b.text}</span>
                </p>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- Flip step card */
export function FlipStep({ n, title, text, image, index }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.li
      className="perspective list-none"
      initial={{ opacity: 0, rotateX: -60, y: 80 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: EASE, delay: index * 0.15 }}
    >
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        aria-pressed={flipped}
        aria-label={`Step ${n}: ${title}. ${text}`}
        className="focus-ring block w-full rounded-[28px] text-left"
      >
        <motion.div
          className="preserve-3d relative aspect-[4/5] w-full"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="backface-hidden absolute inset-0 overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgb(0_51_153/0.5)]">
            <Image src={image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />
            <span className="absolute left-6 top-3 font-sans text-[5rem] font-extrabold italic text-frost/90 drop-shadow-lg">{n}</span>
            <div className="glass-dark absolute inset-x-4 bottom-4 flex items-center justify-between rounded-[20px] px-5 py-4 text-frost">
              <span className="display text-3xl">{title}</span>
              <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-aqua">Hover / tap</span>
            </div>
          </div>
          <div className="backface-hidden deep-gradient absolute inset-0 flex flex-col justify-between rounded-[28px] p-8 text-frost [transform:rotateY(180deg)]">
            <span className="font-sans text-[5rem] font-extrabold italic leading-none text-aqua/40">{n}</span>
            <div>
              <h3 className="display text-[2.6rem]">{title}</h3>
              <p className="mt-3 leading-relaxed text-frost/80">{text}</p>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.li>
  );
}

/* ---------------------------------------------------------------- Reviews: swipeable 3D stack */
export function ReviewsStack() {
  const [order, setOrder] = useState(() => reviews.map((_, i) => i));
  const [exitDir, setExitDir] = useState(1);
  const reduce = useReducedMotion();

  const next = (dir = 1) => {
    setExitDir(dir);
    setOrder((o) => [...o.slice(1), o[0]]);
  };
  const prev = () => {
    setExitDir(-1);
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  };

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => next(1), 7000);
    return () => clearInterval(t);
  }, [order, reduce]);

  return (
    <div className="mx-auto max-w-3xl" aria-roledescription="carousel" aria-label="Customer reviews (sample content)">
      <div className="perspective relative h-[380px] sm:h-[320px]">
        <AnimatePresence initial={false} custom={exitDir}>
          {order.slice(0, 3).reverse().map((idx) => {
            const depth = order.indexOf(idx);
            const r = reviews[idx];
            const top = depth === 0;
            return (
              <motion.figure
                key={idx}
                custom={exitDir}
                drag={top ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.9}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -100 || info.velocity.x < -500) next(-1);
                  else if (info.offset.x > 100 || info.velocity.x > 500) next(1);
                }}
                initial={{ opacity: 0, scale: 0.8, y: 60, rotateX: 20 }}
                animate={{
                  opacity: 1,
                  filter: `brightness(${1 - depth * 0.18})`,
                  scale: 1 - depth * 0.06,
                  y: depth * -26,
                  rotateX: depth * 6,
                  rotate: depth === 1 ? -2.5 : depth === 2 ? 2.5 : 0,
                  zIndex: 10 - depth,
                }}
                exit={(d) => ({ x: d * 520, rotate: d * 24, opacity: 0, transition: { duration: 0.6, ease: EASE } })}
                transition={{ duration: 0.7, ease: EASE }}
                whileDrag={{ scale: 1.03, cursor: "grabbing" }}
                className={cn(
                  "absolute inset-0 flex flex-col justify-between rounded-[32px] border border-white/20 bg-[linear-gradient(140deg,#0d5fe0_0%,#003399_55%,#001f66_100%)] p-8 text-frost shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.25)] md:p-10",
                  top ? "cursor-grab touch-pan-y" : "pointer-events-none"
                )}
                aria-hidden={!top}
              >
                <Quote size={34} strokeWidth={1} className="text-aqua" aria-hidden />
                <motion.div animate={{ opacity: top ? 1 : 0 }} transition={{ duration: 0.4, delay: top ? 0.25 : 0 }} className="flex flex-1 flex-col justify-between gap-6 pt-4">
                <blockquote className="display text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.12]">“{r.quote}”</blockquote>
                <figcaption className="flex items-center justify-between gap-4 text-sm text-frost/70">
                  <span><span className="font-semibold text-frost">{r.name}</span> · purchased {r.product}</span>
                  {top && <span className="hidden text-[0.62rem] uppercase tracking-[0.16em] text-aqua sm:inline">Swipe ←→</span>}
                </figcaption>
                </motion.div>
              </motion.figure>
            );
          })}
        </AnimatePresence>
      </div>
      <div className="mt-12 flex items-center justify-center gap-6">
        <motion.button whileTap={{ scale: 0.85 }} onClick={prev} aria-label="Previous review" className="focus-ring glass-dark grid h-12 w-12 place-items-center rounded-full text-frost hover:bg-frost hover:text-navy">
          <ArrowLeft size={18} />
        </motion.button>
        <div className="flex gap-2">
          {reviews.map((_, k) => (
            <span key={k} className={`h-1.5 rounded-full transition-all duration-500 ${order[0] === k ? "w-8 bg-aqua" : "w-1.5 bg-frost/30"}`} />
          ))}
        </div>
        <motion.button whileTap={{ scale: 0.85 }} onClick={() => next(1)} aria-label="Next review" className="focus-ring glass-dark grid h-12 w-12 place-items-center rounded-full text-frost hover:bg-frost hover:text-navy">
          <ArrowRight size={18} />
        </motion.button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Ambient loop (third supplied clip) */
export function AmbientLoop({ src, poster, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden className={className} />;
}
