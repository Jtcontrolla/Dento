import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import ArticleCard from "@/components/journal/ArticleCard";
import NewsletterForm from "@/components/footer/NewsletterForm";
import { articles } from "@/lib/journal";

export const metadata = {
  title: "Journal",
  description: "Rituals, routines and the story behind everyday oral care.",
};

export default function JournalPage() {
  const [first, ...rest] = articles;
  return (
    <>
      <PageHeader
        eyebrow="The DENTO journal"
        title={<>Notes on the <em className="italic text-azure">everyday ritual.</em></>}
        intro="Routines, habits, ingredients and the small design choices that make a calmer start and end to the day."
      />
      <section className="bg-frost py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <ArticleCard article={first} large className="lg:grid lg:grid-cols-1" />
          </Reveal>
          <div className="mt-20 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 0.08}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
          <p className="mt-20 max-w-2xl text-xs leading-relaxed text-ink/50">
            Journal articles are lifestyle reading and general information only — not medical or dental advice. For advice about your oral health, please speak to a dentist.
          </p>
        </div>
      </section>
      <section className="bg-mist py-24">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <p className="display text-[clamp(2.4rem,5vw,4rem)] text-navy">New stories, <em className="italic text-azure">a few times a season.</em></p>
          <NewsletterForm tone="dark" />
        </div>
      </section>
    </>
  );
}
