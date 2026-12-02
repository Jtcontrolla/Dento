"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import SplitHeading from "@/components/ui/SplitHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Applies coverflow transforms to every card based on its distance from the viewport centre. */
function coverflow(cards, strength = 1) {
  const vw = window.innerWidth;
  cards.forEach((c) => {
    const r = c.getBoundingClientRect();
    const d = gsap.utils.clamp(-1.6, 1.6, (r.left + r.width / 2 - vw / 2) / (vw / 2));
    gsap.set(c, {
      rotateY: -d * 26 * strength,
      z: -Math.abs(d) * 160 * strength,
      y: Math.abs(d) * 26 * strength,
      scale: 1 - Math.abs(d) * 0.07 * strength,
      transformOrigin: d > 0 ? "left center" : "right center",
    });
  });
}

export default function FeaturedCoverflow({ products }) {
  const root = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray("[data-cf-card]", track.current);
        const dist = () => track.current.scrollWidth - window.innerWidth;
        const update = () => coverflow(cards, 1);
        gsap.to(track.current, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            start: "top top",
            end: () => `+=${dist()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              update();
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
            onRefresh: update,
          },
        });
        gsap.to("[data-cf-ghost]", {
          xPercent: -35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true },
        });
        update();
      });
    },
    { scope: root }
  );

  // Touch / tablet: native swipe rail with the same 3D falloff.
  useEffect(() => {
    const el = track.current;
    const mq = window.matchMedia("(max-width: 1023px)");
    if (!mq.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...el.querySelectorAll("[data-cf-card]")];
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        coverflow(cards, 0.7);
        if (bar.current) bar.current.style.transform = `scaleX(${el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)})`;
      });
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={root} id="collection" className="sky-gradient relative overflow-hidden lg:h-[100svh]">
      <p
        data-cf-ghost
        aria-hidden
        className="pointer-events-none absolute -bottom-[4vw] left-0 select-none whitespace-nowrap font-sans text-[18vw] font-extrabold italic leading-none tracking-[-0.04em] text-white/70"
      >
        DAILY ESSENTIALS · DAILY ESSENTIALS
      </p>

      <div
        ref={track}
        className="no-scrollbar perspective relative flex h-full snap-x snap-mandatory items-center gap-6 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] py-24 lg:snap-none lg:gap-10 lg:overflow-visible lg:py-0"
        style={{ perspective: "1600px" }}
      >
        <div className="w-[82vw] shrink-0 snap-start sm:w-[420px] lg:w-[34vw] lg:max-w-[520px]">
          <p className="eyebrow text-azure">The collection</p>
          <SplitHeading as="h2" className="display mt-5 text-[clamp(2.6rem,5vw,4.6rem)] text-navy">
            Meet your new <em className="text-gradient italic">daily essentials.</em>
          </SplitHeading>
          <p className="mt-6 max-w-sm text-ink/70">
            Hover to tilt, tap the arrow to flip a card, or swipe it on touch screens. Scroll to glide through the range.
          </p>
          <Link href="/shop" className="btn btn-primary mt-8">
            View all products <ArrowRight size={15} />
          </Link>
          <div className="mt-10 h-[3px] w-48 overflow-hidden rounded-full bg-navy/10">
            <div ref={bar} className="h-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-azure to-sky" />
          </div>
          <p className="mt-4 text-xs text-ink/50">Whitening, Herbal and Sensitive Care are demonstration listings.</p>
        </div>

        {products.map((p, i) => (
          <div key={p.slug} data-cf-card className="preserve-3d w-[78vw] shrink-0 snap-center sm:w-[360px] lg:w-[min(26vw,380px)]">
            <ProductCard product={p} index={i} entrance={false} priority={i < 2} />
          </div>
        ))}
        <div aria-hidden className="w-[4vw] shrink-0" />
      </div>
    </section>
  );
}
