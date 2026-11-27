import Link from "next/link";
import { HelpCircle, LifeBuoy, Mail } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { contactCategories } from "./categories";
import { ContactForm } from "./ContactForm";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Contact SARANAM for general enquiries, technical support, Guru or temple registration, content corrections and partnerships.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ category?: string; page?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { category, page } = await searchParams;
  const defaultCategory = contactCategories.some((c) => c.value === category) ? category : undefined;
  const safePage = page?.startsWith("/") ? page.slice(0, 300) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact SARANAM"
        description="Questions, corrections or partnership ideas: we would love to hear from you."
        crumbs={[{ name: "Contact Us", href: "/contact" }]}
      />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_20rem]">
        <ContactForm defaultCategory={defaultCategory} page={safePage} />
        <aside className="space-y-5">
          <div className="card p-6">
            <Mail className="h-6 w-6 text-saffron" aria-hidden />
            <h2 className="mt-3 font-serif text-lg font-semibold text-maroon-deep">Email</h2>
            <p className="mt-1 text-sm text-ink-soft">General enquiries</p>
            <a href={`mailto:${site.contact.email}`} className="text-sm font-semibold text-maroon underline">
              {site.contact.email}
            </a>
            <p className="mt-3 text-sm text-ink-soft">App and technical support</p>
            <a href={`mailto:${site.contact.supportEmail}`} className="text-sm font-semibold text-maroon underline">
              {site.contact.supportEmail}
            </a>
          </div>
          <Link href="/faq" className="card block p-6">
            <HelpCircle className="h-6 w-6 text-saffron" aria-hidden />
            <h2 className="mt-3 font-serif text-lg font-semibold text-maroon-deep">FAQs</h2>
            <p className="mt-1 text-sm text-ink-soft">Quick answers about the Deeksha, the apps and registration.</p>
          </Link>
          <Link href="/help" className="card block p-6">
            <LifeBuoy className="h-6 w-6 text-saffron" aria-hidden />
            <h2 className="mt-3 font-serif text-lg font-semibold text-maroon-deep">Help and Support</h2>
            <p className="mt-1 text-sm text-ink-soft">Guides for using SARANAM.</p>
          </Link>
        </aside>
      </div>
    </>
  );
}
