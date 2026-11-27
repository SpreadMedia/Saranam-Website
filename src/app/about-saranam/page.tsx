import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About SARANAM",
  description:
    "Why SARANAM exists, whom it serves and how it connects devotees, Guru Swamies, temples and devotional knowledge in one ecosystem.",
  path: "/about-saranam",
});

const sections = [
  {
    id: "our-story",
    title: "Our Story",
    body: [
      "Every year, lakhs of devotees wear the mala: Ayyappa Swamies, Hanuman devotees, Bhavanis, Govinda Mala devotees, Shiva devotees, Sai devotees and devotees of Kanaka Maha Lakshmi. They learn the Niyamalu from their Guru, find poojas and bhajans through friends, and look for chants and meanings in notebooks and forwarded messages.",
      "SARANAM began with a simple question: what if the knowledge, the people and the places of the Deeksha could be found in one trusted place, without changing the traditions themselves?",
    ],
  },
  {
    id: "vision-and-mission",
    title: "Vision and Mission",
    body: [
      "Our vision is a connected devotional ecosystem where every devotee can find trusted knowledge, a Guru to guide them and a temple community to belong to.",
      "Our mission is to build simple, respectful technology for devotees, Guru Swamies and temples, across every Deeksha tradition they follow.",
    ],
  },
  {
    id: "our-philosophy",
    title: "Our Philosophy",
    body: [
      "Technology serves devotion, not the other way around. SARANAM does not replace the Guru Swamy or the temple. It helps devotees reach them.",
      "Traditions differ, and we respect that. Where practices vary between regions or Guru traditions, we say so rather than presenting one interpretation as universal.",
      "Trust comes first. Religious content is reviewed before publishing, and Guru and temple profiles carry the verified badge only after verification.",
    ],
  },
  {
    id: "guru-swamies",
    title: "The Importance of Guru Swamies",
    body: [
      "The Guru Swamy places the mala, explains the Niyamalu, ties the Irumudi and leads the pilgrimage. The SARANAM Guru App gives Guru Swamies simple tools to guide their disciples and share approved knowledge.",
    ],
  },
  {
    id: "temples",
    title: "The Role of Temples",
    body: [
      "Temples are where the Deeksha begins and where the community gathers. The SARANAM Temple App helps temples share timings, events, pooja information and seva opportunities with devotees.",
    ],
  },
  {
    id: "devotee-experience",
    title: "The Devotee Experience",
    body: [
      "For devotees, SARANAM is a companion through the Deeksha: daily practices, chants in their own language, Guru Swamies and temples nearby, and devotional events to join.",
    ],
  },
  {
    id: "how-saranam-works",
    title: "How SARANAM Works",
    body: [
      "SARANAM is one ecosystem with three apps and this public website, all connected to a single central system. Devotional content goes through one governance process, so what you read here is what you read in the apps.",
    ],
    list: [
      "Devotee App: for devotees observing the Deeksha.",
      "Guru App: for Guru Swamies guiding disciples.",
      "Temple App: for temples managing information and events.",
      "Public website: for discovery, information and trust.",
    ],
  },
  {
    id: "technology",
    title: "Our Technology Approach",
    body: [
      "We build for the phones devotees actually use, for slow mobile networks and for many languages. We collect only the information we need, and private Guru and disciple information is never shown publicly.",
    ],
  },
  {
    id: "future",
    title: "Future Direction",
    body: [
      "SARANAM supports seven Deeksha traditions today: Ayyappa Deeksha, Hanuman Mala, Bhavani Deeksha, Govinda Mala, Shiva Mala, Sai Baba Mala and Kanaka Maha Lakshmi Mala. More traditions will be added as their content and Guru communities join.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About SARANAM"
        title="One connected devotional ecosystem"
        description="SARANAM brings devotees, Guru Swamies, temples and devotional knowledge together across seven Deeksha traditions."
        crumbs={[{ name: "About SARANAM", href: "/about-saranam" }]}
      />
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 space-y-1 border-l border-line text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-ink-soft hover:border-saffron hover:text-maroon">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-14">
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2 className="font-serif text-3xl font-semibold text-maroon-deep">{s.title}</h2>
              <div className="prose-devotional mt-4 text-ink-soft">
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              {s.list && (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {s.list.map((l) => (
                    <li key={l} className="card p-4 text-sm leading-6">
                      {l}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <div className="kolam-divider" />
          <div className="flex flex-wrap gap-3">
            <Link href="/traditions" className="btn-primary">
              Explore the Deeksha traditions
            </Link>
            <Link href="/apps" className="btn-outline">
              See the SARANAM apps
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
