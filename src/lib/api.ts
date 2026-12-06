import "server-only";
import type {
  Announcement,
  ContentCategory,
  ContentItem,
  DeekshaPage,
  DevotionalEvent,
  JapaMantra,
  Faq,
  Guru,
  SearchResult,
  Service,
  StaticPage,
  Temple,
  Tradition,
} from "./types";
import { contentItems } from "./mock/content";
import { deekshaPages, traditions } from "./mock/deeksha";
import { events, gurus, temples } from "./mock/directory";
import { japaMantras } from "./mock/japa";
import { announcements, faqCategories, faqs, services, staticPages } from "./mock/general";

// Data access for the public website.
//
// When SARANAM_API_URL is set, every call goes to the shared SARANAM public API
// (/api/v1/public/*) and is cached with a short revalidation window plus a tag,
// so the CMS can purge it on publish/unpublish via /api/revalidate.
// Without it, the site renders bundled sample data and shows a preview notice.

const API_URL = process.env.SARANAM_API_URL?.replace(/\/$/, "");
export const usingSampleData = !API_URL;

const REVALIDATE_SECONDS = 300;

async function get<T>(path: string, tags: string[], fallback: () => T): Promise<T> {
  if (!API_URL) return fallback();
  const res = await fetch(`${API_URL}/api/v1/public${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: ["public", ...tags] },
  });
  if (res.status === 404) return null as T;
  if (!res.ok) throw new Error(`SARANAM API ${path} failed with ${res.status}`);
  return (await res.json()) as T;
}

const byDate = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

// Traditions
export const getTraditions = () => get<Tradition[]>("/traditions", ["traditions"], () => traditions);
export const getTradition = (slug: string) =>
  get<Tradition | null>(`/traditions/${slug}`, ["traditions"], () => traditions.find((t) => t.slug === slug) ?? null);

// Display name for a tradition slug, for compact labels on cards. Uses the
// bundled tradition list, whose slugs match the CMS tradition master data.
export const traditionLabel = (slug: string) => traditions.find((t) => t.slug === slug)?.name ?? slug;

// Deeksha
export const getDeekshaPages = (tradition: string) =>
  get<DeekshaPage[]>(`/deeksha?tradition=${tradition}`, ["deeksha"], () =>
    deekshaPages.filter((p) => p.tradition === tradition).sort((a, b) => a.order - b.order),
  );
export const getDeekshaPage = (tradition: string, slug: string) =>
  get<DeekshaPage | null>(`/deeksha/${slug}?tradition=${tradition}`, ["deeksha"], () =>
    deekshaPages.find((p) => p.tradition === tradition && p.slug === slug) ?? null,
  );

// Devotional content
export const contentCategoryLabels: Record<ContentCategory, string> = {
  chants: "Chants",
  slokas: "Slokas",
  bhajans: "Bhajans",
  keerthanas: "Keerthanas",
  "saranu-gosha": "Saranu Gosha",
  prayers: "Devotional Prayers",
  "ritual-explanations": "Ritual Explanations",
  articles: "Spiritual Articles",
};

export type ContentFilters = { q?: string; category?: string; tradition?: string; language?: string };

export async function getContent(filters: ContentFilters = {}) {
  const params = new URLSearchParams(Object.entries(filters).filter(([, v]) => v) as [string, string][]);
  return get<ContentItem[]>(`/content?${params}`, ["content"], () => {
    const q = filters.q?.toLowerCase().trim();
    return contentItems.filter(
      (c) =>
        (!filters.category || c.category === filters.category) &&
        (!filters.tradition || c.tradition === filters.tradition) &&
        (!filters.language || c.language === filters.language) &&
        (!q ||
          [c.title, c.summary, c.attribution.author ?? "", ...(c.keywords ?? [])].some((s) =>
            s.toLowerCase().includes(q),
          )),
    );
  });
}
export const getContentItem = (slug: string) =>
  get<ContentItem | null>(`/content/${slug}`, ["content"], () => contentItems.find((c) => c.slug === slug) ?? null);

// Japa mala mantras, in the order the CMS lists them.
export const getJapaMantras = () => get<JapaMantra[]>("/japa", ["japa"], () => japaMantras);

// Gurus
export type DirectoryFilters = { q?: string; city?: string; tradition?: string };

const matches = (q: string | undefined, ...fields: string[]) =>
  !q || fields.some((f) => f.toLowerCase().includes(q.toLowerCase().trim()));

export const getGurus = (f: DirectoryFilters = {}) =>
  get<Guru[]>(`/gurus?${new URLSearchParams(f as Record<string, string>)}`, ["gurus"], () =>
    gurus.filter(
      (g) =>
        g.verified &&
        matches(f.q, g.name, g.city, g.state) &&
        (!f.city || g.city === f.city) &&
        (!f.tradition || g.traditions.includes(f.tradition)),
    ),
  );
export const getGuru = (id: string) =>
  get<Guru | null>(`/gurus/${id}`, ["gurus"], () => gurus.find((g) => g.id === id && g.verified) ?? null);

// Temples
export const getTemples = (f: DirectoryFilters & { deity?: string } = {}) =>
  get<Temple[]>(`/temples?${new URLSearchParams(f as Record<string, string>)}`, ["temples"], () =>
    temples.filter(
      (t) =>
        matches(f.q, t.name, t.city, t.state, t.deity) &&
        (!f.city || t.city === f.city) &&
        (!f.tradition || t.traditions.includes(f.tradition)),
    ),
  );
export const getTemple = (id: string) =>
  get<Temple | null>(`/temples/${id}`, ["temples"], () => temples.find((t) => t.id === id) ?? null);

// Events: only published events that have not yet ended are "upcoming".
export const eventCategoryLabels: Record<string, string> = {
  "padi-puja": "Padi Puja",
  bhajans: "Bhajans",
  satsang: "Satsang",
  biksha: "Biksha",
  annadhanam: "Annadhanam",
  vratham: "Vratham",
  "temple-festival": "Temple Festival",
  pilgrimage: "Pilgrimage",
  other: "Other",
};

export function isUpcoming(e: DevotionalEvent, now = new Date()) {
  return e.status === "published" && new Date(e.endsAt ?? e.startsAt) >= now;
}

export async function getUpcomingEvents(f: { category?: string; city?: string; organiserRef?: string; tradition?: string } = {}) {
  const list = await get<DevotionalEvent[]>(
    `/events?${new URLSearchParams({ upcoming: "true", ...f } as Record<string, string>)}`,
    ["events"],
    () => events,
  );
  return list
    .filter(
      (e) =>
        isUpcoming(e) &&
        (!f.category || e.category === f.category) &&
        (!f.city || e.city === f.city) &&
        (!f.tradition || e.tradition === f.tradition) &&
        (!f.organiserRef || e.organiser.refId === f.organiserRef),
    )
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}
export const getEvent = (id: string) =>
  get<DevotionalEvent | null>(`/events/${id}`, ["events"], () => events.find((e) => e.id === id) ?? null);

// Services
export const getServices = () => get<Service[]>("/services", ["services"], () => services);
export const getService = (slug: string) =>
  get<Service | null>(`/services/${slug}`, ["services"], () => services.find((s) => s.slug === slug) ?? null);

// FAQs
export const getFaqCategories = () => get("/faqs/categories", ["faqs"], () => faqCategories);
export const getFaqs = (category?: string) =>
  get<Faq[]>(`/faqs${category ? `?category=${category}` : ""}`, ["faqs"], () =>
    faqs.filter((f) => !category || f.category === category),
  );

// Announcements and static pages
export const getAnnouncements = () =>
  get<Announcement[]>("/announcements", ["announcements"], () => [...announcements].sort(byDate));
export const getStaticPages = () => get<StaticPage[]>("/pages", ["pages"], () => staticPages);
export const getStaticPage = (slug: string) =>
  get<StaticPage | null>(`/pages/${slug}`, ["pages"], () => staticPages.find((p) => p.slug === slug) ?? null);

// Search across all public data.
export async function search(q: string, type?: string): Promise<SearchResult[]> {
  const query = q.trim();
  if (!query) return [];
  if (API_URL) {
    return get<SearchResult[]>(`/search?${new URLSearchParams({ q: query, ...(type ? { type } : {}) })}`, ["search"], () => []);
  }
  const [content, gurusList, templesList, eventsList, faqList, serviceList] = await Promise.all([
    getContent({ q: query }),
    getGurus({ q: query }),
    getTemples({ q: query }),
    getUpcomingEvents(),
    getFaqs(),
    getServices(),
  ]);
  const has = (...s: string[]) => matches(query, ...s);
  const deeksha = deekshaPages.filter((p) => has(p.title, p.summary, ...p.sections.map((s) => s.heading)));
  const results: SearchResult[] = [
    ...deeksha.map((p) => ({ type: "deeksha" as const, title: p.title, href: `/deeksha/${p.tradition}/${p.slug}`, excerpt: p.summary })),
    ...content.map((c) => ({ type: "content" as const, title: c.title, href: `/devotional-knowledge/${c.slug}`, excerpt: c.summary })),
    ...faqList.filter((f) => has(f.question, f.answer)).map((f) => ({ type: "faq" as const, title: f.question, href: `/faq?category=${f.category}#${f.id}`, excerpt: f.answer })),
    ...gurusList.map((g) => ({ type: "guru" as const, title: g.name, href: `/gurus/${g.id}`, excerpt: `${g.city}, ${g.state}` })),
    ...templesList.map((t) => ({ type: "temple" as const, title: t.name, href: `/temples/${t.id}`, excerpt: `${t.deity} · ${t.city}` })),
    ...eventsList.filter((e) => has(e.title, e.city, e.description)).map((e) => ({ type: "event" as const, title: e.title, href: `/events/${e.id}`, excerpt: `${e.city} · ${e.organiser.name}` })),
    ...serviceList.filter((s) => has(s.name, s.summary)).map((s) => ({ type: "service" as const, title: s.name, href: `/services/${s.slug}`, excerpt: s.summary })),
  ];
  return type ? results.filter((r) => r.type === type) : results;
}
