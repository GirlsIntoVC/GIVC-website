// Team roster migrated from the Lovable prototype.
// TODO: headshots, LinkedIn URLs and bios are placeholders in the prototype too.
export const teamGroups = ["Executive Team", "Programs", "Community", "Content"] as const;
export type TeamGroup = (typeof teamGroups)[number];
export type TeamMember = { name: string; title: string; group: TeamGroup; headshot: string; linkedin: string; bio: string };

const m = (name: string, title: string, group: TeamGroup): TeamMember => ({ name, title, group, headshot: "", linkedin: "#", bio: "Bio coming soon." });

export const team: TeamMember[] = [
  m("Suhani Pandya", "CEO", "Executive Team"),
  // GUESS: Sarah's current role is unconfirmed (Suhani is CEO as of Dec 2026).
  m("Sarah Phillips", "Former CEO", "Executive Team"),
  m("Chloe Goldberg", "Chief of Staff", "Executive Team"),
  m("Sophie Zhang", "Director of Development", "Executive Team"),
  m("Sheina Pribadi", "Associate of Development", "Executive Team"),
  m("Priyanka Agarwal", "VP of Programs", "Programs"),
  m("Grace Jolas", "Co-Director of Fellowship", "Programs"),
  m("Elvia Perez", "Co-Director of Fellowship", "Programs"),
  m("Ori Ayalon", "Director of VC Externships", "Programs"),
  m("Mali Gilbert", "Director of Startup Externships", "Programs"),
  m("Suzette Sheft", "Director of Venture Research", "Programs"),
  m("Aastha Arora", "Director of College Chapters", "Programs"),
  m("Sophie Alme", "VP of Community", "Community"),
  m("Lizz Maeda Pope", "Associate of Community", "Community"),
  m("Anya Bansal", "Director of Summit", "Community"),
  m("Sahiti Dasari", "Director of Summit", "Community"),
  m("Victoria Tan", "Director of High School Chapters", "Community"),
  m("Avika Shukla", "Associate of High School Chapters", "Community"),
  m("Amber Lin", "Director of Mentorship", "Community"),
  m("Sara-Sofia Saldarriaga", "VP of Content", "Content"),
  m("Ishani Bakshi", "Director of Social Media (Instagram)", "Content"),
  m("Anvi Bonanthaya", "Director of Social Media (Instagram)", "Content"),
  m("Ella Kligman", "Director of LinkedIn", "Content"),
  m("Taylor Hardner", "Director of Podcast", "Content"),
  m("Layla Xiao", "Director of Newsletter", "Content"),
  m("Aaria Chandwani", "Director of Website", "Content"),
  m("Luna Hu", "Director of Website", "Content"),
];

export const initialsOf = (name: string) =>
  name.split(/[\s-]+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
