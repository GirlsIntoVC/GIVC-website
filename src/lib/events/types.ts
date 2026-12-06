export type EventType = "Workshop" | "Panel" | "Social" | "Pitch Night" | "Collab" | (string & {});
export type EventScope = "Chapter" | "State" | "National" | (string & {});

/** One public event, normalized from whichever source it came from. */
export type GivcEvent = {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD) or datetime string */
  start: string;
  end?: string;
  allDay: boolean;
  /** Chapter display name, e.g. "New York" or "National team" */
  chapter?: string;
  type?: EventType;
  scope?: EventScope;
  description?: string;
  place?: string;
  rsvpUrl?: string;
  imageUrl?: string;
  /** Link back to the source record (Notion page) for admins */
  sourceUrl?: string;
};

export type EventsResult = {
  events: GivcEvent[];
  /** "notion" = live data, "mock" = bundled demo data */
  source: "notion" | "mock";
  /** Set when Notion is configured but the request failed and we fell back */
  error?: string;
};
