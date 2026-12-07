"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { StoryAccount } from "@/lib/social";

const STORY_MS = 5000;
const initials = (s: string) => s.replace(/University|College|of|the|,/gi, "").trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

/** Instagram-style story row: colorful ring = new stories, grey ring = nothing new. Arrows instead of a scrollbar. */
export function StoryRail({ accounts }: { accounts: StoryAccount[] }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [open, setOpen] = useState<{ acc: number; story: number } | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());

  const updateEdges = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    // Measure once after layout (via the scroll handler, not a synchronous setState).
    el.dispatchEvent(new Event("scroll"));
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const page = (dir: 1 | -1) => rowRef.current?.scrollBy({ left: dir * rowRef.current.clientWidth * 0.8, behavior: "smooth" });

  // Viewer navigation across stories and accounts that have stories.
  const withStories = accounts.map((a, i) => (a.stories.length ? i : -1)).filter((i) => i >= 0);
  const show = useCallback((acc: number, story: number) => {
    setSeen((s) => (s.has(accounts[acc].handle) ? s : new Set(s).add(accounts[acc].handle)));
    setOpen({ acc, story });
  }, [accounts]);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (!open) return;
      const acc = accounts[open.acc];
      const next = open.story + dir;
      if (next >= 0 && next < acc.stories.length) return setOpen({ acc: open.acc, story: next });
      const pos = withStories.indexOf(open.acc) + dir;
      if (pos < 0 || pos >= withStories.length) return setOpen(null);
      const ai = withStories[pos];
      show(ai, dir === 1 ? 0 : accounts[ai].stories.length - 1);
    },
    [open, accounts, withStories, show],
  );

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => step(1), STORY_MS);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  const current = open ? accounts[open.acc] : null;

  return (
    <div className="relative mt-8">
      {!edges.start && (
        <button type="button" onClick={() => page(-1)} aria-label="Scroll stories left" className="absolute left-0 top-7 z-10 -translate-x-1/2 rounded-full border border-navy/10 bg-white p-1.5 text-navy border border-navy/10 hover:bg-soft">
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}
      <div ref={rowRef} className="flex gap-5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {accounts.map((a, i) => {
          const live = a.stories.length > 0;
          const ring = live && !seen.has(a.handle) ? "bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#962fbf]" : "bg-navy/20";
          const inner = (
            <>
              <span className={`rounded-full p-[3px] ${ring}`}>
                <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-full border-[3px] border-cream bg-white">
                  {a.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={a.avatarUrl} alt="" className="h-full w-full object-contain p-1" />
                  ) : (
                    <span className="font-display text-lg text-navy">{a.chapter === "National" ? "GIVC" : initials(a.chapter)}</span>
                  )}
                </span>
              </span>
              <span className="line-clamp-1 w-20 text-xs text-navy">{a.label}</span>
            </>
          );
          return live ? (
            <button key={a.handle} type="button" onClick={() => show(i, 0)} aria-label={`View ${a.chapter} story`} className="flex shrink-0 flex-col items-center gap-1.5 text-center">
              {inner}
            </button>
          ) : (
            <a key={a.handle} href={`https://www.instagram.com/${a.handle}/`} target="_blank" rel="noopener noreferrer" title={`@${a.handle}: no new stories`} className="flex shrink-0 flex-col items-center gap-1.5 text-center">
              {inner}
            </a>
          );
        })}
      </div>
      {!edges.end && (
        <button type="button" onClick={() => page(1)} aria-label="Scroll stories right" className="absolute right-0 top-7 z-10 translate-x-1/2 rounded-full border border-navy/10 bg-white p-1.5 text-navy border border-navy/10 hover:bg-soft">
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {open && current && (
        <div role="dialog" aria-modal="true" aria-label={`${current.chapter} story`} className="fixed inset-0 z-50 grid place-items-center bg-black/90" onClick={() => setOpen(null)}>
          <div className="relative aspect-[9/16] h-[min(88vh,780px)] overflow-hidden rounded-xl bg-navy" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.stories[open.story].mediaUrl} alt={`${current.chapter} story`} className="h-full w-full object-cover" />
            <div className="absolute inset-x-3 top-3 flex gap-1">
              {current.stories.map((s, i) => (
                <span key={s.id} className="h-0.5 flex-1 overflow-hidden rounded bg-white/40">
                  <span
                    key={`${open.acc}-${open.story}`}
                    className="block h-full bg-white"
                    style={i < open.story ? { width: "100%" } : i === open.story ? { animation: `story-progress ${STORY_MS}ms linear forwards` } : { width: 0 }}
                  />
                </span>
              ))}
            </div>
            <a href={`https://www.instagram.com/${current.handle}/`} target="_blank" rel="noopener noreferrer" className="absolute left-3 top-6 text-sm font-semibold text-white drop-shadow">
              @{current.handle}
            </a>
            <button type="button" aria-label="Previous story" onClick={() => step(-1)} className="absolute inset-y-0 left-0 w-1/3" />
            <button type="button" aria-label="Next story" onClick={() => step(1)} className="absolute inset-y-0 right-0 w-1/3" />
          </div>
          <button type="button" onClick={() => setOpen(null)} aria-label="Close story" className="absolute right-5 top-5 text-white">
            <X className="h-7 w-7" />
          </button>
        </div>
      )}
    </div>
  );
}
