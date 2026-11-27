import Link from "next/link";
import { footerNav, site } from "@/config/site";
import { Logo } from "./Logo";
import { KolamBorder, Rangoli } from "./Rangoli";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-night text-ivory/80">
      <KolamBorder className="block h-6 w-full opacity-70" />
      <Rangoli r={3} className="pointer-events-none absolute -right-64 -bottom-64 hidden h-[34rem] w-[34rem] opacity-[0.12] lg:block" />
      <div className="container-page relative grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.3fr_repeat(4,1fr)] lg:gap-12">
        <div className="col-span-2 max-w-xs lg:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-6 text-ivory/70">
            One connected devotional ecosystem for devotees, Guru Swamies and temples, across seven Deeksha traditions.
          </p>
          <p className="mt-4 text-sm">
            <a href={`mailto:${site.contact.email}`} className="text-gold-soft hover:text-ivory">
              {site.contact.email}
            </a>
          </p>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} rel="noopener noreferrer" target="_blank" className="text-ivory/70 hover:text-gold-soft">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <h2 className="font-serif text-base font-semibold text-gold-soft">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-ivory/70 hover:text-ivory">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative border-t border-ivory/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SARANAM. All rights reserved.</p>
          <p>
            Devotional content is for devotional and educational purposes.{" "}
            <Link href="/content-disclaimer" className="underline hover:text-ivory">
              Content disclaimer
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
