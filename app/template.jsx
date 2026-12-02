"use client";

import { motion, useReducedMotion } from "framer-motion";

// Re-mounts on every navigation: a blue curtain lifts away and the page fades up.
// Only opacity is animated on the page wrapper so ScrollTrigger pinning keeps working.
export default function Template({ children }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[95] origin-top deep-gradient"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
        >
          <motion.span
            className="absolute inset-0 grid place-items-center font-sans text-[clamp(2.5rem,8vw,6rem)] font-extrabold italic tracking-tight text-frost"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            DENTO
          </motion.span>
        </motion.div>
      )}
      <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }}>
        {children}
      </motion.div>
    </>
  );
}
