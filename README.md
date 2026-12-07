# Girls Into VC website

The GIVC site, migrated off Lovable into a standalone Next.js app that we own and can deploy to Vercel.

- All 7 prototype pages (Home, Resources, Programs + detail pages, Events, Team, Chapters, Donate), same copy and design.
- **Member portal prototype** at `/portal` (mock login, Executive vs regular Member views).
- **Events from Notion**: upcoming events come from the chapters' internal Notion Events database.
- **Chapter Instagram**: official Instagram embeds for posts/reels, plus story rings.

Everything works with no credentials: without keys the site uses bundled demo data and shows a small "Demo data" badge.

## Run it locally (for the demo)

Needs Node.js 20.9+ (`node -v`; install from https://nodejs.org if missing).

```bash
cd ~/Sites/givc-website
npm install
npm run import-assets      # one time: copies the prototype's photos/logos into public/assets
npm run build && npm start # production mode, fastest for a demo
# or: npm run dev          # live-reloading while editing
```

Open http://localhost:3000.

`import-assets` reads `givc-lovable-snapshot.json` (saved from the Lovable preview) from this folder or `~/Downloads`. Without it the site still runs, just with blank photos/logos.

### Demo script

1. **Home**: same as Lovable, plus a new "Upcoming events" section fed by Notion.
2. **Events**: chapter filter, "From our chapters" Instagram section, past events archive.
3. **Member login** (top right) → pick *GIVC Member* or *Executive Member*.
   - Member: fellowship progress, opportunities board, resources.
   - Executive: org stats, website event review queue, chapter health, plus the member view.
   - The "Switch to … view" link in the pink banner flips roles instantly.

## Project layout

```
src/app/            pages (one folder per route) + /api/revalidate webhook
src/components/     UI (site chrome, home, events, social, portal, team, chapters)
src/content/        all page copy and lists. Edit text here.
src/lib/events/     Notion events data layer (+ demo fallback)
src/lib/social/     Instagram data layer (curated embeds + optional API)
src/lib/portal/     MOCK session + mock portal data (replace with real auth)
```

## Making the integrations live

Copy `.env.example` to `.env.local` (and later add the same vars in Vercel → Project → Settings → Environment Variables).

### Notion events

The site mirrors the Notion view **"Public Events (v2) - website"** in *GIVC Check In → Events*:
`Site status = Approved`, `Date ≥ today`, `Status ≠ Cancelled`, sorted by date.
Chapter leads log events with the Notion form; the website team flips *Site status* to **Approved**, and it shows up.

1. Create an internal integration at https://www.notion.so/profile/integrations (read-only content access). Copy the secret into `NOTION_TOKEN`.
2. Open the Events database → `•••` → **Connections** → add the integration.
3. Put the Events data source ID in `NOTION_EVENTS_DATA_SOURCE_ID`.
4. Restart. The badge on /events turns green: "Live from the GIVC Notion events database".

Freshness: events are cached for 5 minutes. For instant updates, set `REVALIDATE_SECRET` and add a Notion database automation (when *Site status* changes → **Send webhook**) to `POST https://<your-site>/api/revalidate?secret=<REVALIDATE_SECRET>`.

Fields used: Event, Date, Chapter name, Type, Scope, Description, Place, RSVP link, Posters/Banner/other media (first file becomes the card image).

### Instagram (stories + latest posts, fully automatic, no AI)

The /events page shows an Instagram-style story row (colorful ring = a chapter has a live story, grey ring = nothing new; click a colorful ring to watch) and a grid of the latest posts across chapters.

**How it updates:** the server asks Instagram's official API for each connected chapter's live stories and recent posts, caches the result for 15 minutes, then fetches again. Nobody has to do anything when a chapter posts. For instant refresh, `POST /api/revalidate?secret=...`.

**Right now it shows DEMO data** (yellow "DEMO" label) with a few chapters having stories, so the meeting can see both ring states. It switches to real data as soon as `INSTAGRAM_ACCOUNTS` is set. `SOCIAL_DEMO=off` hides the demo.

**One-time setup to make it real:**
1. Each chapter switches its Instagram to a **Professional account** (Business or Creator). Free, in the Instagram app settings.
2. GIVC creates one **Meta developer app** (developers.facebook.com) with the Instagram product.
3. For **stories**, use *Instagram API with Facebook Login*: each chapter account is linked to a Facebook Page, a chapter admin logs in once, and we store its Instagram user ID and long-lived token (`instagram_basic`, `pages_read_engagement`). Posts-only accounts can use *Instagram API with Instagram Login* instead (no Facebook Page).
4. Add each account to `INSTAGRAM_ACCOUNTS` (see `.env.example`). Tokens last about 60 days, so refresh them on a schedule (a monthly Vercel cron is enough).
5. Live access for accounts outside the app's own team needs Meta **App Review** for those permissions.

Limits from Instagram: stories are only available while live (24 hours), live videos and reshared stories are not returned, and only Professional accounts work. Chapter handles and the ring order come from `src/content/chapters.ts` (handles there are guesses following `girlsintovc.<school>`; verify them).

### Member portal

`src/lib/portal/session.ts` is a **mock** (localStorage). The real auth owner should replace it and keep the `MemberSession` shape (`role: "member" | "executive"`). The exec "review queue" and "chapter health" panels are designed to read the same Notion views later.

## Deploy to Vercel

1. Push this repo to GitHub (`git add -A && git commit -m "..." && git push`).
2. At [vercel.com/new](https://vercel.com/new), sign in with GitHub and import the repo. Vercel detects Next.js; keep the default build settings.
3. Under **Environment Variables**, add what you have (all optional):
   - `SOCIAL_DEMO=off` hides the demo Instagram stories and posts.
   - `NOTION_TOKEN` and `NOTION_EVENTS_DATA_SOURCE_ID` show real events from Notion. Without them the events pages show demo events.
   - `NEXT_PUBLIC_DONATE_URL` points the Donate button at your donation page.
   - `NEXT_PUBLIC_SHOW_PORTAL=true` shows the member portal prototype (hidden by default on deployed sites).
4. Click **Deploy**. Every later `git push` to `main` redeploys automatically.
5. To use girlsintovc.com, add it under **Project → Settings → Domains** and follow the DNS steps Vercel shows.

## Known TODOs carried over from the prototype

- Donate button had no real link (`#TODO-donate-url`). Set `NEXT_PUBLIC_DONATE_URL`.
- "Start a Chapter" linked to `#`. Now emails the team; swap in the application form.
- Leader photos are Unsplash placeholders; team headshots, LinkedIn links and bios are empty.
- Chapter logos, LinkedIn and Instagram handles are empty.
- The prototype listed the Oct 10, 2026 Summit as "upcoming"; it's now in Past Events.
