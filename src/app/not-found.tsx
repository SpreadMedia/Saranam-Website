import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="eyebrow mt-6">Page not found</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-maroon-deep">This path doesn&apos;t lead anywhere</h1>
      <p className="mt-4 max-w-md text-ink-soft">
        The page may have moved, or it is no longer published. Try searching, or start again from the home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Go home
        </Link>
        <Link href="/search" className="btn-outline">
          Search SARANAM
        </Link>
      </div>
    </div>
  );
}
