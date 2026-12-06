# SARANAM public website

The public website for [saranam.app](https://saranam.app), built to the *SARANAM Public Website – Technical Requirements Specification v1.0*. It is a public discovery layer only: no logins, no portals, and no database of its own. All content comes from the central SARANAM CMS through the shared public API.

## Run it

```bash
npm install
cp .env.example .env.local   # optional; it runs on sample data without it
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

Needs Node 20.9 or later. Built on Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript.

## How data works

`src/lib/api.ts` is the only data layer. It has one function per endpoint in spec §11 (`/api/v1/public/home`, `/content/{slug}`, `/gurus`, `/events` and so on).

- **`SARANAM_API_URL` set:** each call fetches from the backend with a 5-minute cache tagged by content type.
- **`SARANAM_API_URL` empty:** pages render the sample data in `src/lib/mock/`, and a "Preview" banner appears on every page. **Sample Guru, temple and event records are illustrative and must not go live.**
- **The CMS:** the SARANAM CMS (`../cms`) serves this API. Images and recordings uploaded there load from `CMS_MEDIA_URL`, which the security headers allow. The japa mala's mantras come from it too (`/japa`).
- **Unpublish takes effect at once (spec §6.6):** the CMS calls `POST /api/revalidate` with `Authorization: Bearer $REVALIDATE_SECRET` and `{"tags":["content"]}`. The cache entries for those tags expire immediately.
- **The website re-checks what it shows:** cancelled events, events that have ended, unverified Gurus and planned traditions are never shown, even if the API returns them.

## Where things live

| Path | What |
|---|---|
| `src/config/site.ts` | Navigation, contact details, app links, feature flags for the §27 launch decisions |
| `src/app/globals.css` | Design tokens (colours, fonts). The palette is a placeholder until the brand guideline is approved |
| `src/components/Logo.tsx`, `src/app/icon.svg` | Placeholder logo |
| `src/app/(legal)/[page]` | Privacy, terms, copyright, disclaimer and community pages (CMS static pages) |
| `src/app/contact/actions.ts` | Contact form: server-side validation, honeypot, time trap and per-IP rate limit; forwards to `POST /api/v1/public/contact` |
| `src/app/sitemap.ts`, `robots.ts` | XML sitemap. Indexing is blocked unless `SARANAM_ENV=production` |
| `next.config.ts` | Security headers (CSP, HSTS, frame denial), friendly redirects |

## Spec coverage

- **Pages:** all of them from the §4.2 sitemap. Deeksha (`/deeksha/ayyappa/...`), the knowledge library with search and filters, Guru and temple directories with profiles, events, services with availability status, app pages, FAQ, contact, help, announcements, site search and legal pages.
- **SEO:**
  - Every page has a canonical URL, Open Graph and Twitter tags, and a generated 1200×630 social image.
  - Structured data: Organization, WebSite (with SearchAction), BreadcrumbList, Article, Event, Person, Place and MobileApplication.
  - FAQPage markup is left out on purpose, because search engines now limit FAQ rich results to authoritative government and health sites (§12.3).
- **Multi-tradition:** traditions are data. `/traditions/{slug}` redirects to `/deeksha/{slug}` once a tradition is active. Planned traditions return 404.
- **Accessibility (WCAG 2.2 AA target):**
  - Skip link, visible focus rings, a labelled form with announced errors, keyboard-operable menus, and reduced-motion support.
  - Devotional text has `lang` attributes and an adjustable text size.
- **Mobile-first:** checked at 390px with no horizontal scroll. Sharing to WhatsApp and Facebook, plus copy-link.

## Not done yet

- **Language switching (§18):** Telugu, Tamil, Kannada and Devanagari fonts are loaded, and content records carry a `language` field. Routes per language, hreflang tags and the language selector still need to be added once launch languages are decided (`NEXT_PUBLIC_FEATURE_MULTILINGUAL`).
- **Analytics and cookie consent (§15.2, §16):** waiting on the analytics provider decision. The site sets no cookies today.
- **Real assets:** brand palette, logo, photographs, Play Store link and QR code, and final legal text (the policies are drafts for legal review).
- **Devotional content:** the sample texts are marked "Pending editorial review" and need sign-off from the religious editorial reviewers before launch.

## Images

Temple photos in `public/images/temples/` come from Wikimedia Commons under free licences (CC BY, CC BY-SA, GODL-India). Each licence requires a credit, so every photo's `photoCredit` (author, licence and source link) in the temple data is shown on its card and profile page. Keep the credit whenever a photo is used, and swap in the temples' own approved photos when the CMS supplies them. Four photos came from the SARANAM team's own image folder: Sri Kanaka Mahalakshmi Temple (Visakhapatnam) and the Ayyappa temples in Bengaluru, Hyderabad and Vijayawada. **Their usage rights must be confirmed before launch** (spec §5.4, §20.4); they are marked with a comment in `src/lib/mock/directory.ts`.

## Devotional features

- **Panchangam** (`src/lib/panchang.ts`, `components/Panchang.tsx`): today's tithi, nakshatra, yoga, masa, sunrise/sunset, Rahu Kalam, Yamagandam and Abhijit for a chosen city, plus a countdown to the next major festival and upcoming Ekadashi, Pradosham, Purnima and Amavasya. Computed in the browser from low-precision solar/lunar positions with the Lahiri ayanamsa (accurate to a few minutes) and labelled as a guide. Have the editorial team check it against a published panchangam before launch.
- **Light a lamp / ring the bell** (`components/DiyaOffering.tsx`): bell sound and tanpura drone are synthesised with Web Audio (`src/lib/sound.ts`), so there are no audio files to license. Counts stay in the visitor's browser.
- **Japa mala** (`components/JapaPlayer.tsx`): floating 108-bead counter that stays open across pages, with seven Deeksha mantras, chant-aloud and a tanpura drone.
- **Recitations** (`public/audio/`): `japa/<mantra>.mp3` are the mantras in Sanskrit; `gita/verse.mp3` is Gita 18.46 chanted as one sentence (its word start times are `TIMES` in `components/GitaVerse.tsx`), and `gita/meaning-<lang>.mp3` read the meaning in Telugu, Tamil, Kannada, Malayalam, Hindi and English. They were generated with Microsoft neural voices (edge-tts); check the voice licence or replace them with priest recordings of the same names before launch. If you replace `verse.mp3`, update `TIMES`. The device voice is only a fallback if a japa file cannot play.
- **Mobile tab bar** (`components/MobileTabBar.tsx`), glass header, scroll progress, scroll-reveal (CSS scroll-driven animations, no JavaScript), falling petals and sun rays in the hero. All motion is switched off for visitors who prefer reduced motion.
- **Looks:** Temple Dawn (light) and Aarti Night (dark) follow the device's light/dark setting by default; the header menu also offers each one and Vintage (stored as `saranam-view`, `data-theme` = `modern` / `aarti` / `vintage`).
- **Transitions:** React `<ViewTransition>` (React 19.3) in `app/template.tsx` animates every page change; temple photos morph from their card into the temple page; switching the look plays a circular reveal from the header button (`ThemeMenu.tsx`). Browsers without the View Transitions API simply switch instantly.
