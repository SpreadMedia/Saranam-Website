import Link from "next/link";
import { notFound } from "next/navigation";
import { Search, UserPlus } from "lucide-react";
import { GuruCard } from "@/components/cards";
import { EmptyState, FilterSelect, PageHeader } from "@/components/ui";
import { features } from "@/config/site";
import { getGurus, getTraditions } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ q?: string; city?: string; tradition?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const f = await searchParams;
  return pageMetadata({
    title: "Guru Swamies",
    description: "Find verified Guru Swamies who guide devotees through the Ayyappa Deeksha, by name, city and tradition.",
    path: "/gurus",
    noindex: Boolean(f.q || f.city || f.tradition),
  });
}

export default async function GurusPage({ searchParams }: Props) {
  if (!features.guruDirectory) notFound();
  const f = await searchParams;
  const [gurus, all, traditions] = await Promise.all([getGurus(f), getGurus(), getTraditions()]);
  const cities = [...new Set(all.map((g) => g.city))].sort();

  return (
    <>
      <PageHeader
        eyebrow="Guru Swamies"
        title="Discover Guru Swamies"
        description="Guru Swamies guide devotees through the Deeksha. Every profile here has completed SARANAM verification."
        crumbs={[{ name: "Guru Swamies", href: "/gurus" }]}
      >
        <Link href="/gurus/register" className="btn-ghost-light">
          <UserPlus className="h-4 w-4" aria-hidden /> Register as a Guru Swamy
        </Link>
      </PageHeader>

      <div className="container-page py-12">
        <form method="get" className="grid gap-4 rounded-2xl border border-line bg-white/60 p-5 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink-soft">Guru name</span>
            <input type="search" name="q" defaultValue={f.q} placeholder="Search by name" className="input" />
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
          {gurus.length} verified {gurus.length === 1 ? "Guru Swamy" : "Guru Swamies"}
        </p>
        {gurus.length ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gurus.map((g) => (
              <GuruCard key={g.id} guru={g} />
            ))}
          </div>
        ) : (
          <div className="mt-4">
            <EmptyState title="No Guru Swamies match your search">
              More Guru Swamies join SARANAM every season.{" "}
              <Link href="/gurus" className="font-semibold text-maroon underline">
                Clear filters
              </Link>
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
