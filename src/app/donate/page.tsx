import type { Metadata } from "next";
import { CalendarDays, GraduationCap, HandHeart, Heart, Megaphone, Sparkles, Users } from "lucide-react";
import { taxStatus } from "@/content/site";

export const metadata: Metadata = {
  title: "Donate | Girls Into VC",
  description: "Help build a global community of women redefining the future of venture capital.",
  openGraph: {
    title: "Donate | Girls Into VC",
    description: "Support fellowships, chapters, mentorship, and programming for the next generation of women in VC.",
  },
};

// TODO(nadia): the Lovable prototype never had a real donation link ("#TODO-donate-url").
// Set NEXT_PUBLIC_DONATE_URL (e.g. a Stripe Payment Link, Givebutter or Zeffy page).
const DONATE_URL = process.env.NEXT_PUBLIC_DONATE_URL || "mailto:team@girlsintovc.com?subject=Donation";

const whyNow = [
  { title: "The decisions are being made now", body: "Venture capital is shaping which companies and founders get funded, and women remain underrepresented in the rooms where those decisions are made." },
  { title: "Demand is growing", body: "Interest in our programs is growing, and more students want access to fellowships, chapters, and mentorship than we can currently support." },
  { title: "Build the foundation", body: "Early support right now helps us build the foundation (programs, chapters, community) that will reach many more women in the years ahead." },
];

const whyGive = [
  { icon: Users, title: "Empower Women", body: "Provide the tools, mentorship, and resources needed for women to thrive in VC." },
  { icon: Sparkles, title: "Champion Diversity", body: "Help close the gender gap and create a more inclusive venture capital ecosystem." },
  { icon: Megaphone, title: "Drive Opportunity", body: "Fund programs that open doors for young women worldwide to pursue their VC dreams." },
  { icon: Heart, title: "Inspire Change", body: "Help build a global community of women redefining the future of venture capital." },
];

const impact = [
  { icon: GraduationCap, title: "Fellowships", body: "Hands-on training that prepares young women to break into venture capital." },
  { icon: Users, title: "Chapters", body: "Campus communities where students learn, connect, and lead together." },
  { icon: HandHeart, title: "Mentorship", body: "Guidance from women already building careers in the industry." },
  { icon: CalendarDays, title: "Programming", body: "Events, panels, and resources that make venture capital accessible." },
];

const quotes = [
  { quote: "Girls into VC has exposed me to opportunities I didn't even knew existed.", name: "Sophie Alme", role: "Student at HULT International Business School" },
  { quote: "The community I've built here and skills I've learned are immeasurable. It is such a supportive and uplifting professional and personal family.", name: "Lilly Montelle", role: "Student at Barnard College" },
  { quote: "I'm constantly motivated by the girls I've met and feel so fortunate to be part of such an empowering network!", name: "Sydney Campell", role: "Student at LIM College" },
];

// GUESS: partnership options inferred from past events (summits, hackathons, panels). Edit to match real packages.
const partnerWays = [
  { title: "Event sponsorship", body: "Support our summits, hackathons, and chapter events, with brand presence in front of our community." },
  { title: "Speakers and office visits", body: "Bring your investors and operators to our panels, workshops, and campus chapters." },
  { title: "Program partnerships", body: "Back the fellowship, offer externships, or open recruiting pipelines for our members." },
];

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);

function DonateButton() {
  return (
    <a href={DONATE_URL} className="inline-block rounded-full bg-hot px-8 py-3 text-base font-semibold text-navy transition hover:bg-navy hover:text-white">
      Donate
    </a>
  );
}


export default function DonatePage() {
  return (
    <>
      <section className="bg-soft py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="ss-rise font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] text-navy sm:text-7xl">Support Girls Into VC</h1>
          <p className="mt-6 text-lg leading-relaxed text-navy/80">Your contribution supports fellowships, chapters, mentorship, and programming for the next generation of women in VC.</p>
          <div className="mt-10"><DonateButton /></div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">Opening the doors to venture capital</h2>
        <p className="mt-6 text-lg leading-relaxed text-navy/80">
          Girls Into VC gives young women the tools, mentorship, and network to enter and thrive in venture capital. Through our programs and community, we work to close the gender gap in the industry and make sure the next generation of investors reflects the world they invest in.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="text-center">
          <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">Support is especially timely</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {whyNow.map((w) => (
            <div key={w.title} className="rounded-lg border border-hot/20 bg-white p-6">
              <h3 className="font-display text-xl text-navy">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-navy/80">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">Why your donation matters</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyGive.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-lg bg-soft p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-hot text-white"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-4 font-display text-xl text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/80">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="ss-rise font-display font-medium text-3xl text-navy sm:text-4xl">What your support makes possible</h2>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map(({ icon: Icon, title, body }) => (
            <div key={title} className="text-center">
              <Icon className="mx-auto h-7 w-7 text-berry" />
              <h3 className="mt-3 font-display text-xl text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/80">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-hot py-20 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="ss-rise text-center font-display font-medium text-3xl sm:text-4xl">In our members&apos; words</h2>
          <div className="mt-12 space-y-12">
            {quotes.map((q, i) => (
              <figure key={q.name} className={`flex flex-col items-center gap-6 text-center md:gap-10 md:text-left ${i % 2 ? "md:flex-row-reverse md:text-right" : "md:flex-row"}`}>
                <div className="grid h-32 w-32 shrink-0 place-items-center rounded-full border-4 border-white/70 bg-soft font-display text-3xl text-navy">{initials(q.name)}</div>
                <div>
                  <blockquote className="font-display text-xl leading-snug sm:text-2xl">&ldquo;{q.quote}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-sm text-white/90"><span className="font-semibold">{q.name}</span>, {q.role}</figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="ss-rise font-display font-medium text-4xl text-navy sm:text-5xl">Be part of what comes next.</h2>
        <p className="mt-5 text-lg leading-relaxed text-navy/80">Your support helps the next generation of women step confidently into venture capital.</p>
        <div className="mt-8"><DonateButton /></div>
      </section>

      <section id="partners" className="bg-navy py-20 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <h2 className="ss-rise font-display font-medium text-3xl sm:text-4xl">Become a community partner or sponsor</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Partner with Girls Into VC to reach ambitious students across our campus chapters. Sponsor a summit or hackathon, host a panel or office visit, or support our fellowship and mentorship programs.
            </p>
            <a href="mailto:team@girlsintovc.com?subject=Community%20partnership%20%2F%20sponsorship" className="mt-8 inline-block rounded-full bg-hot px-8 py-3 text-base font-semibold text-navy transition hover:bg-white hover:text-navy">
              Speak to our team
            </a>
          </div>
          <ul className="space-y-4 text-white/90">
            {partnerWays.map((w) => (
              <li key={w.title} className="border-l-2 border-hot pl-4">
                <div className="font-semibold">{w.title}</div>
                <div className="mt-1 text-sm text-white/70">{w.body}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-16">
        <aside aria-label="Tax status" className="rounded-lg border border-navy/20 bg-white p-6 text-sm leading-relaxed text-navy/80">
          <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-navy/60">Tax status</div>
          {taxStatus}
        </aside>
      </section>
    </>
  );
}
