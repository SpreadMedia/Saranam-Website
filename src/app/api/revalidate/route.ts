import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

// Called by the central CMS when public content is published, updated or
// unpublished, so cached pages stop showing it immediately (spec §6.6).
//   POST /api/revalidate  Authorization: Bearer <REVALIDATE_SECRET>
//   { "tags": ["content", "events"] }
const ALLOWED = new Set(["public", "traditions", "deeksha", "content", "japa", "gurus", "temples", "events", "services", "faqs", "announcements", "pages", "search"]);

function authorised(header: string | null) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || !header?.startsWith("Bearer ")) return false;
  const a = Buffer.from(header.slice(7));
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  if (!authorised(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as { tags?: unknown };
  const tags = Array.isArray(body.tags) ? body.tags.filter((t): t is string => typeof t === "string" && ALLOWED.has(t)) : ["public"];
  if (!tags.length) return NextResponse.json({ error: "no valid tags" }, { status: 400 });
  // expire: 0 drops the cached entry immediately, so unpublished content is never served again.
  tags.forEach((t) => revalidateTag(t, { expire: 0 }));
  return NextResponse.json({ revalidated: tags });
}
