// Curated Instagram posts to feature on the site.
//
// This is the zero-credential path: paste any PUBLIC post/reel URL and it is
// rendered with Instagram's official embed (no API token or App Review needed).
// Chapters can also be wired up for automatic feeds, see src/lib/social/instagram.ts.
export type CuratedPost = { url: string; chapter: string; handle?: string };

/** GUESS: national account handle. Confirm the real one. */
export const nationalInstagram = "girlsintovc";

export const curatedPosts: CuratedPost[] = [
  // Both of these are linked from the prototype's Past Events section.
  { url: "https://www.instagram.com/reel/DaMCx85xVjN/", chapter: "New York", handle: nationalInstagram },
  { url: "https://www.instagram.com/p/DY44Qycke--/", chapter: "Boston", handle: nationalInstagram },
];
