import "server-only";
import type { GivcEvent } from "./types";

/**
 * Reads public events from the chapters' internal Notion "Events" database
 * (GIVC Check In > Events). Mirrors the saved view
 * "Public Events (v2) - website":
 *   Site status = Approved AND Date >= today AND Status != Cancelled, sorted by Date.
 *
 * Env:
 *   NOTION_TOKEN               internal integration secret (share the Events DB with the integration)
 *   NOTION_EVENTS_DATA_SOURCE_ID  data source id of the Events DB
 *   NOTION_VERSION             optional, defaults to 2026-12-01
 */

const PROPS = {
  title: "Event",
  date: "Date",
  chapter: "Chapter name",
  type: "Type",
  scope: "Scope",
  description: "Description",
  place: "Place",
  rsvp: "RSVP link",
  media: "Posters/Banner/other media",
  siteStatus: "Site status",
  status: "Status",
} as const;

export function notionConfigured() {
  return Boolean(process.env.NOTION_TOKEN && process.env.NOTION_EVENTS_DATA_SOURCE_ID);
}

// Minimal shapes of the Notion property values we read.
type RichText = { plain_text: string }[];
type NotionProp =
  | { type: "title"; title: RichText }
  | { type: "rich_text"; rich_text: RichText }
  | { type: "select"; select: { name: string } | null }
  | { type: "date"; date: { start: string; end: string | null } | null }
  | { type: "url"; url: string | null }
  | { type: "files"; files: ({ type: "file"; file: { url: string } } | { type: "external"; external: { url: string } })[] }
  | { type: "place"; place: Record<string, unknown> | null }
  | { type: string; [k: string]: unknown };

type NotionPage = { id: string; url: string; properties: Record<string, NotionProp> };

const text = (p?: NotionProp) => {
  if (!p) return undefined;
  if (p.type === "title") return (p as { title: RichText }).title.map((t) => t.plain_text).join("") || undefined;
  if (p.type === "rich_text") return (p as { rich_text: RichText }).rich_text.map((t) => t.plain_text).join("") || undefined;
  return undefined;
};
const select = (p?: NotionProp) => (p?.type === "select" ? ((p as { select: { name: string } | null }).select?.name ?? undefined) : undefined);
const url = (p?: NotionProp) => (p?.type === "url" ? ((p as { url: string | null }).url ?? undefined) : undefined);
const firstFile = (p?: NotionProp) => {
  if (p?.type !== "files") return undefined;
  const f = (p as Extract<NotionProp, { type: "files" }>).files[0];
  if (!f) return undefined;
  // Note: Notion-hosted file URLs are signed and expire after ~1 hour; our cache is shorter than that.
  return f.type === "file" ? f.file.url : f.external.url;
};
const place = (p?: NotionProp) => {
  if (p?.type !== "place") return undefined;
  const v = (p as { place: Record<string, unknown> | null }).place;
  if (!v) return undefined;
  // Shape of the newer "place" property is loosely typed; prefer a human label.
  return (v.name as string) || (v.address as string) || (v.formatted_address as string) || undefined;
};

export function mapNotionPage(page: NotionPage): GivcEvent | null {
  const p = page.properties;
  const title = text(p[PROPS.title]);
  const dateProp = p[PROPS.date];
  const date = dateProp?.type === "date" ? (dateProp as { date: { start: string; end: string | null } | null }).date : null;
  if (!title || !date?.start) return null;
  return {
    id: page.id,
    title,
    start: date.start,
    end: date.end ?? undefined,
    allDay: !date.start.includes("T"),
    chapter: select(p[PROPS.chapter]),
    type: select(p[PROPS.type]),
    scope: select(p[PROPS.scope]),
    description: text(p[PROPS.description]),
    place: place(p[PROPS.place]),
    rsvpUrl: url(p[PROPS.rsvp]),
    imageUrl: firstFile(p[PROPS.media]),
    sourceUrl: page.url,
  };
}

export async function fetchNotionEvents(today: string): Promise<GivcEvent[]> {
  const id = process.env.NOTION_EVENTS_DATA_SOURCE_ID!;
  const qs = new URLSearchParams();
  Object.values(PROPS).forEach((name) => qs.append("filter_properties[]", name));

  const body = {
    filter: {
      and: [
        { property: PROPS.siteStatus, select: { equals: "Approved" } },
        { property: PROPS.status, select: { does_not_equal: "Cancelled" } },
        { property: PROPS.date, date: { on_or_after: today } },
      ],
    },
    sorts: [{ property: PROPS.date, direction: "ascending" }],
    page_size: 50,
  };

  const res = await fetch(`https://api.notion.com/v1/data_sources/${id}/query?${qs}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Notion-Version": process.env.NOTION_VERSION || "2026-12-01",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`Notion ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
  const json = (await res.json()) as { results: NotionPage[] };
  return json.results.map(mapNotionPage).filter((e): e is GivcEvent => e !== null);
}
