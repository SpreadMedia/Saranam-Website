import Link from "next/link";
import { BadgeCheck, ChevronRight, Info } from "lucide-react";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";
import type { ServiceStatus, Tradition } from "@/lib/types";
import { KolamBorder, Rangoli } from "./Rangoli";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({ crumbs, light = false }: { crumbs: Crumb[]; light?: boolean }) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-1 text-sm ${light ? "text-ivory/70" : "text-ink-soft"}`}>
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={light ? "text-ivory" : "text-ink"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.href} className="hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="hero-glow relative overflow-hidden text-ivory">
      <Rangoli r={3} className="pointer-events-none absolute top-1/2 -right-28 hidden h-[30rem] w-[30rem] -translate-y-1/2 opacity-40 sm:block" />
      <KolamBorder className="pointer-events-none absolute inset-x-0 bottom-1 h-6 w-full opacity-60" />
      <div className="container-page relative py-12 sm:py-16">
        <Breadcrumbs crumbs={crumbs} light />
        {eyebrow && <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-gold-soft uppercase">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight font-semibold text-balance sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg leading-8 text-ivory/80">{description}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-maroon-deep sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base leading-7 text-ink-soft">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="btn-outline shrink-0 self-start sm:self-auto">
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function VerifiedBadge({ label = "SARANAM verified" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-leaf/10 px-2.5 py-1 text-xs font-semibold text-leaf">
      <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
      {label}
    </span>
  );
}

const statusStyles: Record<ServiceStatus, { label: string; cls: string }> = {
  available: { label: "Available", cls: "bg-leaf/10 text-leaf" },
  "coming-soon": { label: "Coming soon", cls: "bg-gold-soft/60 text-maroon-deep" },
  "temporarily-unavailable": { label: "Temporarily unavailable", cls: "bg-sand text-ink-soft" },
  discontinued: { label: "Discontinued", cls: "bg-sand text-ink-soft line-through" },
};

export function StatusBadge({ status }: { status: ServiceStatus }) {
  const s = statusStyles[status];
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${s.cls}`}>{s.label}</span>;
}

export function Notice({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <aside className="flex gap-3 rounded-2xl border border-gold/40 bg-gold-soft/25 p-4 text-sm leading-6 text-ink">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
      <div>
        {title && <p className="font-semibold text-maroon-deep">{title}</p>}
        {children}
      </div>
    </aside>
  );
}

export function GuruDisclaimer() {
  return (
    <Notice title="Follow your Guru Swamy">
      This is general devotional and educational information. Practices differ by tradition and Guru, and it does not replace
      guidance from your Guru Swamy or the relevant temple authorities.
    </Notice>
  );
}

export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white/50 px-6 py-14 text-center">
      <p className="font-serif text-xl text-maroon-deep">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-soft">{children}</div>}
    </div>
  );
}

export function Initials({ name, className = "h-16 w-16 text-xl" }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-maroon to-saffron font-serif font-semibold text-ivory ${className}`}
    >
      {initials}
    </span>
  );
}

// Card for a Deeksha tradition, with a swatch echoing the Deeksha attire.
export function TraditionCard({ t }: { t: Tradition }) {
  return (
    <Link href={`/deeksha/${t.slug}`} className="card group flex h-full flex-col overflow-hidden">
      <span aria-hidden className="h-2 w-full border-b border-line" style={{ background: t.accent ?? "var(--maroon)" }} />
      <span className="flex flex-1 flex-col p-6">
        <span className="text-sm text-saffron">{t.deity}</span>
        <span className="mt-1 font-serif text-2xl font-semibold text-maroon-deep group-hover:text-maroon">{t.name}</span>
        <span className="mt-2 flex-1 text-sm leading-6 text-ink-soft">{t.summary}</span>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-t border-line pt-4 text-xs text-ink-soft">
          {t.duration && (
            <>
              <dt className="font-semibold text-ink">Duration</dt>
              <dd>{t.duration}</dd>
            </>
          )}
          {t.attire && (
            <>
              <dt className="font-semibold text-ink">Attire</dt>
              <dd className="flex items-center gap-1.5">
                {t.accent && <span aria-hidden className="h-3 w-3 shrink-0 rounded-full border border-line" style={{ background: t.accent }} />}
                {t.attire}
              </dd>
            </>
          )}
        </dl>
        {t.greeting && <span className="mt-4 font-serif text-base text-maroon italic">“{t.greeting}”</span>}
      </span>
    </Link>
  );
}

export function FilterSelect({
  name,
  label,
  value,
  options,
}: {
  name: string;
  label: string;
  value?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-soft">{label}</span>
      <select name={name} defaultValue={value ?? ""} className="input">
        <option value="">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
