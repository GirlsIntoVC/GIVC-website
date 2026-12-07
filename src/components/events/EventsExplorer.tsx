"use client";

import { useMemo, useState } from "react";
import type { GivcEvent } from "@/lib/events/types";
import { EventCard } from "./EventCard";

export function EventsExplorer({ events }: { events: GivcEvent[] }) {
  const chapters = useMemo(() => Array.from(new Set(events.map((e) => e.chapter).filter(Boolean))) as string[], [events]);
  const [chapter, setChapter] = useState<string>("All");
  const shown = chapter === "All" ? events : events.filter((e) => e.chapter === chapter);

  if (events.length === 0) {
    return <p className="mt-8 rounded-lg bg-white p-8 text-center text-navy/70 border border-navy/10">No upcoming events right now. New events are added regularly, so check back soon!</p>;
  }

  return (
    <>
      {chapters.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by chapter">
          {["All", ...chapters].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={chapter === c}
              onClick={() => setChapter(c)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${chapter === c ? "border-hot bg-hot text-white" : "border-hot/30 bg-white text-navy hover:border-hot"}`}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="mt-8 grid gap-6">
        {shown.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
    </>
  );
}
