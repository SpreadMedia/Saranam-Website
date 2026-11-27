import Link from "next/link";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/cards";
import { EmptyState, PageHeader } from "@/components/ui";
import { features } from "@/config/site";
import { eventCategoryLabels, getTraditions, getUpcomingEvents } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ category?: string; city?: string; tradition?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const { category, city, tradition } = await searchParams;
  const label = category && eventCategoryLabels[category];
  return pageMetadata({
    title: label ? `${label} events` : "Upcoming Devotional Events",
    description: "Padi Pujas, bhajans, satsangs, annadhanam and temple festivals near you.",
    path: label ? `/events?category=${category}` : "/events",
    noindex: Boolean(city || tradition || (category && !label)),
  });
}

export default async function EventsPage({ searchParams }: Props) {
  if (!features.events) notFound();
  const f = await searchParams;
  const [events, all, traditions] = await Promise.all([getUpcomingEvents(f), getUpcomingEvents(), getTraditions()]);
  const cities = [...new Set(all.map((e) => e.city))].sort();
  const chip = (activeCls: boolean) => `chip whitespace-nowrap ${activeCls ? "border-maroon bg-maroon text-ivory" : "hover:border-maroon"}`;
  const href = (next: { category?: string; city?: string; tradition?: string }) => {
    const p = new URLSearchParams(Object.entries({ ...f, ...next }).filter(([, v]) => v) as [string, string][]);
    return `/events${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Upcoming devotional events"
        description="Padi Pujas, bhajans, satsangs, annadhanam and festivals published by verified Guru Swamies and temples."
        crumbs={[{ name: "Events", href: "/events" }]}
      />
      <div className="container-page py-12">
        <nav aria-label="Event categories" className="-mx-4 overflow-x-auto px-4">
          <ul className="flex gap-2 pb-2">
            <li>
              <Link href={href({ category: "" })} className={chip(!f.category)} aria-current={!f.category ? "page" : undefined}>
                All events
              </Link>
            </li>
            {Object.entries(eventCategoryLabels).map(([slug, label]) => (
              <li key={slug}>
                <Link href={href({ category: slug })} className={chip(f.category === slug)} aria-current={f.category === slug ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Traditions" className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-ink-soft">Tradition:</span>
          <Link href={href({ tradition: "" })} className={chip(!f.tradition)}>
            Any
          </Link>
          {traditions
            .filter((t) => t.status === "active")
            .map((t) => (
              <Link key={t.slug} href={href({ tradition: t.slug })} className={chip(f.tradition === t.slug)}>
                {t.name}
              </Link>
            ))}
        </nav>
        {cities.length > 1 && (
          <nav aria-label="Cities" className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-ink-soft">City:</span>
            <Link href={href({ city: "" })} className={chip(!f.city)}>
              Any
            </Link>
            {cities.map((c) => (
              <Link key={c} href={href({ city: c })} className={chip(f.city === c)}>
                {c}
              </Link>
            ))}
          </nav>
        )}

        {events.length ? (
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState title="No upcoming events here yet">
              Try another category or city, or{" "}
              <Link href="/events" className="font-semibold text-maroon underline">
                view all events
              </Link>
              .
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
