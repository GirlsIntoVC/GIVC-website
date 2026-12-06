export type SocialPost = {
  id: string;
  chapter: string;
  handle?: string;
  /** Public Instagram URL (post or reel). Used for the official embed. */
  permalink: string;
  kind: "post" | "reel";
  caption?: string;
  /** Only present for API-sourced posts */
  mediaUrl?: string;
  timestamp?: string;
};

/** Stories can't be embedded with Instagram's official tools. We can only
 * show them when we own the account token (API) and link out to the profile. */
export type SocialStory = {
  id: string;
  chapter: string;
  handle: string;
  mediaUrl?: string;
  timestamp?: string;
};

export type SocialFeed = {
  posts: SocialPost[];
  stories: SocialStory[];
  /** Chapters/handles with a story ring even without API access (link-out only) */
  storyLinks: { chapter: string; handle: string }[];
  source: "api" | "curated";
};
