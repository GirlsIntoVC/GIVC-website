import { getSocialFeed } from "@/lib/social";
import { InstagramIcon } from "@/components/icons";
import { InstagramEmbed } from "./InstagramEmbed";

export async function ChapterSocial() {
  const feed = await getSocialFeed();
  return (
    <>
      {/* Story rings: real story images when the API gives them (24h only), otherwise a link to the profile */}
      <div className="mt-8 flex gap-5 overflow-x-auto pb-2">
        {feed.stories.map((s) => (
          <a key={s.id} href={`https://www.instagram.com/${s.handle}/`} target="_blank" rel="noopener noreferrer" className="flex w-20 shrink-0 flex-col items-center gap-2 text-center">
            <span className="rounded-full bg-gradient-to-tr from-amber-400 via-hot to-fuchsia-600 p-[3px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.mediaUrl} alt={`${s.chapter} story`} className="h-16 w-16 rounded-full border-2 border-white object-cover" />
            </span>
            <span className="line-clamp-1 text-xs font-medium text-navy">{s.chapter}</span>
          </a>
        ))}
        {feed.storyLinks
          .filter((l) => !feed.stories.some((s) => s.handle === l.handle))
          .map((l) => (
            <a key={l.handle} href={`https://www.instagram.com/${l.handle}/`} target="_blank" rel="noopener noreferrer" className="flex w-20 shrink-0 flex-col items-center gap-2 text-center" title={`@${l.handle} on Instagram`}>
              <span className="rounded-full bg-gradient-to-tr from-amber-400 via-hot to-fuchsia-600 p-[3px]">
                <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-white bg-soft text-hot">
                  <InstagramIcon className="h-6 w-6" />
                </span>
              </span>
              <span className="line-clamp-1 text-xs font-medium text-navy">{l.chapter}</span>
            </a>
          ))}
      </div>

      <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {feed.posts.map((p) => (
          <div key={p.id}>
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-hot">{p.chapter}</div>
            <InstagramEmbed url={p.permalink} />
          </div>
        ))}
      </div>
    </>
  );
}

export function ChapterSocialSkeleton() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-96 animate-pulse rounded-2xl bg-soft/60" />
      ))}
    </div>
  );
}
