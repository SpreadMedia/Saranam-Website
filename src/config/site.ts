// Site-wide configuration. In production most of these values come from the
// central SARANAM CMS (navigation, app links, contact details). The values here
// are the fallbacks used until the CMS endpoints are connected.

export const site = {
  name: "SARANAM",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saranam.app",
  tagline: "Your Devotional Journey, Connected.",
  description:
    "SARANAM brings devotees, Guru Swamies, temples and devotional knowledge together through one connected digital ecosystem, across Ayyappa, Hanuman, Bhavani, Govinda, Shiva, Sai Baba and Kanaka Maha Lakshmi Deekshas.",
  locale: "en_IN",
  contact: {
    email: "contact@saranam.app",
    supportEmail: "support@saranam.app",
  },
  social: [
    { label: "YouTube", href: "https://www.youtube.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ],
  apps: {
    // Set when published. While empty, download CTAs show "Coming soon".
    devotee: process.env.NEXT_PUBLIC_DEVOTEE_APP_URL ?? "",
    guru: process.env.NEXT_PUBLIC_GURU_APP_URL ?? "",
    temple: process.env.NEXT_PUBLIC_TEMPLE_APP_URL ?? "",
    guruRegistration: process.env.NEXT_PUBLIC_GURU_REGISTRATION_URL ?? "",
    templeRegistration: process.env.NEXT_PUBLIC_TEMPLE_REGISTRATION_URL ?? "",
  },
} as const;

// Feature flags for the open launch decisions in §27 of the spec.
export const features = {
  guruDirectory: process.env.NEXT_PUBLIC_FEATURE_GURUS !== "false",
  templeDirectory: process.env.NEXT_PUBLIC_FEATURE_TEMPLES !== "false",
  events: process.env.NEXT_PUBLIC_FEATURE_EVENTS !== "false",
  multilingual: process.env.NEXT_PUBLIC_FEATURE_MULTILINGUAL === "true",
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  {
    label: "About",
    href: "/about-saranam",
    children: [
      { label: "Our Story", href: "/about-saranam#our-story" },
      { label: "Vision and Mission", href: "/about-saranam#vision-and-mission" },
      { label: "Our Philosophy", href: "/about-saranam#our-philosophy" },
      { label: "How SARANAM Works", href: "/about-saranam#how-saranam-works" },
    ],
  },
  {
    label: "Deeksha",
    href: "/traditions",
    children: [
      { label: "Ayyappa Deeksha", href: "/deeksha/ayyappa" },
      { label: "Hanuman Mala", href: "/deeksha/hanuman" },
      { label: "Bhavani Deeksha", href: "/deeksha/bhavani" },
      { label: "Govinda Mala", href: "/deeksha/venkateswara" },
      { label: "Shiva Mala", href: "/deeksha/shiva" },
      { label: "Sai Baba Mala", href: "/deeksha/sai-baba" },
      { label: "Kanaka Maha Lakshmi Mala", href: "/deeksha/kanaka-maha-lakshmi" },
      { label: "All traditions", href: "/traditions" },
    ],
  },
  {
    label: "Knowledge",
    href: "/devotional-knowledge",
    children: [
      { label: "Chants", href: "/devotional-knowledge?category=chants" },
      { label: "Slokas", href: "/devotional-knowledge?category=slokas" },
      { label: "Bhajans", href: "/devotional-knowledge?category=bhajans" },
      { label: "Keerthanas", href: "/devotional-knowledge?category=keerthanas" },
      { label: "Saranu Gosha", href: "/devotional-knowledge/saranu-gosha" },
      { label: "Articles", href: "/devotional-knowledge?category=articles" },
    ],
  },
  { label: "Guru Swamies", href: "/gurus" },
  { label: "Temples", href: "/temples" },
  { label: "Events", href: "/events" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "SARANAM",
    items: [
      { label: "About SARANAM", href: "/about-saranam" },
      { label: "How SARANAM Works", href: "/about-saranam#how-saranam-works" },
      { label: "Announcements", href: "/announcements" },
      { label: "Services", href: "/services" },
      { label: "SARANAM Apps", href: "/apps" },
    ],
  },
  {
    title: "Deeksha",
    items: [
      { label: "Ayyappa Deeksha", href: "/deeksha/ayyappa" },
      { label: "Hanuman Mala", href: "/deeksha/hanuman" },
      { label: "Bhavani Deeksha", href: "/deeksha/bhavani" },
      { label: "Govinda Mala", href: "/deeksha/venkateswara" },
      { label: "Shiva Mala", href: "/deeksha/shiva" },
      { label: "Sai Baba Mala", href: "/deeksha/sai-baba" },
      { label: "Kanaka Maha Lakshmi Mala", href: "/deeksha/kanaka-maha-lakshmi" },
      { label: "Devotional Knowledge", href: "/devotional-knowledge" },
    ],
  },
  {
    title: "Directory",
    items: [
      { label: "Guru Swamies", href: "/gurus" },
      { label: "Temples", href: "/temples" },
      { label: "Events", href: "/events" },
      { label: "Register as a Guru Swamy", href: "/gurus/register" },
      { label: "Register Your Temple", href: "/temples/register" },
    ],
  },
  {
    title: "Help",
    items: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help and Support", href: "/help" },
      { label: "FAQs", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Copyright and Content Policy", href: "/copyright-policy" },
    ],
  },
];
