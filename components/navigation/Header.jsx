"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { useCart } from "@/components/cart/CartProvider";
import { lockScroll } from "@/components/ui/SmoothScroll";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Fixed header. It stays in place through the hero (or the first screen on inner pages)
 * and then slides away for good — it does not pop back when scrolling up mid-page.
 * It only returns once the visitor is back inside the hero / top area.
 * A floating glass bag button takes over while the header is away.
 */
function heroLimit() {
  const hero = document.getElementById("hero");
  if (hero) {
    const block = hero.parentElement?.classList.contains("pin-spacer") ? hero.parentElement : hero;
    return block.getBoundingClientRect().bottom + window.scrollY - 80;
  }
  return window.innerHeight * 0.85;
}

export default function Header() {
  const pathname = usePathname();
  const { count, hydrated, openDrawer } = useCart();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setHidden(window.scrollY > heroLimit()));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    lockScroll(menuOpen);
    return () => lockScroll(false);
  }, [menuOpen]);

  const dark = pathname === "/" || pathname === "/about";
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-120%" : "0%", opacity: hidden && !menuOpen ? 0 : 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4"
      >
        <div
          className={cn(
            "mx-auto flex h-[60px] max-w-[1400px] items-center justify-between gap-6 rounded-full pl-6 pr-2 transition-colors duration-500",
            dark || menuOpen ? "glass-dark text-frost" : "glass text-navy"
          )}
        >
          <Logo tone={dark || menuOpen ? "light" : "dark"} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => {
                const active = isActive(l.href);
                return (
                  <li key={l.href} className="relative">
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className={cn("absolute inset-0 rounded-full", dark ? "bg-frost/15" : "bg-navy/10")}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className="focus-ring group relative block overflow-hidden rounded-full px-4 py-2 text-[0.82rem] font-medium"
                    >
                      <span className="block transition-transform duration-500 ease-[var(--ease-premium)] group-hover:-translate-y-full">{l.label}</span>
                      <span aria-hidden className="absolute inset-x-4 top-full block transition-transform duration-500 ease-[var(--ease-premium)] group-hover:-translate-y-full">
                        {l.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <Link href="/shop" className={cn("btn hidden !px-5 !py-2.5 sm:inline-flex", dark ? "btn-light" : "btn-primary")}>
              Shop now
            </Link>
            <CartButton count={count} hydrated={hydrated} onClick={openDrawer} />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="focus-ring grid h-11 w-11 place-items-center rounded-full lg:hidden"
            >
              {menuOpen ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Floating bag once the header has gone */}
      <AnimatePresence>
        {hidden && !menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8"
          >
            <div className="glass rounded-full p-1.5 text-navy">
              <CartButton count={count} hydrated={hydrated} onClick={openDrawer} big />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="deep-gradient fixed inset-0 z-40 flex flex-col text-frost lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center pt-24">
              <ul className="space-y-1">
                {[...navLinks, { href: "/contact", label: "Contact" }, { href: "/cart", label: "Bag" }].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -40, rotateX: -50 }}
                    animate={{ opacity: 1, x: 0, rotateX: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className="display block py-1 text-[2.8rem] aria-[current=page]:text-aqua"
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-x pb-10 text-sm text-frost/60">{site.tagline}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function CartButton({ count, hydrated, onClick, big }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open bag, ${hydrated ? count : 0} items`}
      className={cn("focus-ring relative grid place-items-center rounded-full transition-transform hover:scale-105", big ? "h-14 w-14 bg-navy text-frost" : "h-11 w-11")}
    >
      <ShoppingBag size={big ? 22 : 20} strokeWidth={1.6} />
      <AnimatePresence>
        {hydrated && count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.3, opacity: 0, rotate: -90 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-sky px-1 text-[0.65rem] font-bold text-navy-deep"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
