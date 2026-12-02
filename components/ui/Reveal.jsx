"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import SplitHeading from "./SplitHeading";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1];

const VARIANTS = {
  up: { opacity: 0, y: 50, filter: "blur(8px)" },
  left: { opacity: 0, x: -80, rotateY: 18, filter: "blur(6px)" },
  right: { opacity: 0, x: 80, rotateY: -18, filter: "blur(6px)" },
  zoom: { opacity: 0, scale: 0.82, filter: "blur(10px)" },
  flip: { opacity: 0, rotateX: -70, y: 40, transformOrigin: "50% 100%" },
  swing: { opacity: 0, rotate: -6, y: 60, transformOrigin: "0% 100%" },
};

export default function Reveal({ children, delay = 0, className, as = "div", amount = 0.25, variant = "up" }) {
  const reduce = useReducedMotion();
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : VARIANTS[variant]}
      whileInView={{
        opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, rotateY: 0, filter: "blur(0px)",
        // Drop the filter afterwards so it never flattens 3D children or blocks backdrop blur.
        transitionEnd: { filter: "none" },
      }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

export function RevealImage({ children, className, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1200 }}
      initial={reduce ? false : { clipPath: "inset(18% 12% 18% 12% round 40px)", rotateX: 14, scale: 0.92, opacity: 0.3 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", rotateX: 0, scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.4, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Pointer-tracked 3D tilt with a soft moving highlight. */
export function Tilt({ children, className, max = 10, glare = true, as = "div" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 220, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 220, damping: 20 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const bg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.35), transparent 50%)`;
  const Comp = motion[as] ?? motion.div;

  return (
    <Comp
      ref={ref}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={cn("group/tilt relative", className)}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden
          style={{ background: bg }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover/tilt:opacity-100"
        />
      )}
    </Comp>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", className }) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className ?? ""}`}>
      {eyebrow && (
        <Reveal variant={center ? "zoom" : "left"}>
          <p className={`eyebrow mb-5 inline-flex items-center gap-3 ${tone === "light" ? "text-aqua" : "text-azure"}`}>
            <motion.span
              className={`h-px w-8 origin-left ${tone === "light" ? "bg-aqua" : "bg-azure"}`}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <SplitHeading className={`display text-[clamp(2.4rem,5.4vw,4.6rem)] ${tone === "light" ? "text-frost" : "text-navy"}`}>{title}</SplitHeading>
      {intro && (
        <Reveal delay={0.25}>
          <p className={`mt-6 max-w-xl text-[1.02rem] leading-relaxed ${center ? "mx-auto" : ""} ${tone === "light" ? "text-frost/75" : "text-ink/70"}`}>
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
