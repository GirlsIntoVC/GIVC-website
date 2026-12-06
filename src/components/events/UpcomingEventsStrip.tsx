import { getUpcomingEvents } from "@/lib/events";
import { EventCard } from "./EventCard";
import { SourceBadge } from "./SourceBadge";

export async function UpcomingEventsStrip({ limit = 3 }: { limit?: number }) {
  const { events, source, error } = await getUpcomingEvents();
  return (
    <>
      <div className="mt-4 text-center">
        <SourceBadge source={source} error={error} />
      </div>
      {events.length === 0 ? (
        <p className="mt-10 text-center text-navy/70">No upcoming events right now. Check back soon!</p>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {events.slice(0, limit).map((e) => (
            <EventCard key={e.id} event={e} compact />
          ))}
        </div>
      )}
    </>
  );
}

export function UpcomingEventsStripSkeleton() {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-64 animate-pulse rounded-2xl bg-soft/60" />
      ))}
    </div>
  );
}
