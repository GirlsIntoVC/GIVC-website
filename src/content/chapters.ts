// Campus chapter directory, migrated from the Lovable prototype.
//
// `instagram` is the chapter's Instagram handle (no @). It powers the chapter
// cards and the social section on /events.
// GUESS: handles follow nadia's pattern "girlsintovc.<school>", but the school
// part is a guess and none are verified yet (Instagram blocks automated checks).
// `logoUrl`: school seal/crest from Wikimedia (hot-linked for the demo; download
// into /public before launch, or swap for each chapter's own logo).
// `linkedinUrl`: empty until chapters send their LinkedIn page URLs.
export type ChapterStatus = "active" | "fall2026";
export type Chapter = {
  name: string;
  searchAliases: string[];
  status: ChapterStatus;
  logoUrl: string;
  linkedinUrl: string;
  instagram: string;
};

const W = "https://thumb.wikimedia.org/wikipedia/";
const logos: Record<string, string> = {
  // Logos nadia sent (Dec 2026), stored locally:
  "Cornell Tech": "/chapters/cornell-tech.png",
  "Miami Dade College": "/chapters/miami-dade.png",
  "University of North Dakota": "/chapters/north-dakota.png",
  "Wellesley College": "/chapters/wellesley.png",
  "Babson College": W + "en/thumb/b/b5/Babson_College_seal.svg/330px-Babson_College_seal.svg.png",
  "Claremont McKenna College": W + "en/thumb/7/73/Claremont_McKenna_College_Seal.svg/330px-Claremont_McKenna_College_Seal.svg.png",
  "Columbia University": W + "commons/thumb/3/33/Coat_of_Arms_of_Columbia_University.svg/330px-Coat_of_Arms_of_Columbia_University.svg.png",
  "Duke University": W + "commons/thumb/d/d5/Duke_University_Seal.png/330px-Duke_University_Seal.png",
  "Emory University": W + "en/thumb/6/63/Emory_University_Seal.svg/330px-Emory_University_Seal.svg.png",
  "Georgia Institute of Technology": W + "commons/thumb/6/6c/Georgia_Tech_seal.svg/330px-Georgia_Tech_seal.svg.png",
  "New York University": W + "commons/thumb/1/16/New_York_University_Seal.svg/330px-New_York_University_Seal.svg.png",
  "Northeastern University": W + "commons/thumb/b/bb/NU_RGB_seal_R.png/330px-NU_RGB_seal_R.png",
  "Princeton University": W + "commons/thumb/d/d0/Princeton_seal.svg/330px-Princeton_seal.svg.png",
  "Rice University": W + "en/thumb/c/c7/Rice_University_seal.svg/330px-Rice_University_seal.svg.png",
  "Swarthmore College": W + "en/thumb/8/8e/Formal_Seal_of_Swarthmore_College%2C_Swarthmore%2C_PA%2C_USA.svg/330px-Formal_Seal_of_Swarthmore_College%2C_Swarthmore%2C_PA%2C_USA.svg.png",
  "University of Arizona": W + "en/thumb/e/e4/University_of_Arizona_seal.svg/330px-University_of_Arizona_seal.svg.png",
  "University of California, Berkeley": W + "commons/thumb/a/a1/Seal_of_University_of_California%2C_Berkeley.svg/330px-Seal_of_University_of_California%2C_Berkeley.svg.png",
  "University of California, Los Angeles": W + "commons/thumb/0/0d/The_University_of_California_UCLA.svg/330px-The_University_of_California_UCLA.svg.png",
  "University of California, Santa Barbara": W + "commons/thumb/4/48/UC_Santa_Barbara_Seal.png/330px-UC_Santa_Barbara_Seal.png",
  "University of Colorado Boulder": W + "commons/thumb/0/02/Seal_of_the_University_of_Colorado.svg/330px-Seal_of_the_University_of_Colorado.svg.png",
  "University of Michigan": W + "commons/thumb/9/93/Seal_of_the_University_of_Michigan.svg/330px-Seal_of_the_University_of_Michigan.svg.png",
  "University of Pennsylvania": W + "commons/thumb/9/92/UPenn_shield_with_banner.svg/330px-UPenn_shield_with_banner.svg.png",
  "University of Southern California": W + "commons/thumb/5/5c/University_of_Southern_California_%28USC%29_seal.svg/330px-University_of_Southern_California_%28USC%29_seal.svg.png",
  "University of Texas at Austin": W + "en/thumb/e/e1/University_of_Texas_at_Austin_seal.svg/330px-University_of_Texas_at_Austin_seal.svg.png",
  "University of Toronto": W + "en/thumb/0/04/Utoronto_coa.svg/330px-Utoronto_coa.svg.png",
  "Yale University": W + "commons/thumb/0/07/Yale_University_Shield_1.svg/330px-Yale_University_Shield_1.svg.png",
  "American University": W + "en/thumb/8/8b/American_University_Seal.svg/330px-American_University_Seal.svg.png",
  "Brown University": W + "en/thumb/5/50/Shield_of_Brown_University.svg/330px-Shield_of_Brown_University.svg.png",
  "Colgate University": W + "en/thumb/d/dc/Colgate_University_Seal_2018.svg/330px-Colgate_University_Seal_2018.svg.png",
  "London School of Economics": W + "commons/thumb/4/42/London_School_of_Economics_Coat_of_Arms.svg/330px-London_School_of_Economics_Coat_of_Arms.svg.png",
  "Stanford University": W + "commons/thumb/b/b5/Seal_of_Leland_Stanford_Junior_University.svg/330px-Seal_of_Leland_Stanford_Junior_University.svg.png",
  "University of Connecticut": W + "en/thumb/5/56/University_of_Connecticut_seal.svg/330px-University_of_Connecticut_seal.svg.png",
  "University of South Florida": W + "en/thumb/d/d1/University_of_South_Florida_seal.svg/330px-University_of_South_Florida_seal.svg.png",
};
const instagramSlug: Record<string, string> = {
  "Babson College": "babson",
  "Claremont McKenna College": "cmc",
  "Columbia University": "columbia",
  "Duke University": "duke",
  "Emory University": "emory",
  "Georgia Institute of Technology": "gatech",
  "Miami Dade College": "mdc",
  "New York University": "nyu",
  "Northeastern University": "northeastern",
  "Princeton University": "princeton",
  "Rice University": "rice",
  "Swarthmore College": "swarthmore",
  "University of Arizona": "arizona",
  "University of California, Berkeley": "berkeley",
  "University of California, Los Angeles": "ucla",
  "University of California, Santa Barbara": "ucsb",
  "University of Colorado Boulder": "cuboulder",
  "University of Michigan": "umich",
  "University of Pennsylvania": "upenn",
  "University of Southern California": "usc",
  "University of Texas at Austin": "utaustin",
  "University of Toronto": "uoft",
  "Yale University": "yale",
  "American University": "american",
  "Brown University": "brown",
  "Colgate University": "colgate",
  "Cornell Tech": "cornelltech",
  "London School of Economics": "lse",
  "Stanford University": "stanford",
  "University of Connecticut": "uconn",
  "University of North Dakota": "und",
  "University of South Florida": "usf",
  "Wellesley College": "wellesley",
};

const c = (name: string, status: ChapterStatus, searchAliases: string[] = []): Chapter => ({
  name,
  searchAliases,
  status,
  logoUrl: logos[name] ?? "",
  linkedinUrl: "",
  instagram: instagramSlug[name] ? `girlsintovc.${instagramSlug[name]}` : "",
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
