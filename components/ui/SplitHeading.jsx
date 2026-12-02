"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Masked word-by-word heading reveal. The real DOM is split after mount (and reverted on
 * unmount), so server and client markup stay identical and inline elements like <em> survive.
 */
export default function SplitHeading({ as: Tag = "h2", children, className, delay = 0 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "split-word" });
        // Keep gradient text visible: move the gradient from the wrapper onto each word.
        el.querySelectorAll(".text-gradient").forEach((g) => {
          g.querySelectorAll(".split-word").forEach((w) => w.classList.add("text-gradient"));
          g.classList.remove("text-gradient");
        });
        gsap.set(el, { autoAlpha: 1 });
        gsap.from(split.words, {
          yPercent: 115,
          rotate: 7,
          opacity: 0,
          transformOrigin: "0% 100%",
          duration: 1,
          ease: "power4.out",
          stagger: 0.06,
          delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
        return () => split.revert();
      });
      mm.add("(prefers-reduced-motion: reduce)", () => gsap.set(el, { autoAlpha: 1 }));
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={`split-heading ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
