import { ServiceCard } from "@/components/cards";
import { PageHeader } from "@/components/ui";
import { getServices } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Devotional services across the SARANAM ecosystem: annadhanam, devotional music, pilgrimage planning and more.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  const available = services.filter((s) => s.status === "available");
  const other = services.filter((s) => s.status !== "available" && s.status !== "discontinued");

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Services across SARANAM"
        description="Services available to devotees today, and those being planned. Only launched services are shown as available."
        crumbs={[{ name: "Services", href: "/services" }]}
      />
      <div className="container-page py-12">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Available now</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {available.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </section>
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Planned and upcoming</h2>
          <p className="mt-2 text-ink-soft">These services are not live yet. Their status will update here when they launch.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {other.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
