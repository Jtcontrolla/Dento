import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplets, Leaf, ListChecks, Sparkles } from "lucide-react";
import Reveal, { RevealImage, SectionHeading, Tilt } from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import Magnetic from "@/components/ui/Magnetic";
import Bubbles from "@/components/ui/Bubbles";
import ParallaxImage from "@/components/gallery/ParallaxImage";
import ArticleCard from "@/components/journal/ArticleCard";
import FeaturedCoverflow from "@/components/products/FeaturedCoverflow";
import {
  AmbientLoop,
  BenefitsRail,
  CountUp,
  DragCard,
  FlipStep,
  IngredientShowcase,
  ReviewsStack,
  ScrollRotateImage,
} from "./Interactive";
import { featuredSlugs, getProduct, products } from "@/lib/products";
import { articles } from "@/lib/journal";
import { IMG, VID } from "@/lib/utils";

/* 02 — Brand introduction */
export function BrandIntro() {
  return (
    <section className="sky-gradient relative overflow-hidden py-28 md:py-40">
      <Bubbles />
      <div className="container-x relative grid items-center gap-20 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div>
          <SectionHeading
            eyebrow="The DENTO ritual"
            title={<>Your daily ritual, <em className="text-gradient italic">made better.</em></>}
            intro="Great oral care begins with the everyday. DENTO brings together thoughtful formulations, considered ingredients, and a refreshing approach to the way you care for your smile."
          />
          <Reveal delay={0.3} variant="left">
            <Link href="/about" className="group mt-10 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.12em] text-navy">
              <span className="link-underline pb-1">Get to know DENTO</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-frost transition-transform duration-500 group-hover:translate-x-2 group-hover:-rotate-45">
                <ArrowRight size={15} />
              </span>
            </Link>
          </Reveal>
          <dl className="mt-16 grid max-w-md grid-cols-3 gap-3">
            {[
              [120, " g", "Daily Care tube"],
              [2, " min", "Twice a day"],
              [12, "", "Listed ingredients"],
            ].map(([k, s, v], i) => (
              <Reveal key={v} delay={0.15 * i} variant="flip">
                <Tilt className="glass rounded-2xl p-4" max={14}>
                  <dt className="font-sans text-3xl font-extrabold italic text-navy"><CountUp to={k} suffix={s} /></dt>
                  <dd className="mt-1 text-xs leading-snug text-ink/60">{v}</dd>
                </Tilt>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="perspective relative">
          <RevealImage className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgb(0_51_153/0.5)]">
            <Tilt className="absolute inset-0" max={6}>
              <ParallaxImage src={IMG("model-holding.webp")} alt="Smiling woman holding a tube of DENTO toothpaste" className="absolute inset-0" sizes="(min-width:1024px) 45vw, 100vw" />
            </Tilt>
          </RevealImage>
          <Reveal delay={0.4} variant="zoom" className="absolute -bottom-12 -left-4 z-10 w-[44%] md:-left-14">
            <DragCard>
              <div className="rounded-[26px] bg-frost p-2 shadow-2xl">
                <div className="relative aspect-square overflow-hidden rounded-[20px]">
                  <Image src={IMG("podium.webp")} alt="DENTO box and tube on a podium" fill sizes="25vw" draggable={false} className="object-cover" />
                </div>
                <p className="px-2 pb-1 pt-2 font-serif text-lg text-navy">Daily Care · 120 g</p>
              </div>
            </DragCard>
          </Reveal>
          <Reveal delay={0.6} variant="right" className="float-y absolute -right-3 top-10 hidden md:block">
            <div className="glass rounded-2xl px-5 py-4">
              <p className="eyebrow text-[0.58rem] text-azure">Morning & night</p>
              <p className="font-serif text-xl text-navy">Two calm minutes.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 03 — Featured products (pinned 3D coverflow) */
export function FeaturedProducts() {
  const featured = featuredSlugs.map(getProduct).filter(Boolean);
  const rest = products.filter((p) => !featuredSlugs.includes(p.slug));
  return <FeaturedCoverflow products={[...featured, ...rest]} />;
}

/* 05 — The DENTO difference */
const features = [
  { icon: Droplets, title: "Everyday freshness", text: "Mint flavour and menthol give every brush a clean, cool finish." },
  { icon: ListChecks, title: "Transparent formulation", text: "Twelve ingredients, all listed on the pack — and explained on our ingredients page." },
  { icon: Leaf, title: "Convenient daily care", text: "A 120 g tube with clear directions, designed for twice-daily use." },
  { icon: Sparkles, title: "A better brushing ritual", text: "Considered design that turns two minutes into a moment you enjoy." },
];

export function Difference() {
  return (
    <section className="relative overflow-hidden bg-frost py-28 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-16 lg:self-start">
          <SectionHeading eyebrow="The DENTO difference" title={<>Thoughtfully made for <em className="text-gradient italic">everyday care.</em></>} />
          <ScrollRotateImage
            src={IMG("tube-ice.webp")}
            alt="DENTO tube standing on a block of ice"
            className="mt-12 aspect-[4/5] rounded-[32px] shadow-[0_40px_80px_-30px_rgb(0_51_153/0.5)] lg:aspect-[5/6]"
            sizes="(min-width:1024px) 40vw, 100vw"
            imgClassName="object-[50%_30%]"
            rotate={4}
            speed={30}
          />
        </div>
        <div className="perspective grid content-center gap-5 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} variant={i % 2 ? "right" : "left"}>
              <Tilt className="glass group h-full rounded-[28px] p-8 md:p-10" max={12}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-bright to-azure text-frost shadow-lg shadow-azure/30 transition-transform duration-700 ease-[var(--ease-premium)] group-hover/tilt:-translate-y-1 group-hover/tilt:rotate-[-12deg] group-hover/tilt:scale-110">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3 className="display mt-10 text-[2rem] text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{text}</p>
                <span className="mt-6 block h-px w-10 bg-azure transition-all duration-700 group-hover/tilt:w-full" />
              </Tilt>
            </Reveal>
          ))}
          <Reveal className="col-span-full" variant="zoom">
            <Tilt className="relative aspect-[16/9] overflow-hidden rounded-[28px]" max={5}>
              <Image src={IMG("box-tube-upright.webp")} alt="DENTO box and tube standing upright" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] group-hover/tilt:scale-105" />
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 06 — Ingredient story */
export function IngredientStory() {
  return (
    <section className="deep-gradient relative overflow-hidden py-28 text-frost md:py-40">
      <Bubbles className="opacity-40" />
      <div className="container-x relative">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading tone="light" eyebrow="Ingredient story" title={<>Inspired by nature. <em className="italic text-aqua">Made for your daily routine.</em></>} />
          <Reveal variant="right">
            <p className="max-w-sm text-sm leading-relaxed text-frost/65">
              Every ingredient below is printed on the DENTO Daily Care pack. Hover or tap to learn the role each one plays.
            </p>
          </Reveal>
        </div>
        <IngredientShowcase />
      </div>
    </section>
  );
}

/* 07 — Benefits */
export function Benefits() {
  return (
    <section className="sky-gradient overflow-hidden py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Benefits"
          title={<>The little things make a <em className="text-gradient italic">big difference.</em></>}
          intro="Every benefit shown here is taken from the Daily Care packaging, its ingredient list or its directions for use."
        />
        <div className="mt-8">
          <BenefitsRail />
        </div>
      </div>
    </section>
  );
}

/* 08 — How to use */
const steps = [
  { n: "01", title: "Apply", text: "Apply a pea-sized amount of DENTO toothpaste onto a soft-bristled toothbrush.", image: IMG("still-paste.webp") },
  { n: "02", title: "Brush", text: "Brush thoroughly for at least two minutes, twice daily — preferably after meals and before bedtime.", image: IMG("still-brushing.webp") },
  { n: "03", title: "Rinse & finish", text: "Spit out after brushing. Do not swallow. Rinse your brush and you’re done.", image: IMG("still-glow.webp") },
];

export function HowToUse() {
  return (
    <section className="bg-frost py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="How to use"
          title={<>Three simple steps. <em className="text-gradient italic">One better routine.</em></>}
          intro="Directions as printed on the DENTO Daily Care box. Hover or tap each step."
        />
        <ol className="mt-20 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <div key={s.n} className={i === 1 ? "md:mt-16" : ""}>
              <FlipStep {...s} index={i} />
            </div>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 09 — Lifestyle */
export function Lifestyle() {
  return (
    <section className="relative overflow-hidden bg-mist py-28 md:py-40">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        <div className="perspective grid grid-cols-2 gap-5 lg:col-span-7">
          <ScrollRotateImage src={IMG("model-brush.webp")} alt="Woman smiling while holding a toothbrush and DENTO toothpaste" className="row-span-2 aspect-[9/16] rounded-[28px] shadow-xl" sizes="(min-width:1024px) 28vw, 50vw" rotate={-4} speed={50} />
          <ScrollRotateImage src={IMG("still-smile-hold.webp")} alt="Woman in a bathrobe presenting DENTO toothpaste" className="mt-14 aspect-square rounded-[28px] shadow-xl" sizes="(min-width:1024px) 28vw, 50vw" rotate={5} speed={90} />
          <ScrollRotateImage src={IMG("model-brush-smile.webp")} alt="Woman with a bamboo toothbrush holding DENTO toothpaste" className="aspect-square rounded-[28px] shadow-xl" sizes="(min-width:1024px) 28vw, 50vw" imgClassName="object-top" rotate={-6} speed={120} />
        </div>
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Lifestyle"
            title={<>Made for the way <em className="text-gradient italic">you live.</em></>}
            intro="Slow mornings and late nights. Shared sinks and solo travel. DENTO is designed to fit quietly into real life — a small, reliable moment of care that bookends every day."
          />
          <Reveal delay={0.2} variant="swing">
            <blockquote className="glass mt-10 rounded-2xl border-l-4 !border-l-azure px-6 py-5 font-serif text-2xl italic leading-snug text-navy">
              “Care that starts with your smile.”
            </blockquote>
          </Reveal>
          <Reveal delay={0.3}>
            <Magnetic className="mt-10">
              <Link href="/about" className="btn btn-primary">Discover our story <ArrowRight size={15} /></Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 10 — Reviews */
export function Reviews() {
  return (
    <section className="deep-gradient relative overflow-hidden py-28 md:py-36">
      <Bubbles className="opacity-30" />
      <div className="container-x relative">
        <SectionHeading tone="light" align="center" eyebrow="Reviews" title={<>Real routines. <em className="italic text-aqua">Real experiences.</em></>} />
        <div className="mt-20">
          <ReviewsStack />
        </div>
        <p className="mt-12 text-center text-[0.7rem] uppercase tracking-[0.18em] text-frost/40">
          Sample reviews shown for demonstration — to be replaced with verified customer reviews
        </p>
      </div>
    </section>
  );
}

/* 11 — Journal */
export function JournalTeaser() {
  const [first, ...rest] = articles;
  return (
    <section className="sky-gradient py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Journal" title={<>The DENTO <em className="text-gradient italic">journal.</em></>} />
          <Reveal variant="right">
            <Magnetic>
              <Link href="/journal" className="btn btn-outline-dark">Read the journal <ArrowRight size={15} /></Link>
            </Magnetic>
          </Reveal>
        </div>
        <div className="perspective mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <Reveal variant="left"><ArticleCard article={first} large /></Reveal>
          {rest.slice(0, 2).map((a, i) => (
            <Reveal key={a.slug} delay={0.12 * (i + 1)} variant="flip"><ArticleCard article={a} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 12 — Final CTA */
export function FinalCTA() {
  return (
    <section className="deep-gradient relative overflow-hidden py-28 text-frost md:py-36">
      <Bubbles className="opacity-50" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal variant="left"><p className="eyebrow text-aqua">Make it yours</p></Reveal>
          <SplitHeading className="display mt-6 text-[clamp(3rem,7vw,7rem)]">
            Make every brush <em className="italic text-aqua">count.</em>
          </SplitHeading>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-md text-frost/70">Bring a little more intention to your everyday oral care.</p>
          </Reveal>
          <Reveal delay={0.35} className="mt-10 flex flex-wrap gap-3">
            <Magnetic><Link href="/products/daily-care-toothpaste" className="btn btn-light">Shop DENTO <ArrowRight size={15} /></Link></Magnetic>
            <Magnetic><Link href="/shop" className="btn btn-ghost text-frost">Explore the collection</Link></Magnetic>
          </Reveal>
        </div>
        <RevealImage className="mx-auto w-full max-w-[420px]">
          <Tilt className="relative aspect-[9/14] w-full overflow-hidden rounded-[200px_200px_32px_32px] shadow-[0_40px_120px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/30" max={8}>
            <AmbientLoop src={VID("mint-loop.mp4")} poster={IMG("mint-poster.jpg")} className="absolute inset-0 h-full w-full object-cover" />
          </Tilt>
        </RevealImage>
      </div>
    </section>
  );
}
