import type { Metadata } from "next";
import Link from "next/link";
import { AccordionItem } from "@/components/Accordion";
import { ChapterDirectory } from "@/components/chapters/ChapterDirectory";
import { Highlights } from "@/components/chapters/Highlights";
import { chapterFaq, chapters } from "@/content/chapters";

export const metadata: Metadata = {
  title: "Campus Chapters | Girls Into VC",
  description: "Girls Into VC chapters on campuses from UCLA to Princeton. Find your school's chapter.",
};

export default function CampusChaptersPage() {
  const active = chapters.filter((c) => c.status === "active").length;
  const launching = chapters.length - active;
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16">
        <h1 className="ss-rise font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-navy sm:text-7xl">Campus chapters</h1>
        <p className="mt-4 max-w-2xl text-navy/70">
          {active} active chapters, with {launching} more launching in fall 2026. Find your school below.
        </p>
      </section>

      <ChapterDirectory />

      <section id="faq" className="mx-auto max-w-4xl px-6 pt-20">
        <h2 className="ss-rise font-display font-medium text-4xl text-navy">Chapter FAQ</h2>
        <div className="mt-8">
          {chapterFaq.map((group) => (
            <div key={group.category} className="mb-8">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-berry">{group.category}</h3>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <AccordionItem key={item.q} className="overflow-hidden rounded-lg bg-white px-6 border border-navy/10" summary={<span className="font-display text-lg text-navy">{item.q}</span>}>
                    <p className="text-navy/80">{item.a}</p>
                  </AccordionItem>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-12">
        <h2 className="ss-rise font-display font-medium text-4xl text-navy">Chapter Highlights</h2>
        <p className="mt-2 text-navy/70">A look at what our chapters have built.</p>
        <Highlights />
        <p className="mt-8 text-center text-navy/70">Across chapters, members have gained internships, co ops, and stronger access to venture capital careers.</p>
      </section>

      <section className="mx-auto max-w-4xl px-6 pt-20">
        <div className="rounded-lg bg-hot px-8 py-14 text-center text-white">
          <h2 className="ss-rise font-display font-medium text-4xl">Don&apos;t see your school?</h2>
          <p className="mt-3 text-lg opacity-90">Bring Girls Into VC to your campus.</p>
          {/* Chapter-lead applications are not rolling, so point to the application dates instead of a form. */}
          <Link href="/programs#application-dates" className="mt-8 inline-block rounded-full bg-cream px-8 py-3.5 font-semibold text-navy border border-navy/10 transition-transform">
            See when applications for chapter leads open!
          </Link>
        </div>
      </section>
    </>
  );
}
