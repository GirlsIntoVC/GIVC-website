"use client";

import { useState } from "react";
import { chapterHighlights } from "@/content/chapters";

export function Highlights() {
  const [all, setAll] = useState(false);
  const shown = all ? chapterHighlights : chapterHighlights.slice(0, 3);
  return (
    <>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((h, i) => (
          <article key={i} className="overflow-hidden rounded-lg bg-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {h.photo && <img src={h.photo} alt={h.school} className="aspect-video w-full object-cover" />}
            <div className="p-6">
              <h3 className="font-display text-xl text-navy">{h.school}</h3>
              <p className="mt-2 text-sm text-navy/80">{h.text}</p>
            </div>
          </article>
        ))}
      </div>
      {chapterHighlights.length > 3 && (
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setAll((a) => !a)} className="rounded-full border border-hot px-6 py-2.5 text-sm font-semibold text-berry transition-colors hover:bg-hot hover:text-navy">
            {all ? "See less" : "See more"}
          </button>
        </div>
      )}
    </>
  );
}
