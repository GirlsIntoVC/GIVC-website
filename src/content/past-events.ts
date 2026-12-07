// Past events archive, migrated from the Lovable prototype.
// Paragraphs are arrays of text runs so inline links survive.
export type TextRun = { text: string; link?: string };
export type PastEvent = {
  name: string;
  date: string;
  location: string;
  description: string | TextRun[][];
  // Recap links only (posts, reports). Sign-up / registration links are removed once an event is over.
  links: { label: string; url: string }[];
  // Photos for the past-events carousel. The first one is the cover. Empty = branded placeholder.
  photos: { src: string; alt: string }[];
};

// nadia confirmed: "Girls Into VC Summit 2026" is the Oct 10, 2026 event.
// GUESS: the Feb 28 summit is named after its theme until nadia confirms its real name.
export const pastEvents: PastEvent[] = [
  {
    name: "Girls Into VC Summit 2026",
    date: "October 10, 2026",
    location: "Harvard University",
    description:
      "A full-day conference designed to expand access to venture capital and convene 500+ female investors, founders, and future leaders, under the theme Future of Venture. Featured speakers included keynote Julie Wainwright (Founder and former CEO, The RealReal), Alina Morse (Founder & CEO, Zolli Candy), and Emma Ohanian (Founding Partner, Y&Z Ventures). Thank you to our sponsors PopUp Bagels, Sol de Janeiro, and OSIA.",
    links: [],
    photos: [
      { src: "/assets/DSC08519.jpg", alt: "Six women investors on a panel at the Girls Into VC Summit 2026" },
      { src: "/assets/DSC06924.jpg", alt: "Julie Wainwright introduced as keynote speaker" },
      { src: "/assets/DSC09042.jpg", alt: "Panelists in conversation in front of the Girls Into VC backdrop" },
    ],
  },
  {
    name: "VibeHack: Health × AI Hackathon",
    date: "June 7, 2026",
    location: "New York City (NY Tech Week)",
    description:
      "GIVC's first-ever NY Tech Week event: an all-female hackathon at the intersection of health and AI. Teams built projects using Lovable, were mentored by experts, and pitched to judges for prizes, followed by a reception. Presented with NY Tech Week, Fierce Foundry, and Scalpels & Spreadsheets.",
    links: [
      { label: "LinkedIn Recap", url: "https://www.linkedin.com/posts/a-heartfelt-thank-you-to-everyone-who-made-ugcPost-7470462883278163968-u6rq/" },
      { label: "Winners Announcement", url: "https://www.linkedin.com/posts/girls-into-vc-nyc_a-brief-overview-celebrating-all-of-our-teams-ugcPost-7471032063870181376-Q8iw" },
      { label: "Instagram", url: "https://www.instagram.com/reel/DaMCx85xVjN/" },
    ],
    photos: [
      { src: "/assets/vibehack-group.jpg", alt: "VibeHack participants and organizers together in New York City" },
      { src: "/assets/vibehack-flyer.jpg", alt: "VibeHack: Health x AI flyer listing June 7th, New York City, and event partners" },
    ],
  },
  {
    name: "Boston Tech Week Hackathon",
    date: "May 2026",
    location: "Boston (Boston Tech Week)",
    description: "GIVC's first-ever Boston Tech Week event: an evening of building, pitching, and community, with 5 teams and 75 attendees.",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/p/DY44Qycke--/" },
    ],
    photos: [], // TODO: photos needed
  },
  {
    name: "Women in Venture Capital: Panel with Extensus",
    date: "May 19, 2026",
    location: "University of Amsterdam",
    // GUESS: rewritten from the original invitation into past tense.
    description:
      "Extensus and Girls Into VC hosted an evening on women in venture capital, with a panel featuring Sophie Heijenberg (Graduate Ventures), Maud Vermeulen (Golden Egg Check and Women in VC NL), and Sabina Basariyeva (Dealroom). They shared their career journeys, how to break into VC, and the trends shaping the Dutch and global markets.",
    links: [],
    photos: [], // TODO: photos needed
  },
  {
    name: "Girls Into VC Summit: Redefining Venture",
    date: "February 28, 2026",
    location: "Science Center, Harvard University",
    description:
      "A full-day conference that brought together 250+ female investors, founders, and future leaders under the theme Redefining Venture. The day featured investor-led breakout sessions, keynote conversations, a live pitch competition, and networking. Speakers included Jules Pieri (Co-Founder, The Grommet), Laura Rippy (Managing Partner, Alumni Ventures), and Kimmy Scotti (Founder & Managing Partner, 8VC).",
    links: [
      { label: "Org Report", url: "https://www.canva.com/design/DAHJi6nBmIg/XvHAjRFdJZyDNNNmSq1C1w/view" },
    ],
    photos: [], // TODO: photos needed
  },
];
