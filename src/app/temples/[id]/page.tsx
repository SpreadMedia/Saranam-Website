import { ViewTransition } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { EventCard } from "@/components/cards";
import { ShareButtons } from "@/components/ShareButtons";
import { JsonLd, PageHeader, VerifiedBadge } from "@/components/ui";
import { features } from "@/config/site";
import { getTemple, getTemples, getUpcomingEvents } from "@/lib/api";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return features.templeDirectory ? (await getTemples()).map((t) => ({ id: t.id })) : [];
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const t = await getTemple(id);
  if (!t) return {};
  return pageMetadata({ title: t.name, description: t.description, path: `/temples/${id}`, image: t.photo });
}

export default async function TempleProfile({ params }: Props) {
  if (!features.templeDirectory) notFound();
  const { id } = await params;
  const temple = await getTemple(id);
  if (!temple) notFound();
  const events = await getUpcomingEvents({ organiserRef: temple.id });
  const path = `/temples/${id}`;
  const mapsQuery = temple.geo ? `${temple.geo.lat},${temple.geo.lng}` : `${temple.name}, ${temple.address}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;
  const embed = `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=14&output=embed`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": ["Place", "HinduTemple"],
          name: temple.name,
          description: temple.description,
          address: { "@type": "PostalAddress", streetAddress: temple.address, addressLocality: temple.city, addressRegion: temple.state, addressCountry: "IN" },
          ...(temple.geo && { geo: { "@type": "GeoCoordinates", latitude: temple.geo.lat, longitude: temple.geo.lng } }),
          url: absoluteUrl(path),
          ...(temple.photo && { image: absoluteUrl(temple.photo) }),
        }}
      />
      <PageHeader
        eyebrow={temple.deity}
        title={temple.name}
        crumbs={[
          { name: "Temples", href: "/temples" },
          { name: temple.name, href: path },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 text-ivory/80">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" aria-hidden /> {temple.city}, {temple.state}
          </span>
          {temple.verified && <VerifiedBadge />}
        </div>
      </PageHeader>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_22rem]">
        <div className="max-w-3xl">
          {temple.photo && (
            <figure className="mb-10">
              <ViewTransition name={`temple-photo-${temple.id}`} share="morph" default="none">
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={temple.photo}
                    alt={temple.name}
                    fill
                    priority
                    sizes="(min-width: 1024px) 48rem, 100vw"
                    className="temple-photo object-cover"
                  />
                </div>
              </ViewTransition>
              {temple.photoCredit && (
                <figcaption className="mt-2 text-xs text-ink-soft">
                  Photo:{" "}
                  <a href={temple.photoCredit.source} target="_blank" rel="noopener noreferrer" className="underline">
                    {temple.photoCredit.author}
                  </a>
                  , via Wikimedia Commons, licensed under{" "}
                  <a href={temple.photoCredit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">
                    {temple.photoCredit.license}
                  </a>
                  .
                </figcaption>
              )}
            </figure>
          )}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-maroon-deep">About the temple</h2>
            <p className="prose-devotional mt-3">{temple.description}</p>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Location</h2>
            <p className="mt-2 text-ink-soft">{temple.address}</p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-line">
              <iframe
                title={`Map showing ${temple.name}`}
                src={embed}
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4">
              <Navigation className="h-4 w-4" aria-hidden /> Get directions
            </a>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Upcoming public events</h2>
            {events.length ? (
              <div className="mt-4 grid gap-4">
                {events.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            ) : (
              <p className="mt-3 text-ink-soft">No upcoming public events.</p>
            )}
          </section>

          <div className="mt-10 border-t border-line pt-6">
            <ShareButtons title={temple.name} url={absoluteUrl(path)} />
          </div>
        </div>

        <aside className="space-y-5">
          {temple.timings && temple.timings.length > 0 && (
            <div className="card p-6">
              <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-maroon-deep">
                <Clock className="h-5 w-5 text-saffron" aria-hidden /> Timings
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                {temple.timings.map((t) => (
                  <div key={t.label}>
                    <dt className="font-semibold text-ink">{t.label}</dt>
                    <dd className="text-ink-soft">{t.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-ink-soft">Timings may change on festival days. Confirm with the temple before visiting.</p>
            </div>
          )}
          {temple.contact && (
            <div className="card p-6 text-sm">
              <h2 className="font-serif text-lg font-semibold text-maroon-deep">Contact</h2>
              <ul className="mt-3 space-y-2">
                {temple.contact.phone && (
                  <li className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-saffron" aria-hidden />
                    <a href={`tel:${temple.contact.phone}`} className="text-maroon underline">
                      {temple.contact.phone}
                    </a>
                  </li>
                )}
                {temple.contact.email && (
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-saffron" aria-hidden />
                    <a href={`mailto:${temple.contact.email}`} className="text-maroon underline">
                      {temple.contact.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
          {!temple.verified && (
            <p className="rounded-2xl border border-line p-5 text-sm leading-6 text-ink-soft">
              This is an informational listing. The temple has not completed SARANAM verification.
            </p>
          )}
        </aside>
      </div>
    </>
  );
}
