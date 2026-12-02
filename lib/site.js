// Global, editable brand + commerce configuration.
// Prices and currency are placeholders until DENTO confirms retail pricing.

export const site = {
  name: "DENTO",
  tagline: "Everyday Care. Extraordinary Smiles.",
  description:
    "DENTO is a contemporary oral care brand making thoughtful toothpaste for the everyday ritual that makes you smile.",
  currency: "USD",
  locale: "en-US",
  freeShippingThreshold: 30,
  shippingFlat: 4.5,
  // Contact details are taken from the DENTO packaging artwork (placeholders on pack).
  contact: {
    email: "care@dento.example",
    phone: "+334 XXX XXX XXXX",
    manufacturer: "DENTO Oral Care Limited",
    location: "Lagos, Nigeria",
  },
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/about", label: "Our Story" },
  { href: "/journal", label: "Journal" },
];
