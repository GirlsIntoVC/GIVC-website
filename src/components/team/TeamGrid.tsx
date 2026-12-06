"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { LinkedinIcon } from "@/components/icons";
import { initialsOf, team, teamGroups, type TeamMember } from "@/content/team";

function Headshot({ member, className }: { member: TeamMember; className: string }) {
  if (member.headshot) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={member.headshot} alt={member.name} className={`${className} object-cover`} />;
  }
  return (
    <div className={`${className} flex items-center justify-center bg-soft font-display text-4xl text-navy`} aria-hidden>
      {initialsOf(member.name)}
    </div>
  );
}

export function TeamGrid() {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      {teamGroups.map((group) => (
        <div key={group} className="mt-14">
          <h2 className="font-display text-3xl text-navy sm:text-4xl">{group}</h2>
          <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {team
              .filter((m) => m.group === group)
              .map((m) => (
                <div key={m.name} className="group relative overflow-hidden rounded-2xl bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                  <button onClick={() => setSelected(m)} className="block w-full text-left focus:outline-none" aria-label={`Read ${m.name}'s bio`}>
                    <Headshot member={m} className="aspect-square w-full" />
                    <div className="p-4 pr-12">
                      <div className="font-display text-lg text-navy">{m.name}</div>
                      <div className="text-xs text-hot">{m.title}</div>
                    </div>
                  </button>
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="absolute bottom-4 right-4 text-navy/60 hover:text-hot">
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </div>
              ))}
          </div>
        </div>
      ))}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-glow-lg animate-[pop_200ms_ease-out]"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <button onClick={() => setSelected(null)} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-navy hover:bg-hot hover:text-white">
              <X className="h-4 w-4" />
            </button>
            <Headshot member={selected} className="aspect-[4/3] w-full" />
            <div className="p-6">
              <div className="font-display text-2xl text-navy">{selected.name}</div>
              <div className="text-sm text-hot">{selected.title}</div>
              <p className="mt-4 text-sm leading-relaxed text-navy/80">{selected.bio}</p>
              <a href={selected.linkedin} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-hot">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
