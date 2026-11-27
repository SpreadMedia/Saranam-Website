import Link from "next/link";
import { notFound } from "next/navigation";
import { AppDownload } from "@/components/AppDownload";
import { JsonLd, PageHeader } from "@/components/ui";
import { apps } from "@/lib/apps";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ app: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => apps.map((a) => ({ app: a.slug }));

export async function generateMetadata({ params }: Props) {
  const { app } = await params;
  const a = apps.find((x) => x.slug === app);
  return a ? pageMetadata({ title: a.name, description: a.summary, path: `/apps/${a.slug}` }) : {};
}

export default async function AppPage({ params }: Props) {
  const { app } = await params;
  const a = apps.find((x) => x.slug === app);
  if (!a) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          name: a.name,
          description: a.summary,
          operatingSystem: "Android",
          applicationCategory: "LifestyleApplication",
          url: absoluteUrl(`/apps/${a.slug}`),
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }}
      />
      <PageHeader
        eyebrow={a.audience}
        title={a.name}
        description={a.summary}
        crumbs={[
          { name: "SARANAM Apps", href: "/apps" },
          { name: a.name, href: `/apps/${a.slug}` },
        ]}
      >
        {a.slug === "devotee" ? (
          <AppDownload />
        ) : (
          <Link href={a.cta.href} className="btn-gold">
            {a.cta.label}
          </Link>
        )}
      </PageHeader>
      <div className="container-page py-16">
        <h2 className="font-serif text-3xl font-semibold text-maroon-deep">What you can do</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {a.features.map((f) => (
            <li key={f.title} className="card p-6">
              <h3 className="font-serif text-lg font-semibold text-maroon-deep">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{f.text}</p>
            </li>
          ))}
        </ul>
        <nav aria-label="Other SARANAM apps" className="mt-16 flex flex-wrap gap-3">
          {apps
            .filter((x) => x.slug !== a.slug)
            .map((x) => (
              <Link key={x.slug} href={`/apps/${x.slug}`} className="btn-outline">
                {x.name}
              </Link>
            ))}
        </nav>
      </div>
    </>
  );
}
