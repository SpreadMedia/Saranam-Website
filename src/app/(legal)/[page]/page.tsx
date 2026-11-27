import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { getStaticPage, getStaticPages } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

// Top-level CMS static pages: privacy policy, terms, copyright policy, disclaimers.
type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getStaticPages()).map((p) => ({ page: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = await getStaticPage((await params).page);
  return p ? pageMetadata({ title: p.title, description: p.summary, path: `/${p.slug}` }) : {};
}

export default async function StaticPage({ params }: Props) {
  const p = await getStaticPage((await params).page);
  if (!p) notFound();
  return (
    <>
      <PageHeader title={p.title} description={p.summary} crumbs={[{ name: p.title, href: `/${p.slug}` }]} />
      <div className="container-page max-w-3xl py-12">
        <p className="text-sm text-ink-soft">
          Last updated <time dateTime={p.updatedAt}>{formatDate(p.updatedAt)}</time>
        </p>
        <div className="mt-8 space-y-10">
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-serif text-2xl font-semibold text-maroon-deep">{s.heading}</h2>
              <div className="prose-devotional mt-3">
                {s.body.map((b) => (
                  <p key={b.slice(0, 40)}>{b}</p>
                ))}
              </div>
              {s.list && (
                <ul className="prose-devotional mt-3 list-disc space-y-1 pl-6 marker:text-saffron">
                  {s.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
