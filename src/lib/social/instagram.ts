import "server-only";
import type { SocialPost, SocialStory } from "./types";

/**
 * Automatic chapter feeds from the official Instagram API. No AI involved:
 * the server calls Instagram on a cache timer (see getSocialFeed) and the page
 * re-renders with whatever is new.
 *
 * Each chapter account must be an Instagram Professional (Business or Creator)
 * account and connect once to the GIVC Meta app. Two ways, set per account:
 *
 *  - api "facebook" (recommended, needed for stories): Instagram API with
 *    Facebook Login. Account linked to a Facebook Page. Needs igUserId and a
 *    long-lived token with instagram_basic + pages_read_engagement.
 *    Stories: GET graph.facebook.com/{ig-user-id}/stories
 *  - api "instagram" (default): Instagram API with Instagram Login. No Facebook
 *    Page needed. Posts work; stories are tried but may not be returned.
 *
 * Env INSTAGRAM_ACCOUNTS = JSON array, e.g.
 *   [{"chapter":"Duke University","handle":"girlsintovc.duke","api":"facebook","igUserId":"1784...","token":"EAAG..."}]
 * Tokens last about 60 days; refresh them before they expire.
 */
export type Account = { chapter: string; handle: string; token: string; api?: "instagram" | "facebook"; igUserId?: string };

const VERSION = process.env.INSTAGRAM_API_VERSION || "v23.0";

function base(acc: Account) {
  return acc.api === "facebook" && acc.igUserId
    ? `https://graph.facebook.com/${VERSION}/${acc.igUserId}`
    : `https://graph.instagram.com/${VERSION}/me`;
}
const tok = (acc: Account) => `access_token=${encodeURIComponent(acc.token)}`;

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

export async function fetchProfilePicture(acc: Account): Promise<string | undefined> {
  const res = await fetch(`${base(acc)}?fields=profile_picture_url&${tok(acc)}`);
  if (!res.ok) return undefined;
  return ((await res.json()) as { profile_picture_url?: string }).profile_picture_url;
}

export async function fetchAccountMedia(acc: Account, limit = 6): Promise<SocialPost[]> {
  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  const res = await fetch(`${base(acc)}/media?fields=${fields}&limit=${limit}&${tok(acc)}`);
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
  const res = await fetch(`${base(acc)}/stories?fields=id,media_type,media_url,thumbnail_url,timestamp&${tok(acc)}`);
  if (!res.ok) return []; // fail soft: grey ring
  const { data } = (await res.json()) as { data: IgMedia[] };
  return data.map((s) => ({ id: s.id, mediaUrl: s.media_type === "VIDEO" ? s.thumbnail_url : s.media_url, timestamp: s.timestamp }));
}
