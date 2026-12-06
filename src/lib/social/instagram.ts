import "server-only";
import type { SocialPost, SocialStory } from "./types";

/**
 * OPTIONAL automatic feed via the official Instagram API (Instagram Login).
 *
 * Each chapter account must be an Instagram Professional (Business/Creator)
 * account that has authorized our Meta app, giving a long-lived token
 * (valid 60 days; refresh with GET /refresh_access_token before it expires).
 *
 * Env: INSTAGRAM_ACCOUNTS = JSON array, e.g.
 *   [{"chapter":"Boston","handle":"givc.boston","token":"IGAA..."}]
 *
 * Stories: the API only returns a story while it is live (24h) and only to the
 * account's own token. There is no official story embed, so we render the
 * image ourselves and link to the profile.
 */
type Account = { chapter: string; handle: string; token: string };
const GRAPH = "https://graph.instagram.com/v23.0";

export function instagramAccounts(): Account[] {
  try {
    const parsed = JSON.parse(process.env.INSTAGRAM_ACCOUNTS || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    console.error("[social] INSTAGRAM_ACCOUNTS is not valid JSON");
    return [];
  }
}

type IgMedia = { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string; timestamp: string };

export async function fetchAccountMedia(acc: Account, limit = 4): Promise<SocialPost[]> {
  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  const res = await fetch(`${GRAPH}/me/media?fields=${fields}&limit=${limit}&access_token=${encodeURIComponent(acc.token)}`);
  if (!res.ok) throw new Error(`Instagram media ${acc.handle}: ${res.status}`);
  const { data } = (await res.json()) as { data: IgMedia[] };
  return data.map((m) => ({
    id: m.id,
    chapter: acc.chapter,
    handle: acc.handle,
    permalink: m.permalink,
    kind: m.permalink.includes("/reel/") ? "reel" : "post",
    caption: m.caption,
    mediaUrl: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
    timestamp: m.timestamp,
  }));
}

export async function fetchAccountStories(acc: Account): Promise<SocialStory[]> {
  const res = await fetch(`${GRAPH}/me/stories?fields=id,media_type,media_url,thumbnail_url,timestamp&access_token=${encodeURIComponent(acc.token)}`);
  if (!res.ok) return []; // not available for every account type; fail soft
  const { data } = (await res.json()) as { data: IgMedia[] };
  return data.map((s) => ({
    id: s.id,
    chapter: acc.chapter,
    handle: acc.handle,
    mediaUrl: s.media_type === "VIDEO" ? s.thumbnail_url : s.media_url,
    timestamp: s.timestamp,
  }));
}
