"use client";

import { useState } from "react";
import type { Leader } from "@/content/site";

export function LeaderCard({ leader, flip }: { leader: Leader; flip?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-center ${flip ? "md:[&>img]:order-2" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={leader.photo} alt={leader.name} className="aspect-square w-full rounded-3xl object-cover shadow-glow transition-transform duration-500 hover:scale-[1.02]" />
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-hot">{leader.role}</p>
        <h3 className="mt-3 font-display text-4xl text-navy">{leader.name}</h3>
        <p className="mt-4 text-[0.95rem] leading-7 text-navy/70">{leader.shortBio}</p>
        {open && <p className="mt-4 text-[0.95rem] leading-7 text-navy/70">{leader.bio}</p>}
        <button onClick={() => setOpen((o) => !o)} className="mt-5 text-sm font-semibold text-hot underline-offset-4 hover:underline">
          {open ? "Read less" : "Read more"}
        </button>
      </div>
    </div>
  );
}
