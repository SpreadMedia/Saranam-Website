import type { Metadata, Viewport } from "next";
import { EB_Garamond, IM_Fell_English, IM_Fell_English_SC, Noto_Sans, Noto_Sans_Devanagari, Noto_Sans_Kannada, Noto_Sans_Malayalam, Noto_Sans_Tamil, Noto_Sans_Telugu, Noto_Serif } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JapaPlayer } from "@/components/JapaPlayer";
import { MobileTabBar } from "@/components/MobileTabBar";
import { JsonLd } from "@/components/ui";
import { site } from "@/config/site";
import { getJapaMantras, usingSampleData } from "@/lib/api";
import "./globals.css";

// Modern view fonts (the default view).
const body = Noto_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Noto_Serif({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"], display: "swap" });
// Vintage view fonts (not preloaded): letterpress display face, small caps and an old-style book face.
const fell = IM_Fell_English({ subsets: ["latin"], variable: "--font-fell", weight: "400", style: ["normal", "italic"], display: "swap", preload: false });
const fellSc = IM_Fell_English_SC({ subsets: ["latin"], variable: "--font-fell-sc", weight: "400", display: "swap", preload: false });
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", display: "swap", preload: false });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu", display: "swap", preload: false });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap", preload: false });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-tamil", display: "swap", preload: false });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], variable: "--font-kannada", display: "swap", preload: false });
const malayalam = Noto_Sans_Malayalam({ subsets: ["malayalam"], variable: "--font-malayalam", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#051d14" },
  ],
  width: "device-width",
  initialScale: 1,
};

const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      email: site.contact.email,
      sameAs: site.social.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      publisher: { "@id": `${site.url}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${site.url}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // The japa mala is a companion, not page content: if the CMS cannot be
  // reached, leave it out rather than failing every page.
  const mantras = await getJapaMantras().catch(() => []);
  return (
    <html
      lang="en"
      data-theme="modern"
      suppressHydrationWarning
      className={`${body.variable} ${display.variable} ${fell.variable} ${fellSc.variable} ${garamond.variable} ${telugu.variable} ${devanagari.variable} ${tamil.variable} ${kannada.variable} ${malayalam.variable}`}
    >
      <head>
        {/* Apply the visitor's chosen view (or their device's light/dark setting) before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var p=localStorage.getItem("saranam-view");document.documentElement.dataset.theme=p==="modern"||p==="aarti"||p==="vintage"?p:matchMedia("(prefers-color-scheme: dark)").matches?"aarti":"modern"}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <div className="scroll-progress" aria-hidden />
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-maroon px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <JsonLd data={organizationLd} />
        {usingSampleData && (
          <div className="bg-gold-soft px-4 py-1.5 text-center text-xs text-maroon-deep">
            Preview: showing sample content until the SARANAM CMS is connected.
          </div>
        )}
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {mantras.length > 0 && <JapaPlayer mantras={mantras} />}
        <MobileTabBar />
      </body>
    </html>
  );
}
