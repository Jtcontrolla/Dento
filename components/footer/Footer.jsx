import Link from "next/link";
import Logo from "@/components/ui/Logo";
import NewsletterForm from "./NewsletterForm";
import { site } from "@/lib/site";

const cols = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/products/daily-care-toothpaste", label: "Daily Care Toothpaste" },
      { href: "/shop?category=bundles", label: "Bundles" },
      { href: "/cart", label: "Your bag" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "Our Story" },
      { href: "/ingredients", label: "Ingredients" },
      { href: "/journal", label: "Journal" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="deep-gradient relative overflow-hidden text-frost">
      <div className="container-x relative pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 text-sm leading-relaxed text-frost/60">{site.description}</p>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 text-sm text-frost/75 hover:text-frost">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="eyebrow text-aqua">{c.title}</p>
              <ul className="mt-6 space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline pb-0.5 text-sm text-frost/75 hover:text-frost">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="eyebrow text-aqua">The DENTO letter</p>
            <p className="mt-6 font-serif text-2xl leading-snug text-frost">
              Rituals, routines and new arrivals — a few times a season.
            </p>
            <div className="mt-6">
              <NewsletterForm tone="light" />
            </div>
          </div>
        </div>

        <p aria-hidden className="pointer-events-none mt-24 select-none text-center font-sans text-[clamp(5rem,22vw,20rem)] font-extrabold italic leading-[0.8] tracking-[-0.04em] text-frost/[0.07]">
          DENTO
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-frost/10 pt-8 text-xs text-frost/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.contact.manufacturer}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-frost">Privacy policy</Link>
            <Link href="/terms" className="hover:text-frost">Terms &amp; conditions</Link>
            <Link href="/contact" className="hover:text-frost">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
