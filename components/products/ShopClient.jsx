"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { categories, products } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name A–Z" },
];

const MAX_PRICE = Math.ceil(Math.max(...products.map((p) => p.price)));

export default function ShopClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Read initial category from the URL (?category=bundles) without forcing dynamic rendering.
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (c && categories.some((x) => x.id === c)) setCategory(c);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (category === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", category);
    window.history.replaceState(null, "", url);
  }, [category]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (p.price > maxPrice) return false;
      if (verifiedOnly && !p.verified) return false;
      if (!q) return true;
      return [p.name, p.short, p.categoryLabel, ...(p.claims ?? []), ...(p.ingredients ?? [])].join(" ").toLowerCase().includes(q);
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, category, sort, maxPrice, verifiedOnly]);

  const activeFilters = (maxPrice < MAX_PRICE ? 1 : 0) + (verifiedOnly ? 1 : 0);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setSort("featured");
    setMaxPrice(MAX_PRICE);
    setVerifiedOnly(false);
  };

  return (
    <section className="sky-gradient pb-32">
      <div className="glass sticky top-3 z-30 mx-3 rounded-[28px] md:mx-5">
        <div className="container-x flex flex-wrap items-center gap-3 py-4">
          <div role="tablist" aria-label="Categories" className="no-scrollbar -mx-1 flex flex-1 gap-2 overflow-x-auto px-1">
            {categories.map((c) => {
              const n = c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={category === c.id}
                  onClick={() => setCategory(c.id)}
                  className="focus-ring shrink-0 rounded-full border border-line px-4 py-2 text-sm transition-colors aria-selected:border-navy aria-selected:bg-navy aria-selected:text-frost hover:border-navy/50"
                >
                  {c.label} <span className="ml-1 text-xs opacity-60">{n}</span>
                </button>
              );
            })}
          </div>

          <label className="relative flex min-w-[200px] flex-1 items-center sm:max-w-xs">
            <span className="sr-only">Search products</span>
            <Search size={16} className="pointer-events-none absolute left-4 text-ink/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, ingredients…"
              className="field !rounded-full !py-2.5 !pl-10"
            />
          </label>

          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !rounded-full !py-2.5 !pr-9">
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            aria-controls="shop-filters"
            className="btn btn-outline-dark !py-2.5"
          >
            <SlidersHorizontal size={15} /> Filters{activeFilters ? ` (${activeFilters})` : ""}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {filtersOpen && (
            <motion.div
              id="shop-filters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line"
            >
              <div className="container-x flex flex-wrap items-center gap-x-10 gap-y-5 py-5">
                <label className="flex items-center gap-4 text-sm">
                  <span className="whitespace-nowrap text-ink/70">Max price</span>
                  <input
                    type="range"
                    min={5}
                    max={MAX_PRICE}
                    step={0.5}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-44 accent-navy"
                    aria-valuetext={formatPrice(maxPrice)}
                  />
                  <span className="w-16 font-semibold tabular-nums text-navy">{formatPrice(maxPrice)}</span>
                </label>
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="h-4 w-4 accent-navy" />
                  Available now (hide demo products)
                </label>
                <button onClick={reset} className="link-underline ml-auto pb-0.5 text-sm text-navy">Reset all</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="container-x pt-10">
        <p className="mb-10 text-sm text-ink/60" aria-live="polite">
          Showing {results.length} of {products.length} products
        </p>

        {results.length === 0 ? (
          <div className="flex flex-col items-center rounded-[28px] bg-mist px-6 py-24 text-center">
            <p className="display text-4xl text-navy">Nothing matches — yet.</p>
            <p className="mt-3 max-w-sm text-sm text-ink/60">Try a different search or clear your filters to see the full collection.</p>
            <button onClick={reset} className="btn btn-primary mt-8"><X size={15} /> Clear filters</button>
          </div>
        ) : (
          <motion.div layout className="perspective grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((p, i) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.7, rotateY: 60 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, x: -160, rotate: -12, scale: 0.8, transition: { duration: 0.45 } }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
                >
                  <ProductCard product={p} index={i} priority={i < 3} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <p className="mt-20 text-center text-xs text-ink/50">
          Products marked “Demo product” are placeholder listings. Prices are indicative and will be confirmed before launch.
        </p>
      </div>
    </section>
  );
}
