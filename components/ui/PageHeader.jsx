import Reveal from "./Reveal";
import SplitHeading from "./SplitHeading";
import Bubbles from "./Bubbles";
import { cn } from "@/lib/utils";

export default function PageHeader({ eyebrow, title, intro, children, className, align = "left" }) {
  return (
    <section className={cn("sky-gradient relative overflow-hidden pb-16 pt-[calc(var(--header-h)+5rem)] md:pb-24 md:pt-[calc(var(--header-h)+7rem)]", className)}>
      <div aria-hidden className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-sky/30 blur-[110px]" />
      <div aria-hidden className="absolute -bottom-40 left-1/4 h-[380px] w-[380px] rounded-full bg-aqua/30 blur-[100px]" />
      <Bubbles />
      <div className={cn("container-x relative", align === "center" && "text-center")}>
        {eyebrow && (
          <Reveal variant="left">
            <p className="eyebrow inline-flex items-center gap-3 text-azure">
              <span className="h-px w-8 bg-azure" /> {eyebrow}
            </p>
          </Reveal>
        )}
        <SplitHeading as="h1" delay={0.15} className={cn("display mt-5 max-w-5xl text-[clamp(2.8rem,6.5vw,6.2rem)] text-navy", align === "center" && "mx-auto")}>
          {title}
        </SplitHeading>
        {intro && (
          <Reveal delay={0.35}>
            <p className={cn("mt-7 max-w-xl text-[1.05rem] leading-relaxed text-ink/70", align === "center" && "mx-auto")}>{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
