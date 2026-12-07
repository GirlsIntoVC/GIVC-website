import Link from "next/link";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { Suspense } from "react";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { CountUp } from "@/components/home/CountUp";
import { LeaderCard } from "@/components/home/LeaderCard";
import { GapStats, MemberQuotes, RevealHero, StackedPrograms, WordByWordAbout } from "@/components/home/ScrollStory";
import { UpcomingEventsStrip, UpcomingEventsStripSkeleton } from "@/components/events/UpcomingEventsStrip";
import { heroSlides, homeLeaders, impactStats, leaders, partners, press } from "@/content/site";

// Home page in the "Scroll reveal" direction (A4 on the style canvas, picked Dec 2026).
export default function HomePage() {
  return (
    <>
      <RevealHero title="Redefining venture capital by empowering women globally" src={heroSlides[0].src} alt={heroSlides[0].alt} />
      <WordByWordAbout />
      <GapStats />
      <StackedPrograms />

      <section className="bg-soft px-6 py-28 sm:px-10">
        <h2 className="sr-only">Our impact</h2>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
          {impactStats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-5xl font-semibold leading-none text-navy sm:text-7xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-navy/80">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-24 max-w-6xl">
          <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">Partners</h2>
          <LogoMarquee items={partners} />
          <h2 className="ss-rise mt-12 font-display font-medium text-3xl text-navy sm:text-4xl">Featured in</h2>
          <LogoMarquee items={press} />
        </div>
      </section>

      {/* Live upcoming events from the Notion events database */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <h2 className="ss-rise font-display font-medium text-4xl text-navy sm:text-6xl">Upcoming events</h2>
        <Suspense fallback={<UpcomingEventsStripSkeleton />}>
          <UpcomingEventsStrip limit={3} />
        </Suspense>
        <p className="mt-10 text-sm">
          <Link href="/events" className="font-semibold text-berry underline-offset-4 hover:underline">
            See all events →
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <h2 className="ss-rise font-display font-medium text-4xl text-navy sm:text-6xl">Leadership</h2>
        <div className="mt-16 space-y-20">
          {leaders
            .filter((l) => homeLeaders.includes(l.name))
            .map((l, i) => (
              <LeaderCard key={l.name} leader={l} flip={i % 2 === 1} />
            ))}
        </div>
        <p className="mt-14 text-sm">
          <Link href="/team" className="font-semibold text-berry underline-offset-4 hover:underline">
            Meet the full team →
          </Link>
        </p>
      </section>

      <MemberQuotes />

      <section id="join" className="bg-soft px-6 py-36 text-center">
        <h2 className="ss-rise mx-auto max-w-4xl font-display text-5xl font-medium leading-[1.02] text-navy sm:text-7xl">Follow our journey.</h2>
        <p className="ss-rise mx-auto mt-6 max-w-xl text-navy/75">Weekly VC tips, opportunities, and resources in your inbox.</p>
        <div className="ss-rise mt-8 flex justify-center">
          <NewsletterForm className="w-full" />
        </div>
        <p className="mt-8">
          <Link href="/programs" className="font-semibold text-[#b0336a] underline-offset-4 hover:underline">
            Take the program quiz →
          </Link>
        </p>
      </section>
    </>
  );
}
