import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, MapPin, Ticket, UserRound } from "lucide-react";
import { ShareButtons } from "@/components/ShareButtons";
import { JsonLd, Notice, PageHeader } from "@/components/ui";
import { features, site } from "@/config/site";
import { eventCategoryLabels, getEvent, isUpcoming } from "@/lib/api";
import { formatEventWhen } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const e = await getEvent(id);
  if (!e || e.status !== "published") return {};
  return pageMetadata({
    title: `${e.title}, ${e.city}`,
    description: e.description,
    path: `/events/${id}`,
    noindex: !isUpcoming(e),
  });
}

export default async function EventPage({ params }: Props) {
  if (!features.events) notFound();
  const { id } = await params;
  const event = await getEvent(id);
  // Cancelled and unpublished events are never shown.
  if (!event || event.status !== "published") notFound();
  const past = !isUpcoming(event);
  const path = `/events/${id}`;
  const organiserHref =
    event.organiser.type === "guru" && event.organiser.refId
      ? `/gurus/${event.organiser.refId}`
      : event.organiser.type === "temple" && event.organiser.refId
        ? `/temples/${event.organiser.refId}`
        : undefined;
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${toCal(event.startsAt)}/${toCal(event.endsAt ?? event.startsAt)}&location=${encodeURIComponent(`${event.venue}, ${event.city}`)}&details=${encodeURIComponent(absoluteUrl(path))}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          description: event.description,
          startDate: event.startsAt,
          ...(event.endsAt && { endDate: event.endsAt }),
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: event.venue, address: { "@type": "PostalAddress", addressLocality: event.city, addressCountry: "IN" } },
          organizer: { "@type": event.organiser.type === "guru" ? "Person" : "Organization", name: event.organiser.name },
          isAccessibleForFree: true,
          url: absoluteUrl(path),
        }}
      />
      <PageHeader
        eyebrow={eventCategoryLabels[event.category]}
        title={event.title}
        crumbs={[
          { name: "Events", href: "/events" },
          { name: event.title, href: path },
        ]}
      />
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_22rem]">
        <div className="max-w-3xl">
          {past && (
            <div className="mb-8">
              <Notice title="This event has ended">
                <Link href="/events" className="underline">
                  See upcoming events
                </Link>
              </Notice>
            </div>
          )}
          <h2 className="font-serif text-2xl font-semibold text-maroon-deep">About this event</h2>
          <p className="prose-devotional mt-3">{event.description}</p>
          <div className="mt-10 border-t border-line pt-6">
            <p className="mb-3 text-sm font-semibold text-ink-soft">Invite fellow Swamies</p>
            <ShareButtons title={event.title} url={absoluteUrl(path)} />
          </div>
        </div>

        <aside className="space-y-5">
          <div className="card p-6">
            <dl className="space-y-4 text-sm">
              <div className="flex gap-3">
                <CalendarDays className="h-5 w-5 shrink-0 text-saffron" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">When</dt>
                  <dd className="text-ink-soft">{formatEventWhen(event.startsAt, event.endsAt)}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-saffron" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">Where</dt>
                  <dd className="text-ink-soft">
                    {event.venue}, {event.city}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <UserRound className="h-5 w-5 shrink-0 text-saffron" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">Organiser</dt>
                  <dd>
                    {organiserHref ? (
                      <Link href={organiserHref} className="text-maroon underline">
                        {event.organiser.name}
                      </Link>
                    ) : (
                      <span className="text-ink-soft">{event.organiser.name}</span>
                    )}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Ticket className="h-5 w-5 shrink-0 text-saffron" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">Registration</dt>
                  <dd className="text-ink-soft">
                    {event.registration?.required ? (event.registration.note ?? "Required") : "Not required. All are welcome."}
                  </dd>
                </div>
              </div>
            </dl>
            {!past && (
              <div className="mt-6 grid gap-2">
                {event.registration?.required && (
                  <Link href={site.apps.devotee || "/apps/devotee"} className="btn-primary">
                    Register in the Devotee App
                  </Link>
                )}
                <a href={calUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Clock className="h-4 w-4" aria-hidden /> Add to calendar
                </a>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

function toCal(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
