// Program application dates for the timeline on /programs.
// PLACEHOLDER: nadia couldn't find the dates (Dec 2026). The page shows a loud
// "dates TBD" banner while any entry has placeholder: true. Bring this up at the meeting.
export type ApplicationWindow = { program: string; opens: string; closes: string; placeholder?: boolean };
export const applicationTimeline: ApplicationWindow[] = [
  { program: "Fellowship", opens: "TBD", closes: "TBD", placeholder: true },
  { program: "Chapters", opens: "TBD", closes: "TBD", placeholder: true },
  { program: "Externships", opens: "TBD", closes: "TBD", placeholder: true },
  { program: "Venture Research Program", opens: "TBD", closes: "TBD", placeholder: true },
  { program: "Mentorship", opens: "TBD", closes: "TBD", placeholder: true },
];
