import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "./ui";

// Shared layout for "Register as a Guru Swamy" and "Register Your Temple".
// Registration itself happens in the relevant app or approved workflow;
// the website never stores accounts.
export function RegisterPage({
  eyebrow,
  title,
  description,
  path,
  parent,
  steps,
  benefits,
  ctaLabel,
  ctaHref,
  appHref,
}: {
  eyebrow: string;
  title: string;
  description: string;
  path: string;
  parent: { name: string; href: string };
  steps: { title: string; text: string }[];
  benefits: string[];
  ctaLabel: string;
  ctaHref: string;
  appHref: string;
}) {
  const external = ctaHref.startsWith("http");
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} crumbs={[parent, { name: title, href: path }]}>
        {external ? (
          <a href={ctaHref} className="btn-gold" rel="noopener noreferrer">
            {ctaLabel}
          </a>
        ) : (
          <Link href={ctaHref} className="btn-gold">
            {ctaLabel}
          </Link>
        )}
      </PageHeader>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-2">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-maroon-deep">How it works</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-maroon font-serif font-semibold text-ivory">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-maroon-deep">{s.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="card p-8">
          <h2 className="font-serif text-2xl font-semibold text-maroon-deep">What you get</h2>
          <ul className="mt-5 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 text-ink-soft">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={appHref} className="btn-outline">
              About the app
            </Link>
            <Link href="/contact?category=registration" className="btn-outline">
              Questions? Contact us
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
