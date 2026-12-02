import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Reveal, { RevealImage, SectionHeading } from "@/components/ui/Reveal";
import IngredientGrid from "@/components/ingredients/IngredientGrid";
import { DAILY_CARE_INGREDIENTS } from "@/lib/products";
import { IMG } from "@/lib/utils";

export const metadata = {
  title: "Ingredients",
  description: "Every ingredient in DENTO Daily Care Toothpaste, explained in plain language.",
};

export default function IngredientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ingredients"
        title={<>Nothing hidden. <em className="italic text-azure">Everything explained.</em></>}
        intro="These are the twelve ingredients printed on the DENTO Daily Care Toothpaste (120 g) pack — and the role each one plays in a toothpaste formula."
      />

      <section className="bg-frost py-20 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <RevealImage className="relative aspect-[16/11] overflow-hidden rounded-[32px]">
            <Image src={IMG("tube-splash-mint.webp")} alt="DENTO tube with mint leaves and water" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" priority />
          </RevealImage>
          <div>
            <SectionHeading eyebrow="Full ingredient list" title={<>As printed on <em className="italic text-azure">the pack.</em></>} />
            <Reveal delay={0.1}>
              <ol className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 text-sm text-ink/75 sm:grid-cols-2">
                {DAILY_CARE_INGREDIENTS.map((name, i) => (
                  <li key={name} className="flex gap-3 border-b border-line py-2">
                    <span className="w-6 tabular-nums text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                    {name}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-frost pb-28 md:pb-36">
        <div className="container-x">
          <SectionHeading eyebrow="Discover" title={<>Explore each <em className="italic text-azure">ingredient.</em></>} intro="Tap a card to see what it does." className="mb-12" />
          <IngredientGrid />
          <p className="mt-14 max-w-2xl text-xs leading-relaxed text-ink/50">
            Ingredient roles describe each ingredient’s commonly recognised function in toothpaste formulations. They are not additional product claims. If you have allergies or specific dental concerns, consult your dentist.
          </p>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-navy py-24 text-frost">
        <div className="container-x relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="display max-w-2xl text-[clamp(2.4rem,5vw,4.4rem)]">Taste the difference — <em className="italic text-aqua">fresh mint.</em></p>
          <Link href="/products/daily-care-toothpaste" className="btn btn-light">Shop Daily Care <ArrowRight size={15} /></Link>
        </div>
      </section>
    </>
  );
}
