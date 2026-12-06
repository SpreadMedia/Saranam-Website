import type { NextConfig } from "next";

// Images and recordings uploaded in the SARANAM CMS are served from its own
// address (CMS_MEDIA_URL, e.g. https://cms.saranam.app/media).
const cmsMedia = process.env.CMS_MEDIA_URL ? new URL(process.env.CMS_MEDIA_URL) : null;

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "media-src 'self'" + (cmsMedia ? ` ${cmsMedia.origin}` : ""),
      "connect-src 'self'",
      "frame-src https://maps.google.com https://www.google.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: cmsMedia
      ? [{ protocol: cmsMedia.protocol.replace(":", "") as "http" | "https", hostname: cmsMedia.hostname, port: cmsMedia.port, pathname: `${cmsMedia.pathname.replace(/\/$/, "")}/**` }]
      : [],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Friendly aliases from the proposed sitemap (spec §4.2).
    return [
      { source: "/about", destination: "/about-saranam", permanent: true },
      { source: "/download", destination: "/apps", permanent: true },
      { source: "/saranam-app", destination: "/apps", permanent: true },
      { source: "/devotional-knowledge/saranu-ghosha", destination: "/devotional-knowledge/saranu-gosha", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
    ];
  },
};

export default nextConfig;
