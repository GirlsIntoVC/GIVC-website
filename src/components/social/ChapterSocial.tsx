import { getSocialFeed } from "@/lib/social";
import { InstagramEmbed } from "./InstagramEmbed";
import { StoryRail } from "./StoryRail";

export async function ChapterSocial() {
  const feed = await getSocialFeed();
  return (
    <>
      {feed.source === "demo" && (
        <p className="mt-4 inline-block rounded-md border-2 border-dashed border-[#d97706] bg-[#fef3c7] px-3 py-1.5 text-xs font-semibold text-[#78350f]">
          DEMO: sample stories and posts until chapters connect their Instagram accounts
        </p>
      )}
      <StoryRail accounts={feed.accounts} />

      <h3 className="mt-12 font-display text-2xl text-navy">Latest posts</h3>
      {feed.posts.some((p) => p.mediaUrl) ? (
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {feed.posts.map((p) => (
            <a key={p.id} href={p.permalink} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden rounded-md bg-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.mediaUrl} alt={p.caption ? p.caption.slice(0, 120) : `Post by @${p.handle}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
                @{p.handle}
              </span>
            </a>
          ))}
        </div>
      ) : (
        <div className="mt-5 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {feed.posts.map((p) => (
            <InstagramEmbed key={p.id} url={p.permalink} />
          ))}
        </div>
      )}
    </>
  );
}

export function ChapterSocialSkeleton() {
  return (
    <div className="mt-8 flex gap-5">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="h-[72px] w-[72px] animate-pulse rounded-full bg-soft/60" />
      ))}
    </div>
  );
}
