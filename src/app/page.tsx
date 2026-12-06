import Link from "next/link";
import { Suspense } from "react";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { CountUp } from "@/components/home/CountUp";
import { RevealText } from "@/components/home/RevealText";
import { LeaderCard } from "@/components/home/LeaderCard";
import { UpcomingEventsStrip, UpcomingEventsStripSkeleton } from "@/components/events/UpcomingEventsStrip";
import {
  aboutParagraphs,
  gapStats,
  heroSlides,
  homeLeaders,
  impactStats,
  leaders,
  partners,
  press,
  testimonials,
} from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="relative h-[85dvh] min-h-[560px] w-full overflow-hidden">
        <HeroCarousel slides={heroSlides} />
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="font-display text-4xl leading-tight sm:text-6xl md:text-7xl">
            Redefining venture capital
            <br />
            <em className="font-normal italic">by empowering women globally</em>
          </h1>
          <a
            href="#join"
            className="mt-12 inline-block rounded-full bg-hot px-14 py-5 text-lg font-bold uppercase tracking-wide text-white shadow-glow-lg ring-4 ring-white/70 transition hover:-translate-y-1 hover:bg-white hover:text-hot sm:text-xl"
          >
            Join us!
          </a>
        </div>
      </section>

      <section className="bg-soft py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-lg font-semibold uppercase tracking-[0.25em] text-hot sm:text-2xl">The gap we&apos;re closing</p>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            {gapStats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-5xl font-bold text-navy sm:text-6xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm text-navy/80">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-14">
        <p className="text-center text-lg font-semibold uppercase tracking-[0.25em] text-hot sm:text-2xl">We partner with</p>
        <div className="mt-6">
          <LogoMarquee items={partners} />
        </div>
      </section>

      <section className="bg-soft py-14">
        <p className="text-center text-lg font-semibold uppercase tracking-[0.25em] text-hot sm:text-2xl">Featured in</p>
        <div className="mt-6">
          <LogoMarquee items={press} />
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-center font-display text-3xl text-hot sm:text-5xl">About us</p>
          {aboutParagraphs.map((p, i) => (
            <RevealText key={i} text={p} className="mt-8 text-center font-display text-2xl leading-[1.35] text-navy sm:text-3xl md:text-4xl" />
          ))}
        </div>
      </section>

      <section className="bg-soft py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-hot">Our impact</p>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            {impactStats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-5xl font-bold text-navy sm:text-6xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm uppercase tracking-widest text-navy/80">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW (not in the Lovable prototype): live upcoming events from the Notion events database */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-hot">Happening soon</p>
          <h2 className="mt-3 text-center font-display text-4xl text-navy sm:text-5xl">Upcoming events</h2>
          <Suspense fallback={<UpcomingEventsStripSkeleton />}>
            <UpcomingEventsStrip limit={3} />
          </Suspense>
          <p className="mt-10 text-center text-sm">
            <Link href="/events" className="font-semibold text-hot underline-offset-4 hover:underline">
              See all events and chapter updates →
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-hot">Leadership</p>
          <h2 className="mt-3 text-center font-display text-4xl text-navy sm:text-5xl">Meet the team leading GIVC</h2>
          <div className="mt-16 space-y-20">
            {leaders
              .filter((l) => homeLeaders.includes(l.name))
              .map((l, i) => (
                <LeaderCard key={l.name} leader={l} flip={i % 2 === 1} />
              ))}
          </div>
          <p className="mt-14 text-center text-sm">
            <Link href="/team" className="font-semibold text-hot underline-offset-4 hover:underline">
              Meet the full team →
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-soft py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-display text-4xl text-navy">From our members</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                <blockquote className="font-display text-lg italic text-navy">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 text-sm">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-soft font-display text-base text-navy">{t.initials}</span>
                  <span>
                    <span className="block font-semibold text-navy">{t.name}</span>
                    <span className="block text-navy/60">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="join" className="bg-cream py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-display text-4xl text-navy">Follow our journey!</h2>
          <p className="mt-3 text-navy/70">Stay in the loop with weekly VC tips, opportunities, and resources delivered straight to your inbox!</p>
          <form action="https://girlsintovc.beehiiv.com/subscribe" method="get" target="_blank" className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-full border border-hot/30 bg-white px-5 py-3 text-sm text-navy outline-none placeholder:text-navy/40 focus:border-hot"
            />
            <button type="submit" className="rounded-full bg-hot px-8 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-glow-lg">
              Subscribe
            </button>
          </form>
          <div className="mt-10">
            <Link href="/programs" className="text-sm font-semibold text-hot underline-offset-4 hover:underline">
              Explore our programs →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
