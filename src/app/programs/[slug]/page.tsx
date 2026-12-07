import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programs } from "@/content/site";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return { title: "Program not found | Girls Into VC", robots: { index: false } };
  return { title: `${program.name} | Girls Into VC`, description: program.desc };
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();
  const isFellowship = program.slug === "fellowship";
  const isChapters = program.slug === "chapters";

  return (
    <>
      <section className="bg-soft py-24">
        <div className="mx-auto max-w-4xl px-6">
          <Link href="/programs" className="text-sm font-semibold text-berry hover:underline">← All programs</Link>
          <h1 className="mt-6 ss-rise font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-navy sm:text-7xl">{program.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/80">{program.desc}</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="rounded-lg bg-white p-10 border border-navy/10">
          <h2 className="ss-rise font-display font-medium text-3xl text-navy">Get involved</h2>
          <p className="mt-4 text-navy/70">
            {isFellowship && (
              <>
                Fellows work through the Girls Into VC Guidebook alongside expert-led sessions and a capstone project.{" "}
                <Link href="/resources" className="font-semibold text-berry hover:underline">Read about the guidebook →</Link>
              </>
            )}
            {isChapters && (
              <>
                Chapters bring GIVC to your campus.{" "}
                <Link href="/campus-chapters" className="font-semibold text-berry hover:underline">Explore our chapters →</Link>
              </>
            )}
            {!isFellowship && !isChapters && (
              <>
                Reach out to <a href="mailto:team@girlsintovc.com" className="font-semibold text-berry hover:underline">team@girlsintovc.com</a> for application details.
              </>
            )}
          </p>
          {isChapters ? (
            <Link href="/programs#application-dates" className="mt-8 inline-block rounded-full bg-hot px-6 py-3 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">
              See when applications for chapter leads open!
            </Link>
          ) : (
            <a href="mailto:team@girlsintovc.com" className="mt-8 inline-block rounded-full bg-hot px-6 py-3 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">
              Apply
            </a>
          )}
        </div>
      </section>
    </>
  );
}
