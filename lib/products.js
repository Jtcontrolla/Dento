// Product catalogue.
//
// `verified: true`  → details transcribed from DENTO packaging artwork supplied in /assets
//                     (DENTO Daily Care Toothpaste, Net Wt 120g).
// `verified: false` → demonstration product. Names, copy and prices are placeholders and
//                     must be replaced with confirmed specifications before launch.
//                     Ingredients/claims are intentionally left empty rather than invented.

import { IMG } from "./utils";

export const DAILY_CARE_INGREDIENTS = [
  "Sorbitol",
  "Aqua (Water)",
  "Hydrated Silica",
  "Glycerin",
  "Sodium Lauryl Sulfate",
  "Cellulose Gum",
  "Sodium Fluoride",
  "Sodium Saccharin",
  "Flavour (Mint)",
  "Menthol",
  "Titanium Dioxide",
  "Sodium Benzoate",
];

export const DAILY_CARE_DIRECTIONS =
  "Apply a pea-sized amount of DENTO toothpaste onto a soft-bristled toothbrush. Brush thoroughly for at least two minutes, twice daily, preferably after meals and before bedtime. Spit out after brushing. Do not swallow.";

export const categories = [
  { id: "all", label: "All" },
  { id: "toothpaste", label: "Toothpaste" },
  { id: "bundles", label: "Bundles" },
];

export const products = [
  {
    slug: "daily-care-toothpaste",
    name: "Daily Care Toothpaste",
    category: "toothpaste",
    categoryLabel: "Toothpaste",
    price: 8.5,
    size: "120 g",
    verified: true,
    badge: "Signature",
    short: "The everyday essential. A fresh mint toothpaste for your morning and evening ritual.",
    description:
      "DENTO Daily Care is the toothpaste at the heart of the range — a fluoride toothpaste with a clean, cool mint flavour, made for the two moments a day that set the tone for everything else.",
    claims: ["Whitening", "Cavity Protection", "Enamel Protection"],
    claimsNote: "As stated on the DENTO Daily Care packaging.",
    ingredients: DAILY_CARE_INGREDIENTS,
    usage: DAILY_CARE_DIRECTIONS,
    images: [
      { src: IMG("pack-gradient.webp"), alt: "DENTO Daily Care box and tube on a blue gradient" },
      { src: IMG("tube-splash-mint.webp"), alt: "DENTO tube wrapped in a ribbon of water with mint leaves" },
      { src: IMG("box-tube-front.webp"), alt: "DENTO Daily Care box and tube", fit: "contain" },
      { src: IMG("box-back.webp"), alt: "Back of the DENTO box showing ingredients and directions for use", fit: "contain" },
      { src: IMG("tube-ice.webp"), alt: "DENTO tube standing on a block of ice", position: "50% 30%" },
    ],
    tone: "ice",
  },
  {
    slug: "daily-care-duo",
    name: "Daily Care Duo",
    category: "bundles",
    categoryLabel: "Bundle",
    price: 15.5,
    compareAt: 17,
    size: "2 × 120 g",
    verified: true,
    badge: "Bundle",
    short: "Two tubes of Daily Care — one for home, one for the bag you never unpack.",
    description:
      "Two tubes of DENTO Daily Care Toothpaste, bundled. The same formula, the same fresh mint, ready for a shared bathroom or a second sink.",
    claims: ["Whitening", "Cavity Protection", "Enamel Protection"],
    claimsNote: "As stated on the DENTO Daily Care packaging.",
    ingredients: DAILY_CARE_INGREDIENTS,
    usage: DAILY_CARE_DIRECTIONS,
    images: [
      { src: IMG("podium.webp"), alt: "DENTO box and tube on a podium" },
      { src: IMG("boxes-stacked.webp"), alt: "Two DENTO Daily Care boxes stacked", fit: "contain" },
      { src: IMG("box-tube-upright.webp"), alt: "DENTO box and tube standing upright", fit: "contain" },
    ],
    tone: "mist",
  },
  {
    slug: "family-ritual-set",
    name: "Family Ritual Set",
    category: "bundles",
    categoryLabel: "Bundle",
    price: 29,
    compareAt: 34,
    size: "4 × 120 g",
    verified: true,
    badge: "Best value",
    short: "Four tubes of Daily Care for the whole household. Stocked, sorted, smiling.",
    description:
      "Four tubes of DENTO Daily Care Toothpaste for households that brush together. One order keeps every sink stocked for weeks.",
    claims: ["Whitening", "Cavity Protection", "Enamel Protection"],
    claimsNote: "As stated on the DENTO Daily Care packaging.",
    ingredients: DAILY_CARE_INGREDIENTS,
    usage: DAILY_CARE_DIRECTIONS,
    images: [
      { src: IMG("pack-white.webp"), alt: "DENTO box and tube on white" },
      { src: IMG("boxes-stacked.webp"), alt: "Stacked DENTO boxes", fit: "contain" },
      { src: IMG("tube-blue.webp"), alt: "DENTO tube on blue" },
    ],
    tone: "navy",
  },
  {
    slug: "whitening-toothpaste",
    name: "Whitening Toothpaste",
    category: "toothpaste",
    categoryLabel: "Toothpaste",
    price: 9.5,
    size: "To be confirmed",
    verified: false,
    badge: "Demo",
    short: "A brightening addition to the DENTO range. Final formula and details to be confirmed.",
    description:
      "A proposed whitening-focused toothpaste for the DENTO range. This listing is demonstration content: specifications, ingredients and claims will be published once confirmed.",
    claims: [],
    ingredients: null,
    usage: null,
    images: [
      { src: IMG("pack-powder.webp"), alt: "DENTO packaging surrounded by a burst of blue powder" },
      { src: IMG("tube-blue.webp"), alt: "DENTO tube on blue" },
    ],
    tone: "ice",
  },
  {
    slug: "herbal-care-toothpaste",
    name: "Herbal Care Toothpaste",
    category: "toothpaste",
    categoryLabel: "Toothpaste",
    price: 9.5,
    size: "To be confirmed",
    verified: false,
    badge: "Demo",
    short: "A botanical-inspired proposition for the range. Formula details to be confirmed.",
    description:
      "A proposed herbal-inspired toothpaste. This listing is demonstration content only — no ingredients or benefits are claimed until the formulation is confirmed.",
    claims: [],
    ingredients: null,
    usage: null,
    images: [
      { src: IMG("mint-splash.webp"), alt: "DENTO box and tube with mint leaves and water" },
      { src: IMG("tube-splash-mint.webp"), alt: "DENTO tube with mint and water" },
    ],
    tone: "navy",
  },
  {
    slug: "sensitive-care-toothpaste",
    name: "Sensitive Care Toothpaste",
    category: "toothpaste",
    categoryLabel: "Toothpaste",
    price: 10.5,
    size: "To be confirmed",
    verified: false,
    badge: "Demo",
    short: "A gentler daily option in development. Specifications to be confirmed.",
    description:
      "A proposed sensitive-care toothpaste for the DENTO range. This listing is demonstration content only — specifications and claims will be added once verified.",
    claims: [],
    ingredients: null,
    usage: null,
    images: [
      { src: IMG("tube-blue.webp"), alt: "DENTO tube on a soft blue backdrop" },
      { src: IMG("tube-ice.webp"), alt: "DENTO tube standing on ice", position: "50% 30%" },
    ],
    tone: "mist",
  },
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getRelated(slug, n = 3) {
  const p = getProduct(slug);
  return products
    .filter((x) => x.slug !== slug)
    .sort((a, b) => (b.category === p?.category) - (a.category === p?.category))
    .slice(0, n);
}

export const featuredSlugs = [
  "daily-care-toothpaste",
  "whitening-toothpaste",
  "herbal-care-toothpaste",
  "sensitive-care-toothpaste",
];
