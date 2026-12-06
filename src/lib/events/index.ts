import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { fetchNotionEvents, notionConfigured } from "./notion";
import { mockEvents } from "./mock";
import type { EventsResult } from "./types";

export type { GivcEvent, EventsResult } from "./types";

export const EVENTS_TAG = "events";

/**
 * Upcoming public events. Source of truth is Notion; falls back to bundled
 * demo data so the site never breaks. Cached for 5 minutes, and can be
 * refreshed instantly via POST /api/revalidate (e.g. from a Notion automation).
 */
export async function getUpcomingEvents(): Promise<EventsResult> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag(EVENTS_TAG);

  const today = new Date().toISOString().slice(0, 10);

  if (!notionConfigured()) {
    return { events: mockEvents.filter((e) => e.start.slice(0, 10) >= today), source: "mock" };
  }
  try {
    return { events: await fetchNotionEvents(today), source: "notion" };
  } catch (err) {
    console.error("[events] Notion fetch failed, using demo data:", err);
    return {
      events: mockEvents.filter((e) => e.start.slice(0, 10) >= today),
      source: "mock",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
