import Hero from "@/components/hero/Hero";
import StoryFilm from "@/components/storytelling/StoryFilm";
import {
  Benefits,
  BrandIntro,
  Difference,
  FeaturedProducts,
  FinalCTA,
  HowToUse,
  IngredientStory,
  JournalTeaser,
  Lifestyle,
  Reviews,
} from "@/components/home/Sections";
import { Marquee } from "@/components/home/Interactive";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <BrandIntro />
      <FeaturedProducts />
      <StoryFilm />
      <Difference />
      <IngredientStory />
      <Benefits />
      <HowToUse />
      <Lifestyle />
      <Reviews />
      <JournalTeaser />
      <FinalCTA />
    </>
  );
}
