// "Scroll story" (A5) home-page sections. Motion is pure CSS (see the ss-* rules in globals.css),
// so these are server components and ship no JavaScript.
import Image from "next/image";
import Link from "next/link";
import { programs, testimonials, type Testimonial } from "@/content/site";

export function ScrollHero({ src, alt }: { src: string; alt: string }) {
  return (
    <section className="ss-hero relative bg-cream">
      <div className="ss-pin">
        <Image src={src} alt={alt} fill priority sizes="100vw" className="ss-hero-img object-cover" />
        <div className="ss-hero-in absolute inset-0 bg-gradient-to-b from-navy/0 via-navy/10 to-navy/70" />
        <h1 className="ss-hero-title absolute inset-x-0 top-[9%] mx-auto max-w-6xl px-6 text-center font-display text-[2.6rem] font-semibold leading-[0.98] tracking-tight text-navy sm:text-6xl lg:text-7xl">
          Redefining venture capital by empowering women globally
        </h1>
        <div className="ss-hero-in absolute inset-x-6 bottom-12 max-w-3xl text-white sm:inset-x-10 sm:bottom-16">
          <p className="font-display text-3xl leading-tight sm:text-5xl">10,000+ members. 75+ countries.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/programs" className="rounded-full bg-hot px-7 py-3.5 font-semibold text-navy transition-colors hover:bg-white">
              Explore programs
            </Link>
            <a href="#join" className="rounded-full border border-white/60 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-navy">
              Join us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const storyLines: { text: string; side: "l" | "r"; big?: boolean }[] = [
  { text: "We thought venture capital was open to anyone with a good idea…", side: "l", big: true },
  { text: "until we learned only 12% of VCs are women.", side: "r", big: true },
  { text: "Women hold 11% of partner seats and 7% of board seats.", side: "l" },
  { text: "Female-founded startups get 2.4% of VC dollars.", side: "r" },
  { text: "So in 2022 we started earlier: in high school and college.", side: "l" },
  { text: "Today, Girls Into VC is the first nonprofit building the next generation of women in venture.", side: "r", big: true },
];

export function GapStory() {
  return (
    <section className="ss-story relative mx-auto max-w-6xl px-6 pb-40 pt-32 sm:px-10">
      <h2 className="sr-only">The gap we&apos;re closing</h2>
      <div aria-hidden className="ss-line absolute bottom-28 left-6 top-28 origin-top border-l-2 border-dashed border-navy/30 sm:left-1/2" />
      <div aria-hidden className="absolute bottom-24 left-6 top-24 w-0 sm:left-1/2">
        <div className="ss-roll sticky top-[45%] grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-hot font-display text-base font-semibold text-white ring-[6px] ring-soft sm:h-[72px] sm:w-[72px] sm:text-xl">
          GIVC
        </div>
      </div>
      {storyLines.map((l) => (
        <p
          key={l.text}
          className={`mb-32 pl-12 font-display font-semibold leading-[1.12] sm:mb-40 sm:w-[44%] sm:pl-0 ${
            l.big ? "text-3xl sm:text-[2.8rem]" : "text-2xl sm:text-[2.3rem]"
          } ${l.side === "l" ? "ss-focus-l sm:text-right" : "ss-focus-r sm:ml-[56%]"}`}
        >
          {l.text}
        </p>
      ))}
    </section>
  );
}

export function Wave({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className="block h-16 w-full sm:h-28" style={{ background: from }}>
      <path d={flip ? "M0,40 C240,110 480,110 720,60 C960,10 1200,10 1440,80 L1440,120 L0,120 Z" : "M0,80 C240,10 480,10 720,60 C960,110 1200,110 1440,40 L1440,120 L0,120 Z"} fill={to} />
    </svg>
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

export function ProgramsRail() {
  return (
    <section id="programs" className="ss-rail relative bg-navy text-white">
      <div className="ss-pin flex flex-col justify-center">
        <div className="flex items-end justify-between gap-6 px-6 sm:px-10">
          <h2 className="font-display text-5xl leading-none sm:text-7xl">Programs</h2>
          <div className="mb-4 hidden h-[3px] w-72 bg-white/15 sm:block" aria-hidden>
            <div className="ss-rail-bar h-full origin-left bg-hot" />
          </div>
        </div>
        <div className="ss-track flex gap-8 px-6 pt-12 sm:px-10">
          {programs.map((p) => (
            <Link key={p.slug} href={`/programs/${p.slug}`} className="group w-[78vw] flex-none sm:w-[520px]">
              <div className="relative h-[34vh] max-h-[360px] min-h-[200px] overflow-hidden rounded-md">
                <Image src={programPhotos[p.slug]} alt="" fill sizes="(min-width: 640px) 520px, 78vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <h3 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">{p.name}</h3>
              <p className="mt-2 max-w-md text-white/75">{p.youDo}</p>
            </Link>
          ))}
          <div className="flex w-[60vw] flex-none flex-col justify-center sm:w-[380px]">
            <p className="font-display text-3xl leading-tight">Not sure where you fit?</p>
            <Link href="/programs" className="mt-5 self-start rounded-full bg-hot px-7 py-3.5 font-semibold text-navy transition-colors hover:bg-white">
              Take the program quiz
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function shortQuote(q: string) {
  const first = q.match(/^.*?[.!?](\s|$)/)?.[0]?.trim() ?? q;
  return first.length > 170 ? first.slice(0, 167).trimEnd() + "…" : first;
}

const faceColors = ["bg-soft text-navy", "bg-navy text-white", "bg-hot text-navy"];

function QuoteCard({ t, i }: { t: Testimonial; i: number }) {
  return (
    <figure className="w-[82vw] flex-none rounded-lg border border-navy/10 bg-white p-6 sm:w-[440px]">
      <figcaption className="flex items-center gap-3.5">
        <span className={`grid h-14 w-14 flex-none place-items-center rounded-full font-display text-lg ${faceColors[i % 3]}`}>{t.initials.slice(0, 2)}</span>
        <span className="text-sm leading-snug">
          <span className="block font-semibold text-navy">{t.name}</span>
          <span className="block text-navy/60">{t.role}</span>
        </span>
      </figcaption>
      <blockquote className="mt-4 font-display text-xl leading-snug text-navy">&ldquo;{shortQuote(t.quote)}&rdquo;</blockquote>
    </figure>
  );
}

export function MemberVoices() {
  const row2 = [...testimonials].reverse();
  return (
    <section className="ss-voices overflow-hidden py-32">
      <h2 className="ss-rise mb-14 px-6 text-center font-display text-4xl text-navy sm:text-6xl">In our members&apos; words</h2>
      <div className="ss-row-l flex w-max gap-6 pl-6 sm:pl-10">
        {[...testimonials, ...testimonials.slice(0, 2)].map((t, i) => (
          <QuoteCard key={`a${i}`} t={t} i={i} />
        ))}
      </div>
      <div className="ss-row-r mt-6 flex w-max gap-6 pl-6 sm:pl-10">
        {[...row2, ...row2.slice(0, 2)].map((t, i) => (
          <QuoteCard key={`b${i}`} t={t} i={i + 1} />
        ))}
      </div>
    </section>
  );
}
