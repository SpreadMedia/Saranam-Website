// Shapes returned by the SARANAM public API (/api/v1/public/*).
// The website renders only records the API has already approved for public view.

export type LanguageCode = "en" | "te" | "ta" | "kn" | "ml" | "hi";

export type Tradition = {
  slug: string;
  name: string;
  deity: string;
  status: "active" | "planned";
  summary: string;
  heroImage?: string;
  greeting?: string; // how devotees in this Deeksha address each other or chant, e.g. "Swamiye Saranam Ayyappa"
  duration?: string;
  attire?: string;
  culmination?: string; // where / how the Deeksha is commonly completed
  holyDays?: string;
  faqCategory?: string;
  accent?: string; // swatch colour shown on cards, echoing the Deeksha attire
};

export type Attribution = {
  author?: string;
  source?: string;
  reviewer?: string;
  updatedAt: string; // ISO date
};

export type DeekshaPage = {
  slug: string;
  tradition: string;
  title: string;
  summary: string;
  order: number;
  sections: { heading: string; body: string[]; list?: string[] }[];
  relatedFaqCategory?: string;
  attribution: Attribution;
};

export type ContentCategory =
  | "chants"
  | "slokas"
  | "bhajans"
  | "keerthanas"
  | "saranu-gosha"
  | "prayers"
  | "ritual-explanations"
  | "articles";

export type ContentItem = {
  slug: string;
  title: string;
  category: ContentCategory;
  tradition: string;
  language: LanguageCode;
  summary: string;
  // Verse blocks; each block may carry the original script, a transliteration and a meaning.
  verses?: {
    original?: string;
    script?: string; // e.g. "Devanagari", "Telugu"
    transliteration?: string;
    wordMeaning?: { word: string; meaning: string }[];
    meaning?: string;
  }[];
  body?: string[]; // for articles and explanations
  spiritualContext?: string;
  rightsPending?: boolean; // lyrics or media withheld until usage rights are confirmed
  keywords?: string[];
  attribution: Attribution;
};

export type Guru = {
  id: string;
  name: string;
  photo?: string;
  traditions: string[];
  city: string;
  state: string;
  introduction: string;
  yearsOfDeeksha?: number;
  verified: boolean;
  announcements?: { title: string; date: string; body: string }[];
};

export type Temple = {
  id: string;
  name: string;
  deity: string;
  traditions: string[];
  city: string;
  state: string;
  address: string;
  description: string;
  timings?: { label: string; value: string }[];
  geo?: { lat: number; lng: number };
  photo?: string;
  // Required whenever a photo is shown: who took it and the licence it is used under.
  photoCredit?: { author: string; license: string; licenseUrl: string; source: string };
  contact?: { phone?: string; email?: string };
  verified: boolean;
};

export type EventCategory =
  | "padi-puja"
  | "bhajans"
  | "satsang"
  | "biksha"
  | "annadhanam"
  | "vratham"
  | "temple-festival"
  | "pilgrimage"
  | "other";

export type DevotionalEvent = {
  id: string;
  title: string;
  category: EventCategory;
  tradition: string;
  startsAt: string; // ISO datetime with offset
  endsAt?: string;
  venue: string;
  city: string;
  organiser: { name: string; type: "guru" | "temple" | "saranam"; refId?: string };
  description: string;
  image?: string;
  registration?: { required: boolean; note?: string };
  status: "published" | "cancelled";
};

export type ServiceStatus = "available" | "coming-soon" | "temporarily-unavailable" | "discontinued";

export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  intendedUsers: string[];
  benefits: string[];
  status: ServiceStatus;
  relatedApp?: "devotee" | "guru" | "temple";
  icon: string;
};

export type Faq = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export type Announcement = {
  id: string;
  title: string;
  date: string;
  body: string;
  link?: { label: string; href: string };
};

export type StaticPage = {
  slug: string;
  title: string;
  summary: string;
  updatedAt: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
};

// A mantra offered in the japa mala. `audio` is a recording of it chanted;
// without one the site plays /audio/japa/<id>.mp3.
export type JapaMantra = {
  id: string;
  deity: string;
  text: string; // Devanagari
  te: string; // Telugu script
  roman: string;
  say: string; // spelling for the device voice fallback
  audio?: string;
};

export type SearchResult = {
  type: "content" | "deeksha" | "faq" | "guru" | "temple" | "event" | "service";
  title: string;
  href: string;
  excerpt: string;
};
