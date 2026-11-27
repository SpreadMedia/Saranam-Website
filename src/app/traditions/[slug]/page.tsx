import { notFound, permanentRedirect } from "next/navigation";
import { getTradition } from "@/lib/api";

// /traditions/{slug} (spec §7.4) resolves to the tradition's Deeksha landing page
// once that tradition is activated. Planned traditions are not published.
export default async function TraditionRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = await getTradition(slug);
  if (!t || t.status !== "active") notFound();
  permanentRedirect(`/deeksha/${t.slug}`);
}
