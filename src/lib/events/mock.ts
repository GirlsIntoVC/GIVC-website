import type { GivcEvent } from "./types";

/**
 * Demo events used when Notion isn't configured (or is unreachable), so the
 * site always demos. Modeled on rows in the real Notion Events DB.
 * Dates are in early 2027 so they read as "upcoming" during the Dec 2026 demo.
 */
export const mockEvents: GivcEvent[] = [
  {
    id: "mock-1",
    title: "Winter Founders Dinner",
    start: "2027-01-14T23:30:00.000Z",
    allDay: false,
    chapter: "New York",
    type: "Social",
    scope: "Chapter",
    description: "Small-group dinner with founders and early-stage investors. Come hungry and bring questions.",
    place: "Lower Manhattan, NYC",
    rsvpUrl: "https://lu.ma/",
  },
  {
    id: "mock-2",
    title: "Founder Fireside: Seed to Series A",
    start: "2027-01-22T23:00:00.000Z",
    allDay: false,
    chapter: "Boston",
    type: "Panel",
    scope: "Chapter",
    description: "Two founders and an early-stage investor on what actually changes between seed and Series A.",
    place: "Harvard Science Center",
    rsvpUrl: "https://partiful.com/",
  },
  {
    id: "mock-3",
    title: "Cap Tables 101 Workshop",
    start: "2027-02-04",
    allDay: true,
    chapter: "Chicago",
    type: "Workshop",
    scope: "Chapter",
    description: "Hands-on workshop: build a cap table from scratch and model a priced round.",
    place: "Online (Zoom)",
  },
  {
    id: "mock-4",
    title: "Women in Media VC Mixer",
    start: "2027-02-11T02:00:00.000Z",
    allDay: false,
    chapter: "Los Angeles",
    type: "Social",
    scope: "State",
    description: "An evening mixer with women investing across media, entertainment, and consumer.",
    place: "Santa Monica, CA",
    rsvpUrl: "https://lu.ma/",
  },
  {
    id: "mock-5",
    title: "Girls Into VC Summit 2027",
    start: "2027-02-27",
    allDay: true,
    chapter: "National team",
    type: "Pitch Night",
    scope: "National",
    description:
      "Our flagship full-day conference: investor-led breakouts, keynote conversations, a live pitch competition, and a recruiting fair with top VC funds and startups.",
    place: "Harvard University",
    rsvpUrl: "https://luma.com/",
  },
];
