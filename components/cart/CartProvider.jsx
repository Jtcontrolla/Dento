"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { getProduct } from "@/lib/products";
import { site } from "@/lib/site";

const STORAGE_KEY = "dento-cart-v1";
const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const existing = state.find((i) => i.slug === action.slug);
      if (existing) {
        return state.map((i) => (i.slug === action.slug ? { ...i, qty: Math.min(99, i.qty + action.qty) } : i));
      }
      return [...state, { slug: action.slug, qty: action.qty }];
    }
    case "set":
      if (action.qty <= 0) return state.filter((i) => i.slug !== action.slug);
      return state.map((i) => (i.slug === action.slug ? { ...i, qty: Math.min(99, action.qty) } : i));
    case "remove":
      return state.filter((i) => i.slug !== action.slug);
    case "clear":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          dispatch({ type: "hydrate", items: parsed.filter((i) => getProduct(i.slug) && i.qty > 0) });
        }
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addItem = useCallback((slug, qty = 1, { openDrawer = true } = {}) => {
    dispatch({ type: "add", slug, qty });
    const p = getProduct(slug);
    setToast({ id: Date.now(), message: `${p?.name ?? "Item"} added to your bag` });
    if (openDrawer) setDrawerOpen(true);
  }, []);

  const value = useMemo(() => {
    const lines = items
      .map((i) => ({ ...i, product: getProduct(i.slug) }))
      .filter((l) => l.product)
      .map((l) => ({ ...l, lineTotal: l.product.price * l.qty }));
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);
    const shipping = subtotal === 0 || subtotal >= site.freeShippingThreshold ? 0 : site.shippingFlat;
    return {
      items: lines,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      hydrated,
      addItem,
      setQty: (slug, qty) => dispatch({ type: "set", slug, qty }),
      removeItem: (slug) => dispatch({ type: "remove", slug }),
      clear: () => dispatch({ type: "clear" }),
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      quickView,
      openQuickView: (slug) => setQuickView(slug),
      closeQuickView: () => setQuickView(null),
      toast,
    };
  }, [items, hydrated, addItem, drawerOpen, quickView, toast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
