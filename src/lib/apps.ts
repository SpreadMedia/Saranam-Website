import { site } from "@/config/site";

export type AppInfo = {
  slug: "devotee" | "guru" | "temple";
  name: string;
  audience: string;
  summary: string;
  features: { title: string; text: string }[];
  cta: { label: string; href: string };
};

export const apps: AppInfo[] = [
  {
    slug: "devotee",
    name: "SARANAM Devotee App",
    audience: "For devotees",
    summary: "Manage your Deeksha journey, explore devotional knowledge and discover devotional activities near you.",
    features: [
      { title: "Deeksha management", text: "Follow your 41-day Deeksha day by day." },
      { title: "Daily rituals", text: "Morning and evening practices with reminders." },
      { title: "Devotional knowledge", text: "Chants, slokas and bhajans in your language." },
      { title: "Guru discovery", text: "Find verified Guru Swamies and join their groups." },
      { title: "Events", text: "Padi Pujas, bhajans and annadhanam near you." },
      { title: "Temple discovery", text: "Timings, directions and events from temples." },
      { title: "Community", text: "Stay connected with fellow Swamies." },
      { title: "Future services", text: "Pilgrimage planning and more as they launch." },
    ],
    cta: { label: "Download Devotee App", href: site.apps.devotee },
  },
  {
    slug: "guru",
    name: "SARANAM Guru App",
    audience: "For Guru Swamies",
    summary: "Manage disciples, share knowledge and communicate with devotees.",
    features: [
      { title: "Guru registration", text: "Register and build your profile." },
      { title: "Verification", text: "Complete SARANAM verification for the verified badge." },
      { title: "Disciple management", text: "Keep track of the devotees you guide." },
      { title: "Knowledge sharing", text: "Share knowledge, reviewed before it is made public." },
      { title: "Private and public content", text: "Private instructions stay with your disciples." },
      { title: "Announcements", text: "Keep your group informed." },
      { title: "Events", text: "Publish Padi Pujas, bhajans and satsangs." },
    ],
    cta: { label: "Register as Guru", href: "/gurus/register" },
  },
  {
    slug: "temple",
    name: "SARANAM Temple App",
    audience: "For temples",
    summary: "Manage temple information, events and authorised temple activities.",
    features: [
      { title: "Temple registration", text: "Register your temple with an authorised representative." },
      { title: "Verification", text: "Complete SARANAM verification." },
      { title: "Events", text: "Publish festivals, Padi Pujas and annadhanam." },
      { title: "Pooja information", text: "Share daily pooja schedules and timings." },
      { title: "Donations", text: "Share verified campaign information." },
      { title: "Volunteers", text: "Find volunteers for seva." },
      { title: "Temple management", text: "Tools for authorised temple activities." },
    ],
    cta: { label: "Register Your Temple", href: "/temples/register" },
  },
];
