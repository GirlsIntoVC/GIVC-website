// MOCK data for the member-portal prototype. Nothing here is real.

export type Role = "member" | "executive";

export type MemberSession = {
  id: string;
  name: string;
  email: string;
  role: Role;
  /** Exec title, e.g. "CEO" or "Chapter President" */
  title?: string;
  chapter: string;
  joined: string;
};

export const demoMembers: MemberSession[] = [
  { id: "demo-member", name: "Maya Chen", email: "maya@example.edu", role: "member", chapter: "Columbia University", joined: "Sep 2026" },
  { id: "demo-exec", name: "Suhani Pandya", email: "suhani@example.org", role: "executive", title: "CEO", chapter: "National team", joined: "Sep 2023" },
];

export const roleLabels: Record<Role, string> = {
  member: "GIVC Member",
  executive: "Executive Member",
};

export const fellowship = {
  cohort: "Spring 2027 Fellowship",
  week: 4,
  totalWeeks: 10,
  nextSession: { title: "Week 5: Term sheets and valuation", when: "Thu, Jan 21 · 7:00 PM ET" },
  assignments: [
    { title: "Market map: climate fintech", due: "Jan 19", done: true },
    { title: "Reflection prompt, Chapter 4", due: "Jan 23", done: false },
    { title: "Mock IC memo (draft)", due: "Feb 2", done: false },
  ],
};

export const opportunities = [
  { org: "Insight Partners", role: "Summer Investment Analyst Intern", type: "Internship", deadline: "Jan 31" },
  { org: "Pear VC", role: "Pear Garage Fellow", type: "Fellowship", deadline: "Feb 7" },
  { org: "GIVC Externship", role: "Startup Externship: female-founded fintech", type: "Externship", deadline: "Feb 14" },
  { org: "NEA", role: "Venture Scout (campus)", type: "Scout", deadline: "Rolling" },
];

export const memberResources = [
  { title: "The ABCs of Venture Capital (guidebook PDF)", tag: "Guidebook" },
  { title: "Fellowship session recordings", tag: "Recordings" },
  { title: "Resume and cover letter templates for VC", tag: "Templates" },
  { title: "Member directory", tag: "Community" },
];

// Executive-only views. In production these would come from Notion
// (Chapters DB "Health (v2)" and the Events DB "Website review queue" view).
export const chapterHealth = [
  { chapter: "Columbia University", status: "Active", lastCheckIn: "Dec 1", members: 44 },
  { chapter: "Duke University", status: "Active", lastCheckIn: "Nov 24", members: 38 },
  { chapter: "Georgia Tech", status: "At-risk", lastCheckIn: "Oct 15", members: 12 },
  { chapter: "University of Arizona", status: "Active", lastCheckIn: "Nov 30", members: 21 },
  { chapter: "Rice University", status: "Dormant", lastCheckIn: "Sep 2", members: 6 },
];

export const reviewQueue = [
  { title: "Club Interest Meeting", chapter: "Sample High School", date: "Jan 12", submittedBy: "Chapter lead" },
  { title: "Pitch Practice Night", chapter: "NYU", date: "Jan 28", submittedBy: "Chapter lead" },
  { title: "VC Speed Networking", chapter: "UCLA", date: "Feb 3", submittedBy: "Chapter VP" },
];

export const orgStats = [
  { label: "Members", value: "10,000+" },
  { label: "Active chapters", value: "23" },
  { label: "Fellows this cycle", value: "312" },
  { label: "Events this month", value: "17" },
];

export const execLinks = [
  { label: "Notion Ops Hub", href: "https://www.notion.so/" },
  { label: "Website review queue (Notion)", href: "https://www.notion.so/" },
  { label: "Brand kit", href: "https://www.notion.so/" },
  { label: "Chapter check-in form", href: "https://www.notion.so/" },
];
