# DENTO — Premium Oral Care Website

Next.js 16 (App Router, JavaScript/JSX only) · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText) · Framer Motion · Lenis smooth scroll · Lucide.

**Palette** (`app/globals.css`): DENTO blues only — navy `#003399`, azure `#0057D9`, bright `#0D7BFF`, sky `#3FA9FF`, aqua `#7FD3FF`, ice `#BFE9FF` on a light sky background, with `.glass` / `.glass-dark` glassmorphism utilities.

**Motion system**: 3D product cards (`components/products/ProductCard.jsx`: tilt, glare, flip, swipe), pinned 3D coverflow (`FeaturedCoverflow.jsx`), split-word headings (`components/ui/SplitHeading.jsx`), `Reveal` variants + `Tilt` (`components/ui/Reveal.jsx`), swipeable review stack, flip cards and the velocity marquee (`components/home/Interactive.jsx`). Everything respects `prefers-reduced-motion`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all routes prerender statically)
```

## Signature interaction — scroll-scrubbed films

`components/videos/ScrollVideo.jsx` is the shared engine. Each instance:

- pins its section with ScrollTrigger and maps scroll progress 0→1 to video time 0→duration;
- downloads the clip into a Blob (with a progress indicator) only when the visitor approaches it, so seeking is instant;
- smooths seeks in a single rAF loop and never queues a seek while the decoder is busy (no React re-renders per frame);
- swaps to a lighter 960px encode on mobile, and shows a static still under `prefers-reduced-motion`;
- exposes a `scenes(tl, q)` callback so overlays are choreographed on the same scrubbed timeline.

| Section | Source in `/assets` | Web file |
| --- | --- | --- |
| Hero (`components/hero/Hero.jsx`) | `DENTO_toothpaste_commercial_prod…mp4` (no person) | `public/assets/videos/hero(.mobile).mp4` |
| Story (`components/storytelling/StoryFilm.jsx`) | `Woman_presenting_DENTO_toothpast…mp4` | `public/assets/videos/story(.mobile).mp4` |
| Final CTA ambient loop | `the_product_…mp4` (vertical) | `public/assets/videos/mint-loop.mp4` |

Originals in `/assets` are untouched. Web copies were re-encoded without audio and with a 4-frame keyframe interval for smooth seeking.

## Content & data (edit these, not components)

- `lib/site.js` — brand, currency, delivery threshold, contact, social links.
- `lib/products.js` — catalogue. `verified: true` items use details transcribed from the packaging (Daily Care, 120 g, ingredients, directions, on-pack claims). **Whitening, Herbal Care and Sensitive Care are demo listings** (`verified: false`) with no ingredients or claims — replace when confirmed. All prices are placeholders.
- `lib/ingredients.js` — the 12 pack ingredients with their general toothpaste function.
- `lib/journal.js` — journal articles (lifestyle content, not medical advice).
- `lib/reviews.js` — **sample reviews for demonstration**; replace with verified reviews.
- `lib/checkout.js` — validation + `submitOrder` / `submitForm` stubs. No payment is taken; wire a payment provider and order API here.

## Photography

All imagery comes from the supplied brand assets, plus stills extracted from the supplied films (`public/assets/images/still-*.webp`). Additional licensed lifestyle photography can be dropped into `public/assets/images` and referenced from the `lib` files.

## Routes

`/` · `/shop` · `/products/[slug]` · `/about` · `/ingredients` · `/journal` · `/journal/[slug]` · `/contact` · `/cart` · `/checkout` · `/privacy` · `/terms`
