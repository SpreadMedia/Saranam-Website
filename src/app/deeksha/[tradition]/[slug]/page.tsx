import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ReadingControls } from "@/components/ReadingControls";
import { ShareButtons } from "@/components/ShareButtons";
import { GuruDisclaimer, JsonLd, PageHeader } from "@/components/ui";
import { site } from "@/config/site";
import { getDeekshaPage, getDeekshaPages, getFaqs, getTradition, getTraditions } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ tradition: string; slug: string }> };

export async function generateStaticParams() {
  const traditions = (await getTraditions()).filter((t) => t.status === "active");
  const lists = await Promise.all(traditions.map((t) => getDeekshaPages(t.slug)));
  return lists.flat().map((p) => ({ tradition: p.tradition, slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { tradition, slug } = await params;
  const page = await getDeekshaPage(tradition, slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.summary, path: `/deeksha/${tradition}/${slug}`, type: "article" });
}

export default async function DeekshaArticle({ params }: Props) {
  const { tradition, slug } = await params;
  const [t, page, all] = await Promise.all([getTradition(tradition), getDeekshaPage(tradition, slug), getDeekshaPages(tradition)]);
  if (!t || t.status !== "active" || !page) notFound();

  const faqs = page.relatedFaqCategory ? await getFaqs(page.relatedFaqCategory) : [];
  const index = all.findIndex((p) => p.slug === slug);
  const prev = all[index - 1];
  const next = all[index + 1];
  const path = `/deeksha/${tradition}/${slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: page.title,
          description: page.summary,
          dateModified: page.attribution.updatedAt,
          inLanguage: "en",
          mainEntityOfPage: absoluteUrl(path),
          author: { "@type": "Organization", name: page.attribution.source ?? site.name },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <PageHeader
        eyebrow={t.name}
        title={page.title}
        description={page.summary}
        crumbs={[
          { name: "Deeksha", href: "/traditions" },
          { name: t.name, href: `/deeksha/${tradition}` },
          { name: page.title, href: path },
        ]}
      />

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_17rem]">
        <article className="max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <p className="text-sm text-ink-soft">
              {page.attribution.source} · Updated <time dateTime={page.attribution.updatedAt}>{formatDate(page.attribution.updatedAt)}</time>
            </p>
            <ReadingControls />
          </div>

          <div className="mt-8 space-y-10">
            {page.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-serif text-2xl font-semibold text-maroon-deep">{s.heading}</h2>
                <div className="prose-devotional mt-3">
                  {s.body.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
                {s.list && (
                  <ul className="prose-devotional mt-4 space-y-2">
                    {s.list.map((l) => (
                      <li key={l} className="flex gap-3">
                        <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10">
            <GuruDisclaimer />
          </div>

          {faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Related questions</h2>
              <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white/70">
                {faqs.map((f) => (
                  <details key={f.id} className="p-5">
                    <summary className="cursor-pointer font-semibold text-maroon-deep">{f.question}</summary>
                    <p className="mt-2 leading-7 text-ink-soft">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <div className="mt-10 border-t border-line pt-6">
            <p className="mb-3 text-sm font-semibold text-ink-soft">Share with fellow Swamies</p>
            <ShareButtons title={page.title} url={absoluteUrl(path)} />
          </div>

          <nav aria-label="Deeksha guide" className="mt-10 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={`/deeksha/${tradition}/${prev.slug}`} className="card p-5">
                <span className="flex items-center gap-1 text-xs text-ink-soft">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Previous
                </span>
                <span className="mt-1 block font-serif font-semibold text-maroon-deep">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/deeksha/${tradition}/${next.slug}`} className="card p-5 text-right">
                <span className="flex items-center justify-end gap-1 text-xs text-ink-soft">
                  Next <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="mt-1 block font-serif font-semibold text-maroon-deep">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="hidden lg:block">
          <nav aria-label={`${t.name} guide`} className="sticky top-28">
            <p className="eyebrow">{t.name}</p>
            <ol className="mt-3 space-y-1 border-l border-line text-sm">
              {all.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/deeksha/${tradition}/${p.slug}`}
                    aria-current={p.slug === slug ? "page" : undefined}
                    className={`-ml-px block border-l-2 py-1.5 pl-4 ${
                      p.slug === slug ? "border-saffron font-semibold text-maroon" : "border-transparent text-ink-soft hover:text-maroon"
                    }`}
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
      </div>
    </>
  );
}
