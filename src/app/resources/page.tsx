import type { Metadata } from "next";
import { BookOpen, ChartLine, DoorOpen, Headphones, Mail, Network, Play } from "lucide-react";
import { guidebookTerms, podcastBlurb } from "@/content/site";

export const metadata: Metadata = {
  title: "Resources | Girls Into VC",
  description: "The ABCs of Venture Capital guidebook, podcast, and newsletter from Girls Into VC.",
};

const inside = [
  { icon: BookOpen, title: "Comprehensive Overview", desc: "An easy-to-understand breakdown of what venture capital is and how it works." },
  { icon: Network, title: "Understanding the Ecosystem", desc: "Insights into the key players, major hubs, and operational dynamics of VC firms." },
  { icon: ChartLine, title: "Investment Process", desc: "A step-by-step guide to sourcing, evaluating, and managing investments, including pitch decks, term negotiation, and portfolio management." },
  { icon: DoorOpen, title: "Breaking Into VC", desc: "Practical advice on positioning yourself, understanding what firms are looking for, and navigating applications and interviews." },
];

const latestEpisode = {
  title: "S3E4: Building a VC Firm, Finding a Business Partner, and Being Truly Contrarian in Venture, with Vanessa Larco",
  date: "November 9, 2026",
  url: "https://podcasters.spotify.com/pod/show/isabella3915/episodes/S3E4-Building-a-VC-Firm--Finding-a-Business-Partner--and-Being-Truly-Contrarian-in-Venture--with-Vanessa-Larco-e3s3u9l",
  artwork: "https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/48/69/89/48698936-daa5-287e-8f2c-f7a4f93bda81/mza_3792749090521342405.jpg/600x600bb.jpg",
};

export default function ResourcesPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 pt-16">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-hot">Resources</p>
      <h1 className="mt-3 font-display text-5xl text-navy sm:text-6xl">The ABCs of Venture Capital</h1>
      <p className="mt-4 max-w-2xl text-navy/70">Our 150-page guide simplifies venture capital and gives you actionable steps to start your journey.</p>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col rounded-3xl bg-soft p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hot">The Girls Into VC Guidebook</p>
          <h2 className="mt-3 font-display text-2xl text-navy sm:text-3xl">Demystifying venture capital, for anyone with the curiosity to enter it.</h2>
          <p className="mt-4 text-sm leading-relaxed text-navy/80">
            Venture capital drives innovation and economic growth, but accessible resources for understanding the field are scarce. <em>The ABCs of Venture Capital</em>, the Girls Into VC guidebook, demystifies the field in an easy-to-digest format. It covers industry fundamentals, investment strategies, and the broader impact of VC. It includes reflection prompts and a final project used in the Girls Into VC Fellowship to help fellows break into venture capital.
          </p>
          <h3 className="mt-8 font-display text-lg text-navy">What&apos;s inside</h3>
          <ul className="mt-3 space-y-3">
            {inside.map((i) => (
              <li key={i.title} className="flex items-start gap-3 rounded-2xl bg-white p-4">
                <i.icon className="mt-0.5 h-5 w-5 shrink-0 text-hot" />
                <div>
                  <div className="text-sm font-semibold text-navy">{i.title}</div>
                  <div className="mt-1 text-xs text-navy/70">{i.desc}</div>
                </div>
              </li>
            ))}
          </ul>
          <a href="mailto:team@girlsintovc.com?subject=Guidebook%20request" className="mt-8 inline-block self-start rounded-full bg-hot px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-glow-lg">
            Request the guidebook
          </a>
          <aside aria-label="Guidebook usage terms" className="mt-8 rounded-2xl border border-navy/20 bg-white/70 p-5 text-xs leading-relaxed text-navy/80">
            <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-navy/60">Usage terms</div>
            {guidebookTerms}
          </aside>
        </div>

        <div className="flex flex-col rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-lg">
          <Headphones className="h-9 w-9 text-hot" />
          <h2 className="mt-6 font-display text-2xl text-navy">Podcast</h2>
          <p className="mt-3 text-sm leading-relaxed text-navy/70">{podcastBlurb}</p>
          <a href={latestEpisode.url} target="_blank" rel="noreferrer" className="group mt-6 flex items-start gap-4 rounded-2xl bg-soft p-4 transition hover:shadow-glow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={latestEpisode.artwork} alt="Girls Into VC Podcast cover art" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-hot">Latest episode · {latestEpisode.date}</div>
              <div className="mt-1 text-sm font-semibold leading-snug text-navy group-hover:underline">{latestEpisode.title}</div>
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-hot">
                <Play className="h-3 w-3" /> Listen now
              </div>
            </div>
          </a>
          <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
            <a href="https://podcasts.apple.com/podcast/id1676192516" target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center rounded-full border border-hot/40 px-5 py-2.5 text-sm font-semibold text-hot transition hover:bg-soft">
              Listen on Apple
            </a>
            <a href="https://open.spotify.com/show/11qwyNr02er9kvlaYc95LD" target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center rounded-full border border-hot/40 px-5 py-2.5 text-sm font-semibold text-hot transition hover:bg-soft">
              Listen on Spotify
            </a>
          </div>
        </div>

        <div className="flex flex-col rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-lg">
          <Mail className="h-9 w-9 text-hot" />
          <h2 className="mt-6 font-display text-2xl text-navy">Newsletter</h2>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/70">Weekly VC tips, opportunities, and resources delivered straight to your inbox.</p>
          <a href="https://girlsintovc.beehiiv.com" target="_blank" rel="noreferrer" className="mt-6 text-sm font-semibold text-hot">Subscribe on Beehiiv →</a>
        </div>
      </div>
    </section>
  );
}
