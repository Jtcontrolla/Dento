import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ArticleCard from "@/components/journal/ArticleCard";
import { articles, formatDate, getArticle } from "@/lib/journal";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  return a ? { title: a.title, description: a.excerpt } : { title: "Article not found" };
}

export default function ArticlePage({ params }) {
  return (
    <Suspense fallback={<div className="sky-gradient min-h-screen pt-40" aria-busy="true" />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const idx = articles.findIndex((a) => a.slug === slug);
  const next = articles[(idx + 1) % articles.length];
  const more = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="bg-frost pt-[calc(var(--header-h)+3rem)]">
        <header className="container-x max-w-4xl text-center">
          <Reveal>
            <Link href="/journal" className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-navy">
              <ArrowLeft size={14} /> Journal
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="eyebrow mt-10 text-azure">{article.category}</p>
            <h1 className="display mx-auto mt-5 max-w-3xl text-[clamp(2.8rem,6.5vw,5.8rem)] text-navy">{article.title}</h1>
            <p className="mt-6 text-sm text-ink/55">{formatDate(article.date)} · {article.readTime}</p>
          </Reveal>
        </header>

        <Reveal delay={0.1} className="container-x mt-14">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[32px]">
            <Image src={article.image} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </Reveal>

        <div className="container-x max-w-2xl py-20">
          <p className="font-serif text-[1.65rem] leading-snug text-navy">{article.excerpt}</p>
          {article.body.map((b) => (
            <section key={b.h} className="mt-12">
              <h2 className="display text-[2.2rem] text-navy">{b.h}</h2>
              <p className="mt-4 text-[1.05rem] leading-[1.8] text-ink/75">{b.p}</p>
            </section>
          ))}
          <p className="mt-16 rounded-2xl bg-mist p-5 text-xs leading-relaxed text-ink/60">
            This article is general lifestyle information and not medical or dental advice. Always follow the directions on your product, and speak to a dentist about your individual needs.
          </p>
          <Link href={`/journal/${next.slug}`} className="group mt-12 flex items-center justify-between gap-6 border-y border-line py-8">
            <span>
              <span className="eyebrow text-azure">Next article</span>
              <span className="display mt-2 block text-3xl text-navy">{next.title}</span>
            </span>
            <ArrowRight className="shrink-0 text-navy transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </article>

      <section className="bg-mist py-24">
        <div className="container-x">
          <h2 className="display text-[clamp(2.4rem,5vw,4rem)] text-navy">More from the <em className="italic text-azure">journal.</em></h2>
          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>
    </>
  );
}
