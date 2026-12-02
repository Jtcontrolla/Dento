// Ingredients are taken verbatim from the DENTO Daily Care Toothpaste (120 g) packaging.
// "role" describes the ingredient's commonly recognised function in toothpaste
// formulations (cosmetic ingredient function), not a DENTO-specific performance claim.

import { IMG } from "./utils";

export const ingredients = [
  {
    slug: "mint-flavour",
    name: "Flavour (Mint)",
    family: "Flavour",
    featured: true,
    image: IMG("mint-splash.webp"),
    role: "Gives the paste its fresh mint taste.",
    description:
      "The signature of every DENTO brush. Mint flavour defines the clean, cool character you notice from the first stroke to the final rinse.",
  },
  {
    slug: "menthol",
    name: "Menthol",
    family: "Flavour",
    featured: true,
    image: IMG("still-ice-fog.webp"),
    role: "Adds a cooling sensation to the flavour.",
    description:
      "Naturally associated with mint, menthol is responsible for that crisp, cooling feeling that makes a morning brush feel awake.",
  },
  {
    slug: "sodium-fluoride",
    name: "Sodium Fluoride",
    family: "Active",
    featured: true,
    image: IMG("still-molecules.webp"),
    role: "A source of fluoride, widely used in toothpaste to help protect against cavities.",
    description:
      "Fluoride is one of the most established ingredients in everyday oral care, which is why it sits at the centre of Daily Care.",
  },
  {
    slug: "hydrated-silica",
    name: "Hydrated Silica",
    family: "Cleaning",
    featured: true,
    image: IMG("still-swirl.webp"),
    role: "A mild cleaning agent that helps polish teeth as you brush.",
    description:
      "Fine silica particles give the paste its gentle cleaning texture, helping lift everyday surface build-up.",
  },
  {
    slug: "aqua",
    name: "Aqua (Water)",
    family: "Base",
    image: IMG("still-splash.webp"),
    role: "The base that brings the formula together.",
    description: "Water forms the foundation of the paste, carrying every other ingredient.",
  },
  {
    slug: "sorbitol",
    name: "Sorbitol",
    family: "Texture",
    image: IMG("still-paste.webp"),
    role: "A humectant that keeps the paste smooth and adds mild sweetness.",
    description: "Sorbitol helps the paste stay soft in the tube rather than drying out.",
  },
  {
    slug: "glycerin",
    name: "Glycerin",
    family: "Texture",
    image: IMG("still-apply.webp"),
    role: "A humectant that helps retain moisture and a smooth texture.",
    description: "Works alongside sorbitol to give the paste its glide on the brush.",
  },
  {
    slug: "sodium-lauryl-sulfate",
    name: "Sodium Lauryl Sulfate",
    family: "Cleaning",
    image: IMG("still-brushing.webp"),
    role: "A surfactant that creates foam and helps spread the paste.",
    description: "Responsible for the light foam that carries the paste around your mouth while you brush.",
  },
  {
    slug: "cellulose-gum",
    name: "Cellulose Gum",
    family: "Texture",
    image: IMG("tube-blue.webp"),
    role: "A binder and thickener that holds the paste together.",
    description: "Keeps the texture consistent, so every squeeze looks and feels the same.",
  },
  {
    slug: "sodium-saccharin",
    name: "Sodium Saccharin",
    family: "Flavour",
    image: IMG("tube-ice.webp"),
    role: "A non-sugar sweetener that rounds out the flavour.",
    description: "Balances the mint so the taste is fresh rather than sharp.",
  },
  {
    slug: "titanium-dioxide",
    name: "Titanium Dioxide",
    family: "Appearance",
    image: IMG("pack-white.webp"),
    role: "A colourant that gives the paste its bright white appearance.",
    description: "Used to give the paste its clean, opaque white colour.",
  },
  {
    slug: "sodium-benzoate",
    name: "Sodium Benzoate",
    family: "Preservation",
    image: IMG("box-back.webp"),
    role: "A preservative that helps keep the formula stable.",
    description: "Helps the paste stay fresh from the first squeeze to the last.",
  },
];

export const ingredientFamilies = ["All", "Flavour", "Active", "Cleaning", "Texture", "Base", "Appearance", "Preservation"];
