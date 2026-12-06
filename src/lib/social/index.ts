import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { chapters } from "@/content/chapters";
import { curatedPosts, nationalInstagram } from "@/content/social";
import { fetchAccountMedia, fetchAccountStories, instagramAccounts } from "./instagram";
import type { SocialFeed, SocialPost } from "./types";

export type { SocialFeed, SocialPost, SocialStory } from "./types";
export const SOCIAL_TAG = "social";

function curated(): SocialPost[] {
  return curatedPosts.map((p, i) => ({
    id: `curated-${i}`,
    chapter: p.chapter,
    handle: p.handle,
    permalink: p.url,
    kind: p.url.includes("/reel/") ? "reel" : "post",
  }));
}

/**
 * Chapter Instagram content for the events page.
 * 1. If INSTAGRAM_ACCOUNTS is set, pull each account's latest posts + live stories.
 * 2. Always merge in curated post URLs from src/content/social.ts.
 */
export async function getSocialFeed(): Promise<SocialFeed> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 900, expire: 3600 });
  cacheTag(SOCIAL_TAG);

  const storyLinks = [
    { chapter: "National", handle: nationalInstagram },
    ...chapters.filter((c) => c.instagram).map((c) => ({ chapter: c.name, handle: c.instagram })),
  ];

  const accounts = instagramAccounts();
  if (accounts.length === 0) {
    return { posts: curated(), stories: [], storyLinks, source: "curated" };
  }

  const results = await Promise.allSettled(accounts.map(async (a) => ({ media: await fetchAccountMedia(a), stories: await fetchAccountStories(a) })));
  const posts: SocialPost[] = [];
  const stories: SocialFeed["stories"] = [];
  results.forEach((r) => {
    if (r.status === "fulfilled") {
      posts.push(...r.value.media);
      stories.push(...r.value.stories);
    } else console.error("[social]", r.reason);
  });
  posts.sort((a, b) => (b.timestamp ?? "").localeCompare(a.timestamp ?? ""));
  for (const a of accounts) if (!storyLinks.some((s) => s.handle === a.handle)) storyLinks.push({ chapter: a.chapter, handle: a.handle });
  return { posts: [...posts, ...curated()], stories, storyLinks, source: "api" };
}
