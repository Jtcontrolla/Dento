"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { ingredientFamilies, ingredients } from "@/lib/ingredients";
import { Tilt } from "@/components/ui/Reveal";

const EASE = [0.22, 1, 0.36, 1];

function FlipIngredient({ ing, index }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.li
      layout
      className="perspective list-none"
      initial={{ opacity: 0, rotateX: -50, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
      exit={{ opacity: 0, rotateY: 90, scale: 0.8, transition: { duration: 0.4 } }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.05 }}
    >
      <Tilt max={7} glare={false} className="rounded-[26px]">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          aria-label={`${ing.name}: ${flipped ? "hide" : "show"} details`}
          className="focus-ring block w-full rounded-[26px] text-left"
        >
          <motion.div
            className="preserve-3d relative aspect-[4/5] w-full"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* front */}
            <div className="backface-hidden group absolute inset-0 overflow-hidden rounded-[26px] shadow-[0_30px_60px_-30px_rgb(0_51_153/0.5)]">
              <Image src={ing.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-110 group-hover:-rotate-2" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent" />
              <span className="glass absolute left-5 top-5 rounded-full px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-navy">{ing.family}</span>
              <span className="glass absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full text-navy transition-transform duration-500 group-hover:rotate-180">
                <RotateCcw size={15} />
              </span>
              <div className="glass-dark absolute inset-x-4 bottom-4 rounded-[20px] p-5 text-frost">
                <h3 className="display text-[2rem]">{ing.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-frost/75">{ing.role}</p>
              </div>
            </div>
            {/* back */}
            <div className="backface-hidden deep-gradient absolute inset-0 flex flex-col rounded-[26px] p-7 text-frost [transform:rotateY(180deg)]">
              <span className="glass-dark w-fit rounded-full px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em]">{ing.family}</span>
              <h3 className="display mt-5 text-[2.3rem]">{ing.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-frost/80">{ing.description}</p>
              <p className="mt-auto pt-4 text-[0.66rem] uppercase tracking-[0.16em] text-aqua">Role in formula</p>
              <p className="mt-1 text-sm">{ing.role}</p>
              <p className="mt-4 text-[0.66rem] uppercase tracking-[0.16em] text-aqua">Found in</p>
              <p className="mt-1 text-sm">Daily Care · Duo · Family Ritual Set</p>
            </div>
          </motion.div>
        </button>
      </Tilt>
    </motion.li>
  );
}

export default function IngredientGrid() {
  const [family, setFamily] = useState("All");
  const list = family === "All" ? ingredients : ingredients.filter((i) => i.family === family);
  const families = ingredientFamilies.filter((f) => f === "All" || ingredients.some((i) => i.family === f));

  return (
    <div>
      <div role="tablist" aria-label="Filter by ingredient type" className="no-scrollbar -mx-1 mb-12 flex gap-2 overflow-x-auto px-1 py-1">
        {families.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={family === f}
            onClick={() => setFamily(f)}
            className="focus-ring relative shrink-0 rounded-full px-4 py-2 text-sm text-navy transition-colors aria-selected:text-frost"
          >
            {family === f && (
              <motion.span layoutId="ing-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>
      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((ing, i) => (
            <FlipIngredient key={ing.slug} ing={ing} index={i} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
