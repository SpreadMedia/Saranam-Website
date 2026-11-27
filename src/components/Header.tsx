import Link from "next/link";
import { Search } from "lucide-react";
import { mainNav } from "@/config/site";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { ThemeMenu } from "./ThemeMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ivory/90 backdrop-blur supports-[backdrop-filter]:bg-ivory/75">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" aria-label="SARANAM home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap text-ink-soft transition-colors hover:bg-sand hover:text-maroon"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="invisible absolute top-full left-0 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-60 rounded-2xl border border-line bg-white p-2 shadow-xl">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-xl px-3 py-2 text-sm text-ink-soft hover:bg-sand hover:text-maroon">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search SARANAM"
            className="grid h-11 w-11 place-items-center rounded-full text-ink-soft hover:bg-sand hover:text-maroon"
          >
            <Search className="h-5 w-5" />
          </Link>
          <ThemeMenu />
          <Link href="/apps" className="btn-primary hidden whitespace-nowrap sm:inline-flex">
            Download App
          </Link>
          <MobileNav items={mainNav} />
        </div>
      </div>
    </header>
  );
}
