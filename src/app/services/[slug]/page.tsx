import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Notice, PageHeader, StatusBadge } from "@/components/ui";
import { getService, getServices } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const appNames = { devotee: "Devotee App", guru: "Guru App", temple: "Temple App" } as const;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.name, description: s.summary, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Service"
        title={s.name}
        description={s.summary}
        crumbs={[
          { name: "Services", href: "/services" },
          { name: s.name, href: `/services/${slug}` },
        ]}
      >
        <StatusBadge status={s.status} />
      </PageHeader>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_20rem]">
        <div className="max-w-3xl">
          {s.status !== "available" && (
            <div className="mb-8">
              <Notice title={s.status === "coming-soon" ? "This service is planned" : "This service is not currently available"}>
                It is not live yet. We will update this page when it becomes available.
              </Notice>
            </div>
          )}
          <p className="prose-devotional">{s.description}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <section className="card p-6">
              <h2 className="font-serif text-lg font-semibold text-maroon-deep">Who it is for</h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {s.intendedUsers.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </section>
            <section className="card p-6">
              <h2 className="font-serif text-lg font-semibold text-maroon-deep">Benefits</h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {s.benefits.map((b) => (
                  <li key={b} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
        {s.relatedApp && (
          <aside className="card h-fit p-6">
            <p className="text-sm text-ink-soft">Available through</p>
            <p className="font-serif text-xl font-semibold text-maroon-deep">SARANAM {appNames[s.relatedApp]}</p>
            <Link href={`/apps/${s.relatedApp}`} className="btn-primary mt-4 w-full">
              {s.status === "available" ? `Open in the ${appNames[s.relatedApp]}` : `About the ${appNames[s.relatedApp]}`}
            </Link>
          </aside>
        )}
      </div>
    </>
  );
}
