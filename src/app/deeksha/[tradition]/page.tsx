import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ContentCard, EventCard, GuruCard, TempleCard } from "@/components/cards";
import { GuruDisclaimer, PageHeader, SectionHeading, TraditionCard } from "@/components/ui";
import { features } from "@/config/site";
import { getContent, getDeekshaPages, getFaqs, getGurus, getTemples, getTradition, getTraditions, getUpcomingEvents } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ tradition: string }> };

export async function generateStaticParams() {
  const all = await getTraditions();
  return all.filter((t) => t.status === "active").map((t) => ({ tradition: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { tradition } = await params;
  const t = await getTradition(tradition);
  if (!t || t.status !== "active") return {};
  return pageMetadata({ title: `${t.name}: Niyamalu, Rituals and Chants`, description: t.summary, path: `/deeksha/${t.slug}` });
}

export default async function TraditionPage({ params }: Props) {
  const { tradition } = await params;
  const t = await getTradition(tradition);
  if (!t || t.status !== "active") notFound();

  const [pages, content, faqs, gurus, temples, events, all] = await Promise.all([
    getDeekshaPages(t.slug),
    getContent({ tradition: t.slug }),
    t.faqCategory ? getFaqs(t.faqCategory) : [],
    features.guruDirectory ? getGurus({ tradition: t.slug }) : [],
    features.templeDirectory ? getTemples({ tradition: t.slug }) : [],
    features.events ? getUpcomingEvents({ tradition: t.slug }) : [],
    getTraditions(),
  ]);
  const others = all.filter((o) => o.status === "active" && o.slug !== t.slug);
  const facts = [
    ["Deity", t.deity],
    ["Duration", t.duration],
    ["Attire", t.attire],
    ["Holy days", t.holyDays],
    ["Completion", t.culmination],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <>
      <PageHeader
        eyebrow={`Deeksha · ${t.deity}`}
        title={t.name}
        description={t.summary}
        crumbs={[
          { name: "Deeksha", href: "/traditions" },
          { name: t.name, href: `/deeksha/${t.slug}` },
        ]}
      >
        {pages[0] && (
          <Link href={`/deeksha/${t.slug}/${pages[0].slug}`} className="btn-gold">
            Start here: {pages[0].title} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </PageHeader>

      <div className="container-page py-16">
        <section>
          {t.greeting && <p className="font-serif text-2xl text-maroon italic">“{t.greeting}”</p>}
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(([k, v]) => (
              <div key={k} className="card p-4">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1 text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-10">
          <GuruDisclaimer />
        </div>

        <h2 className="mt-14 font-serif text-3xl font-semibold text-maroon-deep">{t.name} guide</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/deeksha/${t.slug}/${p.slug}`} className="card group flex h-full flex-col p-6">
                <span className="font-serif text-sm font-semibold text-gold">Part {i + 1}</span>
                <span className="mt-2 font-serif text-xl font-semibold text-maroon-deep group-hover:text-maroon">{p.title}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-ink-soft">{p.summary}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-maroon">
                  Read <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ol>

        {content.length > 0 && (
          <section className="mt-20">
            <SectionHeading
              eyebrow="Devotional knowledge"
              title="Chants and slokas"
              action={{ label: "Open the library", href: `/devotional-knowledge?tradition=${t.slug}` }}
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {content.slice(0, 3).map((c) => (
                <ContentCard key={c.slug} item={c} />
              ))}
            </div>
          </section>
        )}

        {gurus.length > 0 && (
          <section className="mt-20">
            <SectionHeading eyebrow="Guru Swamies" title={`Gurus for ${t.name}`} action={{ label: "All Guru Swamies", href: `/gurus?tradition=${t.slug}` }} />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gurus.slice(0, 3).map((g) => (
                <GuruCard key={g.id} guru={g} />
              ))}
            </div>
          </section>
        )}

        {temples.length > 0 && (
          <section className="mt-20">
            <SectionHeading eyebrow="Temples" title="Temples" action={{ label: "All temples", href: `/temples?tradition=${t.slug}` }} />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {temples.slice(0, 3).map((x) => (
                <TempleCard key={x.id} temple={x} />
              ))}
            </div>
          </section>
        )}

        {events.length > 0 && (
          <section className="mt-20">
            <SectionHeading eyebrow="Events" title="Upcoming events" action={{ label: "All events", href: `/events?tradition=${t.slug}` }} />
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {events.slice(0, 4).map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section className="mt-20">
            <SectionHeading eyebrow="Questions" title="Common questions" action={{ label: "All FAQs", href: `/faq?category=${t.faqCategory}` }} />
            <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white/70">
              {faqs.map((f) => (
                <details key={f.id} className="p-5">
                  <summary className="cursor-pointer font-serif text-lg font-semibold text-maroon-deep">{f.question}</summary>
                  <p className="mt-3 leading-7 text-ink-soft">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="mt-20">
          <SectionHeading eyebrow="More traditions" title="Other Deeksha traditions" action={{ label: "All traditions", href: "/traditions" }} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 3).map((o) => (
              <TraditionCard key={o.slug} t={o} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
