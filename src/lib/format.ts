const tz = "Asia/Kolkata";

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: tz }).format(new Date(iso));

export const formatTime = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: tz }).format(new Date(iso));

export function formatEventWhen(startsAt: string, endsAt?: string) {
  const start = formatDate(startsAt);
  if (!endsAt) return `${start}, ${formatTime(startsAt)}`;
  const end = formatDate(endsAt);
  return start === end
    ? `${start}, ${formatTime(startsAt)} – ${formatTime(endsAt)}`
    : `${start} – ${end}, daily from ${formatTime(startsAt)}`;
}

export const dayParts = (iso: string) => {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone: tz }).format(d),
    month: new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: tz }).format(d),
  };
};

export const languageNames: Record<string, string> = {
  en: "English",
  te: "Telugu",
  ta: "Tamil",
  kn: "Kannada",
  ml: "Malayalam",
  hi: "Hindi",
};
