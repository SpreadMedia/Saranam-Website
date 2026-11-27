import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { getFaqCategories, getFaqs } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ category?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const { category } = await searchParams;
  return pageMetadata({
    title: "Frequently Asked Questions",
    description: "Answers about SARANAM, the Ayyappa Deeksha, Niyamalu, Guru Swamies, temples, the apps and privacy.",
    path: "/faq",
    noindex: Boolean(category),
  });
}

// FAQPage structured data is intentionally omitted: search engines currently
// limit FAQ rich results to authoritative government and health sites (spec §12.3).
export default async function FaqPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const [categories, faqs] = await Promise.all([getFaqCategories(), getFaqs()]);
  const shown = categories.filter((c) => (!category || c.slug === category) && faqs.some((f) => f.category === c.slug));

  return (
    <>
      <PageHeader
        eyebrow="Help"
        title="Frequently asked questions"
        description="Can't find your answer? Ask us through the contact page."
        crumbs={[{ name: "FAQs", href: "/faq" }]}
      />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[15rem_1fr]">
        <nav aria-label="FAQ categories">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1">
            <li>
              <Link
                href="/faq"
                className={`block rounded-xl px-3 py-2 text-sm whitespace-nowrap ${!category ? "bg-maroon text-ivory" : "text-ink-soft hover:bg-sand"}`}
              >
                All questions
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/faq?category=${c.slug}`}
                  className={`block rounded-xl px-3 py-2 text-sm whitespace-nowrap ${category === c.slug ? "bg-maroon text-ivory" : "text-ink-soft hover:bg-sand"}`}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-12">
          {shown.map((c) => (
            <section key={c.slug} aria-labelledby={`cat-${c.slug}`}>
              <h2 id={`cat-${c.slug}`} className="font-serif text-2xl font-semibold text-maroon-deep">
                {c.label}
              </h2>
              <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white/70">
                {faqs
                  .filter((f) => f.category === c.slug)
                  .map((f) => (
                    <details key={f.id} id={f.id} className="group p-5">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-maroon-deep [&::-webkit-details-marker]:hidden">
                        {f.question}
                        <ChevronDown className="mt-0.5 h-5 w-5 shrink-0 transition group-open:rotate-180" aria-hidden />
                      </summary>
                      <p className="mt-3 leading-7 text-ink-soft">{f.answer}</p>
                    </details>
                  ))}
              </div>
            </section>
          ))}
          <p className="text-ink-soft">
            Still have a question?{" "}
            <Link href="/contact" className="font-semibold text-maroon underline">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
