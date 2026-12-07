import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Compass, GraduationCap, HeartHandshake, Users } from "lucide-react";
import { programs } from "@/content/site";
import { applicationTimeline } from "@/content/application-timeline";
import { QuizLauncher } from "@/components/programs/QuizLauncher";

export const metadata: Metadata = {
  title: "Programs | Girls Into VC",
  description: "Fellowship, Chapters, Externships, Venture Research Program, and Mentorship: structured paths into venture capital.",
};

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  fellowship: GraduationCap,
  chapters: Users,
  externship: Briefcase,
  mentorship: HeartHandshake,
  "venture-research": Compass,
};

export default function ProgramsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
      <h1 className="ss-rise font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-navy sm:text-7xl">Programs</h1>
      <div className="mt-8">
        <QuizLauncher />
      </div>

      <div className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
        {programs.map((p) => {
          const Icon = icons[p.slug];
          return (
            <Link key={p.slug} href={`/programs/${p.slug}`} className="group grid gap-3 py-6 md:grid-cols-[280px_1fr_1fr_auto] md:items-center md:gap-8">
              <div className="flex items-center gap-3">
                {Icon ? <Icon className="h-6 w-6 shrink-0 text-berry" /> : null}
                <h2 className="ss-rise font-display font-medium text-2xl text-navy group-hover:text-berry">{p.name}</h2>
              </div>
              <p className="text-navy/80"><span className="block text-xs font-semibold uppercase tracking-widest text-navy/50">Best for</span>{p.bestFor}</p>
              <p className="text-navy/80"><span className="block text-xs font-semibold uppercase tracking-widest text-navy/50">What you do</span>{p.youDo}</p>
              <span className="text-sm font-semibold text-berry">Details →</span>
            </Link>
          );
        })}
      </div>


      {applicationTimeline.length > 0 && (
        <section id="application-dates" className="mt-16 scroll-mt-24" aria-labelledby="timeline-heading">
          <h2 id="timeline-heading" className="ss-rise font-display font-medium text-3xl text-navy">Application dates</h2>
          {applicationTimeline.some((w) => w.placeholder) && (
            <p role="note" className="mt-4 rounded-md border-2 border-dashed border-[#d97706] bg-[#fef3c7] px-4 py-3 text-sm font-semibold text-[#78350f]">
              PLACEHOLDER: application dates still needed. Confirm them before launch.
            </p>
          )}
          <ol className="mt-10 grid gap-8 border-l-2 border-hot/40 pl-8 md:grid-cols-5 md:gap-6 md:border-l-0 md:border-t-2 md:pl-0">
            {applicationTimeline.map((w) => (
              <li key={w.program} className="relative md:pt-8">
                <span aria-hidden className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-hot bg-cream md:-top-[9px] md:left-0" />
                <div className="font-display text-xl text-navy">{w.program}</div>
                <div className={`mt-1 text-sm ${w.placeholder ? "font-semibold text-[#b45309]" : "text-navy/70"}`}>
                  {w.placeholder ? "Dates TBD" : `${w.opens} – ${w.closes}`}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </section>
  );
}
