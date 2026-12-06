import type { Metadata } from "next";
import { Suspense } from "react";
import { AccordionItem } from "@/components/Accordion";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { SourceBadge } from "@/components/events/SourceBadge";
import { UpcomingEventsStripSkeleton } from "@/components/events/UpcomingEventsStrip";
import { ChapterSocial, ChapterSocialSkeleton } from "@/components/social/ChapterSocial";
import { getUpcomingEvents } from "@/lib/events";
import { pastEvents } from "@/content/past-events";

export const metadata: Metadata = {
  title: "Events | Girls Into VC",
  description: "Stay updated with GIVC events around the world. New events are added regularly, so check back for updates.",
};

async function UpcomingEvents() {
  const { events, source, error } = await getUpcomingEvents();
  return (
    <>
      <div className="mt-3">
        <SourceBadge source={source} error={error} />
      </div>
      <EventsExplorer events={events} />
    </>
  );
}

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-16">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-hot">Events</p>
      <h1 className="mt-3 font-display text-5xl text-navy sm:text-6xl">Events</h1>
      <p className="mt-4 max-w-2xl text-navy/70">Stay updated with GIVC events around the world. New events are added regularly, so check back for updates.</p>

      <section className="mt-14">
        <h2 className="font-display text-3xl text-navy sm:text-4xl">Upcoming Events</h2>
        <Suspense fallback={<UpcomingEventsStripSkeleton />}>
          <UpcomingEvents />
        </Suspense>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-3xl text-navy sm:text-4xl">From our chapters</h2>
        <p className="mt-2 max-w-2xl text-navy/70">The latest posts and stories from GIVC chapters on Instagram.</p>
        <Suspense fallback={<ChapterSocialSkeleton />}>
          <ChapterSocial />
        </Suspense>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-3xl text-navy sm:text-4xl">Past Events</h2>
        <div className="mt-8 space-y-3" id="past-events">
          {pastEvents.map((e) => (
            <AccordionItem
              key={e.name}
              className="rounded-xl border border-hot/20 bg-cream px-5"
              summary={
                <span className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3">
                  <span className="font-bold text-navy">{e.name}</span>
                  <span className="text-sm font-normal text-navy/60">
                    {e.date} · {e.location}
                  </span>
                </span>
              }
            >
              <div className="space-y-3 leading-relaxed text-navy/80">
                {typeof e.description === "string" ? <p>{e.description}</p> : e.description.map((para, i) => <p key={i}>{para.map((r) => r.text).join("")}</p>)}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.links.map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-hot/40 px-3 py-1 text-xs font-semibold text-hot transition hover:bg-soft">
                    {l.label}
                  </a>
                ))}
              </div>
            </AccordionItem>
          ))}
        </div>
      </section>
    </section>
  );
}
