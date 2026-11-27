"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/config/site";
import { Logo } from "./Logo";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  // Close the menu after navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const opener = openRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [open]);

  // Rendered in a portal: the sticky header uses backdrop-filter, which would
  // otherwise become the containing block for this fixed-position sheet.
  const sheet = (
    <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 overflow-y-auto bg-ivory xl:hidden">
      <div className="container-page flex h-16 items-center justify-between border-b border-line">
        <Link href="/" aria-label="SARANAM home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <button
          ref={closeRef}
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-sand"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
      <nav
        aria-label="Mobile"
        className="container-page py-4"
        onClick={(e) => {
          // Also close for same-page anchor links, which don't change the pathname.
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <ul className="divide-y divide-line">
          <li className="py-3">
            <Link href="/" className="block py-1 font-serif text-xl text-maroon-deep">
              Home
            </Link>
          </li>
          {items.map((item) => (
            <li key={item.href} className="py-3">
              <Link href={item.href} className="block py-1 font-serif text-xl text-maroon-deep">
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-1 grid grid-cols-2 gap-x-3">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="block rounded-lg py-2 text-sm text-ink-soft">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link href="/apps" className="btn-primary mt-6 w-full">
          Download the App
        </Link>
      </nav>
    </div>
  );

  return (
    <div className="xl:hidden">
      <button
        ref={openRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-sand"
      >
        <Menu className="h-6 w-6" />
      </button>
      {open && createPortal(sheet, document.body)}
    </div>
  );
}
