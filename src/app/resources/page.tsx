import type { Metadata } from "next";
import { BookOpen, ChartLine, DoorOpen, Headphones, Mail, Network, Play } from "lucide-react";
import { guidebookTerms, podcastBlurb } from "@/content/site";
import { latestEpisode, notableGuests, podcastHost, podcastLinks, podcastStats } from "@/content/podcast";
import { NewsletterForm } from "@/components/site/NewsletterForm";

export const metadata: Metadata = {
  title: "Resources | Girls Into VC",
  description: "The ABCs of Venture Capital guidebook, the Girls Into VC Podcast, and our newsletter.",
};

const inside = [
  { icon: BookOpen, title: "Comprehensive overview", desc: "An easy-to-understand breakdown of what venture capital is and how it works." },
  { icon: Network, title: "Understanding the ecosystem", desc: "The key players, major hubs, and how VC firms operate." },
  { icon: ChartLine, title: "Investment process", desc: "Sourcing, evaluating, and managing investments, including pitch decks, term negotiation, and portfolio management." },
  { icon: DoorOpen, title: "Breaking into VC", desc: "Positioning yourself, what firms look for, and navigating applications and interviews." },
];

const quickLinks = [
  { href: "#guidebook", icon: BookOpen, title: "Guidebook", desc: "The ABCs of Venture Capital" },
  { href: "#podcast", icon: Headphones, title: "Podcast", desc: `${podcastStats[1].value} episodes with women in VC` },
  { href: "#newsletter", icon: Mail, title: "Newsletter", desc: "Opportunities in your inbox" },
];

const pill = "inline-flex items-center justify-center rounded-full border border-navy/20 px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-hot hover:text-hot";

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16">
      <h1 className="ss-rise font-display text-5xl font-semibold leading-none tracking-tight text-navy sm:text-7xl">Resources</h1>

      {/* Everything reachable from the top of the page */}
      <nav aria-label="Resources" className="mt-8 grid gap-3 sm:grid-cols-3">
        {quickLinks.map((q) => (
          <a key={q.href} href={q.href} className="group flex items-center gap-4 rounded-xl border border-navy/10 bg-white p-5 transition hover:border-hot">
            <q.icon className="h-6 w-6 shrink-0 text-hot" />
            <span>
              <span className="block font-semibold text-navy group-hover:text-hot">{q.title}</span>
              <span className="block text-sm text-navy/60">{q.desc}</span>
            </span>
          </a>
        ))}
      </nav>

      {/* Guidebook */}
      <section id="guidebook" className="scroll-mt-24 border-t border-navy/10 pt-14 mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-hot">Guidebook</p>
          <h2 className="ss-rise font-display text-3xl text-navy sm:text-4xl">The ABCs of Venture Capital</h2>
          <p className="mt-4 leading-relaxed text-navy/80">
            Our 150-page guide explains venture capital in plain language: the fundamentals, investment strategies, and the wider impact of VC. It includes the reflection prompts and final project used in the Girls Into VC Fellowship.
          </p>
          <a href="mailto:team@girlsintovc.com?subject=Guidebook%20request" className="mt-8 inline-block rounded-full bg-hot px-7 py-3 text-sm font-semibold text-white transition hover:bg-navy">
            Request the guidebook
          </a>
          <p className="mt-6 max-w-md text-xs leading-relaxed text-navy/55">{guidebookTerms}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-navy/60">What&apos;s inside</h3>
          <ul className="mt-4 divide-y divide-navy/10">
            {inside.map((i) => (
              <li key={i.title} className="flex items-start gap-4 py-4">
                <i.icon className="mt-0.5 h-5 w-5 shrink-0 text-hot" />
                <div>
                  <div className="font-semibold text-navy">{i.title}</div>
                  <div className="mt-1 text-sm text-navy/70">{i.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Podcast */}
      <section id="podcast" className="mt-16 scroll-mt-24 border-t border-navy/10 pt-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-hot">Podcast</p>
            <h2 className="ss-rise font-display text-3xl text-navy sm:text-4xl">The Girls Into VC Podcast</h2>
            <p className="mt-4 leading-relaxed text-navy/80">{podcastBlurb} {podcastHost}</p>
          </div>
          <dl className="flex gap-10">
            {podcastStats.map((s) => (
              <div key={s.label}>
                <dt className="text-sm text-navy/60">{s.label}</dt>
                <dd className="font-display text-4xl text-navy">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-navy/60">Latest episode</h3>
            <a href={latestEpisode.url} target="_blank" rel="noreferrer" className="group mt-4 flex items-start gap-4 rounded-xl border border-navy/10 bg-white p-4 transition hover:border-hot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={latestEpisode.artwork} alt="Girls Into VC Podcast cover art" loading="lazy" className="h-20 w-20 shrink-0 rounded-lg object-cover" />
              <div>
                <div className="text-xs text-navy/60">{latestEpisode.date}</div>
                <div className="mt-1 font-semibold leading-snug text-navy group-hover:text-hot">{latestEpisode.title}</div>
                <div className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-hot">
                  <Play className="h-3.5 w-3.5" /> Listen
                </div>
              </div>
            </a>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={podcastLinks.apple} target="_blank" rel="noreferrer" className={pill}>Apple Podcasts</a>
              <a href={podcastLinks.spotify} target="_blank" rel="noreferrer" className={pill}>Spotify</a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-navy/60">Past guests include</h3>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {notableGuests.map((g) => (
                <li key={g.name} className="border-b border-navy/10 py-3">
                  <div className="font-semibold text-navy">{g.name}</div>
                  <div className="text-sm text-navy/65">{g.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="mt-16 scroll-mt-24 rounded-xl bg-soft/60 p-8 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <p className="text-sm font-semibold text-hot">Newsletter</p>
            <h2 className="ss-rise font-display text-3xl text-navy">VC tips and opportunities, in your inbox</h2>
            <p className="mt-2 text-navy/75">Internships, events, and resources from the Girls Into VC community.</p>
          </div>
          <NewsletterForm id="resources-newsletter-email" className="w-full" />
        </div>
      </section>
    </div>
  );
}
