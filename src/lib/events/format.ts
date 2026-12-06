import type { GivcEvent } from "./types";

// GIVC HQ is in Boston; show event times in Eastern unless the event is all-day.
const TZ = "America/New_York";

export function formatEventDate(e: GivcEvent) {
  const d = new Date(e.allDay ? `${e.start}T12:00:00Z` : e.start);
  const date = d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: e.allDay ? "UTC" : TZ });
  if (e.allDay) return date;
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: TZ, timeZoneName: "short" });
  return `${date} · ${time}`;
}

export function dateBadge(e: GivcEvent) {
  const d = new Date(e.allDay ? `${e.start}T12:00:00Z` : e.start);
  const tz = e.allDay ? "UTC" : TZ;
  return {
    month: d.toLocaleDateString("en-US", { month: "short", timeZone: tz }).toUpperCase(),
    day: d.toLocaleDateString("en-US", { day: "numeric", timeZone: tz }),
  };
}
