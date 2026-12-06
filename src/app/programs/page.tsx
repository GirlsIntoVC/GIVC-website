import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Compass, GraduationCap, HeartHandshake, Users } from "lucide-react";
import { programs } from "@/content/site";

export const metadata: Metadata = {
  title: "Programs | Girls Into VC",
  description: "Fellowship, Chapters, Externship, Scout Program, and Mentorship: structured paths into venture capital.",
};

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  fellowship: GraduationCap,
  chapters: Users,
  externship: Briefcase,
  mentorship: HeartHandshake,
  "scout-program": Compass,
};

export default function ProgramsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-hot">Programs</p>
      <h1 className="mt-3 font-display text-5xl text-navy sm:text-6xl">Five ways in.</h1>
      <p className="mt-4 max-w-2xl text-navy/70">Structured paths into venture capital, wherever you&apos;re starting from.</p>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {programs.map((p) => {
          const Icon = icons[p.slug];
          return (
            <Link
              key={p.slug}
              href={`/programs/${p.slug}`}
              className="group flex flex-col rounded-3xl bg-soft p-8 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-glow-lg"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-hot text-white shadow-glow">{Icon ? <Icon className="h-7 w-7" /> : null}</div>
              <h2 className="mt-6 font-display text-2xl text-navy">{p.name}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/80">{p.desc}</p>
              <span className="mt-6 text-sm font-semibold text-hot">Learn more →</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
