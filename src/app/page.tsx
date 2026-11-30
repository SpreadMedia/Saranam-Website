import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Building2, Flame, HandHeart, UsersRound } from "lucide-react";
import { AppDownload } from "@/components/AppDownload";
import { DevotionalMusic } from "@/components/DevotionalMusic";
import { DiyaOffering } from "@/components/DiyaOffering";
import { OpenJapaButton } from "@/components/JapaPlayer";
import { TodayPanchang } from "@/components/Panchang";
import { Petals } from "@/components/Petals";
import { ContentCard, EventCard, GuruCard, ServiceCard, TempleCard } from "@/components/cards";
import { GitaVerse } from "@/components/GitaVerse";
import { KolamBorder, Rangoli, RangoliMedallion } from "@/components/Rangoli";
import { SectionHeading, TraditionCard } from "@/components/ui";
import { features, site } from "@/config/site";
import { getAnnouncements, getContent, getGurus, getServices, getTemples, getTraditions, getUpcomingEvents } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${site.name}: ${site.tagline}`,
  description: site.description,
  path: "/",
});

export default async function HomePage() {
  const [allTraditions, content, gurus, temples, events, services, announcements] = await Promise.all([
    getTraditions(),
    getContent(),
    features.guruDirectory ? getGurus() : [],
    features.templeDirectory ? getTemples() : [],
    features.events ? getUpcomingEvents() : [],
    getServices(),
    getAnnouncements(),
  ]);
  const traditions = allTraditions.filter((t) => t.status === "active");

  return (
    <>
      {/* Hero */}
      <section className="enlighten hero-glow relative overflow-hidden text-ivory">
        <Rangoli r={3} className="pointer-events-none absolute -bottom-72 -left-72 hidden h-[34rem] w-[34rem] opacity-[0.12] md:block" />
        <Rangoli r={1} className="pointer-events-none absolute top-8 right-8 hidden h-36 w-36 opacity-40 lg:block" />
        <KolamBorder className="pointer-events-none absolute inset-x-0 bottom-1 h-6 w-full opacity-60" />
        <Petals />
        {/* Opening scene: the hero starts in darkness until the light reaches the meditator */}
        <span aria-hidden className="enl-night pointer-events-none absolute inset-0" />
        <div className="container-page relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div className="hero-in">
            <p className="font-serif text-lg text-gold-soft">
              <span lang="te">శరణం</span> · <span lang="sa">शरणम्</span> · Saranam
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl">
              Your Devotional Journey, <span className="text-gilt">Connected.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/80">
              SARANAM brings devotees, Guru Swamies, temples and devotional knowledge together through one connected digital
              ecosystem.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about-saranam" className="btn-gold">
                Explore SARANAM <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/apps" className="btn-ghost-light">
                Download the App
              </Link>
              <DevotionalMusic />
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-ivory/15 pt-6">
              {[
                [String(traditions.length), "Deeksha traditions"],
                ["6", "languages"],
                ["3", "connected apps"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="block font-serif text-3xl font-semibold text-gold-soft">{n}</span>
                    <span className="text-xs text-ivory/70">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="relative mx-auto w-full max-w-[22rem]">
            {/* Sunrise behind the shrine: slowly turning rays and a gilt halo */}
            <span aria-hidden className="sun-rays pointer-events-none absolute top-[38%] left-1/2 -z-0 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2" />
            <span aria-hidden className="halo-ring pointer-events-none absolute -inset-5 rounded-t-full" />
            {/* Temple-arch frame with a gilt double border; the photo fades into the hero at the bottom */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold-soft/60 shadow-[0_0_0_6px_rgba(5,29,20,0.6),0_0_0_7px_rgba(236,216,171,0.35),0_30px_80px_-20px_rgba(241,210,127,0.45)] [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
              <Image
                src="/images/hero-meditation.jpg"
                alt="A devotee meditating on a stone in still water before the rising sun"
                fill
                priority
                sizes="22rem"
                className="enl-photo object-cover"
              />
              {/* Halo that blooms around the head as the light arrives */}
              <span aria-hidden className="enl-halo pointer-events-none absolute" />
            </div>
            {/* A shaft of light descending onto the meditator, with motes drifting down it */}
            <span aria-hidden className="enl-beam pointer-events-none absolute">
              {[18, 34, 50, 64, 80].map((x, i) => (
                <i key={x} className="enl-mote" style={{ left: `${x}%`, animationDelay: `${1.4 + i * 0.35}s` }} />
              ))}
            </span>
          </figure>
        </div>
      </section>

      {/* Featured verse */}
      <GitaVerse />

      {/* Today: Panchangam and upcoming observances */}
      <section aria-labelledby="today-heading" className="today-band py-16 sm:py-20">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Daily guide</p>
              <h2 id="today-heading" className="mt-2 font-serif text-3xl font-semibold text-maroon-deep sm:text-4xl">
                Today in the devotional calendar
              </h2>
            </div>
            <Link href="/events" className="btn-outline">
              Events near you <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <TodayPanchang />
        </div>
      </section>

      {/* Daily sadhana: light a lamp, chant on the mala */}
      <section aria-labelledby="sadhana-heading" className="container-page py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_26rem]">
          <div>
            <p className="eyebrow">Daily sadhana</p>
            <h2 id="sadhana-heading" className="mt-2 font-serif text-3xl font-semibold text-maroon-deep sm:text-4xl">
              Begin with a lamp and a mantra
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink-soft">
              Every Deeksha day begins the same way: a lamp lit before the deity and the Lord&apos;s name on the lips. Light a lamp
              here, ring the bell, then count your japa on a 108-bead mala that stays with you as you read.
            </p>
            <ul className="mt-6 grid max-w-xl gap-3 text-ink-soft sm:grid-cols-2">
              {[
                "Seven mantras, one for each Deeksha",
                "Tap to count, or let it chant aloud",
                "Soft tanpura drone while you chant",
                "Your count is kept on this device",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-saffron" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <OpenJapaButton>Open the japa mala</OpenJapaButton>
              <Link href="/devotional-knowledge" className="btn-outline">
                Chants and slokas
              </Link>
            </div>
          </div>
          <DiyaOffering />
        </div>
      </section>

      {/* About */}
      <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">About SARANAM</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-maroon-deep sm:text-4xl">
              Technology in service of devotion
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-soft">
              Every year, devotees of many traditions take the Deeksha, guided by their Guru Swamies and supported by temples. That knowledge and
              community has lived in notebooks, phone calls and word of mouth. SARANAM brings it together, so a devotee can find a
              Guru, learn the Niyamalu and join a pooja or bhajan nearby, while respecting every tradition.
            </p>
            <Link href="/about-saranam" className="btn-outline mt-8">
              Learn more
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Flame, title: "Devotees", text: "Follow the Deeksha day by day, with knowledge you can trust." },
              { icon: UsersRound, title: "Guru Swamies", text: "Guide disciples and share approved knowledge." },
              { icon: Building2, title: "Temples", text: "Share timings, events and seva with devotees." },
              { icon: BookOpen, title: "Knowledge", text: "Chants, slokas and explanations, reviewed before publishing." },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6">
                <Icon className="h-7 w-7 text-saffron" aria-hidden />
                <h3 className="mt-4 font-serif text-lg font-semibold text-maroon-deep">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deeksha traditions */}
      <section className="bg-sand/70 py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_13rem]">
            <SectionHeading
              eyebrow="Deeksha"
              title="Seven Deeksha traditions"
              description="Each Deeksha has its own deity, disciplines, colours and season. Read the Niyamalu, daily practices, rituals and chants for yours."
              action={{ label: "All traditions", href: "/traditions" }}
            />
            <RangoliMedallion className="mx-auto hidden w-52 lg:block" r={2} />
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {traditions.map((t, i) => (
              <li key={t.slug} className={i === 0 ? "sm:col-span-2" : ""}>
                <TraditionCard t={t} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Knowledge */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Devotional Knowledge"
          title="Chants, slokas and bhajans"
          description="Original text, transliteration and meaning, reviewed before publishing."
          action={{ label: "Open the library", href: "/devotional-knowledge" }}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.slice(0, 6).map((c) => (
            <ContentCard key={c.slug} item={c} />
          ))}
        </div>
      </section>

      {/* Gurus */}
      {gurus.length > 0 && (
        <section className="bg-sand/70 py-20">
          <div className="container-page">
            <SectionHeading
              eyebrow="Guru Swamies"
              title="Find a verified Guru Swamy"
              description="Guru Swamies guide devotees through the Deeksha. Profiles carry the verified badge only after SARANAM verification."
              action={{ label: "Explore Guru Swamies", href: "/gurus" }}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gurus.slice(0, 3).map((g) => (
                <GuruCard key={g.id} guru={g} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Temples */}
      {temples.length > 0 && (
        <section className="container-page py-20">
          <SectionHeading
            eyebrow="Temples"
            title="Temples near you"
            description="Timings, events and seva from participating temples."
            action={{ label: "Explore Temples", href: "/temples" }}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {temples.slice(0, 3).map((t) => (
              <TempleCard key={t.id} temple={t} />
            ))}
          </div>
        </section>
      )}

      {/* Events */}
      {events.length > 0 && (
        <section className="bg-sand/70 py-20">
          <div className="container-page">
            <SectionHeading
              eyebrow="Upcoming events"
              title="Poojas, bhajans and satsangs"
              action={{ label: "View Events", href: "/events" }}
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {events.slice(0, 4).map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ecosystem */}
      <section className="container-page py-20">
        <SectionHeading eyebrow="The SARANAM ecosystem" title="Three apps, one community" />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            { href: "/apps/devotee", icon: Flame, name: "Devotee App", text: "Manage your Deeksha journey, explore devotional knowledge and discover devotional activities." },
            { href: "/apps/guru", icon: UsersRound, name: "Guru App", text: "Manage disciples, share knowledge and communicate with devotees." },
            { href: "/apps/temple", icon: Building2, name: "Temple App", text: "Manage temple information, events and authorised temple activities." },
          ].map(({ href, icon: Icon, name, text }) => (
            <Link key={href} href={href} className="card group p-7">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-maroon text-gold-soft">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-maroon-deep">SARANAM {name}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{text}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-maroon">
                Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-sand/70 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services"
            title="Services for the season"
            description="What is available today, and what is coming. Planned services are always labelled."
            action={{ label: "All services", href: "/services" }}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...services]
              .sort((a, b) => Number(b.status === "available") - Number(a.status === "available"))
              .slice(0, 4)
              .map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      {announcements.length > 0 && (
        <section className="container-page py-20">
          <SectionHeading eyebrow="Announcements" title="News from SARANAM" action={{ label: "All announcements", href: "/announcements" }} />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {announcements.slice(0, 3).map((a) => (
              <li key={a.id} className="card p-6">
                <time dateTime={a.date} className="text-xs font-semibold tracking-wider text-saffron uppercase">
                  {formatDate(a.date)}
                </time>
                <h3 className="mt-2 font-serif text-lg font-semibold text-maroon-deep">{a.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{a.body}</p>
                {a.link && (
                  <Link href={a.link.href} className="mt-4 inline-flex text-sm font-semibold text-maroon hover:underline">
                    {a.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* App download */}
      <section className="container-page">
        <div className="hero-glow relative overflow-hidden rounded-3xl px-6 py-12 text-ivory sm:px-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <HandHeart className="h-10 w-10 text-gold-soft" aria-hidden />
              <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">Carry your Deeksha with you</h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-ivory/80">
                Follow your Deeksha day by day, keep the Niyamalu, read chants in your language and find poojas and annadhanam
                near you with the SARANAM Devotee App.
              </p>
            </div>
            <AppDownload />
          </div>
          <Rangoli r={3} className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 opacity-20" />
        </div>
      </section>
    </>
  );
}
