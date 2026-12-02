"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import ScrollVideo from "@/components/videos/ScrollVideo";
import { useCart } from "@/components/cart/CartProvider";
import { IMG, VID } from "@/lib/utils";

function heroScenes(tl, q, { mobile }) {
  // 0.00 – 0.22  Opening statement over the dark water
  tl.fromTo(q("[data-hero-intro]"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -60, duration: 0.12, stagger: 0.012, ease: "power2.in" }, 0.14)
    .fromTo(q("[data-hero-cue]"), { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 0.6, duration: 0.06 }, 0.06)
    .to(q("[data-hero-giant]"), { yPercent: -30, autoAlpha: 0, duration: 0.25 }, 0.05);

  // 0.30 – 0.80  Floating product information cards as the tube rises from the ice
  tl.fromTo(
    q("[data-hero-card='a']"),
    { autoAlpha: 0, x: mobile ? 0 : -60, y: mobile ? 30 : 0 },
    { autoAlpha: 1, x: 0, y: 0, duration: 0.1, ease: "power2.out" },
    0.32
  )
    .fromTo(
      q("[data-hero-card='b']"),
      { autoAlpha: 0, x: mobile ? 0 : 60, y: mobile ? 30 : 0 },
      { autoAlpha: 1, x: 0, y: 0, duration: 0.1, ease: "power2.out" },
      0.38
    )
    .to(q("[data-hero-card]"), { y: mobile ? -20 : -40, duration: 0.3 }, 0.48)
    .to(q("[data-hero-card]"), { autoAlpha: 0, duration: 0.06, stagger: 0.02 }, 0.62);

  // 0.64 – 0.80  Macro shot caption
  tl.fromTo(
    q("[data-hero-caption]"),
    { autoAlpha: 0, y: 40 },
    { autoAlpha: 1, y: 0, duration: 0.07, ease: "power2.out" },
    0.64
  ).to(q("[data-hero-caption]"), { autoAlpha: 0, y: -30, duration: 0.06 }, 0.78);

  // 0.84 – 1.00  Closing line + CTA
  tl.fromTo(q("[data-hero-shade-end]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.84).fromTo(
    q("[data-hero-outro] > *"),
    { autoAlpha: 0, y: 50 },
    { autoAlpha: 1, y: 0, duration: 0.08, stagger: 0.025, ease: "power2.out" },
    0.86
  );
}

export default function Hero() {
  const { addItem } = useCart();

  return (
    <ScrollVideo
      label="DENTO — Freshness, reimagined"
      src={VID("hero.mp4")}
      mobileSrc={VID("hero-mobile.mp4")}
      poster={IMG("hero-poster.jpg")}
      stillPoster={IMG("still-swirl.webp")}
      length={360}
      mobileLength={260}
      scenes={heroScenes}
    >
      {/* Legibility shades */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(0_26_77/0.7)_0%,rgb(0_26_77/0.25)_45%,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-deep/70 to-transparent" />
      <div aria-hidden data-hero-shade-end className="pointer-events-none invisible absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_26_77/0.25),rgb(0_26_77/0.85))]" />

      {/* Oversized typographic backdrop */}
      <p
        aria-hidden
        data-hero-giant
        className="pointer-events-none absolute right-[-2vw] top-[12vh] select-none font-sans text-[22vw] font-extrabold italic leading-none tracking-[-0.04em] text-frost/[0.06] max-md:hidden"
      >
        DENTO
      </p>

      {/* 01 — Opening statement: split composition */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="container-x h-full"><div className="relative h-full">
          {/* Eyebrow, top-left */}
          <p data-hero-intro className="eyebrow absolute left-0 top-[16vh] flex items-center gap-3 text-aqua md:top-[17vh]">
            <span className="h-px w-10 bg-sky" /> Daily Care Toothpaste · 120 g
          </p>

          {/* Headline, staggered across the left half */}
          <h1 data-hero-intro className="display absolute left-0 top-[24vh] text-[clamp(2.9rem,6.4vw,6.2rem)] leading-[0.92] text-frost md:top-[27vh]">
            <span className="block overflow-hidden pb-[0.08em]"><span className="hero-rise block" style={{ animationDelay: "0.9s" }}>Freshness,</span></span>
            <span className="block overflow-hidden pb-[0.12em] pl-[8vw]"><span className="hero-rise block italic text-aqua" style={{ animationDelay: "1.05s" }}>reimagined.</span></span>
          </h1>

          {/* Supporting copy, lower-left */}
          <div data-hero-intro className="hero-fade absolute bottom-[30vh] left-0 max-w-[19rem] md:bottom-[12vh]">
            <span className="mb-4 block h-px w-16 bg-frost/40" />
            <p className="text-[0.95rem] leading-relaxed text-frost/75">
              A more thoughtful approach to everyday oral care. Simple rituals. Beautifully considered.
            </p>
          </div>

          {/* CTA glass card, lower-right */}
          <div data-hero-intro className="hero-fade glass-dark pointer-events-auto absolute bottom-[5vh] left-0 right-0 rounded-[28px] p-3 text-frost md:bottom-[10vh] md:left-auto md:w-[340px]">
            <div className="flex items-center gap-3 p-2">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-ice">
                <Image src={IMG("pack-gradient.webp")} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-aqua">The signature</p>
                <p className="font-serif text-xl leading-tight">Daily Care Toothpaste</p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Magnetic>
                <Link href="/shop" className="btn btn-light w-full !px-3 !text-[0.7rem]">
                  Explore <ArrowRight size={14} />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/about" className="btn btn-ghost w-full !px-3 !text-[0.7rem] text-frost">
                  Our story
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Rotating scroll badge, right-middle */}
          <button
            type="button"
            data-hero-cue
            onClick={() => (window.__lenis ? window.__lenis.scrollTo(window.innerHeight * 1.2, { duration: 2 }) : window.scrollBy({ top: window.innerHeight * 1.2, behavior: "smooth" }))}
            aria-label="Scroll to explore"
            className="focus-ring pointer-events-auto absolute right-0 top-[30vh] hidden h-32 w-32 place-items-center rounded-full text-frost md:grid"
          >
            <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <path id="hero-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-current text-[8.5px] font-semibold uppercase tracking-[0.32em]">
                <textPath href="#hero-circle">Scroll to explore · Freshness ·</textPath>
              </text>
            </svg>
            <span className="glass-dark grid h-12 w-12 place-items-center rounded-full">
              <ArrowDown size={18} />
            </span>
          </button>
        </div></div>
      </div>

      {/* 02 — Floating product cards */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="container-x h-full"><div className="relative h-full">
          <div
            data-hero-card="a"
            className="invisible pointer-events-auto absolute left-0 top-[11vh] flex w-[260px] items-center gap-3 glass-dark rounded-2xl p-3 text-frost md:left-0 md:top-[30vh] md:w-[300px]"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-mist">
              <Image src={IMG("podium.webp")} alt="" fill sizes="64px" className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-aqua">Signature</p>
              <p className="font-serif text-xl leading-tight">Daily Care Toothpaste</p>
              <p className="text-xs text-frost/60">Net wt 120 g · Mint</p>
            </div>
          </div>

          <div
            data-hero-card="b"
            className="invisible pointer-events-auto absolute bottom-[5vh] right-0 w-[260px] glass-dark rounded-2xl p-5 text-frost md:bottom-auto md:right-0 md:top-[52vh] md:w-[300px]"
          >
            <div className="flex items-start justify-between">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-aqua">On every pack</p>
              <ArrowUpRight size={16} className="text-frost/60" />
            </div>
            <ul className="mt-3 space-y-1.5 font-serif text-[1.35rem] leading-tight">
              <li>Whitening</li>
              <li>Cavity Protection</li>
              <li>Enamel Protection</li>
            </ul>
            <p className="mt-3 text-[0.7rem] text-frost/50">Claims as printed on DENTO Daily Care packaging.</p>
          </div>
        </div></div>
      </div>

      {/* 03 — Macro caption */}
      <div data-hero-caption className="invisible pointer-events-none absolute bottom-[12vh] left-0 z-10 w-full">
        <div className="container-x">
          <p className="eyebrow text-aqua">The details</p>
          <p className="display mt-3 max-w-xl text-[clamp(2.4rem,5vw,4.5rem)] text-frost">
            Clean. Cool. <em className="italic text-aqua">Considered.</em>
          </p>
        </div>
      </div>

      {/* 04 — Outro */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center pb-[9vh] text-center">
        <div data-hero-outro className="container-x flex flex-col items-center">
          <p className="eyebrow invisible text-aqua">Everyday care</p>
          <p className="display invisible mt-4 max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)] text-frost">
            Extraordinary <em className="italic text-aqua">smiles.</em>
          </p>
          <div className="invisible pointer-events-auto mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => addItem("daily-care-toothpaste")} className="btn btn-light">
              Add Daily Care to bag
            </button>
            <Link href="/products/daily-care-toothpaste" className="btn btn-ghost text-frost">
              View product
            </Link>
          </div>
        </div>
      </div>
    </ScrollVideo>
  );
}
