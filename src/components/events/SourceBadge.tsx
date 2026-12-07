import type { EventsResult } from "@/lib/events/types";

/** Small indicator so the team can see where event data is coming from. */
export function SourceBadge({ source, error }: Pick<EventsResult, "source" | "error">) {
  if (source === "notion") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy/70 border border-navy/10">
        <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live from the GIVC Notion events database
      </span>
    );
  }
  return (
    <span title={error} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy/70 border border-navy/10">
      <span className="h-2 w-2 rounded-full bg-amber-400" /> Demo data {error ? "(Notion unreachable)" : "(Notion not connected yet)"}
    </span>
  );
}
