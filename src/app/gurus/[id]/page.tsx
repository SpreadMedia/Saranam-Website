import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { EventCard } from "@/components/cards";
import { ShareButtons } from "@/components/ShareButtons";
import { Initials, JsonLd, PageHeader, VerifiedBadge } from "@/components/ui";
import { features } from "@/config/site";
import { getGuru, getGurus, getTradition, getUpcomingEvents } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return features.guruDirectory ? (await getGurus()).map((g) => ({ id: g.id })) : [];
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const g = await getGuru(id);
  if (!g) return {};
  return pageMetadata({
    title: `${g.name}, ${g.city}`,
    description: g.introduction,
    path: `/gurus/${id}`,
  });
}

export default async function GuruProfile({ params }: Props) {
  if (!features.guruDirectory) notFound();
  const { id } = await params;
  const guru = await getGuru(id);
  if (!guru) notFound();
  const [events, traditions] = await Promise.all([
    getUpcomingEvents({ organiserRef: guru.id }),
    Promise.all(guru.traditions.map((t) => getTradition(t))),
  ]);
  const path = `/gurus/${id}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: guru.name,
          description: guru.introduction,
          address: { "@type": "PostalAddress", addressLocality: guru.city, addressRegion: guru.state, addressCountry: "IN" },
          url: absoluteUrl(path),
        }}
      />
      <PageHeader
        eyebrow="Guru Swamy"
        title={guru.name}
        crumbs={[
          { name: "Guru Swamies", href: "/gurus" },
          { name: guru.name, href: path },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 text-ivory/80">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" aria-hidden /> {guru.city}, {guru.state}
          </span>
          {guru.verified && <VerifiedBadge />}
        </div>
      </PageHeader>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_20rem]">
        <div className="max-w-3xl">
          <div className="flex items-center gap-5">
            <Initials name={guru.name} className="h-24 w-24 text-3xl" />
            <div>
              <p className="text-sm text-ink-soft">Traditions</p>
              <p className="font-serif text-lg font-semibold text-maroon-deep">
                {traditions.map((t) => t?.name).filter(Boolean).join(", ")}
              </p>
              {guru.yearsOfDeeksha && <p className="text-sm text-ink-soft">{guru.yearsOfDeeksha} years of Deeksha</p>}
            </div>
          </div>
          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Introduction</h2>
            <p className="prose-devotional mt-3">{guru.introduction}</p>
          </section>

          {guru.announcements && guru.announcements.length > 0 && (
            <section className="mt-10">
              <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Public announcements</h2>
              <ul className="mt-4 space-y-4">
                {guru.announcements.map((a) => (
                  <li key={a.title} className="card p-5">
                    <time dateTime={a.date} className="text-xs font-semibold text-saffron uppercase">
                      {formatDate(a.date)}
                    </time>
                    <h3 className="mt-1 font-semibold text-maroon-deep">{a.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-soft">{a.body}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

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
            <ShareButtons title={guru.name} url={absoluteUrl(path)} />
          </div>
        </div>

        <aside className="space-y-5">
          <div className="card p-6">
            <h2 className="font-serif text-lg font-semibold text-maroon-deep">Connect with this Guru Swamy</h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              To ask about Mala Dharanam or join this Guru Swamy&apos;s group, use the SARANAM Devotee App. Contact details are
              never published on the website.
            </p>
            <Link href="/apps/devotee" className="btn-primary mt-4 w-full">
              Get the Devotee App
            </Link>
          </div>
          <div className="rounded-2xl border border-line p-6 text-sm leading-6 text-ink-soft">
            <p className="font-semibold text-ink">About verification</p>
            <p className="mt-1">
              The verified badge means this Guru Swamy completed SARANAM&apos;s verification process. It is not a ranking.{" "}
              <Link href="/faq?category=guru-swamies" className="text-maroon underline">
                Learn more
              </Link>
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
