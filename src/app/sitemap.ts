import type { MetadataRoute } from "next";
import { features } from "@/config/site";
import { getContent, getDeekshaPages, getGurus, getServices, getStaticPages, getTemples, getTraditions, getUpcomingEvents } from "@/lib/api";
import { apps } from "@/lib/apps";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const traditions = (await getTraditions()).filter((t) => t.status === "active");
  const [deeksha, content, gurus, temples, events, services, pages] = await Promise.all([
    Promise.all(traditions.map((t) => getDeekshaPages(t.slug))).then((l) => l.flat()),
    getContent(),
    features.guruDirectory ? getGurus() : [],
    features.templeDirectory ? getTemples() : [],
    features.events ? getUpcomingEvents() : [],
    getServices(),
    getStaticPages(),
  ]);

  const entry = (path: string, lastModified?: string, priority = 0.6): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    ...(lastModified && { lastModified }),
    priority,
  });

  return [
    entry("/", undefined, 1),
    entry("/about-saranam", undefined, 0.8),
    entry("/traditions", undefined, 0.5),
    ...traditions.map((t) => entry(`/deeksha/${t.slug}`, undefined, 0.9)),
    ...deeksha.map((p) => entry(`/deeksha/${p.tradition}/${p.slug}`, p.attribution.updatedAt, 0.8)),
    entry("/devotional-knowledge", undefined, 0.9),
    ...content.map((c) => entry(`/devotional-knowledge/${c.slug}`, c.attribution.updatedAt, 0.8)),
    ...(features.guruDirectory ? [entry("/gurus", undefined, 0.7), entry("/gurus/register", undefined, 0.5)] : []),
    ...gurus.map((g) => entry(`/gurus/${g.id}`)),
    ...(features.templeDirectory ? [entry("/temples", undefined, 0.7), entry("/temples/register", undefined, 0.5)] : []),
    ...temples.map((t) => entry(`/temples/${t.id}`)),
    ...(features.events ? [entry("/events", undefined, 0.7)] : []),
    ...events.map((e) => entry(`/events/${e.id}`, undefined, 0.5)),
    entry("/services", undefined, 0.6),
    ...services.map((s) => entry(`/services/${s.slug}`, undefined, 0.4)),
    entry("/apps", undefined, 0.7),
    ...apps.map((a) => entry(`/apps/${a.slug}`, undefined, 0.6)),
    entry("/faq", undefined, 0.6),
    entry("/announcements", undefined, 0.5),
    entry("/contact", undefined, 0.5),
    entry("/help", undefined, 0.4),
    ...pages.map((p) => entry(`/${p.slug}`, p.updatedAt, 0.3)),
  ];
}
