import Link from "next/link";
import { Search } from "lucide-react";
import { ContentCard } from "@/components/cards";
import { EmptyState, FilterSelect, PageHeader } from "@/components/ui";
import { contentCategoryLabels, getContent, getTraditions } from "@/lib/api";
import { languageNames } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ q?: string; category?: string; tradition?: string; language?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const { category, q, tradition, language } = await searchParams;
  const label = category && contentCategoryLabels[category as keyof typeof contentCategoryLabels];
  const filtered = Boolean(q || tradition || language || (category && !label));
  return pageMetadata({
    title: label ? `${label}: Devotional Knowledge` : "Devotional Knowledge Library",
    description:
      "Chants, slokas, bhajans, keerthanas and the Saranu Gosha with original text, transliteration and meaning, reviewed before publishing.",
    path: label ? `/devotional-knowledge?category=${category}` : "/devotional-knowledge",
    noindex: filtered,
  });
}

export default async function KnowledgeLibrary({ searchParams }: Props) {
  const filters = await searchParams;
  const [items, traditions] = await Promise.all([getContent(filters), getTraditions()]);
  const active = filters.category;

  return (
    <>
      <PageHeader
        eyebrow="Devotional Knowledge"
        title="The knowledge library"
        description="Chants, slokas, bhajans and explanations with original text, transliteration and meaning, reviewed before publishing."
        crumbs={[{ name: "Devotional Knowledge", href: "/devotional-knowledge" }]}
      />

      <div className="container-page py-12">
        <nav aria-label="Categories" className="-mx-4 overflow-x-auto px-4">
          <ul className="flex gap-2 pb-2">
            <li>
              <Link
                href="/devotional-knowledge"
                aria-current={!active ? "page" : undefined}
                className={`chip whitespace-nowrap ${!active ? "border-maroon bg-maroon text-ivory" : "hover:border-maroon"}`}
              >
                All
              </Link>
            </li>
            {Object.entries(contentCategoryLabels).map(([slug, label]) => (
              <li key={slug}>
                <Link
                  href={`/devotional-knowledge?category=${slug}`}
                  aria-current={active === slug ? "page" : undefined}
                  className={`chip whitespace-nowrap ${active === slug ? "border-maroon bg-maroon text-ivory" : "hover:border-maroon"}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <form method="get" className="mt-6 grid gap-4 rounded-2xl border border-line bg-white/60 p-5 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end">
          {active && <input type="hidden" name="category" value={active} />}
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink-soft">Search by title or keyword</span>
            <input type="search" name="q" defaultValue={filters.q} placeholder="e.g. Harivarasanam" className="input" />
          </label>
          <FilterSelect
            name="tradition"
            label="Tradition"
            value={filters.tradition}
            options={traditions.filter((t) => t.status === "active").map((t) => ({ value: t.slug, label: t.name }))}
          />
          <FilterSelect
            name="language"
            label="Language"
            value={filters.language}
            options={Object.entries(languageNames).map(([value, label]) => ({ value, label }))}
          />
          <button type="submit" className="btn-primary">
            <Search className="h-4 w-4" aria-hidden /> Search
          </button>
        </form>

        <p className="mt-8 text-sm text-ink-soft" aria-live="polite">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
        {items.length ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => (
              <ContentCard key={c.slug} item={c} />
            ))}
          </div>
        ) : (
          <div className="mt-4">
            <EmptyState title="Nothing found">
              Try a different keyword, or{" "}
              <Link href="/devotional-knowledge" className="font-semibold text-maroon underline">
                clear the filters
              </Link>
              .
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
