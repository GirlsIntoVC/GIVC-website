import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { EVENTS_TAG } from "@/lib/events";
import { SOCIAL_TAG } from "@/lib/social";

/**
 * Webhook to refresh cached events/social content immediately.
 * Point a Notion database automation ("Send webhook" when Site status changes)
 * at: POST https://<site>/api/revalidate?secret=REVALIDATE_SECRET
 */
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret") ?? req.headers.get("x-revalidate-secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  revalidateTag(EVENTS_TAG, "max");
  revalidateTag(SOCIAL_TAG, "max");
  return NextResponse.json({ ok: true, revalidated: [EVENTS_TAG, SOCIAL_TAG] });
}
