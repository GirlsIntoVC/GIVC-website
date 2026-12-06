// Campus chapter directory, migrated from the Lovable prototype.
//
// `instagram` is the chapter's Instagram handle (no @). It powers the social
// section on /events. They are empty in the prototype: fill them in (or move
// this list into the Notion "Chapters" database and read it from there).
export type ChapterStatus = "active" | "fall2026";
export type Chapter = {
  name: string;
  searchAliases: string[];
  status: ChapterStatus;
  logoUrl: string;
  linkedinUrl: string;
  instagram: string;
};

const c = (name: string, status: ChapterStatus, searchAliases: string[] = [], instagram = ""): Chapter => ({
  name,
  searchAliases,
  status,
  logoUrl: "",
  linkedinUrl: "",
  instagram,
});

export const chapters: Chapter[] = [
  c("Babson College", "active", ["Babson"]),
  c("Claremont McKenna College", "active", ["CMC", "Claremont"]),
  c("Columbia University", "active", ["Columbia", "CU"]),
  c("Duke University", "active", ["Duke"]),
  c("Emory University", "active", ["Emory"]),
  c("Georgia Institute of Technology", "active", ["Georgia Tech", "GT", "GA Tech"]),
  c("Miami Dade College", "active", ["MDC", "Miami Dade"]),
  c("New York University", "active", ["NYU"]),
  c("Northeastern University", "active", ["NEU", "Northeastern"]),
  c("Princeton University", "active", ["Princeton"]),
  c("Rice University", "active", ["Rice"]),
  c("Swarthmore College", "active", ["Swarthmore", "Swat"]),
  c("University of Arizona", "active", ["UArizona", "UA", "Arizona"]),
  c("University of California, Berkeley", "active", ["UC Berkeley", "Berkeley", "Cal", "UCB"]),
  c("University of California, Los Angeles", "active", ["UCLA"]),
  c("University of California, Santa Barbara", "active", ["UCSB", "UC Santa Barbara"]),
  c("University of Colorado Boulder", "active", ["CU Boulder", "Colorado"]),
  c("University of Michigan", "active", ["UMich", "Michigan"]),
  c("University of Pennsylvania", "active", ["UPenn", "Penn", "Wharton"]),
  c("University of Southern California", "active", ["USC"]),
  c("University of Texas at Austin", "active", ["UT Austin", "UT", "Texas"]),
  c("University of Toronto", "active", ["UofT", "U of T", "Toronto"]),
  c("Yale University", "active", ["Yale"]),
  c("American University", "fall2026", ["AU", "American"]),
  c("Brown University", "fall2026", ["Brown"]),
  c("Colgate University", "fall2026", ["Colgate"]),
  c("Cornell Tech", "fall2026", ["Cornell"]),
  c("London School of Economics", "fall2026", ["LSE"]),
  c("Stanford University", "fall2026", ["Stanford"]),
  c("University of Connecticut", "fall2026", ["UConn"]),
  c("University of North Dakota", "fall2026", ["UND", "North Dakota"]),
  c("University of South Florida", "fall2026", ["USF"]),
  c("Wellesley College", "fall2026", ["Wellesley"]),
];

export const chapterFaq = [
  {
    category: "About chapters",
    items: [
      { q: "What is a Girls Into VC chapter?", a: "A student led community on a college campus that brings Girls Into VC's mission to life through education, recruiting, and programming. Chapters create a long term campus ecosystem around venture capital and entrepreneurship." },
      { q: "What do chapters do?", a: "Chapters recruit and onboard members, run the 10 week Girls Into VC Venture Capital Fellowship on campus with support from HQ, and host 2 to 3 larger events each semester. Events may include educational sessions, speaker events, skills workshops, or community events." },
      { q: "What does a successful chapter look like?", a: "Strong chapters build real momentum on campus. Columbia launched with 116 applications and 44 members in its first semester. Duke achieved a 99% fellowship completion rate and secured VC externship partnerships. Babson helped 4 members secure VC internships. See Chapter Highlights below for more." },
      { q: "My school already has a chapter. How can I get involved?", a: "Search the directory above and follow your chapter's LinkedIn or Instagram for recruiting announcements. You can also email team@girlsintovc.com." },
      { q: "Are there high school chapters?", a: "Yes. Our High School Chapter initiative brings venture capital and entrepreneurship education to 14 high schools across the country. Selected student leaders complete a five week fellowship in venture capital fundamentals, startup innovation, and chapter leadership before launching chapters at their schools." },
    ],
  },
  {
    category: "Applying to lead a chapter",
    items: [
      { q: "Who is eligible to apply?", a: "Undergraduate students at an accredited college or university. You must be enrolled at the university where the chapter will operate." },
      { q: "What are you looking for in a Chapter Lead?", a: "Proven leaders who take ownership, execute independently, and follow through on commitments. A strong understanding of VC and startups, ideally through internships, investing, founder experience, or related work. Campus builders who understand their university and can spot opportunities to grow a sustainable community. Collaborative, approachable people who are passionate about expanding access to venture capital." },
      { q: "What is the application timeline?", a: "The most recent cycle closed August 20 at 11:59 PM ET. Dates for the next application cycle will be announced soon. Questions? Email team@girlsintovc.com." },
      { q: "What's the difference between a Chapter Lead and a Regional Lead?", a: "Chapter Leads are current college students who build Girls Into VC on their campus through education, recruiting, and student programming. Regional Leads are primarily graduate students and working professionals who build a local professional community in a city through events and partnerships." },
      { q: "How much time does it take?", a: "About 6 to 8 hours per week during active programming and 4 to 5 hours per week during lighter periods. Chapter Leads commit to one full academic year." },
    ],
  },
  {
    category: "Leading a chapter",
    items: [
      { q: "What are a Chapter Lead's responsibilities?", a: "Build and manage a sustainable chapter at your university. Recruit and onboard members using Girls Into VC's standardized materials. Run the 10 week fellowship with HQ. Deliver 2 to 3 larger events per semester. Foster an inclusive, collaborative chapter culture." },
      { q: "Do I need a leadership team?", a: "Yes. Each chapter maintains an executive team with, at minimum: a President (chapter lead and main contact with HQ), a Vice President (operations, logistics, programming, and meetings), and a Recruitment & External Lead (outreach, applications, interviews, and onboarding). An Education & Community Lead (fellowship, member engagement, social events) is optional but encouraged." },
      { q: "How do chapters stay connected with HQ?", a: "Chapter Leads attend three check in calls each semester (onboarding, mid semester, and end of semester), submit a monthly check in form covering progress, upcoming plans, and support needed, and respond within 48 hours via Slack and email." },
      { q: "What support does Girls Into VC provide?", a: "Mentorship from the Girls Into VC Executive Team, a playbook with guidance on events, outreach, and reporting, programming resources and onboarding materials, regular 1:1s and team wide meetings, and a tight knit community of ambitious, mission aligned students and professionals." },
      { q: "What challenges should new Chapter Leads expect?", a: "Common early hurdles include building a leadership team, recruiting your first members, and securing official club recognition on campus. Official status isn't required to make an impact: Columbia hosted a speaker event with 80+ attendees before receiving it. Plan ahead for leadership transitions too, since Chapter Leads are expected to recruit, mentor, and prepare the next generation of leaders before their term ends." },
    ],
  },
];

export const chapterHighlights = [
  { school: "Columbia University", text: "Launched with 116 applications and 44 members in its first semester.", photo: "" },
  { school: "Columbia University", text: "Hosted Avni Barman for a speaker event with 80+ attendees, all before receiving official club status.", photo: "" },
  { school: "Duke University", text: "Secured VC externship partnerships and achieved a 99% fellowship completion rate.", photo: "" },
  { school: "University of Southern California", text: "Partnered with TroyLabs for an event featuring Evan Spiegel.", photo: "" },
  { school: "Babson College", text: "Helped 4 members secure VC internships.", photo: "" },
  { school: "Swarthmore College", text: "Built a semester long Venture Scout Mentorship Program from scratch.", photo: "" },
  { school: "Georgia Tech", text: "Recruited its founding cohort to launch the chapter.", photo: "" },
];

const stop = new Set(["of", "at", "the", "and"]);
export function schoolInitials(name: string) {
  return name
    .replace(/[(),]/g, "")
    .split(/\s+/)
    .filter((w) => w && !stop.has(w.toLowerCase()))
    .map((w) => w[0].toUpperCase())
    .slice(0, 3)
    .join("");
}
