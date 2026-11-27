import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, UserRound } from "lucide-react";
import { contentCategoryLabels, eventCategoryLabels, traditionLabel } from "@/lib/api";
import { dayParts, formatEventWhen, languageNames } from "@/lib/format";
import type { ContentItem, DevotionalEvent, Guru, Service, Temple } from "@/lib/types";
import { Initials, StatusBadge, VerifiedBadge } from "./ui";

export function ContentCard({ item }: { item: ContentItem }) {
  return (
    <Link href={`/devotional-knowledge/${item.slug}`} className="card group flex flex-col p-6">
      <div className="flex items-center gap-2">
        <span className="eyebrow">{contentCategoryLabels[item.category]}</span>
        <span className="text-xs text-ink-soft">· {languageNames[item.language]}</span>
      </div>
      <h3 className="mt-3 font-serif text-xl font-semibold text-maroon-deep group-hover:text-maroon">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">{item.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-maroon">
        Read <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export function GuruCard({ guru }: { guru: Guru }) {
  return (
    <Link href={`/gurus/${guru.id}`} className="card group flex flex-col p-6">
      <div className="flex items-center gap-4">
        <Initials name={guru.name} />
        <div>
          <h3 className="font-serif text-lg font-semibold text-maroon-deep group-hover:text-maroon">{guru.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-soft">
            <MapPin className="h-3.5 w-3.5" aria-hidden /> {guru.city}, {guru.state}
          </p>
        </div>
      </div>
      <p className="mt-4 line-clamp-3 flex-1 text-sm leading-6 text-ink-soft">{guru.introduction}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {guru.verified && <VerifiedBadge />}
        {guru.traditions.map((t) => (
          <span key={t} className="chip">
            {traditionLabel(t)}
          </span>
        ))}
        {guru.yearsOfDeeksha && <span className="chip">{guru.yearsOfDeeksha} years of Deeksha</span>}
      </div>
    </Link>
  );
}

export function TempleCard({ temple }: { temple: Temple }) {
  return (
    <Link href={`/temples/${temple.id}`} className="card group flex flex-col overflow-hidden">
      <div className={`relative h-48 overflow-hidden ${temple.photo ? "bg-night" : "bg-gradient-to-br from-maroon-deep via-maroon to-saffron"}`}>
        {temple.photo ? (
          <>
            {/* Morphs into the temple page's hero photo on navigation */}
            <ViewTransition name={`temple-photo-${temple.id}`} share="morph" default="none">
              <div className="absolute inset-0">
                <Image
                  src={temple.photo}
                  alt={`${temple.name}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="temple-photo object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </ViewTransition>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            {temple.photoCredit && (
              <span className="absolute right-2 bottom-1.5 text-[10px] text-white/80">
                Photo: {temple.photoCredit.author} · {temple.photoCredit.license}
              </span>
            )}
          </>
        ) : (
          <svg viewBox="0 0 200 80" className="absolute inset-x-0 bottom-0 h-24 w-full text-ivory/15" aria-hidden>
            <path fill="currentColor" d="M0 80V60l20-8 10-18 10 18 15-4 10-26 6-10 6 10 10 26 15 4 10-30 8-14 8 14 10 30 15 4 10-18 10 18 27 8v20z" />
          </svg>
        )}
        <span className="absolute top-3 left-3 rounded-full bg-ivory/90 px-2.5 py-1 text-xs font-semibold text-maroon-deep">{temple.deity}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-lg font-semibold text-maroon-deep group-hover:text-maroon">{temple.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-ink-soft">
          <MapPin className="h-3.5 w-3.5" aria-hidden /> {temple.city}, {temple.state}
        </p>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-ink-soft">{temple.description}</p>
        {temple.verified && (
          <div className="mt-4">
            <VerifiedBadge />
          </div>
        )}
      </div>
    </Link>
  );
}

export function EventCard({ event }: { event: DevotionalEvent }) {
  const { day, month } = dayParts(event.startsAt);
  return (
    <Link href={`/events/${event.id}`} className="card group flex gap-5 p-5">
      <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-maroon text-ivory">
        <span className="font-serif text-2xl leading-none font-semibold">{day}</span>
        <span className="mt-1 text-xs tracking-wider uppercase">{month}</span>
      </div>
      <div className="min-w-0">
        <span className="eyebrow">{eventCategoryLabels[event.category]}</span>
        <h3 className="mt-1 font-serif text-lg font-semibold text-maroon-deep group-hover:text-maroon">{event.title}</h3>
        <ul className="mt-2 space-y-1 text-sm text-ink-soft">
          <li className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden /> {formatEventWhen(event.startsAt, event.endsAt)}
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden /> {event.venue}, {event.city}
          </li>
          <li className="flex items-center gap-1.5">
            <UserRound className="h-3.5 w-3.5 shrink-0" aria-hidden /> {event.organiser.name}
          </li>
        </ul>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-soft">{event.description}</p>
      </div>
    </Link>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="card group flex flex-col p-6">
      <StatusBadge status={service.status} />
      <h3 className="mt-3 font-serif text-lg font-semibold text-maroon-deep group-hover:text-maroon">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">{service.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-maroon">
        Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}
