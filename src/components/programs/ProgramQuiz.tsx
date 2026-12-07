"use client";

import Link from "next/link";
import { useState } from "react";

// A personality-style quiz. Questions probe how someone thinks, learns, and spends time,
// not which program they already know they want. Each answer nudges one or more GIVC paths
// and carries a short "because" line used to explain the result.
// Facts in `paths` come from the GIVC org report (Canva, Dec 2026).
// GUESS: point weights are a first pass. Tune them as the team sees real results.

type Path = "fellowship" | "chapters" | "externship" | "venture-research" | "mentorship" | "community";
type Lean = "builder" | "investor";
type Option = { label: string; points: Partial<Record<Path, number>>; because: string; lean?: Lean };
type Question = { q: string; options: Option[] };

const questions: Question[] = [
  {
    q: "It's a free Saturday. Where are you most likely to be?",
    options: [
      { label: "Down a rabbit hole reading about a company or trend", points: { fellowship: 2, "venture-research": 2 }, because: "You go deep on things that catch your interest", lean: "investor" },
      { label: "At an event, meeting new people", points: { community: 3, chapters: 1 }, because: "You get energy from being around people" },
      { label: "Working on a side project", points: { externship: 3 }, because: "You'd rather build something than read about it", lean: "builder" },
      { label: "Planning something for my friends", points: { chapters: 3, community: 1 }, because: "You're the one who makes plans happen" },
    ],
  },
  {
    q: "A friend tells you they're starting a company. Your first question is...",
    options: [
      { label: "\"How big is the market, and who else is doing this?\"", points: { "venture-research": 3, externship: 1 }, because: "You size up an idea the way an investor would", lean: "investor" },
      { label: "\"What can I help with?\"", points: { externship: 3 }, because: "Your instinct is to roll up your sleeves", lean: "builder" },
      { label: "\"Who do you need to meet?\"", points: { community: 2, chapters: 2 }, because: "You think in terms of people and connections" },
      { label: "\"How did you know it was time to start?\"", points: { mentorship: 3, fellowship: 1 }, because: "You're curious about the path behind the decision" },
    ],
  },
  {
    q: "How do you learn something new best?",
    options: [
      { label: "A clear course with sessions and assignments", points: { fellowship: 3 }, because: "You like a structured way to learn" },
      { label: "Jumping into real work and figuring it out", points: { externship: 3 }, because: "You learn fastest on the job", lean: "builder" },
      { label: "Talking it through with someone who's done it", points: { mentorship: 3 }, because: "You learn best one-on-one" },
      { label: "Researching on my own until it clicks", points: { "venture-research": 3 }, because: "You're a self-directed researcher", lean: "investor" },
      { label: "Hearing other people's stories", points: { community: 3 }, because: "Stories from people in the field stick with you" },
    ],
  },
  {
    q: "In a group project, which role do you end up in?",
    options: [
      { label: "The organizer who keeps everyone on track", points: { chapters: 3 }, because: "People look to you to lead" },
      { label: "The one who finds the numbers and the evidence", points: { "venture-research": 2, fellowship: 1 }, because: "You back up opinions with data", lean: "investor" },
      { label: "The one who makes the actual thing", points: { externship: 3 }, because: "You're the one who ships", lean: "builder" },
      { label: "The one asking the questions nobody else asks", points: { mentorship: 2, fellowship: 1 }, because: "You aren't afraid to ask what you don't know" },
    ],
  },
  {
    q: "How much do you already know about venture capital?",
    options: [
      { label: "Not much yet. That's why I'm here.", points: { fellowship: 3, community: 1 }, because: "You're starting fresh, which is the best time to learn the foundations" },
      { label: "The basics: what a VC does, how funding rounds work", points: { externship: 2, mentorship: 1, fellowship: 1 }, because: "You have the basics and are ready to use them" },
      { label: "A lot. I've interned, invested, or founded something.", points: { "venture-research": 3, mentorship: 1 }, because: "You already have experience to build on", lean: "investor" },
    ],
  },
  {
    q: "How much time can you realistically give this semester?",
    options: [
      { label: "A few hours a month", points: { community: 3, mentorship: 1 }, because: "You want something that fits around a busy schedule" },
      { label: "A few hours a week, for a set number of weeks", points: { fellowship: 2, mentorship: 2, "venture-research": 1 }, because: "You can commit to a set number of weeks" },
      { label: "A real commitment, like a part-time role", points: { externship: 2, chapters: 2, "venture-research": 1 }, because: "You're ready for a real commitment" },
    ],
  },
  {
    q: "A year from now, which would you be proudest of?",
    options: [
      { label: "I can explain how an investor decides to say yes", points: { fellowship: 3 }, because: "You want to understand how venture works from the inside" },
      { label: "I found a startup an investor took a meeting with", points: { "venture-research": 3 }, because: "You want to spot great companies early", lean: "investor" },
      { label: "I have real startup or VC work on my resume", points: { externship: 3 }, because: "You want experience you can point to" },
      { label: "I started something at my school that will outlast me", points: { chapters: 3 }, because: "You want to leave something behind" },
      { label: "I have someone in the industry in my corner", points: { mentorship: 3 }, because: "You want a guide, not just a guidebook" },
      { label: "I know dozens of women in venture", points: { community: 3 }, because: "You want a network you can call on" },
    ],
  },
];

type PathInfo = { persona: string; name: string; pitch: string; facts: string[]; href: string; cta: string };

const paths: Record<Path, PathInfo> = {
  fellowship: {
    persona: "The Curious Learner",
    name: "Fellowship",
    pitch: "A 10-week program that takes you from zero to fluent in venture, built for young women.",
    facts: ["Guest speakers and a 150-page guidebook", "An investment simulation and a final project", "140+ alumni from 50+ schools"],
    href: "/programs/fellowship",
    cta: "See the Fellowship",
  },
  chapters: {
    persona: "The Community Builder",
    name: "Chapters",
    pitch: "Bring Girls Into VC to your campus: events, speakers, and a community you help shape.",
    facts: ["700+ chapter alumni", "High School Chapters in 14 high schools", "Columbia's chapter drew 116 applications"],
    href: "/campus-chapters",
    cta: "Find your chapter",
  },
  externship: {
    persona: "The Hands-On Builder",
    name: "Externships",
    pitch: "A short, intensive placement doing real work at a startup or a venture firm.",
    facts: ["Startup track: research, marketing, customer discovery", "VC track: diligence, sourcing reports, investment briefs", "51 externs across 27 startups and firms"],
    href: "/programs/externship",
    cta: "See Externships",
  },
  "venture-research": {
    persona: "The Scout",
    name: "Venture Research Program",
    pitch: "Learn to think like an early-stage investor: diligence, memos, sourcing, and your own thesis.",
    facts: ["Write investment memos", "Source startups in a sector and refer them to investors", "First cohort started Spring 2026"],
    href: "/programs/venture-research",
    cta: "See Venture Research",
  },
  mentorship: {
    persona: "The Question Asker",
    name: "Mentorship",
    pitch: "A 12-week cohort that pairs you with someone in venture who has walked the path.",
    facts: ["130 mentors so far", "230+ mentees from 80+ schools", "Structured 12-week cohort"],
    href: "/programs/mentorship",
    cta: "See Mentorship",
  },
  community: {
    persona: "The Connector",
    name: "Events and community",
    pitch: "Start with our summits, regional events, newsletter, and podcast, then go deeper when you're ready.",
    facts: ["Summits with 400+ attendees", "Regional events in Boston, New York, DC, Toronto, and Cape Town", "A weekly newsletter to 10k subscribers"],
    href: "/events",
    cta: "See upcoming events",
  },
};

const order = Object.keys(paths) as Path[];

function score(answers: number[]) {
  const totals = Object.fromEntries(order.map((p) => [p, 0])) as Record<Path, number>;
  const leans = { builder: 0, investor: 0 };
  answers.forEach((a, i) => {
    const o = questions[i].options[a];
    for (const [p, pts] of Object.entries(o.points)) totals[p as Path] += pts ?? 0;
    if (o.lean) leans[o.lean]++;
  });
  const ranked = [...order].sort((x, y) => totals[y] - totals[x]);
  const top = ranked[0];
  // The answers that pushed hardest toward the winning path become the "why".
  const reasons = answers
    .map((a, i) => questions[i].options[a])
    .filter((o) => (o.points[top] ?? 0) > 0)
    .sort((x, y) => (y.points[top] ?? 0) - (x.points[top] ?? 0))
    .slice(0, 3)
    .map((o) => o.because);
  const max = totals[top] || 1;
  const bars = ranked.slice(0, 3).map((p) => ({ path: p, pct: Math.round((totals[p] / max) * 100) }));
  const track = leans.investor > leans.builder ? "VC Externship" : "Startup Externship";
  return { top, second: ranked[1], reasons, bars, track };
}

export function ProgramQuiz({ large = false }: { large?: boolean }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const progress = Math.round((step / questions.length) * 100);

  const result = done ? score(answers) : null;
  const info = result ? paths[result.top] : null;

  return (
    <div className={large ? "" : "rounded-xl border border-navy/10 bg-white p-6 sm:p-8"}>
      <div className="flex items-center justify-between gap-4 pr-10">
        <h2 className={`font-display text-navy ${large ? "text-2xl sm:text-3xl" : "text-2xl"}`}>
          {done ? "Your GIVC path" : "Find your way into GIVC"}
        </h2>
        <span className="shrink-0 text-sm text-navy/50">{done ? "Done" : `${step + 1} of ${questions.length}`}</span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-navy/10" aria-hidden>
        <div className="h-full rounded-full bg-hot transition-[width] duration-500 ease-out" style={{ width: `${done ? 100 : progress}%` }} />
      </div>

      {!done ? (
        <fieldset key={step} className="quiz-step mt-10">
          <legend className={`font-display text-navy ${large ? "text-3xl leading-tight sm:text-4xl" : "text-xl"}`}>{questions[step].q}</legend>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {questions[step].options.map((o, i) => (
              <button
                key={o.label}
                type="button"
                onClick={() => setAnswers([...answers, i])}
                style={{ animationDelay: `${80 + i * 60}ms` }}
                className={`quiz-option rounded-lg border border-navy/15 bg-white text-left text-navy transition-colors hover:border-hot hover:bg-soft/40 focus-visible:border-hot ${large ? "px-5 py-5 text-lg" : "px-4 py-3"}`}
              >
                {o.label}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="mt-6 text-sm text-navy/60 hover:text-navy">
              ← Back
            </button>
          )}
        </fieldset>
      ) : (
        result &&
        info && (
          <div className="quiz-step mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]" aria-live="polite">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-berry">{info.persona}</p>
              <p className={`mt-2 font-display text-navy ${large ? "text-4xl sm:text-5xl" : "text-3xl"}`}>
                {info.name}
                {result.top === "externship" && <span className="block text-2xl text-navy/70 sm:text-3xl">{result.track} track</span>}
              </p>
              <p className="mt-4 max-w-xl text-lg text-navy/80">{info.pitch}</p>

              <h3 className="mt-8 font-semibold text-navy">Why it fits you</h3>
              <ul className="mt-3 space-y-2">
                {result.reasons.map((r, i) => (
                  <li key={r} className="quiz-option flex gap-3 text-navy/80" style={{ animationDelay: `${200 + i * 120}ms` }}>
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-hot" aria-hidden />
                    {r}.
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href={info.href} className="rounded-full bg-hot px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy">
                  {info.cta}
                </Link>
                {result.top !== "community" && (
                  <Link href="/programs#application-dates" className="text-sm font-semibold text-navy hover:text-berry">
                    Application dates →
                  </Link>
                )}
                <button type="button" onClick={() => setAnswers([])} className="text-sm text-navy/60 hover:text-navy">
                  Retake
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white p-6">
              <h3 className="font-semibold text-navy">What it looks like</h3>
              <ul className="mt-3 space-y-2 text-sm text-navy/80">
                {info.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <h3 className="mt-8 font-semibold text-navy">Your match</h3>
              <div className="mt-3 space-y-3">
                {result.bars.map((b, i) => (
                  <div key={b.path}>
                    <div className="flex justify-between text-sm text-navy">
                      <span>{paths[b.path].name}</span>
                      <span className="text-navy/50">{b.pct}%</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-navy/10">
                      <div className="quiz-bar h-full rounded-full bg-hot" style={{ width: `${b.pct}%`, animationDelay: `${300 + i * 150}ms`, opacity: i === 0 ? 1 : 0.5 }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-navy/70">
                Also worth a look:{" "}
                <Link href={paths[result.second].href} className="font-semibold text-berry hover:underline">
                  {paths[result.second].name}
                </Link>
              </p>
            </div>
          </div>
        )
      )}
    </div>
  );
}
