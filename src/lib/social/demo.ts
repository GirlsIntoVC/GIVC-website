import type { SocialPost, StoryAccount } from "./types";

// DEMO DATA for the meeting, used until chapters connect their accounts.
// Photos are GIVC event photos, not real Instagram posts or stories.
// Turn off with SOCIAL_DEMO=off.
export const demoStories: Record<string, string[]> = {
  National: ["/assets/DSC08519.jpg", "/assets/DSC06924.jpg"],
  "Columbia University": ["/assets/vibehack-group.jpg"],
  "Duke University": ["/assets/DSC09179.jpg"],
  "Northeastern University": ["/assets/DSC08698.jpg", "/assets/DSC08779.jpg"],
  "University of California, Los Angeles": ["/assets/DSC09042.jpg"],
};

export function demoPosts(accounts: StoryAccount[]): SocialPost[] {
  const pics = ["/assets/DSC06842.jpg", "/assets/vibehack-group.jpg", "/assets/DSC09410.jpg", "/assets/DSC08519.jpg", "/assets/DSC09573.jpg", "/assets/DSC09239.jpg", "/assets/DSC09340.jpg", "/assets/DSC06924.jpg"];
  const now = Date.now();
  return pics.map((src, i) => {
    const a = accounts[i % Math.min(accounts.length, 6)];
    return {
      id: `demo-post-${i}`,
      chapter: a.chapter,
      handle: a.handle,
      permalink: `https://www.instagram.com/${a.handle}/`,
      kind: "post",
      caption: "Sample post for the demo",
      mediaUrl: src,
      timestamp: new Date(now - i * 36e5 * 20).toISOString(),
    };
  });
}
