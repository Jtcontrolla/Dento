import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal, { RevealImage, SectionHeading } from "@/components/ui/Reveal";
import ParallaxImage from "@/components/gallery/ParallaxImage";
import { IMG } from "@/lib/utils";

export const metadata = {
  title: "Our Story",
  description: "More than a daily routine — the philosophy behind DENTO oral care.",
};

const values = [
  { n: "01", title: "Everyday first", text: "We design for the two moments that happen every single day — not for the occasional special treatment." },
  { n: "02", title: "Say what’s on the pack", text: "Our claims are the ones printed on our packaging. Our ingredients are listed in full. Nothing more, nothing hidden." },
  { n: "03", title: "Considered design", text: "From the tube to the box to this website, everything is made to feel calm, clear and good to come back to." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section id="hero" className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy-deep text-frost">
        <ParallaxImage src={IMG("still-glow.webp")} alt="Smiling woman holding DENTO toothpaste" className="absolute inset-0" sizes="100vw" priority strength={6} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-navy-deep/30" />
        <div className="container-x relative pb-20 pt-40 md:pb-28">
          <Reveal><p className="eyebrow text-aqua">Our story</p></Reveal>
          <Reveal delay={0.05}>
            <h1 className="display mt-6 max-w-5xl text-[clamp(3.4rem,9vw,8.5rem)]">
              More than a <em className="italic text-aqua">daily routine.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-frost/75">
              DENTO began with a simple belief: the things you do every day deserve to be done beautifully.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-frost py-28 md:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-24">
          <SectionHeading eyebrow="Philosophy" title={<>Small rituals, <em className="italic text-azure">done well.</em></>} />
          <div className="space-y-6 text-[1.05rem] leading-relaxed text-ink/75">
            <Reveal>
              <p>
                Brushing your teeth is one of the few things almost everyone does twice a day, every day. Yet it’s rarely given a second thought. We think that’s a missed opportunity.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                DENTO is a contemporary oral care brand dedicated to everyday freshness and confident smiles. We believe good oral care is an essential part of everyday life — and that it should feel as considered as the rest of your routine.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p>
                So we started with the essentials: a fluoride toothpaste with a clean mint flavour, clear directions, and packaging you’re happy to leave out on the shelf.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Image band */}
      <section className="bg-frost pb-28 md:pb-40">
        <div className="container-x grid gap-5 md:grid-cols-12">
          <RevealImage className="relative aspect-[4/5] overflow-hidden rounded-[32px] md:col-span-5">
            <ParallaxImage src={IMG("mint-splash.webp")} alt="DENTO packaging with mint leaves and water" className="absolute inset-0" sizes="(min-width:768px) 40vw, 100vw" />
          </RevealImage>
          <RevealImage delay={0.1} className="relative aspect-[4/5] overflow-hidden rounded-[32px] md:col-span-7 md:aspect-auto">
            <ParallaxImage src={IMG("still-swirl.webp")} alt="DENTO tube wrapped in a ribbon of water" className="absolute inset-0" sizes="(min-width:768px) 58vw, 100vw" />
          </RevealImage>
        </div>
      </section>

      {/* Values */}
      <section className="grain relative overflow-hidden bg-navy py-28 text-frost md:py-36">
        <div className="container-x relative">
          <SectionHeading tone="light" eyebrow="What guides us" title={<>Our commitment to <em className="italic text-aqua">everyday care.</em></>} />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-frost/10 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.n} delay={i * 0.1} className="bg-navy p-10">
                <p className="font-sans text-xs text-sky">{v.n}</p>
                <h3 className="display mt-8 text-[2.4rem]">{v.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-frost/70">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Product development */}
      <section className="bg-mist py-28 md:py-40">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <RevealImage className="relative aspect-[16/11] overflow-hidden rounded-[32px] bg-frost">
            <Image src={IMG("box-back.webp")} alt="The back of the DENTO box with ingredients, directions and manufacturer details" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </RevealImage>
          <div>
            <SectionHeading
              eyebrow="Our approach"
              title={<>Clear on the box. <em className="italic text-azure">Clear here.</em></>}
              intro="Every DENTO Daily Care box lists its full ingredients, directions for use and manufacturer details. We bring the same transparency online — explaining what each ingredient does, in plain language."
            />
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
              <Link href="/ingredients" className="btn btn-primary">Explore ingredients <ArrowRight size={15} /></Link>
              <Link href="/shop" className="btn btn-outline-dark">Shop DENTO</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-frost py-28 text-center md:py-40">
        <div className="container-x">
          <Reveal><p className="eyebrow text-azure">DENTO</p></Reveal>
          <Reveal delay={0.05}>
            <p className="display mx-auto mt-6 max-w-4xl text-[clamp(2.8rem,7vw,6.5rem)] text-navy">
              Everyday care. <em className="italic text-azure">Extraordinary smiles.</em>
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link href="/products/daily-care-toothpaste" className="btn btn-primary mt-12">Meet Daily Care <ArrowRight size={15} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
