export type SocialPost = {
  id: string;
  chapter: string;
  handle?: string;
  /** Public Instagram URL (post or reel). */
  permalink: string;
  kind: "post" | "reel";
  caption?: string;
  /** Image (or video thumbnail). Present for API and demo posts; curated posts use the official embed instead. */
  mediaUrl?: string;
  timestamp?: string;
};

/** A live story (Instagram only returns stories for 24 hours). */
export type SocialStory = {
  id: string;
  mediaUrl?: string;
  timestamp?: string;
};

/** One profile in the story row. `stories` empty = grey ring (nothing new). */
export type StoryAccount = {
  chapter: string;
  /** Short name under the ring, e.g. "UCLA" */
  label: string;
  handle: string;
  avatarUrl?: string;
  stories: SocialStory[];
};

export type SocialFeed = {
  accounts: StoryAccount[];
  posts: SocialPost[];
  /** api = live from Instagram; demo = sample data for the meeting; curated = hand-picked post URLs only */
  source: "api" | "demo" | "curated";
};
