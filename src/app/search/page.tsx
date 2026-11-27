import Link from "next/link";
import { Search } from "lucide-react";
import { EmptyState, PageHeader } from "@/components/ui";
import { search } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Search",
  description: "Search SARANAM for chants, slokas, Deeksha information, Guru Swamies, temples, events and FAQs.",
  path: "/search",
  noindex: true,
});

const typeLabels: Record<string, string> = {
  deeksha: "Deeksha",
  content: "Devotional Knowledge",
  faq: "FAQ",
  guru: "Guru Swamy",
  temple: "Temple",
  event: "Event",
  service: "Service",
};

const suggestions = ["Harivarasanam", "Saranu Gosha", "Niyamalu", "Padi Puja", "Irumudi"];

type Props = { searchParams: Promise<{ q?: string; type?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q = "", type } = await searchParams;
  const query = q.slice(0, 100);
  const all = await search(query);
  const results = type ? all.filter((r) => r.type === type) : all;
  const counts = all.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.type]: (acc[r.type] ?? 0) + 1 }), {});

  return (
    <>
      <PageHeader eyebrow="Search" title="Search SARANAM" crumbs={[{ name: "Search", href: "/search" }]}>
        <form method="get" role="search" className="flex max-w-2xl gap-2">
          <label htmlFor="q" className="sr-only">
            Search
          </label>
          <input
            id="q"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search chants, Deeksha, Gurus, temples…"
            className="input"
            autoFocus={!query}
          />
          <button type="submit" className="btn-gold shrink-0">
            <Search className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Search</span>
          </button>
        </form>
      </PageHeader>

      <div className="container-page py-12">
        {!query ? (
          <div>
            <p className="text-ink-soft">Popular searches</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <li key={s}>
                  <Link href={`/search?q=${encodeURIComponent(s)}`} className="chip hover:border-maroon">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            {Object.keys(counts).length > 1 && (
              <nav aria-label="Filter results" className="flex flex-wrap gap-2">
                <Link href={`/search?q=${encodeURIComponent(query)}`} className={`chip ${!type ? "border-maroon bg-maroon text-ivory" : ""}`}>
                  All
                </Link>
                {Object.entries(counts).map(([t, n]) => (
                  <Link
                    key={t}
                    href={`/search?q=${encodeURIComponent(query)}&type=${t}`}
                    className={`chip ${type === t ? "border-maroon bg-maroon text-ivory" : ""}`}
                  >
                    {typeLabels[t]} ({n})
                  </Link>
                ))}
              </nav>
            )}
            <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
              {results.length} {results.length === 1 ? "result" : "results"} for “{query}”
            </p>
            {results.length ? (
              <ul className="mt-4 space-y-3">
                {results.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="card block p-5">
                      <span className="eyebrow">{typeLabels[r.type]}</span>
                      <span className="mt-1 block font-serif text-lg font-semibold text-maroon-deep">{r.title}</span>
                      <span className="mt-1 line-clamp-2 block text-sm text-ink-soft">{r.excerpt}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4">
                <EmptyState title="No results found">
                  Check the spelling, try a shorter word, or browse the{" "}
                  <Link href="/devotional-knowledge" className="font-semibold text-maroon underline">
                    knowledge library
                  </Link>
                  .
                </EmptyState>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
