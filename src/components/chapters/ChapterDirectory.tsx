"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/icons";
import { chapters, schoolInitials } from "@/content/chapters";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const filters = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "fall2026", label: "Launching Fall 2026" },
] as const;

export function ChapterDirectory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  const results = useMemo(() => {
    const q = norm(query);
    return [...chapters]
      .filter((c) => filter === "all" || c.status === filter)
      .filter((c) => !q || [c.name, ...c.searchAliases].some((n) => norm(n).includes(q)))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query, filter]);

  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-md">
          <span className="sr-only">Search for your school</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for your school..."
            className="w-full rounded-full border border-hot/30 bg-white py-3 pl-11 pr-4 text-navy outline-none placeholder:text-navy/50 focus:border-hot"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === f.id ? "border-hot bg-hot text-white" : "border-hot/30 bg-white text-navy hover:border-hot"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      {results.length === 0 ? (
        <p className="mt-10 rounded-lg bg-white p-8 text-center text-navy/80 border border-navy/10">
          We don&apos;t have a chapter at your school yet. Interested in starting one? See the Chapter FAQ below or email{" "}
          <a href="mailto:team@girlsintovc.com" className="font-semibold text-berry underline underline-offset-2">team@girlsintovc.com</a>.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <article key={c.name} className="flex items-center gap-4 rounded-xl border border-navy/10 bg-white p-5">
              {c.logoUrl ? (
                <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logoUrl} alt={`${c.name} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
                </div>
              ) : (
                <div aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-soft font-display text-lg text-navy">{schoolInitials(c.name)}</div>
              )}
              <div className="min-w-0 flex-1">
                <h2 className="font-display font-medium text-lg leading-snug text-navy">{c.name}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {c.status === "fall2026" && <span className="rounded-full bg-soft px-2.5 py-0.5 text-xs font-semibold text-navy">Launching Fall 2026</span>}
                  {c.linkedinUrl && (
                    <a href={c.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} chapter on LinkedIn`} className="text-berry hover:text-navy">
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  )}
                  {c.instagram && (
                    <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} chapter on Instagram`} className="inline-flex items-center gap-1 text-sm text-berry hover:text-navy">
                      <InstagramIcon className="h-4 w-4" />
                      <span>@{c.instagram}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
