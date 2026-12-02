"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-sky"
    />
  );
}

export function Toast() {
  const { toast, drawerOpen } = useCart();
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[90] -translate-x-1/2">
      <AnimatePresence>
        {toast && !drawerOpen && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-3 rounded-full bg-navy px-5 py-3 text-sm text-frost shadow-2xl"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-sky text-navy-deep">
              <Check size={14} />
            </span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
