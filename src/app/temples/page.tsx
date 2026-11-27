import Link from "next/link";
import { notFound } from "next/navigation";
import { Landmark, Search } from "lucide-react";
import { TempleCard } from "@/components/cards";
import { EmptyState, FilterSelect, PageHeader } from "@/components/ui";
import { features } from "@/config/site";
import { getTemples, getTraditions } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ q?: string; city?: string; tradition?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const f = await searchParams;
  return pageMetadata({
    title: "Temples",
    description: "Find Ayyappa temples with timings, directions and public events.",
    path: "/temples",
    noindex: Boolean(f.q || f.city || f.tradition),
  });
}

export default async function TemplesPage({ searchParams }: Props) {
  if (!features.templeDirectory) notFound();
  const f = await searchParams;
  const [temples, all, traditions] = await Promise.all([getTemples(f), getTemples(), getTraditions()]);
  const cities = [...new Set(all.map((t) => t.city))].sort();

  return (
    <>
      <PageHeader
        eyebrow="Temples"
        title="Discover Temples"
        description="Timings, directions and public events from temples. Verified temples carry the SARANAM verified badge."
        crumbs={[{ name: "Temples", href: "/temples" }]}
      >
        <Link href="/temples/register" className="btn-ghost-light">
          <Landmark className="h-4 w-4" aria-hidden /> Register Your Temple
        </Link>
      </PageHeader>

      <div className="container-page py-12">
        <form method="get" className="grid gap-4 rounded-2xl border border-line bg-white/60 p-5 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink-soft">Temple name or deity</span>
            <input type="search" name="q" defaultValue={f.q} placeholder="Search temples" className="input" />
          </label>
          <FilterSelect name="city" label="Location" value={f.city} options={cities.map((c) => ({ value: c, label: c }))} />
          <FilterSelect
            name="tradition"
            label="Tradition"
            value={f.tradition}
            options={traditions.filter((t) => t.status === "active").map((t) => ({ value: t.slug, label: t.name }))}
          />
          <button type="submit" className="btn-primary">
            <Search className="h-4 w-4" aria-hidden /> Search
          </button>
        </form>

        <p className="mt-8 text-sm text-ink-soft" aria-live="polite">
          {temples.length} {temples.length === 1 ? "temple" : "temples"}
        </p>
        {temples.length ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {temples.map((t) => (
              <TempleCard key={t.id} temple={t} />
            ))}
          </div>
        ) : (
          <div className="mt-4">
            <EmptyState title="No temples match your search">
              <Link href="/temples" className="font-semibold text-maroon underline">
                Clear filters
              </Link>
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
