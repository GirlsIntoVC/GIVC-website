"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PastEvent } from "@/content/past-events";

const INTERVAL_MS = 5000;

function descriptionText(d: PastEvent["description"]) {
  return typeof d === "string" ? d : d.map((p) => p.map((r) => r.text).join("")).join(" ");
}

/**
 * Horizontal, looping carousel of past events. Auto-advances every 5s,
 * pauses on hover / keyboard focus / hidden tab, and respects reduced motion.
 * Uses native scroll-snap so touch swiping works too.
 */
export function PastEventsCarousel({ events }: { events: PastEvent[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);

  const cardStep = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    return first.offsetWidth + gap;
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const step = cardStep();
      const max = track.scrollWidth - track.clientWidth;
      let next = track.scrollLeft + dir * step;
      if (dir === 1 && track.scrollLeft >= max - 4) next = 0; // loop to start
      if (dir === -1 && track.scrollLeft <= 4) next = max; // loop to end
      track.scrollTo({ left: next, behavior: "smooth" });
    },
    [cardStep],
  );

  const goTo = (i: number) => trackRef.current?.scrollTo({ left: i * cardStep(), behavior: "smooth" });

  // Track which card is at the left edge for the dots.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const step = cardStep();
      if (step) setActive(Math.min(events.length - 1, Math.round(track.scrollLeft / step)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [cardStep, events.length]);

  // Auto-advance.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, go]);

  return (
    <div
      className="relative mt-8"
      role="region"
      aria-roledescription="carousel"
      aria-label="Past events"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {events.map((e, i) => {
          const cover = e.photos[0];
          return (
            <article
              key={e.name + e.date}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${events.length}: ${e.name}`}
              className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-navy/10 bg-white sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
            >
              <div className="relative aspect-[3/2] bg-navy">
                {cover ? (
                  <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 85vw" className="object-cover" />
                ) : (
                  // Placeholder until real photos are added.
                  <div className="grid h-full place-items-center bg-gradient-to-br from-navy to-[#2b3566]">
                    <span className="font-display text-lg text-soft/80">Photos coming soon</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl text-navy">{e.name}</h3>
                <p className="mt-1 text-sm text-navy/55">{e.date}</p>
                <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-navy/75">{descriptionText(e.description)}</p>
                {e.links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4">
                    {e.links.map((l) => (
                      <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-berry underline-offset-4 hover:underline">
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex gap-2">
          {events.map((e, i) => (
            <button
              key={e.name + e.date}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${e.name}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-hot" : "w-2 bg-navy/20 hover:bg-navy/40"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous event" className="rounded-full border border-navy/15 p-2 text-navy hover:bg-soft/50">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next event" className="rounded-full border border-navy/15 p-2 text-navy hover:bg-soft/50">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
