"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollVideo from "@/components/videos/ScrollVideo";
import { IMG, VID } from "@/lib/utils";

function storyScenes(tl, q, { mobile }) {
  // Frame opens from an inset card to full-bleed
  tl.fromTo(
    q("[data-frame]"),
    { clipPath: mobile ? "inset(6% 4% 6% 4% round 28px)" : "inset(9% 7% 9% 7% round 40px)" },
    { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.14, ease: "power2.inOut" },
    0
  );

  const show = (sel, at, out) => {
    tl.fromTo(q(sel), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" }, at);
    if (out) tl.to(q(sel), { autoAlpha: 0, y: -30, duration: 0.05, ease: "power1.in" }, out);
  };

  show("[data-story='open']", 0.02, 0.2);
  show("[data-story='feel']", 0.3, 0.5);
  show("[data-story='apply']", 0.55, 0.67);
  show("[data-story='brush']", 0.7, 0.82);
  show("[data-story='close']", 0.86);

  tl.fromTo(q("[data-story-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, 0);
}

export default function StoryFilm() {
  return (
    <ScrollVideo
      label="Smile more. Worry less."
      className="bg-mist"
      frameClassName="bg-mist"
      src={VID("story.mp4")}
      mobileSrc={VID("story-mobile.mp4")}
      poster={IMG("story-poster.jpg")}
      stillPoster={IMG("still-smile-hold.webp")}
      length={380}
      mobileLength={280}
      scenes={storyScenes}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(0_26_77/0.62)_0%,rgb(0_26_77/0.18)_40%,transparent_60%)] max-md:bg-[linear-gradient(0deg,rgb(0_26_77/0.75)_0%,transparent_55%)]" />

      <div className="pointer-events-none absolute inset-0 z-10 text-frost">
        <div className="container-x h-full"><div className="relative h-full">
          <div data-story="open" className="invisible absolute inset-x-0 top-1/2 -translate-y-1/2 text-center">
            <p className="eyebrow text-frost/80">Chapter two · The ritual</p>
            <p className="display mx-auto mt-5 max-w-4xl text-[clamp(2.8rem,7vw,6.8rem)] text-frost drop-shadow-[0_4px_30px_rgb(0_0_0/0.25)]">
              Feel good about every smile.
            </p>
          </div>

          <div data-story="feel" className="invisible absolute bottom-[12vh] left-0 right-0 md:right-auto md:max-w-sm">
            <p className="eyebrow text-aqua">01 — Everyday</p>
            <p className="display mt-4 text-[clamp(2.2rem,3.6vw,3.6rem)]">The little things make the difference.</p>
            <p className="mt-5 max-w-sm text-frost/75">Because the small things you do every day are the ones that add up.</p>
          </div>

          <div data-story="apply" className="invisible absolute bottom-[12vh] left-0 right-0 md:right-auto md:max-w-md">
            <p className="eyebrow text-aqua">02 — Apply</p>
            <p className="display mt-4 text-[clamp(2.2rem,4vw,3.8rem)]">A pea-sized amount.</p>
            <p className="mt-4 max-w-sm text-sm text-frost/75">On a soft-bristled toothbrush — exactly as the box suggests.</p>
          </div>

          <div data-story="brush" className="invisible absolute bottom-[12vh] left-0 right-0 md:right-auto md:max-w-md">
            <p className="eyebrow text-aqua">03 — Brush</p>
            <p className="display mt-4 text-[clamp(2.2rem,4vw,3.8rem)]">Two minutes, twice a day.</p>
            <p className="mt-4 max-w-sm text-sm text-frost/75">Preferably after meals and before bedtime. Spit out after brushing.</p>
          </div>

          <div data-story="close" className="invisible pointer-events-auto absolute bottom-[12vh] left-0 right-0 md:bottom-auto md:right-auto md:top-1/2 md:max-w-lg md:-translate-y-1/2">
            <p className="eyebrow text-aqua">04 — Smile</p>
            <h2 className="display mt-4 text-[clamp(3rem,6vw,5.8rem)]">
              Smile more. <em className="italic text-aqua">Worry less.</em>
            </h2>
            <p className="mt-5 max-w-sm text-frost/80">Make your everyday oral care routine something you look forward to.</p>
            <Link href="/shop" className="btn btn-light mt-8">
              Shop the ritual <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] bg-frost/15">
        <div data-story-bar className="h-full origin-left bg-sky" />
      </div>
    </ScrollVideo>
  );
}
