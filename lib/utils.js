import { site } from "./site";

const formatter = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
});

export function formatPrice(value) {
  return formatter.format(value ?? 0);
}

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

export const IMG = (name) => `/assets/images/${name}`;
export const VID = (name) => `/assets/videos/${name}`;

// How a catalogue image should sit in a fixed-ratio frame.
export function imgFit(im) {
  return im?.fit === "contain" ? "object-contain p-[7%]" : "object-cover";
}
export function imgStyle(im) {
  return im?.position ? { objectPosition: im.position } : undefined;
}
