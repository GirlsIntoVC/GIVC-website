// Site-wide content, migrated verbatim from the Lovable prototype.
// Edit copy here; components read from these exports.

export const tagline = "Empowering young women to enter the world of venture capital.";

export const contact = { email: "team@girlsintovc.com", location: "Boston, MA" };

export const heroSlides = [
  { src: "/assets/DJI_20260228110044_0041_D.jpg", alt: "A packed lecture hall at a Girls Into VC fireside chat" },
  { src: "/assets/DSC09410.jpg", alt: "Girls Into VC panel on sourcing companies in front of a full audience" },
  { src: "/assets/DJI_20260228105453_0009_D.jpg", alt: "Fireside chat on stage at a Girls Into VC event" },
  { src: "/assets/DSC09340.jpg", alt: "Four panelists speaking at a Girls Into VC event" },
  { src: "/assets/DSC09239.jpg", alt: "Girls Into VC volunteers at the event welcome table" },
  { src: "/assets/DSC09573.jpg", alt: "Members holding a Girls Into VC photo blanket" },
];

export type LogoItem = { label: string; src?: string; scale?: number };

export const partners: LogoItem[] = [
  { label: "Metalmark Capital", src: "/assets/Metalmark_Capital_Logo.svg.webp" },
  { label: "Bloomberg Beta", src: "/assets/bloomberg-beta-sm.png" },
  { label: "GV", src: "/assets/gv.svg" },
  { label: "General Catalyst", src: "/assets/General_Catalyst_logo.png" },
  { label: "Insight Partners", src: "/assets/IP-logo-orange-grey-rgb.png" },
  { label: "The MBA Fund", src: "/assets/wbdQ6bmeyAoN7RXRcejkCF0bnx31739765606732_200x200.png", scale: 3.1 },
  { label: "Pear VC", src: "/assets/pearvc_logo.webp", scale: 1.8 },
  { label: "Gunderson Dettmer", src: "/assets/primary-logo_145b19a7.png" },
  { label: "NEA", src: "/assets/logo.webp" },
  { label: "PwC" },
];

export const press: LogoItem[] = [
  { label: "Forbes", src: "/assets/forbes.svg" },
  { label: "Forbes 30 Under 30", src: "/assets/30Under30Logo-Asia2021-Black-1.png", scale: 1.5 },
  { label: "LinkedIn", src: "/assets/Linkedin-Logo-e1660320077673.png" },
  { label: "Business Journals", src: "/assets/bizjournals.svg" },
  { label: "Fast Company", src: "/assets/Fast-Company-Logo.png", scale: 1.9 },
  { label: "Bloomberg", src: "/assets/New_Bloomberg_Logo.svg.webp" },
  { label: "NVCA" },
];

export type Stat = { value: number; suffix: string; label: string };

export const gapStats: Stat[] = [
  { value: 2, suffix: "%", label: "Women VCs" },
  { value: 9, suffix: "%", label: "Female founders funded" },
  { value: 7, suffix: "%", label: "Board seats" },
  { value: 8, suffix: "%", label: "Firm partners" },
];

export const impactStats: Stat[] = [
  { value: 6, suffix: "", label: "Continents" },
  { value: 33, suffix: "+", label: "Campus chapters" },
  { value: 75, suffix: "", label: "Countries" },
  { value: 10000, suffix: "+", label: "Members" },
];

export const aboutParagraphs = [
  "Girls Into VC is the first organization dedicated to closing the gender gap in venture capital while empowering the next generation of female leaders transforming the industry.",
  "By providing educational resources, mentorship opportunities, and hands-on experiences, we are building a global community driving diversity and innovation in entrepreneurship.",
];

export type Leader = { name: string; role: string; shortBio: string; photo: string; bio: string };

// NOTE: photos are Unsplash placeholders in the prototype too. Swap for real headshots.
export const leaders: Leader[] = [
  {
    name: "Isabella Mandis",
    role: "Founder",
    shortBio:
      "Harvard undergraduate and founder of Girls Into VC, building a community of 10,000+ members across six continents. Kleiner Perkins and NEA Fellow, and the youngest member of Forbes 30 Under 30 Boston.",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80",
    bio: "Isabella Mandis is a Harvard undergraduate and the founder and CEO of Girls Into VC, the first global organization dedicated to empowering the next generation of female venture capitalists. She has built a community of over 8,000 members spanning 60 countries and six continents. With a passion for entrepreneurship from a young age, Isabella has interned at over 10 startups, gaining hands-on experience in scaling businesses and driving innovation. She also conducted academic research that resulted in the development of an algorithm to reduce racial and gender bias in machine learning, published in a peer-reviewed journal. In addition, Isabella is a Kleiner Perkins Fellow, an NEA Fellow, and a Roberts Family Fellow at Harvard Business School. She was also listed as the youngest member on Forbes 30 Under 30 Boston.",
  },
  {
    name: "Sarah Phillips",
    role: "CEO",
    shortBio:
      "CEO of Girls Into VC and a Princeton junior who started as founder of the Princeton chapter. Previously at AEI | HorizonX, Instacart, and Teva, and incoming at Insight Partners.",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80",
    bio: "Hi, I'm Sarah Phillips, CEO of Girls Into VC and a junior at Princeton University. My Girls Into VC journey began in 2023 as founder of the Princeton chapter, inspired by Isabella Mandis's story and determined to help more women access venture capital early in our careers. What started as a women's business empowerment effort for Princeton students led me to serve as COO and now CEO of this multifaceted, international organization. Along the way, I've had the opportunity to work across the venture and startup industries at AEI | HorizonX, Instacart, and Teva Pharmaceuticals, and I'm excited to be incoming at Insight Partners. What drives me is our mission: to support the next generation of female founders and investors with game-changing access, mentorship, and community. At Girls Into VC, we understand that people are our greatest asset. Leading by example and inclusivity, we're broadening and deepening the venture human capital ecosystem together.",
  },
  {
    name: "Suhani Pandya",
    role: "COO",
    shortBio:
      "COO of Girls Into VC and an incoming Wharton student, with experience across startups, private equity, and growth equity.",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80",
    bio: "I'm Suhani Pandya, COO at Girls Into VC and an incoming student at the Wharton School. My journey with Girls Into VC began nearly three years ago when I cold-emailed Isabella after coming across her mission to make VC accessible. What started as curiosity grew into a passion for expanding access to the industry for others like me. Since then, I've had the opportunity to contribute across many parts of the GIVC ecosystem, from supporting the fellowship to helping scale programs globally. I love the mission and the community, and ultimately, it's what's given me confidence in my current career pursuits. Thus, I want to give back to this organization for all that it has given me. I bring a breadth of experience across startups, private equity, and incoming growth equity. I am passionate about supporting girls curious about VC and hope to bring the same energy, guidance, and encouragement that once helped me navigate my own path into the industry.",
  },
];

export const homeLeaders = ["Isabella Mandis", "Sarah Phillips"];

export type Testimonial = { quote: string; name: string; initials: string; role: string };

export const testimonials: Testimonial[] = [
  { quote: "From collaborating with girls from all over the country, to speaking to industry professionals and working on inspiring projects, joining Girls into VC has been a transformative experience for my personal and professional growth!", name: "Sol Perez Leon", initials: "SP", role: "Student at Northeastern University" },
  { quote: "The supportive environment and access to industry insights have been invaluable as I navigate my career path, and I'm so grateful to be part of a network that is truly shaping the next generation of female investors!", name: "Serena Saxena", initials: "SS", role: "Student at Brown University" },
  { quote: "As a first-generation Latina with big dreams, navigating the venture capital space once felt like an unreachable goal. But this community has been a powerful force in helping me break through those barriers, providing me with invaluable tools, mentorship, and connections that continue to inspire me.", name: "Sara Sofia Saldarriaga", initials: "SSS", role: "Student at The Ohio State University" },
  { quote: "The community I've built here and skills I've learned are immeasurable, and it is such a supportive and uplifting professional, and personal, family. I've met members nationwide during sessions and in-person events, and the excitement and passion is always exhilarating!", name: "Lilly Montelle", initials: "LM", role: "Student at Barnard College" },
  { quote: "The Girls Into VC Fellowship served as a launchpad for my interest and career exploration in venture capital. From industry expert speakers to a rigorous curriculum, the fellowship provided invaluable insights and practical skills to succeed in this field.", name: "Alison Lee", initials: "AL", role: "Student at Harvard University" },
];

export type Program = { slug: string; name: string; desc: string };

export const programs: Program[] = [
  { slug: "fellowship", name: "Fellowship", desc: "The 10-week fellowship program equips you with skills to thrive in venture capital through expert-led sessions, projects, and a comprehensive guidebook. It's the perfect launchpad for your VC career." },
  { slug: "chapters", name: "Chapters", desc: "Campus chapters bring Girls Into VC to your school, building local communities and hosting events to empower members. Join or start a chapter to make a meaningful impact in your community." },
  { slug: "externship", name: "Externship", desc: "The externship program offers hands-on experience by partnering with female-led startups on impactful projects. Build practical skills while gaining insights into the startup and VC ecosystem." },
  { slug: "scout-program", name: "Scout Program", desc: "As part of the scout program, you'll identify promising startups and connect female founders with investors. This provides real-world sourcing experience and exposure to venture capital." },
  { slug: "mentorship", name: "Mentorship", desc: "Our mentorship program connects you with experienced venture capitalists for one-on-one guidance." },
];

export const podcastBlurb =
  "Join us every other Wednesday to hear from female venture capitalists, entrepreneurs, and innovators about their career paths and the lessons they've learned along the way.";

export const guidebookTerms =
  "Licensed for personal, non-commercial use only. No redistribution without written permission. For reuse or licensing inquiries, contact team@girlsintovc.com.";

export const taxStatus =
  "Girls Into VC Inc. has applied for 501(c)(3) status, effective September 11, 2024. Until approved, tax contributions are not considered tax deductible.";
