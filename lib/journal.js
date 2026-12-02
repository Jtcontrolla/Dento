// Editorial content. Articles are lifestyle reading, not medical advice.
// Brushing guidance mirrors the directions printed on DENTO packaging.

import { IMG } from "./utils";

export const articles = [
  {
    slug: "the-two-minute-ritual",
    title: "The Two-Minute Ritual",
    category: "Routines",
    date: "2026-11-18",
    readTime: "4 min read",
    image: IMG("still-brushing.webp"),
    excerpt: "Two minutes is shorter than a song. Here is how to make it the calmest part of your day.",
    body: [
      { h: "Why two minutes", p: "The directions on every DENTO box ask for at least two minutes of brushing, twice a day. It sounds simple, yet most of us stop well before the time is up. Treating it as a ritual rather than a chore changes everything." },
      { h: "Give it a soundtrack", p: "Pick a short track, a podcast segment or simply a timer. Anchoring brushing to something you enjoy makes the full two minutes feel natural rather than measured." },
      { h: "Work in quarters", p: "Many people find it helpful to divide the mouth into four sections and spend roughly thirty seconds on each. It keeps you moving and stops you favouring one side." },
      { h: "Finish with intention", p: "Spit out, don’t swallow, and take a breath before you start the day — or end it. Small moments of care add up." },
    ],
  },
  {
    slug: "a-pea-sized-amount",
    title: "Why a Pea-Sized Amount Is Enough",
    category: "Brushing Habits",
    date: "2026-11-04",
    readTime: "3 min read",
    image: IMG("still-paste.webp"),
    excerpt: "More paste doesn’t mean more clean. A closer look at the most overlooked line on the box.",
    body: [
      { h: "Read the box", p: "DENTO’s directions call for a pea-sized amount on a soft-bristled toothbrush. It’s a small detail that many of us skip past in favour of a generous ribbon of paste." },
      { h: "Less foam, more focus", p: "A smaller amount means less foam, which can make it easier to see what you are doing and keep brushing for the full two minutes." },
      { h: "Make the tube last", p: "A pea-sized amount also means your tube goes further — a quiet win for your routine and your shopping list." },
    ],
  },
  {
    slug: "reading-a-toothpaste-label",
    title: "How to Read a Toothpaste Label",
    category: "Ingredients",
    date: "2026-10-21",
    readTime: "5 min read",
    image: IMG("box-back.webp"),
    excerpt: "From sorbitol to sodium fluoride — a friendly guide to what is actually in your tube.",
    body: [
      { h: "Ingredients are listed in order", p: "On most labels, ingredients appear roughly in descending order of quantity. That’s why water and humectants like sorbitol and glycerin often lead the list." },
      { h: "The working ingredients", p: "Look for the fluoride source — in DENTO Daily Care that’s sodium fluoride. Mild cleaning agents such as hydrated silica and foaming agents like sodium lauryl sulfate do much of the everyday work." },
      { h: "Flavour and feel", p: "Mint flavour and menthol shape the experience: that cool, fresh feeling that tells you the job is done." },
      { h: "When in doubt, ask", p: "If you have specific concerns or sensitivities, your dentist is the best person to help you choose a toothpaste." },
    ],
  },
  {
    slug: "designing-a-calmer-bathroom",
    title: "Designing a Calmer Bathroom Shelf",
    category: "Lifestyle",
    date: "2026-10-07",
    readTime: "4 min read",
    image: IMG("podium.webp"),
    excerpt: "A considered shelf makes a considered routine. Ideas for editing the space where your day begins.",
    body: [
      { h: "Edit ruthlessly", p: "Keep only what you use daily within reach. Everything else can live in a drawer. Fewer objects make for a calmer start." },
      { h: "Choose a palette", p: "Soft neutrals, natural textures and a little greenery go a long way. A single plant can make a small bathroom feel fresher." },
      { h: "Give each thing a place", p: "A cup for your brush, a tray for your paste. When everything has a home, the ritual becomes effortless." },
    ],
  },
  {
    slug: "morning-and-night",
    title: "Morning and Night: Two Rituals, One Routine",
    category: "Wellness",
    date: "2026-09-23",
    readTime: "3 min read",
    image: IMG("model-holding.webp"),
    excerpt: "Brushing after meals and before bed — how to make both moments feel like your own.",
    body: [
      { h: "The morning reset", p: "Morning brushing is about waking up. Open a window, run the water cool, and let the mint do the rest." },
      { h: "The evening wind-down", p: "DENTO’s directions recommend brushing before bedtime. Make it the moment your day officially ends: lights low, phone away." },
      { h: "Consistency over perfection", p: "The best routine is the one you actually keep. Two calm minutes, twice a day, is a beautiful place to start." },
    ],
  },
];

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug) ?? null;
}

export function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
