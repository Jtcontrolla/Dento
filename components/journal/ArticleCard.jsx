import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/journal";
import { cn } from "@/lib/utils";
import { Tilt } from "@/components/ui/Reveal";

export default function ArticleCard({ article, large = false, className }) {
  return (
    <article className={cn("group", className)}>
      <Link href={`/journal/${article.slug}`} className="focus-ring block rounded-[26px]">
        <Tilt max={8} className={cn("relative overflow-hidden rounded-[26px] bg-mist shadow-[0_30px_60px_-30px_rgb(0_51_153/0.45)]", large ? "aspect-[4/3]" : "aspect-[4/5]")}>
          <Image
            src={article.image}
            alt=""
            fill
            sizes={large ? "(min-width:1024px) 55vw, 100vw" : "(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"}
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.08] group-hover:rotate-1"
          />
          <span className="absolute left-5 top-5 rounded-full bg-frost/90 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy backdrop-blur">
            {article.category}
          </span>
          <span className="absolute bottom-5 right-5 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-frost text-navy opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </Tilt>
        <div className="mt-5 px-1">
          <p className="text-xs text-ink/50">
            {formatDate(article.date)} · {article.readTime}
          </p>
          <h3 className={cn("mt-2 font-serif font-medium leading-tight text-navy transition-colors duration-500 group-hover:text-azure", large ? "text-[2.4rem]" : "text-[1.75rem]")}>
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/65">{article.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
