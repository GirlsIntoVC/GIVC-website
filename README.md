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

### Instagram

Two layers, both optional:

1. **Curated embeds (works today, no keys):** add public post/reel URLs to `src/content/social.ts`. They render with Instagram's official embed.
2. **Automatic per-chapter feeds:** each chapter account must be an Instagram *Professional* (Business/Creator) account that authorizes a GIVC Meta app (Instagram API with Instagram Login). Put the long-lived tokens in `INSTAGRAM_ACCOUNTS` (see `.env.example`). Tokens last 60 days and must be refreshed.

**Stories can't be embedded.** Instagram has no official story embed. The site shows story rings that link to each chapter's profile, and, when an account token is configured, shows that account's live stories (24-hour window only) as images. Put chapter handles in the `instagram` field in `src/content/chapters.ts` to give each chapter a ring.

### Member portal

`src/lib/portal/session.ts` is a **mock** (localStorage). The real auth owner should replace it and keep the `MemberSession` shape (`role: "member" | "executive"`). The exec "review queue" and "chapter health" panels are designed to read the same Notion views later.

## Deploying to Vercel (after approval)

1. Push this repo to GitHub.
2. Vercel → **Add New Project** → import the repo (framework auto-detected as Next.js).
3. Add the env vars above. Deploy.

## Known TODOs carried over from the prototype

- Donate button had no real link (`#TODO-donate-url`). Set `NEXT_PUBLIC_DONATE_URL`.
- "Start a Chapter" linked to `#`. Now emails the team; swap in the application form.
- Leader photos are Unsplash placeholders; team headshots, LinkedIn links and bios are empty.
- Chapter logos, LinkedIn and Instagram handles are empty.
- The prototype listed the Oct 10, 2026 Summit as "upcoming"; it's now in Past Events.
