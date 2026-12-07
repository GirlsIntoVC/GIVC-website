// Home-page sections in the "Scroll reveal" direction (A4 on the style canvas, picked Dec 2026).
// Motion is pure CSS (see the a4-* and ss-rise rules in globals.css), so these are server components.
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { aboutParagraphs, gapStats, programs, testimonials } from "@/content/site";

export function RevealHero({ title, src, alt }: { title: string; src: string; alt: string }) {
  const words = title.split(" ");
  return (
    <>
      <header className="mx-auto max-w-7xl px-6 pb-16 pt-24 text-center sm:px-10 sm:pt-32">
        <h1 className="mx-auto max-w-5xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-navy sm:text-7xl lg:text-[5.75rem]">
          {words.map((w, i) => (
            <span key={i}>
              <span className="a4-in inline-block" style={{ animationDelay: `${(i * 0.07).toFixed(2)}s` }}>
                {w}
              </span>{" "}
            </span>
          ))}
        </h1>
        <div className="a4-in mt-10 flex flex-wrap justify-center gap-3.5" style={{ animationDelay: "0.9s" }}>
          <Link href="/programs" className="rounded-full bg-hot px-7 py-3.5 font-semibold text-navy transition-colors hover:bg-navy hover:text-navy">
            Explore programs
          </Link>
          <Link href="/campus-chapters" className="rounded-full border border-navy/30 px-7 py-3.5 font-semibold text-navy transition-colors hover:border-navy">
            Find your chapter
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="a4-grow relative h-[60vw] max-h-[560px] min-h-[260px] overflow-hidden rounded">
          <Image src={src} alt={alt} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
        </div>
      </div>
    </>
  );
}

export function WordByWordAbout() {
  const words = aboutParagraphs[0].split(" ");
  const n = words.length;
  return (
    <section className="a4-about mx-auto max-w-5xl px-6 py-32 sm:px-10 sm:py-40">
      <h2 className="sr-only">About us</h2>
      <p className="font-display text-3xl font-medium leading-[1.22] text-navy sm:text-5xl">
        {words.map((w, i) => (
          <span key={i} className="a4-w" style={{ "--s": (10 + (i / n) * 45).toFixed(1) } as CSSProperties}>
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}

export function GapStats() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-32 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
      <h2 className="sr-only">The gap we&apos;re closing</h2>
      {gapStats.map((s) => (
        <div key={s.label} className="ss-rise border-t border-navy/25 pt-5">
          <div className="font-display text-6xl leading-none text-navy sm:text-7xl">
            {s.value}
            {s.suffix}
          </div>
          <div className="mt-3 text-navy/70">{s.label}</div>
        </div>
      ))}
    </section>
  );
}

// Photos for the program cards. Swap for program-specific photos when available.
const programPhotos: Record<string, string> = {
  fellowship: "/assets/DSC09410.jpg",
  chapters: "/assets/DSC06842.jpg",
  externship: "/assets/DSC09340.jpg",
  "venture-research": "/assets/DSC08519.jpg",
  mentorship: "/assets/DSC09239.jpg",
};

export function StackedPrograms() {
  return (
    <section id="programs" className="bg-navy pb-40 pt-28 text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <h2 className="ss-rise mb-14 font-display text-5xl font-medium sm:text-6xl">Programs</h2>
        {programs.map((p, i) => (
          <Link
            key={p.slug}
            href={`/programs/${p.slug}`}
            className="group mb-10 grid gap-8 rounded-md bg-cream p-6 text-navy shadow-[0_-1px_0_rgba(23,29,58,0.08)] sm:sticky sm:p-7 md:grid-cols-2 md:gap-10"
            style={{ top: `${96 + i * 22}px` }}
          >
            <div className="relative min-h-[220px] overflow-hidden rounded md:min-h-[280px]">
              <Image src={programPhotos[p.slug]} alt="" fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-display text-xl text-[#b0336a]">0{i + 1}</span>
              <h3 className="mt-2 font-display text-4xl font-medium leading-tight group-hover:text-[#b0336a] sm:text-5xl">{p.name}</h3>
              <p className="mt-4 text-lg text-navy/80">{p.youDo}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function shortQuote(q: string) {
  const first = q.match(/^.*?[.!?](\s|$)/)?.[0]?.trim() ?? q;
  return first.length > 190 ? first.slice(0, 187).trimEnd() + "…" : first;
}

export function MemberQuotes() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32 sm:px-10">
      <h2 className="ss-rise font-display text-5xl font-medium text-navy sm:text-6xl">In our members&apos; words</h2>
      <div className="mt-14 grid gap-7 md:grid-cols-2">
        {testimonials.slice(0, 4).map((t, i) => (
          <figure key={t.name} className={`ss-rise m-0 rounded-md border border-navy/10 bg-white p-8 ${i % 2 ? "md:mt-16" : ""}`}>
            <figcaption className="flex items-center gap-3.5">
              <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-soft font-display text-xl text-navy">{t.initials.slice(0, 2)}</span>
              <span className="text-sm leading-snug">
                <span className="block font-semibold text-navy">{t.name}</span>
                <span className="block text-navy/65">{t.role}</span>
              </span>
            </figcaption>
            <blockquote className="mt-5 font-display text-2xl leading-snug text-navy">&ldquo;{shortQuote(t.quote)}&rdquo;</blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
}
