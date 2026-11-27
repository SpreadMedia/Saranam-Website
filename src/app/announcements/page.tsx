import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/ui";
import { getAnnouncements } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Announcements",
  description: "Public announcements from SARANAM.",
  path: "/announcements",
});

export default async function AnnouncementsPage() {
  const list = await getAnnouncements();
  return (
    <>
      <PageHeader eyebrow="News" title="Announcements" crumbs={[{ name: "Announcements", href: "/announcements" }]} />
      <div className="container-page max-w-3xl py-12">
        {list.length ? (
          <ol className="relative space-y-8 border-l border-line pl-8">
            {list.map((a) => (
              <li key={a.id} className="relative">
                <span aria-hidden className="absolute top-1.5 -left-[2.4rem] h-3 w-3 rounded-full border-2 border-ivory bg-saffron" />
                <time dateTime={a.date} className="text-xs font-semibold tracking-wider text-saffron uppercase">
                  {formatDate(a.date)}
                </time>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-maroon-deep">{a.title}</h2>
                <p className="mt-2 leading-7 text-ink-soft">{a.body}</p>
                {a.link && (
                  <Link href={a.link.href} className="mt-3 inline-flex text-sm font-semibold text-maroon hover:underline">
                    {a.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState title="No announcements yet" />
        )}
      </div>
    </>
  );
}
