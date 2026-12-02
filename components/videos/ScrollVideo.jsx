"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Cinematic scroll-scrubbed video.
 *
 * - The section pins for `length`% of the viewport height while the visitor scrolls.
 * - Scroll progress (0 → 1) maps linearly to video time (0 → duration).
 * - The file is fetched once into a Blob so every seek is served from memory
 *   (smooth on Safari/iOS too). Falls back to the network URL if fetch fails.
 * - Seeks are smoothed in a single rAF loop and never queued while the decoder is busy.
 * - `scenes(tl, q, ctx)` lets the parent choreograph overlay layers on the same
 *   scrubbed timeline (positions 0 → 1 match video progress).
 * - prefers-reduced-motion: no pinning or scrubbing; a static still is shown.
 *
 * Each instance owns its own video element, ScrollTrigger and playback state.
 */
export default function ScrollVideo({
  src,
  mobileSrc,
  poster,
  stillPoster,
  length = 320,
  mobileLength = 240,
  scenes,
  className,
  frameClassName,
  label,
  id,
  children,
}) {
  const rootRef = useRef(null);
  const pinRef = useRef(null);
  const videoRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [loaded, setLoaded] = useState(0);
  const [reduced, setReduced] = useState(false);

  useGSAP(
    () => {
      const video = videoRef.current;
      const mm = gsap.matchMedia();

      mm.add(
        {
          mobile: "(max-width: 767px)",
          desktop: "(min-width: 768px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { mobile, reduce } = ctx.conditions;
          setReduced(Boolean(reduce));
          if (reduce) {
            setStatus("ready");
            return;
          }

          const q = gsap.utils.selector(rootRef);
          const url = mobile && mobileSrc ? mobileSrc : src;
          let objectUrl = null;
          let aborted = false;
          const controller = new AbortController();

          let duration = 0;
          let target = 0;
          let current = 0;
          let raf = 0;

          // ---- Load the video into memory for frame-accurate, instant seeking ----
          const attach = (source) => {
            video.src = source;
            video.load();
          };

          const onMeta = () => {
            duration = video.duration || 0;
            video.pause();
            video.currentTime = Math.min(target * duration, duration - 0.05);
          };
          const onCanPlay = () => setStatus("ready");
          const onError = () => setStatus("error");
          video.addEventListener("loadedmetadata", onMeta);
          video.addEventListener("loadeddata", onCanPlay);
          video.addEventListener("error", onError);

          const load = async () => {
            try {
              const res = await fetch(url, { signal: controller.signal });
              if (!res.ok || !res.body) throw new Error("fetch failed");
              const total = Number(res.headers.get("content-length")) || 0;
              const reader = res.body.getReader();
              const chunks = [];
              let received = 0;
              let lastPct = 0;
              for (;;) {
                const { done, value } = await reader.read();
                if (done) break;
                chunks.push(value);
                received += value.length;
                if (total) {
                  const pct = Math.floor((received / total) * 10) * 10;
                  if (pct !== lastPct) {
                    lastPct = pct;
                    setLoaded(pct);
                  }
                }
              }
              if (aborted) return;
              objectUrl = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
              attach(objectUrl);
            } catch {
              if (!aborted) attach(url);
            }
          };

          // Only start downloading when the section is within ~1.5 viewports.
          const io = new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                io.disconnect();
                load();
              }
            },
            { rootMargin: "150% 0px 150% 0px" }
          );
          io.observe(rootRef.current);

          // ---- Smoothed seek loop ----
          const tick = () => {
            if (duration) {
              const goal = target * duration;
              current += (goal - current) * 0.18;
              if (Math.abs(goal - current) < 0.002) current = goal;
              const t = Math.min(current, duration - 0.04);
              if (!video.seeking && Math.abs(video.currentTime - t) > 0.008) {
                video.currentTime = t;
              }
            }
            raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);

          // ---- Pinned, scrubbed timeline ----
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: rootRef.current,
              pin: pinRef.current,
              start: "top top",
              end: () => `+=${(window.innerHeight * (mobile ? mobileLength : length)) / 100}`,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                target = self.progress;
              },
            },
          });
          // Anchor the timeline to a 0 → 1 duration so scene positions read as progress.
          tl.set({}, {}, 1);
          scenes?.(tl, q, { mobile });

          return () => {
            aborted = true;
            io.disconnect();
            controller.abort();
            cancelAnimationFrame(raf);
            video.removeEventListener("loadedmetadata", onMeta);
            video.removeEventListener("loadeddata", onCanPlay);
            video.removeEventListener("error", onError);
            video.removeAttribute("src");
            video.load();
            if (objectUrl) URL.revokeObjectURL(objectUrl);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} id={id} aria-label={label} data-reduced={reduced || undefined} className={cn("relative", className)}>
      <div ref={pinRef} className="relative h-[100svh] w-full overflow-hidden">
        <div data-frame className={cn("absolute inset-0 overflow-hidden bg-navy-deep", frameClassName)}>
          {/* Poster sits underneath until the first frame is decoded */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={reduced && stillPoster ? stillPoster : poster}
            alt=""
            aria-hidden
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
              status === "ready" && !reduced ? "opacity-0" : "opacity-100"
            )}
          />
          {!reduced && (
            <video
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              poster={poster}
              aria-hidden
              tabIndex={-1}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                status === "ready" ? "opacity-100" : "opacity-0"
              )}
            />
          )}
          <div data-media-shade className="pointer-events-none absolute inset-0" />
        </div>

        {children}

        {status === "loading" && !reduced && (
          <div className="pointer-events-none absolute bottom-6 right-6 z-20 flex items-center gap-3 rounded-full bg-navy-deep/50 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-frost/80 backdrop-blur-md">
            <span className="relative h-[2px] w-16 overflow-hidden rounded-full bg-frost/20">
              <span className="absolute inset-y-0 left-0 bg-sky transition-[width] duration-300" style={{ width: `${loaded}%` }} />
            </span>
            Loading film
          </div>
        )}
      </div>
    </section>
  );
}
