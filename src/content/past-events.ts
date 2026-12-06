// Past events archive, migrated from the Lovable prototype.
// Paragraphs are arrays of text runs so inline links survive.
export type TextRun = { text: string; link?: string };
export type PastEvent = {
  name: string;
  date: string;
  location: string;
  description: string | TextRun[][];
  links: { label: string; url: string }[];
};

export const pastEvents: PastEvent[] = [
  {
    name: "Girls Into VC Summit at Harvard",
    date: "October 10, 2026",
    location: "Harvard University",
    description:
      "A full-day conference designed to expand access to venture capital and convene 500+ female investors, founders, and future leaders, under the theme Future of Venture. Featured speakers included keynote Julie Wainwright (Founder and former CEO, The RealReal), Alina Morse (Founder & CEO, Zolli Candy), and Emma Ohanian (Founding Partner, Y&Z Ventures). Thank you to our sponsors PopUp Bagels, Sol de Janeiro, and OSIA.",
    links: [{ label: "Event Page", url: "https://luma.com/xrel6hlh" }],
  },
  {
    name: "VibeHack: Health × AI Hackathon",
    date: "June 7, 2026",
    location: "New York City (NY Tech Week)",
    description:
      "GIVC's first-ever NY Tech Week event: an all-female hackathon at the intersection of health and AI. Teams built projects using Lovable, were mentored by experts, and pitched to judges for prizes, followed by a reception.",
    links: [
      { label: "LinkedIn Recap", url: "https://www.linkedin.com/posts/a-heartfelt-thank-you-to-everyone-who-made-ugcPost-7470462883278163968-u6rq/" },
      { label: "Winners Announcement", url: "https://www.linkedin.com/posts/girls-into-vc-nyc_a-brief-overview-celebrating-all-of-our-teams-ugcPost-7471032063870181376-Q8iw" },
      { label: "Instagram", url: "https://www.instagram.com/reel/DaMCx85xVjN/" },
    ],
  },
  {
    name: "Boston Tech Week Hackathon",
    date: "May 2026",
    location: "Boston (Boston Tech Week)",
    description: "GIVC's first-ever Boston Tech Week event: an evening of building, pitching, and community, with 5 teams and 75 attendees.",
    links: [
      { label: "Event Page", url: "https://partiful.com/e/o6v2xLUJOrST8U65NFb1" },
      { label: "Instagram", url: "https://www.instagram.com/p/DY44Qycke--/" },
    ],
  },
  {
    name: "Women in Venture Capital: Panel with Extensus",
    date: "May 19, 2026",
    location: "University of Amsterdam",
    description: [
      [{ text: "Extensus and Girls Into VC invite you to an inspiring evening focused on women in venture capital. Join us for an engaging panel interview and discussion with leading women in the VC ecosystem who are shaping the future of innovation, investment, and entrepreneurship." }],
      [{ text: "Our guest speakers, Sophie Heijenberg (Graduate Ventures), Maud Vermeulen (Golden Egg Check and Women in VC NL), and Sabina Basariyeva (Dealroom), will share insights into their career journeys, experiences within the Dutch and global venture capital industries, challenges they have faced as women in the field, and their vision for the future of VC." }],
      [{ text: "The discussion will also cover how to break into venture capital, what skills are valuable in the industry, current trends shaping the market, and practical advice for female students and young professionals who are considering a career in VC." }],
      [{ text: "Whether you are a business student, curious about venture capital, or simply interested in hearing from inspiring professionals, this is a great opportunity to learn, connect, and ask your questions!" }],
    ],
    links: [{ label: "Signup Form", url: "https://forms.gle/JeX9ffSrPoeEK1dE6" }],
  },
  {
    name: "Girls Into VC Summit 2026",
    date: "February 28, 2026",
    location: "Science Center, Harvard University",
    description:
      "A full-day conference that brought together 250+ female investors, founders, and future leaders under the theme Redefining Venture. The day featured investor-led breakout sessions, keynote conversations, a live pitch competition, and networking. Speakers included Jules Pieri (Co-Founder, The Grommet), Laura Rippy (Managing Partner, Alumni Ventures), and Kimmy Scotti (Founder & Managing Partner, 8VC).",
    links: [
      { label: "Event Page", url: "https://luma.com/bd5qxpea" },
      { label: "Org Report", url: "https://www.canva.com/design/DAHJi6nBmIg/XvHAjRFdJZyDNNNmSq1C1w/view" },
    ],
  },
];
