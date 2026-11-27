import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Help and Support",
  description: "Help with the SARANAM website and apps, registration for Guru Swamies and temples, and reporting content issues.",
  path: "/help",
});

const topics = [
  { title: "Installing the Devotee App", text: "Where to download the app and how to get started.", href: "/faq?category=app-installation" },
  { title: "Guru Swamy registration", text: "How Guru Swamies register and get verified.", href: "/gurus/register" },
  { title: "Temple registration", text: "How temples register and get verified.", href: "/temples/register" },
  { title: "Event registration", text: "How to register for events that need it.", href: "/faq?category=registration" },
  { title: "Report a content error", text: "Tell us about a mistake in devotional content.", href: "/contact?category=content-correction" },
  { title: "Copyright concerns", text: "Report content you believe uses your work without permission.", href: "/contact?category=copyright" },
  { title: "Privacy questions", text: "How we handle the information you share.", href: "/privacy-policy" },
  { title: "Technical support", text: "Something not working? Let us know.", href: "/contact?category=technical-support" },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help"
        title="Help and Support"
        description="Find guides and answers, or contact the SARANAM team."
        crumbs={[{ name: "Help and Support", href: "/help" }]}
      />
      <div className="container-page py-12">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => (
            <li key={t.title}>
              <Link href={t.href} className="card block h-full p-6">
                <h2 className="font-serif text-lg font-semibold text-maroon-deep">{t.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{t.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
