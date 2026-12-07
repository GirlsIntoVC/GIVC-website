import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { chapters } from "@/content/chapters";
import { curatedPosts, nationalInstagram } from "@/content/social";
import { fetchAccountMedia, fetchAccountStories, fetchProfilePicture, instagramAccounts } from "./instagram";
import { demoPosts, demoStories } from "./demo";
import type { SocialFeed, SocialPost, StoryAccount } from "./types";

export type { SocialFeed, SocialPost, SocialStory, StoryAccount } from "./types";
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

/** Accounts with new stories first (like Instagram), then the rest in directory order. */
const byNewStories = (a: StoryAccount, b: StoryAccount) => Number(b.stories.length > 0) - Number(a.stories.length > 0);

/**
 * Chapter Instagram stories and posts for the events page.
 * Refreshed automatically: cached for 15 minutes, then re-fetched from Instagram
 * on the next visit (or instantly via POST /api/revalidate). No AI, no manual step.
 */
export async function getSocialFeed(): Promise<SocialFeed> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 900, expire: 3600 });
  cacheTag(SOCIAL_TAG);

  const base: StoryAccount[] = [
    { chapter: "National", label: "GIVC", handle: nationalInstagram, stories: [] },
    ...chapters.filter((c) => c.instagram).map((c) => ({ chapter: c.name, label: c.searchAliases[0] ?? c.name, handle: c.instagram, avatarUrl: c.logoUrl || undefined, stories: [] })),
  ];

  const configured = instagramAccounts();
  if (configured.length > 0) {
    const results = await Promise.allSettled(
      configured.map(async (a) => ({ a, avatar: await fetchProfilePicture(a), media: await fetchAccountMedia(a), stories: await fetchAccountStories(a) })),
    );
    const posts: SocialPost[] = [];
    for (const r of results) {
      if (r.status !== "fulfilled") {
        console.error("[social]", r.reason);
        continue;
      }
      const { a, avatar, media, stories } = r.value;
      posts.push(...media);
      const existing = base.find((b) => b.handle === a.handle);
      if (existing) Object.assign(existing, { stories, avatarUrl: avatar ?? existing.avatarUrl });
      else base.push({ chapter: a.chapter, label: a.chapter, handle: a.handle, avatarUrl: avatar, stories });
    }
    posts.sort((x, y) => (y.timestamp ?? "").localeCompare(x.timestamp ?? ""));
    return { accounts: base.sort(byNewStories), posts: posts.slice(0, 12), source: "api" };
  }

  if (process.env.SOCIAL_DEMO !== "off") {
    const accounts = base.map((b) => ({
      ...b,
      stories: (demoStories[b.chapter] ?? []).map((src, i) => ({ id: `${b.handle}-demo-${i}`, mediaUrl: src })),
    }));
    return { accounts: accounts.sort(byNewStories), posts: demoPosts(accounts), source: "demo" };
  }

  return { accounts: base, posts: curated(), source: "curated" };
}
