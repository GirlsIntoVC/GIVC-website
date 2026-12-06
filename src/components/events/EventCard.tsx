import { CalendarDays, MapPin, Users } from "lucide-react";
import { dateBadge, formatEventDate } from "@/lib/events/format";
import type { GivcEvent } from "@/lib/events/types";

export function EventCard({ event, compact = false }: { event: GivcEvent; compact?: boolean }) {
  const badge = dateBadge(event);
  const host = event.chapter && event.chapter !== "National team" ? `Hosted by GIVC ${event.chapter}` : "Hosted by Girls Into VC National";
  return (
    <article className={`flex w-full gap-5 rounded-2xl bg-soft shadow-sm transition-shadow hover:shadow-glow ${compact ? "flex-col p-6" : "flex-col p-8 sm:flex-row sm:p-10"}`}>
      <div className="flex w-16 shrink-0 flex-col items-center justify-center self-start rounded-2xl bg-white py-3 text-center shadow-sm">
        <span className="text-xs font-bold tracking-widest text-hot">{badge.month}</span>
        <span className="font-display text-3xl leading-none text-navy">{badge.day}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-2">
          {event.type && <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-hot">{event.type}</span>}
          {event.scope && event.scope !== "Chapter" && <span className="rounded-full bg-hot px-2.5 py-0.5 text-xs font-semibold text-white">{event.scope}</span>}
        </div>
        <h3 className={`mt-3 font-display text-navy ${compact ? "text-xl" : "text-2xl sm:text-3xl"}`}>{event.title}</h3>
        <div className="mt-1 text-sm font-medium text-hot">{host}</div>
        <div className="mt-4 space-y-2 text-sm text-navy/80">
          <span className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-hot" />
            {formatEventDate(event)}
          </span>
          {event.place && (
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-hot" />
              {event.place}
            </span>
          )}
          {!compact && event.chapter && (
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4 shrink-0 text-hot" />
              {event.chapter}
            </span>
          )}
        </div>
        {event.description && <p className={`mt-4 text-sm leading-relaxed text-navy/80 ${compact ? "line-clamp-3" : ""}`}>{event.description}</p>}
        {event.rsvpUrl && (
          <a href={event.rsvpUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-hot px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">
            Sign up!
          </a>
        )}
      </div>
      {!compact && event.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={event.imageUrl} alt="" className="h-48 w-full rounded-2xl object-cover sm:w-56" />
      )}
    </article>
  );
}
