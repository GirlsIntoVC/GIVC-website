import type { Metadata } from "next";
import { TeamGrid } from "@/components/team/TeamGrid";

export const metadata: Metadata = {
  title: "Team | Girls Into VC",
  description: "Meet the team leading Girls Into VC across executive, programs, community, and content.",
};

export default function TeamPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-hot">Team</p>
      <h1 className="mt-3 font-display text-5xl text-navy sm:text-6xl">The people behind GIVC</h1>
      <p className="mt-4 max-w-2xl text-navy/70">Meet the team leading Girls Into VC.</p>
      <TeamGrid />
    </section>
  );
}
