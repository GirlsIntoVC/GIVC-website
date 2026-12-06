import type { Metadata } from "next";
import { AccordionItem } from "@/components/Accordion";
import { ChapterDirectory } from "@/components/chapters/ChapterDirectory";
import { Highlights } from "@/components/chapters/Highlights";
import { chapterFaq, chapters } from "@/content/chapters";

export const metadata: Metadata = {
  title: "Campus Chapters | Girls Into VC",
  description: "Girls Into VC chapters on 33 campuses, from UCLA to Princeton. Find your school's chapter or start one.",
};

export default function CampusChaptersPage() {
  const active = chapters.filter((c) => c.status === "active").length;
  const launching = chapters.length - active;
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-hot">Campus Chapters</p>
        <h1 className="mt-3 font-display text-5xl text-navy sm:text-6xl">Where we&apos;re growing.</h1>
        <p className="mt-4 max-w-3xl text-navy/70">
          Our chapters bring Girls Into VC&apos;s mission directly to {chapters.length} campuses, creating local communities of aspiring investors and founders. From UCLA on the West Coast to Princeton on the East Coast, chapters host events, share resources, and build networks that extend the reach of Girls Into VC nationwide.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-2xl">
          {([[chapters.length, "Chapters"], [active, "Active"], [launching, "Launching Fall 2026"]] as const).map(([n, label]) => (
            <div key={label} className="rounded-2xl bg-soft p-4 text-center">
              <div className="font-display text-3xl text-navy sm:text-4xl">{n}</div>
              <div className="mt-1 text-xs font-medium text-navy/80 sm:text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <ChapterDirectory />

      <section id="faq" className="mx-auto max-w-4xl px-6 pt-20">
        <h2 className="font-display text-4xl text-navy">Chapter FAQ</h2>
        <div className="mt-8">
          {chapterFaq.map((group) => (
            <div key={group.category} className="mb-8">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-hot">{group.category}</h3>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <AccordionItem key={item.q} className="overflow-hidden rounded-2xl bg-white px-6 shadow-sm" summary={<span className="font-display text-lg text-navy">{item.q}</span>}>
                    <p className="text-navy/80">{item.a}</p>
                  </AccordionItem>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-12">
        <h2 className="font-display text-4xl text-navy">Chapter Highlights</h2>
        <p className="mt-2 text-navy/70">A look at what our chapters have built.</p>
        <Highlights />
        <p className="mt-8 text-center text-navy/70">Across chapters, members have gained internships, co ops, and stronger access to venture capital careers.</p>
      </section>

      <section className="mx-auto max-w-4xl px-6 pt-20">
        <div className="rounded-3xl bg-hot px-8 py-14 text-center text-white">
          <h2 className="font-display text-4xl">Don&apos;t see your school?</h2>
          <p className="mt-3 text-lg opacity-90">Bring Girls Into VC to your campus.</p>
          {/* TODO: prototype links to "#"; point this at the chapter-lead application form */}
          <a href="mailto:team@girlsintovc.com?subject=Start%20a%20chapter" className="mt-8 inline-block rounded-full bg-cream px-8 py-3.5 font-semibold text-navy shadow-sm transition-transform hover:-translate-y-0.5">
            Start a Chapter
          </a>
        </div>
      </section>
    </>
  );
}
