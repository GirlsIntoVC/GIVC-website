import type { Metadata } from "next";
import { TeamGrid } from "@/components/team/TeamGrid";

export const metadata: Metadata = {
  title: "Team | Girls Into VC",
  description: "Meet the team leading Girls Into VC across executive, programs, community, and content.",
};

export default function TeamPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
      <h1 className="ss-rise font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-navy sm:text-7xl">Our team</h1>
      <TeamGrid />
    </section>
  );
}
