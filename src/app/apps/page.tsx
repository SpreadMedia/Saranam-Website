import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppDownload } from "@/components/AppDownload";
import { PageHeader } from "@/components/ui";
import { apps } from "@/lib/apps";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Download the SARANAM Apps",
  description: "The SARANAM Devotee, Guru and Temple apps: one connected ecosystem for the Deeksha.",
  path: "/apps",
});

export default function AppsPage() {
  return (
    <>
      <PageHeader
        eyebrow="SARANAM Apps"
        title="Three apps, one ecosystem"
        description="Devotees, Guru Swamies and temples each have an app built for them, all connected through SARANAM."
        crumbs={[{ name: "SARANAM Apps", href: "/apps" }]}
      >
        <AppDownload />
      </PageHeader>
      <div className="container-page grid gap-6 py-16 lg:grid-cols-3">
        {apps.map((a) => (
          <Link key={a.slug} href={`/apps/${a.slug}`} className="card group flex flex-col p-7">
            <span className="eyebrow">{a.audience}</span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-maroon-deep">{a.name}</h2>
            <p className="mt-3 flex-1 leading-7 text-ink-soft">{a.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {a.features.slice(0, 4).map((f) => (
                <li key={f.title} className="chip">
                  {f.title}
                </li>
              ))}
            </ul>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-maroon">
              Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
