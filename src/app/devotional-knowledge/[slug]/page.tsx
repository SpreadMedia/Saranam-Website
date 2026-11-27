import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentCard } from "@/components/cards";
import { ReadingControls } from "@/components/ReadingControls";
import { ShareButtons } from "@/components/ShareButtons";
import { GuruDisclaimer, JsonLd, Notice, PageHeader } from "@/components/ui";
import { site } from "@/config/site";
import { contentCategoryLabels, getContent, getContentItem, getTradition } from "@/lib/api";
import { formatDate, languageNames } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getContentItem(slug);
  if (!item) return {};
  return pageMetadata({
    title: `${item.title}: ${contentCategoryLabels[item.category]}`,
    description: item.summary,
    path: `/devotional-knowledge/${slug}`,
    type: "article",
  });
}

export default async function ContentPage({ params }: Props) {
  const { slug } = await params;
  const item = await getContentItem(slug);
  if (!item) notFound();
  const [tradition, related] = await Promise.all([getTradition(item.tradition), getContent({ tradition: item.tradition })]);
  const path = `/devotional-knowledge/${slug}`;
  const label = contentCategoryLabels[item.category];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: item.title,
          description: item.summary,
          articleSection: label,
          inLanguage: item.language,
          dateModified: item.attribution.updatedAt,
          keywords: item.keywords?.join(", "),
          mainEntityOfPage: absoluteUrl(path),
          author: item.attribution.author
            ? { "@type": "Person", name: item.attribution.author }
            : { "@type": "Organization", name: site.name },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <PageHeader
        eyebrow={`${label} · ${tradition?.name ?? ""}`}
        title={item.title}
        description={item.summary}
        crumbs={[
          { name: "Devotional Knowledge", href: "/devotional-knowledge" },
          { name: label, href: `/devotional-knowledge?category=${item.category}` },
          { name: item.title, href: path },
        ]}
      />

      <div className="container-page py-12">
        <article className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-soft">
              <div>
                <dt className="inline">Language: </dt>
                <dd className="inline font-medium text-ink">{languageNames[item.language]}</dd>
              </div>
              {item.attribution.author && (
                <div>
                  <dt className="inline">Author: </dt>
                  <dd className="inline font-medium text-ink">{item.attribution.author}</dd>
                </div>
              )}
              <div>
                <dt className="inline">Source: </dt>
                <dd className="inline font-medium text-ink">{item.attribution.source}</dd>
              </div>
              <div>
                <dt className="inline">Updated: </dt>
                <dd className="inline font-medium text-ink">
                  <time dateTime={item.attribution.updatedAt}>{formatDate(item.attribution.updatedAt)}</time>
                </dd>
              </div>
            </dl>
            <ReadingControls />
          </div>

          {item.spiritualContext && (
            <section className="mt-8">
              <h2 className="eyebrow">Spiritual context</h2>
              <p className="prose-devotional mt-2">{item.spiritualContext}</p>
            </section>
          )}

          {item.rightsPending && (
            <div className="mt-8">
              <Notice title="Lyrics coming soon">
                The lyrics and recording will be published once the usage rights are confirmed.
              </Notice>
            </div>
          )}

          {item.verses?.map((v, i) => (
            <section key={i} className="mt-10 rounded-3xl border border-line bg-white/70 p-6 sm:p-8" aria-label={`Verse ${i + 1}`}>
              {v.original && (
                <div>
                  <h3 className="eyebrow">Original text{v.script ? ` · ${v.script}` : ""}</h3>
                  <p className="verse mt-3" lang={v.script === "Telugu" ? "te" : "sa"}>
                    {v.original}
                  </p>
                </div>
              )}
              {v.transliteration && (
                <div className={v.original ? "mt-6 border-t border-line pt-6" : ""}>
                  <h3 className="eyebrow">Transliteration</h3>
                  <p className="verse mt-3 text-ink">{v.transliteration}</p>
                </div>
              )}
              {v.wordMeaning && (
                <div className="mt-6 border-t border-line pt-6">
                  <h3 className="eyebrow">Word by word</h3>
                  <dl className="prose-devotional mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
                    {v.wordMeaning.map((w) => (
                      <div key={w.word} className="contents">
                        <dt className="font-semibold text-maroon-deep">{w.word}</dt>
                        <dd className="text-ink-soft">{w.meaning}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {v.meaning && (
                <div className="mt-6 border-t border-line pt-6">
                  <h3 className="eyebrow">Meaning</h3>
                  <p className="prose-devotional mt-3">{v.meaning}</p>
                </div>
              )}
            </section>
          ))}

          {item.body && (
            <div className="prose-devotional mt-8">
              {item.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          )}

          <div className="mt-10">
            <GuruDisclaimer />
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <p className="mb-3 text-sm font-semibold text-ink-soft">Share</p>
            <ShareButtons title={item.title} url={absoluteUrl(path)} />
          </div>

          <p className="mt-6 text-sm text-ink-soft">
            Spotted an error?{" "}
            <Link href={`/contact?category=content-correction&page=${encodeURIComponent(path)}`} className="font-semibold text-maroon underline">
              Suggest a correction
            </Link>
          </p>
        </article>

        {related.filter((r) => r.slug !== slug).length > 0 && (
          <section className="mt-20">
            <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Related</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related
                .filter((r) => r.slug !== slug)
                .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
                .slice(0, 3)
                .map((r) => (
                  <ContentCard key={r.slug} item={r} />
                ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
